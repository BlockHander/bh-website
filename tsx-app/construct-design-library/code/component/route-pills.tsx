"use client";
// Construct Design · route-pills. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=route-pills

/**
 * ROUTE PILLS
 *
 * A deploy job's stages as mono pills on one routed hairline, on a dark ground. The header shows the job
 * number, its status (Queued, Running, Done) with a blinking dot, and a running clock; under the title the
 * pills (Queued, Build, Test, Live) sit on a dotted line that steps up and down between them with rounded
 * corners, or runs straight down in the column layout.
 *
 * While a stage runs its pill lights in the accent with a spinning ring, a line under it says what it is
 * doing ("running 148 tests") with a blinking cursor, and the lit line draws towards the next pill in the
 * stage's own time. When it arrives the pill gets a tick and shows what it found ("148 passed · 0 failed").
 * A segmented bar and a percentage fill along the bottom, and "Run again" restarts it. Click a pill to jump
 * to it. With autoplay it rests at the end and runs again. Up to 400px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <RoutePills title="Deploying checkout-web" job="Job 4721" onStage={(i) => console.log(i)} />
 *   <RoutePills layout="column" accent="#7cc8ff" speed={1.5} stages={[{ label: "Build", detail: "6.1 s" }, ...]} />
 *
 * Props
 *   title     the big line under the header                                 "Deploying checkout-web"
 *   job       the job name in the header                                    "Job 4721"
 *   stages    2 to 6 stages, each { label, detail (the result), running?    four stages (Queued, Build, Test,
 *             (what it says while it runs), ms? (how long it runs, 1400) }  Live)
 *   accent    the lit line, the running pill and the bar                    "#c6f432"
 *   speed     a multiplier on every stage's time (at least 0.25)            1
 *   layout    "route" steps between two rows, "column" runs straight down   "route"
 *   autoplay  runs the job again and again (off: it runs once and stops)    true
 *   sound     a soft tick when you jump to a                                true
 *             stage (only after a first click)
 *   onStage   called with the index of each stage as it starts              none
 *
 * Keys: the pills are buttons; Right or Down jumps to the next stage, Left or Up to the previous. Reduced
 * motion: the job shows finished, every pill done, nothing moves.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";

export type RouteStage = { label: string; detail: string; running?: string; ms?: number };
export type RoutePillsProps = {
  title?: string;
  job?: string;
  stages?: RouteStage[];
  accent?: string;
  speed?: number;
  layout?: "route" | "column";
  autoplay?: boolean;
  sound?: boolean;
  onStage?: (index: number) => void;
};

const STAGES: RouteStage[] = [
  { label: "Queued", detail: "3 files · main@4f2a", running: "waiting for a runner", ms: 1000 },
  { label: "Build", detail: "212 kB · 6.1 s", running: "bundling", ms: 1700 },
  { label: "Test", detail: "148 passed · 0 failed", running: "running 148 tests", ms: 1600 },
  { label: "Live", detail: "eu-west · 41 ms", running: "switching traffic", ms: 1100 },
];

/* geometry, in the component's own 400-unit box. Every segment between two pills has the same length,
   so a stage's share of the line is simply 1 / (n - 1) */
type Geo = { h: number; pills: [number, number][]; lit: string; base: string; tail: string };
const PW = 88; // pill width
function geometry(layout: "route" | "column", n: number): Geo {
  if (layout === "column") {
    const gap = 44;
    const pills = Array.from({ length: n }, (_, i) => [0, 18 + i * gap] as [number, number]);
    const cx = PW / 2;
    const end = 18 + (n - 1) * gap;
    return { h: end + 20, pills, lit: `M ${cx} 18 V ${end}`, base: `M ${cx} -14 V ${end + 40}`, tail: `M ${cx} ${end} V ${end + 40}` };
  }
  const col = (400 - PW) / Math.max(1, n - 1);
  const ys = [22, 98];
  const pills = Array.from({ length: n }, (_, i) => [i * col, ys[i % 2]] as [number, number]);
  let d = `M ${PW / 2} ${ys[0]}`;
  for (let i = 0; i < n - 1; i++) {
    const [x, y] = pills[i];
    const ny = ys[(i + 1) % 2];
    const bx = x + PW / 2 + col / 2;
    const s = ny > y ? 1 : -1;
    d += ` H ${bx - 6} Q ${bx} ${y} ${bx} ${y + 6 * s} V ${ny - 6 * s} Q ${bx} ${ny} ${bx + 6} ${ny} H ${pills[i + 1][0] + PW / 2}`;
  }
  const last = pills[n - 1];
  return { h: 150, pills, lit: d, base: `M -30 ${ys[0]} H ${PW / 2} ${d.slice(d.indexOf("H"))} H 430`, tail: `M ${last[0] + PW / 2} ${last[1]} H 430` };
}

const inkOn = (hex: string) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#0f0f10";
  const v = parseInt(m[1], 16);
  const lum = (0.299 * ((v >> 16) & 255) + 0.587 * ((v >> 8) & 255) + 0.114 * (v & 255)) / 255;
  return lum > 0.55 ? "#0f0f10" : "#f6f3ec";
};
const fmt = (ms: number) => {
  const s = Math.max(0, ms) / 1000;
  return `${String(Math.floor(s / 60)).padStart(2, "0")}:${(s % 60).toFixed(1).padStart(4, "0")}`;
};

export default function RoutePills({
  title = "Deploying checkout-web",
  job = "Job 4721",
  stages = STAGES,
  accent = "#c6f432",
  speed = 1,
  layout = "route",
  autoplay = true,
  sound = true,
  onStage,
}: RoutePillsProps) {
  const n = Math.max(2, Math.min(6, stages.length));
  const list = stages.slice(0, n);
  const geo = geometry(layout, n);
  const k = Math.max(0.25, speed);
  const dur = (i: number) => (list[i]?.ms ?? 1400) / k;

  const rootRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const pctRef = useRef<HTMLElement>(null);
  const audio = useRef<AudioContext | null>(null);
  // -1: reset, 0..n-1: that stage is running, n: all done
  const [stage, setStage] = useState(1);
  const [armed, setArmed] = useState(false);
  const live = useRef({ visible: true, heldAt: -1e9, startedAt: 0, stageAt: 0, sound, onStage });
  live.current.sound = sound;
  live.current.onStage = onStage;

  const tick = useCallback((f = 1500) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audio.current ?? (audio.current = new Ctx());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  }, []);
  useEffect(() => () => void audio.current?.close(), []);

  /* visibility, and the first frame: drawn at the start of stage 1, then the line is allowed to move */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const now = performance.now();
    live.current.startedAt = now - dur(0);
    live.current.stageAt = now;
    const io = new IntersectionObserver(([e]) => (live.current.visible = e.isIntersecting));
    io.observe(el);
    const id = requestAnimationFrame(() => setArmed(true));
    return () => {
      io.disconnect();
      cancelAnimationFrame(id);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* the job: each stage runs for its time, then hands over; at the end it rests and starts again */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      if (stage !== n) setStage(n);
      return;
    }
    live.current.stageAt = performance.now();
    if (stage === 0) live.current.startedAt = live.current.stageAt;
    if (stage >= 0 && stage < n) live.current.onStage?.(stage);
    if (!autoplay && stage === n) return;
    const wait = stage === -1 ? 420 : stage === n ? 2600 / Math.min(k, 1.5) : dur(stage);
    let id = 0;
    const go = () => {
      const L = live.current;
      if (!L.visible || document.hidden || (stage === n && performance.now() - L.heldAt < 6000)) {
        id = window.setTimeout(go, 300);
        return;
      }
      setStage((s) => (s === -1 ? 0 : s >= n ? -1 : s + 1));
    };
    id = window.setTimeout(go, wait);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, autoplay, k, n]);

  /* the clock and the percentage are written straight into the DOM, ten times a second */
  useEffect(() => {
    const id = window.setInterval(() => {
      const L = live.current;
      if (!L.visible || document.hidden) return;
      const now = performance.now();
      let done = 0;
      const total = list.reduce((a, _, i) => a + dur(i), 0);
      for (let i = 0; i < Math.min(stage, n); i++) done += dur(i);
      if (stage >= 0 && stage < n) done += Math.min(dur(stage), now - L.stageAt);
      const p = stage === n ? 1 : stage < 0 ? 0 : done / total;
      if (pctRef.current) pctRef.current.textContent = `${Math.round(p * 100)}%`;
      if (clockRef.current) clockRef.current.textContent = stage < 0 ? "00:00.0" : fmt(stage === n ? total * 1.07 : now - L.startedAt);
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, n, k]);

  const jump = (i: number) => {
    live.current.heldAt = performance.now();
    setStage(i);
    tick(1200 + i * 150);
  };
  const onKey = (e: ReactKeyboardEvent) => {
    const at = stage < 0 ? 0 : Math.min(stage, n - 1);
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      jump(Math.min(n - 1, at + 1));
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      jump(Math.max(0, at - 1));
    }
  };

  // how much of the line is lit: while stage i runs, the line travels from pill i to pill i+1
  const seg = 1 / (n - 1);
  const target = stage < 0 ? 0 : stage >= n - 1 ? 1 : armed ? (stage + 1) * seg : stage * seg;
  const lineDur = stage < 0 || !armed ? 0 : stage >= n - 1 ? 450 : dur(stage);
  const state = (i: number) => (stage < 0 ? "wait" : i < stage || stage === n ? "done" : i === stage ? "run" : "wait");
  const status = stage === n ? "Done" : stage < 0 ? "Queued" : "Running";

  return (
    <div
      ref={rootRef}
      className={`rtp-root rtp-${layout}`}
      style={{ "--rtp-a": accent, "--rtp-ai": inkOn(accent), "--rtp-p": target.toFixed(4), "--rtp-d": `${Math.round(lineDur)}ms` } as CSSProperties}
      role="group"
      aria-label={`${title}: ${status}`}
      onKeyDown={onKey}
    >
      <style>{CSS}</style>
      <div className="rtp-head">
        <span className="rtp-job">
          <i data-s={status} aria-hidden="true" />
          {job.toUpperCase()} · {status.toUpperCase()}
        </span>
        <span className="rtp-clock" ref={clockRef} aria-hidden="true">
          00:00.0
        </span>
      </div>
      <p className="rtp-title">{title}</p>

      <div className="rtp-map" style={{ aspectRatio: `400 / ${geo.h}` }}>
        <svg viewBox={`0 0 400 ${geo.h}`} aria-hidden="true">
          <path className="rtp-base" d={geo.base} />
          <path className="rtp-lit" d={geo.lit} pathLength={1} />
          <path className={`rtp-tail${stage === n ? " rtp-on" : ""}`} d={geo.tail} pathLength={1} />
        </svg>
        {list.map((s, i) => {
          const [x, y] = geo.pills[i];
          const st = state(i);
          return (
            <div key={s.label + i} className="rtp-stage" data-s={st} style={{ left: `${(x / 4).toFixed(3)}%`, top: `${((y / geo.h) * 100).toFixed(3)}%` }}>
              <button type="button" className="rtp-pill" aria-current={st === "run" ? "step" : undefined} onClick={() => jump(i)}>
                <i aria-hidden="true" />
                {s.label.toUpperCase()}
              </button>
              <span className="rtp-detail" aria-live={st === "run" ? "polite" : undefined}>
                <span className="rtp-run">{s.running ?? "running"}</span>
                <span className="rtp-res">{s.detail}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="rtp-foot">
        <span className="rtp-bar" aria-hidden="true">
          {list.map((_, i) => (
            <i key={i} data-s={state(i)} style={{ "--rtp-sd": `${Math.round(dur(i))}ms` } as CSSProperties} />
          ))}
        </span>
        <b ref={pctRef}>0%</b>
        <button type="button" className="rtp-again" onClick={() => jump(0)}>
          Run again
        </button>
      </div>
    </div>
  );
}

const CSS = `
.rtp-root{--rtp-ink:#efece6;--rtp-mut:#86837c;--rtp-line:rgba(239,236,230,.2);position:relative;width:min(100%,400px);margin:0 auto;color:var(--rtp-ink);
  font-family:inherit;font-size:14px;line-height:1.3;-webkit-font-smoothing:antialiased;user-select:none}
.rtp-root,.rtp-root *,.rtp-root *::before,.rtp-root *::after{box-sizing:border-box}
.rtp-root :where(button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.rtp-root svg{display:block;max-width:none}
.rtp-root button:focus-visible{outline:2px solid var(--rtp-a);outline-offset:2px}
.rtp-head,.rtp-pill,.rtp-detail,.rtp-foot{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace}
.rtp-head{display:flex;justify-content:space-between;align-items:center;font-size:10px;letter-spacing:.08em;color:var(--rtp-mut)}
.rtp-job{display:flex;align-items:center;gap:7px}
.rtp-job i{width:6px;height:6px;border-radius:50%;background:var(--rtp-a);animation:rtp-blink 1s steps(1) infinite}
.rtp-job i[data-s="Done"]{animation:none}
.rtp-clock{font-variant-numeric:tabular-nums;color:var(--rtp-ink)}
.rtp-title{margin:6px 0 18px;font-size:22px;font-weight:600;letter-spacing:-.035em;line-height:1.1}
.rtp-map{position:relative;width:100%}
.rtp-map svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;fill:none}
.rtp-base{stroke:var(--rtp-line);stroke-width:1.2;stroke-dasharray:2 4;vector-effect:non-scaling-stroke}
.rtp-lit{stroke:var(--rtp-a);stroke-width:1.8;stroke-dasharray:1 1;stroke-dashoffset:calc(1 - var(--rtp-p));vector-effect:non-scaling-stroke;
  transition:stroke-dashoffset var(--rtp-d) linear}
.rtp-tail{stroke:var(--rtp-a);stroke-width:1.8;stroke-dasharray:1 1;stroke-dashoffset:1;vector-effect:non-scaling-stroke;opacity:.6}
.rtp-tail.rtp-on{stroke-dashoffset:0;transition:stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)}
.rtp-stage{position:absolute;width:22%;transform:translateY(-50%)}
.rtp-route .rtp-stage{width:22%}
.rtp-pill{display:flex;align-items:center;gap:7px;width:100%;height:26px;padding:0 10px;border-radius:99px;background:#0f0f10;font-size:10px;letter-spacing:.08em;color:var(--rtp-mut);
  box-shadow:inset 0 0 0 1px var(--rtp-line);transition:background-color .3s,color .3s,box-shadow .3s,transform .4s cubic-bezier(.3,1.5,.5,1)}
.rtp-pill:hover{transform:scale(1.05)}
.rtp-pill:active{transform:scale(.97)}
.rtp-pill i{flex:none;width:10px;height:10px;border-radius:50%;box-shadow:inset 0 0 0 1.5px currentColor;opacity:.6;position:relative}
[data-s="run"] .rtp-pill{background:var(--rtp-a);color:var(--rtp-ai);box-shadow:none;transform:scale(1.06)}
[data-s="run"] .rtp-pill i{opacity:1;box-shadow:inset 0 0 0 1.5px currentColor;border-top-color:transparent;animation:rtp-spin .8s linear infinite;
  background:conic-gradient(from 0deg,transparent 0 70%,currentColor 70% 100%);-webkit-mask:radial-gradient(circle,transparent 3px,#000 3.5px);mask:radial-gradient(circle,transparent 3px,#000 3.5px)}
[data-s="done"] .rtp-pill{color:var(--rtp-ink);box-shadow:inset 0 0 0 1px var(--rtp-a)}
[data-s="done"] .rtp-pill i{opacity:1;background:var(--rtp-a);box-shadow:none}
[data-s="done"] .rtp-pill i::after{content:"";position:absolute;left:3.4px;top:1.6px;width:3px;height:5px;border:solid var(--rtp-ai);border-width:0 1.4px 1.4px 0;transform:rotate(40deg)}
.rtp-detail{position:absolute;left:2px;top:calc(100% + 8px);width:170%;white-space:nowrap;display:grid;font-size:9.5px;line-height:1.35;letter-spacing:.02em}
.rtp-detail>span{grid-area:1/1;transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.2,1)}
.rtp-run{color:var(--rtp-mut);opacity:0;transform:translateY(4px)}
.rtp-run::after{content:"";display:inline-block;width:5px;height:9px;margin-left:3px;vertical-align:-1px;background:var(--rtp-a);animation:rtp-blink .6s steps(1) infinite}
.rtp-res{color:var(--rtp-ink);opacity:0;transform:translateY(4px)}
[data-s="run"] .rtp-run{opacity:1;transform:none}
[data-s="done"] .rtp-res{opacity:1;transform:none}
[data-s="wait"] .rtp-detail::before{content:"";grid-area:1/1;align-self:center;width:60%;height:5px;border-radius:3px;background:rgba(239,236,230,.07)}
.rtp-column .rtp-stage{width:22%}
.rtp-route .rtp-stage:last-child .rtp-detail{left:auto;right:0;justify-items:end;text-align:right}
.rtp-column .rtp-detail{left:calc(100% + 18px);top:50%;width:200%;transform:translateY(-50%)}
.rtp-foot{display:flex;align-items:center;gap:12px;margin-top:22px;font-size:10px;letter-spacing:.06em}
.rtp-route .rtp-foot{margin-top:38px}
.rtp-bar{flex:1;display:flex;gap:4px}
.rtp-bar i{flex:1;height:4px;border-radius:2px;background:rgba(239,236,230,.1);overflow:hidden;position:relative}
.rtp-bar i::after{content:"";position:absolute;inset:0;background:var(--rtp-a);transform-origin:left;transform:scaleX(0)}
.rtp-bar i[data-s="run"]::after{transform:scaleX(1);transition:transform var(--rtp-sd) linear}
.rtp-bar i[data-s="done"]::after{transform:scaleX(1)}
.rtp-foot b{font-weight:500;font-variant-numeric:tabular-nums;width:4ch;text-align:right}
.rtp-again{height:24px;padding:0 10px;border-radius:99px;box-shadow:inset 0 0 0 1px var(--rtp-line);color:var(--rtp-mut);transition:color .2s,box-shadow .2s}
.rtp-again:hover{color:var(--rtp-ink);box-shadow:inset 0 0 0 1px var(--rtp-ink)}
@keyframes rtp-spin{to{transform:rotate(360deg)}}
@keyframes rtp-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.rtp-root *,.rtp-root *::before,.rtp-root *::after{animation:none!important;transition:none!important}}
`;
