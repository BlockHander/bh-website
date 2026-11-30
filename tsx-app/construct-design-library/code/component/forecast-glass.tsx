"use client";
// Construct Design · forecast-glass. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=forecast-glass

/**
 * FORECAST GLASS
 *
 * A net-worth forecast on a panel of sky blue: the years behind you as a
 * solid line with a soft fill, the years ahead as a dotted one, two life
 * events pinned to it, and a scrubber. Drag anywhere on the chart (or use
 * the arrow keys): the scrubber follows your finger with a little weight,
 * its point of light rides the line, and the figure at the top right reads
 * the age and the amount there, with the difference from today. Left alone
 * it walks the line by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ForecastGlass retire={65} onChange={(age, value) => setPlan({ age, value })} />
 *
 * Props
 *   tone      the blue of the panel                             "#2f6fc4"
 *   retire    the age marked as the day you can stop            57
 *   currency  the sign in front of the amounts                  "€"
 *   label     the small line over today's figure                "Net worth today"
 *   onChange  called with (age, value in thousands) as it moves by hand
 *   sound     a faint tick for every year you cross             true
 *   autoplay  walks the line by itself while nobody touches it;
 *             set false in your app                             true
 *
 * The data (HIST, PLAN) are two short lists of [age, thousands] at the top of
 * the file: replace them with your own.
 * Keyboard: Tab to the chart, Left/Right one year, Home/End the two ends.
 * Touch: drag sideways (the page still scrolls up and down).
 * Reduced motion: nothing moves by itself; dragging and keys still work.
 */

import { useEffect, useRef, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  retire?: number;
  currency?: string;
  label?: string;
  onChange?: (age: number, value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const A0 = 28, A1 = 86, NOW = 34, VMAX = 1500, CW = 1000, CH = 300;
const HIST: [number, number][] = [[28, 96], [30, 150], [31.5, 238], [33, 318], [34, 412.86]];
const PLAN: [number, number][] = [[34, 412.86], [37, 524], [40, 672], [41.4, 548], [45, 742], [50, 1004], [51.6, 918], [54.5, 1150], [57.4, 1284], [62, 1218], [68, 1096], [76, 938], [86, 772]];
const EVENTS: { age: number; icon: "home" | "sail" }[] = [{ age: 40, icon: "home" }, { age: 50.4, icon: "sail" }];
const r1 = (n: number) => Math.round(n * 10) / 10;
const r2 = (n: number) => Math.round(n * 100) / 100;
const xOf = (age: number) => ((age - A0) / (A1 - A0)) * CW;
const yOf = (v: number) => CH - (v / VMAX) * CH;
/** A smooth run through the points (Catmull-Rom on the value), in small steps. */
function dense(pts: [number, number][], steps = 10): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(i - 1, 0)][1], p1 = pts[i][1], p2 = pts[i + 1][1], p3 = pts[Math.min(i + 2, pts.length - 1)][1];
    for (let s = 0; s < steps; s++) {
      const t = s / steps;
      out.push([pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const HIST_D = dense(HIST), PLAN_D = dense(PLAN);
const pathOf = (d: [number, number][]) => d.map(([a, v], i) => `${i ? "L" : "M"}${r1(xOf(a))} ${r1(yOf(v))}`).join("");
const HIST_PATH = pathOf(HIST_D);
const HIST_AREA = `${HIST_PATH}L${r1(xOf(NOW))} ${CH}L0 ${CH}Z`;
const PLAN_PATH = pathOf(PLAN_D);
function valueAt(age: number): number {
  const d = PLAN_D;
  if (age <= d[0][0]) return d[0][1];
  for (let i = 1; i < d.length; i++)
    if (age <= d[i][0]) {
      const t = (age - d[i - 1][0]) / (d[i][0] - d[i - 1][0] || 1);
      return d[i - 1][1] + (d[i][1] - d[i - 1][1]) * t;
    }
  return d[d.length - 1][1];
}
const pct = (n: number) => `${r2(n)}%`;
const START = 46;

export default function ForecastGlass({ tone = "#2f6fc4", retire = 57, currency = "€", label = "Net worth today", onChange, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const outAge = useRef<HTMLSpanElement>(null);
  const outVal = useRef<HTMLElement>(null);
  const outGap = useRef<HTMLSpanElement>(null);
  const live = useRef({ age: START, user: START, touch: -1e9, drag: false, year: START });
  const audio = useRef<AudioContext | null>(null);
  const money = (k: number) => (k >= 1000 ? `${currency}${(k / 1000).toFixed(2)}M` : `${currency}${Math.round(k)}K`);
  const stop = Math.min(A1 - 2, Math.max(NOW + 2, retire));

  const tick = () => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "triangle";
      o.frequency.value = 1500;
      g.gain.setValueAtTime(0.03, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.03);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + 0.035);
    } catch {}
  };

  useEffect(() => {
    const el = root.current, pl = plot.current;
    if (!el || !pl) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L = live.current;
    let raf = 0, on = false, dead = false, shown = "";
    const paint = () => {
      const v = valueAt(L.age);
      pl.style.setProperty("--sx", ((xOf(L.age) / CW) * 100).toFixed(2) + "%");
      pl.style.setProperty("--sy", ((yOf(v) / CH) * 100).toFixed(2) + "%");
      const age = Math.round(L.age);
      const key = `${age}|${Math.round(v)}`;
      if (key === shown) return;
      shown = key;
      const gap = v - PLAN[0][1];
      if (outAge.current) outAge.current.textContent = `At ${age}`;
      if (outVal.current) outVal.current.textContent = (v >= 1000 ? `${currency}${(v / 1000).toFixed(2)}M` : `${currency}${Math.round(v)}K`);
      if (outGap.current) outGap.current.textContent = Math.abs(gap) < 1 ? "Where you are now" : `${gap >= 0 ? "+" : "−"}${currency}${Math.abs(Math.round(gap))}K since today`;
      pl.setAttribute("aria-valuenow", String(age));
      pl.setAttribute("aria-valuetext", `Age ${age}, ${Math.round(v)} thousand`);
    };
    const frame = (now: number) => {
      raf = 0;
      if (dead) return;
      const mine = L.drag || now - L.touch < 6000;
      const target = mine || !autoplay || reduced ? L.user : 60 + 22 * Math.sin(((now / 1000) * Math.PI * 2) / 11);
      L.age += (target - L.age) * (reduced ? 1 : mine ? 0.2 : 0.04);
      paint();
      if (on && !(reduced && Math.abs(target - L.age) < 0.01)) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && !dead) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      if (on) kick();
    });
    io.observe(el);
    el.addEventListener("fcg:kick", kick);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("fcg:kick", kick);
    };
  }, [autoplay, currency]);

  const setAge = (age: number) => {
    const L = live.current;
    L.user = Math.min(A1 - 1, Math.max(NOW, age));
    L.touch = performance.now();
    const y = Math.round(L.user);
    if (y !== L.year) {
      L.year = y;
      tick();
    }
    onChange?.(y, Math.round(valueAt(L.user)));
    root.current?.dispatchEvent(new Event("fcg:kick"));
  };
  const fromX = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setAge(A0 + ((e.clientX - r.left) / r.width) * (A1 - A0));
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    live.current.drag = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    fromX(e);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (live.current.drag) fromX(e);
  };
  const up = () => {
    live.current.drag = false;
    live.current.touch = performance.now();
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const L = live.current;
    const base = performance.now() - L.touch < 6000 ? Math.round(L.user) : Math.round(L.age);
    let next: number;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = base - 1;
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") next = base + 1;
    else if (e.key === "Home") next = NOW;
    else if (e.key === "End") next = A1 - 1;
    else return;
    e.preventDefault();
    setAge(next);
  };

  const v0 = valueAt(START);
  return (
    <div ref={root} className="fcg-root" style={{ "--c": tone } as CSSProperties}>
      <style>{css}</style>
      <div className="fcg-head">
        <span>
          <small>{label}</small>
          <b>
            {currency}
            {Math.round(PLAN[0][1] * 1000).toLocaleString("en-US")}
          </b>
        </span>
        <span className="fcg-out" aria-hidden>
          <small ref={outAge}>At {START}</small>
          <b ref={outVal}>{money(v0)}</b>
          <small ref={outGap} className="fcg-gap">
            +{currency}
            {Math.round(v0 - PLAN[0][1])}K since today
          </small>
        </span>
      </div>
      <div
        ref={plot}
        className="fcg-plot"
        role="slider"
        tabIndex={0}
        aria-label="Forecast, by age"
        aria-valuemin={NOW}
        aria-valuemax={A1 - 1}
        aria-valuenow={START}
        aria-valuetext={`Age ${START}, ${Math.round(v0)} thousand`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        style={{ "--sx": pct((xOf(START) / CW) * 100), "--sy": pct((yOf(v0) / CH) * 100) } as CSSProperties}
      >
        <svg viewBox={`0 0 ${CW} ${CH}`} preserveAspectRatio="none" aria-hidden>
          {[0.3333, 0.6667].map((f) => (
            <path key={f} d={`M0 ${r1(CH * f)}H${CW}`} className="fcg-grid" vectorEffect="non-scaling-stroke" />
          ))}
          {[40, 50, 60, 70, 80].map((a) => (
            <path key={a} d={`M${r1(xOf(a))} 0V${CH}`} className="fcg-grid" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={HIST_AREA} className="fcg-area" />
          <path d={HIST_PATH} className="fcg-line" vectorEffect="non-scaling-stroke" />
          <path d={PLAN_PATH} className="fcg-plan" pathLength={1} vectorEffect="non-scaling-stroke" />
          {EVENTS.map((m) => (
            <path key={m.icon} d={`M${r1(xOf(m.age))} ${r1(yOf(valueAt(m.age)))}V${CH}`} className="fcg-stem" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={`M${r1(xOf(NOW))} 0V${CH}`} className="fcg-now" vectorEffect="non-scaling-stroke" />
          <path d={`M${r1(xOf(stop))} 0V${CH}`} className="fcg-stop" vectorEffect="non-scaling-stroke" />
        </svg>
        {EVENTS.map((m) => (
          <span key={m.icon} className="fcg-pin" style={{ left: pct((xOf(m.age) / CW) * 100), top: pct((yOf(valueAt(m.age)) / CH) * 100) }} aria-hidden>
            <svg viewBox="0 0 16 16">
              {m.icon === "home" ? (
                <path d="M3 7.6 8 3.2l5 4.4V13H9.6v-3.2H6.4V13H3z" />
              ) : (
                <path d="M8.4 2.5v8.2M8.4 3.2 12.6 10H8.4M7 5.4 4 10h3M3 12.2c1.6 1 3.3 1 5 0 1.7 1 3.4 1 5 0" />
              )}
            </svg>
          </span>
        ))}
        <span className="fcg-flag" style={{ left: pct((xOf(stop) / CW) * 100) }} aria-hidden>
          Stop at {stop}
        </span>
        <span className="fcg-scrub" aria-hidden>
          <i />
          <u />
        </span>
      </div>
      <div className="fcg-x" aria-hidden>
        <i style={{ left: pct((xOf(NOW) / CW) * 100) }}>Today</i>
        {[50, 70].map((a) => (
          <i key={a} style={{ left: pct((xOf(a) / CW) * 100) }}>
            Age {a}
          </i>
        ))}
      </div>
    </div>
  );
}

const css = `
.fcg-root{box-sizing:border-box;position:relative;width:400px;max-width:100%;margin:0;padding:16px 18px 10px;line-height:1.3;text-align:left;border-radius:20px;color:#fff;font-family:inherit;-webkit-font-smoothing:antialiased;background:linear-gradient(180deg,color-mix(in srgb,var(--c) 62%,#081226),var(--c) 46%,color-mix(in srgb,var(--c) 74%,#bfe2ff));box-shadow:inset 0 1px 0 rgba(255,255,255,.28),inset 0 0 0 1px rgba(255,255,255,.12),0 30px 60px -30px rgba(4,16,44,.8);overflow:hidden;user-select:none;-webkit-user-select:none}
.fcg-root *,.fcg-root *::before,.fcg-root *::after{box-sizing:border-box}
.fcg-root svg{display:block;max-width:none}
.fcg-root::before{content:"";position:absolute;inset:0;background:radial-gradient(90% 70% at 84% 0,rgba(190,228,255,.26),transparent 70%);pointer-events:none}
.fcg-head{position:relative;display:flex;justify-content:space-between;height:62px}
.fcg-head span{display:flex;flex-direction:column;gap:2px}
.fcg-out{align-items:flex-end;text-align:right}
.fcg-head small{font-size:11px;color:rgba(255,255,255,.76)}
.fcg-head b{font-weight:500;font-size:21px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;line-height:1.1}
.fcg-head .fcg-gap{color:#d9f6e6;font-variant-numeric:tabular-nums}
.fcg-plot{position:relative;height:150px;margin-top:6px;border-radius:10px;background:rgba(255,255,255,.1);box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),inset 0 1px 0 rgba(255,255,255,.24);cursor:ew-resize;touch-action:pan-y;outline:none}
.fcg-plot:focus-visible{box-shadow:inset 0 0 0 1px rgba(255,255,255,.18),0 0 0 2px #fff}
.fcg-plot>svg{position:absolute;inset:0;width:100%;height:100%;border-radius:10px;overflow:hidden}
.fcg-grid{stroke:rgba(255,255,255,.12);stroke-width:1;fill:none}
.fcg-area{fill:rgba(255,255,255,.22)}
.fcg-line{stroke:#fff;stroke-width:2;fill:none}
.fcg-plan{stroke:#fff;stroke-width:2;fill:none;stroke-dasharray:.009 .0075}
.fcg-stem{stroke:rgba(255,255,255,.7);stroke-width:1;fill:none}
.fcg-now{stroke:#fff;stroke-width:1.5;fill:none}
.fcg-stop{stroke:rgba(255,255,255,.75);stroke-width:1;stroke-dasharray:2 3;fill:none}
.fcg-pin{position:absolute;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;background:#fff;color:color-mix(in srgb,var(--c) 80%,#04122e);display:grid;place-items:center;box-shadow:0 5px 12px -3px rgba(4,16,44,.6);pointer-events:none}
.fcg-pin svg{width:12px;height:12px;display:block;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.fcg-flag{position:absolute;top:6px;transform:translateX(-50%);padding:3px 7px;border-radius:7px;font-size:10px;font-weight:500;white-space:nowrap;background:rgba(6,24,60,.4);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22);pointer-events:none}
.fcg-scrub{position:absolute;left:var(--sx);top:0;bottom:0;width:0;pointer-events:none}
.fcg-scrub i{position:absolute;left:-.5px;top:0;bottom:0;width:1px;background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.85) 30%,rgba(255,255,255,.85))}
.fcg-scrub u{position:absolute;left:-7px;top:calc(var(--sy) - 7px);width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 0 0 5px rgba(255,255,255,.22),0 0 20px 4px rgba(255,255,255,.6);transition:scale .2s cubic-bezier(.3,1.4,.5,1)}
.fcg-plot:active .fcg-scrub u{scale:1.25}
.fcg-x{position:relative;height:24px}
.fcg-x i{position:absolute;top:8px;transform:translateX(-50%);font-style:normal;font-family:ui-monospace,"SF Mono",Menlo,monospace;text-transform:uppercase;font-size:9px;letter-spacing:.14em;white-space:nowrap;opacity:.9}
@media (prefers-reduced-motion:reduce){.fcg-root *{transition:none!important}}
`;
