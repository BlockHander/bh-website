"use client";
// Construct Design · sun-orb. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=sun-orb

/**
 * SUN ORB
 *
 * A clock made of light. A ball of dark glass holds two soft lights and a
 * ring of fine ticks; a small bright bead on the ring is the sun. Drag the
 * bead round (or anywhere on the ball) and the day turns with it: noon is at
 * the top, midnight at the bottom. The lights inside follow the sun and
 * change colour with the hour, from the orange and blue of sunrise to the
 * white gold of noon, the rose and violet of sunset and the deep blue of
 * night. The frosted disc in the middle reads the time and names the part of
 * the day. Left alone, the day goes round by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SunOrb time="07:12" onChange={(minutes) => …} />
 *
 * Props
 *   time       where the day starts, "HH:MM"                    "07:12"
 *   clock      how the time is written: "12h" | "24h"           "12h"
 *   size       the ball's diameter, in px                       220
 *   speed      how fast it turns by itself; 0 never             1
 *   onChange   called with the minutes since midnight
 *   sound      a soft tick at every hour you drag through       true
 *
 * It is a slider (role, aria-valuetext). Keyboard: Left and Right move it
 * five minutes, Up and Down an hour, Home is sunrise, End is sunset.
 * Reduced motion: it holds the time it was given until you move it.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  time?: string;
  clock?: "12h" | "24h";
  size?: number;
  speed?: number;
  onChange?: (minutes: number) => void;
  sound?: boolean;
};

const r2 = (n: number) => Math.round(n * 100) / 100;
const DAY = 1440;
/* the two lights at five moments of the day (hot one, cool one, the disc's tint) */
const SKY: { at: number; hot: number[]; cool: number[]; core: number[] }[] = [
  { at: 0, hot: [40, 70, 200], cool: [14, 20, 70], core: [120, 140, 230] },
  { at: 6.5, hot: [255, 122, 30], cool: [30, 70, 255], core: [255, 170, 120] },
  { at: 12.5, hot: [255, 214, 90], cool: [60, 160, 255], core: [255, 226, 150] },
  { at: 18, hot: [255, 61, 110], cool: [90, 30, 255], core: [255, 150, 190] },
  { at: 21, hot: [70, 60, 220], cool: [16, 22, 90], core: [140, 140, 240] },
  { at: 24, hot: [40, 70, 200], cool: [14, 20, 70], core: [120, 140, 230] },
];
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
function skyAt(min: number) {
  const h = (((min % DAY) + DAY) % DAY) / 60;
  let i = 0;
  while (i < SKY.length - 2 && h >= SKY[i + 1].at) i += 1;
  const a = SKY[i];
  const b = SKY[i + 1];
  const k = Math.max(0, Math.min(1, (h - a.at) / (b.at - a.at)));
  const e = k * k * (3 - 2 * k);
  return { hot: mix(a.hot, b.hot, e), cool: mix(a.cool, b.cool, e), core: mix(a.core, b.core, e) };
}
const wordAt = (min: number) => {
  const h = min / 60;
  return h < 5 ? "Night" : h < 8 ? "Sunrise" : h < 11.5 ? "Morning" : h < 13.5 ? "Noon" : h < 17 ? "Afternoon" : h < 19.5 ? "Sunset" : h < 21.5 ? "Dusk" : "Night";
};
const timeAt = (min: number, clock: "12h" | "24h") => {
  const m = ((Math.round(min) % DAY) + DAY) % DAY;
  const h = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  if (clock === "24h") return `${String(h).padStart(2, "0")}:${mm}`;
  return `${h % 12 === 0 ? 12 : h % 12}:${mm} ${h < 12 ? "AM" : "PM"}`;
};
const parse = (t: string) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t.trim());
  return m ? (Math.min(23, +m[1]) * 60 + Math.min(59, +m[2])) % DAY : 432;
};
/* noon at the top, midnight at the bottom, sunrise on the left */
const angleOf = (min: number) => (min / DAY) * 360 + 90;
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (i / 72) * Math.PI * 2;
  const long = i % 6 === 0;
  const r0 = long ? 39.5 : 41.5;
  return { x1: r2(50 + Math.cos(a) * r0), y1: r2(50 + Math.sin(a) * r0), x2: r2(50 + Math.cos(a) * 44.5), y2: r2(50 + Math.sin(a) * 44.5), long };
});

export default function SunOrb({ time = "07:12", clock = "12h", size = 220, speed = 1, onChange, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const timeEl = useRef<HTMLElement>(null);
  const wordEl = useRef<HTMLElement>(null);
  const start = parse(time);
  const now = useRef(start);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const [held, setHeld] = useState(false);
  const touched = useRef(-1e9);
  const lastHour = useRef(Math.floor(start / 60));
  const ctx = useRef<AudioContext | null>(null);

  /* everything the hour changes, as inline values: the same on the server and in the browser */
  const styleAt = (min: number): Record<string, string> => {
    const s = skyAt(min);
    const a = angleOf(min);
    return {
      "--snb-a": `${r2(a)}deg`,
      "--snb-hot": `rgb(${s.hot.join(" ")})`,
      "--snb-cool": `rgb(${s.cool.join(" ")})`,
      "--snb-core": `rgb(${s.core.join(" ")})`,
    };
  };

  const tick = useCallback(() => {
    if (!sound || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime;
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(1180, t);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.05);
    } catch {
      /* no sound is fine */
    }
  }, [sound]);

  /* write a moment of the day straight into the page (no re-render while it turns) */
  const paint = useCallback(
    (min: number, byHand = false) => {
      const m = ((min % DAY) + DAY) % DAY;
      now.current = m;
      const el = root.current;
      if (!el) return;
      const st = styleAt(m);
      for (const k in st) el.style.setProperty(k, st[k]);
      const t = timeAt(m, clock);
      const w = wordAt(m);
      if (timeEl.current && timeEl.current.textContent !== t) timeEl.current.textContent = t;
      if (wordEl.current && wordEl.current.textContent !== w) wordEl.current.textContent = w;
      el.dataset.night = m < 300 || m >= 1290 ? "1" : "0";
      el.setAttribute("aria-valuenow", String(Math.round(m)));
      el.setAttribute("aria-valuetext", `${t}, ${w}`);
      if (byHand) {
        const h = Math.floor(m / 60);
        if (h !== lastHour.current) {
          lastHour.current = h;
          tick();
        }
        onChange?.(Math.round(m));
      }
    },
    [clock, onChange, tick],
  );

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
      void ctx.current?.close().catch(() => {});
    };
  }, []);
  useEffect(() => paint(parse(time)), [time, clock, paint]);

  /* left alone, the day goes round: a whole day in about 48 seconds */
  useEffect(() => {
    if (!live || calm || held || speed <= 0) return;
    let raf = 0;
    let last = performance.now();
    const loop = (t: number) => {
      const dt = Math.min(64, t - last);
      last = t;
      if (t - touched.current > 6000) paint(now.current + (dt / 1000) * 30 * speed);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, held, speed, paint]);

  const fromPointer = (e: RPointerEvent) => {
    const r = root.current?.getBoundingClientRect();
    if (!r) return;
    const a = (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI;
    /* angle = min / DAY * 360 + 90 */
    const min = ((((a - 90) % 360) + 360) % 360) / 360 * DAY;
    paint(Math.round(min / 5) * 5, true);
  };
  const onKey = (e: RKeyboardEvent) => {
    const k = e.key;
    const to = k === "ArrowRight" ? now.current + 5 : k === "ArrowLeft" ? now.current - 5 : k === "ArrowUp" ? now.current + 60 : k === "ArrowDown" ? now.current - 60 : k === "Home" ? 432 : k === "End" ? 1034 : null;
    if (to === null) return;
    e.preventDefault();
    touched.current = performance.now();
    paint(Math.round(to / 5) * 5, true);
  };

  const d = Math.max(140, Math.min(320, size));
  return (
    <div
      ref={root}
      className={`snb-root${live ? "" : " snb-off"}${held ? " snb-held" : ""}`}
      role="slider"
      tabIndex={0}
      aria-label="Time of day"
      aria-valuemin={0}
      aria-valuemax={DAY - 1}
      aria-valuenow={start}
      aria-valuetext={`${timeAt(start, clock)}, ${wordAt(start)}`}
      data-night={start < 300 || start >= 1290 ? "1" : "0"}
      style={{ "--snb-d": `${d}px`, ...styleAt(start) } as CSSProperties}
      onKeyDown={onKey}
      onPointerDown={(e) => {
        touched.current = performance.now();
        setHeld(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* fine */
        }
        fromPointer(e);
      }}
      onPointerMove={(e) => {
        if (!held) return;
        touched.current = performance.now();
        fromPointer(e);
      }}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
    >
      <style>{css}</style>
      <span className="snb-halo" aria-hidden />
      <span className="snb-ball" aria-hidden>
        <span className="snb-glow">
          <i />
          <i />
        </span>
        <svg className="snb-ticks" viewBox="0 0 100 100">
          {TICKS.map((t, i) => (
            <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#fff" strokeOpacity={t.long ? 0.9 : 0.5} strokeWidth={t.long ? 0.7 : 0.5} strokeLinecap="round" />
          ))}
        </svg>
        <span className="snb-shine" />
      </span>
      <span className="snb-arm" aria-hidden>
        <i />
      </span>
      <span className="snb-core" aria-hidden>
        <svg viewBox="0 0 24 24" width="22" height="22" className="snb-ico-sun">
          <circle cx="12" cy="12" r="4.2" fill="currentColor" />
          <path d="M12 3.500v2.200M12 18.300v2.200M3.5 12h2.200M18.3 12h2.200M6 6l1.6 1.600M16.4 16.4 18 18M18 6l-1.6 1.600M7.6 16.4 6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg viewBox="0 0 24 24" width="20" height="20" className="snb-ico-moon">
          <path d="M19.5 14.200A8 8 0 0 1 9.8 4.500a8 8 0 1 0 9.7 9.700Z" fill="currentColor" />
        </svg>
        <b ref={timeEl}>{timeAt(start, clock)}</b>
        <em ref={wordEl}>{wordAt(start)}</em>
      </span>
    </div>
  );
}

const css = `
.snb-root { position: relative; box-sizing: border-box; width: var(--snb-d); height: var(--snb-d); margin: 0; padding: 0; border: 0; border-radius: 50%; color: #fff; font-family: inherit; line-height: 1.3; letter-spacing: normal; text-align: center; cursor: grab; touch-action: none; outline: none; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.snb-root *, .snb-root *::before, .snb-root *::after { box-sizing: border-box; }
.snb-root.snb-held { cursor: grabbing; }
.snb-root:focus-visible { outline: 2px solid rgba(255,255,255,.85); outline-offset: 10px; }
.snb-off * { animation-play-state: paused !important; }
.snb-halo { position: absolute; inset: -9%; border-radius: 50%; background: conic-gradient(from calc(var(--snb-a) - 90deg), var(--snb-cool), var(--snb-hot), var(--snb-cool)); filter: blur(calc(var(--snb-d) * .13)); opacity: .5; }
.snb-ball { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; background: radial-gradient(circle, #17161a 0, #0f0f12 60%, #1c1b20 100%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 0 calc(var(--snb-d) * .12) rgba(255,255,255,.1); isolation: isolate; transition: transform .25s cubic-bezier(.3,1.4,.5,1); }
.snb-held .snb-ball { transform: scale(.975); }
/* the two lights: they sit on the line from the middle to the sun, so they turn with the day */
.snb-glow { position: absolute; inset: 0; transform: rotate(var(--snb-a)); filter: blur(calc(var(--snb-d) * .095)); }
.snb-glow i { position: absolute; border-radius: 50%; top: 14%; height: 72%; }
.snb-glow i:nth-child(1) { left: 44%; width: 74%; background: radial-gradient(closest-side, var(--snb-hot), color-mix(in srgb, var(--snb-hot), transparent 30%) 55%, transparent); animation: snb-breathe 5s ease-in-out infinite alternate; }
.snb-glow i:nth-child(2) { left: -16%; width: 70%; background: radial-gradient(closest-side, var(--snb-cool), color-mix(in srgb, var(--snb-cool), transparent 30%) 55%, transparent); animation: snb-breathe 6.5s ease-in-out infinite alternate-reverse; }
@keyframes snb-breathe { from { transform: scale(.92); } to { transform: scale(1.08); } }
/* the same with or without a reset stylesheet under it */
:where(.snb-root) svg { display: block; max-width: none; }
:where(.snb-root) :is(span, i, b, em) { display: block; font-style: normal; }
.snb-ticks { position: absolute; inset: 0; width: 100%; height: 100%; mix-blend-mode: overlay; }
.snb-shine { position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(60% 34% at 50% 4%, rgba(255,255,255,.34), transparent 70%), radial-gradient(70% 40% at 50% 104%, rgba(255,255,255,.12), transparent 70%); }
/* the sun: a bead on the ring */
.snb-arm { position: absolute; inset: 0; transform: rotate(var(--snb-a)); pointer-events: none; }
.snb-arm i { position: absolute; right: 2.2%; top: 50%; width: 7.5%; height: 7.5%; margin-top: -3.75%; border-radius: 50%; background: #fff; box-shadow: 0 0 0 calc(var(--snb-d) * .014) rgba(255,255,255,.25), 0 0 calc(var(--snb-d) * .09) var(--snb-hot), 0 0 calc(var(--snb-d) * .03) #fff; transition: transform .25s cubic-bezier(.3,1.5,.5,1); }
.snb-held .snb-arm i { transform: scale(1.35); }
.snb-root[data-night="1"] .snb-arm i { background: #dfe6ff; }
.snb-core { position: absolute; left: 24%; top: 24%; width: 52%; height: 52%; border-radius: 50%; display: grid; place-content: center; justify-items: center; gap: 2px; background: radial-gradient(circle at 50% 34%, color-mix(in srgb, var(--snb-core), transparent 26%), color-mix(in srgb, var(--snb-core), transparent 50%) 70%); box-shadow: inset 0 1px 0 rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.16), 0 6px 20px rgba(0,0,0,.25); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); pointer-events: none; }
.snb-core b { font-size: calc(var(--snb-d) * .082); font-weight: 500; letter-spacing: -.01em; line-height: 1.1; font-variant-numeric: tabular-nums; margin-top: 2px; }
.snb-core em { font-style: normal; font-size: calc(var(--snb-d) * .056); font-weight: 500; opacity: .92; }
.snb-ico-moon { display: none; }
.snb-root[data-night="1"] .snb-ico-sun { display: none; }
.snb-root[data-night="1"] .snb-ico-moon { display: block; }
@media (prefers-reduced-motion: reduce) {
  .snb-root *, .snb-root *::before, .snb-root *::after { transition: none !important; animation: none !important; }
}
`;
