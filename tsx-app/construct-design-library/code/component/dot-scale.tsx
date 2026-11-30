"use client";
// Construct Design · dot-scale. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-scale

/**
 * DOT SCALE
 *
 * A setting as a column of numbers set in dots, the way a thermostat or an
 * oven would write them. Seven values stand over each other; the one in the
 * middle is the one that is set, full size and bright, and the others get
 * smaller and dimmer the further they are from it. Drag the column and it
 * rolls under your finger; flick it and it carries on, then comes to rest on
 * a value. The wheel and the arrow keys roll it a step at a time.
 *
 * The trick is one number. The column carries --dsc-pos (which value is in
 * the middle, a fraction while it moves) and every value works out its own
 * place, size and brightness from it in CSS. Dragging, a flick, the wheel
 * and the keys only ever move that number.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DotScale />
 *   <DotScale unit="%" min={0} max={100} step={10} value={70} onChange={setBrightness} />
 *
 * Props
 *   min, max  the ends of the scale                 16 and 30 (0 and 100 for "%")
 *   step      from one value to the next            1 (10 for "%")
 *   value     where it starts                       23 (70 for "%")
 *   unit      "°", "%" or ""                        "°"
 *   tone      the colour of the dots                "#f4f4f2"
 *   onChange  called with the value when a person changes it
 *   sound     a tick for every value that passes    true
 *   autoplay  rolls a step now and then while nobody is on it   true
 *
 * Keyboard: it is a slider. ↑/↓ one step, Page Up/Down three, Home/End the
 * ends. The scroll wheel rolls it once the pointer has moved onto it, so a
 * page scrolling past never gets caught.
 * Reduced motion: the column jumps to the value, nothing rolls by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  unit?: "°" | "%" | "";
  tone?: string;
  onChange?: (value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* ------------------------------------------------------------------- dots
   The library's dot font: seven rows per glyph, "1" is a lit dot. */
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["01110", "10001", "00001", "00110", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "°": ["010", "101", "010", "000", "000", "000", "000"],
  "%": ["11001", "11010", "00010", "00100", "01000", "01011", "10011"],
  "-": ["00000", "00000", "00000", "01110", "00000", "00000", "00000"],
  " ": ["00", "00", "00", "00", "00", "00", "00"],
};
const r2 = (n: number) => Math.round(n * 100) / 100;

/** A text set in dots, as one SVG path (a small circle per lit dot). */
function Dots({ text, pitch }: { text: string; pitch: number }) {
  const rad = pitch * 0.43;
  let d = "";
  let x = 0;
  for (const ch of text) {
    const g = FONT[ch] ?? FONT[" "];
    const w = g[0].length;
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < w; c++)
        if (g[r][c] === "1") d += `M${r2((x + c + 0.5) * pitch - rad)} ${r2((r + 0.5) * pitch)}a${r2(rad)} ${r2(rad)} 0 1 0 ${r2(rad * 2)} 0a${r2(rad)} ${r2(rad)} 0 1 0 ${r2(-rad * 2)} 0Z`;
    x += w + 1;
  }
  const width = r2(Math.max(0, x - 1) * pitch);
  const height = r2(7 * pitch);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden focusable="false">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number) => {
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
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.03, t + 0.002);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.016);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.03);
      } catch {
        /* sound is a nicety; never let it break the component */
      }
    },
    [on],
  );
}

const GAP = 50; // px from one value to the next
const WALK = [1, 1, -3, 2, 2, -1, -2]; // the steps it takes by itself

export default function DotScale({ min, max, step, value, unit = "°", tone = "#f4f4f2", onChange, sound = true, autoplay = true }: Props) {
  const pct = unit === "%";
  const lo = min ?? (pct ? 0 : 16);
  const hi = Math.max(max ?? (pct ? 100 : 30), lo);
  const by = Math.max(step ?? (pct ? 10 : 1), 0.0001);
  const count = Math.max(1, Math.round((hi - lo) / by) + 1);
  const values = Array.from({ length: count }, (_, i) => r2(lo + i * by));
  const top = count - 1;
  const start = Math.max(0, Math.min(top, Math.round(((value ?? (pct ? 70 : 23)) - lo) / by)));

  const root = useRef<HTMLDivElement>(null);
  const tick = useTick(sound);
  const [index, setIndex] = useState(start);
  const [beat, setBeat] = useState(0); // counts steps; the glow behind the middle value pulses on each
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const first = useRef(start); // the place it was drawn at on the server; React never rewrites it
  const pos = useRef(start);
  const vel = useRef(0);
  const goal = useRef(start);
  const shown = useRef(start);
  const frame = useRef(0);
  const busy = useRef(false);
  const armed = useRef(false); // the pointer has moved on it: the wheel may roll it
  const drag = useRef<{ id: number; y: number; at: number; lastY: number; lastT: number; v: number } | null>(null);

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
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const write = () => root.current?.style.setProperty("--dsc-pos", pos.current.toFixed(3));
  const settle = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (calm) {
      pos.current = goal.current;
      vel.current = 0;
      return write();
    }
    let last = performance.now();
    const run = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      vel.current += ((goal.current - pos.current) * 190 - vel.current * 24) * dt; // a spring, a little under-damped
      pos.current += vel.current * dt;
      if (Math.abs(goal.current - pos.current) < 0.002 && Math.abs(vel.current) < 0.02) {
        pos.current = goal.current;
        vel.current = 0;
        return write();
      }
      write();
      frame.current = requestAnimationFrame(run);
    };
    frame.current = requestAnimationFrame(run);
  }, [calm]);

  /** The value in the middle is now `i`. */
  const show = useCallback(
    (i: number, quiet: boolean) => {
      if (i === shown.current) return;
      shown.current = i;
      setIndex(i);
      setBeat((b) => b + 1);
      if (!quiet) {
        onChange?.(values[i]);
        tick(1350 + (i / Math.max(1, top)) * 700);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onChange, tick, top, lo, by],
  );
  const go = useCallback(
    (i: number, quiet = false) => {
      const to = Math.max(0, Math.min(top, i));
      goal.current = to;
      show(to, quiet);
      settle();
    },
    [top, show, settle],
  );

  /* the scale itself was changed from outside (another unit, other ends) */
  useEffect(() => {
    goal.current = shown.current = pos.current = Math.min(top, start);
    vel.current = 0;
    setIndex(goal.current);
    write();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lo, hi, by, unit]);

  /* by itself, while nobody is on it */
  useEffect(() => {
    if (!autoplay || !live || calm || top < 1) return;
    let n = 0;
    const id = setInterval(() => {
      if (busy.current || drag.current) return;
      let to = goal.current + WALK[n++ % WALK.length];
      if (to > top) to = top - 2;
      if (to < 0) to = 2;
      go(to, true);
    }, 2100);
    return () => clearInterval(id);
  }, [autoplay, live, calm, top, go]);

  /* the wheel, only once the pointer has really moved onto it */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let sum = 0;
    const onWheel = (e: WheelEvent) => {
      if (!armed.current) return;
      e.preventDefault();
      sum += e.deltaY;
      if (Math.abs(sum) < 36) return;
      go(goal.current + (sum < 0 ? 1 : -1));
      sum = 0;
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [go]);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(frame.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    busy.current = true;
    drag.current = { id: e.pointerId, y: e.clientY, at: pos.current, lastY: e.clientY, lastT: performance.now(), v: 0 };
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    armed.current = true;
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const k = e.currentTarget.getBoundingClientRect().height / e.currentTarget.offsetHeight || 1; // the gallery may scale the tile
    let p = g.at + (e.clientY - g.y) / k / GAP; // pull down: the higher values come to the middle
    if (p < 0) p = p / 3;
    if (p > top) p = top + (p - top) / 3;
    const now = performance.now();
    if (now > g.lastT) g.v = (e.clientY - g.lastY) / k / GAP / ((now - g.lastT) / 1000);
    g.lastY = e.clientY;
    g.lastT = now;
    pos.current = p;
    write();
    show(Math.max(0, Math.min(top, Math.round(p))), false);
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    if (e.pointerType !== "mouse") busy.current = false;
    const fresh = performance.now() - g.lastT < 80 ? g.v : 0;
    vel.current = fresh;
    go(Math.round(pos.current + Math.max(-4, Math.min(4, fresh * 0.16)))); // a flick carries it on
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -1 : e.key === "PageUp" ? 3 : e.key === "PageDown" ? -3 : e.key === "Home" ? -1e4 : e.key === "End" ? 1e4 : 0;
    if (!d) return;
    e.preventDefault();
    go(goal.current + d);
  };

  return (
    <div
      ref={root}
      className="dsc-root"
      role="slider"
      tabIndex={0}
      aria-label="Setting"
      aria-orientation="vertical"
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={values[index]}
      aria-valuetext={`${values[index]}${unit}`}
      style={{ "--dsc-pos": first.current, "--dsc-tone": tone } as CSSProperties}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={() => (busy.current = true)}
      onPointerLeave={() => {
        armed.current = false;
        if (!drag.current) busy.current = false;
      }}
      onFocus={() => (busy.current = true)}
      onBlur={() => (busy.current = false)}
      onKeyDown={key}
    >
      <style>{css}</style>
      <span key={beat} className="dsc-glow" data-beat={beat > 0} aria-hidden />
      <span className="dsc-col" aria-hidden>
        {values.map((v, i) => (
          <span key={`${unit}${v}`} className="dsc-val" style={{ "--dsc-i": i } as CSSProperties}>
            <Dots text={`${v}${unit}`} pitch={4.8} />
          </span>
        ))}
      </span>
      <span className="dsc-mark dsc-mark-l" aria-hidden />
      <span className="dsc-mark dsc-mark-r" aria-hidden />
    </div>
  );
}

const css = `
.dsc-root { --dsc-tone: #f4f4f2; --dsc-pos: 0;
  position: relative; width: 250px; height: 296px; color: var(--dsc-tone); cursor: grab; touch-action: none; border-radius: 30px; isolation: isolate;
  user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; font: inherit; }
/* the values live in a window that fades out at the top and the bottom */
.dsc-col { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; pointer-events: none;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%); mask-image: linear-gradient(180deg, transparent 0, #000 14%, #000 86%, transparent 100%); }
.dsc-root:active { cursor: grabbing; }
.dsc-root:focus-visible { outline: 2px solid var(--dsc-tone); outline-offset: -2px; }
/* every value places, sizes and dims itself from the one number on the column */
.dsc-val { --dsc-off: calc(var(--dsc-i) - var(--dsc-pos)); --dsc-d: max(var(--dsc-off), calc(var(--dsc-off) * -1));
  position: absolute; left: 50%; top: 50%; display: block; line-height: 0; pointer-events: none; will-change: transform, opacity;
  transform: translate(-50%, calc(-50% - var(--dsc-off) * 50px)) scale(calc(1.3 - .3 * min(var(--dsc-d), 1) - .05 * clamp(0, var(--dsc-d) - 1, 3)));
  opacity: clamp(0, calc(1 - .52 * min(var(--dsc-d), 1) - .15 * clamp(0, var(--dsc-d) - 1, 2) - .2 * clamp(0, var(--dsc-d) - 3, 1)), 1); }
.dsc-val svg { display: block; filter: drop-shadow(0 0 6px color-mix(in srgb, var(--dsc-tone) 34%, transparent)); }
/* a pool of light behind the value that is set; it swells on every step */
.dsc-glow { position: absolute; left: 50%; top: 50%; width: 270px; height: 130px; margin: -65px 0 0 -135px; border-radius: 50%; pointer-events: none; z-index: -1; opacity: .5;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--dsc-tone) 26%, transparent) 0, color-mix(in srgb, var(--dsc-tone) 9%, transparent) 55%, transparent 100%); }
.dsc-glow[data-beat="true"] { animation: dsc-beat 620ms cubic-bezier(.2,.8,.2,1); }
@keyframes dsc-beat { 0% { opacity: 1; transform: scale(1.16); } 100% { opacity: .5; transform: scale(1); } }
/* two marks hold the line the set value sits on */
.dsc-mark { position: absolute; top: 50%; width: 5px; height: 5px; margin-top: -2.5px; border-radius: 50%; background: var(--dsc-tone); opacity: .9; pointer-events: none; }
.dsc-mark-l { left: 18px; }
.dsc-mark-r { right: 18px; }
@media (prefers-reduced-motion: reduce) { .dsc-glow[data-beat="true"] { animation: none; } }
`;
