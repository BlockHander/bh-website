"use client";
// Construct Design · blur-frames. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=blur-frames

/**
 * BLUR FRAMES
 *
 * A project frame for motion photographs: a mono caption bar, and under it
 * a black-and-white picture that is still passing. At rest it carries only a
 * trace of sideways motion blur and drifts. Bring the pointer in and it comes
 * sharp and slides with your hand along its own motion. Press it (or use the
 * arrow keys) and it speeds out of the frame in a streak while the next one
 * streaks in and settles. Left alone, the frames pass by themselves.
 *
 * The blur is a real directional blur: an SVG Gaussian with a horizontal
 * radius only (stdDeviation="24 0"), driven every frame. A CSS blur() smears
 * in every direction and reads as out of focus; this reads as speed.
 *
 * One file, React only. The typeface is inherited; the caption is mono.
 *
 *   <BlurFrames />
 *   <BlurFrames blur={36} frames={[{ name: "ATLAS", kind: "web design", src: "/work/atlas.jpg", alt: "…" }]} />
 *
 * Props
 *   frames    the pictures: name, kind, src, alt        cyclist, train, potter
 *   blur      how long the streak is, px                 24
 *   accent    the colour of the mark                     "#d83a16"
 *   autoplay  the frames pass by themselves              true
 *   sound     a tiny tick when a frame changes by hand   true
 *   onChange  called with the index of the new frame
 *
 * Keyboard: Tab to the frame; Enter, Space or Right for the next, Left for the one before.
 * Reduced motion: sharp and still; a press swaps the picture at once.
 */

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Frame = { name: string; kind: string; src: string; alt: string };
type Props = {
  frames?: Frame[];
  blur?: number;
  accent?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (index: number) => void;
};

const DIR = "/design/components/blur-frames/";
const FRAMES: Frame[] = [
  { name: "LAPWING", kind: "campaign", src: DIR + "cyclist.webp", alt: "A track cyclist panned at speed, the boards streaked" },
  { name: "NIGHTLINE", kind: "launch site", src: DIR + "train.webp", alt: "A train rushing through a station as streaks of light, one figure standing still" },
  { name: "KILN", kind: "identity", src: DIR + "wheel.webp", alt: "Hands shaping clay on a spinning wheel" },
];

export default function BlurFrames({ frames = FRAMES, blur = 24, accent = "#d83a16", autoplay = true, sound = true, onChange }: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const fid = `blf${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [idx, setIdx] = useState(0);
  const live = useRef({ frames, blur, autoplay, sound, idx, onChange });
  live.current = { frames, blur, autoplay, sound, idx, onChange };
  const go = useRef<(dir: 1 | -1, byHand: boolean) => void>(() => {});
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const img = el.querySelector<HTMLImageElement>(".blf-img")!, fe = el.querySelector<SVGFEGaussianBlurElement>("feGaussianBlur")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    live.current.frames.forEach((f) => { const im = new Image(); im.src = f.src; });
    const ptr = { x: 0, on: false };
    let b = 0, x = 0, T = 0, idle = 0, touched = -1e9;
    /* a change: the picture leaves in a streak (0.36 s), the next arrives (0.7 s) */
    let pass: { t: number; dir: 1 | -1; swapped: boolean } | null = null;
    go.current = (dir, byHand) => {
      const L = live.current, n = L.frames.length;
      if (n < 2) return;
      if (byHand) touched = performance.now();
      if (reduced.matches) { const next = (L.idx + dir + n) % n; setIdx(next); L.onChange?.(next); return; }
      if (pass) return;
      pass = { t: 0, dir, swapped: false };
      idle = 0;
      kick();
    };
    const paint = (bx: number, sx: number, o: number) => {
      fe.setAttribute("stdDeviation", `${Math.max(0, bx).toFixed(2)} 0`);
      img.style.transform = `translate3d(${sx.toFixed(3)}%,0,0) scale(1.14)`;
      img.style.opacity = o.toFixed(3);
      img.style.filter = bx > 0.15 ? `url(#${fid})` : "none";
    };
    let raf = 0, prev = 0, seen = true;
    const frame = (dt: number, now: number) => {
      const L = live.current, s = dt / 1000;
      T += s;
      if (pass) {
        pass.t += s;
        const OUT = 0.36, IN = 0.7;
        if (pass.t < OUT) {
          const k = Math.pow(pass.t / OUT, 2.2);
          paint(b + (L.blur * 1.5 - b) * k, x - pass.dir * 22 * k, 1 - Math.pow(k, 3));
        } else {
          if (!pass.swapped) {
            pass.swapped = true;
            const n = L.frames.length, next = (L.idx + pass.dir + n) % n;
            setIdx(next);
            L.onChange?.(next);
          }
          const k = Math.min(1, (pass.t - OUT) / IN), e = 1 - Math.pow(1 - k, 3.4);
          const restB = ptr.on ? 0 : L.blur * 0.09;
          paint(L.blur * 1.5 + (restB - L.blur * 1.5) * e, pass.dir * 22 * (1 - e), Math.min(1, k * 5));
          if (k >= 1) { b = restB; x = 0; pass = null; }
        }
        return;
      }
      /* at rest it is still passing a little; under the pointer it is sharp and follows the hand */
      const wantB = ptr.on ? 0 : L.blur * (0.09 + Math.sin(T * 0.9) * 0.03);
      const wantX = ptr.on ? -ptr.x * 4.2 : Math.sin(T * 0.55) * 1.3;
      b += (wantB - b) * Math.min(1, s * (ptr.on ? 7 : 2.2));
      x += (wantX - x) * Math.min(1, s * 5);
      paint(b, x, 1);
      if (L.autoplay && !ptr.on && now - touched > 6000) { idle += s; if (idle > 3.2) go.current(1, false); } else idle = 0;
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (reduced.matches) paint(0, 0, 1); else if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.on = true;
    };
    const leave = () => { ptr.on = false; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
    };
  }, [fid]);

  const tick = () => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      if (ac.state === "suspended") void ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(520, t); o.frequency.exponentialRampToValueAtTime(1700, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.04, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.07);
    } catch { /* no sound is fine */ }
  };
  const keys = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    tick();
    go.current(e.key === "ArrowRight" ? 1 : -1, true);
  };

  const n = frames.length, f = frames[Math.min(idx, n - 1)];
  const two = (v: number) => String(v).padStart(2, "0");
  return (
    <button ref={root} type="button" className="blf-frame" style={{ "--blf-red": accent } as CSSProperties} onClick={() => { tick(); go.current(1, true); }} onKeyDown={keys} aria-label={`${f.name}, ${f.kind}. Picture ${idx + 1} of ${n}. Press for the next.`}>
      <style>{css}</style>
      <span className="blf-cap" aria-hidden>
        <svg viewBox="0 0 12 12"><path d="M4.5 0h3v4.5H12v3H7.5V12h-3V7.5H0v-3h4.5z" /></svg>
        <b key={f.name}>{f.name}</b>
        <span key={f.kind}>/ {f.kind}</span>
        <em>{two(idx + 1)}<i> / {two(n)}</i></em>
      </span>
      <span className="blf-pic">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="blf-img" src={f.src} alt={f.alt} draggable={false} />
      </span>
      <svg width="0" height="0" aria-hidden className="blf-defs"><filter id={fid} x="-25%" y="0" width="150%" height="100%"><feGaussianBlur stdDeviation="0 0" /></filter></svg>
    </button>
  );
}

const css = `
.blf-frame,.blf-frame *,.blf-frame *::before,.blf-frame *::after{box-sizing:border-box}
.blf-frame :is(img,svg){display:block;max-width:none}
.blf-frame{position:relative;display:block;width:372px;margin:0;padding:0;border:0;border-radius:0;background:none;font:inherit;font-size:14px;line-height:1.3;letter-spacing:normal;text-transform:none;color:#0b0c10;text-align:left;appearance:none;-webkit-appearance:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.blf-frame:focus-visible{outline:2px solid var(--blf-red);outline-offset:4px}
.blf-cap{display:flex;align-items:center;gap:9px;height:27px;padding:0 9px;background:rgba(11,12,16,.06);font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:10.5px;line-height:1.3;letter-spacing:.03em;white-space:nowrap}
.blf-cap svg{width:10px;height:10px;fill:var(--blf-red);flex:none}
.blf-cap b{display:block;font-weight:500;animation:blf-in .5s cubic-bezier(.2,.9,.3,1) both}
.blf-cap>span{display:block;color:#55565a;animation:blf-in .5s .05s cubic-bezier(.2,.9,.3,1) both}
.blf-cap em{margin-left:auto;font-style:normal;font-variant-numeric:tabular-nums}
.blf-cap i{font-style:normal;color:#8a8b8f}
.blf-pic{position:relative;display:block;height:236px;overflow:hidden;background:#dcdcdb}
.blf-img{display:block;width:100%;height:100%;object-fit:cover;transform:scale(1.14);will-change:transform,filter;user-select:none}
.blf-defs{position:absolute}
.blf-frame:active .blf-pic{transform:scale(.992)}
.blf-pic{transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
@keyframes blf-in{from{opacity:0;transform:translateX(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.blf-cap b,.blf-cap>span{animation:none}.blf-pic{transition:none}}
`;
