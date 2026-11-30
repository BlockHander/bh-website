"use client";
// Construct Design · stride-bars. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stride-bars

/**
 * STRIDE BARS
 *
 * A week of steps as seven tall bars with fully round ends, standing on a
 * 2K to 10K scale. One bar holds the light: it fills with colour from the
 * floor up, and its count rides on top of it. Move the pointer along the
 * week and the light walks with it, draining out of one bar as it rises in
 * the next. Click a day (or press Enter) to keep the light there. Left
 * alone, the light walks the week by itself and comes home to today.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <StrideBars values={[6420, 4180, 5760, 8340, 7050, 3910, 5870]} onPick={(i) => …} />
 *
 * Props
 *   values     one number per bar                               a week of steps
 *   labels     one label per bar                                Sat … Fri
 *   max        the top of the scale                             10000
 *   accent     the colour of the light                          "#45f0ae"
 *   radius     the bars' corner radius, in px (16 = round)      16
 *   onPick     called with the index of the day that is kept
 *   sound      a soft tick as the light changes bar             true
 *   autoplay   the light walks by itself while nobody is on it  true
 *
 * Keyboard: Tab to the chart, Left and Right move the light, Home and End
 * jump to the ends, Enter or Space keeps the day. Reduced motion: the light
 * changes bar without rising, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  values?: number[];
  labels?: string[];
  max?: number;
  accent?: string;
  radius?: number;
  onPick?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const WEEK = [6420, 4180, 5760, 8340, 7050, 3910, 5870];
const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const H = 208; // the height of the top of the scale, in px
const r2 = (n: number) => Math.round(n * 100) / 100;
const comma = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export default function StrideBars({ values = WEEK, labels = DAYS, max = 10000, accent = "#45f0ae", radius = 16, onPick, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const n = values.length;
  const [kept, setKept] = useState(n - 1); // the day the light comes home to
  const [at, setAt] = useState(n - 1); // where the light is now
  const [over, setOver] = useState(false);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const ctx = useRef<AudioContext | null>(null);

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

  /* a tick, a little higher for a taller bar. Silent before a gesture and when the page is muted */
  const tick = useCallback(
    (i: number, loud = false) => {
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
        g.gain.exponentialRampToValueAtTime(loud ? 0.05 : 0.028, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + (loud ? 0.055 : 0.03));
        g.connect(a.destination);
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(420 + ((values[i] ?? 0) / max) * 520, t);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.08);
      } catch {
        /* no sound is fine */
      }
    },
    [sound, values, max],
  );

  const move = (i: number) => {
    touched.current = performance.now();
    const to = Math.max(0, Math.min(n - 1, i));
    if (to !== at) tick(to);
    setAt(to);
  };
  const keep = (i: number) => {
    move(i);
    setKept(i);
    tick(i, true);
    onPick?.(i);
  };
  const onKey = (e: RKeyboardEvent) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowLeft" || k === "Home" || k === "End") {
      e.preventDefault();
      move(k === "Home" ? 0 : k === "End" ? n - 1 : at + (k === "ArrowRight" ? 1 : -1));
    } else if (k === "Enter" || k === " ") {
      e.preventDefault();
      keep(at);
    }
  };

  /* left alone: the light walks the week, then rests on the kept day */
  useEffect(() => {
    if (!autoplay || !live || calm || over) return;
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const step = () => {
      if (performance.now() - touched.current < 6000) {
        t = setTimeout(step, 1200);
        return;
      }
      if (i < n) {
        setAt(i);
        i += 1;
        t = setTimeout(step, 720);
      } else {
        setAt(kept);
        i = 0;
        t = setTimeout(step, 2600);
      }
    };
    t = setTimeout(step, 1600);
    return () => clearTimeout(t);
  }, [autoplay, live, calm, over, n, kept]);

  const h = (v: number) => r2(Math.max(0.08, Math.min(1, v / max)) * H);
  const marks = [1, 0.8, 0.6, 0.4, 0.2];
  const short = (v: number) => (v >= 1000 ? `${r2(v / 1000)}K` : String(Math.round(v)));

  return (
    <div
      ref={root}
      className={`stb-root${live ? "" : " stb-off"}`}
      role="group"
      aria-label="Steps this week"
      tabIndex={0}
      onKeyDown={onKey}
      onPointerLeave={() => {
        setOver(false);
        setAt(kept);
      }}
      style={{ "--stb-accent": accent, "--stb-r": `${Math.max(0, Math.min(16, radius))}px` } as CSSProperties}
    >
      <style>{css}</style>
      <div className="stb-scale" aria-hidden>
        {marks.map((m) => (
          <span key={m} style={{ bottom: r2(m * H + 26 - 7) }}>
            {short(max * m)}
          </span>
        ))}
      </div>
      {values.map((v, i) => (
        <button
          key={i}
          type="button"
          tabIndex={-1}
          className="stb-bar"
          aria-label={`${labels[i] ?? i + 1}, ${comma(v)} steps`}
          aria-pressed={kept === i}
          data-on={at === i ? "" : undefined}
          style={{ left: 40 + i * 42, "--stb-h": `${h(v)}px` } as CSSProperties}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            setOver(true);
            move(i);
          }}
          onClick={() => keep(i)}
        >
          <b aria-hidden>{comma(v)}</b>
          <i aria-hidden />
          <span>{labels[i] ?? ""}</span>
        </button>
      ))}
    </div>
  );
}

const css = `
.stb-root { position: relative; box-sizing: border-box; width: 330px; height: 268px; margin: 0; padding: 0; border: 0; font-family: inherit; line-height: 1.3; letter-spacing: normal; text-align: left; color: #fff; outline: none; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; font-variant-numeric: tabular-nums; }
.stb-root *, .stb-root *::before, .stb-root *::after { box-sizing: border-box; }
.stb-root:focus-visible { outline: 2px solid rgba(255,255,255,.8); outline-offset: 8px; border-radius: 12px; }
.stb-scale span { position: absolute; left: 0; font-size: 11px; font-weight: 500; line-height: 14px; color: rgba(255,255,255,.3); }
.stb-bar { position: absolute; bottom: 0; width: 42px; height: 268px; padding: 0; margin: 0; border: 0; border-radius: 0; background: none; color: inherit; font: inherit; letter-spacing: inherit; text-transform: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.stb-bar i, .stb-bar b, .stb-bar span { font-style: normal; display: block; }
.stb-bar i { position: absolute; left: 6px; bottom: 26px; width: 30px; height: var(--stb-h); border-radius: var(--stb-r); background: #232325; overflow: hidden; transform-origin: 50% 100%; transition: transform .22s cubic-bezier(.3,1.4,.5,1); }
/* the light: a second bar of colour inside the first, rising from the floor */
.stb-bar i::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(180deg, color-mix(in srgb, var(--stb-accent), #fff 22%), var(--stb-accent) 42%, color-mix(in srgb, var(--stb-accent), #000 12%)); transform: translateY(101%); transition: transform .5s cubic-bezier(.3,1.2,.4,1); }
.stb-bar[data-on] i::after { transform: none; }
/* the bar always clips its colour (a box-shadow is outside the box, so the glow is not clipped) */
.stb-bar[data-on] i { box-shadow: 0 0 34px -6px color-mix(in srgb, var(--stb-accent), transparent 45%); }
.stb-bar:active i { transform: scaleY(.965); }
.stb-bar b { position: absolute; left: 50%; bottom: calc(var(--stb-h) + 33px); transform: translate(-50%, 6px) scale(.9); padding: 3px 7px; border-radius: 9px; background: #fff; color: #0d0d0e; font-size: 11.5px; font-weight: 600; line-height: 14px; letter-spacing: -.01em; white-space: nowrap; opacity: 0; transition: opacity .18s ease, transform .4s cubic-bezier(.3,1.5,.5,1); pointer-events: none; }
.stb-bar[data-on] b { opacity: 1; transform: translate(-50%, 0); transition-delay: .12s; }
.stb-bar span { position: absolute; left: 0; right: 0; bottom: 0; text-align: center; font-size: 11px; font-weight: 500; line-height: 14px; color: rgba(255,255,255,.32); transition: color .3s; }
.stb-bar[data-on] span { color: rgba(255,255,255,.92); }
.stb-bar[aria-pressed="true"] span::after { content: ""; position: absolute; left: 50%; bottom: -6px; width: 3px; height: 3px; margin-left: -1.5px; border-radius: 50%; background: var(--stb-accent); }
@media (prefers-reduced-motion: reduce) {
  .stb-root *, .stb-root *::before, .stb-root *::after { transition: none !important; animation: none !important; }
}
`;
