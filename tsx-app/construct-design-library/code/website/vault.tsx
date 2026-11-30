"use client";
// Construct Design · vault. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=vault

/**
 * VAULT · website hero
 *
 * The first screen of a trading platform for stocks and crypto, where the
 * market is a landscape at blue hour. The live price is the crest of a dark
 * ridge standing over still water; the present is a low sun sitting exactly
 * on the last price, so the light follows the market: it rim-lights the
 * crest (brightest near now, falling off into the past), glows through haze
 * and three farther ridges, and lays a glitter path on the water. Far ridges
 * are soft, a dark bank near the lens is out of focus, and the planes slide
 * apart a little under the pointer.
 *
 * It all works: point at the ridge for a crosshair with the exact price and
 * time, switch market or timeframe and the whole range morphs, and the order
 * ticket (a slab of smoked glass that rides the live price) fills an order
 * and sends a wave of light back down the ridge.
 *
 * One file, React only. No pictures: the scene is drawn in canvas and CSS.
 * Typefaces from Google Fonts (Red Hat Display + Red Hat Mono).
 *
 *   <Vault />
 *   <Vault market="ETH" accent="#8fdcff" cta="Start trading" />
 *
 * Props
 *   market     the market shown first: "BTC" | "ETH" | "NVDA" | "AAPL"   "BTC"
 *   brand      the wordmark                                              "Vault"
 *   cta        the main button                                           "Open an account"
 *   accent     the colour of the light (sun, crest, buy, gains)          "#ffc56b"
 *   sound      tiny synthesized ticks on trades, switches and the rail   true
 *   onCta      called when the main button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries recompose it for phones (the ticket docks at the
 * bottom, over the water). The scene pauses off screen. Reduced motion: the
 * scene is drawn once and holds still; switching still works, without the
 * morph. Sound stays silent before any gesture and when
 * document.documentElement.dataset.cdMute === "1".
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type MarketKey = "BTC" | "ETH" | "NVDA" | "AAPL";
type Props = {
  market?: MarketKey;
  brand?: string;
  cta?: string;
  accent?: string;
  sound?: boolean;
  onCta?: () => void;
};

type Market = { key: MarketKey; pair: string; name: string; price: number; change: number; vol: number; unit: string; glyph: string };
const MARKETS: Market[] = [
  { key: "BTC", pair: "BTC / USD", name: "Bitcoin", price: 97412.38, change: 2.41, vol: 0.0009, unit: "BTC", glyph: "₿" },
  { key: "ETH", pair: "ETH / USD", name: "Ether", price: 3412.56, change: 1.12, vol: 0.0012, unit: "ETH", glyph: "Ξ" },
  { key: "NVDA", pair: "NVDA", name: "NVIDIA · Nasdaq", price: 182.44, change: -0.62, vol: 0.0007, unit: "NVDA", glyph: "N" },
  { key: "AAPL", pair: "AAPL", name: "Apple · Nasdaq", price: 228.17, change: 0.38, vol: 0.0005, unit: "AAPL", glyph: "A" },
];
const FRAMES = ["1H", "1D", "1W", "1M", "1Y"] as const;
type Frame = (typeof FRAMES)[number];
const FRAME_LABELS: Record<Frame, string[]> = {
  "1H": ["14:20", "14:35", "14:50", "15:05"],
  "1D": ["09:30", "12:00", "14:30", "17:00"],
  "1W": ["Tue", "Wed", "Thu", "Fri"],
  "1M": ["21 Oct", "28 Oct", "4 Nov", "11 Nov"],
  "1Y": ["Feb", "May", "Aug", "Nov"],
};
const N = 150; // points on the live ridge
const FAR = 96; // points on each far ridge
const EXT = 14; // points on the slope that runs from the last price down to the water
const BALANCE = 12480;
const FEE = 0.0008;

/* ---------------------------------------------------------------- data */
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function series(m: Market, frame: Frame) {
  const fi = FRAMES.indexOf(frame);
  const r = rng(m.price * 100 + fi * 7919);
  const span = [0.006, 0.024, 0.06, 0.12, 0.34][fi] * (m.key === "BTC" || m.key === "ETH" ? 1.4 : 1);
  const dir = fi === 1 ? m.change / 100 : (r() - 0.35) * span;
  const start = m.price / (1 + dir);
  const out: number[] = [];
  const vols: number[] = [];
  let p = start;
  let v = 0;
  for (let i = 0; i < N; i++) {
    v = v * 0.86 + (r() - 0.5) * span * 0.11;
    p = p * (1 + v * 0.18 + (r() - 0.5) * span * 0.035);
    out.push(p);
    vols.push(0.25 + Math.pow(r(), 2.2) * 0.75);
  }
  const fix = m.price - out[N - 1];
  for (let i = 0; i < N; i++) out[i] += (fix * i) / (N - 1);
  return { values: out, vols };
}
// A far ridge: the same market on a longer timeframe, smoothed, 0..1. The landscape is the market's own history.
function ridge(m: Market, frame: Frame, layer: number) {
  const fi = FRAMES.indexOf(frame);
  const { values } = series(m, FRAMES[(fi + layer + 1) % FRAMES.length]);
  const win = 1 + layer * 2;
  const out: number[] = [];
  let lo = Infinity;
  let hi = -Infinity;
  for (let i = 0; i < FAR; i++) {
    const c = Math.round((i / (FAR - 1)) * (N - 1));
    let sum = 0;
    for (let k = -win; k <= win; k++) sum += values[Math.max(0, Math.min(N - 1, c + k))];
    const v = sum / (win * 2 + 1);
    out.push(v);
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }
  const norm = out.map((v) => (v - lo) / (hi - lo || 1));
  return layer % 2 ? norm.reverse() : norm;
}
const fmt = (n: number, d = 2) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });

/* ---------------------------------------------------------------- sound */
let audio: AudioContext | null = null;
function tick(freq: number, dur = 0.035, gain = 0.035) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    audio = audio || new AC();
    const t = audio.currentTime;
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.7, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(audio.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  } catch {
    /* no audio, no problem */
  }
}

/* ---------------------------------------------------------------- rolling digits */
function Rolling({ value }: { value: string }) {
  return (
    <span className="vt-roll" aria-hidden>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="vt-digit">
            <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>0123456789</span>
          </span>
        ) : (
          <span key={i} className="vt-sep">
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

export default function Vault({ market = "BTC", brand = "Vault", cta = "Open an account", accent = "#ffc56b", sound = true, onCta }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const farCanvas = useRef<HTMLCanvasElement>(null);
  const nearCanvas = useRef<HTMLCanvasElement>(null);
  const plot = useRef<HTMLDivElement>(null);
  const ticket = useRef<HTMLElement>(null);
  const [mk, setMk] = useState<MarketKey>(market);
  const [frame, setFrame] = useState<Frame>("1D");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState(2500);
  const [live, setLive] = useState(() => MARKETS.find((m) => m.key === market)?.price ?? MARKETS[0].price);
  const [dirUp, setDirUp] = useState(true);
  const [filled, setFilled] = useState<null | { price: number; ms: string; qty: number }>(null);
  const m = MARKETS.find((x) => x.key === mk) ?? MARKETS[0];

  useEffect(() => setMk(market), [market]);

  // Everything the canvas loop reads lives in one mutable object, so React never re-renders per frame.
  const S = useRef({
    from: [] as number[],
    to: [] as number[],
    vols: [] as number[],
    farFrom: [] as number[][],
    farTo: [] as number[][],
    morph: 1,
    head: 0,
    target: 0,
    u: 0,
    lo: 0,
    hi: 1,
    flo: 0,
    fhi: 1,
    vol: 0.001,
    px: -1,
    py: -1,
    tpx: 0,
    tpy: 0,
    ppx: 0,
    ppy: 0,
    flash: 0,
    accent,
    frame: "1D" as Frame,
    ty: 0,
    still: false,
    draw: () => {},
    drawFar: () => {},
  });
  S.current.accent = accent;

  // A new market or timeframe: the ridge (and the range behind it) morphs from the old shape to the new one.
  useEffect(() => {
    const s = S.current;
    const { values, vols } = series(m, frame);
    const had = s.to.length > 0;
    // Morph in screen space: the old line keeps its own scale, the new one gets its own.
    s.from = had ? s.to.slice() : values;
    s.flo = s.lo;
    s.fhi = s.hi;
    s.to = values;
    s.vols = vols;
    const far = [0, 1, 2].map((j) => ridge(m, frame, j));
    s.farFrom = had ? s.farTo : far;
    s.farTo = far;
    s.morph = had && !s.still ? 0 : 1;
    s.head = values[N - 1];
    s.target = values[N - 1];
    s.frame = frame;
    s.vol = m.vol;
    const lo = Math.min(...values);
    const hi = Math.max(...values);
    const pad = (hi - lo) * 0.14;
    s.lo = lo - pad;
    s.hi = hi + pad;
    if (!had) {
      s.flo = s.lo;
      s.fhi = s.hi;
    }
    setLive(values[N - 1]);
    s.drawFar();
    s.draw();
  }, [m, frame]);

  useEffect(() => {
    S.current.drawFar();
    S.current.draw();
  }, [accent]);

  /* ------------------------------------------------------------ the scene */
  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    const fcv = farCanvas.current;
    const ncv = nearCanvas.current;
    const box = plot.current;
    if (!el || !cv || !fcv || !ncv || !box) return;
    const ctx = cv.getContext("2d");
    const fx = fcv.getContext("2d");
    const nx = ncv.getContext("2d");
    if (!ctx || !fx || !nx) return;
    const s = S.current;
    s.still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let dpr = 1;
    let P = { x: 0, y: 0, w: 1, h: 1, head: 0.7 };
    const FPAD = 40; // the far canvas is wider than the screen, so it can slide under the pointer
    const ys = new Float32Array(N + EXT);
    const xs = new Float32Array(N + EXT);

    // Dust in the light, near the lens (out of focus through a CSS blur).
    const dustRand = rng(4417);
    const dust = Array.from({ length: 34 }, () => ({
      x: dustRand(),
      y: dustRand(),
      r: 1.2 + dustRand() * dustRand() * 9,
      v: 0.004 + dustRand() * 0.012,
      ph: dustRand() * 6.28,
    }));

    const measure = () => {
      const r = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      // The gallery shows the hero inside a scaled stage: work in layout pixels.
      const k = r.width / el.offsetWidth || 1;
      W = el.offsetWidth;
      H = el.offsetHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      fcv.width = Math.round(W + FPAD * 2);
      fcv.height = Math.round(H);
      ncv.width = Math.round(W / 2);
      ncv.height = Math.round(H / 2);
      const head = parseFloat(getComputedStyle(box).getPropertyValue("--vt-head")) || 0.7;
      P = { x: (b.left - r.left) / k, y: (b.top - r.top) / k, w: b.width / k, h: b.height / k, head };
      drawFar();
      draw();
    };

    /* The far range: three ridges in haze, farthest first. Redrawn only when the market changes. */
    const drawFar = () => {
      if (!s.farTo.length || !W) return;
      const FW = W + FPAD * 2;
      fx.setTransform(1, 0, 0, 1, 0, 0);
      fx.clearRect(0, 0, FW, H);
      const floor = P.y + P.h;
      const e = ease(s.morph);
      const [lr, lg, lb] = rgb(s.accent);
      const LAYERS = [
        { lo: 0.5, hi: 1.12, c: [10, 27, 36], a: 0.96 },
        { lo: 0.78, hi: 1.34, c: [22, 54, 68], a: 0.7 },
        { lo: 1.02, hi: 1.56, c: [44, 88, 106], a: 0.42 },
      ];
      for (let j = 2; j >= 0; j--) {
        const L = LAYERS[j];
        const to = s.farTo[j];
        const from = s.farFrom[j] ?? to;
        const top = floor - P.h * L.hi;
        const fy: number[] = [];
        fx.beginPath();
        for (let i = 0; i < FAR; i++) {
          const k = i / (FAR - 1);
          const v = from[i] + (to[i] - from[i]) * e;
          // The range climbs toward the right, away from the words.
          const env = 0.74 + 0.26 * k * k * (3 - 2 * k);
          const y = floor - P.h * (L.lo + (L.hi - L.lo) * v) * env;
          fy.push(y);
          if (i) fx.lineTo(k * FW, y);
          else fx.moveTo(0, y);
        }
        fx.lineTo(FW, floor);
        fx.lineTo(0, floor);
        fx.closePath();
        // Haze: each ridge is densest at its crest and dissolves toward its foot.
        const g = fx.createLinearGradient(0, top, 0, floor);
        g.addColorStop(0, `rgba(${L.c[0]},${L.c[1]},${L.c[2]},${L.a})`);
        g.addColorStop(1, `rgba(${L.c[0]},${L.c[1]},${L.c[2]},${L.a * 0.38})`);
        fx.fillStyle = g;
        fx.fill();
        fx.lineWidth = 1;
        fx.strokeStyle = `rgba(${lr},${lg},${lb},${0.07 + j * 0.04})`;
        fx.stroke();
        // its reflection in the water, squashed by the low angle
        fx.beginPath();
        fx.moveTo(0, floor);
        for (let i = 0; i < FAR; i++) fx.lineTo((i / (FAR - 1)) * FW, floor + (floor - fy[i]) * 0.26);
        fx.lineTo(FW, floor);
        fx.closePath();
        fx.fillStyle = `rgba(${L.c[0]},${L.c[1]},${L.c[2]},${L.a * 0.34})`;
        fx.fill();
      }
    };
    s.drawFar = drawFar;

    const draw = () => {
      if (!s.to.length || !W) return;
      const t = performance.now() / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const [lr, lg, lb] = rgb(s.accent);
      const light = (a: number) => `rgba(${lr},${lg},${lb},${a.toFixed(3)})`;
      const phone = W < 600;
      const floor = P.y + P.h;
      const span = P.w * P.head;
      const headX = P.x + span;
      const dx = span / (N - 1.6);
      // Visible values: committed points slide left by u, the head sits at headX.
      const vals = s.to;
      let lo = Infinity;
      let hi = -Infinity;
      for (let i = 0; i < N; i++) {
        const v = i === N - 1 ? s.head : vals[i];
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
      const pad = (hi - lo) * 0.14 || hi * 0.002;
      s.lo += (lo - pad - s.lo) * (s.still ? 1 : 0.08);
      s.hi += (hi + pad - s.hi) * (s.still ? 1 : 0.08);
      const e = ease(s.morph);
      for (let i = 0; i < N; i++) {
        const v = i === N - 1 ? s.head : vals[i];
        const yt = P.y + P.h - ((v - s.lo) / (s.hi - s.lo)) * P.h;
        // y of point i, morphing from the old line (on its old scale) to the new one.
        if (e >= 1) ys[i] = yt;
        else {
          const f = s.from[i] ?? v;
          const yf = P.y + P.h - ((f - s.flo) / (s.fhi - s.flo)) * P.h;
          ys[i] = yf + (yt - yf) * e;
        }
        xs[i] = i === N - 1 ? headX : headX - (N - 2 - i + s.u) * dx;
      }
      const hy = ys[N - 1];
      const flashK = s.flash;
      // Past the last price the land falls away to the water: a slope with no crest line, dissolving into the light.
      const ext = Math.max(40, Math.min((floor - hy) * 1.15, P.w * (phone ? 0.2 : 0.17)));
      for (let k = 1; k <= EXT; k++) {
        const q = k / EXT;
        xs[N - 1 + k] = headX + ext * q;
        ys[N - 1 + k] = hy + (floor - hy) * q * q * (3 - 2 * q);
      }
      const M = N + EXT;
      const cut = span / (span + ext); // where "now" sits along the whole landform

      // ---- the water: darker than the sky, with the light the sun lays on it
      const wg = ctx.createLinearGradient(0, floor, 0, H);
      wg.addColorStop(0, "rgba(4,9,12,.3)");
      wg.addColorStop(0.5, "rgba(3,6,9,.7)");
      wg.addColorStop(1, "rgba(2,4,6,.94)");
      ctx.fillStyle = wg;
      ctx.fillRect(0, floor, W, H - floor);
      ctx.globalCompositeOperation = "lighter";
      // a pool of light under the sun (an ellipse, flattened by the angle of the water)
      ctx.save();
      ctx.translate(headX, floor);
      ctx.scale(1, 0.22);
      const pool = ctx.createRadialGradient(0, 0, 0, 0, 0, P.w * 0.42);
      pool.addColorStop(0, light(0.34 + flashK * 0.3));
      pool.addColorStop(0.3, light(0.11));
      pool.addColorStop(1, light(0));
      ctx.fillStyle = pool;
      ctx.fillRect(-P.w * 0.5, 0, P.w, (H - floor) / 0.22);
      ctx.restore();
      // the glitter path: short strokes of light that widen toward the lens and shimmer
      const depth = H - floor;
      for (let k = 0; k < 44; k++) {
        const q = k / 43;
        const h1 = Math.sin(k * 12.9898) * 43758.5453;
        const jit = h1 - Math.floor(h1); // a fixed scatter per stroke
        const gy = floor + 2 + Math.pow(q, 1.7) * depth * 0.9 + jit * 3;
        const wob = s.still ? 0.7 : 0.5 + 0.5 * Math.sin(t * (0.9 + jit * 1.6) + k * 1.9);
        const gw = (3 + q * 58 * (0.35 + jit * 0.65)) * (0.4 + 0.6 * wob);
        const gx = headX + (jit - 0.5) * (4 + q * 46) + (s.still ? 0 : Math.sin(t * 0.5 + k * 2.3) * (1 + q * 5));
        ctx.fillStyle = light((0.5 * Math.pow(1 - q, 1.5) + 0.02) * (0.45 + 0.55 * wob));
        ctx.fillRect(gx - gw / 2, gy, gw, 1 + q * 1.2);
      }
      ctx.globalCompositeOperation = "source-over";

      // the ridge mirrored in the water (compressed, darker), and volume hanging under the waterline
      ctx.beginPath();
      ctx.moveTo(xs[0], floor);
      for (let i = 0; i < M; i++) ctx.lineTo(xs[i], floor + (floor - ys[i]) * 0.3);
      ctx.closePath();
      const mg = ctx.createLinearGradient(headX - span, 0, headX + ext, 0);
      mg.addColorStop(0, "rgba(1,3,5,.5)");
      mg.addColorStop(cut * 0.8, "rgba(1,3,5,.4)");
      mg.addColorStop(cut, "rgba(1,3,5,.12)");
      mg.addColorStop(1, "rgba(1,3,5,0)");
      ctx.fillStyle = mg;
      ctx.fill();
      for (let i = 0; i < N - 1; i++) {
        const x = xs[i];
        if (x < -4) continue;
        const vh = (s.vols[i] ?? 0.3) * Math.min(depth * 0.2, 24);
        const near = Math.exp(-((headX - x) / span) * 3);
        ctx.fillStyle = light(0.07 + near * 0.2);
        ctx.fillRect(x - dx * 0.3, floor + 2, Math.max(1, dx * 0.6), vh);
      }

      // ---- the ridge: an opaque face (it hides the sun behind it), washed out by the light at "now"
      const face = () => {
        ctx.beginPath();
        ctx.moveTo(xs[0], ys[0]);
        for (let i = 1; i < M; i++) ctx.lineTo(xs[i], ys[i]);
        ctx.lineTo(xs[0], floor);
        ctx.closePath();
      };
      face();
      const fg = ctx.createLinearGradient(headX - span, 0, headX + ext, 0);
      fg.addColorStop(0, "rgba(4,10,14,1)");
      fg.addColorStop(cut * 0.82, "rgba(6,14,19,1)");
      fg.addColorStop(cut, "rgba(12,22,26,.96)");
      fg.addColorStop(cut + (1 - cut) * 0.55, "rgba(24,34,36,.7)");
      fg.addColorStop(1, "rgba(30,40,40,.2)");
      ctx.fillStyle = fg;
      ctx.fill();
      ctx.save();
      face();
      ctx.clip();
      ctx.globalCompositeOperation = "lighter";
      // light grazing the face from the sun
      const lit = ctx.createRadialGradient(headX, hy, 0, headX, hy, P.w * 0.36);
      lit.addColorStop(0, light(0.3 + flashK * 0.25));
      lit.addColorStop(0.35, light(0.09));
      lit.addColorStop(1, light(0));
      ctx.fillStyle = lit;
      ctx.fillRect(headX - P.w * 0.4, P.y - 20, P.w * 0.4 + ext, P.h + 40);
      // strata: the crest repeated down the slope, converging on the waterline, so the face reads as land
      const sg = ctx.createLinearGradient(headX - span, 0, headX + ext, 0);
      sg.addColorStop(0, "rgba(150,190,205,.04)");
      sg.addColorStop(cut * 0.55, light(0.07));
      sg.addColorStop(cut, light(0.36));
      sg.addColorStop(1, light(0.1));
      ctx.strokeStyle = sg;
      ctx.lineWidth = 1;
      for (let k = 1; k <= 6; k++) {
        const q = Math.pow(k / 7, 1.35);
        ctx.globalAlpha = 1 - k / 8;
        ctx.beginPath();
        for (let i = 0; i < M; i += 1) {
          const y = ys[i] + (floor - ys[i]) * q;
          if (i) ctx.lineTo(xs[i], y);
          else ctx.moveTo(xs[i], y);
        }
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();

      // the waterline
      const hl = ctx.createLinearGradient(0, 0, W, 0);
      const hk = Math.max(0.02, Math.min(0.98, headX / W));
      hl.addColorStop(0, "rgba(170,205,220,.05)");
      hl.addColorStop(Math.max(0, hk - 0.22), "rgba(170,205,220,.09)");
      hl.addColorStop(hk, light(0.7));
      hl.addColorStop(Math.min(1, hk + 0.22), "rgba(170,205,220,.09)");
      hl.addColorStop(1, "rgba(170,205,220,.05)");
      ctx.fillStyle = hl;
      ctx.fillRect(0, Math.round(floor), W, 1);

      // ---- the crest: rim light from the sun. Bright near now, dim in the past; slopes facing the sun catch more.
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.globalCompositeOperation = "lighter";
      for (const [w, a, tail] of [
        [18, 0.07, 60],
        [7, 0.16, 44],
      ] as const) {
        ctx.beginPath();
        ctx.moveTo(xs[N - tail], ys[N - tail]);
        for (let i = N - tail + 1; i < N; i++) ctx.lineTo(xs[i], ys[i]);
        const bg = ctx.createLinearGradient(xs[N - tail], 0, headX, 0);
        bg.addColorStop(0, light(0));
        bg.addColorStop(1, light(a + flashK * 0.1));
        ctx.strokeStyle = bg;
        ctx.lineWidth = w;
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      for (let i = 1; i < N; i++) {
        const x1 = xs[i];
        if (x1 < -2) continue;
        const x0 = xs[i - 1];
        const d = Math.max(0, (headX - x1) / span);
        let I = 0.16 + 0.84 * Math.exp(-d * 3.1);
        const slope = (ys[i] - ys[i - 1]) / Math.max(1, x1 - x0);
        I *= 0.74 + 0.26 * Math.max(-1, Math.min(1, slope * 1.4));
        // an order just filled: a wave of light runs back down the ridge
        if (flashK > 0) I += Math.max(0, 1 - Math.abs(d - (1 - flashK) * 1.15) * 7) * flashK;
        const k = Math.max(0, Math.min(1, I));
        const hot = Math.max(0, k - 0.72) / 0.28; // white-hot close to the sun
        const cr = 168 + (lr - 168) * k + (255 - lr) * hot * 0.7;
        const cg = 196 + (lg - 196) * k + (255 - lg) * hot * 0.7;
        const cb = 210 + (lb - 210) * k + (255 - lb) * hot * 0.7;
        ctx.strokeStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${(0.34 + 0.66 * k).toFixed(3)})`;
        ctx.lineWidth = 1.15 + k * 1.25;
        ctx.beginPath();
        ctx.moveTo(x0, ys[i - 1]);
        ctx.lineTo(x1, ys[i]);
        ctx.stroke();
      }

      // ---- the sun on the last price: bloom over the edge of the ridge
      ctx.globalCompositeOperation = "lighter";
      const breathe = s.still ? 0 : Math.sin(t * 1.7) * 0.5 + 0.5;
      const br = 96 + breathe * 14 + flashK * 120;
      const bloom = ctx.createRadialGradient(headX, hy, 0, headX, hy, br);
      bloom.addColorStop(0, "rgba(255,255,255,.95)");
      bloom.addColorStop(0.07, light(0.9));
      bloom.addColorStop(0.3, light(0.24 + flashK * 0.2));
      bloom.addColorStop(1, light(0));
      ctx.fillStyle = bloom;
      ctx.fillRect(headX - br, hy - br, br * 2, br * 2);
      // a thin anamorphic streak through it
      const st = ctx.createLinearGradient(headX - 190, 0, headX + 190, 0);
      st.addColorStop(0, light(0));
      st.addColorStop(0.5, light(0.5));
      st.addColorStop(1, light(0));
      ctx.fillStyle = st;
      ctx.fillRect(headX - 190, hy - 0.75, 380, 1.5);
      ctx.globalCompositeOperation = "source-over";

      // ---- price scale: ticks and labels at the edge, no grid across the picture
      ctx.font = `500 11px "Red Hat Mono", ui-monospace, monospace`;
      ctx.textBaseline = "middle";
      const steps = 4;
      for (let k = 0; k <= steps; k++) {
        const gy = P.y + (P.h * k) / steps;
        const v = s.hi - ((s.hi - s.lo) * k) / steps;
        ctx.fillStyle = "rgba(214,228,236,.2)";
        // Phones keep the scale on the left, clear of the live tag.
        if (phone) ctx.fillRect(0, Math.round(gy), 10, 1);
        else ctx.fillRect(W - 12, Math.round(gy), 12, 1);
        if (k === steps) continue;
        ctx.fillStyle = "rgba(214,228,236,.46)";
        ctx.textAlign = phone ? "left" : "right";
        ctx.fillText(fmt(v, v > 1000 ? 0 : 2), phone ? 16 : W - 20, gy);
      }

      // live price: a dashed line from the sun to the scale, its tag on the edge
      ctx.setLineDash([2, 5]);
      ctx.strokeStyle = light(0.5);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(headX + 14, Math.round(hy) + 0.5);
      ctx.lineTo(W, Math.round(hy) + 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
      const tag = fmt(s.head, 2);
      ctx.font = `600 11.5px "Red Hat Mono", ui-monospace, monospace`;
      const tw = ctx.measureText(tag).width + 16;
      ctx.fillStyle = s.accent;
      roundRect(ctx, W - tw - 12, hy - 11, tw, 22, 6);
      ctx.fill();
      ctx.fillStyle = "#0b0d0c";
      ctx.textAlign = "right";
      ctx.fillText(tag, W - 20, hy + 0.5);

      // the head itself: a ring that breathes out
      const pulse = s.still ? 0 : (t % 2.2) / 2.2;
      ctx.beginPath();
      ctx.arc(headX, hy, 5 + pulse * 20, 0, Math.PI * 2);
      ctx.strokeStyle = light(0.55 * (1 - pulse));
      ctx.lineWidth = 1.25;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(headX, hy, 3.4, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();

      // ---- crosshair
      if (s.px >= P.x && s.px <= headX && s.py >= P.y - 40 && s.py <= floor + 30) {
        let best = 0;
        let bd = Infinity;
        for (let i = 0; i < N; i++) {
          const d = Math.abs(xs[i] - s.px);
          if (d < bd) {
            bd = d;
            best = i;
          }
        }
        const cx = xs[best];
        const cy = ys[best];
        const cg = ctx.createLinearGradient(0, P.y - 12, 0, floor);
        cg.addColorStop(0, "rgba(255,255,255,0)");
        cg.addColorStop(0.12, "rgba(255,255,255,.5)");
        cg.addColorStop(1, "rgba(255,255,255,.12)");
        ctx.fillStyle = cg;
        ctx.fillRect(Math.round(cx), P.y - 12, 1, floor - P.y + 12);
        ctx.globalCompositeOperation = "lighter";
        const pg = ctx.createRadialGradient(cx, cy, 0, cx, cy, 34);
        pg.addColorStop(0, "rgba(215,235,245,.5)");
        pg.addColorStop(1, "rgba(215,235,245,0)");
        ctx.fillStyle = pg;
        ctx.fillRect(cx - 34, cy - 34, 68, 68);
        ctx.globalCompositeOperation = "source-over";
        ctx.beginPath();
        ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        const label = fmt(best === N - 1 ? s.head : vals[best], 2);
        const when = timeAt(s.frame, best);
        ctx.font = `600 12px "Red Hat Mono", ui-monospace, monospace`;
        const lw = Math.max(ctx.measureText(label).width, ctx.measureText(when).width) + 22;
        const lx = Math.min(Math.max(cx - lw / 2, 8), W - lw - 8);
        const ly = Math.max(P.y - 62, cy - 74);
        ctx.fillStyle = "rgba(9,15,19,.86)";
        roundRect(ctx, lx, ly, lw, 42, 9);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,.16)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.textAlign = "left";
        ctx.fillStyle = "#f2f6f8";
        ctx.fillText(label, lx + 11, ly + 14);
        ctx.font = `500 11px "Red Hat Mono", ui-monospace, monospace`;
        ctx.fillStyle = "rgba(214,228,236,.6)";
        ctx.fillText(when, lx + 11, ly + 30);
      }

      // ---- dust near the lens, brightest where it drifts through the light
      const nw = ncv.width;
      const nh = ncv.height;
      nx.clearRect(0, 0, nw, nh);
      for (const p of dust) {
        const x = ((p.x + (s.still ? 0 : t * p.v)) % 1) * nw;
        const y = (((p.y - (s.still ? 0 : t * p.v * 0.35)) % 1) + 1) % 1 * nh;
        const dd = Math.hypot(x * 2 - headX, y * 2 - hy) / (W * 0.5);
        const a = (0.05 + 0.5 * Math.exp(-dd * 2.6)) * (0.6 + 0.4 * Math.sin(t * 0.8 + p.ph));
        nx.beginPath();
        nx.arc(x, y, p.r / 2, 0, Math.PI * 2);
        nx.fillStyle = light(Math.max(0, a) * (p.r > 5 ? 0.5 : 1));
        nx.fill();
      }

      // the sun and the ticket follow the live price; the planes slide apart under the pointer
      el.style.setProperty("--vt-sx", `${headX.toFixed(1)}px`);
      el.style.setProperty("--vt-sy", `${hy.toFixed(1)}px`);
      el.style.setProperty("--vt-px", s.ppx.toFixed(3));
      el.style.setProperty("--vt-py", s.ppy.toFixed(3));
      const tk = ticket.current;
      if (tk) {
        const th = tk.offsetHeight;
        const want = Math.min(Math.max(hy - th * 0.32, 92), H - th - 84);
        s.ty += (want - s.ty) * (s.still || !s.ty ? 1 : 0.12);
        el.style.setProperty("--vt-ty", `${(s.ty - H * 0.4).toFixed(1)}px`);
        // 68px to the right of the last price, and never off the screen
        el.style.setProperty("--vt-hx", `${Math.min(headX + 68, W - tk.offsetWidth - 24).toFixed(1)}px`);
        // where the sun sits against the glass, so its left edge catches the light at the right height
        el.style.setProperty("--vt-edge", `${Math.max(6, Math.min(94, ((hy - s.ty) / th) * 100)).toFixed(1)}%`);
      }
    };
    s.draw = draw;

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let sinceTick = 0;
    let sinceCommit = 0;
    let farDirty = false;
    const COMMIT = 2.4;
    const frameFn = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (s.morph < 1) {
        s.morph = Math.min(1, s.morph + dt / 0.85);
        farDirty = true;
      }
      if (s.flash > 0) s.flash = Math.max(0, s.flash - dt / 1.1);
      sinceTick += dt;
      sinceCommit += dt;
      if (sinceTick > 0.55) {
        sinceTick = 0;
        const step = (Math.random() - 0.48) * s.vol * 1.8 * s.head;
        s.target = s.head + step;
      }
      s.head += (s.target - s.head) * 0.12;
      s.ppx += (s.tpx - s.ppx) * 0.05;
      s.ppy += (s.tpy - s.ppy) * 0.05;
      s.u = Math.min(1, sinceCommit / COMMIT);
      if (sinceCommit >= COMMIT) {
        sinceCommit = 0;
        s.u = 0;
        s.from = s.from.slice(1).concat(s.head);
        s.to = s.to.slice(1).concat(s.head);
        s.vols = s.vols.slice(1).concat(0.25 + Math.random() * 0.75);
      }
      s.to[N - 1] = s.head;
      if (s.morph >= 1) s.from[N - 1] = s.head;
      if (farDirty) {
        drawFar();
        farDirty = s.morph < 1;
      }
      draw();
      if (visible) raf = requestAnimationFrame(frameFn);
    };

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    // Canvas text needs the face loaded before it measures.
    document.fonts?.load(`500 11px "Red Hat Mono"`).then(() => draw()).catch(() => {});

    // Live price for React (rolling digits), a few times a second, not per frame.
    let prev = s.head;
    const pub = window.setInterval(() => {
      const v = s.head;
      if (Math.abs(v - prev) > 0.004) setDirUp(v >= prev);
      prev = v;
      setLive(v);
    }, 1500);

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const k = r.width / el.offsetWidth || 1;
      s.px = (e.clientX - r.left) / k;
      s.py = (e.clientY - r.top) / k;
      s.tpx = Math.max(-1, Math.min(1, (s.px / W - 0.5) * 2));
      s.tpy = Math.max(-1, Math.min(1, (s.py / H - 0.5) * 2));
      if (s.still) draw();
    };
    const leave = () => {
      s.px = -1;
      s.tpx = 0;
      s.tpy = 0;
      if (s.still) draw();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    let io: IntersectionObserver | null = null;
    if (!s.still) {
      io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting && !document.hidden;
        cancelAnimationFrame(raf);
        if (visible) {
          last = performance.now();
          raf = requestAnimationFrame(frameFn);
        }
      });
      io.observe(el);
    }
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      ro.disconnect();
      window.clearInterval(pub);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  /* ------------------------------------------------------------ ticket maths */
  const qty = amount / live;
  const fee = amount * FEE;
  const qtyStr = qty >= 1 ? fmt(qty, 4) : qty.toFixed(6);
  const play = useCallback((f: number, g?: number) => sound && tick(f, 0.035, g), [sound]);
  const railStep = useRef(-1);

  const place = () => {
    if (filled || amount <= 0) return;
    play(side === "buy" ? 1320 : 990, 0.05);
    window.setTimeout(() => play(side === "buy" ? 1760 : 1320, 0.04), 70);
    S.current.flash = 1;
    if (S.current.still) S.current.flash = 0;
    setFilled({ price: live, ms: (3.1 + Math.random() * 1.4).toFixed(1), qty });
    // Demo: the ticket resets itself after 2s so the next visitor can trade again.
    window.setTimeout(() => setFilled(null), 2000);
  };
  const pick = (k: MarketKey) => {
    if (k === mk) return;
    play(880);
    setMk(k);
    setFilled(null);
  };
  const priceStr = fmt(live, 2);
  const share = Math.max(0, Math.min(1, amount / BALANCE));

  return (
    <div ref={root} className="vt-root" style={{ "--vt-acc": accent } as CSSProperties}>
      <style>{css}</style>
      <div className="vt-sky" aria-hidden />
      <canvas ref={farCanvas} className="vt-far" aria-hidden />
      <div className="vt-sun" aria-hidden>
        <i className="vt-halo" />
        <i className="vt-rays" />
      </div>
      <div className="vt-fog" aria-hidden>
        <i />
      </div>
      <canvas ref={canvas} className="vt-canvas" aria-hidden />
      <div className="vt-fog vt-mist" aria-hidden>
        <i />
      </div>
      <canvas ref={nearCanvas} className="vt-near" aria-hidden />
      <svg className="vt-fore" viewBox="0 0 1440 200" preserveAspectRatio="none" aria-hidden>
        <path d="M0 96C90 40 210 22 330 74s210 92 360 84 250-26 330-16 190-64 420-98V200H0Z" />
      </svg>
      <div className="vt-grain" aria-hidden />
      <div ref={plot} className="vt-plot" aria-hidden />

      <header className="vt-nav">
        <a className="vt-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="16.5" cy="8" r="3" fill="var(--vt-acc)" />
            <path d="M2 18.5 8.5 10l4 5 3-3.5 6.5 7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {brand}
        </a>
        <nav className="vt-links" aria-label="Main">
          <a href="#">Markets</a>
          <a href="#">Pro</a>
          <a href="#">Earn</a>
          <a href="#">API</a>
          <a href="#">Pricing</a>
        </nav>
        <div className="vt-nav-end">
          <a className="vt-login" href="#">
            Log in
          </a>
          <button type="button" className="vt-ghost" onClick={onCta}>
            {cta}
          </button>
        </div>
      </header>

      <div className="vt-copy">
        <p className="vt-eyebrow">
          <i aria-hidden />
          Markets open · 2,400 instruments
        </p>
        <h1 className="vt-title">
          Stocks and crypto, <br />
          traded from one balance.
        </h1>
        <p className="vt-sub">One flat 0.08% fee and orders filled in a median 4&nbsp;ms. Your cash sits in segregated accounts at tier-one banks.</p>
        <div className="vt-actions">
          <button type="button" className="vt-btn" onClick={onCta}>
            {cta}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <a className="vt-link" href="#">
            See every fee
          </a>
        </div>
      </div>

      <div className="vt-axis" aria-hidden>
        {FRAME_LABELS[frame].map((l) => (
          <span key={l}>{l}</span>
        ))}
      </div>

      <div className="vt-bar">
        <div className="vt-markets" role="tablist" aria-label="Market">
          {MARKETS.map((q) => (
            <button key={q.key} type="button" role="tab" aria-selected={q.key === mk} className="vt-mkt" onClick={() => pick(q.key)}>
              <span className="vt-mkt-sym">{q.key}</span>
              <span className="vt-mkt-px">{q.key === mk ? fmt(live, 2) : fmt(q.price, 2)}</span>
              <span className={q.change >= 0 ? "vt-up" : "vt-down"}>
                {q.change >= 0 ? "+" : "−"}
                {Math.abs(q.change).toFixed(2)}%
              </span>
            </button>
          ))}
        </div>
        <div className="vt-frames" role="tablist" aria-label="Timeframe">
          {FRAMES.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={f === frame}
              className="vt-frame"
              onClick={() => {
                if (f !== frame) play(660);
                setFrame(f);
              }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <aside ref={ticket} className="vt-ticket" aria-label={`Order ticket for ${m.pair}`}>
        <span className="vt-lead" aria-hidden />
        <div className="vt-t-head">
          <span className="vt-coin" aria-hidden>
            {m.glyph}
          </span>
          <div className="vt-t-name">
            <strong>{m.pair}</strong>
            <span>{m.name}</span>
          </div>
          <div className="vt-t-price">
            <span className={`vt-t-live ${dirUp ? "is-up" : "is-down"}`}>
              <Rolling value={priceStr} />
              <span className="vt-sr">{priceStr}</span>
            </span>
            <span className={m.change >= 0 ? "vt-up" : "vt-down"}>
              {m.change >= 0 ? "+" : "−"}
              {Math.abs(m.change).toFixed(2)}% today
            </span>
          </div>
        </div>

        <div className="vt-side" role="radiogroup" aria-label="Side" data-side={side}>
          <span className="vt-side-pill" aria-hidden />
          {(["buy", "sell"] as const).map((sd) => (
            <button
              key={sd}
              type="button"
              role="radio"
              aria-checked={side === sd}
              onClick={() => {
                if (sd !== side) play(sd === "buy" ? 1100 : 820);
                setSide(sd);
              }}
            >
              {sd === "buy" ? "Buy" : "Sell"}
            </button>
          ))}
        </div>

        <div className="vt-well">
          <label className="vt-amount">
            <span className="vt-amount-label">Amount</span>
            <span className="vt-amount-field">
              <span aria-hidden>$</span>
              <input
                inputMode="decimal"
                value={amount ? amount.toLocaleString("en-US") : ""}
                onChange={(e) => {
                  const n = Number(e.target.value.replace(/[^\d.]/g, ""));
                  setAmount(Number.isFinite(n) ? Math.min(n, 1_000_000) : 0);
                }}
                aria-label="Amount in US dollars"
              />
            </span>
          </label>
          {/* The rail: drag the needle along the balance; it clicks every 5%. */}
          <div className="vt-rail" style={{ "--vt-f": `${(share * 100).toFixed(2)}%` } as CSSProperties}>
            <span className="vt-rail-ticks" aria-hidden />
            <span className="vt-rail-ticks vt-rail-lit" aria-hidden />
            <input
              type="range"
              min={0}
              max={BALANCE}
              step={BALANCE / 200}
              value={Math.min(amount, BALANCE)}
              onChange={(e) => {
                const v = Number(e.target.value);
                const st = Math.round((v / BALANCE) * 20);
                if (st !== railStep.current) {
                  railStep.current = st;
                  play(st % 5 === 0 ? 1500 : 1900, 0.02);
                }
                setAmount(Math.round(v));
              }}
              aria-label="Share of your balance"
            />
          </div>
          <div className="vt-rail-foot">
            <span>{Math.round(share * 100)}% of ${fmt(BALANCE, 2)}</span>
            <button
              type="button"
              onClick={() => {
                play(1400, 0.025);
                setAmount(BALANCE);
              }}
            >
              Max
            </button>
          </div>
        </div>

        <dl className="vt-rows">
          <div>
            <dt>You {side === "buy" ? "get" : "sell"}</dt>
            <dd>
              ≈ {qtyStr} {m.unit}
            </dd>
          </div>
          <div>
            <dt>Fee 0.08%</dt>
            <dd>${fmt(fee, 2)}</dd>
          </div>
        </dl>

        <button type="button" className={`vt-place ${side === "sell" ? "is-sell" : ""} ${filled ? "is-done" : ""}`} onClick={place} aria-live="polite">
          <span className="vt-place-a">
            {side === "buy" ? "Buy" : "Sell"} {m.unit}
          </span>
          <span className="vt-place-b">
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {filled ? `Filled at ${fmt(filled.price, 2)} · ${filled.ms} ms` : ""}
          </span>
        </button>
      </aside>
    </div>
  );
}

function ease(t: number) {
  return t >= 1 ? 1 : 1 - Math.pow(1 - t, 3);
}
function rgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
  return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [255, 197, 107];
}
function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
function timeAt(frame: Frame, i: number) {
  const k = i / (N - 1);
  if (frame === "1H") {
    const mins = 14 * 60 + 5 + Math.round(k * 60);
    return `${Math.floor(mins / 60)}:${String(mins % 60).padStart(2, "0")}`;
  }
  if (frame === "1D") {
    const mins = 9 * 60 + 30 + Math.round(k * 8 * 60);
    return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
  }
  if (frame === "1W") return `${["Mon", "Tue", "Wed", "Thu", "Fri"][Math.min(4, Math.floor(k * 5))]} ${String(9 + Math.floor((k * 5 * 8) % 8)).padStart(2, "0")}:00`;
  if (frame === "1M") return `${["18 Oct", "25 Oct", "1 Nov", "8 Nov", "15 Nov"][Math.min(4, Math.floor(k * 5))]}`;
  return `${["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"][Math.min(11, Math.floor(k * 12))]} ${k < 0.09 ? "2025" : "2026"}`;
}

const FOG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1400' height='420'%3E%3Cfilter id='f' x='0' y='0' width='100%25' height='100%25'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.0032 .011' numOctaves='4' seed='11' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .56 0 0 0 0 .74 0 0 0 0 .8 1.7 0 0 0 -.62'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23f)'/%3E%3C/svg%3E")`;
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@400;500;600;700&family=Red+Hat+Mono:wght@400;500;600&display=swap');

.vt-root {
  --vt-ty: 0px; --vt-hx: calc(66cqi + 68px); --vt-sx: 66cqi; --vt-sy: 60%; --vt-px: 0; --vt-py: 0; --vt-edge: 32%;
  --vt-floor: 81%;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden; overflow: clip;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  color: #eef3f5; background: #04070a;
  font-family: "Red Hat Display", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
/* Far atmosphere: a night sky that pales into teal haze at the waterline. */
.vt-sky {
  position: absolute; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(90% 46% at 62% var(--vt-floor), rgba(40,84,98,.5), rgba(40,84,98,0) 72%),
    linear-gradient(180deg, #03070c 0%, #06141e 34%, #0b2631 calc(var(--vt-floor) - 12%), #153842 var(--vt-floor), #04080b calc(var(--vt-floor) + .2%), #03060a 100%);
}
.vt-far {
  position: absolute; z-index: 1; left: -40px; top: 0; width: calc(100% + 80px); height: 100%; pointer-events: none;
  filter: blur(1.6px);
  transform: translate3d(calc(var(--vt-px) * -12px), calc(var(--vt-py) * -5px), 0);
}
/* The sun: it sits on the live price (the canvas loop moves it), behind the ridge and in front of the far range. */
.vt-sun { position: absolute; z-index: 2; left: 0; top: 0; width: 0; height: 0; pointer-events: none; transform: translate3d(var(--vt-sx), var(--vt-sy), 0); }
.vt-halo {
  position: absolute; width: 170cqi; height: 170cqi; left: -85cqi; top: -85cqi; mix-blend-mode: screen;
  background: radial-gradient(closest-side,
    color-mix(in srgb, var(--vt-acc) 62%, transparent) 0,
    color-mix(in srgb, var(--vt-acc) 30%, transparent) 7%,
    color-mix(in srgb, var(--vt-acc) 13%, transparent) 20%,
    color-mix(in srgb, var(--vt-acc) 5%, transparent) 42%,
    transparent 72%);
}
.vt-rays {
  position: absolute; width: 130cqi; height: 130cqi; left: -65cqi; top: -65cqi; mix-blend-mode: screen; filter: blur(5px);
  background: repeating-conic-gradient(from 8deg,
    transparent 0 6deg, color-mix(in srgb, var(--vt-acc) 7%, transparent) 9deg, transparent 12deg 21deg,
    color-mix(in srgb, var(--vt-acc) 4%, transparent) 23.5deg, transparent 26deg 37deg,
    color-mix(in srgb, var(--vt-acc) 6%, transparent) 40deg, transparent 45deg);
  -webkit-mask: radial-gradient(closest-side, #000 0, rgba(0,0,0,.55) 22%, transparent 68%);
          mask: radial-gradient(closest-side, #000 0, rgba(0,0,0,.55) 22%, transparent 68%);
  animation: vt-turn 240s linear infinite;
}
@keyframes vt-turn { to { transform: rotate(360deg); } }
/* Fog between the far range and the ridge, and a thinner mist on the water in front of it. */
.vt-fog {
  position: absolute; z-index: 3; left: 0; right: 0; top: calc(var(--vt-floor) - 40%); height: 44%; overflow: hidden;
  pointer-events: none; mix-blend-mode: screen; opacity: .34;
  -webkit-mask: linear-gradient(180deg, transparent, #000 55%, #000 86%, transparent);
          mask: linear-gradient(180deg, transparent, #000 55%, #000 86%, transparent);
  transform: translate3d(calc(var(--vt-px) * -6px), 0, 0);
}
.vt-fog i { position: absolute; inset: 0 -1400px 0 -20px; background: ${FOG} 0 0 / 1400px 100% repeat-x; animation: vt-drift 110s linear infinite; }
.vt-mist { z-index: 5; top: calc(var(--vt-floor) - 8%); height: 15%; opacity: .26; transform: translate3d(calc(var(--vt-px) * 10px), 0, 0); }
.vt-mist i { animation-duration: 70s; animation-direction: reverse; }
@keyframes vt-drift { to { transform: translate3d(-1400px, 0, 0); } }
.vt-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 4; }
.vt-near {
  position: absolute; z-index: 6; inset: -3%; width: 106%; height: 106%; pointer-events: none; mix-blend-mode: screen;
  filter: blur(3px);
  transform: translate3d(calc(var(--vt-px) * 22px), calc(var(--vt-py) * 12px), 0);
}
/* A dark bank right in front of the lens, far out of focus. */
.vt-fore {
  position: absolute; z-index: 6; left: -6%; width: 112%; bottom: -34px; height: 21%; pointer-events: none;
  filter: blur(13px); opacity: .97;
  transform: translate3d(calc(var(--vt-px) * 34px), calc(var(--vt-py) * 9px), 0);
}
.vt-fore path { fill: #010304; }
.vt-grain { position: absolute; inset: 0; z-index: 7; pointer-events: none; background: ${GRAIN}; opacity: .11; mix-blend-mode: overlay; }
.vt-root::after {
  content: ""; position: absolute; inset: 0; z-index: 7; pointer-events: none;
  background: radial-gradient(120% 100% at 60% 62%, transparent 52%, rgba(1,3,5,.6) 100%), linear-gradient(180deg, rgba(3,6,10,.55), transparent 26%);
}
.vt-plot, .vt-axis { --vt-head: .66; }
.vt-plot {
  position: absolute; left: 0; right: 0; top: 47%; bottom: calc(100% - var(--vt-floor)); pointer-events: none;
}

.vt-nav { position: absolute; z-index: 9; inset: 26px 40px auto; display: flex; align-items: center; gap: 36px; }
.vt-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-weight: 700; font-size: 19px; letter-spacing: -.02em; }
.vt-brand svg { width: 24px; height: 24px; }
.vt-links { display: flex; gap: 28px; font-size: 14.5px; font-weight: 500; }
.vt-links a, .vt-login { color: rgba(238,243,245,.64); text-decoration: none; transition: color .2s; }
.vt-links a:hover, .vt-login:hover { color: #fff; }
.vt-nav-end { margin-left: auto; display: flex; align-items: center; gap: 22px; font-size: 14.5px; font-weight: 500; }
.vt-ghost {
  height: 38px; padding: 0 16px; border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-weight: 600; color: #eef3f5;
  background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.12);
  transition: background .2s, transform .25s cubic-bezier(.3,1.4,.5,1);
}
.vt-ghost:hover { background: rgba(255,255,255,.13); }
.vt-ghost:active { transform: scale(.97); }

.vt-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 22px;
  border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-size: 15.5px; font-weight: 600;
  color: #0b0d0c; background: linear-gradient(180deg, #ffffff, #dfe8ec);
  box-shadow: inset 0 -1px 0 rgba(0,0,0,.14), 0 14px 34px -14px color-mix(in srgb, var(--vt-acc) 60%, transparent);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), box-shadow .25s;
}
.vt-btn:hover { box-shadow: inset 0 -1px 0 rgba(0,0,0,.14), 0 18px 40px -12px color-mix(in srgb, var(--vt-acc) 85%, transparent); }
.vt-btn:active { transform: scale(.97); }
.vt-btn svg { width: 16px; height: 16px; transition: transform .25s; }
.vt-btn:hover svg { transform: translateX(3px); }
.vt-root button:focus-visible, .vt-root a:focus-visible, .vt-root input:focus-visible { outline: 2px solid var(--vt-acc); outline-offset: 3px; }

.vt-copy { position: absolute; z-index: 8; left: 40px; top: 112px; width: min(760px, 58%); }
.vt-eyebrow {
  display: inline-flex; align-items: center; gap: 9px; margin: 0 0 20px;
  font: 500 12px "Red Hat Mono", ui-monospace, monospace; letter-spacing: .02em; color: rgba(238,243,245,.66);
  animation: vt-rise 1s cubic-bezier(.2,.8,.2,1) both;
}
.vt-eyebrow i { width: 6px; height: 6px; border-radius: 50%; background: var(--vt-acc); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vt-acc) 22%, transparent), 0 0 12px var(--vt-acc); }
.vt-title {
  margin: 0; font-weight: 500; font-size: clamp(38px, 4.1cqi, 62px); line-height: 1.03; letter-spacing: -.035em;
  text-shadow: 0 2px 30px rgba(3,6,10,.6);
  animation: vt-rise 1s .06s cubic-bezier(.2,.8,.2,1) both;
}
.vt-sub {
  margin: 18px 0 0; max-width: 440px; font-size: 16px; line-height: 1.5; color: rgba(238,243,245,.7);
  animation: vt-rise 1s .12s cubic-bezier(.2,.8,.2,1) both;
}
.vt-actions { display: flex; align-items: center; gap: 24px; margin-top: 26px; animation: vt-rise 1s .18s cubic-bezier(.2,.8,.2,1) both; }
.vt-link { color: #eef3f5; font-size: 15px; font-weight: 500; text-decoration: none; border-bottom: 1px solid rgba(238,243,245,.3); padding-bottom: 2px; transition: border-color .2s; }
.vt-link:hover { border-color: #eef3f5; }
@keyframes vt-rise { from { opacity: 0; transform: translateY(16px); } }

.vt-axis {
  position: absolute; z-index: 8; left: 40px; width: calc(var(--vt-head) * 100% - 40px); top: calc(var(--vt-floor) + 34px);
  display: flex; justify-content: space-between; pointer-events: none;
  font: 500 11px "Red Hat Mono", ui-monospace, monospace; color: rgba(214,228,236,.42);
}

.vt-bar {
  position: absolute; z-index: 9; left: 40px; right: 40px; bottom: 26px;
  display: flex; align-items: center; justify-content: space-between; gap: 20px;
}
.vt-markets, .vt-frames {
  display: flex; gap: 2px; padding: 3px; border-radius: 999px;
  background: rgba(9,16,20,.74); box-shadow: inset 0 0 0 1px rgba(255,255,255,.09), inset 0 1px 0 rgba(255,255,255,.07);
}
.vt-mkt {
  display: inline-flex; align-items: baseline; gap: 9px; height: 34px; padding: 0 14px; border-radius: 999px;
  border: 0; cursor: pointer; font: inherit; color: rgba(238,243,245,.66); background: transparent; line-height: 34px;
  transition: background .2s, color .2s, box-shadow .2s;
}
.vt-mkt:hover { color: #fff; }
.vt-mkt[aria-selected="true"] { background: rgba(255,255,255,.11); color: #fff; box-shadow: inset 0 1px 0 rgba(255,255,255,.14); }
.vt-mkt-sym { font-weight: 700; font-size: 13px; }
.vt-mkt-px, .vt-mkt .vt-up, .vt-mkt .vt-down { font: 500 12px "Red Hat Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }
.vt-up { color: var(--vt-acc); }
.vt-down { color: #ff8f80; }
.vt-frame {
  height: 34px; min-width: 42px; padding: 0 10px; border: 0; border-radius: 999px; cursor: pointer;
  font: 500 12px "Red Hat Mono", ui-monospace, monospace; color: rgba(238,243,245,.6); background: transparent;
  transition: background .2s, color .2s;
}
.vt-frame:hover { color: #fff; }
.vt-frame[aria-selected="true"] { background: rgba(255,255,255,.13); color: #fff; box-shadow: inset 0 1px 0 rgba(255,255,255,.14); }

/* The ticket: a slab of smoked glass. The scene shows through it, and its left edge catches the sun. */
.vt-ticket {
  position: absolute; z-index: 9; left: 0; top: 40%; width: 322px; padding: 16px;
  transform: translate3d(var(--vt-hx), var(--vt-ty), 0);
  border-radius: 22px; color: #eef3f5;
  background: linear-gradient(180deg, rgba(20,31,37,.5), rgba(6,11,14,.68));
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.2), inset 0 0 0 1px rgba(255,255,255,.07), inset 0 -1px 0 rgba(0,0,0,.5),
    inset 0 0 40px rgba(255,255,255,.025),
    0 0 0 1px rgba(0,0,0,.55), 0 44px 80px -30px rgba(0,0,0,.9), 0 12px 24px -12px rgba(0,0,0,.6);
  backdrop-filter: blur(26px) saturate(1.5) brightness(1.08); -webkit-backdrop-filter: blur(26px) saturate(1.5) brightness(1.08);
  animation: vt-in .9s .35s cubic-bezier(.2,.8,.2,1) both;
}
.vt-ticket::before {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; mix-blend-mode: screen;
  background:
    radial-gradient(90% 46% at 0% var(--vt-edge), color-mix(in srgb, var(--vt-acc) 38%, transparent), transparent 70%),
    linear-gradient(90deg, color-mix(in srgb, var(--vt-acc) 90%, transparent), transparent 2px);
  -webkit-mask: linear-gradient(180deg, transparent calc(var(--vt-edge) - 46%), #000 var(--vt-edge), transparent calc(var(--vt-edge) + 46%));
          mask: linear-gradient(180deg, transparent calc(var(--vt-edge) - 46%), #000 var(--vt-edge), transparent calc(var(--vt-edge) + 46%));
}
/* the lead from the price to the glass */
.vt-lead { position: absolute; left: -24px; top: var(--vt-edge); width: 24px; height: 1px; background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--vt-acc) 80%, transparent)); }
.vt-lead::after { content: ""; position: absolute; right: -3px; top: -3px; width: 7px; height: 7px; border-radius: 50%; background: #0a1114; box-shadow: inset 0 0 0 1.5px var(--vt-acc), 0 0 10px var(--vt-acc); }
@keyframes vt-in { from { opacity: 0; } }
.vt-t-head { position: relative; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 10px; padding: 2px 2px 0; }
.vt-coin {
  width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center;
  font-weight: 600; font-size: 15px; color: #eef3f5;
  background: radial-gradient(circle at 30% 25%, rgba(255,255,255,.2), rgba(255,255,255,.04) 60%);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.2), inset 0 1px 0 rgba(255,255,255,.3);
}
.vt-t-name { display: grid; line-height: 1.25; }
.vt-t-name strong { font-weight: 700; font-size: 14.5px; letter-spacing: -.01em; }
.vt-t-name span { font-size: 12px; color: rgba(238,243,245,.56); }
.vt-t-price { display: grid; justify-items: end; line-height: 1.25; font: 500 11.5px "Red Hat Mono", ui-monospace, monospace; }
.vt-t-live { font-size: 16.5px; font-weight: 600; color: #fff; display: inline-flex; }
.vt-roll { display: inline-flex; height: 1.2em; line-height: 1.2em; overflow: hidden; }
.vt-digit { display: inline-block; width: .6em; height: 1.2em; overflow: hidden; }
.vt-digit > span {
  display: block; width: .6em; word-break: break-all; line-height: 1.2em; text-align: center;
  transition: transform .5s cubic-bezier(.3,1.25,.5,1);
}
.vt-sep { display: inline-block; }
.vt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* a machined switch: a recess with a lit key that slides */
.vt-side {
  position: relative; display: grid; grid-template-columns: 1fr 1fr; margin-top: 14px; padding: 3px;
  border-radius: 13px; background: rgba(0,0,0,.36);
  box-shadow: inset 0 1px 3px rgba(0,0,0,.7), 0 1px 0 rgba(255,255,255,.07);
}
.vt-side-pill {
  position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px); border-radius: 10px;
  background: linear-gradient(180deg, color-mix(in srgb, var(--vt-acc) 78%, #fff), var(--vt-acc));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -1px 0 rgba(0,0,0,.18), 0 4px 16px -4px color-mix(in srgb, var(--vt-acc) 70%, transparent);
  transition: transform .38s cubic-bezier(.3,1.3,.5,1), background .25s, box-shadow .25s;
}
.vt-side[data-side="sell"] .vt-side-pill { transform: translateX(100%); background: linear-gradient(180deg, #fff, #dbe4e8); box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 rgba(0,0,0,.18), 0 4px 16px -6px rgba(255,255,255,.5); }
.vt-side button {
  position: relative; height: 34px; border: 0; background: transparent; cursor: pointer;
  font: inherit; font-size: 14px; font-weight: 700; color: rgba(238,243,245,.66); transition: color .25s;
}
.vt-side button[aria-checked="true"] { color: #0b0d0c; }

.vt-well {
  margin-top: 10px; padding: 12px 14px 10px; border-radius: 13px; background: rgba(0,0,0,.3);
  box-shadow: inset 0 1px 3px rgba(0,0,0,.65), 0 1px 0 rgba(255,255,255,.07); transition: box-shadow .2s;
}
.vt-well:focus-within { box-shadow: inset 0 1px 3px rgba(0,0,0,.65), 0 1px 0 rgba(255,255,255,.07), inset 0 0 0 1px color-mix(in srgb, var(--vt-acc) 55%, transparent); }
.vt-amount { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.vt-amount-label { font-size: 12.5px; font-weight: 500; color: rgba(238,243,245,.56); }
.vt-amount-field { display: flex; align-items: baseline; gap: 5px; min-width: 0; font: 500 24px "Red Hat Mono", ui-monospace, monospace; letter-spacing: -.03em; }
.vt-amount-field span { color: rgba(238,243,245,.45); font-size: 17px; }
.vt-amount-field input {
  width: 6.2ch; min-width: 0; border: 0; outline: none; background: transparent; color: #fff; text-align: right;
  font: inherit; letter-spacing: inherit; font-variant-numeric: tabular-nums; padding: 0;
}
.vt-root .vt-amount-field input:focus-visible { outline: none; }
.vt-rail { position: relative; height: 26px; margin-top: 8px; }
.vt-rail-ticks {
  position: absolute; left: 0; right: 0; top: 7px; height: 12px; pointer-events: none;
  background:
    repeating-linear-gradient(90deg, rgba(238,243,245,.34) 0 1px, transparent 1px 25%) 0 0 / calc(100% - 1px) 100% no-repeat,
    repeating-linear-gradient(90deg, rgba(238,243,245,.2) 0 1px, transparent 1px 5%) 0 4px / calc(100% - 1px) 4px no-repeat,
    linear-gradient(rgba(238,243,245,.34), rgba(238,243,245,.34)) 100% 0 / 1px 100% no-repeat;
}
.vt-rail-lit {
  background:
    repeating-linear-gradient(90deg, var(--vt-acc) 0 1px, transparent 1px 25%) 0 0 / calc(100% - 1px) 100% no-repeat,
    repeating-linear-gradient(90deg, var(--vt-acc) 0 1px, transparent 1px 5%) 0 4px / calc(100% - 1px) 4px no-repeat,
    linear-gradient(90deg, color-mix(in srgb, var(--vt-acc) 26%, transparent), color-mix(in srgb, var(--vt-acc) 8%, transparent)) 0 0 / 100% 100% no-repeat;
  clip-path: inset(0 calc(100% - var(--vt-f)) 0 0);
}
.vt-rail input {
  -webkit-appearance: none; appearance: none; position: absolute; left: -5px; top: 0; width: calc(100% + 10px); height: 26px; margin: 0;
  background: transparent; cursor: ew-resize; touch-action: pan-y;
}
.vt-rail input::-webkit-slider-runnable-track { height: 26px; background: transparent; }
.vt-rail input::-moz-range-track { height: 26px; background: transparent; }
.vt-rail input::-webkit-slider-thumb {
  -webkit-appearance: none; width: 10px; height: 26px; border: 0; border-radius: 3px;
  background: linear-gradient(90deg, transparent 4px, #fff 4px 6px, transparent 6px);
  filter: drop-shadow(0 0 5px var(--vt-acc));
}
.vt-rail input::-moz-range-thumb {
  width: 2px; height: 26px; border: 0; border-radius: 1px; background: #fff; box-shadow: 0 0 6px var(--vt-acc);
}
.vt-rail-foot { display: flex; align-items: center; justify-content: space-between; margin-top: 4px; font: 500 11.5px "Red Hat Mono", ui-monospace, monospace; color: rgba(238,243,245,.5); font-variant-numeric: tabular-nums; }
.vt-rail-foot button {
  height: 22px; padding: 0 9px; border: 0; border-radius: 999px; cursor: pointer; font: inherit; color: rgba(238,243,245,.86);
  background: rgba(255,255,255,.09); box-shadow: inset 0 1px 0 rgba(255,255,255,.1); transition: background .2s;
}
.vt-rail-foot button:hover { background: rgba(255,255,255,.16); }
.vt-rows { margin: 12px 2px 0; display: grid; gap: 6px; font-size: 13px; }
.vt-rows div { display: flex; justify-content: space-between; }
.vt-rows dt { color: rgba(238,243,245,.56); }
.vt-rows dd { margin: 0; font: 500 12.5px "Red Hat Mono", ui-monospace, monospace; font-variant-numeric: tabular-nums; }

.vt-place {
  position: relative; display: grid; place-items: center; width: 100%; height: 48px; margin-top: 14px; overflow: hidden;
  border: 0; border-radius: 13px; cursor: pointer; font: inherit; font-size: 15px; font-weight: 700;
  color: #0b0d0c; background: linear-gradient(180deg, color-mix(in srgb, var(--vt-acc) 74%, #fff), var(--vt-acc));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 -1px 0 rgba(0,0,0,.2), 0 10px 30px -10px color-mix(in srgb, var(--vt-acc) 75%, transparent);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .25s, filter .2s, box-shadow .25s;
}
.vt-place:hover { filter: brightness(1.05); }
.vt-place:active { transform: scale(.97); }
.vt-place.is-sell { background: linear-gradient(180deg, #fff, #dbe4e8); box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 rgba(0,0,0,.2), 0 10px 30px -12px rgba(255,255,255,.5); }
.vt-place > span { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 8px; transition: transform .45s cubic-bezier(.3,1.3,.5,1), opacity .3s; }
.vt-place-b { transform: translateY(130%); opacity: 0; font: 600 13px "Red Hat Mono", ui-monospace, monospace; }
.vt-place-b svg { width: 16px; height: 16px; }
.vt-place.is-done .vt-place-a { transform: translateY(-130%); opacity: 0; }
.vt-place.is-done .vt-place-b { transform: none; opacity: 1; }

@container (max-width: 1240px) {
  .vt-plot, .vt-axis { --vt-head: .6; }
}
@container (max-width: 1100px) {
  .vt-plot, .vt-axis { --vt-head: .52; }
  .vt-links { display: none; }
  .vt-mkt-px { display: none; }
}
@container (max-width: 900px) {
  /* a container cannot restyle itself from its own query, so the waterline moves on the layers that read it */
  .vt-sky, .vt-fog, .vt-plot, .vt-axis { --vt-floor: calc(100% - 300px); }
  .vt-plot { --vt-head: .84; top: 44%; }
  .vt-copy { width: auto; right: 40px; }
  .vt-axis { display: none; }
  .vt-fore { display: none; }
  .vt-bar { bottom: auto; top: calc(100% - 300px + 14px); left: 40px; right: 40px; justify-content: flex-start; }
  .vt-markets { display: none; }
  .vt-ticket {
    transform: none; left: 24px; right: 24px; top: auto; bottom: 20px; width: auto;
    display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: 0 12px; padding: 16px;
  }
  .vt-ticket::before, .vt-lead { display: none; }
  .vt-t-head { grid-column: 1 / -1; }
  .vt-rows, .vt-rail, .vt-rail-foot, .vt-amount-label { display: none; }
  .vt-side { margin-top: 14px; align-self: stretch; align-items: center; }
  .vt-well { margin-top: 14px; padding: 0 14px; display: grid; align-items: center; height: 46px; }
  .vt-amount { justify-content: flex-start; }
  .vt-amount-field input { text-align: left; width: 100%; }
  .vt-place { grid-column: 1 / -1; margin-top: 12px; }
}
@container (max-width: 560px) {
  .vt-sky, .vt-fog, .vt-plot, .vt-axis { --vt-floor: calc(100% - 268px); }
  .vt-nav { inset: 18px 20px auto; }
  .vt-login { display: none; }
  .vt-copy { left: 20px; right: 20px; top: 78px; }
  .vt-eyebrow { margin-bottom: 14px; font-size: 11.5px; }
  .vt-title { font-size: 33px; line-height: 1.05; }
  .vt-sub { font-size: 15px; margin-top: 12px; }
  .vt-actions { margin-top: 18px; gap: 18px; }
  .vt-plot { --vt-head: .72; top: 50%; }
  .vt-bar { top: calc(100% - 232px + 8px); left: 12px; right: 12px; }
  .vt-frames { width: 100%; justify-content: space-between; }
  .vt-frame { min-width: 0; flex: 1; height: 30px; }
  .vt-ticket { left: 12px; right: 12px; bottom: 12px; padding: 14px; gap: 0 10px; border-radius: 20px; }
  .vt-amount-field { font-size: 19px; }
  .vt-side { margin-top: 12px; }
  .vt-well { margin-top: 12px; height: 42px; }
  .vt-side button { height: 36px; }
}
@media (prefers-reduced-motion: reduce) {
  .vt-eyebrow, .vt-title, .vt-sub, .vt-actions, .vt-ticket, .vt-rays, .vt-fog i { animation: none; }
  .vt-digit > span, .vt-side-pill, .vt-place > span { transition: none; }
}
`;
