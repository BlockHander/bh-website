"use client";
// Construct Design · radar-morph. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=radar-morph

/**
 * RADAR MORPH
 *
 * A five-sided radar chart that compares this month with the last one. Two
 * translucent shapes sit on a pentagon of rings; choose another zone from the
 * chips under it and both shapes travel to the new readings on a small
 * spring, the five numbers at the corners count, and the score counts with
 * them. Left alone, it steps through the zones by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <RadarMorph />
 *   <RadarMorph title="Team health" axes={["Speed", "Quality", "Scope", "Mood", "Focus"]}
 *     zones={[{ name: "Web", now: [70, 62, 80, 55, 64], then: [60, 66, 71, 58, 60] }]} />
 *
 * Props
 *   title      the small heading                               "Soil health"
 *   axes       the five corner names, clockwise from the top   Nitrogen, Moisture, Organic, pH, Structure
 *   zones      what to compare: name, now[5], then[5] (0–100)  the set chosen by `set`
 *   set        one of the built-in sets                        "fields" | "orchards" | "vines"
 *   tone       the colour of this month                        "#2aa5e6"
 *   past       the colour of last month                        "#e56cd0"
 *   accent     the chosen chip                                 "#e4f36a"
 *   onChange   called with the zone's index when it changes
 *   sound      a tick when you choose                          true
 *   autoplay   steps through the zones by itself, silently,
 *              while nobody is on it; set false in your app    true
 *
 * Keyboard: Tab to the chips; arrow keys (or Home/End) choose a zone.
 * Reduced motion: the shapes and numbers change at once, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

export type RadarZone = { name: string; now: number[]; then: number[] };

type Props = {
  title?: string;
  axes?: string[];
  zones?: RadarZone[];
  set?: "fields" | "orchards" | "vines";
  tone?: string;
  past?: string;
  accent?: string;
  onChange?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const SETS: Record<string, RadarZone[]> = {
  fields: [
    { name: "Long Acre", now: [34, 72, 66, 81, 70], then: [58, 64, 61, 78, 66] },
    { name: "Mill Bank", now: [71, 29, 58, 74, 62], then: [69, 55, 57, 73, 64] },
    { name: "Top Sixteen", now: [86, 78, 82, 88, 84], then: [72, 70, 77, 85, 80] },
  ],
  orchards: [
    { name: "Old Pears", now: [62, 58, 88, 70, 76], then: [60, 66, 80, 72, 70] },
    { name: "South Row", now: [80, 41, 64, 59, 83], then: [70, 60, 62, 64, 78] },
    { name: "Nursery", now: [48, 84, 52, 77, 58], then: [55, 70, 50, 74, 61] },
  ],
  vines: [
    { name: "Terrace 2", now: [44, 36, 71, 86, 79], then: [50, 52, 68, 82, 74] },
    { name: "East Slope", now: [68, 63, 49, 72, 90], then: [64, 58, 57, 75, 81] },
    { name: "River Flat", now: [83, 91, 60, 55, 47], then: [76, 74, 62, 60, 59] },
  ],
};
const AXES = ["Nitrogen", "Moisture", "Organic", "pH", "Structure"];

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick, made in the browser. Silent when `sound` is false,
   when the page sets <html data-cd-mute="1">, and until the visitor has
   touched the page. To make the block silent for good, delete this hook. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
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
      amp.gain.exponentialRampToValueAtTime(0.028, t + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
      amp.connect(a.destination);
      const o = a.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(1700, t);
      o.frequency.exponentialRampToValueAtTime(1150, t + 0.03);
      o.connect(amp);
      o.start(t);
      o.stop(t + 0.045);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

/* ------------------------------------------------------------------ the chart
   A pentagon: axis i points at -90° + 72°·i. Every number is rounded, so the
   server's markup and the browser's agree to the last digit. */
const R = 56;
const r2 = (n: number) => Math.round(n * 100) / 100;
const corner = (i: number, v: number): [number, number] => {
  const a = ((-90 + 72 * i) * Math.PI) / 180;
  return [r2(Math.cos(a) * R * (v / 100)), r2(Math.sin(a) * R * (v / 100))];
};
const shape = (vals: number[]) => vals.map((v, i) => corner(i, v).join(",")).join(" ");
const RINGS = [25, 50, 75, 100].map((v) => shape([v, v, v, v, v]));
const SPOKES = [0, 1, 2, 3, 4].map((i) => corner(i, 100));
const LABELS = [0, 1, 2, 3, 4].map((i) => corner(i, 122));
const score = (vals: number[]) => Math.round(vals.reduce((a, b) => a + b, 0) / Math.max(1, vals.length));
const back = (k: number) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
const five = (v: number[]) => [0, 1, 2, 3, 4].map((i) => Math.max(0, Math.min(100, v[i] ?? 0)));

export default function RadarMorph({
  title = "Soil health",
  axes = AXES,
  zones,
  set = "fields",
  tone = "#2aa5e6",
  past = "#e56cd0",
  accent = "#e4f36a",
  onChange,
  sound = true,
  autoplay = true,
}: Props) {
  const list = zones && zones.length ? zones : (SETS[set] ?? SETS.fields);
  const root = useRef<HTMLDivElement>(null);
  const polyNow = useRef<SVGPolygonElement>(null);
  const polyThen = useRef<SVGPolygonElement>(null);
  const scoreEl = useRef<HTMLSpanElement>(null);
  const nums = useRef<(SVGTSpanElement | null)[]>([]);
  const cur = useRef({ now: five(list[0].now), then: five(list[0].then), score: score(five(list[0].now)) });
  const tw = useRef(0);
  const touched = useRef(-1e9);
  const [at, setAt] = useState(0);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const tick = useTick(sound);
  const i = Math.min(at, list.length - 1);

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

  /* The shapes, the corner numbers and the score travel to the chosen zone
     (written straight to the SVG, so React is not redrawing on every frame). */
  useEffect(() => {
    const z = list[i];
    const to = { now: five(z.now), then: five(z.then), score: score(five(z.now)) };
    const from = { now: cur.current.now.slice(), then: cur.current.then.slice(), score: cur.current.score };
    cancelAnimationFrame(tw.current);
    const t0 = performance.now();
    const step = (t: number) => {
      const k = calm ? 1 : Math.min(1, (t - t0) / 720);
      const e = back(k);
      const lin = Math.min(1, k * 1.15);
      const a = from.now.map((v, j) => Math.max(4, v + (to.now[j] - v) * e));
      const b = from.then.map((v, j) => Math.max(4, v + (to.then[j] - v) * e));
      const s = from.score + (to.score - from.score) * lin;
      cur.current = { now: a, then: b, score: s };
      polyNow.current?.setAttribute("points", shape(a));
      polyThen.current?.setAttribute("points", shape(b));
      if (scoreEl.current) scoreEl.current.textContent = String(Math.round(s));
      nums.current.forEach((n, j) => {
        if (n) n.textContent = String(Math.round(from.now[j] + (to.now[j] - from.now[j]) * lin));
      });
      if (k < 1) tw.current = requestAnimationFrame(step);
    };
    step(t0);
    return () => cancelAnimationFrame(tw.current);
  }, [i, list, calm]);

  // Left alone, it steps through the zones (silently). Set autoplay={false} in a real page.
  useEffect(() => {
    if (!autoplay || !live || calm || list.length < 2) return;
    const id = setInterval(() => {
      if (performance.now() - touched.current < 6000) return;
      setAt((v) => (Math.min(v, list.length - 1) + 1) % list.length);
    }, 2600);
    return () => clearInterval(id);
  }, [autoplay, live, calm, list.length]);

  const choose = (n: number) => {
    touched.current = performance.now();
    if (n === i) return;
    setAt(n);
    tick();
    onChange?.(n);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    let n = -1;
    if (k === "ArrowRight" || k === "ArrowDown") n = (i + 1) % list.length;
    else if (k === "ArrowLeft" || k === "ArrowUp") n = (i + list.length - 1) % list.length;
    else if (k === "Home") n = 0;
    else if (k === "End") n = list.length - 1;
    if (n < 0) return;
    e.preventDefault();
    choose(n);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[n]?.focus();
  };

  const first = list[0];
  return (
    <div
      ref={root}
      className="rdm-root"
      style={{ "--rdm-tone": tone, "--rdm-past": past, "--rdm-accent": accent } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div className="rdm-head">
        <div>
          <p className="rdm-title">{title}</p>
          <p className="rdm-legend"><span><i className="rdm-lg-then" />Last month</span><span><i className="rdm-lg-now" />This month</span></p>
        </div>
        <p className="rdm-score" aria-live="polite" aria-label={`${title}, ${list[i].name}`}>
          <span ref={scoreEl}>{score(five(first.now))}</span>
          <small>/100</small>
        </p>
      </div>

      <svg className="rdm-radar" viewBox="-104 -76 208 144" role="img" aria-label={`${list[i].name}: ${axes.map((a, j) => `${a} ${list[i].now[j]}`).join(", ")}`}>
        {RINGS.map((pts, j) => (
          <polygon key={j} points={pts} className="rdm-ring" />
        ))}
        {SPOKES.map(([x, y], j) => (
          <line key={j} x1="0" y1="0" x2={x} y2={y} className="rdm-ring" />
        ))}
        <polygon ref={polyThen} points={shape(five(first.then))} className="rdm-then" />
        <polygon ref={polyNow} points={shape(five(first.now))} className="rdm-now" />
        {LABELS.map(([x, y], j) => (
          <text key={j} x={x} y={r2(j === 0 ? y + 1 : y)} textAnchor={j === 0 ? "middle" : x > 0 ? "start" : "end"} className="rdm-ax">
            {axes[j] ?? ""}
            <tspan
              className="rdm-val"
              dx="4"
              ref={(n) => {
                nums.current[j] = n;
              }}
            >
              {five(first.now)[j]}
            </tspan>
          </text>
        ))}
      </svg>

      <div className="rdm-chips" role="radiogroup" aria-label="Zone" onKeyDown={onKey}>
        {list.map((z, n) => (
          <button key={z.name} type="button" role="radio" aria-checked={n === i} tabIndex={n === i ? 0 : -1} className="rdm-chip" onClick={() => choose(n)}>
            {z.name}
          </button>
        ))}
      </div>
    </div>
  );
}

const css = `
.rdm-root {
  --rdm-tone: #2aa5e6; --rdm-past: #e56cd0; --rdm-accent: #e4f36a;
  width: 304px; max-width: 100%; color: #171b10; font-family: inherit; text-align: left; -webkit-font-smoothing: antialiased;
}
.rdm-root *, .rdm-root *::before, .rdm-root *::after { box-sizing: border-box; }
.rdm-root p { margin: 0; }
.rdm-head { display: flex; align-items: flex-start; justify-content: space-between; padding: 0 6px; }
.rdm-title { font-size: 15px; font-weight: 500; letter-spacing: -.01em; }
.rdm-legend { margin-top: 5px !important; display: flex; gap: 12px; font-size: 11px; color: #7a7d6d; }
.rdm-legend span { display: inline-flex; align-items: center; gap: 5px; }
.rdm-legend i { width: 7px; height: 7px; border-radius: 2px; }
.rdm-lg-then { background: var(--rdm-past); }
.rdm-lg-now { background: var(--rdm-tone); }
.rdm-score { font-size: 30px; font-weight: 500; letter-spacing: -.035em; font-variant-numeric: tabular-nums; line-height: 1; }
.rdm-score small { font-size: 11px; font-weight: 400; color: #a5a898; letter-spacing: 0; margin-left: 2px; }
.rdm-radar { display: block; width: 100%; height: auto; margin-top: 2px; overflow: visible; }
.rdm-ring { fill: none; stroke: rgba(23,27,16,.11); stroke-width: .7; }
.rdm-then { fill: color-mix(in srgb, var(--rdm-past) 20%, transparent); stroke: var(--rdm-past); stroke-width: 1.1; stroke-linejoin: round; }
.rdm-now { fill: color-mix(in srgb, var(--rdm-tone) 22%, transparent); stroke: var(--rdm-tone); stroke-width: 1.3; stroke-linejoin: round; }
.rdm-ax { font-size: 7.4px; fill: #8f927f; font-family: inherit; }
.rdm-val { fill: #171b10; font-weight: 600; font-variant-numeric: tabular-nums; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 7.2px; }
.rdm-chips { margin-top: 8px; display: flex; justify-content: center; gap: 5px; }
.rdm-chip {
  font: inherit; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 9.5px; letter-spacing: .09em; text-transform: uppercase;
  height: 26px; padding: 0 9px; border: 0; border-radius: 6px; background: #fff; color: #7a7d6d; cursor: pointer; white-space: nowrap;
  box-shadow: 0 0 0 1px rgba(23,27,16,.06);
  transition: background .3s, color .3s, scale .18s cubic-bezier(.2,.8,.2,1);
}
.rdm-chip:hover { color: #2c3312; }
.rdm-chip:active { scale: .95; }
.rdm-chip[aria-checked="true"] { background: var(--rdm-accent); color: #2c3312; box-shadow: none; }
.rdm-chip:focus-visible { outline: 2px solid #171b10; outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .rdm-chip { transition: none; }
}
`;
