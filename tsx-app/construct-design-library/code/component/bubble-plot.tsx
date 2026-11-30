"use client";
// Construct Design · bubble-plot. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=bubble-plot

/**
 * BUBBLE PLOT
 *
 * A scatter that is alive: soft blue bubbles of different sizes over a fine
 * crosshair, on a deep navy tile with a glow at its heart. Each bubble
 * breathes and wanders a little around its place. Bring the pointer in and
 * the bubbles near it are pushed apart; take it away and they swim back.
 * Press: they all scatter, then regroup. Left alone, something passes
 * through them every few seconds.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BubblePlot label="Movement" note="By the hour" left="Early" right="Late" />
 *   <BubblePlot points={[[60, 110, 6], [120, 130, 9]]} tone="#b6f24a" />
 *
 * Props
 *   label     the first line                                    "Movement"
 *   note      the second, dimmer line                           "By the hour"
 *   left      the word at the left end of the axis              "Early"
 *   right     the word at the right end                         "Late"
 *   points    the bubbles: [x, y, radius] on the 182×218 tile
 *             (keep them between y 60 and 176)                  thirteen of them
 *   tone      the bubbles' colour                               "#3fa8ff"
 *   reach     how far the pointer pushes, in px                 46
 *   size      1 is the tile as it sits in a phone (182×218)     1.3
 *   sound     a soft tap and a falling note on press            true
 *   autoplay  a pass through the bubbles while nobody is there  true
 *
 * Keyboard: Tab to the tile, Enter or Space scatters the bubbles. Reduced
 * motion: everything holds still in its place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Point = [number, number, number];
type Props = {
  label?: string;
  note?: string;
  left?: string;
  right?: string;
  points?: Point[];
  tone?: string;
  reach?: number;
  size?: number;
  sound?: boolean;
  autoplay?: boolean;
};

/* the bubbles' homes on the 182×218 tile (x, y, radius) */
const HOMES: Point[] = [
  [78, 104, 7.5],
  [96, 118, 9],
  [112, 100, 5],
  [70, 126, 4.5],
  [104, 138, 6.5],
  [124, 124, 4],
  [86, 146, 3.5],
  [58, 108, 3],
  [132, 144, 3],
  [118, 84, 3.5],
  [66, 150, 2.5],
  [140, 106, 2.5],
  [92, 86, 2.5],
];
const phaseOf = (i: number) => (i * 2.399) % 6.283; // every bubble on its own clock

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

export default function BubblePlot({
  label = "Movement",
  note = "By the hour",
  left = "Early",
  right = "Late",
  points = HOMES,
  tone = "#3fa8ff",
  reach = 46,
  size = 1.3,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const dots = useRef<(HTMLElement | null)[]>([]);
  // px/py: where the pointer is on the tile (null when away); ghost: when the pass that plays by itself began
  const sim = useRef<{ px: number | null; py: number; kick: number; ghost: number; touched: number; force: number }>({ px: null, py: 0, kick: 0, ghost: -1, touched: -1e9, force: 0 });
  const reachNow = useRef(reach);
  reachNow.current = reach;
  /* a new reach is shown at once: the pass goes through the bubbles now */
  const shownReach = useRef(reach);
  useEffect(() => {
    if (shownReach.current === reach) return;
    shownReach.current = reach;
    if (sim.current.px === null) sim.current.force = 1;
  }, [reach]);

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

  /* One loop, written straight to the DOM. Every bubble is on a spring to its
     home (which wanders a little); the pointer pushes, a press kicks. */
  useEffect(() => {
    const s = sim.current;
    const b = points.map(([x, y]) => ({ x, y, vx: 0, vy: 0 }));
    const place = (t: number) =>
      points.forEach(([, , r], i) => {
        const el = dots.current[i];
        if (el) el.style.transform = `translate3d(${(b[i].x - r).toFixed(2)}px, ${(b[i].y - r).toFixed(2)}px, 0) scale(${(1 + 0.14 * Math.sin(t * 1.3 + phaseOf(i))).toFixed(3)})`;
      });
    if (!live || calm) {
      place(0);
      return;
    }
    let raf = 0;
    let last = performance.now();
    let nextGhost = last + 1600;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      // the pass that plays by itself: a point crossing the cluster in an arc
      let px = s.px;
      let py = s.py;
      if (px === null && ((autoplay && now - s.touched > 6000) || s.force)) {
        if (s.force === 1) {
          s.ghost = now;
          s.force = 2;
        }
        if (s.ghost < 0 && now > nextGhost) s.ghost = now;
        if (s.ghost >= 0) {
          const k = (now - s.ghost) / 1700;
          if (k >= 1) {
            s.ghost = -1;
            s.force = 0;
            nextGhost = now + 3200;
          } else {
            px = 36 + k * 112;
            py = 150 - Math.sin(k * Math.PI) * 56;
          }
        }
      } else s.ghost = -1;
      const kick = s.kick;
      s.kick = 0;
      points.forEach(([hx, hy, r], i) => {
        const p = b[i];
        const ph = phaseOf(i);
        if (kick) {
          const a = Math.atan2(p.y - 122, p.x - 96) + Math.sin(ph * 7) * 0.5;
          p.vx += Math.cos(a) * (150 + 110 * Math.abs(Math.sin(ph * 3)));
          p.vy += Math.sin(a) * (150 + 110 * Math.abs(Math.cos(ph * 5)));
        }
        if (px !== null) {
          const dx = p.x - px;
          const dy = p.y - py;
          const d = Math.hypot(dx, dy) || 0.01;
          const push = Math.max(0, 1 - d / (reachNow.current + r));
          p.vx += (dx / d) * push * push * 2600 * dt;
          p.vy += (dy / d) * push * push * 2600 * dt;
        }
        const tx = hx + Math.sin(t * 0.7 + ph) * 4.5;
        const ty = hy + Math.cos(t * 0.55 + ph * 1.7) * 4.5;
        p.vx += ((tx - p.x) * 30 - p.vx * 4.6) * dt;
        p.vy += ((ty - p.y) * 30 - p.vy * 4.6) * dt;
        p.x = Math.max(8, Math.min(174, p.x + p.vx * dt));
        p.y = Math.max(52, Math.min(184, p.y + p.vy * dt));
      });
      place(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, points, autoplay]);

  const over = (e: RPointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const s = sim.current;
    s.px = ((e.clientX - r.left) / r.width) * 182;
    s.py = ((e.clientY - r.top) / r.height) * 218;
    s.touched = performance.now();
  };
  const away = () => {
    sim.current.px = null;
    sim.current.touched = performance.now();
  };
  const scatter = () => {
    sim.current.kick = 1;
    sim.current.touched = performance.now();
    blip([
      { f: 190, to: 130, d: 0.03, g: 0.05, type: "triangle" },
      { f: 880, to: 440, d: 0.06, g: 0.025, at: 0.03 },
    ]);
  };

  return (
    <div ref={root} className="bbp-root" data-live={live} style={{ "--bbp-k": size, "--bbp-dot": tone } as CSSProperties}>
      <style>{css}</style>
      <button
        type="button"
        className="bbp-tile"
        aria-label={`${label}, ${note}. ${points.length} points from ${left} to ${right}. Scatter them`}
        onClick={scatter}
        onPointerMove={over}
        onPointerDown={over}
        onPointerLeave={away}
        onPointerCancel={away}
        onPointerUp={(e) => e.pointerType !== "mouse" && away()}
      >
        <span className="bbp-in">
          <span className="bbp-bg" aria-hidden>
            <i />
            <i />
            <span className="bbp-grain" />
          </span>
          <span className="bbp-label">
            <b>{label}</b>
            <span>{note}</span>
          </span>
          <span className="bbp-cross" aria-hidden />
          <span className="bbp-plot" aria-hidden>
            {points.map(([x, y, r], i) => (
              <i
                key={i}
                ref={(el) => {
                  dots.current[i] = el;
                }}
                style={{ width: r * 2, height: r * 2, transform: `translate3d(${x - r}px, ${y - r}px, 0)`, opacity: r < 3 ? 0.55 : 1 }}
              />
            ))}
          </span>
          <span className="bbp-word bbp-ends" aria-hidden>
            <span>{left}</span>
            <span>{right}</span>
          </span>
        </span>
      </button>
    </div>
  );
}

const css = `
.bbp-root {
  --bbp-k: 1.3; --bbp-dot: #3fa8ff; --bbp-r: 22px;
  --bbp-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: calc(182px * var(--bbp-k)); height: calc(218px * var(--bbp-k)); font-family: inherit;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.bbp-root[data-live="false"] * { animation-play-state: paused !important; }
/* drawn at the size it has in a phone, then scaled as one piece */
.bbp-tile { position: absolute; left: 0; top: 0; display: block; width: 182px; height: 218px; margin: 0; padding: 0; border: 0; background: none; border-radius: var(--bbp-r);
  color: #fff; font: inherit; font-weight: 500; text-align: left; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  transform: scale(var(--bbp-k)); transform-origin: 0 0; }
.bbp-tile:focus-visible { outline: calc(2px / var(--bbp-k)) solid #fff; outline-offset: calc(3px / var(--bbp-k)); }
.bbp-in { position: absolute; inset: 0; display: block; border-radius: inherit; overflow: hidden; isolation: isolate; transition: scale 420ms var(--bbp-spring); }
.bbp-in::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.16); pointer-events: none; z-index: 3; }
.bbp-tile:active .bbp-in { scale: .955; transition-duration: 100ms; }

/* deep navy with a glow at its heart that swells and sinks */
.bbp-bg { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, #071226 0%, #030812 100%); }
.bbp-bg i { position: absolute; border-radius: 50%; will-change: transform; }
.bbp-bg i:nth-child(1) { left: -4px; top: 20px; width: 200px; height: 200px; background: radial-gradient(closest-side, rgba(28,96,214,.62) 0 18%, rgba(18,58,150,.36) 56%, transparent 100%); animation: bbp-beat 6s ease-in-out infinite alternate; }
.bbp-bg i:nth-child(2) { left: 70px; top: 120px; width: 170px; height: 150px; background: radial-gradient(closest-side, rgba(20,150,170,.3) 0 20%, transparent 100%); animation: bbp-drift 11s ease-in-out infinite alternate; }
@keyframes bbp-beat { from { transform: scale(.9); } to { transform: scale(1.14) translate3d(0, 4px, 0); } }
@keyframes bbp-drift { from { transform: translate3d(8px, -8px, 0) scale(1.08); } to { transform: translate3d(-12px, 12px, 0) scale(.94); } }
.bbp-grain { position: absolute; inset: 0; opacity: .34; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

.bbp-label { position: absolute; left: 13px; top: 12px; display: grid; font-size: 13.5px; line-height: 1.16; letter-spacing: -.008em; }
.bbp-label b { font-weight: 600; }
.bbp-label span { font-weight: 500; color: rgba(255,255,255,.56); }
.bbp-word { position: absolute; left: 13px; bottom: 12px; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.6); letter-spacing: -.003em; }
.bbp-ends { right: 13px; display: flex; justify-content: space-between; }

/* the crosshair: two hairlines, and a faint grid of dots that fades out from the middle */
.bbp-cross { position: absolute; left: 16px; right: 16px; top: 62px; bottom: 44px;
  background: linear-gradient(rgba(255,255,255,.2), rgba(255,255,255,.2)) 50% 50% / 100% 1px no-repeat, linear-gradient(rgba(255,255,255,.2), rgba(255,255,255,.2)) 50% 50% / 1px 100% no-repeat; }
.bbp-cross::before { content: ""; position: absolute; inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,.34) .8px, transparent 1.2px) 50% 50% / 15px 15px; -webkit-mask: radial-gradient(closest-side, #000 20%, transparent 100%); mask: radial-gradient(closest-side, #000 20%, transparent 100%); opacity: .5; }
/* a bubble is lit from the top left and glows a little */
.bbp-plot { position: absolute; inset: 0; }
.bbp-plot i { position: absolute; left: 0; top: 0; border-radius: 50%; background: radial-gradient(circle at 36% 30%, color-mix(in srgb, var(--bbp-dot) 45%, #fff) 0 12%, var(--bbp-dot) 55%, color-mix(in srgb, var(--bbp-dot) 76%, #001a70) 100%); box-shadow: 0 0 10px color-mix(in srgb, var(--bbp-dot) 50%, transparent); will-change: transform; }

@media (prefers-reduced-motion: reduce) {
  .bbp-bg i { animation: none !important; }
  .bbp-in { transition-duration: 1ms; }
}
`;
