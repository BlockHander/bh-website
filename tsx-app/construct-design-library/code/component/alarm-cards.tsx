"use client";
// Construct Design · alarm-cards. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=alarm-cards

/**
 * ALARM CARDS
 *
 * A row of frosted glass cards over a portrait, one per alarm, the next one
 * cut off at the edge. The round key on each card switches its alarm: the key
 * springs, the card's frost goes from bright to dim and the time greys. The
 * next alarm that will ring takes the accent. Swipe the row sideways (or use
 * the arrow keys); left alone, a card switches now and then and the row
 * drifts a card along and back.
 *
 * The glass is drawn, not a backdrop-filter: every card carries a second,
 * blurred copy of the picture, lined up with the sharp one behind it and
 * pushed back by as much as the row has moved, so it frosts the same in every
 * browser and never tears while it slides.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AlarmCards onToggle={(i, on) => save(i, on)} />
 *   <AlarmCards alarms={[{ label: "Gym", time: "06:30", on: true }, …]} accent="#2f6bff" />
 *
 * Props
 *   alarms     the cards: { label, time, on }[], in the order
 *              they ring                                        four of them
 *   accent     the colour of the next alarm                     "#ff3d24"
 *   onToggle   called with (index, on) when a key is pressed
 *   portrait   the picture (407×310 shown; the eyes near the
 *              top edge)                                        "/design/components/alarm-cards/portrait.webp"
 *   frost      the same picture, blurred. Leave it out with
 *              your own picture and it is blurred live          "/design/components/alarm-cards/frost.webp"
 *   sound      a note up for on, down for off                   true
 *   autoplay   switches and drifts by itself, silently, while
 *              nobody is on it; set false in your app           true
 *
 * Keyboard: Tab through the round keys (Enter or Space switches); Left and
 * Right move the row a card. Reduced motion: the picture holds still, cards
 * change without sliding far, nothing plays by itself.
 * The pictures live in /design/components/alarm-cards/: swap them for yours.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Alarm = { label: string; time: string; on: boolean };
type Props = {
  alarms?: Alarm[];
  accent?: string;
  onToggle?: (index: number, on: boolean) => void;
  portrait?: string;
  frost?: string;
  sound?: boolean;
  autoplay?: boolean;
};

const PORTRAIT = "/design/components/alarm-cards/portrait.webp";
const FROST = "/design/components/alarm-cards/frost.webp";
const CARD = 150;
const GAP = 8;
const PAD = 16; // from the picture's edge to the first card
const TOP = 52; // the strip of picture left clear above the cards
const WIDTH = 380;

const ALARMS: Alarm[] = [
  { label: "Stand-up", time: "10:15", on: true },
  { label: "Lunch run", time: "12:30", on: true },
  { label: "School pickup", time: "15:45", on: false },
  { label: "Wind down", time: "22:30", on: true },
];

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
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

/* The picture, always laid out from the window's top left corner: once sharp
   behind the cards, and once blurred inside each card (`left`/`top` say where
   that card sits in the window). */
function Picture({ src, left = 0, top = 0 }: { src: string; left?: number; top?: number }) {
  return (
    <span className="alc-at" style={{ left: -left, top: -top }} aria-hidden>
      <span className="alc-lean">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="alc-img" src={src} alt="" draggable={false} />
      </span>
    </span>
  );
}

export default function AlarmCards({ alarms: given = ALARMS, accent = "#ff3d24", onToggle, portrait = PORTRAIT, frost, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const rowEl = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [alarms, setAlarms] = useState(given);
  const [scroll, setScroll] = useState(0); // where the row rests
  const [pop, setPop] = useState<Record<number, number>>({});
  const touched = useRef(-1e9);
  useEffect(() => setAlarms(given), [given]);

  const frostSrc = frost ?? (portrait === PORTRAIT ? FROST : portrait);
  const liveBlur = !frost && portrait !== PORTRAIT;

  // where the row may rest: on each card, and at the end with the last card a margin from the edge
  const n = alarms.length;
  const max = Math.max(0, n * (CARD + GAP) - GAP + PAD * 2 - WIDTH);
  const stops = Array.from({ length: n }, (_, i) => Math.min(i * (CARD + GAP), max)).filter((v, i, a) => a.indexOf(v) === i);
  const next = alarms.findIndex((a) => a.on); // the next one to ring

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

  const latest = useRef(alarms);
  latest.current = alarms;
  const flip = useCallback(
    (i: number, to?: boolean, quiet = false) => {
      const cur = latest.current[i];
      if (!cur) return;
      const on = to ?? !cur.on;
      if (on === cur.on) return;
      setAlarms((list) => list.map((a, j) => (j === i ? { ...a, on } : a)));
      setPop((p) => ({ ...p, [i]: (p[i] ?? 0) + 1 }));
      if (quiet) return;
      onToggle?.(i, on);
      blip(on ? { f: 620, to: 930, d: 0.055, g: 0.04 } : { f: 560, to: 350, d: 0.055, g: 0.035 });
    },
    [blip, onToggle],
  );

  /* ---------------------------------------------------------------- swipe */
  const swipe = useRef<{ x: number; from: number; id: number; moved: boolean } | null>(null);
  const moved = useRef(false);
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    swipe.current = { x: e.clientX, from: scroll, id: e.pointerId, moved: false };
    moved.current = false;
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = swipe.current;
    const el = rowEl.current;
    const box = root.current;
    if (!s || s.id !== e.pointerId || !el || !box) return;
    const scale = box.getBoundingClientRect().width / box.offsetWidth || 1;
    const dx = (e.clientX - s.x) / scale;
    if (!s.moved && Math.abs(dx) < 6) return;
    if (!s.moved) {
      s.moved = true;
      moved.current = true;
      el.setPointerCapture(e.pointerId);
      el.dataset.held = "true";
    }
    let x = s.from - dx;
    if (x < 0) x = x * 0.35;
    if (x > max) x = max + (x - max) * 0.35; // it stretches a little past each end
    el.style.setProperty("--alc-x", `${x.toFixed(1)}px`);
  };
  const up = () => {
    const s = swipe.current;
    const el = rowEl.current;
    swipe.current = null;
    if (!s || !el || !s.moved) return;
    el.dataset.held = "false";
    const x = parseFloat(el.style.getPropertyValue("--alc-x")) || 0;
    const to = stops.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
    el.style.setProperty("--alc-x", `${to}px`);
    setScroll(to);
    blip({ f: 900, d: 0.018, g: 0.02 });
  };
  // React owns the resting place; the finger writes the variable directly while it drags.
  useEffect(() => {
    rowEl.current?.style.setProperty("--alc-x", `${scroll}px`);
  }, [scroll]);

  const step = (by: number) => {
    const at = stops.reduce((best, v, i) => (Math.abs(v - scroll) < Math.abs(stops[best] - scroll) ? i : best), 0);
    const to = stops[Math.max(0, Math.min(stops.length - 1, at + by))];
    if (to !== scroll) blip({ f: 900, d: 0.018, g: 0.02 });
    setScroll(to);
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  };
  // A key that takes focus off the edge brings its card in.
  const reveal = (i: number) => {
    const left = i * (CARD + GAP);
    if (left < scroll) setScroll(stops.filter((v) => v <= left).pop() ?? 0);
    else if (left + CARD > scroll + WIDTH - PAD * 2) setScroll(stops.find((v) => v >= left + CARD - (WIDTH - PAD * 2)) ?? max);
  };

  /* Left alone: a card is switched and switched back, the row drifts a card
     along and returns. Silent, and it waits six seconds after any touch.
     DEMO: remove this effect (or pass autoplay={false}) in a real app. */
  /* switched off while a card is mid-demo: the row goes back to rest at once;
     switched on: the first step comes sooner, so the change is seen */
  const shownAutoplay = useRef(autoplay);
  const soon = useRef(false);
  useEffect(() => {
    if (shownAutoplay.current === autoplay) return;
    shownAutoplay.current = autoplay;
    if (autoplay) soon.current = true;
    else {
      setAlarms(given);
      setScroll(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const first = given[0]?.on ?? true;
    const third = given[2]?.on ?? false;
    const steps: [number, () => void][] = [
      [1900, () => flip(0, !first, true)],
      [1500, () => flip(0, first, true)],
      [1500, () => setScroll(stops[1] ?? 0)],
      [1400, () => flip(2, !third, true)],
      [1500, () => flip(2, third, true)],
      [1300, () => setScroll(0)],
    ];
    const tick = () => {
      const [wait, act] = steps[i % steps.length];
      const now = soon.current ? 450 : wait;
      soon.current = false;
      id = setTimeout(() => {
        if (performance.now() - touched.current >= 6000 && !swipe.current) {
          act();
          i += 1;
        }
        tick();
      }, now);
    };
    tick();
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, live, calm, flip, given, max]);

  // The picture leans a little to the pointer; every copy of it reads the same two numbers.
  const lean = (e: RPointerEvent<HTMLDivElement>) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse" || calm) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--alc-px", Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)).toFixed(3));
    el.style.setProperty("--alc-py", Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)).toFixed(3));
  };
  const rest = () => {
    root.current?.style.setProperty("--alc-px", "0");
    root.current?.style.setProperty("--alc-py", "0");
  };

  return (
    <div
      ref={root}
      className="alc-root"
      data-live={live}
      data-blur={liveBlur}
      style={{ "--alc-accent": accent } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={rest}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <span className="alc-pic" aria-hidden>
        <Picture src={portrait} />
      </span>
      <div
        ref={rowEl}
        className="alc-row"
        role="group"
        aria-label="Alarms"
        style={{ width: n * (CARD + GAP) - GAP }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        onClickCapture={(e) => moved.current && (e.stopPropagation(), e.preventDefault(), (moved.current = false))}
      >
        {alarms.map((a, i) => (
          <article key={i} className="alc-card" data-on={a.on} data-next={i === next} style={{ left: i * (CARD + GAP) }}>
            <span className="alc-cfrost" aria-hidden>
              <span className="alc-back">
                <Picture src={frostSrc} left={PAD + i * (CARD + GAP)} top={TOP} />
              </span>
            </span>
            <span className="alc-ctint" aria-hidden />
            <span className="alc-crim" aria-hidden />
            <span className="alc-label">{a.label}</span>
            <span className="alc-time">{a.time}</span>
            <button type="button" className="alc-sw" aria-pressed={a.on} aria-label={`${a.label}, ${a.time}`} onClick={() => flip(i)} onFocus={() => reveal(i)}>
              <span key={pop[i] ?? 0} className={pop[i] ? "alc-sw-in alc-sw-pop" : "alc-sw-in"}>
                {a.on ? "ON" : "OFF"}
              </span>
            </button>
          </article>
        ))}
      </div>
      <span className="alc-edge" aria-hidden />
    </div>
  );
}

const css = `
.alc-root {
  --alc-accent: #ff3d24; --alc-px: 0; --alc-py: 0;
  --alc-spring: cubic-bezier(.3,1.4,.5,1); --alc-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 380px; height: 288px; border-radius: 42px; overflow: hidden; isolation: isolate; color: #fff; background: #a9c4ba;
  font-family: inherit; font-weight: 500; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
  box-shadow: 0 30px 50px -30px rgba(0,0,0,.7);
}
:where(.alc-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.alc-root[data-live="false"] * { animation-play-state: paused !important; }
.alc-edge { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: inset 0 0 0 1px rgba(255,255,255,.14); }

/* the picture */
.alc-pic { position: absolute; inset: 0; display: block; }
.alc-at { position: absolute; display: block; width: 380px; height: 288px; pointer-events: none; }
.alc-lean { position: absolute; inset: 0; display: block; transform: translate3d(calc(var(--alc-px) * -6px), calc(var(--alc-py) * -4px), 0); transition: transform 600ms var(--alc-out); }
.alc-img { position: absolute; left: -13.75px; top: -11px; width: 407.5px; height: 310.2px; max-width: none; display: block; object-fit: cover; transform-origin: 50% 60%; animation: alc-drift 14s ease-in-out infinite alternate; }
@keyframes alc-drift { from { transform: translate3d(-4px, 1px, 0) scale(1.03); } to { transform: translate3d(5px, -2px, 0) scale(1.07); } }
.alc-root[data-blur="true"] .alc-cfrost .alc-img { filter: blur(26px); }

/* the cards */
.alc-row { position: absolute; left: ${PAD}px; top: ${TOP}px; height: 220px; --alc-x: 0px; transform: translate3d(calc(var(--alc-x) * -1), 0, 0); transition: transform 620ms var(--alc-spring); touch-action: pan-y; }
.alc-row[data-held="true"], .alc-row[data-held="true"] .alc-back { transition: none; }
.alc-card { position: absolute; top: 0; width: 150px; height: 220px; border-radius: 36px; isolation: isolate; box-shadow: 0 18px 30px -22px rgba(0,0,0,.6); }
.alc-cfrost { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; display: block; z-index: -3; filter: brightness(.9) saturate(1.25); transition: filter 520ms var(--alc-out); }
/* the copy inside a card is pushed back by as much as the row has moved, so it stays on the picture */
.alc-back { position: absolute; inset: 0; display: block; transform: translate3d(var(--alc-x), 0, 0); transition: transform 620ms var(--alc-spring); }
.alc-cfrost .alc-lean { transform: translate3d(calc(var(--alc-px) * -13px), calc(var(--alc-py) * -9px), 0) scale(1.08); transform-origin: 190px 162px; }
.alc-ctint { position: absolute; inset: 0; border-radius: inherit; z-index: -2; pointer-events: none; background: linear-gradient(165deg, rgba(255,255,255,.2), rgba(255,255,255,.07) 60%, rgba(255,255,255,.12)); transition: opacity 520ms var(--alc-out);
  box-shadow: inset 0 0 22px rgba(255,255,255,.1), inset 0 -18px 30px -20px rgba(0,0,0,.35); }
.alc-ctint::after { content: ""; position: absolute; inset: 0; border-radius: inherit; opacity: 0; transition: opacity 520ms var(--alc-out);
  background: radial-gradient(120% 90% at 20% 8%, var(--alc-accent), color-mix(in srgb, var(--alc-accent) 55%, transparent) 62%, color-mix(in srgb, var(--alc-accent) 28%, transparent)); }
/* the rim: a hairline that is bright where the light comes from and nearly gone opposite */
.alc-crim { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; padding: 1.2px; z-index: -1; opacity: .8;
  background: linear-gradient(150deg, rgba(255,255,255,.85), rgba(255,255,255,.2) 28%, rgba(255,255,255,.06) 58%, rgba(255,255,255,.45));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.alc-card[data-on="true"][data-next="true"] .alc-cfrost { filter: brightness(1.12) saturate(1.5); }
.alc-card[data-on="true"][data-next="true"] .alc-ctint::after { opacity: .6; }
.alc-card[data-on="false"] .alc-cfrost { filter: brightness(.46) saturate(.7); }
.alc-card[data-on="false"] .alc-ctint { opacity: .35; }

.alc-label { position: absolute; left: 14px; right: 10px; bottom: 60px; font-size: 15.5px; font-weight: 500; letter-spacing: -.01em; color: rgba(255,255,255,.62); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color 420ms; }
.alc-time { position: absolute; left: 12px; bottom: 12px; font-size: 45px; font-weight: 300; letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; transition: color 420ms; text-shadow: 0 1px 16px rgba(0,0,0,.16); }
.alc-card[data-on="false"] .alc-time { color: rgba(255,255,255,.4); }
.alc-card[data-on="false"] .alc-label { color: rgba(255,255,255,.34); }
.alc-card[data-on="true"][data-next="true"] .alc-label { color: rgba(255,255,255,.8); }

.alc-sw { position: absolute; left: 12px; top: 12px; width: 52px; height: 52px; border-radius: 50%; z-index: 1; }
.alc-root .alc-sw:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.alc-sw-in { position: absolute; inset: 0; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 700; letter-spacing: .02em; text-align: center;
  background: rgba(255,255,255,.2); box-shadow: inset 0 0 0 1px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.3); transition: background-color 420ms var(--alc-out), color 420ms, transform 160ms var(--alc-out); }
.alc-sw:active .alc-sw-in { transform: scale(.9); }
.alc-sw-pop { animation: alc-pop 520ms var(--alc-spring); }
@keyframes alc-pop { 0% { transform: scale(.78); } 100% { transform: scale(1); } }
.alc-card[data-on="true"][data-next="true"] .alc-sw-in { background: color-mix(in srgb, var(--alc-accent) 82%, #fff); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 0 rgba(255,255,255,.4), 0 6px 16px -6px var(--alc-accent); }
.alc-card[data-on="false"] .alc-sw-in { background: rgba(0,0,0,.34); color: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }

@media (prefers-reduced-motion: reduce) {
  .alc-img { animation: none !important; transform: scale(1.04); }
  .alc-lean, .alc-row, .alc-back, .alc-cfrost, .alc-ctint, .alc-ctint::after { transition-duration: 1ms !important; }
  .alc-sw-pop { animation: none; }
}
`;
