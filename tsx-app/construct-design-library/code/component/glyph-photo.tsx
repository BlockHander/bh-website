"use client";
// Construct Design · glyph-photo. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glyph-photo

/**
 * GLYPH PHOTO
 *
 * A photograph set in type. A soft, blurred copy of the picture is the
 * ground; over it the bright parts are drawn as small monospace characters,
 * picked by brightness, so the subject is made of text and everything else
 * stays a haze of colour. A line is always being read: the characters under
 * it change as it moves down. The pointer is a lens: inside it the type
 * clears and the real photograph shows. The eye opens the lens over the
 * whole picture.
 *
 * One file, React only. The picture is a prop (any same-origin image with a
 * bright subject on a darker ground; it is read on a canvas, so an image
 * from another site needs CORS headers, otherwise only the haze shows).
 *
 *   <GlyphPhoto src="/photos/peach.webp" label="Market" />
 *
 * Props
 *   src      the photograph (square works best, subject in the upper part)   a peach
 *   label    the chip in the corner ("" hides it)                            "Market"
 *   lens     the lens radius in px                                           58
 *   ink      the colour of the characters                                    "#fffaf2"
 *   auto     the lens wanders by itself while nobody is there                true
 *   sound    a soft tick when the eye opens or closes                        true
 *
 * Keyboard: Tab to the picture and move the lens with the arrow keys; Tab to
 * the eye and press Space to see the whole photograph. Touch: drag the lens.
 * Reduced motion: the characters hold still and the lens only moves with you.
 * Off screen everything stops.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  src?: string;
  label?: string;
  lens?: number;
  ink?: string;
  auto?: boolean;
  sound?: boolean;
};

const W = 360;
const H = 264;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* --------------------------------------------------------------- glyphs --
   A photograph set in type. The picture is read at one sample per character
   cell; each cell gets a level from 0 (thin air, nothing drawn) to 1 (the
   brightest, warmest part of the subject), measured against the picture's
   own range so any photograph with a bright subject works. The level picks
   the character and how solid it is. Afterwards only the cells that change
   are redrawn: the rows a reading line passes over, and a few strays. */
const RAMP = ["·", ":", "-", "/", "=", "+", "*", "7", "3", "9"];
const CELL_W = 7;
const CELL_H = 9;
const GLYPH_FONT = '600 8.5px ui-monospace, "SF Mono", Menlo, monospace';
type Field = { cols: number; rows: number; lv: Float32Array; jit: Uint8Array };

function readField(img: HTMLImageElement, w: number, h: number, box: number, fy: number): Field | null {
  const cols = Math.floor(w / CELL_W);
  const rows = Math.floor(h / CELL_H);
  const c = document.createElement("canvas");
  c.width = cols;
  c.height = rows;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g || !img.naturalWidth) return null;
  // the picture covers a w × box area (object-fit: cover; fy 0 keeps its top, 1 its bottom); the type is the top h of it
  const s = Math.max(w / img.naturalWidth, box / img.naturalHeight);
  const sw = w / s;
  g.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - box / s) * fy, sw, h / s, 0, 0, cols, rows);
  let px: Uint8ClampedArray;
  try {
    px = g.getImageData(0, 0, cols, rows).data;
  } catch {
    return null; // a picture from another origin can't be read: the blurred ground stays
  }
  const n = cols * rows;
  const m = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = px[i * 4];
    const gr = px[i * 4 + 1];
    const b = px[i * 4 + 2];
    // brightness, pushed up where it is warm: a peach on blue cloth reads as subject, a pale sky doesn't
    m[i] = ((0.299 * r + 0.587 * gr + 0.114 * b) / 255) * 0.75 + Math.max(-0.4, (r - b) / 255) * 0.5;
  }
  const sorted = Float32Array.from(m).sort();
  const lo = sorted[Math.floor(n * 0.5)];
  const hi = sorted[Math.floor(n * 0.975)];
  const lv = new Float32Array(n);
  for (let i = 0; i < n; i++) lv[i] = clamp((m[i] - lo) / (hi - lo || 1), 0, 1);
  const jit = new Uint8Array(n);
  for (let i = 0; i < n; i++) jit[i] = (i * 7 + ((i / cols) | 0) * 13) % 3;
  return { cols, rows, lv, jit };
}

function drawCell(g: CanvasRenderingContext2D, f: Field, i: number, boost: number) {
  const x = (i % f.cols) * CELL_W;
  const y = ((i / f.cols) | 0) * CELL_H;
  g.clearRect(x, y, CELL_W, CELL_H);
  const v = f.lv[i];
  if (v < 0.07) return;
  const k = clamp(Math.round(v * (RAMP.length - 1)) + f.jit[i] - 1, 0, RAMP.length - 1);
  g.globalAlpha = Math.min(1, (0.22 + v * 0.72) * boost);
  g.fillText(RAMP[k], x + CELL_W / 2, y + CELL_H / 2 + 0.5);
}

function Glyphs({ src, w, h, box = h, fy = 0, ink = "#fffaf2", live, className }: { src: string; w: number; h: number; box?: number; fy?: number; ink?: string; live: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const field = useRef<Field | null>(null);
  const pen = useRef<CanvasRenderingContext2D | null>(null);

  // read the picture once and draw every cell
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    const g = cv.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = GLYPH_FONT;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = ink;
    pen.current = g;
    field.current = null;
    let dead = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (dead) return;
      const f = readField(img, w, h, box, fy);
      if (!f) return;
      field.current = f;
      for (let i = 0; i < f.lv.length; i++) drawCell(g, f, i, 1);
    };
    img.src = src;
    return () => {
      dead = true;
      img.onload = null;
    };
  }, [src, w, h, box, fy, ink]);

  // the reading line: about eleven times a second, and only the cells it touches
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      const f = field.current;
      const g = pen.current;
      if (!f || !g || document.hidden) return;
      const line = ((performance.now() / 5200) % 1.25) * f.rows;
      const at = Math.floor(line);
      for (let r = at - 2; r <= at + 1; r++) {
        if (r < 0 || r >= f.rows) continue;
        const boost = 1 + 0.55 * Math.max(0, 1 - Math.abs(r - line) / 1.5);
        for (let c = 0; c < f.cols; c++) {
          const i = r * f.cols + c;
          if (boost > 1) f.jit[i] = (Math.random() * 3) | 0;
          drawCell(g, f, i, boost);
        }
      }
      for (let k = 0; k < 22; k++) {
        const i = (Math.random() * f.lv.length) | 0;
        f.jit[i] = (Math.random() * 3) | 0;
        drawCell(g, f, i, 1);
      }
    }, 90);
    return () => window.clearInterval(id);
  }, [live]);

  return <canvas ref={ref} className={className} style={{ width: w, height: h }} aria-hidden />;
}

/* ---------------------------------------------------------------- sound --
   Tiny synthesized sounds. Silent until the first real gesture and whenever
   the page is muted (html[data-cd-mute="1"]). */
type Tone = { f: number; to?: number; d?: number; g?: number; at?: number; type?: OscillatorType };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (tones: Tone[], gesture: boolean) => {
      if (!enabled || !gesture || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of tones) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.045);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        const o = ac.createOscillator();
        o.type = s.type ?? "sine";
        o.frequency.setValueAtTime(s.f, t0);
        if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
        o.connect(g);
        o.start(t0);
        o.stop(t0 + d + 0.01);
      }
    },
    [enabled]
  );
}

/* ------------------------------------------------------------ component */
export default function GlyphPhoto({ src = "/design/components/glyph-photo/peach.webp", label = "Market", lens = 58, ink = "#fffaf2", auto = true, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [open, setOpen] = useState(false);
  const play = useSound(sound);
  // where the lens is, and where it is going
  const s = useRef({ x: W * 0.62, y: H * 0.5, r: 0, px: W / 2, py: H / 2, inside: false, keys: -1e9 });

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    const el = root.current;
    const io = el ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 }) : null;
    if (el && io) io.observe(el);
    return () => {
      mq.removeEventListener("change", set);
      io?.disconnect();
    };
  }, []);

  // one loop moves the lens: towards the pointer, or along a slow loop of its own
  useEffect(() => {
    const el = root.current;
    if (!el || !visible) return;
    let raf = 0;
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame);
      const v = s.current;
      const mine = v.inside || t - v.keys < 4000;
      let tx = v.px;
      let ty = v.py;
      let tr = open ? 460 : mine ? lens : 0;
      if (!mine && !open && auto && !reduced) {
        tx = W * (0.5 + 0.3 * Math.sin(t / 2700));
        ty = H * (0.46 + 0.22 * Math.sin(t / 1750 + 1.2));
        tr = lens * 0.86;
      }
      const k = reduced ? 1 : 0.11;
      v.x += (tx - v.x) * (mine ? Math.max(k, 0.3) : k);
      v.y += (ty - v.y) * (mine ? Math.max(k, 0.3) : k);
      v.r += (tr - v.r) * (reduced ? 1 : open || v.r > lens * 1.5 ? 0.09 : 0.16);
      el.style.setProperty("--gp-x", `${v.x.toFixed(1)}px`);
      el.style.setProperty("--gp-y", `${v.y.toFixed(1)}px`);
      el.style.setProperty("--gp-r", `${Math.max(0, v.r).toFixed(1)}px`);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [visible, open, lens, auto, reduced]);

  const at = (e: RPointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    const k = b.width / W || 1; // a gallery may draw the block scaled down
    s.current.px = clamp((e.clientX - b.left) / k, 0, W);
    s.current.py = clamp((e.clientY - b.top) / k, 0, H);
  };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const dx = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const dy = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!dx && !dy) return;
    e.preventDefault();
    const v = s.current;
    if (performance.now() - v.keys > 4000 && !v.inside) {
      v.px = v.x;
      v.py = v.y;
    }
    v.px = clamp(v.px + dx * 18, 0, W);
    v.py = clamp(v.py + dy * 18, 0, H);
    v.keys = performance.now();
  };
  const toggle = useCallback(() => {
    setOpen((o) => !o);
    play([{ f: 1300, to: 900, d: 0.035, g: 0.03 }], true);
  }, [play]);

  return (
    <div
      ref={root}
      className="gp"
      data-open={open}
      tabIndex={0}
      role="group"
      aria-label="A photograph set in type. Arrow keys move the lens that shows the photograph."
      onKeyDown={onKey}
      onPointerEnter={(e) => {
        s.current.inside = true;
        at(e);
      }}
      onPointerMove={at}
      onPointerDown={(e) => {
        s.current.inside = true;
        at(e);
      }}
      onPointerLeave={() => {
        s.current.inside = false;
      }}
    >
      <style>{css}</style>
      <img className="gp-soft" src={src} alt="" draggable={false} />
      <img className="gp-photo" src={src} alt="" draggable={false} />
      <span className="gp-type" aria-hidden>
        <Glyphs className="gp-glyphs" src={src} w={W} h={H} box={W} ink={ink} live={visible && !reduced && !open} />
      </span>
      <span className="gp-lens" aria-hidden />
      {label ? <span className="gp-chip">{label}</span> : null}
      <button type="button" className="gp-eye" aria-pressed={open} aria-label="Show the whole photograph" onClick={toggle}>
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
          <path d="M1.8 10S4.9 4.6 10 4.6 18.2 10 18.2 10 15.1 15.4 10 15.4 1.8 10 1.8 10Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="10" cy="10" r="2.5" fill="currentColor" />
        </svg>
      </button>
    </div>
  );
}

const css = `
.gp {
  --gp-x: 223px; --gp-y: 132px; --gp-r: 0px;
  --gp-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: ${W}px; height: ${H}px; border-radius: 42px; overflow: hidden; isolation: isolate;
  background: #3a3331; color: #fff; font-family: inherit; -webkit-font-smoothing: antialiased;
  box-shadow: 0 26px 46px -22px rgba(0,0,0,.7);
  touch-action: pan-y; user-select: none; -webkit-user-select: none; cursor: crosshair; outline: none;
}
.gp, .gp *, .gp *::before, .gp *::after { box-sizing: border-box; }
.gp:focus-visible { box-shadow: 0 0 0 2px #1b1b1c, 0 0 0 4px #f0a65e; }
.gp::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 5; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1.5px 0 rgba(255,255,255,.2); }
.gp img { display: block; -webkit-user-drag: none; }

/* the picture, three times: its soft shapes, the photograph itself (only inside the lens), and the type (only outside it) */
.gp-soft, .gp-photo { position: absolute; left: 0; top: 0; width: ${W}px; height: ${W}px; object-fit: cover; }
.gp-soft { filter: blur(7px) saturate(1.15); transform: scale(1.03); }
.gp-photo { -webkit-mask-image: radial-gradient(circle var(--gp-r) at var(--gp-x) var(--gp-y), #000 97%, transparent 100%); mask-image: radial-gradient(circle var(--gp-r) at var(--gp-x) var(--gp-y), #000 97%, transparent 100%); }
/* two masks, one inside the other: the type thins out towards the bottom, and has a hole where the lens is */
.gp-type { position: absolute; inset: 0; -webkit-mask-image: linear-gradient(180deg, #000 0, #000 68%, transparent 94%); mask-image: linear-gradient(180deg, #000 0, #000 68%, transparent 94%); }
.gp-glyphs { position: absolute; left: 0; top: 0; -webkit-mask-image: radial-gradient(circle var(--gp-r) at var(--gp-x) var(--gp-y), transparent 97%, #000 100%); mask-image: radial-gradient(circle var(--gp-r) at var(--gp-x) var(--gp-y), transparent 97%, #000 100%); }
.gp-lens {
  position: absolute; left: 0; top: 0; width: calc(var(--gp-r) * 2); height: calc(var(--gp-r) * 2); border-radius: 50%; pointer-events: none;
  transform: translate(calc(var(--gp-x) - var(--gp-r)), calc(var(--gp-y) - var(--gp-r)));
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.42), inset 0 2px 10px rgba(255,255,255,.14), 0 10px 26px -8px rgba(0,0,0,.45);
  transition: opacity 300ms ease;
}
.gp[data-open="true"] .gp-lens { opacity: 0; }

.gp-chip { position: absolute; z-index: 3; left: 20px; top: 20px; height: 34px; padding: 0 15px; display: flex; align-items: center; border-radius: 17px; background: rgba(32,40,48,.78); font-size: 12.5px; font-weight: 400; letter-spacing: .01em; color: rgba(255,255,255,.94); pointer-events: none; }
.gp-eye { position: absolute; z-index: 3; right: 20px; top: 20px; width: 34px; height: 34px; border: 0; padding: 0; margin: 0; border-radius: 50%; display: grid; place-items: center; background: rgba(32,40,48,.78); color: rgba(255,255,255,.9); cursor: pointer; -webkit-tap-highlight-color: transparent; transition: transform 380ms var(--gp-spring), background-color 200ms, color 200ms; }
.gp-eye::before { content: ""; position: absolute; inset: -6px; }
.gp-eye:active { transform: scale(.88); }
.gp-eye[aria-pressed="true"] { background: #fff; color: #1b1b1c; }
.gp-eye:focus-visible { outline: 2px solid #f0a65e; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .gp *, .gp *::after { transition-duration: 1ms !important; }
}
`;
