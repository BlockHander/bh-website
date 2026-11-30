"use client";
// Construct Design · step-focus. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=step-focus

/**
 * STEP FOCUS
 *
 * A thin line in straight steps over dashed hour lines, with one red dot on
 * it. The line draws itself and the dot rides its tip to the peak. Point at
 * the chart (or drag on it): the dot rides along the line to that hour and a
 * small label says the time and the value. Let go and it returns to the
 * peak. For a day of focus, a heart rate, a price, any one series worth
 * reading closely.
 *
 *   <StepFocus />
 *   <StepFocus points={[[9, 0.2], [10, 0.7], [12, 0.7], [13, 0.4]]} from={9} to={13} ticks={[9, 11, 13]} unit="%" />
 *
 * Props
 *   mode     which built-in series to show: "daily" | "weekly"      "daily"
 *   points   your own series: [x, value 0 to 1][], in x order
 *   from,to  the x range of your series                             its first and last x
 *   ticks    the x values that get a dashed line and a label        six even steps
 *   label    (x) => string, how an x is written                     hours as 09:30
 *   accent   the dot's colour                                       "#f0452a"
 *   width    in px                                                  372
 *   selfPlay the dot visits the line's turns while nobody touches   true
 *   sound    a soft tick as the dot passes a turn                   true
 *   onPoint  (x, value) => void while pointing
 *
 * Keyboard: Tab to the chart, left and right arrows move the dot (Shift for
 * bigger steps), Home and End go to the ends, Escape returns to the peak.
 * Reduced motion: the line is drawn, the dot jumps, nothing plays by itself.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";

type Pt = [number, number];
type Props = {
  mode?: "daily" | "weekly";
  points?: Pt[];
  from?: number;
  to?: number;
  ticks?: number[];
  label?: (x: number) => string;
  accent?: string;
  width?: number;
  selfPlay?: boolean;
  sound?: boolean;
  onPoint?: (x: number, value: number) => void;
};

const DAILY: Pt[] = [[8, 0.14], [8.8, 0.3], [9.6, 0.3], [10.67, 0.9], [11.4, 0.84], [12.6, 0.84], [13.4, 0.5], [14.2, 0.36], [15, 0.36], [15.8, 0.62], [16.6, 0.44], [18, 0.44]];
const WEEKLY: Pt[] = [[0, 0.5], [0.55, 0.5], [1, 0.68], [1.6, 0.68], [2, 0.42], [2.5, 0.42], [3, 0.9], [3.6, 0.86], [4, 0.6], [4.6, 0.6], [5, 0.3], [5.5, 0.3], [6, 0.4]];
const WEEK = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const hours = (x: number) => {
  const m = Math.round((x * 60) / 5) * 5;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
const r2 = (n: number) => Math.round(n * 100) / 100;
const VW = 372;
const VH = 250;
const X0 = 26;
const X1 = 360;
const Y0 = 222; // value 0
const Y1 = 40; // value 1

/** A tiny synthesized tick. Silent before a gesture and under <html data-cd-mute="1">. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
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
        amp.gain.exponentialRampToValueAtTime(0.03, t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.04);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

export default function StepFocus({ mode = "daily", points, from, to, ticks, label, accent = "#f0452a", width = 372, selfPlay = true, sound = true, onPoint }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const tick = useTick(sound);
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  const end = useRef<SVGCircleElement>(null);
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  const busyTimer = useRef(0);
  const [tip, setTip] = useState<{ x: number; y: number; text: string; value: number } | null>(null);

  // The series in use, and how its x is written.
  const series = useMemo(() => {
    const pts = points && points.length > 1 ? points : mode === "weekly" ? WEEKLY : DAILY;
    const own = Boolean(points && points.length > 1);
    const lo = from ?? (own ? pts[0][0] : mode === "weekly" ? -0.35 : 8);
    const hi = to ?? (own ? pts[pts.length - 1][0] : mode === "weekly" ? 6.35 : 18);
    const marks = ticks ?? (own ? Array.from({ length: 6 }, (_, i) => lo + ((hi - lo) * i) / 5) : mode === "weekly" ? [0, 1, 2, 3, 4, 5, 6] : [8, 10, 12, 14, 16, 18]);
    const write = label ?? (!own && mode === "weekly" ? (x: number) => WEEK[Math.max(0, Math.min(6, Math.round(x)))] : hours);
    const px = (x: number) => r2(X0 + ((x - lo) / (hi - lo || 1)) * (X1 - X0));
    const py = (v: number) => r2(Y0 - Math.max(0, Math.min(1, v)) * (Y0 - Y1));
    const peak = pts.reduce((b, p, i, all) => (p[1] > all[b][1] ? i : b), 0);
    return { pts, lo, hi, marks, write, px, py, peak, d: pts.map(([x, v], i) => `${i ? "L" : "M"}${px(x)} ${py(v)}`).join(" ") };
  }, [mode, points, from, to, ticks, label]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) away.current = true; // it has been off the screen: it draws itself when it comes back
      setLive(e.isIntersecting);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(busyTimer.current);
    };
  }, []);

  /* The line as a table of points, so an x under the pointer becomes a place on it. */
  const table = useRef<{ x: number; y: number }[]>([]);
  const want = useRef<number | null>(null); // where the dot should be, 0 to 1 along the line; null = the peak
  const at = useRef(0);
  const peakAt = useRef(0);
  const turns = useRef<number[]>([]);
  const drawn = useRef<string | null>(null); // the series that is on the page, drawn
  const away = useRef(false);
  useEffect(() => {
    const path = line.current;
    const mark = dot.current;
    if (!path || !mark) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = path.getTotalLength();
    const N = 200;
    table.current = Array.from({ length: N + 1 }, (_, i) => {
      const p = path.getPointAtLength((i / N) * total);
      return { x: p.x, y: p.y };
    });
    const nearest = (x: number) => {
      let b = 0;
      table.current.forEach((p, i) => {
        if (Math.abs(p.x - x) < Math.abs(table.current[b].x - x)) b = i;
      });
      return b / N;
    };
    peakAt.current = nearest(series.px(series.pts[series.peak][0]));
    turns.current = series.pts.map((p) => nearest(series.px(p[0])));
    const put = (f: number) => {
      const p = path.getPointAtLength(Math.max(0, Math.min(1, f)) * total);
      mark.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
      at.current = f;
    };
    // The first paint is the finished chart, the dot on the peak (and so is reduced motion, and anything off the
    // screen). It draws itself only as a replay: a new series, or coming back into view after having been away.
    const replay = live && !calm && drawn.current !== null && (drawn.current !== series.d || away.current);
    if (live) {
      drawn.current = series.d;
      away.current = false;
    } else if (drawn.current === null) drawn.current = series.d;
    const settled = !replay;
    path.style.strokeDashoffset = settled ? "0" : "1";
    if (end.current) end.current.style.opacity = settled ? "1" : "0";
    put(settled ? (want.current ?? peakAt.current) : 0);
    if (!live) return;
    let raf = 0;
    const t0 = performance.now();
    let passed = at.current;
    const loop = (now: number) => {
      const raw = settled ? 1 : Math.min(1, Math.max(0, (now - t0) / 1600));
      const p = 1 - Math.pow(1 - raw, 2.4);
      path.style.strokeDashoffset = (1 - p).toFixed(4);
      if (end.current) end.current.style.opacity = raw < 1 ? "0" : "1";
      const goal = want.current ?? peakAt.current;
      if (raw < 1) put(Math.min(p, peakAt.current));
      else if (calm) put(goal);
      else put(at.current + (goal - at.current) * 0.15);
      // a tick each time the dot passes a turn of the line
      for (const t of turns.current) if ((passed < t && at.current >= t) || (passed > t && at.current <= t)) tick(680 - t * 180);
      passed = at.current;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [series, live, tick]);

  const show = useCallback(
    (f: number | null) => {
      want.current = f;
      const t = table.current;
      if (f === null || !t.length) return setTip(null);
      const p = t[Math.round(Math.max(0, Math.min(1, f)) * (t.length - 1))];
      const x = series.lo + ((p.x - X0) / (X1 - X0)) * (series.hi - series.lo);
      const value = Math.round(((Y0 - p.y) / (Y0 - Y1)) * 100);
      setTip({ x: r2(p.x), y: r2(p.y), text: series.write(x), value });
      onPoint?.(x, value / 100);
    },
    [series, onPoint],
  );
  const showX = (clientX: number, box: DOMRect) => {
    const x = ((clientX - box.left) / box.width) * VW;
    const t = table.current;
    if (!t.length) return;
    let b = 0;
    for (let i = 1; i < t.length; i++) if (Math.abs(t[i].x - x) < Math.abs(t[b].x - x)) b = i;
    show(b / (t.length - 1));
  };

  // Left alone, the dot visits the turns of the line, one after another.
  useEffect(() => {
    if (!selfPlay || !live || busy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    let shown = false;
    const t = window.setInterval(() => {
      const stops = turns.current;
      if (!stops.length) return;
      i = (i + 3) % stops.length;
      shown = i !== 0;
      show(shown ? stops[i] : null);
    }, 1800);
    return () => {
      window.clearInterval(t);
      // put back only what the self-play showed: a place someone pointed at stays
      if (shown && want.current === turns.current[i]) show(null);
    };
  }, [selfPlay, live, busy, show]);

  const touched = () => {
    setBusy(true);
    window.clearTimeout(busyTimer.current);
    busyTimer.current = window.setTimeout(() => setBusy(false), 6000);
  };
  const peakPt = series.pts[series.peak];
  const last = series.pts[series.pts.length - 1];

  return (
    <div
      ref={root}
      className={`stf-root${live ? "" : " stf-off"}`}
      style={{ width, "--stf-accent": accent } as CSSProperties}
      role="slider"
      tabIndex={0}
      aria-label="Value along the line"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={tip?.value ?? Math.round(peakPt[1] * 100)}
      aria-valuetext={tip ? `${tip.text}, ${tip.value}` : `Peak, ${Math.round(peakPt[1] * 100)}`}
      onPointerDownCapture={(e) => e.isTrusted && touched()}
      onPointerMove={(e) => {
        if (e.isTrusted) touched();
        showX(e.clientX, e.currentTarget.getBoundingClientRect());
      }}
      onPointerDown={(e) => showX(e.clientX, e.currentTarget.getBoundingClientRect())}
      onPointerLeave={() => show(null)}
      onBlur={() => show(null)}
      onKeyDown={(e) => {
        const step = (e.shiftKey ? 0.1 : 0.03) * (e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0);
        if (e.key === "Home") show(0);
        else if (e.key === "End") show(1);
        else if (e.key === "Escape") show(null);
        else if (step) show(Math.max(0, Math.min(1, (want.current ?? peakAt.current) + step)));
        else return;
        touched();
        e.preventDefault();
      }}
    >
      <style>{css}</style>
      <svg viewBox={`0 0 ${VW} ${VH}`} width="100%" aria-hidden>
        {series.marks.map((m) => (
          <g key={m}>
            <line className="stf-rule" x1={series.px(m)} x2={series.px(m)} y1="28" y2={Y0 + 8} />
            <text className="stf-tx" x={series.px(m)} y="16" textAnchor="middle">
              {series.write(m)}
            </text>
          </g>
        ))}
        <path ref={line} className="stf-line" d={series.d} pathLength={1} />
        <circle ref={end} className="stf-end" cx={series.px(last[0])} cy={series.py(last[1])} r="2.6" />
        <g ref={dot} transform={`translate(${series.px(peakPt[0])} ${series.py(peakPt[1])})`}>
          <circle className="stf-halo" r="12" fill={`url(#${uid}h)`} />
          <circle className="stf-dot" r="4.4" />
        </g>
        <defs>
          <radialGradient id={`${uid}h`}>
            <stop offset="0" stopColor={accent} stopOpacity=".5" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      <span className={`stf-tip${tip ? " stf-tip-on" : ""}`} style={tip ? ({ left: `${r2((Math.max(44, Math.min(VW - 44, tip.x)) / VW) * 100)}%`, top: `${r2((tip.y / VH) * 100)}%` } as CSSProperties) : undefined}>
        {tip ? `${tip.text} · ${tip.value}` : ""}
      </span>
    </div>
  );
}

const css = `
/* its own reset, so it is the same with or without a page reset under it; inside :where(), so it weighs nothing */
:where(.stf-root, .stf-root *, .stf-root *::before, .stf-root *::after) { box-sizing: border-box; margin: 0; padding: 0; }
/* off the screen, nothing runs */
.stf-off * { animation-play-state: paused !important; }
.stf-root { position: relative; max-width: 100%; font-family: inherit; font-size: 16px; line-height: 1.2; letter-spacing: normal; text-align: left; color: inherit; touch-action: none; cursor: crosshair; border-radius: 8px; user-select: none; -webkit-user-select: none; }
.stf-root:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }
.stf-root svg { display: block; width: 100%; max-width: none; height: auto; overflow: visible; }
.stf-rule { stroke: currentColor; stroke-opacity: .22; stroke-width: 1; stroke-dasharray: 2 3.4; }
.stf-tx { font: 500 8.5px ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .1em; fill: currentColor; fill-opacity: .55; }
.stf-line { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 0; }
.stf-end { fill: currentColor; transition: opacity .25s; }
.stf-dot { fill: var(--stf-accent); }
.stf-halo { transform-box: fill-box; transform-origin: center; animation: stf-halo 2.4s ease-in-out infinite; }
@keyframes stf-halo { 50% { transform: scale(1.5); opacity: .55; } }
.stf-tip { position: absolute; transform: translate(-50%, -34px) scale(.9); padding: 5px 8px 4px; border-radius: 7px; background: #171614; color: #f4f1ea; font: 500 9.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .1em; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .16s, transform .22s cubic-bezier(.3, 1.4, .5, 1), left .12s linear, top .12s linear; }
.stf-tip-on { opacity: 1; transform: translate(-50%, -38px) scale(1); }
@media (prefers-reduced-motion: reduce) { .stf-halo { animation: none; } .stf-tip { transition: opacity .16s; } }
`;
