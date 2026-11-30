"use client";
// Construct Design · time-ruler. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=time-ruler

/**
 * TIME RULER
 *
 * A black pill of ticks with a red needle in the middle: a ruler of the day
 * that slides under the needle. Drag it and let go: it keeps its speed, slows
 * down, and settles softly on the nearest five minutes. The time under the
 * needle is written on it, bright; the half hours pass by, dim, and duck
 * under the needle as they reach it. Left alone, it glides to another time
 * and back.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TimeRuler defaultValue={9 * 60 + 41} onChange={(minutes) => setAlarm(minutes)} />
 *
 * Props
 *   defaultValue  where it starts, in minutes after midnight     581  (9:41)
 *   onChange      called with the minutes (0 to 1439) each time
 *                 the ruler comes to rest
 *   accent        the needle                                     "#ff3d24"
 *   snap          the step it settles on, in minutes             5
 *   hour12        write 9:41 PM instead of 21:41                 false
 *   sound         a click for every step that passes the needle  true
 *   autoplay      glides by itself, silently, while nobody is
 *                 on it; set false in your app                   true
 *
 * Keyboard: Tab to the ruler. Left and Right move one step, Shift with them
 * an hour, Page Up and Page Down an hour, Home goes back to where it started.
 * Reduced motion: it jumps instead of gliding, and nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  defaultValue?: number;
  onChange?: (minutes: number) => void;
  accent?: string;
  snap?: number;
  hour12?: boolean;
  sound?: boolean;
  autoplay?: boolean;
};

const PPM = 4.5; // px of ruler per minute
const DAY = 1440;
const mod = (n: number, m: number) => ((n % m) + m) % m;
/** A half-hour mark is hidden under the bright time, comes up beside it, and goes again before the pill ends. */
const fade = (px: number) => Math.max(0, Math.min(1, (px - 57) / 21, (165 - px) / 35));
const two = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first click.
   To make the block silent for good, delete this hook and its calls. */
function useClick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 2300, g = 0.022) => {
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
        amp.gain.exponentialRampToValueAtTime(Math.min(g, 0.06), t + 0.002);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.014);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.014);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.03);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

export default function TimeRuler({ defaultValue = 9 * 60 + 41, onChange, accent = "#ff3d24", snap = 5, hour12 = false, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const click = useClick(sound);
  const step = Math.max(1, Math.round(snap));
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [minute, setMinute] = useState(defaultValue); // the whole minute under the needle (not wrapped)
  const touched = useRef(-1e9);

  /* One number, `pos` (minutes, not wrapped), moved by the finger, by its own
     speed, or toward a target. Each frame writes it to a CSS variable; React
     only hears about it when the whole minute changes. */
  const pos = useRef(defaultValue);
  const vel = useRef(0); // minutes per second
  const goal = useRef<{ to: number; from: number; t0: number; ms: number } | null>(null);
  const settle = useRef<number | null>(null);
  const raf = useRef(0);
  const last = useRef(0);
  const shown = useRef(defaultValue);
  const loud = useRef(false); // true while the visitor (not the self-play) moves it
  const lastTick = useRef(0);
  const told = useRef(mod(defaultValue, DAY));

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

  const paint = useCallback(() => {
    root.current?.style.setProperty("--tmr-o", `${(pos.current * PPM).toFixed(2)}px`);
    const m = Math.round(pos.current);
    if (m === shown.current) return;
    if (loud.current && Math.floor(m / step) !== Math.floor(shown.current / step)) {
      const t = performance.now();
      if (t - lastTick.current > 26) {
        lastTick.current = t;
        click(m % 60 === 0 ? 1700 : 2300, m % 60 === 0 ? 0.03 : 0.022);
      }
    }
    shown.current = m;
    setMinute(m);
  }, [click, step]);

  const arrived = useCallback(() => {
    const m = mod(Math.round(pos.current), DAY);
    if (loud.current && m !== told.current) onChange?.(m);
    told.current = m;
    loud.current = false;
  }, [onChange]);

  const frame = useCallback(
    (t: number) => {
      const dt = Math.min(0.05, (t - last.current) / 1000 || 0.016);
      last.current = t;
      let more = false;
      const g = goal.current;
      if (g) {
        const k = Math.min(1, (t - g.t0) / g.ms);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pos.current = g.from + (g.to - g.from) * e;
        if (k >= 1) {
          goal.current = null;
          arrived();
        } else more = true;
      } else if (settle.current !== null) {
        const d = settle.current - pos.current;
        pos.current += d * (1 - Math.exp(-13 * dt));
        if (Math.abs(d) < 0.02) {
          pos.current = settle.current;
          settle.current = null;
          arrived();
        } else more = true;
      } else if (Math.abs(vel.current) > 0) {
        pos.current += vel.current * dt;
        vel.current *= Math.exp(-3.4 * dt);
        if (Math.abs(vel.current) < 12) {
          vel.current = 0;
          settle.current = Math.round(pos.current / step) * step; // the soft snap
        }
        more = true;
      }
      paint();
      raf.current = more ? requestAnimationFrame(frame) : 0;
    },
    [paint, arrived, step],
  );
  const run = useCallback(() => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(frame);
  }, [frame]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /** Carry the ruler to a time of day by the short way round. */
  const glide = useCallback(
    (at: number, ms?: number) => {
      const here = pos.current;
      const d = mod(at - here + DAY / 2, DAY) - DAY / 2;
      vel.current = 0;
      settle.current = null;
      if (calm) {
        pos.current = here + d;
        goal.current = null;
        paint();
        arrived();
        return;
      }
      goal.current = { from: here, to: here + d, t0: performance.now(), ms: ms ?? Math.max(520, Math.min(1500, Math.abs(d) * 4.2)) };
      run();
    },
    [calm, paint, run, arrived],
  );

  /* a new step is shown at once: the ruler settles one step on, silently, and the self-play waits */
  const shownStep = useRef(step);
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    touched.current = performance.now();
    glide((Math.round(pos.current / step) + 1) * step, 700);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps

  const drag = useRef<{ x: number; pos: number; t: number; lx: number; id: number } | null>(null);
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    goal.current = null;
    settle.current = null;
    vel.current = 0;
    loud.current = true;
    drag.current = { x: e.clientX, pos: pos.current, t: performance.now(), lx: e.clientX, id: e.pointerId };
    e.currentTarget.dataset.held = "true";
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = root.current;
    if (!d || d.id !== e.pointerId || !el) return;
    const t = performance.now();
    const scale = el.getBoundingClientRect().width / el.offsetWidth || 1; // a scaled preview still tracks the finger
    pos.current = d.pos - (e.clientX - d.x) / scale / PPM;
    const dt = (t - d.t) / 1000;
    if (dt > 0.008) {
      const v = -((e.clientX - d.lx) / scale / PPM) / dt;
      vel.current = vel.current * 0.6 + v * 0.4;
      d.t = t;
      d.lx = e.clientX;
    }
    paint();
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.dataset.held = "false";
    if (performance.now() - d.t > 90) vel.current = 0; // it was held still before letting go
    vel.current = Math.max(-1800, Math.min(1800, vel.current));
    if (Math.abs(vel.current) < 12 || calm) {
      vel.current = 0;
      settle.current = Math.round(pos.current / step) * step;
    }
    run();
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const by = e.shiftKey ? 60 : step;
    let to: number | null = null;
    const here = settle.current ?? Math.round(pos.current / step) * step; // a second press adds to the first
    if (e.key === "ArrowRight" || e.key === "ArrowUp") to = here + by;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = here - by;
    else if (e.key === "PageUp") to = here + 60;
    else if (e.key === "PageDown") to = here - 60;
    else if (e.key === "Home") {
      e.preventDefault();
      loud.current = true;
      glide(defaultValue);
      return;
    }
    if (to === null) return;
    e.preventDefault();
    goal.current = null;
    vel.current = 0;
    loud.current = true;
    if (calm) {
      pos.current = to;
      paint();
      arrived();
    } else {
      settle.current = to;
      run();
    }
  };

  // Left alone: it glides to another time, waits, and comes back. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const stops = [34, -36, 79, 0];
    let i = 0;
    const id = setInterval(() => {
      if (performance.now() - touched.current < 6000 || drag.current) return;
      glide(defaultValue + stops[i % stops.length], 1700);
      i += 1;
    }, 3300);
    return () => clearInterval(id);
  }, [autoplay, live, calm, glide, defaultValue]);

  const write = (min: number) => {
    const m = mod(Math.round(min), DAY);
    const h = Math.floor(m / 60);
    return hour12 ? `${h % 12 || 12}:${two(m % 60)}` : `${h}:${two(m % 60)}`;
  };
  const day = mod(minute, DAY);
  const base = Math.round(minute / 30);
  const marks = [-2, -1, 0, 1, 2].map((k) => (base + k) * 30);

  return (
    <div
      ref={root}
      className="tmr-root"
      role="slider"
      tabIndex={0}
      aria-label="Time"
      aria-valuemin={0}
      aria-valuemax={DAY - 1}
      aria-valuenow={day}
      aria-valuetext={`${write(minute)}${hour12 ? (day < 720 ? " AM" : " PM") : ""}`}
      data-live={live}
      style={{ "--tmr-accent": accent, "--tmr-o": `${defaultValue * PPM}px` } as CSSProperties}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={key}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <span className="tmr-ticks" aria-hidden>
        <i />
      </span>
      <span className="tmr-marks" aria-hidden>
        <span className="tmr-strip">
          {marks.map((m) => (
            <b key={m} style={{ left: m * PPM, opacity: fade(Math.abs(m - minute) * PPM) }}>
              {write(m)}
            </b>
          ))}
        </span>
      </span>
      <span className="tmr-needle" aria-hidden />
      <span className="tmr-now" aria-hidden>
        {write(minute)}
        {hour12 ? <small>{day < 720 ? "AM" : "PM"}</small> : null}
      </span>
    </div>
  );
}

const css = `
.tmr-root {
  --tmr-accent: #ff3d24; --tmr-o: 0px;
  position: relative; width: 372px; height: 88px; border-radius: 44px; background: #000; color: #fff; overflow: hidden;
  font-family: inherit; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
  cursor: grab; touch-action: none; outline: none;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.07), 0 26px 40px -24px rgba(6,22,17,.7), 0 4px 10px -4px rgba(6,22,17,.3);
}
.tmr-root[data-held="true"] { cursor: grabbing; }
.tmr-root:focus-visible { outline: 2px solid var(--tmr-accent); outline-offset: 4px; }
.tmr-ticks, .tmr-marks { position: absolute; inset: 0; display: block; pointer-events: none; }
.tmr-ticks { -webkit-mask: linear-gradient(90deg, transparent 4%, #000 20%, #000 80%, transparent 96%); mask: linear-gradient(90deg, transparent 4%, #000 20%, #000 80%, transparent 96%); }
/* three sets of lines (2 minutes, 10 minutes, the hour), drawn twice: hanging from the top and standing on the bottom.
   They are backgrounds, so sliding the day past the needle moves one number and no elements */
.tmr-ticks i { position: absolute; left: 50%; top: 0; bottom: 0; width: 1200px; margin-left: -600px; display: block;
  --p: calc(599.5px - var(--tmr-o));
  background-image:
    linear-gradient(90deg, #fff 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.85) 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 0 1px, transparent 1px),
    linear-gradient(90deg, #fff 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.85) 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 0 1px, transparent 1px);
  background-size: ${60 * PPM}px 23px, ${10 * PPM}px 17px, ${2 * PPM}px 9px, ${60 * PPM}px 23px, ${10 * PPM}px 17px, ${2 * PPM}px 9px;
  background-repeat: repeat-x;
  background-position: var(--p) 0, var(--p) 0, var(--p) 0, var(--p) 100%, var(--p) 100%, var(--p) 100%; }
.tmr-strip { position: absolute; left: 50%; top: 0; bottom: 0; width: 0; display: block; transform: translate3d(calc(var(--tmr-o) * -1), 0, 0); }
.tmr-strip b { position: absolute; top: 50%; transform: translate(-50%, -50%); font-size: 20px; font-weight: 600; letter-spacing: -.01em; color: rgba(255,255,255,.42); font-variant-numeric: tabular-nums; white-space: nowrap; transition: opacity 140ms linear; }
.tmr-needle { position: absolute; left: 50%; top: 0; bottom: 0; width: 3px; margin-left: -1.5px; display: block; pointer-events: none; border-radius: 0;
  background: linear-gradient(var(--tmr-accent) 0 26px, transparent 26px calc(100% - 26px), var(--tmr-accent) calc(100% - 26px)); }
.tmr-now { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 22px; font-weight: 700; letter-spacing: -.01em; font-variant-numeric: tabular-nums; pointer-events: none; white-space: nowrap; }
.tmr-now small { font-size: 11px; font-weight: 700; letter-spacing: .04em; margin-left: 3px; opacity: .6; }
`;
