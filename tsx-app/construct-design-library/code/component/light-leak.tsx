"use client";
// Construct Design · light-leak. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=light-leak

/**
 * LIGHT LEAK
 *
 * A light on black, drawn on a canvas: a thin white beam comes in, lands in a
 * white-hot bloom, and leaves as a spectrum, red to violet, that fans apart
 * the farther it travels. It breathes. Bring the pointer in and the spectrum
 * leans toward it, like turning a prism in your fingers. Press and it flares.
 * Left alone it sweeps slowly by itself.
 *
 * Put it behind a headline or over a photograph (mix-blend-mode: screen): the
 * canvas is transparent wherever there is no light.
 *
 *   <LightLeak />
 *   <section style={{ position: "relative", height: 520, background: "#0b0b0c" }}>
 *     <LightLeak tint="#ffd9a8" spread={1.4} x={0.3} y={0.45} />
 *   </section>
 *
 * Props
 *   tint     the colour of the bloom and the beam               "#fff6e8"
 *   spread   how far the colours fan apart (0 = one white ray)   1
 *   speed    how fast it breathes and sweeps (0 = still)         1
 *   x, y     where the light lands, 0 to 1 of the box            0.36, 0.52
 *   grain    a fine film grain over it                           true
 *   sound    a small tink when it flares                         true
 *
 * It fills its parent (give the parent a size). Keyboard: Tab to it, Enter or
 * Space flares, ← → turn the spectrum. Reduced motion: one still frame; it
 * still answers a press.
 */

import { useEffect, useRef, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tint?: string;
  spread?: number;
  speed?: number;
  x?: number;
  y?: number;
  grain?: boolean;
  sound?: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
const hexRgb = (hex: string) => {
  const s = hex.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "f").slice(0, 6);
  const n = parseInt(f, 16);
  return Number.isFinite(n) ? `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}` : "255,255,255";
};

/* The light: a white beam comes in, a white-hot bloom where it lands, and
   seven coloured rays leave, each at a slightly different angle. Painted with
   "lighter", so where the rays still overlap they add up to white and where
   they have fanned apart you see the spectrum. */
const SPECTRUM = ["255,48,36", "255,138,30", "255,224,70", "84,255,128", "40,204,255", "72,104,255", "176,74,255"];
type LightOpts = { x: number; y: number; angle: number; bend: number; lean: number; wander: number; power: number; spread: number; speed: number; tint: string };

function ray(ctx: CanvasRenderingContext2D, x: number, y: number, a: number, len: number, thick: number, rgb: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  // a long ellipse whose near tip sits just behind the source: a point where it leaves, widest half-way out
  ctx.translate(len * 0.46, 0);
  ctx.scale(len * 0.54, thick);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.5, `rgba(${rgb},${alpha * 0.42})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

function paintLight(ctx: CanvasRenderingContext2D, w: number, h: number, o: LightOpts, t: number, lean: number, flare: number) {
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  const m = Math.hypot(w, h);
  const sx = o.x * w, sy = o.y * h;
  const breath = 0.5 + 0.5 * Math.sin(t * 0.9);
  const I = o.power * (0.74 + 0.26 * breath) + flare * 0.9;
  const a = o.angle + lean + 0.04 * Math.sin(t * 0.37);
  const fan = o.spread * 0.052 * (1 + 0.4 * Math.sin(t * 0.53)) * (1 + flare * 0.8);
  // the white beam coming in: it keeps its direction, only what leaves the glass leans
  const from = o.angle + Math.PI - o.bend;
  ray(ctx, sx, sy, from, m * 0.9, m * 0.012, o.tint, 0.5 * I);
  ray(ctx, sx, sy, from, m * 0.9, m * 0.05, o.tint, 0.1 * I);
  // the spectrum leaving
  for (let i = 0; i < 7; i++) {
    const k = i - 3;
    ray(ctx, sx, sy, a + k * fan, m * (0.9 + 0.05 * Math.sin(t * 0.7 + i)), m * 0.05, SPECTRUM[i], 0.5 * I);
    ray(ctx, sx, sy, a + k * fan, m * 0.42, m * 0.014, SPECTRUM[i], 0.34 * I);
  }
  // the bloom where it lands
  const R = m * (0.34 + 0.03 * breath + flare * 0.22);
  const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, R);
  g.addColorStop(0, `rgba(255,255,255,${Math.min(1, 1.1 * I)})`);
  g.addColorStop(0.045, `rgba(${o.tint},${0.74 * I})`);
  g.addColorStop(0.12, `rgba(${o.tint},${0.34 * I})`);
  g.addColorStop(0.26, `rgba(${o.tint},${0.13 * I})`);
  g.addColorStop(0.5, `rgba(${o.tint},${0.04 * I})`);
  g.addColorStop(1, `rgba(${o.tint},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // the lens line through it
  ray(ctx, sx, sy, 0, w * 0.6, 1.2 + flare * 2, "190,214,255", (0.26 + flare * 0.6) * I);
  ray(ctx, sx, sy, Math.PI, w * 0.6, 1.2 + flare * 2, "190,214,255", (0.26 + flare * 0.6) * I);
}

export default function LightLeak({ tint = "#fff6e8", spread = 1, speed = 1, x = 0.36, y = 0.52, grain = true, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef({ on: false, px: 0, py: 0, flare: 0, lean: 0, turn: 0, touched: -1e9, kick: () => {} });
  const o = useRef<LightOpts>({ x, y, angle: 0.16, bend: 0.46, lean: Math.PI, wander: 0.42, power: 0.9, spread, speed, tint: hexRgb(tint) });
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    o.current = { ...o.current, x, y, spread, speed, tint: hexRgb(tint) };
    live.current.kick();
  }, [tint, spread, speed, x, y]);

  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = live.current;
    let raf = 0, prev = 0, last = 0, t = 1.2, visible = false, glint = 0;
    const draw = () => paintLight(ctx, cv.width, cv.height, o.current, t, st.lean + st.turn, st.flare);
    const size = () => {
      // half the points is plenty for a blur, and four times cheaper
      const w = Math.max(2, Math.round(cv.clientWidth * 0.5)), h = Math.max(2, Math.round(cv.clientHeight * 0.5));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      draw();
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 30) return; // 30 frames a second
      const dt = Math.min(0.06, (now - (prev || now)) / 1000);
      prev = last = now;
      const c = o.current;
      t += dt * c.speed;
      let want = c.wander * Math.sin(t * 0.31);
      if (st.on) want = wrap(Math.atan2((st.py - c.y) * cv.height, (st.px - c.x) * cv.width) - c.angle - st.turn);
      st.lean += wrap(want - st.lean) * Math.min(1, dt * 4.2);
      st.flare = st.flare < 0.004 ? 0 : st.flare * Math.exp(-dt * 2.6);
      // left alone for a while, it glints by itself now and then
      glint += dt * c.speed;
      if (glint > 7 && now - st.touched > 6000) {
        glint = 0;
        st.flare = Math.max(st.flare, 0.45);
      }
      draw();
    };
    const go = () => {
      if (raf || reduced || !visible) return;
      prev = 0;
      raf = requestAnimationFrame(frame);
    };
    const halt = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    st.kick = () => {
      if (!raf) draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) go();
      else halt();
    });
    io.observe(cv);
    size();
    return () => {
      halt();
      ro.disconnect();
      io.disconnect();
      st.kick = () => {};
    };
  }, []);
  useEffect(() => () => void audio.current?.close(), []);

  // A tink, synthesized. Only ever from a real press, and never when the page is muted (html[data-cd-mute="1"]).
  const tink = () => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    if (!audio.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio.current = new AC();
    }
    const ac = audio.current;
    if (ac.state === "suspended") void ac.resume();
    const t0 = ac.currentTime;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.035, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.05);
    g.connect(ac.destination);
    const osc = ac.createOscillator();
    osc.frequency.setValueAtTime(1480, t0);
    osc.frequency.exponentialRampToValueAtTime(2200, t0 + 0.05);
    osc.connect(g);
    osc.start(t0);
    osc.stop(t0 + 0.06);
  };
  const flare = () => {
    const st = live.current;
    st.touched = performance.now();
    st.flare = 1;
    st.kick();
    tink();
  };
  const aim = (e: RPointerEvent<HTMLDivElement>) => {
    const r = root.current?.getBoundingClientRect();
    if (!r) return;
    const st = live.current;
    st.on = true;
    st.px = clamp((e.clientX - r.left) / r.width, 0, 1);
    st.py = clamp((e.clientY - r.top) / r.height, 0, 1);
    st.touched = performance.now();
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      flare();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      live.current.turn += e.key === "ArrowLeft" ? -0.2 : 0.2;
      live.current.touched = performance.now();
      live.current.kick();
    }
  };

  return (
    <div
      ref={root}
      className="llk-root"
      role="button"
      tabIndex={0}
      aria-label="A light and its spectrum. Press to flare, arrow keys turn it."
      onPointerMove={aim}
      onPointerDown={(e) => {
        aim(e);
        flare();
      }}
      onPointerLeave={() => {
        live.current.on = false;
      }}
      onKeyDown={key}
    >
      <style>{css}</style>
      <canvas ref={canvas} className="llk-canvas" aria-hidden />
      {grain ? <span className="llk-grain" aria-hidden /> : null}
    </div>
  );
}

const css = `
.llk-root { position: relative; width: 100%; height: 100%; min-height: 160px; overflow: hidden; cursor: crosshair; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }
.llk-root:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
.llk-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.llk-grain {
  position: absolute; inset: 0; pointer-events: none; opacity: .22; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");
}
`;
