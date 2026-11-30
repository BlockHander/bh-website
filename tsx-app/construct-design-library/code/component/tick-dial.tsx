"use client";
// Construct Design · tick-dial. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tick-dial

/**
 * TICK DIAL
 *
 * An arc of sixty-one fine ticks, like the scale of an instrument, and one
 * lit wedge on it. Drag anywhere along the arc and the wedge follows your
 * hand; the ticks next to it grow toward the middle and the ones it has
 * passed stay brighter than the ones still ahead. A big reading sits inside
 * the arc. By default it is a day of light: the arc runs from sunrise to
 * sunset, the reading is the time under the wedge and the line below says how
 * much light is left. Give it min, max and format and it is any gauge.
 * Left alone, the wedge wanders along the arc by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TickDial onChange={(minutes) => setTime(minutes)} />
 *   <TickDial min={0} max={100} defaultValue={64} format={(v) => `${Math.round(v)}%`} note={() => "Brightness"} />
 *
 * Props
 *   min, max      the two ends of the arc                    412, 1188 (06:52 and 19:48, in minutes)
 *   defaultValue  where the wedge starts                     866 (14:26)
 *   format        the reading and the two end labels         minutes as "14:26"
 *   note          the small line under the reading           "5 h 22 min of light left"
 *   accent        the ticks                                  "#eaf20c"
 *   tone          the pool of colour behind the dial         "#7c1450"
 *   onChange      called with the value when a person moves it
 *   sound         a fine tick for every mark the wedge crosses  true
 *   autoplay      wanders by itself while nobody is on it    true
 *
 * Keyboard: the dial is a slider. Arrow keys move one tick, Page Up and Page
 * Down five, Home and End go to the ends. Touch: drag on the arc.
 * Reduced motion: the wedge jumps instead of gliding, nothing moves by itself.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  min?: number;
  max?: number;
  defaultValue?: number;
  format?: (value: number) => string;
  note?: (value: number, max: number) => string;
  accent?: string;
  tone?: string;
  onChange?: (value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const TICKS = 61;
const SPAN = 200; // degrees of arc, centred on straight up
const clock = (m: number) => `${String(Math.floor(Math.round(m) / 60)).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;
const light = (m: number, max: number) => {
  const d = Math.max(0, Math.round(max - m));
  return `${Math.floor(d / 60)} h ${String(d % 60).padStart(2, "0")} min of light left`;
};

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

/* Each tick knows two numbers: --k, how close it is to the wedge (0 to 1),
   and --p, whether the wedge has passed it. */
const tickK = (i: number, at: number) => {
  const k = Math.max(0, 1 - Math.abs(i - at) / 3.4);
  return k * k * (3 - 2 * k);
};
function paint(el: HTMLElement, at: number) {
  const list = el.children;
  for (let i = 0; i < list.length; i++) {
    const s = (list[i] as HTMLElement).style;
    s.setProperty("--tkd-k", tickK(i, at).toFixed(3));
    s.setProperty("--tkd-p", i <= at ? "1" : "0");
  }
}

export default function TickDial({ min = 412, max = 1188, defaultValue = 866, format = clock, note = light, accent = "#eaf20c", tone = "#7c1450", onChange, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const dial = useRef<HTMLSpanElement>(null);
  const hub = useRef<HTMLSpanElement>(null);
  const blip = useBlip(sound);
  const span = max - min || 1;
  const toAt = useCallback((v: number) => ((Math.min(max, Math.max(min, v)) - min) / span) * (TICKS - 1), [min, max, span]);
  const [value, setValue] = useState(defaultValue);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const [held, setHeld] = useState(false);
  const s = useRef({ at: toAt(defaultValue), goal: toAt(defaultValue), busy: false, drag: false, quiet: 0, shown: Math.round(toAt(defaultValue)), mark: Math.round(toAt(defaultValue)), wait: 0 });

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

  /* a person moved it: the wedge heads there, the reading changes now */
  const move = useCallback(
    (at: number) => {
      const a = Math.min(TICKS - 1, Math.max(0, at));
      s.current.goal = a;
      const v = min + (a / (TICKS - 1)) * span;
      setValue(v);
      onChange?.(v);
      const mark = Math.round(a);
      if (mark !== s.current.mark) {
        s.current.mark = mark;
        blip([{ f: 1500 + mark * 9, d: 0.014, g: 0.022 }]);
      }
    },
    [min, span, onChange, blip],
  );

  /* ---- one loop: the wedge glides to its goal; alone, the goal wanders */
  useEffect(() => {
    const el = dial.current;
    if (!el) return;
    if (calm) {
      s.current.at = s.current.goal;
      paint(el, s.current.at);
      return;
    }
    if (!live) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const a = s.current;
      if (autoplay && !a.busy && now > a.wait) {
        /* a slow walk between a quarter and nine tenths of the arc */
        const t = now / 1000;
        a.goal = (TICKS - 1) * (0.575 + 0.3 * Math.sin(t * 0.42) + 0.05 * Math.sin(t * 1.3));
        const shown = Math.round(a.goal * 4);
        if (shown !== a.shown) {
          a.shown = shown;
          setValue(min + (a.goal / (TICKS - 1)) * span);
        }
      }
      a.at += (a.goal - a.at) * Math.min(1, dt * (a.drag ? 22 : 9));
      paint(el, a.at);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, autoplay, min, span, value]);

  /* ---- the pointer: its angle around the hub is the place on the arc */
  const atFrom = (e: RPointerEvent<HTMLDivElement>) => {
    const h = hub.current;
    if (!h) return s.current.goal;
    const r = h.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    let deg = (Math.atan2(dx, -dy) * 180) / Math.PI; // 0 is straight up, clockwise
    if (Math.abs(deg) > SPAN / 2) deg = (dx < 0 ? -1 : 1) * (SPAN / 2);
    return ((deg + SPAN / 2) / SPAN) * (TICKS - 1);
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.current.drag = true;
    s.current.busy = true;
    setHeld(true);
    move(atFrom(e));
  };
  const drag = (e: RPointerEvent<HTMLDivElement>) => {
    if (s.current.drag) move(atFrom(e));
  };
  const up = () => {
    if (!s.current.drag) return;
    s.current.drag = false;
    setHeld(false);
  };
  const rest = () => {
    if (s.current.drag) return;
    s.current.busy = false;
    s.current.wait = performance.now() + 1800; // it starts wandering again a little later
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const a = s.current.goal;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowUp" ? a + 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? a - 1 : e.key === "PageUp" ? a + 5 : e.key === "PageDown" ? a - 5 : e.key === "Home" ? 0 : e.key === "End" ? TICKS - 1 : null;
    if (to === null) return;
    e.preventDefault();
    s.current.busy = true;
    move(Math.round(to));
  };

  const marks = useMemo(
    () =>
      Array.from({ length: TICKS }, (_, n) => (
        <i key={n} style={{ "--tkd-a": `${(-SPAN / 2 + (SPAN * n) / (TICKS - 1)).toFixed(2)}deg`, "--tkd-k": tickK(n, toAt(defaultValue)).toFixed(3), "--tkd-p": n <= toAt(defaultValue) ? 1 : 0 } as CSSProperties} />
      )),
    [defaultValue, toAt],
  );

  return (
    <div
      ref={root}
      className="tkd-root"
      data-live={live}
      data-held={held}
      style={{ "--tkd-accent": accent, "--tkd-tone": tone } as CSSProperties}
      onPointerDown={down}
      onPointerMove={drag}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={() => (s.current.busy = true)}
      onPointerLeave={rest}
    >
      <style>{css}</style>
      <span className="tkd-glow" aria-hidden />
      <div
        className="tkd-face"
        role="slider"
        tabIndex={0}
        aria-label="Time of day"
        aria-valuemin={Math.round(min)}
        aria-valuemax={Math.round(max)}
        aria-valuenow={Math.round(value)}
        aria-valuetext={`${format(value)}, ${note(value, max)}`}
        onKeyDown={key}
        onFocus={() => (s.current.busy = true)}
        onBlur={rest}
      >
        <span ref={dial} className="tkd-dial" aria-hidden>
          {marks}
        </span>
        <span ref={hub} className="tkd-hub" aria-hidden />
        <span className="tkd-read" aria-hidden>
          <span className="tkd-value">{format(value)}</span>
          <span className="tkd-note">{note(value, max)}</span>
        </span>
        <span className="tkd-ends" aria-hidden>
          <span>{format(min)}</span>
          <span>{format(max)}</span>
        </span>
      </div>
    </div>
  );
}

const css = `
.tkd-root {
  --tkd-accent: #eaf20c; --tkd-tone: #7c1450; --tkd-r: 128px;
  position: relative; width: 320px; height: 198px; color: #fff; font: inherit; isolation: isolate;
  user-select: none; -webkit-user-select: none; touch-action: none; cursor: grab; -webkit-tap-highlight-color: transparent;
}
.tkd-root[data-held="true"] { cursor: grabbing; }
.tkd-glow { position: absolute; left: 50%; top: 112px; width: 420px; height: 330px; transform: translate(-50%, -50%); z-index: -1; pointer-events: none; border-radius: 50%;
  background: radial-gradient(closest-side, var(--tkd-tone) 0%, color-mix(in srgb, var(--tkd-tone) 74%, transparent) 30%, color-mix(in srgb, var(--tkd-tone) 26%, transparent) 62%, transparent 100%);
  animation: tkd-breathe 7s ease-in-out infinite alternate; }
.tkd-root[data-live="false"] .tkd-glow { animation-play-state: paused; }
@keyframes tkd-breathe { from { opacity: .8; transform: translate(-50%, -50%) scale(.95); } to { opacity: 1; transform: translate(-50%, -50%) scale(1.05); } }
.tkd-face { position: absolute; inset: 0; border-radius: 28px; outline: none; }
.tkd-face:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.tkd-dial { position: absolute; left: 50%; top: 12px; width: 0; height: var(--tkd-r); }
.tkd-dial i { --tkd-k: 0; --tkd-p: 0; --tkd-grow: 17px; position: absolute; left: -1.25px; top: 0; width: 2.5px; height: calc(11px + var(--tkd-grow) * var(--tkd-k)); border-radius: 2px;
  background: var(--tkd-accent); opacity: calc(.24 + .3 * var(--tkd-p) + .6 * var(--tkd-k));
  transform-origin: 50% var(--tkd-r); transform: rotate(var(--tkd-a)); }
.tkd-root[data-held="true"] .tkd-dial i { --tkd-grow: 23px; }
.tkd-hub { position: absolute; left: 50%; top: calc(12px + var(--tkd-r)); width: 0; height: 0; }
.tkd-read { position: absolute; left: 0; right: 0; top: 72px; display: grid; justify-items: center; gap: 3px; pointer-events: none; }
.tkd-value { font-size: 44px; font-weight: 700; letter-spacing: -.03em; line-height: 1; font-variant-numeric: tabular-nums; }
.tkd-note { font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.66); font-variant-numeric: tabular-nums; }
.tkd-ends { position: absolute; left: 50%; top: calc(12px + var(--tkd-r) + 32px); width: calc(var(--tkd-r) * 2 - 6px); transform: translateX(-50%); display: flex; justify-content: space-between; pointer-events: none;
  font-size: 12px; font-weight: 500; color: rgba(255,255,255,.5); font-variant-numeric: tabular-nums; }
.tkd-ends span { width: 0; display: flex; justify-content: center; white-space: nowrap; }
@media (prefers-reduced-motion: reduce) { .tkd-glow { animation: none; } }
`;
