"use client";
// Construct Design · ride-ring. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ride-ring

/**
 * RIDE RING
 *
 * A ring gauge you set by dragging it. A thick arc runs from seven o'clock
 * round to five; a white bead is its head, and three small discs with icons
 * ride just behind the head, each a fixed step after the last, like a train.
 * A pale stub before the start is where they wait in line when the arc is short. The figure in the
 * middle follows the arc. Left alone it tries a few values by itself.
 *
 *   <RideRing />
 *   <RideRing value={40} label="of budget used" accent="#3d7bff" onChange={setShare} />
 *
 * Props
 *   value     where it starts, 5 to 95                           62
 *   label     the line under the figure                          "kept stable"
 *   accent    the arc                                            "#ff7a1a"
 *   size      the ring's side in px                              236
 *   autoplay  it moves by itself until someone takes it          true
 *   sound     a tiny tick for each step by hand                  true
 *   onChange  called with the value while it is set by hand
 *
 * Keyboard: it is a slider. Arrows move it by 1 (Shift: 10), Home and End jump.
 * Touch: drag anywhere on the ring.
 * Reduced motion: no self-play; dragging and keys still work.
 * The tick is silent before a first gesture and under html[data-cd-mute="1"].
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type Props = { value?: number; label?: string; accent?: string; size?: number; autoplay?: boolean; sound?: boolean; onChange?: (value: number) => void };

const START = (-140 * Math.PI) / 180, SWEEP = 280 / 360, R = 38, CIRC = 2 * Math.PI * R;
const RIDERS = [
  "M8 2.6 12.6 4.4v3.3c0 2.8-1.9 4.9-4.6 5.7-2.7-.8-4.6-2.9-4.6-5.7V4.4z",
  "M8 3a5 5 0 1 0 0 10A5 5 0 0 0 8 3zm0 2.4V8l1.8 1.2",
  "M3.4 9.6c0-3.6 2.6-6 8.8-6.2.2 5.6-2 8.8-5.6 8.8-1.9 0-3.2-1.1-3.2-2.6zM3 13c1.4-2.6 3.4-4.4 6-5.6",
];
const r2 = (n: number) => Math.round(n * 100) / 100;
const at = (ang: number): [number, number] => [50 + Math.sin(ang) * R, 50 - Math.cos(ang) * R];

export default function RideRing({ value = 62, label = "kept stable", accent = "#ff7a1a", size = 236, autoplay = true, sound = true, onChange }: Props) {
  const [val, setVal] = useState(Math.max(5, Math.min(95, value)));
  const live = useRef({ held: 0, val, drag: false, i: 0, sound, autoplay });
  live.current.val = val; live.current.sound = sound; live.current.autoplay = autoplay;
  const svg = useRef<SVGSVGElement>(null);
  const audio = useRef<AudioContext | null>(null);

  // a new value from outside is taken at once, and holds the self-play for a moment (not on the first mount)
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    setVal(Math.max(5, Math.min(95, value))); live.current.held = performance.now() + 4000;
  }, [value]);

  useEffect(() => {
    const el = svg.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const goals = [62, 44, 71, 55];
    let raf = 0, goal = live.current.val, last = 0, wait = 1.1, seen = true;
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016); last = now;
      if (live.current.autoplay && performance.now() > live.current.held && !live.current.drag) {
        wait -= dt;
        if (wait <= 0) { live.current.i = (live.current.i + 1) % goals.length; goal = goals[live.current.i]; wait = 2.3; }
        const v = live.current.val + (goal - live.current.val) * (1 - Math.exp(-dt / 0.28));
        if (Math.abs(v - live.current.val) > 0.02) { live.current.val = v; setVal(v); }
      } else { goal = live.current.val; wait = 1.2; }
      if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    kick();
    return () => { cancelAnimationFrame(raf); io.disconnect(); document.removeEventListener("visibilitychange", kick); };
  }, []);

  const tick = (hz: number) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
    if (nav.userActivation && !nav.userActivation.hasBeenActive) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current || (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.7, t + 0.03);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.04);
    } catch { /* no sound is fine */ }
  };
  const set = (v: number) => {
    const n = Math.max(5, Math.min(95, Math.round(v)));
    live.current.held = performance.now() + 6000;
    if (n === Math.round(live.current.val)) return;
    tick(900 + n * 9);
    live.current.val = n; setVal(n); onChange?.(n);
  };
  const fromPointer = (e: PointerEvent<SVGSVGElement>) => {
    const b = svg.current?.getBoundingClientRect();
    if (!b) return;
    const a = Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2)));
    let f = (a - START) / (Math.PI * 2);
    f = ((f % 1) + 1) % 1;
    // the gap at the foot belongs to whichever end is nearer
    set(f > SWEEP ? (f - SWEEP < (1 - SWEEP) / 2 ? 95 : 5) : (f / SWEEP) * 100);
  };
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === "Home") { e.preventDefault(); set(5); return; }
    if (e.key === "End") { e.preventDefault(); set(95); return; }
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    set(Math.round(val) + d * (e.shiftKey ? 10 : 1));
  };

  const f = (val / 100) * SWEEP, head = START + f * Math.PI * 2;
  const [hx, hy] = at(head);
  const turn = r2((START * 180) / Math.PI - 90);
  return (
    <svg
      ref={svg}
      viewBox="0 0 100 100"
      className="rrg-root"
      width={size}
      height={size}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={5}
      aria-valuemax={95}
      aria-valuenow={Math.round(val)}
      aria-valuetext={`${Math.round(val)} percent ${label}`}
      style={{ "--rrg-a": accent } as CSSProperties}
      onKeyDown={onKey}
      onPointerDown={(e) => { live.current.drag = true; e.currentTarget.setPointerCapture(e.pointerId); fromPointer(e); }}
      onPointerMove={(e) => { if (live.current.drag) fromPointer(e); }}
      onPointerUp={() => { live.current.drag = false; }}
      onPointerCancel={() => { live.current.drag = false; }}
    >
      <style>{css}</style>
      <circle cx="50" cy="50" r={R} fill="none" className="rrg-pale" strokeWidth="9.6" strokeLinecap="round" strokeDasharray={`${r2(CIRC * 0.13)} ${r2(CIRC)}`} transform={`rotate(${r2(turn - 0.16 * 360)} 50 50)`} />
      <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="9.6" strokeLinecap="round" strokeDasharray={`${r2(CIRC * SWEEP)} ${r2(CIRC)}`} transform={`rotate(${turn} 50 50)`} />
      <circle cx="50" cy="50" r={R} fill="none" className="rrg-arc" strokeWidth="9.6" strokeLinecap="round" strokeDasharray={`${r2(CIRC * f)} ${r2(CIRC)}`} transform={`rotate(${turn} 50 50)`} />
      {RIDERS.map((d, i) => {
        // each a fixed step behind the bead; when the arc is short they wait in line on the pale stub, never on top of each other
        const [x, y] = at(head - (0.27 + i * 0.235));
        return (
          <g key={i} transform={`translate(${r2(x)} ${r2(y)})`}>
            <circle r="4.1" className={`rrg-d${i}`} />
            <path d={d} transform="translate(-3.2 -3.2) scale(.4)" fill="none" stroke={i === 1 ? "#fff" : "#1a1a1a"} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      <circle cx={r2(hx)} cy={r2(hy)} r="5.6" fill="#fff" />
      <circle cx={r2(hx)} cy={r2(hy)} r="2" className="rrg-dot" />
      <text x="50" y="50" textAnchor="middle" className="rrg-val">{Math.round(val)}%</text>
      <text x="50" y="58.5" textAnchor="middle" className="rrg-lab">{label}</text>
    </svg>
  );
}

const css = `
.rrg-root{box-sizing:border-box;display:block;max-width:none;flex:none;margin:0;cursor:grab;touch-action:none;border-radius:50%;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;color:#fff}
.rrg-root:active{cursor:grabbing}
.rrg-root:focus:not(:focus-visible){outline:none}
.rrg-root:focus-visible{outline:2px solid #fff;outline-offset:4px}
.rrg-arc{stroke:var(--rrg-a)}
.rrg-pale{stroke:color-mix(in srgb,var(--rrg-a) 32%,#fff)}
.rrg-dot{fill:var(--rrg-a)}
.rrg-d0{fill:#fff}
.rrg-d1{fill:color-mix(in srgb,var(--rrg-a) 52%,#000)}
.rrg-d2{fill:color-mix(in srgb,var(--rrg-a) 45%,#fff)}
.rrg-val{font-family:inherit;font-weight:400;font-size:13px;fill:currentColor;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.rrg-lab{font-family:inherit;font-weight:500;font-size:5.2px;fill:currentColor;opacity:.86}
`;
