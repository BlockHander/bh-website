"use client";
// Construct Design · dot-field. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-field

/**
 * DOT FIELD
 *
 * A night sunset, printed in dots: a big halftone sun with travel-poster
 * cuts sits on the horizon, its reflection streaks across the water below
 * and a few stars twinkle above. Bring the pointer in and the dots under it
 * swell and bulge outward, as if seen through a magnifying lens that follows
 * you; click (or tap) and a ring ripples out from that spot. When nothing
 * touches it, the water keeps moving and a lens of its own drifts across
 * the picture, dropping a ripple now and then; it gives way the moment you
 * arrive and comes back a couple of seconds after you leave.
 *
 * The picture is one function, scene(x, y, column, row) → 0…1 (how much of
 * the image that dot carries), read once per dot per frame: swap it for your
 * own (a logo, a word, a map) and the lens, ripples and sizing still work.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DotField tone="#f2f1ee" radius={96} />
 *
 * Props
 *   tone      the dot colour                             "#f2f1ee"
 *   radius    the lens radius, in px                      96
 *   ground    the panel colour behind the dots            "#0c0c0d"
 *   gap       the distance between dots, in px            12
 *   label     what a screen reader hears                  "A sunset over water, printed in dots…"
 *   sound     a soft water drop when a ripple is sent      true
 *   autoplay  the lens wanders on its own while idle       true
 *
 * Drawn on a canvas at the screen's pixel density. The animation runs only
 * while the panel is on screen and the tab is visible; a ResizeObserver keeps
 * it sharp at any size, and everything is cleaned up on unmount.
 *
 * Keyboard: Tab to it, move the lens with the arrow keys, Enter or Space
 * sends a ripple. Touch: drag sideways to move the lens, tap for a ripple.
 * Reduced motion: the water holds still and there are no ripples; the lens
 * still follows the pointer, without easing.
 */

import { useCallback, useEffect, useRef, type CSSProperties } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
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
  tone?: string;
  radius?: number;
  ground?: string;
  gap?: number;
  label?: string;
  sound?: boolean;
  autoplay?: boolean;
};

type Ripple = { x: number; y: number; t0: number };

export default function DotField({
  tone = "#f2f1ee",
  radius = 96,
  ground = "#0c0c0d",
  gap = 12,
  label = "A sunset over water, printed in dots. The dots swell under the pointer; arrow keys move the lens.",
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // Props read by the drawing loop without restarting it.
  const opts = useRef({ tone, radius, gap, autoplay });
  opts.current = { tone, radius, gap, autoplay };
  // Everything the loop needs, in one mutable bag.
  const st = useRef({
    px: 0, py: 0, // where the lens is drawn (eased)
    tx: 0, ty: 0, // where it is heading
    lens: 0, lensT: 0, // how present it is, 0..1
    ripples: [] as Ripple[],
    still: false,
    user: false, // someone is using it (pointer in, or keyboard focus)
    rest: 1.2, // seconds until the lens may wander on its own again
    ghost: false, // the lens is wandering on its own
    drop: 0, // the wave-clock time of the wandering lens's next ripple
    redraw: () => {},
    wake: () => {},
  });

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const s = st.current;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let clock = 0; // seconds of wave, only advances while running
    let visible = true;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.still = motion.matches;

    const draw = () => {
      const { tone, radius: R, gap } = opts.current;
      const sp = Math.max(8, gap);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = tone;
      const cols = Math.floor((w - sp) / sp) + 1;
      const rows = Math.floor((h - sp) / sp) + 1;
      const ox = (w - (cols - 1) * sp) / 2;
      const oy = (h - (rows - 1) * sp) / 2;
      const t = s.still ? 1.4 : clock;
      const lens = s.lens;
      const TAU = Math.PI * 2;
      const big = sp * 0.44; // the fullest dot just doesn't touch its neighbours

      // The scene: a sun sitting on the horizon, its reflection on the water.
      const horizon = oy + Math.round(((h * 0.6) - oy) / sp) * sp; // on a row, so it reads as a line
      const SR = Math.min(w, h) * 0.3;
      const sx = w / 2;
      const sy = horizon - SR * 0.2;
      const sun = (px: number, py: number) => {
        const d = Math.hypot(px - sx, py - sy) / SR;
        if (d < 1) {
          // lit from above: full dots at the top, thinning toward the horizon
          const k = Math.min(1, Math.max(0, (py - (sy - SR)) / (SR * 1.2)));
          return (1 - k * 0.4) * Math.min(1, (1 - d) * 9 + 0.4);
        }
        return 0.38 * Math.exp(-(d - 1) * 3.6); // the glow around it
      };
      // Two rows cut out of the sun just above the horizon: the old
      // travel-poster sunset.
      const CUTS = [1, 3];
      const scene = (px: number, py: number, i: number, j: number) => {
        const above = Math.round((horizon - py) / sp); // rows above the horizon
        if (above > 0) {
          const n = hash(i, j);
          // a few stars, each twinkling at its own pace
          const star = n > 0.965 && py < sy - SR * 0.3 ? 0.3 + 0.22 * Math.sin(t * 1.7 + n * 90) : 0;
          const lit = CUTS.includes(above) && Math.hypot(px - sx, py - sy) < SR ? 0.08 : sun(px, py);
          return Math.max(lit, star, 0.05);
        }
        if (above === 0) return Math.max(0.42, sun(px, py)); // the horizon line
        // the water: each row a streak of the mirrored sun, stretched and
        // squeezed by slow waves, fading with depth
        const depth = (py - horizon) / Math.max(1, h - horizon);
        const stretch = 1 + 0.4 * Math.sin(j * 2.3 + t * 1.1) + depth * 0.5;
        const drift = Math.sin(j * 1.7 - t * 1.4) * (2 + depth * 10);
        const mirror = sun(sx + (px - sx) / stretch + drift, horizon - (py - horizon) * 1.25);
        return Math.max(mirror * (0.62 - depth * 0.42), 0.06 + 0.04 * Math.sin(px * 0.03 + t + j));
      };
      const beads: number[] = []; // x, y, r, strength of the dots near the lens centre
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          let x = ox + i * sp;
          let y = oy + j * sp;
          // How much of the picture this dot carries: its size and its light.
          const v = scene(x, y, i, j);
          let r = 0.7 + v * (big - 0.7);
          let a = 0.16 + v * 0.84;
          // The lens: dots swell toward its centre and spread apart under it.
          if (lens > 0.001) {
            const dx = x - s.px;
            const dy = y - s.py;
            const d = Math.hypot(dx, dy);
            if (d < R) {
              const k = 1 - d / R;
              const e = k * k * (3 - 2 * k) * lens;
              // Magnify: spread the dots apart from the centre, smoothly back
              // to normal at the edge (no folds, no pile-up at the rim).
              const m = 1 + 0.5 * lens * k * k;
              x = s.px + dx * m;
              y = s.py + dy * m;
              r += e * 3.4;
              a += (1 - a) * Math.min(1, e * 1.4);
              if (e > 0.35) beads.push(x, y, r, e);
            }
          }
          // Ripples: a ring that runs outward and fades.
          for (const p of s.ripples) {
            const age = clock - p.t0;
            const d = Math.hypot(x - p.x, y - p.y);
            const band = 1 - Math.abs(d - age * 300) / 30;
            if (band > 0) {
              const f = band * Math.max(0, 1 - age / 1.3);
              r += f * 2.6;
              a += (1 - a) * f;
            }
          }
          ctx.globalAlpha = Math.min(1, a);
          ctx.beginPath();
          ctx.arc(x, y, r > 0 ? r : 0, 0, TAU);
          ctx.fill();
        }
      }
      // A small light on the biggest dots, so the lens reads as glass.
      ctx.fillStyle = "#fff";
      for (let b = 0; b < beads.length; b += 4) {
        ctx.globalAlpha = (beads[b + 3] - 0.35) * 0.55;
        ctx.beginPath();
        ctx.arc(beads[b] - beads[b + 2] * 0.28, beads[b + 1] - beads[b + 2] * 0.28, beads[b + 2] * 0.36, 0, TAU);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      // Idle: a lens of its own wanders the picture on a slow figure of
      // eight and drops a ripple every few seconds. Silent, and gone the
      // moment someone arrives (see aim / away below).
      if (opts.current.autoplay && !s.user) {
        s.rest -= dt;
        if (s.rest <= 0) {
          if (!s.ghost) {
            s.ghost = true;
            s.drop = clock + 2.2;
          }
          s.tx = w / 2 + w * 0.33 * Math.sin(clock * 0.46);
          s.ty = h * 0.5 + h * 0.27 * Math.sin(clock * 0.92 + 0.6);
          s.lensT = 0.92;
          if (clock > s.drop) {
            s.drop = clock + 4.6;
            s.ripples.push({ x: s.px, y: s.py, t0: clock });
          }
        }
      } else if (s.ghost && !s.user) {
        s.ghost = false;
        s.lensT = 0;
      }
      // Ease the lens toward the pointer and in/out of view (frame-rate independent).
      const ease = 1 - Math.exp(-dt * (s.ghost ? 3.2 : 14));
      s.px += (s.tx - s.px) * ease;
      s.py += (s.ty - s.py) * ease;
      s.lens += (s.lensT - s.lens) * (1 - Math.exp(-dt * (s.lensT > s.lens ? 9 : 6)));
      s.ripples = s.ripples.filter((p) => clock - p.t0 < 1.6);
      draw();
      raf = requestAnimationFrame(frame);
    };

    // Run only when it can be seen; with reduced motion, draw on demand.
    const sync = () => {
      const run = visible && !document.hidden && !s.still;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!raf) draw();
    };

    s.redraw = () => {
      if (!raf) {
        s.px = s.tx;
        s.py = s.ty;
        s.lens = s.lensT;
        draw();
      }
    };
    s.wake = () => {
      // Ripples use the wave's clock; stamp them with it.
      s.ripples.forEach((p) => p.t0 < 0 && (p.t0 = clock));
    };

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      if (!s.lensT) {
        s.tx = s.px = w / 2;
        s.ty = s.py = h / 2;
      }
      if (!raf) draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    const onMotion = () => {
      s.still = motion.matches;
      sync();
    };
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", sync);
    resize();
    sync();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // A change of colour or radius while still (reduced motion) needs a repaint.
  useEffect(() => st.current.redraw(), [tone, radius, gap]);

  const aim = (clientX: number, clientY: number) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const s = st.current;
    s.user = true;
    s.ghost = false;
    s.tx = clientX - r.left;
    s.ty = clientY - r.top;
    s.lensT = 1;
    s.redraw();
  };
  const away = () => {
    const s = st.current;
    s.user = false;
    s.ghost = false;
    s.rest = 2.5; // the wandering lens waits this long before it returns
    s.lensT = 0;
    s.redraw();
  };
  const ripple = (x: number, y: number) => {
    const s = st.current;
    if (s.still) return;
    // a water drop: a sine that falls an octave, pitched by where it lands
    const r = box.current?.getBoundingClientRect();
    const k = r ? 1 - y / Math.max(1, r.height) : 0.5;
    blip({ f: 620 + k * 360, to: 260 + k * 120, d: 0.06, g: 0.045 });
    s.ripples.push({ x, y, t0: -1 });
    s.wake();
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={box}
        className="df"
        style={{ "--ground": ground, "--tone": tone } as CSSProperties}
        tabIndex={0}
        role="img"
        aria-label={label}
        onPointerMove={(e) => {
          if (e.pointerType === "touch" && e.buttons === 0) return;
          aim(e.clientX, e.clientY);
        }}
        onPointerDown={(e) => {
          aim(e.clientX, e.clientY);
          const r = e.currentTarget.getBoundingClientRect();
          ripple(e.clientX - r.left, e.clientY - r.top);
        }}
        onPointerUp={(e) => e.pointerType === "touch" && away()}
        onPointerCancel={away}
        onPointerLeave={away}
        onFocus={(e) => {
          if (!e.currentTarget.matches(":focus-visible")) return;
          const s = st.current;
          const r = e.currentTarget.getBoundingClientRect();
          s.user = true;
          s.ghost = false;
          s.tx = r.width / 2;
          s.ty = r.height / 2;
          s.lensT = 1;
          s.redraw();
        }}
        onBlur={away}
        onKeyDown={(e) => {
          const s = st.current;
          const r = e.currentTarget.getBoundingClientRect();
          const step = 24;
          if (e.key === "ArrowLeft") s.tx = Math.max(0, s.tx - step);
          else if (e.key === "ArrowRight") s.tx = Math.min(r.width, s.tx + step);
          else if (e.key === "ArrowUp") s.ty = Math.max(0, s.ty - step);
          else if (e.key === "ArrowDown") s.ty = Math.min(r.height, s.ty + step);
          else if (e.key === "Enter" || e.key === " ") ripple(s.tx, s.ty);
          else return;
          e.preventDefault();
          s.user = true;
          s.ghost = false;
          s.lensT = 1;
          s.redraw();
        }}
      >
        <canvas ref={canvas} className="df-canvas" aria-hidden />
      </div>
    </>
  );
}

/** A fixed pseudo-random number per dot, 0…1 (the same on every frame and every render). */
function hash(i: number, j: number) {
  const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

const css = `
.df {
  --ground: #0c0c0d;
  --tone: #f2f1ee;
  position: relative;
  width: clamp(280px, 88%, 560px);
  aspect-ratio: 4 / 3;
  border-radius: 16px;
  background:
    radial-gradient(120% 90% at 50% 0%, rgba(255,255,255,.035), transparent 60%),
    var(--ground);
  box-shadow:
    inset 0 0 0 1px rgba(255,255,255,.07),
    0 24px 48px -28px rgba(0,0,0,.7);
  overflow: hidden;
  touch-action: pan-y;
  cursor: crosshair;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.df:focus-visible { box-shadow: 0 0 0 2px var(--ground), 0 0 0 4px var(--tone), inset 0 0 0 1px rgba(255,255,255,.07); }
.df-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
/* A soft vignette, so the field fades into the panel's edge. */
.df::after {
  content: "";
  position: absolute; inset: 0;
  pointer-events: none;
  border-radius: inherit;
  background: radial-gradient(130% 100% at 50% 50%, transparent 55%, color-mix(in srgb, var(--ground) 85%, transparent));
}
`;
