"use client";
// Construct Design · punch-grill. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=punch-grill

/**
 * PUNCH GRILL
 *
 * The speaker of a moulded device, by itself: a thick plastic plate with rows
 * of punched holes. A sound is always moving through it: a wave crosses from
 * the left, the holes it reaches open wider and darker, and at its crest
 * light comes through them. Bring the pointer over it and the holes under it
 * glow while rings run out from where it has been. Click and a burst leaves
 * that spot, the plate dips, and you hear a soft thump. Left alone, a ring
 * starts somewhere new every couple of seconds. The plate leans toward the
 * pointer and its light and shadow move with it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PunchGrill />
 *   <PunchGrill tone="#1f4fff" rows={8} onBurst={() => play()} />
 *   <PunchGrill level={micLevel} autoplay={false} />
 *
 * Props
 *   tone      the colour of the plate                              "#ee2b1c"
 *   rows      rows of holes (6 to 14)                              10
 *   cols      holes in a row                                       22
 *   level     0 to 1, your own sound level: how strong the wave is;
 *             leave it out and it keeps its own steady level
 *   sound     a soft thump on a burst                              true
 *   autoplay  rings start by themselves while nobody is on it      true
 *   onBurst   called when a person clicks or presses it
 *
 * Keyboard: Tab to the plate, Enter or Space sends a burst from the middle.
 * Reduced motion: the wave stands still; the holes under the pointer still
 * glow and a burst lights the plate for a moment. It pauses off screen.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, type CSSProperties } from "react";

type Props = {
  tone?: string;
  rows?: number;
  cols?: number;
  level?: number;
  sound?: boolean;
  autoplay?: boolean;
  onBurst?: () => void;
};

const PITCH = 12.5; // px between holes
const HOLE = 3.3; // a hole's radius at rest
const EDGE = 30; // from the plate's edge to the first hole's cell
/* where the rings start when it plays by itself, as fractions of the grid (fixed, so every load is the same) */
/* light through a hole, from a hot red glimmer to warm white (16 steps, made once) */
const HOT = Array.from({ length: 16 }, (_, i) => `rgb(255,${Math.round(118 + (128 * i) / 15)},${Math.round(84 + (152 * i) / 15)})`);
const SPOTS: [number, number][] = [[0.22, 0.3], [0.78, 0.64], [0.5, 0.2], [0.3, 0.8], [0.86, 0.26], [0.6, 0.72]];

/* A soft thump, made in the browser. Silent when `sound` is false, when the
   page sets <html data-cd-mute="1">, and until the visitor has touched the
   page. To make the block silent for good, delete this hook and its call. */
function useThump(on: boolean) {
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
      amp.gain.exponentialRampToValueAtTime(0.055, t + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      amp.connect(a.destination);
      const o = a.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(190, t);
      o.frequency.exponentialRampToValueAtTime(70, t + 0.06);
      o.connect(amp);
      o.start(t);
      o.stop(t + 0.07);
    } catch {
      /* sound is a nicety; never let it break the block */
    }
  }, [on]);
}

type Ring = { x: number; y: number; at: number; amp: number; speed: number };

export default function PunchGrill({ tone = "#ee2b1c", rows = 10, cols = 22, level, sound = true, autoplay = true, onBurst }: Props) {
  const R = Math.max(4, Math.min(16, Math.round(rows)));
  const C = Math.max(8, Math.min(30, Math.round(cols)));
  const W = Math.round((C * PITCH + EDGE * 2) * 10) / 10;
  const H = Math.round((R * PITCH + EDGE * 2) * 10) / 10;

  const root = useRef<HTMLButtonElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const rings = useRef<Ring[]>([]);
  const kick = useRef<(() => void) | null>(null);
  const levelRef = useRef<number | undefined>(level);
  levelRef.current = level;
  const thump = useThump(sound);

  /* a burst from a point of the grid (in holes); the plate dips for a moment */
  const burst = useCallback(
    (x: number, y: number, byHand: boolean) => {
      rings.current.push({ x, y, at: performance.now(), amp: byHand ? 1.5 : 0.95, speed: byHand ? 19 : 12 });
      if (rings.current.length > 14) rings.current.shift();
      if (byHand) {
        thump();
        onBurst?.();
        const el = root.current;
        if (el) {
          el.dataset.dip = "true";
          window.setTimeout(() => {
            if (root.current) root.current.dataset.dip = "false";
          }, 130);
        }
      }
      kick.current?.();
    },
    [onBurst, thump],
  );

  useEffect(() => {
    const el = root.current;
    const c = cv.current;
    if (!el || !c) return;
    const g = c.getContext("2d");
    if (!g) return;
    const S = 2; // buffer pixels per CSS pixel
    c.width = Math.round(C * PITCH * S);
    c.height = Math.round(R * PITCH * S);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let seen = false;
    let last = 0;
    let tx = 0, ty = 0, gx = 0, gy = 0;
    let px = -99, py = -99; // the pointer, in holes
    let over = false;
    let lastTrail = 0;
    let lastTouch = -1e9;
    let nextAuto = 900;
    let spot = 0;
    let flash = 0;

    const draw = (t: number, now: number) => {
      const gain = levelRef.current === undefined ? 1 : 0.25 + Math.max(0, Math.min(1, levelRef.current)) * 1.1;
      g.clearRect(0, 0, c.width, c.height);
      const live = rings.current.filter((r) => now - r.at < 1900);
      rings.current = live;
      for (let col = 0; col < C; col++) {
        for (let row = 0; row < R; row++) {
          // the travelling wave: a front that bends a little as it crosses
          const front = Math.sin(col * 0.34 + Math.sin(row * 0.5 + t * 0.7) * 1.1 - t * 2.5);
          let d = Math.pow(Math.max(0, front), 1.7) * 0.76 * gain;
          for (const r of live) {
            const age = (now - r.at) / 1000;
            const dist = Math.hypot(col - r.x, row - r.y);
            d += r.amp * Math.exp(-Math.pow(dist - age * r.speed, 2) / 3.2) * Math.max(0, 1 - age / 1.9);
          }
          if (over) d += 0.95 * Math.exp(-((col - px) * (col - px) + (row - py) * (row - py)) / 5.5);
          d = Math.min(1.25, d + flash);
          const x = (col + 0.5) * PITCH * S;
          const y = (row + 0.5) * PITCH * S;
          const open = Math.min(1, d);
          const rad = HOLE * (1 + 0.38 * open) * S;
          // the hole: wider and darker as the wave reaches it, a thin lit lip on its lower edge
          g.globalAlpha = 1;
          g.fillStyle = `rgba(48,0,0,${(0.44 + 0.3 * open).toFixed(3)})`;
          g.beginPath();
          g.arc(x, y, rad, 0, 6.2832);
          g.fill();
          g.strokeStyle = "rgba(255,255,255,.22)";
          g.lineWidth = 0.8 * S;
          g.beginPath();
          g.arc(x, y - 0.3 * S, rad + 0.15 * S, 0.5, 2.64);
          g.stroke();
          // past halfway, light comes through, and spills a little around it
          const glow = Math.min(1, Math.max(0, (d - 0.5) / 0.45));
          if (glow > 0.01) {
            g.fillStyle = HOT[Math.round(glow * 15)];
            g.globalAlpha = glow * 0.24;
            g.beginPath();
            g.arc(x, y, rad * 1.75, 0, 6.2832);
            g.fill();
            g.globalAlpha = Math.min(1, glow * 1.6);
            g.beginPath();
            g.arc(x, y, rad, 0, 6.2832);
            g.fill();
          }
        }
      }
      g.globalAlpha = 1;
    };

    const frame = (ms: number) => {
      raf = requestAnimationFrame(frame);
      if (ms - last < 15) return;
      last = ms;
      const now = performance.now();
      const t = ms / 1000;
      if (!over) {
        gx = 0.4 * Math.sin(t * 0.5);
        gy = 0.3 * Math.sin(t * 0.36 + 1.2);
      }
      tx += (gx - tx) * 0.08;
      ty += (gy - ty) * 0.08;
      el.style.setProperty("--pgr-tx", tx.toFixed(3));
      el.style.setProperty("--pgr-ty", ty.toFixed(3));
      // by itself: a ring from the next fixed spot, unless a person was just here
      if (autoplay && now - lastTouch > 2600 && ms > nextAuto) {
        nextAuto = ms + 2100;
        const [fx, fy] = SPOTS[spot++ % SPOTS.length];
        rings.current.push({ x: fx * (C - 1), y: fy * (R - 1), at: now, amp: 0.95, speed: 12 });
      }
      draw(t, now);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (!still && seen) raf = requestAnimationFrame(frame);
    };
    const hole = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * C - 0.5, ((e.clientY - r.top) / r.height) * R - 0.5] as const;
    };
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect();
      [px, py] = hole(e);
      over = true;
      lastTouch = performance.now();
      gx = Math.max(-1, Math.min(1, (e.clientX - (b.left + b.width / 2)) / b.width));
      gy = Math.max(-1, Math.min(1, (e.clientY - (b.top + b.height / 2)) / b.height));
      const now = performance.now();
      if (now - lastTrail > 150) {
        lastTrail = now;
        rings.current.push({ x: px, y: py, at: now, amp: 0.5, speed: 10 });
      }
      if (still) draw(0.9, now);
    };
    const leave = () => {
      over = false;
      if (still) draw(0.9, performance.now());
    };
    // under reduced motion a burst is one lit frame, then the still plate again
    kick.current = still
      ? () => {
          flash = 0.7;
          draw(0.9, performance.now());
          window.setTimeout(() => {
            flash = 0;
            rings.current = [];
            draw(0.9, performance.now());
          }, 260);
        }
      : () => {
          lastTouch = performance.now();
        };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      start();
    }, { threshold: 0.05 });
    io.observe(el);
    draw(0.9, performance.now());
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      kick.current = null;
    };
  }, [C, R, autoplay]);

  return (
    <div className="pgr-root" style={{ "--pgr-tone": tone, width: W, height: H } as CSSProperties}>
      <style>{css}</style>
      <button
        ref={root}
        type="button"
        className="pgr-plate"
        data-dip="false"
        aria-label="Speaker grill. Press for a burst of sound through the holes."
        onPointerDown={(e) => {
          const c = cv.current;
          if (!c || e.button !== 0) return;
          const r = c.getBoundingClientRect();
          burst(((e.clientX - r.left) / r.width) * C - 0.5, ((e.clientY - r.top) / r.height) * R - 0.5, true);
        }}
        onKeyDown={(e) => {
          if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
            e.preventDefault();
            burst((C - 1) / 2, (R - 1) / 2, true);
          }
        }}
      >
        <span className="pgr-cast" aria-hidden />
        <span className="pgr-tilt" aria-hidden>
          <span className="pgr-body" />
          <canvas ref={cv} className="pgr-holes" />
        </span>
      </button>
    </div>
  );
}

const css = `
.pgr-root { --pgr-tone: #ee2b1c; position: relative; flex: none; }
.pgr-plate {
  position: absolute; inset: 0; display: block; width: 100%; height: 100%; padding: 0; border: 0; background: none; font: inherit; color: inherit;
  cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent; outline: none;
}
/* its shadow on the table slides away from the lean */
.pgr-cast {
  position: absolute; left: 6%; right: 2%; top: 14%; bottom: -8%; border-radius: 30%;
  background: rgba(86,32,16,.4); filter: blur(22px);
  transform: translate(calc(var(--pgr-tx, 0) * -12px + 8px), calc(var(--pgr-ty, 0) * -8px + 16px));
}
/* the perspective is in the transform itself (no preserve-3d): the edges stay sharp while it leans */
.pgr-tilt {
  position: absolute; inset: 0; display: block;
  transform: perspective(1200px) rotateX(calc(var(--pgr-ty, 0) * -7deg)) rotateY(calc(var(--pgr-tx, 0) * 8deg));
  transition: scale .38s cubic-bezier(.3,1.6,.5,1);
}
.pgr-plate[data-dip="true"] .pgr-tilt { scale: .975; transition: scale .07s ease-out; }
/* the moulded plate: a lit top-left edge, a shaded bottom-right one, and a side wall that shows as it leans */
.pgr-body {
  position: absolute; inset: 0; display: block; border-radius: 38px; background: var(--pgr-tone);
  --pgr-wall: color-mix(in srgb, var(--pgr-tone) 66%, #2a0500);
  box-shadow:
    inset 0 2px 1.5px rgba(255,255,255,.38),
    inset 2px 0 2px rgba(255,255,255,.16),
    inset 0 -4px 3px rgba(60,0,0,.26),
    inset -3px 0 3px rgba(60,0,0,.14),
    calc(var(--pgr-tx, 0) * -2px) calc(2.5px + var(--pgr-ty, 0) * 1px) 0 var(--pgr-wall),
    calc(var(--pgr-tx, 0) * -4px) calc(5px + var(--pgr-ty, 0) * 2px) 0 var(--pgr-wall),
    calc(var(--pgr-tx, 0) * -6px) calc(7.5px + var(--pgr-ty, 0) * 3px) 0 var(--pgr-wall),
    0 18px 22px -10px rgba(86,32,16,.34);
}
.pgr-body::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background:
    radial-gradient(70% 60% at calc(16% - var(--pgr-tx, 0) * 26%) calc(2% - var(--pgr-ty, 0) * 16%), rgba(255,255,255,.26), rgba(255,255,255,0) 70%),
    linear-gradient(158deg, rgba(255,255,255,.07), rgba(255,255,255,0) 40%, rgba(60,0,0,.17));
}
.pgr-holes { position: absolute; left: 30px; top: 30px; width: calc(100% - 60px); height: calc(100% - 60px); display: block; }
.pgr-plate:focus-visible .pgr-body { outline: 2px solid var(--pgr-tone); outline-offset: 5px; }
@media (prefers-reduced-motion: reduce) {
  .pgr-tilt { transform: none; transition: none; }
  .pgr-cast { transform: translate(8px, 16px); }
}
`;
