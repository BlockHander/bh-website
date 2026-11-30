"use client";
// Construct Design · select-menu. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=select-menu

/**
 * SELECT MENU
 *
 * A select with no dropdown panel. Closed, it is one pill with the edges of
 * the other choices tucked behind it, like a small deck: you can see there
 * is more. Press it and the deck deals itself out into a column, each pill
 * springing to its place, the nearest ones first. Run down the column and
 * the pill under you turns to ink and swells, nudging its neighbours apart.
 * Let go on one (or click it) and it takes the front; the rest slip back
 * behind it. One gesture does it all: press, slide, release.
 *
 * Left alone it deals, picks and gathers by itself, silently; it stops the
 * moment you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SelectMenu label="Status" options={[{ label: "Todo", color: "#8a8a87", fill: 0 }, …]} onChange={(i) => save(i)} />
 *
 * Props
 *   label         the field's name (read to screen readers, shown small)  "Status"
 *   options       { label, color, fill }[] (fill 0–1 is how much of the
 *                 ring is filled; -1 draws it dashed)                     five issue statuses
 *   defaultIndex  the option chosen at first                               2
 *   tone          the pill you are on                                      "#17181a"
 *   autoplay      play by itself while nobody is using it                  true
 *   sound         a pop when it deals, a tick per pill, a click on choose  true
 *   onChange      called with the chosen index and label
 *
 * Keyboard: Enter, Space or ↓/↑ deal it out; ↑/↓ and Home/End move, typing
 * jumps to a match, Enter or Space chooses, Esc or Tab gathers it again.
 * Reduced motion: the pills change place at once, nothing springs.
 */

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files). Silent
   when `sound` is false, when the page sets <html data-cd-mute="1">, and
   until the visitor has interacted with the page. The AudioContext is
   created on the first sound, not before. Delete the hook and its calls to
   make the block silent for good. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.03, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

type Option = { label: string; color: string; fill: number };
type Props = {
  label?: string;
  options?: Option[];
  defaultIndex?: number;
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (index: number, label: string) => void;
};

const DEFAULT_OPTIONS: Option[] = [
  { label: "Backlog", color: "#a3a3a0", fill: -1 },
  { label: "Todo", color: "#8a8a87", fill: 0 },
  { label: "In progress", color: "#f0a01a", fill: 0.5 },
  { label: "In review", color: "#2f6bff", fill: 0.75 },
  { label: "Done", color: "#1f9d55", fill: 1 },
];

const H = 46; //    a pill
const GAP = 8; //   between pills, dealt out
const FAN = 7; //   how far each tucked pill peeks out, px

function Ring({ o }: { o: Option }) {
  const r = 3;
  const c = 2 * Math.PI * r;
  return (
    <svg className="sm-ring" width="18" height="18" viewBox="0 0 16 16" aria-hidden>
      {o.fill >= 1 ? (
        <>
          <circle cx="8" cy="8" r="7" fill={o.color} />
          <path d="M5 8.3 7.1 10.4 11 5.9" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <circle cx="8" cy="8" r="6.2" fill="none" stroke={o.color} strokeWidth="1.6" strokeDasharray={o.fill < 0 ? "2.3 2.1" : undefined} />
          {o.fill > 0 && (
            <circle cx="8" cy="8" r={r} fill="none" stroke={o.color} strokeWidth={r * 2} strokeDasharray={`${c * o.fill} ${c}`} transform="rotate(-90 8 8)" />
          )}
        </>
      )}
    </svg>
  );
}

export default function SelectMenu({
  label = "Status",
  options = DEFAULT_OPTIONS,
  defaultIndex = 2,
  tone = "#17181a",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const n = options.length;
  const root = useRef<HTMLDivElement>(null);
  const pills = useRef<(HTMLButtonElement | null)[]>([]);
  const [sel, setSel] = useState(() => Math.max(0, Math.min(n - 1, defaultIndex)));
  const [open, setOpen] = useState(false);
  const [settled, setSettled] = useState(false); // dealt out and at rest
  const [hov, setHov] = useState(-1);
  const [picked, setPicked] = useState(-1);
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay);

  useEffect(() => setSel(Math.max(0, Math.min(n - 1, defaultIndex))), [defaultIndex, n]);

  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
    },
    [],
  );

  const selRef = useRef(sel);
  selRef.current = sel;
  const closing = useRef(false);

  const deal = (quiet = false) => {
    closing.current = false;
    setOpen(true);
    setSettled(false);
    setHov(selRef.current);
    if (!quiet) blip({ f: 420, to: 700, d: 0.045, g: 0.035 });
    later(() => setSettled(true), 460);
  };
  const gather = (refocus = false) => {
    setOpen(false);
    setSettled(false);
    setHov(-1);
    if (refocus) later(() => pills.current[selRef.current]?.focus(), 0);
  };

  const choose = (i: number, quiet = false) => {
    if (closing.current) return;
    closing.current = true;
    const inside = !!root.current && root.current.contains(document.activeElement);
    setSel(i);
    selRef.current = i;
    setPicked(i);
    if (!quiet) {
      blip({ f: 900, to: 620, d: 0.03, g: 0.04, type: "triangle" });
      blip({ f: 1320, d: 0.04, g: 0.025, at: 0.05 });
      onChange?.(i, options[i].label);
    }
    later(() => gather(inside && !quiet), 170);
    later(() => setPicked(-1), 620);
  };

  // Press, slide, release: the press deals, the release chooses.
  const press = useRef({ on: false, at: 0, skipClick: false });
  const pillAt = (x: number, y: number) => {
    const el = document.elementFromPoint(x, y);
    const hit = el && root.current?.contains(el) ? (el as HTMLElement).closest<HTMLElement>("[data-i]") : null;
    return hit ? Number(hit.dataset.i) : -1;
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (open || e.button !== 0) return;
    press.current = { on: true, at: e.timeStamp, skipClick: true };
    deal();
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!open) return;
    const i = pillAt(e.clientX, e.clientY);
    if (i >= 0 && i !== hov) {
      setHov(i);
      blip({ f: 1500, d: 0.012, g: 0.014, type: "triangle" });
    }
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = press.current;
    if (!p.on) return;
    p.on = false;
    const i = pillAt(e.clientX, e.clientY);
    if (i >= 0 && i !== sel && e.timeStamp - p.at > 240) {
      p.skipClick = false;
      choose(i);
    }
  };

  // A click outside, or focus leaving, gathers it.
  useEffect(() => {
    if (!open) return;
    const el = root.current;
    const out = (e: PointerEvent) => {
      if (el && !el.contains(e.target as Node)) gather();
    };
    document.addEventListener("pointerdown", out);
    return () => document.removeEventListener("pointerdown", out);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const typed = useRef({ s: "", t: 0 });
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const go = (i: number) => {
      const j = Math.max(0, Math.min(n - 1, i));
      setHov(j);
      pills.current[j]?.focus();
      blip({ f: 1500, d: 0.012, g: 0.014, type: "triangle" });
    };
    if (!open) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        deal();
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      go((hov < 0 ? sel : hov) + 1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      go((hov < 0 ? sel : hov) - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(n - 1);
    } else if (e.key === "Escape") {
      e.preventDefault();
      gather(true);
    } else if (e.key === "Tab") {
      gather();
    }
    if (e.key.length === 1 && e.key !== " " && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const now = e.timeStamp;
      typed.current.s = now - typed.current.t > 700 ? e.key.toLowerCase() : typed.current.s + e.key.toLowerCase();
      typed.current.t = now;
      const j = options.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.s));
      if (j >= 0) {
        if (open) go(j);
        else if (j !== sel) {
          setSel(j);
          onChange?.(j, options[j].label);
          later(() => pills.current[j]?.focus(), 0);
        }
      }
    }
  };

  // A new tone is shown at once: the deck deals out (the pill you are on wears it) and gathers again. Silent.
  const showT = useRef(0);
  const shownTone = useRef(tone);
  useEffect(() => {
    if (shownTone.current === tone) return;
    shownTone.current = tone;
    if (open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // dealt out already: the pill under you changes on the spot
    deal(true);
    clearTimeout(showT.current);
    showT.current = window.setTimeout(() => gather(), 1300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tone]);
  useEffect(() => () => clearTimeout(showT.current), []);

  // THE DEMO: deal, walk to another pill, choose it, gather. Silent.
  const tour = useRef(0);
  useEffect(() => {
    if (!idle) return;
    let t = 0;
    const cycle = () => {
      clearTimeout(showT.current); // a tone being shown stays dealt out: the tour carries on from it
      const from = selRef.current;
      const to = (from + [2, 3, 1, 4][tour.current++ % 4]) % n;
      let at = from;
      deal(true);
      const walk = () => {
        if (at === to) {
          t = window.setTimeout(() => {
            choose(to, true);
            t = window.setTimeout(cycle, 2000);
          }, 460);
          return;
        }
        at += to > at ? 1 : -1;
        setHov(at);
        t = window.setTimeout(walk, 250);
      };
      t = window.setTimeout(walk, 760);
    };
    t = window.setTimeout(cycle, 1100);
    return () => {
      clearTimeout(t);
      gather();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle, n]);

  // Where each pill is. Closed: the chosen one in the middle, the others
  // tucked behind it by how far they are from it. Open: its own slot.
  const mid = ((n - 1) * (H + GAP)) / 2;
  const depth = new Map<number, number>();
  options
    .map((_, i) => i)
    .filter((i) => i !== sel)
    .sort((a, b) => Math.abs(a - sel) - Math.abs(b - sel) || a - b)
    .forEach((i, k) => depth.set(i, k + 1));
  const far = Math.max(sel, n - 1 - sel);

  return (
    <div
      className="sm-root"
      ref={root}
      data-open={open || undefined}
      style={{ "--sm-tone": tone, height: n * H + (n - 1) * GAP } as CSSProperties}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerLeave={() => open && setHov(-1)}
      onKeyDown={onKey}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget as Node | null)) gather();
      }}
    >
      <style>{css}</style>
      <span className="sm-label" id={`${uid}-l`} style={{ top: mid - 26 }}>
        {label}
      </span>
      <div className="sm-deck" role={open ? "listbox" : undefined} aria-labelledby={open ? `${uid}-l` : undefined}>
        {options.map((o, i) => {
          const d = depth.get(i) ?? 0;
          const dist = Math.abs(i - sel);
          const style: CSSProperties = open
            ? {
                transform: `translate3d(0, ${i * (H + GAP) + (hov < 0 || i === hov ? 0 : i < hov ? -3 : 3)}px, 0) scale(${i === hov ? 1.045 : 1})`,
                zIndex: i === hov ? n + 1 : n - d,
                transitionDelay: settled ? "0ms" : `${dist * 34}ms`,
              }
            : {
                transform: `translate3d(0, calc(${mid}px + ${Math.min(d, 2)} * var(--sm-fan)), 0) scale(${1 - Math.min(d, 3) * 0.07})`,
                zIndex: n - d,
                opacity: d > 2 ? 0 : 1,
                transitionDelay: `${(far - dist) * 16}ms`,
              };
          return (
            <button
              key={i}
              ref={(el) => {
                pills.current[i] = el;
              }}
              type="button"
              className="sm-pill"
              data-i={i}
              data-sel={i === sel ? "" : undefined}
              data-hov={open && i === hov ? "" : undefined}
              data-pop={i === picked ? "" : undefined}
              data-settled={settled ? "" : undefined}
              role={open ? "option" : undefined}
              aria-selected={open ? i === sel : undefined}
              aria-haspopup={!open && i === sel ? "listbox" : undefined}
              aria-expanded={!open && i === sel ? false : undefined}
              aria-label={!open && i === sel ? `${label}: ${o.label}` : undefined}
              aria-hidden={!open && i !== sel ? true : undefined}
              tabIndex={open ? (i === (hov < 0 ? sel : hov) ? 0 : -1) : i === sel ? 0 : -1}
              style={style}
              onFocus={() => open && setHov(i)}
              onClick={() => {
                if (press.current.skipClick) {
                  press.current.skipClick = false;
                  return;
                }
                if (!open) deal();
                else choose(i);
              }}
            >
              <span className="sm-face">
                <Ring o={o} />
                <span className="sm-text">{o.label}</span>
                <span className="sm-end" aria-hidden>
                  <svg className="sm-chev" width="12" height="16" viewBox="0 0 12 16">
                    <path d="M3 6 6 3l3 3M3 10l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg className="sm-check" width="14" height="14" viewBox="0 0 14 14">
                    <path d="M2.6 7.4 5.7 10.4 11.4 3.9" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" pathLength={1} />
                  </svg>
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

const css = `
.sm-root {
  --sm-ink: #17181a;
  --sm-fan: ${FAN}px;
  --sm-spring: cubic-bezier(.3, 1.45, .45, 1);
  position: relative;
  width: 224px;
  font-family: inherit;
  color: var(--sm-ink);
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
.sm-root:not([data-open]):hover { --sm-fan: 10px; }
.sm-label {
  position: absolute;
  left: 18px;
  font-size: 13px;
  font-weight: 500;
  line-height: 16px;
  color: #8a8a87;
  transition: opacity 200ms 160ms, transform 420ms var(--sm-spring) 160ms;
  pointer-events: none;
}
.sm-root[data-open] .sm-label { opacity: 0; transform: translateY(6px); transition: opacity 90ms, transform 120ms; }
.sm-deck { position: absolute; inset: 0; }

.sm-pill {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: ${H}px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: left;
  cursor: pointer;
  touch-action: none;
  pointer-events: none;
  outline: 0;
  transform-origin: 50% 50%;
  will-change: transform;
  /* gathering: quick, with a small give at the end */
  transition: transform 340ms cubic-bezier(.3, 1.2, .5, 1), opacity 200ms;
}
.sm-pill[data-sel], .sm-root[data-open] .sm-pill { pointer-events: auto; }
/* dealing out: slower, springier */
.sm-root[data-open] .sm-pill { transition: transform 560ms var(--sm-spring), opacity 160ms; }
/* following the pointer once dealt: light and quick */
.sm-root[data-open] .sm-pill[data-settled] { transition: transform 300ms var(--sm-spring), opacity 160ms; }

.sm-face {
  display: flex;
  align-items: center;
  gap: 11px;
  height: 100%;
  padding: 0 16px 0 15px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07), 0 1px 1px rgba(0, 0, 0, 0.04), 0 4px 10px -4px rgba(0, 0, 0, 0.12);
  transition: background 140ms, color 140ms, box-shadow 200ms, transform 160ms cubic-bezier(.3, 1.4, .5, 1);
}
.sm-pill:not([data-sel]) .sm-face { background: #fbfbfb; }
.sm-root[data-open] .sm-pill .sm-face { background: #fff; }
.sm-root[data-open] .sm-pill[data-hov] .sm-face {
  background: var(--sm-tone);
  color: #fff;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07), 0 2px 3px rgba(0, 0, 0, 0.08), 0 14px 22px -10px rgba(0, 0, 0, 0.34);
}
.sm-pill:active .sm-face { transform: scale(0.97); }
.sm-pill[data-pop] .sm-face { animation: sm-pop 460ms var(--sm-spring); }
.sm-pill:focus-visible .sm-face { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--sm-tone); }
.sm-ring { flex: none; }
.sm-text { flex: 1; min-width: 0; font-size: 16px; font-weight: 500; letter-spacing: -0.01em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.sm-end { position: relative; flex: none; width: 14px; height: 16px; }
.sm-end svg { position: absolute; left: 50%; top: 50%; translate: -50% -50%; }
.sm-chev { color: #9a9a97; opacity: 0; transition: opacity 160ms; }
.sm-root:not([data-open]) .sm-pill[data-sel] .sm-chev { opacity: 1; transition: opacity 200ms 200ms; }
.sm-check path { stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms; }
.sm-root[data-open] .sm-pill[data-sel] .sm-check path { stroke-dashoffset: 0; transition: stroke-dashoffset 300ms cubic-bezier(.5, 0, .2, 1) 120ms; }

@keyframes sm-pop { 0% { transform: scale(0.93); } 100% { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .sm-pill, .sm-root[data-open] .sm-pill, .sm-root[data-open] .sm-pill[data-settled], .sm-face, .sm-label { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .sm-pill[data-pop] .sm-face { animation: none; }
}
`;
