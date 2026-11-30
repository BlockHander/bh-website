"use client";
// Construct Design · paper-loader. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=paper-loader

/**
 * PAPER LOADER
 *
 * Four flat tiles shuffled like a deck: the top one lifts, flips off to one
 * side (the next one to the other), turns into a different shape mid-air
 * (circle, rounded square, triangle, arch) and tucks itself under the pile
 * while the rest step up one place. Every tile runs the same loop, a quarter
 * of a turn apart, so it never repeats awkwardly.
 *
 * Press and hold it to riffle the deck fast: each tile that flies off gives
 * a tiny paper flick.
 *
 * One file, React only, the loop is pure CSS. Paste it anywhere in a React
 * 18+ project.
 *
 *   <PaperLoader caption="Preparing your workspace…" />
 *
 * Props
 *   speed     how fast it shuffles, 1 = one tile every 0.7s       1
 *   caption   the line under it; "" hides it                      "Preparing your workspace…"
 *   colours   the four tiles, top to bottom                        ink, blue, grey, white
 *   size      the width of one tile, in px                         80
 *   sound     a soft flick per tile while you hold it              true
 *
 * Accessibility: role="status", so screen readers hear the caption (or
 * "Loading") once. Holding it is a pointer nicety only. Reduced motion: the
 * pile sits still and the caption gently pulses.
 */

import { useCallback, useEffect, useRef, type CSSProperties } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number;
  to?: number;
  d?: number;
  g?: number;
  type?: OscillatorType;
  noise?: boolean;
  at?: number;
};
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

type Props = {
  speed?: number;
  caption?: string;
  colours?: [string, string, string, string];
  size?: number;
  sound?: boolean;
};

/* Clean outlines, sampled the same way: the distance from the centre to the
   edge at 48 evenly spaced angles. Because every shape has the same points at
   the same angles, clip-path morphs between them without twisting. */
const N = 48;
function outline(radius: (a: number) => number, cy = 0.5) {
  const pts: string[] = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2 - Math.PI / 2;
    const r = radius(a);
    pts.push(`${(50 + Math.cos(a) * r * 100).toFixed(2)}% ${((cy + Math.sin(a) * r) * 100).toFixed(2)}%`);
  }
  return `polygon(${pts.join(", ")})`;
}
// distance to the edge of a convex polygon (given as unit normals + offsets)
const poly = (sides: [number, number, number][]) => (a: number) => {
  const dx = Math.cos(a), dy = Math.sin(a);
  let best = Infinity;
  for (const [nx, ny, d] of sides) {
    const k = nx * dx + ny * dy;
    if (k > 1e-6) best = Math.min(best, d / k);
  }
  return best;
};
// a rounded square: superellipse, so the corners are soft like a squircle
const squircle = (a: number) => {
  const c = Math.abs(Math.cos(a)), s = Math.abs(Math.sin(a)), n = 5;
  return 0.47 / Math.pow(Math.pow(c, n) + Math.pow(s, n), 1 / n);
};
const tri = poly([
  [0, 1, 0.36],
  [0.866, -0.5, 0.36],
  [-0.866, -0.5, 0.36],
]);
const arch = (a: number) => {
  const dy = Math.sin(a);
  if (dy > 0) return Math.min(0.42 / dy, 0.46 / Math.max(Math.abs(Math.cos(a)), 1e-6)); // flat bottom, straight sides
  const dx = Math.cos(a);
  // straight sides up to the centre line, then a half circle
  return Math.min(0.46, 0.46 / Math.max(Math.abs(dx), 1e-6));
};
const SHAPES = [
  outline(() => 0.47),
  outline(squircle),
  outline(tri, 0.56),
  outline(arch, 0.52),
];

const DEFAULT_COLOURS: [string, string, string, string] = ["#17181a", "#2f6bff", "#c9c9c6", "#ffffff"];

export default function PaperLoader({
  speed = 1,
  caption = "Preparing your workspace…",
  colours = DEFAULT_COLOURS,
  size = 80,
  sound = true,
}: Props) {
  const s = Math.min(3, Math.max(0.25, speed || 1));
  const dur = Math.round(2800 / s);
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const blip = useBlip(sound);

  // Hold to riffle: speed up every CSS animation inside, flick once per tile.
  const riffle = (on: boolean) => {
    const el = stage.current;
    if (!el) return;
    window.clearInterval(timer.current);
    el.dataset.fast = on ? "true" : "false";
    for (const an of el.getAnimations({ subtree: true })) an.updatePlaybackRate(on ? 3 : 1);
    if (!on) return;
    const flick = () => blip({ f: 2600 + Math.random() * 900, noise: true, d: 0.03, g: 0.035 });
    flick();
    timer.current = window.setInterval(flick, dur / 4 / 3);
  };
  useEffect(() => () => window.clearInterval(timer.current), []);

  return (
    <>
      <style>{css}</style>
      <div
        className="ppl"
        role="status"
        aria-label={caption || "Loading"}
        style={{ "--dur": `${dur}ms`, "--size": `${size}px` } as CSSProperties}
      >
        <div
          ref={stage}
          className="ppl-stage"
          aria-hidden
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            riffle(true);
          }}
          onPointerUp={() => riffle(false)}
          onPointerCancel={() => riffle(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <span className="ppl-floor" />
          {colours.map((c, i) => (
            <span
              key={i}
              className="ppl-piece"
              style={
                {
                  "--c": c,
                  "--a": SHAPES[i],
                  "--b": SHAPES[(i + 2) % 4],
                  // alternate sides, like shuffling from one hand and then the other
                  "--dir": i % 2 ? -1 : 1,
                  "--turn": i % 2 ? "-360deg" : "360deg",
                  // a quarter of the loop apart: tile 0 starts on top of the pile
                  animationDelay: `${(-dur * i) / 4}ms`,
                } as CSSProperties
              }
            >
              <span className="ppl-cut" style={{ animationDelay: `${(-dur * i) / 4}ms` }} />
            </span>
          ))}
        </div>
        {caption ? (
          <p className="ppl-caption" aria-hidden>
            <span className="ppl-dot" />
            {caption}
          </p>
        ) : null}
      </div>
    </>
  );
}

/* One loop, four beats (25% each). A tile spends one beat flying from the
   top of the pile to the bottom, then three beats stepping back up.
   Pile places, top to bottom:
     4: translate(-3px, -18px) rotate(-6deg)
     3: translate(7px, -6px)   rotate(5deg)
     2: translate(-7px, 5px)   rotate(-3deg)
     1: translate(4px, 16px)   rotate(7deg)
   The angle keeps counting (a full turn over the flight, --turn) so the
   loop closes; every other tile flies left instead of right (--dir). */
const css = `
.ppl {
  display: grid;
  justify-items: center;
  gap: 18px;
  font-family: inherit;
  color: #17181a;
}
.ppl-stage {
  position: relative;
  width: calc(var(--size) * 2.6);
  height: calc(var(--size) * 2);
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.ppl-stage[data-fast="true"] { cursor: grabbing; }
.ppl-floor {
  position: absolute;
  left: 50%;
  bottom: calc(var(--size) * 0.16);
  width: calc(var(--size) * 1.1);
  height: calc(var(--size) * 0.14);
  margin-left: calc(var(--size) * -0.55);
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(0, 0, 0, .12), rgba(0, 0, 0, 0));
  animation: ppl-floor calc(var(--dur) / 4) ease-in-out infinite;
}
@keyframes ppl-floor { 0%, 100% { transform: scaleX(1); } 40% { transform: scaleX(.86); opacity: .75; } }

.ppl-piece {
  position: absolute;
  left: 50%;
  top: 50%;
  width: var(--size);
  height: var(--size);
  margin: calc(var(--size) / -2) 0 0 calc(var(--size) / -2);
  /* the shadow follows the shape, because it is taken after the clip */
  filter:
    drop-shadow(0 0 .5px rgba(0, 0, 0, .22))
    drop-shadow(0 4px 6px rgba(0, 0, 0, .08));
  animation: ppl-move var(--dur) linear infinite both;
  will-change: transform;
}
.ppl-cut {
  position: absolute;
  inset: 0;
  /* a flat tile with the faintest top light */
  background: linear-gradient(170deg, color-mix(in srgb, var(--c) 92%, #fff) 0%, var(--c) 55%);
  clip-path: var(--a);
  animation: ppl-cut var(--dur) linear infinite both;
}

@keyframes ppl-move {
  0% { transform: translate(-3px, -18px) rotate(-6deg); z-index: 4; animation-timing-function: cubic-bezier(.4, 0, .6, 1); }
  3% { transform: translate(calc(var(--dir) * -5px - 2px), -28px) rotate(calc(var(--dir) * -5deg - 6deg)) scale(1.05); z-index: 4; animation-timing-function: cubic-bezier(.3, 0, .4, 1); }
  11% { transform: translate(calc(var(--dir) * var(--size) * .95), calc(var(--size) * -.6)) rotate(calc(var(--dir) * 95deg)) scale(.96, .45); z-index: 4; animation-timing-function: cubic-bezier(.3, 0, .6, 1); }
  14% { transform: translate(calc(var(--dir) * var(--size) * 1.06), calc(var(--size) * -.08)) rotate(calc(var(--dir) * 170deg)) scale(.94, 1); z-index: 4; }
  14.5% { z-index: 0; }
  18% { transform: translate(calc(var(--dir) * var(--size) * .8), calc(var(--size) * .4)) rotate(calc(var(--dir) * 250deg)) scale(.96, .5); z-index: 0; animation-timing-function: cubic-bezier(.2, .7, .3, 1); }
  25% { transform: translate(4px, 16px) rotate(calc(var(--turn) + 7deg)); z-index: 1; }

  35% { transform: translate(4px, 16px) rotate(calc(var(--turn) + 7deg)); z-index: 1; animation-timing-function: cubic-bezier(.3, 1.45, .5, 1); }
  45% { transform: translate(-7px, 5px) rotate(calc(var(--turn) - 3deg)); z-index: 2; }

  60% { transform: translate(-7px, 5px) rotate(calc(var(--turn) - 3deg)); z-index: 2; animation-timing-function: cubic-bezier(.3, 1.45, .5, 1); }
  70% { transform: translate(7px, -6px) rotate(calc(var(--turn) + 5deg)); z-index: 3; }

  85% { transform: translate(7px, -6px) rotate(calc(var(--turn) + 5deg)); z-index: 3; animation-timing-function: cubic-bezier(.3, 1.45, .5, 1); }
  95% { transform: translate(-3px, -18px) rotate(calc(var(--turn) - 6deg)); z-index: 4; }
  100% { transform: translate(-3px, -18px) rotate(calc(var(--turn) - 6deg)); z-index: 4; }
}

/* mid-air it turns into another shape and dims as it shows its back */
@keyframes ppl-cut {
  0%, 3% { clip-path: var(--a); filter: brightness(1); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  12% { clip-path: var(--b); filter: brightness(.86); animation-timing-function: cubic-bezier(.5, 0, .5, 1); }
  15% { filter: brightness(1); }
  19% { filter: brightness(.9); }
  24% { clip-path: var(--a); }
  25%, 100% { clip-path: var(--a); filter: brightness(1); }
}

.ppl-caption {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.005em;
  color: #737270;
  white-space: nowrap;
}
.ppl-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  animation: ppl-pulse 1.4s ease-in-out infinite;
}
@keyframes ppl-pulse { 50% { opacity: .25; transform: scale(.7); } }

@media (prefers-reduced-motion: reduce) {
  .ppl-piece, .ppl-cut, .ppl-floor, .ppl-dot { animation: none; }
  .ppl-piece:nth-child(2) { transform: translate(-3px, -18px) rotate(-6deg); z-index: 4; }
  .ppl-piece:nth-child(3) { transform: translate(4px, 16px) rotate(7deg); z-index: 1; }
  .ppl-piece:nth-child(4) { transform: translate(-7px, 5px) rotate(-3deg); z-index: 2; }
  .ppl-piece:nth-child(5) { transform: translate(7px, -6px) rotate(5deg); z-index: 3; }
  .ppl-caption { animation: ppl-breathe 2.4s ease-in-out infinite; }
  @keyframes ppl-breathe { 50% { opacity: .45; } }
}
`;
