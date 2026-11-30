"use client";
// Construct Design · select-frame. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=select-frame

/**
 * SELECT FRAME
 *
 * A word in a chunky pixel face inside a design tool's selection frame: a
 * thin coloured rule, eight square handles and a small size readout. Drag any
 * handle and the frame follows it, the word squashes or stretches with it
 * (it is drawn from pixels, so it stays sharp) and the readout counts. Let go
 * and the frame eases back to its size with a little bounce.
 *
 * Left alone, a cursor comes in now and then, pulls one handle and lets go.
 * It stops for six seconds after you touch anything.
 *
 *   <SelectFrame />
 *   <SelectFrame word="SHIP IT" tone="#2f6bff" />
 *
 * Props
 *   word    the word in the frame (A–Z, 0–9, ! ? . -)      "HELLO"
 *   tone    the frame's colour                             "#f0452e"
 *   ink     the word's colour                              "#17181a"
 *   width   the frame's resting width in px                300
 *   height  the frame's resting height in px               112
 *   demo    pull a handle by itself when idle              true
 *   sound   a tiny tick on grab, a soft tap on release     true
 *   onResize(w, h)  called while the frame is being pulled
 *
 * Keyboard: each handle is a Tab stop. Arrow keys move the focused handle
 * (12px a press); it eases back a moment after the last key.
 * Reduced motion: no self-play; the frame returns without a bounce.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useMemo, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  word?: string;
  tone?: string;
  ink?: string;
  width?: number;
  height?: number;
  demo?: boolean;
  sound?: boolean;
  onResize?: (w: number, h: number) => void;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick or tap, made in the browser. Silent when `sound`
   is false, when <html data-cd-mute="1">, and until the visitor has
   interacted. Delete this hook and its calls to make it silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; noise?: boolean; q?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const d = Math.min(b.d ?? 0.04, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.005);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(b.f, t);
          if (b.to) bp.frequency.exponentialRampToValueAtTime(b.to, t + d);
          bp.Q.value = b.q ?? 0.9;
          n.connect(bp).connect(amp);
          n.start(t);
          n.stop(t + d + 0.01);
        } else {
          const o = a.createOscillator();
          o.type = "triangle";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------ the pixel alphabet
   Nine rows a letter, strokes two cells thick. Drawn as SVG rects, so the
   word can be squashed and stretched and stays sharp. */
const GLYPHS: Record<string, string[]> = {
  A: [".####.", "######", "##..##", "##..##", "######", "######", "##..##", "##..##", "##..##"],
  B: ["#####.", "######", "##..##", "#####.", "######", "##..##", "##..##", "######", "#####."],
  C: [".#####", "######", "##....", "##....", "##....", "##....", "##....", "######", ".#####"],
  D: ["#####.", "######", "##..##", "##..##", "##..##", "##..##", "##..##", "######", "#####."],
  E: ["######", "######", "##....", "#####.", "#####.", "##....", "##....", "######", "######"],
  F: ["######", "######", "##....", "#####.", "#####.", "##....", "##....", "##....", "##...."],
  G: [".#####", "######", "##....", "##....", "##.###", "##.###", "##..##", "######", ".#####"],
  H: ["##..##", "##..##", "##..##", "######", "######", "##..##", "##..##", "##..##", "##..##"],
  I: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##..", "######", "######"],
  J: ["....##", "....##", "....##", "....##", "....##", "....##", "##..##", "######", ".####."],
  K: ["##..##", "##..##", "##.##.", "####..", "####..", "##.##.", "##..##", "##..##", "##..##"],
  L: ["##....", "##....", "##....", "##....", "##....", "##....", "##....", "######", "######"],
  M: ["##....##", "###..###", "########", "########", "##.##.##", "##.##.##", "##....##", "##....##", "##....##"],
  N: ["##...##", "###..##", "###..##", "####.##", "##.####", "##..###", "##..###", "##...##", "##...##"],
  O: [".####.", "######", "##..##", "##..##", "##..##", "##..##", "##..##", "######", ".####."],
  P: ["#####.", "######", "##..##", "##..##", "######", "#####.", "##....", "##....", "##...."],
  Q: [".####.", "######", "##..##", "##..##", "##..##", "##..##", "##.###", "######", ".#####"],
  R: ["#####.", "######", "##..##", "##..##", "#####.", "#####.", "##.##.", "##..##", "##..##"],
  S: [".#####", "######", "##....", "#####.", ".#####", "....##", "....##", "######", "#####."],
  T: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##..", "..##..", "..##.."],
  U: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "######", ".####."],
  V: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##", ".####.", ".####.", "..##.."],
  W: ["##....##", "##....##", "##....##", "##.##.##", "##.##.##", "########", "########", "###..###", "##....##"],
  X: ["##..##", "##..##", "##..##", ".####.", "..##..", ".####.", "##..##", "##..##", "##..##"],
  Y: ["##..##", "##..##", "##..##", ".####.", "..##..", "..##..", "..##..", "..##..", "..##.."],
  Z: ["######", "######", "....##", "...##.", "..##..", ".##...", "##....", "######", "######"],
  "0": [".####.", "######", "##..##", "##.###", "###.##", "##..##", "##..##", "######", ".####."],
  "1": ["..##..", ".###..", "####..", "..##..", "..##..", "..##..", "..##..", "######", "######"],
  "2": [".####.", "######", "##..##", "....##", "...##.", "..##..", ".##...", "######", "######"],
  "3": ["#####.", "######", "....##", ".####.", ".####.", "....##", "....##", "######", "#####."],
  "4": ["##..##", "##..##", "##..##", "######", "######", "....##", "....##", "....##", "....##"],
  "5": ["######", "######", "##....", "#####.", "######", "....##", "....##", "######", "#####."],
  "6": [".#####", "######", "##....", "#####.", "######", "##..##", "##..##", "######", ".####."],
  "7": ["######", "######", "....##", "...##.", "..##..", "..##..", "..##..", "..##..", "..##.."],
  "8": [".####.", "######", "##..##", ".####.", ".####.", "##..##", "##..##", "######", ".####."],
  "9": [".####.", "######", "##..##", "##..##", "######", ".#####", "....##", "######", "#####."],
  "!": ["##", "##", "##", "##", "##", "##", "..", "##", "##"],
  "?": [".####.", "######", "##..##", "....##", "..###.", "..##..", "......", "..##..", "..##.."],
  ".": ["..", "..", "..", "..", "..", "..", "..", "##", "##"],
  "-": ["....", "....", "....", "####", "####", "....", "....", "....", "...."],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
};
type Run = { x: number; y: number; w: number };
function pixelWord(word: string): { w: number; runs: Run[] } {
  const runs: Run[] = [];
  let x = 0;
  for (const ch of word.toUpperCase().slice(0, 14)) {
    const g = GLYPHS[ch] ?? GLYPHS["-"];
    const gw = g[0].length;
    for (let r = 0; r < 9; r++) {
      let c = 0;
      while (c < gw) {
        if (g[r][c] === "#") {
          let e = c;
          while (e < gw && g[r][e] === "#") e++;
          runs.push({ x: x + c, y: r, w: e - c });
          c = e;
        } else c++;
      }
    }
    x += gw + 1;
  }
  return { w: Math.max(1, x - 1), runs };
}


type Side = { v: number; vel: number; t: number };
type Sd = "l" | "t" | "r" | "b";
const HANDLES: Record<string, [number, number]> = { nw: [-1, -1], n: [0, -1], ne: [1, -1], e: [1, 0], se: [1, 1], s: [0, 1], sw: [-1, 1], w: [-1, 0] };
const NAMES: Record<string, string> = { nw: "top left", n: "top", ne: "top right", e: "right", se: "bottom right", s: "bottom", sw: "bottom left", w: "left" };
// what the idle cursor does, one after another: the handle and how far (px)
const DEMO: { h: string; to: [number, number] }[] = [
  { h: "e", to: [46, 0] },
  { h: "se", to: [38, 34] },
  { h: "w", to: [-40, 0] },
  { h: "s", to: [0, 38] },
  { h: "ne", to: [34, -26] },
];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const easeIO = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

export default function SelectFrame({ word = "HELLO", tone = "#f0452e", ink = "#17181a", width = 300, height = 112, demo = true, sound = true, onResize }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const readout = useRef<HTMLSpanElement>(null);
  const cursor = useRef<HTMLSpanElement>(null);
  const blip = useBlip(sound);
  const px = useMemo(() => pixelWord(word), [word]);
  const cb = useRef(onResize);
  cb.current = onResize;

  const eng = useRef({
    sides: { l: { v: 0, vel: 0, t: 0 }, t: { v: 0, vel: 0, t: 0 }, r: { v: 0, vel: 0, t: 0 }, b: { v: 0, vel: 0, t: 0 } } as Record<Sd, Side>,
    pull: null as null | { dir: string; auto: boolean },
    grab: null as null | { id: number; dir: string; sx: number; sy: number; base: Record<Sd, number> },
    scale: 1,
    lastTouch: -1e9,
    keyAt: 0,
    wake: () => {},
  });

  useEffect(() => {
    const el = root.current;
    const fr = frame.current;
    if (!el || !fr) return;
    const E = eng.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = 0;
    let seen = true;
    let running = false;
    let demoT0 = 0;
    let demoI = 0;
    const cur = cursor.current;

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016);
      last = now;
      let busy = false;

      // a key press holds the handle for a moment, then lets it go
      if (E.pull && !E.pull.auto && !E.grab && now - E.keyAt > 900) {
        E.pull = null;
        delete fr.dataset.pull;
      }

      // the idle cursor: comes in, pulls a handle, lets go, leaves (3.4 s a turn)
      const idle = demo && !calm && !E.grab && now - E.lastTouch > 6000 && (!E.pull || E.pull.auto);
      if (idle) {
        busy = true;
        if (!demoT0) demoT0 = now;
        const t = (now - demoT0) / 1000;
        const d = DEMO[demoI % DEMO.length];
        const [hx, hy] = HANDLES[d.h];
        const p = t < 0.9 ? 0 : t < 1.75 ? easeIO((t - 0.9) / 0.85) : t < 2.05 ? 1 : -1;
        if (p >= 0 && t >= 0.9) {
          E.pull = { dir: d.h, auto: true };
          fr.dataset.pull = d.h;
          if (hx) E.sides[hx > 0 ? "r" : "l"].t = Math.abs(d.to[0]) * p;
          if (hy) E.sides[hy > 0 ? "b" : "t"].t = Math.abs(d.to[1]) * p;
        } else if (E.pull?.auto) {
          E.pull = null;
          delete fr.dataset.pull;
        }
        if (cur) {
          // the cursor rides the handle; it arrives from below right and leaves the same way
          const w = width + E.sides.l.v + E.sides.r.v;
          const h = height + E.sides.t.v + E.sides.b.v;
          const hxp = ((hx + 1) / 2) * w - E.sides.l.v - width / 2;
          const hyp = ((hy + 1) / 2) * h - E.sides.t.v - height / 2;
          const a = t < 0.9 ? 1 - easeIO(t / 0.9) : t > 2.3 ? easeIO(clamp((t - 2.3) / 0.7, 0, 1)) : 0;
          cur.style.opacity = String(Math.round((1 - a) * 100) / 100);
          cur.style.transform = `translate3d(${(hxp + a * 46).toFixed(1)}px, ${(hyp + a * 38).toFixed(1)}px, 0)`;
          cur.dataset.down = p > 0 && t < 2.05 ? "1" : "0";
        }
        if (t > 3.4) {
          demoT0 = now;
          demoI++;
        }
      } else {
        demoT0 = 0;
        if (E.pull?.auto) {
          E.pull = null;
          delete fr.dataset.pull;
        }
        if (cur && cur.style.opacity !== "0") cur.style.opacity = "0";
      }

      let moved = false;
      (["l", "t", "r", "b"] as const).forEach((sd) => {
        const s = E.sides[sd];
        const horiz = sd === "l" || sd === "r";
        const span = horiz ? width : height;
        const pulled = E.pull && ((sd === "r" && HANDLES[E.pull.dir][0] > 0) || (sd === "l" && HANDLES[E.pull.dir][0] < 0) || (sd === "b" && HANDLES[E.pull.dir][1] > 0) || (sd === "t" && HANDLES[E.pull.dir][1] < 0));
        if (pulled) {
          const tgt = clamp(s.t, -span * 0.3, horiz ? 56 : 46);
          s.t = tgt;
          const nv = s.v + (tgt - s.v) * Math.min(1, dt * 24);
          s.vel = (nv - s.v) / dt;
          s.v = nv;
        } else if (calm) {
          s.v = s.vel = 0;
        } else {
          s.vel += (-210 * s.v - 13 * s.vel) * dt;
          s.v += s.vel * dt;
          if (Math.abs(s.v) < 0.05 && Math.abs(s.vel) < 1) s.v = s.vel = 0;
        }
        if (s.v !== 0 || s.vel !== 0 || pulled) moved = true;
        fr.style.setProperty(`--s${sd}`, `${s.v.toFixed(2)}px`);
      });
      if (moved) {
        busy = true;
        const w = Math.round(width + E.sides.l.v + E.sides.r.v);
        const h = Math.round(height + E.sides.t.v + E.sides.b.v);
        if (readout.current) readout.current.textContent = `${w} × ${h}`;
        if (E.pull && !E.pull.auto) cb.current?.(w, h);
      }
      if (busy && seen && !document.hidden) raf = requestAnimationFrame(tick);
      else {
        running = false;
        last = 0;
      }
    };
    const wake = () => {
      if (running || !seen || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    E.wake = wake;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) wake();
    });
    io.observe(el);
    const onVis = () => wake();
    document.addEventListener("visibilitychange", onVis);
    const beat = window.setInterval(wake, 1000);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.clearInterval(beat);
    };
  }, [demo, width, height]);

  const onDown = (e: RPointerEvent<HTMLButtonElement>, dir: string) => {
    const E = eng.current;
    const el = root.current;
    if (!el || E.grab) return;
    E.lastTouch = performance.now();
    E.scale = el.getBoundingClientRect().width / Math.max(1, el.offsetWidth) || 1;
    E.grab = { id: e.pointerId, dir, sx: e.clientX, sy: e.clientY, base: { l: E.sides.l.v, t: E.sides.t.v, r: E.sides.r.v, b: E.sides.b.v } };
    (["l", "t", "r", "b"] as const).forEach((s) => (E.sides[s].t = E.sides[s].v));
    E.pull = { dir, auto: false };
    if (frame.current) frame.current.dataset.pull = dir;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* fine */
    }
    blip({ f: 2400, to: 900, d: 0.03, g: 0.02, noise: true });
    E.wake();
  };
  const onMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const E = eng.current;
    const g = E.grab;
    if (!g || g.id !== e.pointerId) return;
    E.lastTouch = performance.now();
    const dx = (e.clientX - g.sx) / E.scale;
    const dy = (e.clientY - g.sy) / E.scale;
    const [hx, hy] = HANDLES[g.dir];
    if (hx > 0) E.sides.r.t = g.base.r + dx;
    if (hx < 0) E.sides.l.t = g.base.l - dx;
    if (hy > 0) E.sides.b.t = g.base.b + dy;
    if (hy < 0) E.sides.t.t = g.base.t - dy;
    E.wake();
  };
  const onUp = (e: RPointerEvent<HTMLButtonElement>) => {
    const E = eng.current;
    const g = E.grab;
    if (!g || g.id !== e.pointerId) return;
    E.grab = null;
    E.pull = null;
    E.lastTouch = performance.now();
    if (frame.current) delete frame.current.dataset.pull;
    blip({ f: 520, to: 300, d: 0.05, g: 0.03 });
    E.wake();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, dir: string) => {
    const d: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const v = d[e.key];
    if (!v) return;
    e.preventDefault();
    const E = eng.current;
    const now = performance.now();
    E.lastTouch = now;
    if (!E.pull || E.pull.auto || E.pull.dir !== dir) (["l", "t", "r", "b"] as const).forEach((s) => (E.sides[s].t = E.sides[s].v));
    E.pull = { dir, auto: false };
    E.keyAt = now;
    if (frame.current) frame.current.dataset.pull = dir;
    const [hx, hy] = HANDLES[dir];
    if (hx > 0) E.sides.r.t += v[0] * 12;
    if (hx < 0) E.sides.l.t -= v[0] * 12;
    if (hy > 0) E.sides.b.t += v[1] * 12;
    if (hy < 0) E.sides.t.t -= v[1] * 12;
    blip({ f: 1800, to: 1200, d: 0.02, g: 0.018 });
    E.wake();
  };

  return (
    <div ref={root} className="slf-root" style={{ "--slf-tone": tone, "--slf-ink": ink, "--slf-w": `${width}px`, "--slf-h": `${height}px` } as CSSProperties}>
      <style>{css}</style>
      <div ref={frame} className="slf-frame">
        <div className="slf-word" role="img" aria-label={word}>
          <svg viewBox={`0 0 ${px.w} 9`} preserveAspectRatio="none" shapeRendering="crispEdges" aria-hidden>
            {px.runs.map((r, i) => (
              <rect key={i} x={r.x} y={r.y} width={r.w} height={1.03} />
            ))}
          </svg>
        </div>
        {Object.keys(HANDLES).map((h) => (
          <button key={h} type="button" className="slf-h" data-handle={h} aria-label={`Resize handle, ${NAMES[h]}. Arrow keys move it.`} onPointerDown={(e) => onDown(e, h)} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onKeyDown={(e) => onKey(e, h)} />
        ))}
        <span className="slf-size" aria-hidden>
          <span ref={readout}>{`${width} × ${height}`}</span>
        </span>
      </div>
      <span ref={cursor} className="slf-cursor" aria-hidden>
        <svg viewBox="0 0 16 20">
          <path d="M2 1.5v14.2l3.9-3.4 2.5 5.9 2.6-1.1-2.5-5.8 5.2-.4z" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.slf-root { --slf-spring: cubic-bezier(.3, 1.5, .5, 1); position: relative; width: 380px; height: 260px; max-width: 100%; font-family: inherit; user-select: none; -webkit-user-select: none; }
.slf-root *, .slf-root *::before, .slf-root *::after { box-sizing: border-box; }
.slf-frame {
  position: absolute;
  left: calc(50% - var(--slf-w) / 2 - var(--sl, 0px)); top: calc(50% - var(--slf-h) / 2 - 10px - var(--st, 0px));
  width: calc(var(--slf-w) + var(--sl, 0px) + var(--sr, 0px)); height: calc(var(--slf-h) + var(--st, 0px) + var(--sb, 0px));
  border: 1.5px solid var(--slf-tone); background: rgba(255, 255, 255, .62);
}
.slf-word { position: absolute; inset: 12px 15px; }
.slf-word svg { display: block; width: 100%; height: 100%; fill: var(--slf-ink); overflow: visible; }
.slf-h { position: absolute; width: 9px; height: 9px; margin: -4.5px; padding: 0; border: 1.5px solid var(--slf-tone); border-radius: 0; background: #fff; touch-action: none; outline: none; transition: scale .2s var(--slf-spring), background .15s; }
.slf-h::after { content: ""; position: absolute; inset: -9px; }
.slf-h:hover, .slf-h:focus-visible, .slf-frame[data-pull="nw"] .slf-h[data-handle="nw"], .slf-frame[data-pull="n"] .slf-h[data-handle="n"], .slf-frame[data-pull="ne"] .slf-h[data-handle="ne"], .slf-frame[data-pull="e"] .slf-h[data-handle="e"], .slf-frame[data-pull="se"] .slf-h[data-handle="se"], .slf-frame[data-pull="s"] .slf-h[data-handle="s"], .slf-frame[data-pull="sw"] .slf-h[data-handle="sw"], .slf-frame[data-pull="w"] .slf-h[data-handle="w"] { scale: 1.45; background: var(--slf-tone); }
.slf-h:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 3.5px #17181a; }
.slf-h[data-handle="nw"] { left: 0; top: 0; cursor: nwse-resize; }
.slf-h[data-handle="n"] { left: 50%; top: 0; cursor: ns-resize; }
.slf-h[data-handle="ne"] { left: 100%; top: 0; cursor: nesw-resize; }
.slf-h[data-handle="e"] { left: 100%; top: 50%; cursor: ew-resize; }
.slf-h[data-handle="se"] { left: 100%; top: 100%; cursor: nwse-resize; }
.slf-h[data-handle="s"] { left: 50%; top: 100%; cursor: ns-resize; }
.slf-h[data-handle="sw"] { left: 0; top: 100%; cursor: nesw-resize; }
.slf-h[data-handle="w"] { left: 0; top: 50%; cursor: ew-resize; }
.slf-size { position: absolute; left: 50%; top: calc(100% + 10px); translate: -50% 0; padding: 3px 8px 4px; background: var(--slf-tone); color: #fff; font: 600 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .04em; white-space: nowrap; font-variant-numeric: tabular-nums; pointer-events: none; }
.slf-cursor { position: absolute; left: 50%; top: calc(50% - 10px); width: 16px; height: 20px; margin: -2px 0 0 -2px; opacity: 0; pointer-events: none; transition: opacity .2s linear; will-change: transform; }
.slf-cursor svg { display: block; width: 100%; height: 100%; fill: #17181a; stroke: #fff; stroke-width: 1.4; stroke-linejoin: round; paint-order: stroke; filter: drop-shadow(0 2px 2px rgba(23, 24, 26, .25)); transform-origin: 2px 2px; transition: scale .12s ease; }
.slf-cursor[data-down="1"] svg { scale: .86; }
@media (prefers-reduced-motion: reduce) {
  .slf-h, .slf-cursor svg { transition-duration: 1ms; }
  .slf-cursor { display: none; }
}
`;
