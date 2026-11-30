"use client";
// Construct Design · flow-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=flow-card

/**
 * FLOW CARD
 *
 * A card filled with a slow river of blurred colour: soft bands (deep blue
 * through orange and amber by default) that bend and drift on their own, under
 * a fine grain. A glass chip, a title and two lines sit on top. Bring the
 * pointer in and the bands open round it; press and one ring of shifted colour
 * travels out from your finger.
 *
 * The river is drawn in code: a 52×50 canvas, one palette lookup per pixel,
 * thirty times a second, scaled up and blurred by CSS. It stops off screen.
 *
 *   <FlowCard />
 *   <FlowCard palette="rose" label="New circle" title="Sunday slow run" text="Eight kilometres at talking pace." speed={1.6} />
 *
 * Props
 *   palette   "dusk" | "rose" | "moss"                    "dusk"
 *   speed     how fast the river runs (0.4 – 3)           1.2
 *   label     the chip                                    "Insight"
 *   title     the headline                                "Three in a row"
 *   text      two lines under it                          "You have shown up three Thursdays running. …"
 *   autoplay  a ring now and then when left alone         true
 *   sound     a soft drop when you press                  true
 *
 * Keyboard: Tab to the card, Enter or Space sends a ring from its centre.
 * Reduced motion: the river holds one still frame; a press changes nothing.
 * DEMO: left alone, a ring starts by itself every few seconds (silently):
 * pass autoplay={false} to stop it.
 */

import { useCallback, useEffect, useRef, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Palette = "dusk" | "rose" | "moss";
type Props = {
  palette?: Palette;
  speed?: number;
  label?: string;
  title?: string;
  text?: string;
  autoplay?: boolean;
  sound?: boolean;
};

/* ----------------------------------------------------------- the river --
   Each pixel of a tiny buffer asks "how far along the river am I?" (a
   diagonal, pushed about by a few slow sines) and takes its colour from a
   looped palette. */
const RW = 52;
const RH = 50;
type Stop = [number, string];
const RIVERS: Record<Palette, Stop[]> = {
  dusk: [[0, "#f39c39"], [0.15, "#ee7a2b"], [0.29, "#dd6a4e"], [0.39, "#a37f83"], [0.5, "#2f7091"], [0.61, "#153f66"], [0.72, "#2a6c8d"], [0.81, "#93a39a"], [0.91, "#f5b250"], [1, "#f39c39"]],
  rose: [[0, "#f5aa80"], [0.17, "#ee7459"], [0.33, "#c9486a"], [0.5, "#6d2a55"], [0.62, "#391a40"], [0.74, "#7c3561"], [0.88, "#e98a70"], [1, "#f5aa80"]],
  moss: [[0, "#d9d49b"], [0.18, "#a9b85c"], [0.36, "#5d8a4a"], [0.52, "#1f4a3a"], [0.64, "#12322c"], [0.76, "#2f6a4c"], [0.9, "#c4c97e"], [1, "#d9d49b"]],
};
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function makeLut(stops: Stop[]): Uint8ClampedArray {
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const p = i / 255;
    let k = 0;
    while (k < stops.length - 2 && p > stops[k + 1][0]) k++;
    const a = stops[k], b = stops[k + 1];
    let f = clamp((p - a[0]) / (b[0] - a[0] || 1), 0, 1);
    f = f * f * (3 - 2 * f);
    const ca = hex(a[1]), cb = hex(b[1]);
    for (let c = 0; c < 3; c++) lut[i * 3 + c] = ca[c] + (cb[c] - ca[c]) * f;
  }
  return lut;
}
type Touch = { x: number; y: number; tx: number; ty: number; k: number; tk: number; now: number; rips: { x: number; y: number; t: number }[] };

export default function FlowCard({
  palette = "dusk",
  speed = 1.2,
  label = "Insight",
  title = "Three in a row",
  text = "You have shown up three Thursdays running. Regulars get the seat by the window.",
  autoplay = true,
  sound = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const touch = useRef<Touch>({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, k: 0, tk: 0, now: 0, rips: [] });
  const clock = useRef(7.3);
  const lastTouch = useRef(-1e9);
  const ctxA = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctxA.current?.close(), []);

  useEffect(() => {
    const el = root.current, cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const lut = makeLut(RIVERS[palette] ?? RIVERS.dusk);
    const img = ctx.createImageData(RW, RH);
    const px = img.data;
    const asp = RH / RW;
    const p = touch.current;
    const draw = (t: number) => {
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      p.k += (p.tk - p.k) * 0.09;
      p.rips = p.rips.filter((r) => p.now - r.t < 3);
      let o = 0;
      for (let j = 0; j < RH; j++) {
        const v0 = (j / (RH - 1)) * asp;
        for (let i = 0; i < RW; i++) {
          let u = i / (RW - 1), v = v0, ph = 0;
          if (p.k > 0.01) {
            // the pointer: the bands open round it
            const dx = u - p.x, dy = v - p.y * asp;
            const g = p.k * 0.8 * Math.exp(-(dx * dx + dy * dy) / 0.045);
            u -= dx * g;
            v -= dy * g;
          }
          for (const r of p.rips) {
            // a press: one ring of shifted colour travelling out
            const age = p.now - r.t;
            const w = Math.hypot(u - r.x, v - r.y * asp) - age * 0.5;
            ph += 0.2 * Math.exp(-(w * w) / 0.005) * Math.exp(-age * 1.3);
          }
          const qx = u + 0.17 * Math.sin(2.1 * v + t * 0.21) + 0.07 * Math.sin(4.3 * u - t * 0.13);
          const qy = v + 0.15 * Math.sin(1.7 * u - t * 0.17) + 0.06 * Math.sin(3.9 * v + t * 0.11);
          let f = 0.62 * qx - 0.84 * qy + 0.2 * Math.sin(2.4 * qx + 1.3 * qy + t * 0.09) + t * 0.03 + ph;
          f -= Math.floor(f);
          const c = ((f * 255) | 0) * 3;
          px[o++] = lut[c];
          px[o++] = lut[c + 1];
          px[o++] = lut[c + 2];
          px[o++] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    draw(clock.current);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, last = 0, acc = 0, seen = false, idle = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!last) last = now;
      acc += Math.min(0.05, (now - last) / 1000);
      last = now;
      if (acc < 1 / 31) return; // thirty frames a second is plenty for something this slow
      clock.current += acc * speed;
      p.now += acc;
      idle += acc;
      acc = 0;
      // DEMO: a ring by itself now and then, from a spot that wanders (remove with autoplay={false})
      if (autoplay && idle > 4.6 && performance.now() - lastTouch.current > 6000) {
        idle = 0;
        p.rips.push({ x: 0.5 + 0.3 * Math.sin(p.now * 0.7), y: 0.42 + 0.22 * Math.cos(p.now * 0.9), t: p.now });
      }
      draw(clock.current);
    };
    // only while it is on screen
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      cancelAnimationFrame(raf);
      last = 0;
      if (seen) raf = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [palette, speed, autoplay]);

  const drop = useCallback(() => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    if (!ctxA.current) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      ctxA.current = new AC();
    }
    const ac = ctxA.current;
    if (ac.state === "suspended") void ac.resume();
    const t0 = ac.currentTime;
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.045, t0 + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.06);
    g.connect(ac.destination);
    const o = ac.createOscillator();
    o.frequency.setValueAtTime(420, t0);
    o.frequency.exponentialRampToValueAtTime(190, t0 + 0.06);
    o.connect(g);
    o.start(t0);
    o.stop(t0 + 0.07);
  }, [sound]);

  const ring = (x: number, y: number) => {
    lastTouch.current = performance.now();
    touch.current.rips.push({ x, y, t: touch.current.now });
    drop();
  };
  const at = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };

  return (
    <div
      ref={root}
      className="flw"
      data-palette={palette}
      role="button"
      tabIndex={0}
      aria-label={`${label}: ${title}. ${text}`}
      onPointerMove={(e) => {
        const [x, y] = at(e);
        const p = touch.current;
        p.tx = x;
        p.ty = y;
        p.tk = e.pointerType === "mouse" || e.buttons ? 1 : 0;
      }}
      onPointerLeave={() => (touch.current.tk = 0)}
      onPointerDown={(e) => {
        const [x, y] = at(e);
        ring(x, y);
      }}
      onKeyDown={(e: RKeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        ring(0.5, 0.45);
      }}
    >
      <style>{css}</style>
      <canvas ref={canvas} className="flw-river" width={RW} height={RH} aria-hidden />
      <span className="flw-shade" aria-hidden />
      <span className="flw-grain" aria-hidden />
      <span className="flw-chip" aria-hidden>
        <svg viewBox="0 0 18 18" width="18" height="18">
          <path fill="currentColor" fillRule="evenodd" d="M9 1a8 8 0 1 1 0 16A8 8 0 0 1 9 1ZM5.2 9.4v3h1.7v-3H5.2Zm2.95-3.6v6.6h1.7V5.8h-1.7Zm2.95 2v4.6h1.7V7.8h-1.7Z" />
        </svg>
        <span>{label}</span>
      </span>
      <span className="flw-more" aria-hidden>
        <i /><i /><i />
      </span>
      <div className="flw-body" aria-hidden>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const css = `
.flw {
  --flw-soft: rgba(255,255,255,.88); --flw-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; display: block; width: 368px; height: 300px; border-radius: 40px; overflow: hidden; isolation: isolate;
  background: #153f66; color: #fff; font-family: inherit; text-align: left; cursor: pointer; touch-action: manipulation;
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.1); transform: translateZ(0); transition: transform .4s var(--flw-spring);
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
}
.flw[data-palette="rose"] { background: #6d2a55; }
.flw[data-palette="moss"] { background: #1f4a3a; }
.flw:active { transform: translateZ(0) scale(.985); }
.flw:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
:where(.flw) h3, :where(.flw) p { margin: 0; }

/* a tiny canvas, scaled up past the edges and blurred: that is the whole river */
.flw-river { position: absolute; left: -7%; top: -7%; width: 114%; height: 114%; max-width: none; filter: blur(9px) saturate(1.08); }
.flw-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(24,14,8,0) 40%, rgba(24,14,8,.4) 100%); }
.flw-grain { position: absolute; inset: 0; background: ${GRAIN}; mix-blend-mode: overlay; opacity: .34; pointer-events: none; }

/* the river under them is already smooth, so the glass needs no blur of its own: a white veil is the same picture */
.flw-chip { position: absolute; left: 16px; top: 16px; z-index: 2; height: 32px; padding: 0 13px 0 7px; border-radius: 16px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 500; letter-spacing: -.005em; white-space: nowrap; background: rgba(255,255,255,.2); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14); }
.flw-chip svg { display: block; flex: none; }
.flw-more { position: absolute; right: 16px; top: 16px; z-index: 2; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; gap: 3px; background: rgba(255,255,255,.2); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14); }
.flw-more i { width: 3.4px; height: 3.4px; border-radius: 50%; background: #fff; }

.flw-body { position: absolute; left: 17px; right: 17px; bottom: 24px; z-index: 2; pointer-events: none; }
.flw-body h3 { font-size: 28px; line-height: 33px; font-weight: 600; letter-spacing: -.025em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.flw-body p { margin-top: 5px; font-size: 16px; line-height: 21px; letter-spacing: -.005em; color: var(--flw-soft); text-wrap: pretty; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }

@media (prefers-reduced-motion: reduce) { .flw { transition: none; } }
`;
