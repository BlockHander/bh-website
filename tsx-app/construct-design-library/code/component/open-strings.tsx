"use client";
// Construct Design · open-strings. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=open-strings

/**
 * OPEN STRINGS
 *
 * Flowing lines: a field of strings, strung side to side, with a slow swell
 * running through all of them and a glint of light travelling along each.
 * They are real strings: push the pointer through and they bow around your
 * hand, then snap free and ring, the wave running out to both ends and
 * dying away. Go fast and you strum the whole field.
 *
 * It is a background: it fills its parent (width and height 100%), and
 * anything you pass as children sits on top of it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <section style={{ position: "relative", height: 560 }}>
 *     <OpenStrings tone="#f4f1ea" strings={22}>
 *       <h1>Your headline</h1>
 *     </OpenStrings>
 *   </section>
 *
 * Props
 *   tone      the colour of the strings                   "#f4f1ea"
 *   ground    the colour behind them                      "#0c0d10"
 *   strings   how many strings                            22
 *   speed     how fast the swell runs; 0 holds it still   1
 *   label     if given, it is announced as an image; without it the
 *             background is hidden from screen readers (it is decoration)
 *   children  what sits on top
 *
 * Drawn on a 2D canvas (lines are what a canvas is for), 30 frames a
 * second, 1.5× pixel density at most, paused off screen and in a hidden
 * tab. Each string is 56 points on a wave equation with a little damping.
 * When nobody is touching it, one string is plucked every few seconds, so
 * the field shows what it does.
 * Reduced motion: one still frame; the strings still bow around the
 * pointer, but nothing rings.
 */

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  tone?: string;
  ground?: string;
  strings?: number;
  speed?: number;
  label?: string;
  children?: ReactNode;
};

const M = 56; // points per string
const REACH = 44; // how far from the pointer a string feels it, in px

export default function OpenStrings({ tone = "#f4f1ea", ground = "#0c0d10", strings = 22, speed = 1, label, children }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // What the loop reads on every frame, so a prop change never restarts it.
  const live = useRef({ tone, strings, speed });
  live.current = { tone, strings: Math.max(2, Math.min(80, Math.round(strings))), speed };
  const redraw = useRef(() => {});

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let clock = 4; // seconds of swell; only advances while running
    let seen = false;
    let n = 0;
    let u = new Float32Array(0); // each point's displacement from rest, px
    let v = new Float32Array(0); // and its speed
    let seed = 7;
    let nextPluck = 1.2;
    // the pointer, in px of the box
    const p = { x: 0, y: 0, vy: 0, in: false, at: 0 };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const fit = () => {
      if (n === live.current.strings) return;
      n = live.current.strings;
      u = new Float32Array(n * M);
      v = new Float32Array(n * M);
    };
    const restY = (j: number) => (h * (j + 0.5)) / n;
    // The swell every string rides: two waves, a step out of phase per string.
    const swell = (x: number, j: number, t: number) => {
      const k = x / Math.max(1, w);
      const env = Math.sin(Math.PI * k); // pinned at both ends
      const gap = h / n;
      return env * gap * (1.15 * Math.sin(k * 5.2 + t * 0.9 + j * 0.42) + 0.6 * Math.sin(k * 11.5 - t * 1.25 + j * 0.3 + 2));
    };

    // The hand: a string within reach bows away from the pointer.
    const push = (direct: boolean) => {
      for (let j = 0; j < n; j++) {
        const y0 = restY(j);
        for (let i = 1; i < M - 1; i++) {
          const x = (w * i) / (M - 1);
          const dx = Math.abs(x - p.x);
          if (dx > REACH * 1.6) {
            if (direct) u[j * M + i] = 0;
            continue;
          }
          const y = y0 + swell(x, j, clock) + (direct ? 0 : u[j * M + i]);
          const dy = y - p.y;
          const near = Math.max(0, 1 - Math.abs(dy) / REACH) * Math.max(0, 1 - dx / (REACH * 1.6));
          const dir = dy === 0 ? (p.vy > 0 ? 1 : -1) : Math.sign(dy);
          if (direct) u[j * M + i] = dir * near * near * REACH * 0.7;
          else v[j * M + i] += dir * near * near * 2600 * (1 / 30) + p.vy * near * 0.5;
        }
      }
    };

    const step = (dt: number) => {
      const c2 = 5200; // tension: how fast a wave runs down a string
      for (let j = 0; j < n; j++) {
        const o = j * M;
        for (let i = 1; i < M - 1; i++) {
          const a = c2 * (u[o + i - 1] - 2 * u[o + i] + u[o + i + 1]) - 9 * u[o + i] - 1.5 * v[o + i];
          v[o + i] += a * dt;
        }
        for (let i = 1; i < M - 1; i++) u[o + i] += v[o + i] * dt;
      }
    };

    const draw = () => {
      const { tone } = live.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      for (let j = 0; j < n; j++) {
        const o = j * M;
        const y0 = restY(j);
        let loud = 0;
        ctx.beginPath();
        let px = 0;
        let py = y0;
        for (let i = 0; i < M; i++) {
          const x = (w * i) / (M - 1);
          const y = y0 + swell(x, j, clock) + u[o + i];
          loud = Math.max(loud, Math.abs(u[o + i]));
          if (i === 0) ctx.moveTo(x, y);
          else ctx.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
          px = x;
          py = y;
        }
        ctx.lineTo(px, py);
        const ring = Math.min(1, loud / 14); // a ringing string is brighter
        // every string, quietly
        ctx.globalAlpha = 0.3 + ring * 0.5;
        ctx.strokeStyle = tone;
        ctx.lineWidth = 1.1 + ring * 0.7;
        ctx.stroke();
        // and the glint that travels along it
        const g = (0.5 + 0.5 * Math.sin(clock * 0.33 + j * 0.37)) * w;
        const span = w * 0.3;
        const grad = ctx.createLinearGradient(g - span, 0, g + span, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, tone);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = 0.85;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 31) return; // 30 frames a second
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt * live.current.speed;
      fit();
      if (p.in) push(false);
      else if (clock > nextPluck) {
        // nobody here: pluck one string, somewhere, to show how they ring
        const j = Math.floor(rand() * n);
        const at = 0.2 + rand() * 0.6;
        const dir = rand() > 0.5 ? 1 : -1;
        for (let i = 1; i < M - 1; i++) {
          const k = i / (M - 1) - at;
          v[j * M + i] += dir * 520 * Math.exp(-(k * k) / 0.003);
        }
        nextPluck = clock + 1.6 + rand() * 2.2;
      }
      p.vy *= 0.6;
      for (let s = 0; s < 4; s++) step(dt / 4);
      draw();
    };

    const size = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      fit();
      if (!raf) draw();
    };

    // Run only when it can be seen; with reduced motion, draw on demand.
    const sync = () => {
      const go = seen && !document.hidden && !motion.matches;
      if (go && !raf) {
        last = performance.now() - 34;
        raf = requestAnimationFrame(frame);
      } else if (!go && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!raf) {
        u.fill(0);
        v.fill(0);
        draw();
      }
    };

    const aim = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const y = ((e.clientY - r.top) / Math.max(1, r.height)) * h;
      const t = performance.now();
      if (p.in) p.vy = ((y - p.y) / Math.max(8, t - p.at)) * 1000;
      p.at = t;
      p.x = ((e.clientX - r.left) / Math.max(1, r.width)) * w;
      p.y = y;
      p.in = true;
      if (!raf) {
        push(true);
        draw();
      }
    };
    const away = () => {
      p.in = false;
      nextPluck = clock + 2.5;
      if (!raf) {
        u.fill(0);
        draw();
      }
    };
    const up = (e: PointerEvent) => e.pointerType === "touch" && away();

    redraw.current = () => {
      fit();
      if (!raf) draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    });
    io.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    el.addEventListener("pointermove", aim);
    el.addEventListener("pointerdown", aim);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointerleave", away);
    el.addEventListener("pointercancel", away);
    size();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointermove", aim);
      el.removeEventListener("pointerdown", aim);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointerleave", away);
      el.removeEventListener("pointercancel", away);
    };
  }, []);
  useEffect(() => redraw.current());

  return (
    <>
      <style>{css}</style>
      <div
        ref={box}
        className="os"
        style={{ "--os-ground": ground } as CSSProperties}
        role={label ? "img" : undefined}
        aria-label={label}
        aria-hidden={label || children ? undefined : true}
      >
        <canvas ref={canvas} className="os-canvas" aria-hidden />
        {children ? <div className="os-over">{children}</div> : null}
      </div>
    </>
  );
}

const css = `
.os {
  --os-ground: #0c0d10;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 120px;
  overflow: hidden;
  isolation: isolate;
  background: var(--os-ground);
}
.os-canvas {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  display: block;
  /* the strings fade out toward the pegs */
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
}
.os-over { position: relative; z-index: 1; width: 100%; height: 100%; }
`;
