"use client";
// Construct Design · dot-trend. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-trend

/**
 * DOT TREND
 *
 * A focus-score card on a warm dark glass panel. A big serif score ("76/100") and the change against the
 * last week or month sit on top, and under them a trend drawn as a row of small dots, one per hour or day,
 * filling the whole height of a soft inset plot. Round white badges with an icon (a moon, a bell, a flame, a
 * leaf, a calendar) are pinned on the trend at the moments that moved it.
 *
 * Drag or point across the plot and a thin line follows you: the dots near it swell, the nearest one turns
 * white and large, a small chip shows its time and value, and when you pass a pin its note slides open
 * ("Launch week: 31 meetings") with a soft tick. A Week, Month switch swaps the dots, which rise in again.
 * Left alone, the line walks by itself from pin to pin and back, resting on each. Up to 404px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DotTrend label="Focus score" score={76} range="week" onScrub={(i, v) => console.log(i, v)} />
 *
 * Props
 *   label          card title, beside the target icon                            "Focus score"
 *   score          the big score                                                 76
 *   max            the score's scale, shown as "/100"                            100
 *   change         points against the previous week and month                    { week: 6, month: 11 }
 *   range          which window shows first: "week" or "month"                   "month"
 *   density        how many dots across the window, 8                            34
 *                  to 80 (ignored with your own data)
 *   tone           the warm light of the card                                    "#7a1c30"
 *   data           your own values per window, { week,                           a generated sample curve
 *                  month }, oldest first, 0 to max
 *   pins           events per window, { week, month }, each                      three week pins, four month pins
 *                  { at (0 to 1 across), icon ("moon", "bell",
 *                  "flame", "leaf", "cal"), hue, note }
 *   autoplay       the line walks pin to pin while nobody touches it             true
 *   sound          a soft tick on pins and switches (only after a click)         true
 *   onScrub        called with the dot index and value as someone scrubs         none
 *   onRangeChange  called with the range someone picks                           none
 *
 * Keys: the plot is a slider; Left and Right (or Up and Down) step one dot, Home and End jump to the ends.
 * Left and Right on the Week, Month switch flip it. Reduced motion: no autoplay, the line jumps instead of
 * gliding and nothing animates in.
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type Range = "week" | "month";
type Icon = "moon" | "bell" | "flame" | "leaf" | "cal";
export type DotTrendPin = { at: number; icon: Icon; hue: string; note: string };

export type DotTrendProps = {
  /** card title */
  label?: string;
  /** the big score and its scale */
  score?: number;
  max?: number;
  /** change against the previous week / month, in points */
  change?: Record<Range, number>;
  /** which window the dots show */
  range?: Range;
  /** how many dots across the window (ignored when you pass your own data) */
  density?: number;
  /** the warm light of the card */
  tone?: string;
  /** your own values per window, oldest first (0 to max) */
  data?: Partial<Record<Range, number[]>>;
  /** events pinned on the trend: at = 0..1 across the window */
  pins?: Partial<Record<Range, DotTrendPin[]>>;
  autoplay?: boolean;
  sound?: boolean;
  onScrub?: (index: number, value: number) => void;
  onRangeChange?: (range: Range) => void;
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const AXIS: Record<Range, [number, string][]> = {
  week: DAYS.map((d, k): [number, string] => [(k + 0.5) / 7, d.toUpperCase()]),
  month: [3, 10, 17, 24].map((d): [number, string] => [(d - 1) / 27, `NOV ${d}`]),
};
const PINS: Record<Range, DotTrendPin[]> = {
  week: [
    { at: 1.5 / 7, icon: "cal", hue: "#d9573a", note: "Five reviews back to back" },
    { at: 3.5 / 7, icon: "moon", hue: "#4f74d6", note: "Slept 8h 10m, phone outside" },
    { at: 5.5 / 7, icon: "leaf", hue: "#2f9e6e", note: "Walked at lunch, no laptop" },
  ],
  month: [
    { at: 2 / 27, icon: "moon", hue: "#4f74d6", note: "No-meeting Mondays start" },
    { at: 9 / 27, icon: "bell", hue: "#c98a1c", note: "Alerts batched to 3 a day" },
    { at: 16 / 27, icon: "flame", hue: "#d9573a", note: "Launch week: 31 meetings" },
    { at: 23 / 27, icon: "leaf", hue: "#2f9e6e", note: "Long weekend, fully offline" },
  ],
};

/** where the scrub rests on the first paint: on the launch-week pin */
const START = 16 / 27;
const hash = (i: number, s: number) => {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
};
const bump = (t: number, c: number, w: number) => Math.exp(-(((t - c) / w) ** 2));
const curve = (r: Range, t: number) =>
  r === "month"
    ? 58 + 20 * (1 / (1 + Math.exp(-(t - 0.3) * 8))) - 13 * bump(t, 0.63, 0.045) + 5 * bump(t, 0.9, 0.06)
    : 70 + 6 * t - 13 * bump(t, 0.24, 0.045) + 8 * bump(t, 0.52, 0.06) + 5 * bump(t, 0.8, 0.06);
const make = (r: Range, n: number) =>
  Array.from({ length: n }, (_, i) => Math.round(curve(r, i / (n - 1)) + (hash(i, r === "month" ? 1 : 2) - 0.5) * 5));

const when = (r: Range, t: number) => {
  if (r === "month") return `Nov ${1 + Math.round(t * 27)}`;
  const d = Math.min(6, Math.floor(t * 7));
  const h = 6 + Math.round((t * 7 - d) * 16);
  return `${DAYS[d]} ${h > 12 ? h - 12 : h}${h >= 12 ? "pm" : "am"}`;
};

function Glyph({ k }: { k: Icon | "focus" }) {
  const d: Record<Icon | "focus", string> = {
    moon: "M12 10.2A5 5 0 0 1 5.8 4a5 5 0 1 0 6.2 6.2z",
    bell: "M4.6 10.8V7.6a3.4 3.4 0 0 1 6.8 0v3.2l1 1.1H3.6zM6.9 13.6h2.2",
    flame: "M8 14c-2.4 0-3.9-1.6-3.9-3.7 0-2.8 2.9-3.9 2.9-7.1 1.9 1.1 4.9 3.5 4.9 7.1C11.9 12.4 10.4 14 8 14z",
    leaf: "M3.6 12.4C3.6 6.6 7 3.6 12.4 3.6c0 5.4-3 8.8-8.8 8.8zM3.6 12.4l5.2-5.2",
    cal: "M3 4.6h10v8.4H3zM3 7.4h10M5.6 3v3M10.4 3v3",
    focus: "M8 2.6a5.4 5.4 0 1 0 0 10.8A5.4 5.4 0 0 0 8 2.6zM8 5.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8zM8 1v2M8 13v2M1 8h2M13 8h2",
  };
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d={d[k]} />
    </svg>
  );
}

export default function DotTrend({
  label = "Focus score",
  score = 76,
  max = 100,
  change = { week: 6, month: 11 },
  range: rangeProp = "month",
  density = 34,
  tone = "#7a1c30",
  data,
  pins,
  autoplay = true,
  sound = true,
  onScrub,
  onRangeChange,
}: DotTrendProps) {
  const [range, setRange] = useState<Range>(rangeProp);
  useEffect(() => setRange(rangeProp), [rangeProp]);
  const n = Math.max(8, Math.min(80, Math.round(density)));
  const vals = useMemo(() => data?.[range] ?? make(range, n), [data, range, n]);
  const pinList = pins?.[range] ?? PINS[range];
  const N = vals.length;
  const i0 = Math.round(START * (N - 1));
  // the dots use the whole height: a little air under the lowest and over the highest
  const lo = Math.max(0, Math.min(...vals) - 5);
  const hi = Math.min(max, Math.max(...vals) + 3);
  const yOf = (v: number) => ((hi - v) / Math.max(1, hi - lo)) * 100;

  const rootRef = useRef<HTMLDivElement>(null);
  const plotRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement>(null);
  const chipRef = useRef<HTMLSpanElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const live = useRef({ vals, pinList, range, autoplay, sound, onScrub, yOf });
  live.current = { vals, pinList, range, autoplay, sound, onScrub, yOf };
  const st = useRef({ pos: START, target: START, touch: -1e9, drag: false, idx: -1, pin: -2, user: false });
  const kick = useRef<() => void>(() => {});
  // the entrance plays only when the dots change, never on the first paint
  const [armed, setArmed] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) first.current = false;
    else setArmed(true);
  }, [range, n]);

  const tick = (f = 1500) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const W = window as Window & { webkitAudioContext?: typeof AudioContext };
      const C = window.AudioContext ?? W.webkitAudioContext;
      if (!C) return;
      const ctx = audio.current ?? (audio.current = new C());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.05);
    } catch {
      /* no sound, no problem */
    }
  };

  useEffect(() => () => void audio.current?.close(), []);

  useEffect(() => {
    const root = rootRef.current;
    const plot = plotRef.current;
    if (!root || !plot) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = st.current;
    let raf = 0;
    let vis = false;
    let dead = false;
    const t0 = performance.now();
    // the demo walks stop to stop (start, each pin, today) and back, resting 1.4 s on each
    const demo = (now: number) => {
      const stops = [0, ...live.current.pinList.map((p) => p.at), 1];
      const seq = [...stops, ...stops.slice(1, -1).reverse()];
      const start = Math.max(0, Math.min(seq.length - 1, Math.ceil(stops.length / 2)));
      const t = (now - t0) / 3000 + start;
      const k = Math.floor(t);
      const f = Math.max(0, (t - k - 1.4 / 3) / (1.6 / 3));
      const e = f * f * f * (f * (f * 6 - 15) + 10);
      const a = seq[k % seq.length] ?? 0;
      const b = seq[(k + 1) % seq.length] ?? 0;
      return a + (b - a) * e;
    };

    const apply = () => {
      const { vals: v, pinList: pl, range: r, yOf: y } = live.current;
      const n1 = v.length - 1;
      plot.style.setProperty("--sx", (s.pos * n1).toFixed(3));
      plot.style.setProperty("--p", s.pos.toFixed(4));
      plot.style.setProperty("--cp", Math.min(0.87, Math.max(0.13, s.pos)).toFixed(4));
      const idx = Math.round(s.pos * n1);
      if (idx !== s.idx) {
        const box = dotsRef.current;
        if (box) {
          box.querySelectorAll("[data-on]").forEach((d) => d.removeAttribute("data-on"));
          box.children[idx]?.setAttribute("data-on", "");
        }
        s.idx = idx;
        const cy = y(v[idx] ?? 0);
        plot.style.setProperty("--cy", cy.toFixed(2) + "%");
        plot.toggleAttribute("data-below", cy < 34);
        const c = chipRef.current;
        if (c) {
          (c.firstChild as HTMLElement).textContent = when(r, idx / n1);
          (c.lastChild as HTMLElement).textContent = String(v[idx] ?? "");
        }
        plot.setAttribute("aria-valuenow", String(idx));
        plot.setAttribute("aria-valuetext", `${when(r, idx / n1)}, ${v[idx]}`);
        if (s.user) live.current.onScrub?.(idx, v[idx] ?? 0);
      }
      let pin = -1;
      let best = 0.05;
      pl.forEach((p, k) => {
        const d = Math.abs(p.at - s.pos);
        if (d < best) (best = d), (pin = k);
      });
      if (pin !== s.pin) {
        plot.querySelectorAll<HTMLElement>(".dtr-pin").forEach((el, k) => el.toggleAttribute("data-open", k === pin));
        if (pin >= 0 && s.user) tick(1250);
        s.pin = pin;
      }
    };

    const frame = (now: number) => {
      raf = 0;
      if (dead) return;
      const idle = !s.drag && now - s.touch > 6000;
      if (idle) s.user = false;
      const goal = idle && live.current.autoplay && !reduce ? demo(now) : s.target;
      const k = reduce ? 1 : idle ? 0.045 : 0.24;
      s.pos += (goal - s.pos) * k;
      apply();
      if (vis && !document.hidden && !(reduce && Math.abs(goal - s.pos) < 1e-4)) raf = requestAnimationFrame(frame);
    };
    kick.current = () => {
      if (!raf && !dead) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis) kick.current();
    });
    io.observe(root);
    const onVis = () => !document.hidden && kick.current();
    document.addEventListener("visibilitychange", onVis);
    apply();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  // new dots: forget the old index so the readout and the big dot land on the new set
  useEffect(() => {
    st.current.idx = -1;
    st.current.pin = -2;
    kick.current();
  }, [vals, pinList]);

  const scrubTo = (pos: number) => {
    const s = st.current;
    s.target = Math.min(1, Math.max(0, pos));
    s.touch = performance.now();
    s.user = true;
    kick.current();
  };
  const fromEvent = (e: PointerEvent<HTMLDivElement>) => {
    const r = dotsRef.current?.getBoundingClientRect();
    if (r) scrubTo((e.clientX - r.left) / r.width);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const s = st.current;
    const n1 = N - 1;
    const i = Math.round(s.target * n1);
    let j: number;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") j = i - 1;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") j = i + 1;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = n1;
    else return;
    e.preventDefault();
    if (performance.now() - s.touch > 6000) s.target = s.pos;
    scrubTo(Math.round(Math.min(n1, Math.max(0, j))) / n1);
    tick(1700);
  };
  const pick = (r: Range) => {
    if (r === range) return;
    st.current.touch = performance.now();
    setRange(r);
    onRangeChange?.(r);
    tick(1500);
  };
  const delta = change[range];

  return (
    <div ref={rootRef} className={`dtr-root${armed ? " dtr-armed" : ""}`} style={{ "--tone": tone } as CSSProperties}>
      <style>{CSS}</style>
      <div className="dtr-head">
        <span className="dtr-title">
          <i className="dtr-ico">
            <Glyph k="focus" />
          </i>
          {label}
        </span>
        <span className="dtr-seg" role="radiogroup" aria-label="Range">
          {(["week", "month"] as Range[]).map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={range === r}
              className={range === r ? "dtr-on" : undefined}
              onClick={() => pick(r)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                  e.preventDefault();
                  pick(r === "week" ? "month" : "week");
                }
              }}
            >
              {r === "week" ? "Week" : "Month"}
            </button>
          ))}
        </span>
      </div>
      <div className="dtr-score">
        <b>{score}</b>
        <span>/{max}</span>
      </div>
      <div className="dtr-delta">
        <em>
          {delta >= 0 ? "+" : "−"}
          {Math.abs(delta)} pts
        </em>{" "}
        vs last {range}
      </div>
      <div
        ref={plotRef}
        className="dtr-plot"
        role="slider"
        tabIndex={0}
        aria-label={`${label} by ${range === "week" ? "hour" : "day"}`}
        aria-valuemin={0}
        aria-valuemax={N - 1}
        aria-valuenow={i0}
        onPointerDown={(e) => {
          st.current.drag = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          fromEvent(e);
        }}
        onPointerMove={(e) => {
          if (st.current.drag || e.pointerType === "mouse") fromEvent(e);
        }}
        onPointerUp={() => {
          st.current.drag = false;
          st.current.touch = performance.now();
        }}
        onPointerCancel={() => (st.current.drag = false)}
        onKeyDown={onKey}
        data-below={yOf(vals[i0] ?? 0) < 34 ? "" : undefined}
        style={{ "--sx": START * (N - 1), "--p": START, "--cp": START, "--cy": `${yOf(vals[i0] ?? 0)}%` } as CSSProperties}
      >
        <div className="dtr-field">
          {AXIS[range].map(([t, l]) => (
            <i key={l} className="dtr-rule" style={{ left: `${t * 100}%` }} />
          ))}
          {pinList.map((p, k) => (
            <span
              key={`${range}-${k}`}
              className="dtr-pin"
              data-side={p.at > 0.5 ? "l" : "r"}
              data-open={Math.abs(p.at - START) < 0.05 ? "" : undefined}
              style={{ left: `${p.at * 100}%`, "--hue": p.hue } as CSSProperties}
            >
              <span className="dtr-note">
                <span>{p.note}</span>
              </span>
              <i className="dtr-badge">
                <Glyph k={p.icon} />
              </i>
            </span>
          ))}
          <span className="dtr-scrub" aria-hidden="true">
            <i />
          </span>
          <div ref={dotsRef} key={`${range}-${N}`} className="dtr-dots" aria-hidden="true">
            {vals.map((v, i) => (
              <span key={i} data-on={i === i0 ? "" : undefined} style={{ left: `${(i / (N - 1)) * 100}%`, top: `${yOf(v)}%`, "--i": i, "--d": `${(i * 14) % 420}ms` } as CSSProperties} />
            ))}
          </div>
          <span className="dtr-chipx" aria-hidden="true">
            <span className="dtr-chipy">
              <span ref={chipRef} className="dtr-chip">
                <small>{when(range, i0 / (N - 1))}</small>
                <b>{vals[i0]}</b>
              </span>
            </span>
          </span>
        </div>
        <div className="dtr-axis" aria-hidden="true">
          {AXIS[range].map(([t, l]) => (
            <i key={l} style={{ left: `${t * 100}%` }}>
              {l}
            </i>
          ))}
        </div>
      </div>
    </div>
  );
}

const CSS = `
.dtr-root,.dtr-root *,.dtr-root *::before,.dtr-root *::after{box-sizing:border-box}
.dtr-root{position:relative;width:min(100%,404px);padding:15px 16px 14px;border-radius:24px;color:#fff6f2;text-align:left;line-height:1.25;
  font-family:-apple-system,"SF Pro Display","SF Pro Text",system-ui,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none;
  background:
    radial-gradient(70% 55% at 6% -6%,rgba(214,158,72,.34),transparent 72%),
    radial-gradient(75% 70% at 96% 34%,color-mix(in srgb,var(--tone) 78%,transparent),transparent 74%),
    radial-gradient(60% 50% at 30% 108%,color-mix(in srgb,var(--tone) 46%,transparent),transparent 76%),
    linear-gradient(180deg,color-mix(in srgb,var(--tone) 30%,#1d0b10),#1a090e);
  box-shadow:inset 0 0 0 1px rgba(255,226,214,.13),inset 0 1px 0 rgba(255,240,232,.16),0 26px 60px -24px color-mix(in srgb,var(--tone) 85%,#000),0 2px 6px rgba(0,0,0,.35),
    -40px -50px 120px -60px rgba(214,150,70,.5),60px 60px 140px -50px color-mix(in srgb,var(--tone) 70%,transparent)}
.dtr-root svg{display:block;max-width:none}
.dtr-head{display:flex;align-items:center;justify-content:space-between;height:26px}
.dtr-title{display:flex;align-items:center;gap:9px;font-size:15px;font-weight:500;letter-spacing:-.01em}
.dtr-ico{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(255,236,228,.14);box-shadow:inset 0 0 0 1px rgba(255,236,228,.12)}
.dtr-ico svg{width:14px;height:14px;fill:none;stroke:#ffe9e1;stroke-width:1.5;stroke-linecap:round}
.dtr-seg{display:flex;padding:2px;border-radius:9px;background:rgba(0,0,0,.22);box-shadow:inset 0 0 0 1px rgba(255,226,214,.1)}
.dtr-seg button{all:unset;cursor:pointer;padding:3px 10px;border-radius:7px;font-size:12px;font-weight:500;color:rgba(255,236,228,.55);transition:color .2s,background-color .2s}
.dtr-seg button:hover{color:#fff6f2}
.dtr-seg button.dtr-on{color:#fff6f2;background:rgba(255,236,228,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
.dtr-seg button:focus-visible{outline:2px solid #fff6f2;outline-offset:1px}
.dtr-score{display:flex;align-items:baseline;margin-top:9px;height:46px}
.dtr-score b{font-family:ui-serif,"New York","Iowan Old Style","Palatino Linotype",Georgia,serif;font-weight:500;font-size:48px;line-height:46px;letter-spacing:-.035em}
.dtr-score span{margin-left:3px;font-size:16px;font-weight:400;color:rgba(255,236,228,.6)}
.dtr-delta{margin-top:5px;font-size:10.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,236,228,.62)}
.dtr-delta em{font-style:normal;color:#86f0b8}
.dtr-plot{position:relative;margin-top:12px;height:146px;border-radius:15px;background:linear-gradient(180deg,rgba(255,236,228,.075),rgba(255,236,228,.035));box-shadow:inset 0 0 0 1px rgba(255,226,214,.1),inset 0 1px 0 rgba(255,240,232,.1);
  cursor:ew-resize;touch-action:pan-y;outline:none;overflow:hidden}
.dtr-plot:focus-visible{box-shadow:inset 0 0 0 1px rgba(255,226,214,.1),0 0 0 2px #fff6f2}
.dtr-field{position:absolute;left:16px;right:16px;top:0;bottom:26px}
.dtr-rule{position:absolute;top:30px;bottom:-4px;width:1px;margin-left:-.5px;background:rgba(255,226,214,.06)}
.dtr-dots{position:absolute;left:0;right:0;top:40px;bottom:6px}
.dtr-dots span{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#e9c4bd;opacity:.8;
  scale:calc(1 + .75 * max(0, 1 - max(var(--i) - var(--sx), var(--sx) - var(--i)) / 2.6));transition:background-color .2s,opacity .2s}
.dtr-dots span[data-on]{background:#fff;opacity:1;scale:2.1}
.dtr-armed .dtr-dots span{animation:dtr-in .5s cubic-bezier(.2,.9,.3,1.2) var(--d) backwards}
@keyframes dtr-in{from{opacity:0;transform:translateY(10px)}}
.dtr-scrub{position:absolute;left:0;top:30px;bottom:0;width:100%;transform:translateX(calc(var(--p) * 100%));pointer-events:none}
.dtr-scrub i{position:absolute;left:-.5px;top:0;bottom:0;width:1px;background:linear-gradient(180deg,transparent,rgba(255,246,242,.42) 40%,rgba(255,246,242,.1))}
.dtr-chipx{position:absolute;left:0;top:40px;bottom:6px;width:100%;transform:translateX(calc(var(--cp) * 100%));pointer-events:none}
.dtr-chipy{position:absolute;left:0;top:0;width:0;height:100%;transform:translateY(var(--cy));transition:transform .22s cubic-bezier(.3,1.3,.5,1)}
.dtr-chip{position:absolute;left:0;top:-32px;transition:top .22s;transform:translateX(-50%);display:flex;align-items:baseline;gap:6px;padding:3px 8px 4px;border-radius:8px;white-space:nowrap;
  background:rgba(28,9,14,.78);box-shadow:inset 0 0 0 1px rgba(255,226,214,.18),0 6px 14px -6px rgba(0,0,0,.6)}
.dtr-plot[data-below] .dtr-chip{top:12px}
.dtr-chip small{font-size:10px;font-weight:500;letter-spacing:.02em;color:rgba(255,236,228,.66)}
.dtr-chip b{font-family:ui-serif,"New York","Iowan Old Style",Georgia,serif;font-size:15px;font-weight:600;line-height:1;font-variant-numeric:tabular-nums}
.dtr-pin{position:absolute;top:0;bottom:-4px;width:0;z-index:1}
.dtr-pin[data-open]{z-index:3}
.dtr-pin::before{content:"";position:absolute;left:-.5px;top:24px;bottom:0;width:1px;background:linear-gradient(180deg,rgba(255,236,228,.34),rgba(255,236,228,.08))}
.dtr-badge{position:absolute;left:-10px;top:8px;z-index:2;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#fff3ee;box-shadow:0 3px 8px -2px rgba(0,0,0,.5);transition:transform .3s cubic-bezier(.3,1.5,.5,1)}
.dtr-badge svg{width:12px;height:12px;fill:none;stroke:var(--hue);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.dtr-pin[data-open] .dtr-badge{transform:scale(1.12)}
.dtr-note{position:absolute;top:7px;z-index:1;height:22px;display:flex;align-items:center;border-radius:11px;white-space:nowrap;font-size:11px;font-weight:500;color:#fff6f2;
  background:#2a0f16;box-shadow:inset 0 0 0 1px rgba(255,226,214,.2),0 6px 14px -6px rgba(0,0,0,.6);opacity:0;transform:scaleX(.2);transition:transform .34s cubic-bezier(.3,1.25,.5,1),opacity .16s}
.dtr-pin[data-side=r] .dtr-note{left:-12px;padding:0 10px 0 28px;transform-origin:12px 50%}
.dtr-pin[data-side=l] .dtr-note{right:-12px;padding:0 28px 0 10px;transform-origin:calc(100% - 12px) 50%}
.dtr-note span{opacity:0;transition:opacity .12s}
.dtr-pin[data-open] .dtr-note{opacity:1;transform:none}
.dtr-pin[data-open] .dtr-note span{opacity:1;transition:opacity .25s .1s}
.dtr-axis{position:absolute;left:16px;right:16px;bottom:0;height:26px}
.dtr-axis i{position:absolute;top:6px;transform:translateX(-50%);font-style:normal;font-size:9.5px;font-weight:500;letter-spacing:.1em;color:rgba(255,236,228,.5);white-space:nowrap}
@media (prefers-reduced-motion:reduce){.dtr-root *{transition:none!important;animation:none!important}}
`;
