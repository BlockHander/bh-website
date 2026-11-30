"use client";
// Construct Design · fold-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=fold-stack

/**
 * FOLD STACK
 *
 * Four colour cards lying over each other like folders in a drawer. Each is
 * one saturated colour with a dark pool inside, its name in the corner and a
 * short reading on the right. Choose one and it opens on a spring: its big
 * value and a line of detail come in, a small meter of dots lights up in a
 * wave, and the other cards tuck to a strip to make room. Nothing blinks: the
 * cards only slide. Left alone, the choice walks down the stack by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FoldStack onChange={(i) => setTab(i)} />
 *   <FoldStack items={[{ name: "Sleep", value: "7 h 40", note: "Deep for 1 h 52", level: 0.8, tone: "#e0185c" }, …]} />
 *
 * Props
 *   items         the cards: name, value (and a unit, set smaller), note,
 *                 level (0 to 1, the dot meter) and tone     Air, Moon, Tide, Wind
 *   defaultIndex  the card that starts open                  0
 *   accent        the lit dots of the meter                  "#eaf20c"
 *   onChange      called with the index when a person chooses
 *   sound         a soft knock and a note when a card opens  true
 *   autoplay      walks through the cards while nobody is on it  true
 *
 * Keyboard: the stack is one group of tabs. Arrow Up and Down (or Left and
 * Right) move the choice, Home and End jump to the first and last card.
 * Reduced motion: the cards change place at once, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Item = { name: string; value: string; unit?: string; note: string; level: number; tone: string };
type Props = {
  items?: Item[];
  defaultIndex?: number;
  accent?: string;
  onChange?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const ITEMS: Item[] = [
  { name: "Air", value: "17°", note: "Feels like 15°, clear until nine", level: 0.5, tone: "#e0185c" },
  { name: "Moon", value: "82%", note: "Waxing gibbous, sets 03:12", level: 0.82, tone: "#16868a" },
  { name: "Tide", value: "3.1", unit: "m", note: "High at 16:42, low at 22:55", level: 0.66, tone: "#ff5a1f" },
  { name: "Wind", value: "14", unit: "km/h", note: "South-west, gusts 22", level: 0.34, tone: "#1740ff" },
];
const STRIP = 46; // what shows of a tucked card
const OPEN = 152; // what shows of the open one
const COLS = 10;
const ROWS = 4;

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the component */
      }
    },
    [on],
  );
}

export default function FoldStack({ items = ITEMS, defaultIndex = 0, accent = "#eaf20c", onChange, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const list = items.length ? items : ITEMS;
  const [open, setOpen] = useState(Math.min(list.length - 1, Math.max(0, defaultIndex)));
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const busy = useRef(false);
  const at = useRef(open);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  const choose = useCallback(
    (i: number, quiet = false) => {
      if (i === at.current) return;
      at.current = i;
      setOpen(i);
      if (quiet) return;
      onChange?.(i);
      blip([{ f: 150, to: 110, d: 0.04, g: 0.05, type: "triangle" }, { f: 760 + i * 90, d: 0.03, g: 0.025, at: 0.04 }]);
    },
    [blip, onChange],
  );

  /* a new starting card opens at once (quietly: no knock, no onChange) and holds a beat before the walk goes on */
  const shownIndex = useRef(defaultIndex);
  const held = useRef(0);
  useEffect(() => {
    if (shownIndex.current === defaultIndex) return;
    shownIndex.current = defaultIndex;
    held.current = performance.now();
    choose(Math.min(list.length - 1, Math.max(0, defaultIndex)), true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultIndex]);

  useEffect(() => {
    if (!autoplay || !live || calm || list.length < 2) return;
    const id = setInterval(() => {
      if (!busy.current && performance.now() - held.current > 2000) choose((at.current + 1) % list.length, true);
    }, 2600);
    return () => clearInterval(id);
  }, [autoplay, live, calm, choose, list.length]);

  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const n = list.length;
    const to =
      e.key === "ArrowDown" || e.key === "ArrowRight" ? (open + 1) % n : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (open + n - 1) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(to);
    root.current?.querySelectorAll<HTMLButtonElement>("[data-card]")[to]?.focus();
  };

  let y = 0;
  return (
    <div
      ref={root}
      className="fst-root"
      role="tablist"
      aria-orientation="vertical"
      data-live={live}
      style={{ "--fst-accent": accent, height: (list.length - 1) * STRIP + OPEN } as CSSProperties}
      onKeyDown={key}
      onPointerEnter={() => (busy.current = true)}
      onPointerLeave={() => (busy.current = false)}
      onFocus={() => (busy.current = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) busy.current = false;
      }}
    >
      <style>{css}</style>
      {list.map((it, i) => {
        const top = y;
        y += i === open ? OPEN : STRIP;
        const lit = Math.round(Math.max(0, Math.min(1, it.level)) * COLS);
        return (
          <button
            key={it.name}
            type="button"
            data-card
            className="fst-card"
            role="tab"
            aria-selected={i === open}
            tabIndex={i === open ? 0 : -1}
            data-open={i === open}
            style={{ "--fst-c": it.tone, transform: `translate3d(0, ${top}px, 0)`, zIndex: i + 1 } as CSSProperties}
            onClick={() => choose(i)}
          >
            <span className="fst-name">{it.name}</span>
            <span className="fst-short">{it.unit ? `${it.value} ${it.unit}` : it.value}</span>
            <span className="fst-note">{it.note}</span>
            <span className="fst-value">
              {it.value}
              {it.unit ? <small>{it.unit}</small> : null}
            </span>
            <span className="fst-meter" aria-hidden>
              {Array.from({ length: COLS * ROWS }, (_, k) => {
                const c = k % COLS;
                const r = Math.floor(k / COLS);
                return <i key={k} data-on={c < lit} style={{ transitionDelay: `${160 + c * 28 + (ROWS - 1 - r) * 16}ms` }} />;
              })}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const css = `
.fst-root {
  --fst-accent: #eaf20c;
  --fst-spring: cubic-bezier(.3,1.28,.42,1); --fst-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 320px; border-radius: 28px; overflow: hidden; color: #fff; font: inherit; isolation: isolate;
  user-select: none; -webkit-user-select: none;
}
.fst-root[data-live="false"] * { animation-play-state: paused !important; }
.fst-card {
  --fst-c: #e0185c; --fst-pool: color-mix(in srgb, var(--fst-c) 12%, #060304);
  position: absolute; left: 0; top: 0; width: 100%; height: 210px; margin: 0; padding: 0; border: 0; border-radius: 28px; overflow: hidden; display: block; cursor: pointer;
  font: inherit; color: inherit; text-align: left; -webkit-tap-highlight-color: transparent;
  background:
    radial-gradient(78% 120px at 50% 132px, var(--fst-pool) 0%, color-mix(in srgb, var(--fst-pool) 62%, transparent) 46%, transparent 100%),
    linear-gradient(180deg, color-mix(in srgb, var(--fst-c) 88%, #fff) 0%, var(--fst-c) 26%, color-mix(in srgb, var(--fst-c) 72%, #000) 100%);
  box-shadow: 0 -14px 28px -10px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.28), inset 0 0 0 1px rgba(255,255,255,.06);
  transition: transform 640ms var(--fst-spring);
  will-change: transform;
}
.fst-card:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
.fst-name { position: absolute; left: 20px; top: 11px; font-size: 21px; font-weight: 700; letter-spacing: -.022em; line-height: 1.15; }
.fst-short { position: absolute; right: 20px; top: 14px; font-size: 15px; font-weight: 600; letter-spacing: -.01em; line-height: 1.2; font-variant-numeric: tabular-nums; opacity: .86; transition: opacity 260ms ease 120ms, transform 420ms var(--fst-spring) 80ms; }
.fst-card[data-open="true"] .fst-short { opacity: 0; transform: translateY(8px); transition: opacity 140ms ease, transform 300ms var(--fst-out); }
.fst-note { position: absolute; left: 20px; top: 40px; font-size: 13.5px; font-weight: 500; letter-spacing: -.003em; color: rgba(255,255,255,.72); white-space: nowrap; opacity: 0; transform: translateY(-6px); transition: opacity 160ms ease, transform 400ms var(--fst-out); }
.fst-value { position: absolute; left: 19px; top: 88px; font-size: 46px; font-weight: 700; letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap; opacity: 0; transform: translateY(16px) scale(.96); transform-origin: 0 100%; transition: opacity 160ms ease, transform 400ms var(--fst-out); }
.fst-card[data-open="true"] .fst-note { opacity: 1; transform: none; transition: opacity 320ms ease 120ms, transform 520ms var(--fst-spring) 80ms; }
.fst-card[data-open="true"] .fst-value { opacity: 1; transform: none; transition: opacity 320ms ease 140ms, transform 560ms var(--fst-spring) 100ms; }
.fst-value small { font-size: 21px; font-weight: 600; letter-spacing: -.01em; margin-left: 6px; opacity: .82; }
/* the dot meter: columns light from the left, each dot a beat after the one before */
.fst-meter { position: absolute; right: 20px; top: 96px; display: grid; grid-template-columns: repeat(${COLS}, 8px); grid-auto-rows: 8px; place-items: center; opacity: 0; transition: opacity 160ms ease; }
.fst-card[data-open="true"] .fst-meter { opacity: 1; transition: opacity 300ms ease 140ms; }
.fst-meter i { display: block; width: 5.4px; height: 5.4px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(255,255,255,.3); background: rgba(255,255,255,0); transform: scale(.66); opacity: .6; transition: none; }
.fst-card[data-open="true"] .fst-meter i { transition: transform 420ms var(--fst-spring), background-color 220ms ease, box-shadow 220ms ease, opacity 220ms ease; }
.fst-card[data-open="true"] .fst-meter i[data-on="true"] { background: var(--fst-accent); box-shadow: inset 0 0 0 1px var(--fst-accent), 0 0 7px color-mix(in srgb, var(--fst-accent) 50%, transparent); transform: scale(1); opacity: 1; }
.fst-card:not([data-open="true"]) .fst-meter i { transition-delay: 0ms !important; }
@media (prefers-reduced-motion: reduce) {
  .fst-card, .fst-short, .fst-note, .fst-value, .fst-meter, .fst-meter i { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
