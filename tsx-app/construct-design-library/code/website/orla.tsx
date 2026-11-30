"use client";
// Construct Design · orla. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=orla

/**
 * ORLA · website hero
 *
 * The first screen of a bank whose cards carry your own portrait. Near-black
 * ground, a dark pill nav in the middle, a thin announcement pill whose
 * gradient border has a light running round it, a light grotesk headline in
 * pale grey with a second line in a darker grey, one short paragraph and a
 * white pill with a black arrow disc.
 *
 * The signature: at the bottom, an arc of tall bank cards rises from below
 * the fold. Each card is a photograph of a person printed as a halftone dot
 * screen (drawn in a canvas: each dot sized by the photo's brightness,
 * tinted by a duotone of violet, amber or teal), with the number, the holder,
 * the expiry, a copy button and an eye button in white. The cards stand on
 * the inside of a ring, so the outer ones lean in and grow, and at both ends
 * they fade into ghost glass cards. Behind them, horizontal streaks of
 * coloured light shoot sideways. Every few seconds the arc turns and the
 * next card rises to the centre; a light sweeps across each card and its
 * dots breathe. The pointer tilts the centre card and swells the dots under
 * it. Click a side card, drag the arc, or use the arrow keys to turn it; the
 * eye shows the hidden digits; the copy button copies the number.
 *
 * One file, React only. The typeface (Plus Jakarta Sans) comes from Google
 * Fonts, loaded in the CSS.
 *
 *   <Orla />
 *   <Orla turn={6} headline="Cards with your face" onCta={() => go("/apply")} />
 *
 * Props
 *   headline   the pale first line                        "Cards with your face"
 *   subline    the darker second line                     "Printed from one photo of you"
 *   cta        the white pill                             "Make my card"
 *   faces      three portrait photographs                 "/design/websites/orla/face-1…3.webp"
 *   inks       the three duotone tints                    violet, amber, teal
 *   turn       seconds between turns of the arc           4.6
 *   streaks    how much light runs behind the cards, 0–1  1
 *   sound      a soft tick on a turn, a click on copy     true
 *   autoplay   turns and shows the digits by itself       true
 *   onCta      called when the white pill is pressed
 *   onTurn     called with the index of the card that came to the centre
 *
 * Fills its container's width; height is var(--design-h, 100svh), never
 * under 640px. On a phone the headline breaks in two, sized by the width,
 * and the arc becomes three cards with the centre one large.
 * Keyboard: every nav item and button is real. Tab to the arc and use the
 * left and right arrows to turn it; Tab on to the centre card's copy and eye.
 * Self-play pauses six seconds after any touch; everything pauses off screen
 * and in a hidden tab.
 * Reduced motion: one finished frame (no turning, no sweep, still streaks);
 * clicks, keys and the eye still work, without animation.
 * Sound: silent until the visitor interacts, when `sound` is false, and
 * under <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

type Props = {
  headline?: string;
  subline?: string;
  cta?: string;
  faces?: string[];
  inks?: string[];
  turn?: number;
  streaks?: number;
  sound?: boolean;
  autoplay?: boolean;
  onCta?: () => void;
  onTurn?: (index: number) => void;
};

type Card = { face: number; ink: number; mirror?: boolean; zoom?: number; holder: string; number: string; exp: string; cvv: string };

/* six cards on the ring: three portraits, and the same three mirrored and closer */
const CARDS: Card[] = [
  { face: 0, ink: 0, holder: "Maren K. Odell", number: "4920 7718 3305 0947", exp: "09/29", cvv: "318" },
  { face: 1, ink: 1, holder: "Tomas R. Vidal", number: "4920 1184 6627 9456", exp: "12/30", cvv: "742" },
  { face: 2, ink: 2, holder: "Ines M. Carver", number: "4920 5530 2291 1554", exp: "07/28", cvv: "205" },
  { face: 0, ink: 0, mirror: true, zoom: 1.28, holder: "Audra L. Penn", number: "4920 0472 8816 3021", exp: "03/31", cvv: "561" },
  { face: 1, ink: 1, mirror: true, zoom: 1.24, holder: "Jonah E. Wren", number: "4920 6639 1407 7788", exp: "11/29", cvv: "094" },
  { face: 2, ink: 2, mirror: true, zoom: 1.26, holder: "Selma T. Rowe", number: "4920 2285 9930 4410", exp: "05/30", cvv: "827" },
];
const N = CARDS.length;
const STEP = 14; // degrees between cards on the ring
const PIC = "/design/websites/orla";
const r2 = (n: number) => Math.round(n * 100) / 100;
const wrap = (v: number) => ((((v + N / 2) % N) + N) % N) - N / 2;

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick, made in the browser. Silent when `sound` is
   false, under <html data-cd-mute="1">, and until the visitor has touched
   the page. Delete this hook and its calls to make it silent for good. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 1500, to = 900, d = 0.03, g = 0.035) => {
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
        amp.gain.exponentialRampToValueAtTime(Math.min(g, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------ halftone
   One photo becomes a print: a soft duotone underneath (from a small,
   blurred copy of the photo) and a 45° screen of dots on top, each dot's
   radius set by the brightness under it. The dots are precomputed once per
   size; each frame only their radii change (breath, the sweep, the pointer). */
type Screen = { base: HTMLCanvasElement; pts: Float32Array; n: number; w: number; h: number; cell: number; dot: string };

const hex = (h: string): [number, number, number] => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "0").slice(0, 6);
  const n = parseInt(f, 16);
  return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [124, 92, 255];
};
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);

function buildScreen(img: HTMLImageElement, w: number, h: number, ink: string, mirror: boolean, zoom: number, cell: number): Screen | null {
  const gw = Math.max(8, Math.round(w / 2)), gh = Math.max(8, Math.round(h / 2));
  const c = document.createElement("canvas");
  c.width = gw;
  c.height = gh;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g || !img.naturalWidth) return null;
  // cover-fit, the face kept in the upper part of the card
  const s = Math.max(gw / img.naturalWidth, gh / img.naturalHeight) * zoom;
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  const dx = (gw - dw) / 2, dy = (gh - dh) * (zoom > 1 ? 0.18 : 0.42);
  g.save();
  if (mirror) { g.translate(gw, 0); g.scale(-1, 1); }
  g.filter = "blur(1.1px)";
  g.drawImage(img, dx, dy, dw, dh);
  g.restore();
  const data = g.getImageData(0, 0, gw, gh);
  const px = data.data;
  const L = new Float32Array(gw * gh);
  const hist = new Uint32Array(256);
  for (let i = 0; i < L.length; i++) {
    const v = px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114;
    L[i] = v;
    hist[v | 0]++;
  }
  // levels: 4th to 99th percentile
  let acc = 0, lo = 0, hi = 255;
  for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc > L.length * 0.04) { lo = i; break; } }
  acc = 0;
  for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc > L.length * 0.01) { hi = i; break; } }
  const span = Math.max(20, hi - lo);
  const T = hex(ink), K = [7, 7, 12], W = [255, 255, 255];
  const dark = mix(K, T, 0.3), mid = mix(K, T, 0.86), top = mix(T, W, 0.3);
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const i = y * gw + x;
      // a soft vignette keeps the edges of the card quieter than the face
      const vx = (x / gw - 0.5) * 2, vy = (y / gh - 0.38) * 1.6;
      const vig = 1 - 0.32 * Math.min(1, vx * vx * 0.6 + vy * vy * 0.5);
      const l = Math.min(1, Math.max(0, (L[i] - lo) / span)) * vig;
      L[i] = l;
      const col = l < 0.5 ? mix(dark, mid, l / 0.5) : mix(mid, top, (l - 0.5) / 0.5);
      px[i * 4] = col[0] * 0.84;
      px[i * 4 + 1] = col[1] * 0.84;
      px[i * 4 + 2] = col[2] * 0.84;
      px[i * 4 + 3] = 255;
    }
  }
  g.putImageData(data, 0, 0);
  // the dots, on a 45° screen
  const K2 = Math.SQRT1_2, list: number[] = [];
  const reach = Math.ceil((w + h) * K2 / cell) + 2;
  for (let a = -reach; a <= reach; a++) {
    for (let b = -reach; b <= reach; b++) {
      const u = (a + 0.5) * cell, v = (b + 0.5) * cell;
      const x = (u - v) * K2 + w / 2, y = (u + v) * K2 + h / 2;
      if (x < -cell || y < -cell || x > w + cell || y > h + cell) continue;
      const sx = Math.min(gw - 1, Math.max(0, Math.round((x / w) * gw))), sy = Math.min(gh - 1, Math.max(0, Math.round((y / h) * gh)));
      list.push(x, y, L[sy * gw + sx]);
    }
  }
  const d = mix(T, W, 0.42);
  return { base: c, pts: new Float32Array(list), n: list.length / 3, w, h, cell, dot: `rgb(${d.map((v) => Math.round(v)).join(",")})` };
}

/* sweep: 0..1 across the card (−1 = none); lens: pointer in card px (null = none) */
function drawScreen(ctx: CanvasRenderingContext2D, S: Screen, dpr: number, breath: number, sweep: number, lens: { x: number; y: number } | null) {
  const { w, h, pts, n, cell } = S;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.drawImage(S.base, 0, 0, w, h);
  ctx.fillStyle = S.dot;
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  const span = w + h * 0.4;
  for (let i = 0; i < n; i++) {
    const x = pts[i * 3], y = pts[i * 3 + 1], l = pts[i * 3 + 2];
    let k = breath;
    if (sweep > -1) { const q = (x + y * 0.4) / span - sweep; k += 0.42 * Math.exp(-(q * q) / 0.012); }
    let lb = 0;
    if (lens) { const dx = x - lens.x, dy = y - lens.y; lb = Math.exp(-(dx * dx + dy * dy) / 1500); k += 0.5 * lb; }
    const r = cell * ((0.04 + 0.5 * l) * k + 0.3 * lb);
    if (r < 0.22) continue;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, Math.min(r, cell * 0.74), 0, 6.2832);
  }
  ctx.fill();
  ctx.globalAlpha = 1;
  if (sweep > -1) {
    // the light itself: a faint band of white over the dots
    const g = ctx.createLinearGradient(0, 0, w, h * 0.4);
    const c0 = Math.min(0.98, Math.max(0.02, sweep));
    g.addColorStop(Math.max(0, c0 - 0.12), "rgba(255,255,255,0)");
    g.addColorStop(c0, "rgba(255,255,255,0.10)");
    g.addColorStop(Math.min(1, c0 + 0.12), "rgba(255,255,255,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
  }
}

/* ------------------------------------------------------------------ streaks
   Horizontal streaks of coloured light behind the cards, drawn small and
   scaled up (the scaling is the motion blur). */
type Streak = { x: number; y: number; len: number; th: number; v: number; c: string; a: number; ph: number };
const STREAK_COLS = ["255,214,64", "150,110,255", "40,212,196", "255,226,92", "255,160,48", "120,140,255", "176,132,255"];
function seedStreaks(w: number, h: number, count: number): Streak[] {
  let s = 7;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: count }, (_, i) => ({
    x: rnd() * w,
    y: h * (0.14 + 0.78 * rnd()),
    len: w * (0.04 + 0.13 * rnd()),
    th: 1.1 + 3.4 * rnd() * rnd(),
    v: (rnd() < 0.5 ? -1 : 1) * w * (0.012 + 0.05 * rnd()),
    c: STREAK_COLS[i % STREAK_COLS.length],
    a: 0.7 + 0.3 * rnd(),
    ph: rnd() * 6.28,
  }));
}
function drawStreaks(ctx: CanvasRenderingContext2D, list: Streak[], w: number, h: number, t: number, amount: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  for (const s of list) {
    const span = w + s.len * 2;
    const x = ((((s.x + s.v * t) % span) + span) % span) - s.len;
    const pulse = 0.62 + 0.38 * Math.sin(t * 0.9 + s.ph);
    const a = s.a * pulse * amount;
    if (a < 0.02) continue;
    const len = s.len * (0.75 + 0.35 * pulse);
    const g = ctx.createLinearGradient(x, 0, x + len, 0);
    g.addColorStop(0, `rgba(${s.c},0)`);
    g.addColorStop(s.v > 0 ? 0.72 : 0.28, `rgba(${s.c},${r2(a)})`);
    g.addColorStop(1, `rgba(${s.c},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x, s.y - s.th / 2, len, s.th);
    if (s.th > 1.6) {
      // a hot core on the thick ones
      ctx.fillStyle = `rgba(255,250,235,${r2(a * 0.5)})`;
      ctx.fillRect(x + len * 0.28, s.y - 0.4, len * 0.5, 0.8);
    }
  }
  ctx.globalCompositeOperation = "source-over";
}

/* ------------------------------------------------------------------ icons */
const Mark = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <circle cx="6.5" cy="6.5" r="5.5" />
    <circle cx="17.5" cy="6.5" r="3.9" />
    <circle cx="6.5" cy="17.5" r="3.9" />
    <circle cx="17.5" cy="17.5" r="2.4" />
  </svg>
);
const CopyIcon = () => (
  <svg viewBox="0 0 16 16" aria-hidden><rect x="5.2" y="5.2" width="7.6" height="7.6" rx="2" /><path d="M10.6 3.4a2 2 0 0 0-1.9-1.4H4.2A2.2 2.2 0 0 0 2 4.2v4.5a2 2 0 0 0 1.4 1.9" /></svg>
);
const TickIcon = () => (<svg viewBox="0 0 16 16" aria-hidden><path d="M3.6 8.4l2.8 2.7 6-6.2" /></svg>);
const EyeIcon = ({ open }: { open: boolean }) => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M1.6 8s2.4-4.4 6.4-4.4S14.4 8 14.4 8s-2.4 4.4-6.4 4.4S1.6 8 1.6 8Z" />
    <circle cx="8" cy="8" r="1.9" />
    {!open && <path d="M2.6 13.4L13.4 2.6" />}
  </svg>
);

export default function Orla({
  headline = "Cards with your face",
  subline = "Printed from one photo of you",
  cta = "Make my card",
  faces = [`${PIC}/face-1.webp`, `${PIC}/face-2.webp`, `${PIC}/face-3.webp`],
  inks = ["#8a63ff", "#ff9124", "#17c3b2"],
  turn = 4.6,
  streaks = 1,
  sound = true,
  autoplay = true,
  onCta,
  onTurn,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const streakCv = useRef<HTMLCanvasElement>(null);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const cvs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [center, setCenter] = useState(1);
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const tick = useTick(sound);
  const api = useRef({ go: (_d: number, _user: boolean) => {}, touch: () => {} });
  const live = useRef({ turn, streaks, autoplay, onTurn, tick });
  live.current = { turn, streaks, autoplay, onTurn, tick };
  const shownRef = useRef(shown);
  shownRef.current = shown;

  useEffect(() => {
    const el = root.current, st = stage.current, sc = streakCv.current;
    if (!el || !st || !sc) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let seen = true, raf = 0, prev = 0, T = 0, frameNo = 0, dead = false;
    let lastTouch = -1e9, nextTurn = 2.2, turns = 0;
    let off = 1, vel = 0, target = 1, centreIdx = 1;
    let drag: { x: number; off: number; id: number; moved: boolean; t: number; v: number; hit: number } | null = null;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let lens: { x: number; y: number } | null = null;
    let lensK = 0;

    /* sizes, in the root's own layout px (the gallery may show it scaled) */
    let cw = 236, ch = 342, sw = 1440, sh = 290;
    const screens: (Screen | null)[] = CARDS.map(() => null);
    const imgs: (HTMLImageElement | null)[] = [null, null, null];
    const sweeps = CARDS.map((_, i) => ({ at: -1, phase: i * 0.37 }));
    let streakList: Streak[] = [];
    const sctx = sc.getContext("2d");

    const rebuild = () => {
      const c0 = cardEls.current[0];
      if (!c0) return;
      cw = c0.offsetWidth || cw;
      ch = c0.offsetHeight || ch;
      const cell = Math.max(2.8, cw / 66);
      CARDS.forEach((card, i) => {
        const cv = cvs.current[i], im = imgs[card.face];
        if (!cv) return;
        cv.width = Math.round(cw * dpr);
        cv.height = Math.round(ch * dpr);
        screens[i] = im ? buildScreen(im, cw, ch, inks[card.ink] ?? "#8a63ff", !!card.mirror, card.zoom ?? 1, cell) : null;
        const ctx = cv.getContext("2d");
        const S = screens[i];
        if (ctx && S) drawScreen(ctx, S, dpr, 1, -1, null);
      });
      sw = Math.max(80, Math.round(sc.offsetWidth / 3));
      sh = Math.max(30, Math.round(sc.offsetHeight / 3));
      sc.width = sw;
      sc.height = sh;
      streakList = seedStreaks(sw, sh, el.offsetWidth < 640 ? 30 : 64);
      if (sctx) drawStreaks(sctx, streakList, sw, sh, T + 3, live.current.streaks);
    };

    faces.slice(0, 3).forEach((src, i) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => { if (dead) return; imgs[i] = im; rebuild(); };
      im.src = src;
    });

    /* place every card on the inside of the ring */
    const place = () => {
      const narrow = el.offsetWidth < 640;
      const spacing = cw * (narrow ? 0.93 : 1.07);
      const R = spacing / Math.sin((STEP * Math.PI) / 180);
      let best = 0, bestD = 9;
      CARDS.forEach((_, i) => {
        const c = cardEls.current[i];
        if (!c) return;
        const s = wrap(i - off);
        const as = Math.abs(s);
        if (as < bestD) { bestD = as; best = i; }
        const a = (s * STEP * Math.PI) / 180;
        const x = R * Math.sin(a), z = R * (1 - Math.cos(a));
        const near = Math.max(0, 1 - as);
        const lift = -ch * 0.045 * near;
        const ghost = Math.min(1, Math.max(0, (as - 1.15) / 0.7));
        const vis = Math.min(1, Math.max(0, (2.75 - as) / 0.55));
        const tx = tilt.x * near, ty = tilt.y * near;
        c.style.transform = `translate3d(${r2(x)}px, ${r2(lift)}px, ${r2(z)}px) rotateY(${r2((-s * STEP) + tx)}deg) rotateX(${r2(ty)}deg) scale(${r2(1 - ghost * 0.08)})`;
        c.style.opacity = String(r2(vis));
        c.style.zIndex = String(10 - Math.round(as * 2));
        c.style.setProperty("--g", String(r2(ghost)));
        c.style.setProperty("--sx", String(r2(0.5 + tilt.x / 16)));
        c.style.setProperty("--sh", String(r2(near * Math.min(1, Math.abs(tilt.x) / 6 + Math.abs(tilt.y) / 6))));
        c.style.visibility = vis < 0.01 ? "hidden" : "visible";
      });
      if (best !== centreIdx) {
        centreIdx = best;
        setCenter(best);
        setShown(false);
        setCopied(false);
        live.current.onTurn?.(best);
      }
    };

    const drawCards = (now: number) => {
      CARDS.forEach((_, i) => {
        const S = screens[i], cv = cvs.current[i];
        if (!S || !cv) return;
        const as = Math.abs(wrap(i - off));
        if (as > 1.9) return;
        const ctx = cv.getContext("2d");
        if (!ctx) return;
        const sw0 = sweeps[i];
        // a light crosses each card every ~5 s, the three a little apart
        const cyc = (T * 0.2 + sw0.phase) % 1;
        const sweep = cyc < 0.52 ? -0.2 + (cyc / 0.52) * 1.4 : -1;
        const breath = 1 + 0.06 * Math.sin(T * 1.25 + i * 1.7);
        const l = i === centreIdx && lens && lensK > 0.01 ? lens : null;
        drawScreen(ctx, S, dpr, breath, sweep, l);
      });
      void now;
    };

    const frame = (dt: number, now: number) => {
      T += dt / 1000;
      frameNo++;
      const idle = now - lastTouch > 6000;
      // self-play: turn every `turn` seconds; every second arrival shows the digits for a moment
      if (live.current.autoplay && idle && !drag) {
        nextTurn -= dt / 1000;
        if (nextTurn <= 0) {
          nextTurn = Math.max(2, live.current.turn);
          target += 1;
          turns++;
          if (turns % 2 === 0) window.setTimeout(() => { if (!dead && performance.now() - lastTouch > 6000) { setShown(true); window.setTimeout(() => !dead && setShown(false), 1900); } }, 900);
        }
      }
      if (!drag) {
        // a spring with a little overshoot
        const k = 70, c = 13;
        const a = (target - off) * k - vel * c;
        vel += a * (dt / 1000);
        off += vel * (dt / 1000);
        if (Math.abs(target - off) < 0.0005 && Math.abs(vel) < 0.001) { off = target; vel = 0; }
      }
      const ke = 1 - Math.exp(-dt / 140);
      tilt.x += (tilt.tx - tilt.x) * ke;
      tilt.y += (tilt.ty - tilt.y) * ke;
      lensK += ((lens ? 1 : 0) - lensK) * ke;
      place();
      if (frameNo % 2 === 0) {
        drawCards(now);
        if (sctx) drawStreaks(sctx, streakList, sw, sh, T, live.current.streaks);
      }
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      el.dataset.off = seen && !document.hidden ? "0" : "1";
      if (reduced.matches) { off = target; vel = 0; place(); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
    };

    api.current.go = (d: number, user: boolean) => {
      if (user) { lastTouch = performance.now(); nextTurn = live.current.turn; live.current.tick(1700, 1100, 0.028, 0.03); }
      target = Math.round(target + d);
      if (reduced.matches) { off = target; vel = 0; place(); }
      kick();
    };
    api.current.touch = () => { lastTouch = performance.now(); };

    /* pointer: tilt the centre card, swell the dots under it; drag turns the arc */
    const centreRect = () => cardEls.current[centreIdx]?.getBoundingClientRect();
    const move = (e: PointerEvent) => {
      lastTouch = performance.now();
      const k = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1;
      if (drag && e.pointerId === drag.id) {
        const dx = (e.clientX - drag.x) / k;
        if (Math.abs(dx) > 4) drag.moved = true;
        const spacing = cw * (el.offsetWidth < 640 ? 0.93 : 1.07);
        const n = drag.off - dx / spacing;
        const dtt = Math.max(1, now() - drag.t);
        drag.v = (n - off) / dtt;
        drag.t = now();
        off = n;
        place();
        kick();
        return;
      }
      const r = centreRect();
      if (!r || e.pointerType !== "mouse") return;
      const inX = (e.clientX - r.left) / r.width, inY = (e.clientY - r.top) / r.height;
      if (inX > -0.1 && inX < 1.1 && inY > -0.1 && inY < 1.1) {
        tilt.tx = (inX - 0.5) * 14;
        tilt.ty = -(inY - 0.5) * 10;
        lens = { x: inX * cw, y: inY * ch };
      } else {
        tilt.tx = 0; tilt.ty = 0; lens = null;
      }
      kick();
    };
    const now = () => performance.now();
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      lastTouch = now();
      const hitEl = (e.target as HTMLElement).closest("[data-orl-i]") as HTMLElement | null;
      drag = { x: e.clientX, off, id: e.pointerId, moved: false, t: now(), v: 0, hit: hitEl ? Number(hitEl.dataset.orlI) : -1 };
      vel = 0;
      try { st.setPointerCapture(e.pointerId); } catch { /* fine */ }
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      drag = null;
      if (d.moved) {
        const fling = Math.max(-0.8, Math.min(0.8, d.v * 120));
        const t2 = Math.round(off + fling);
        if (t2 !== target) live.current.tick(1700, 1100, 0.028, 0.03);
        target = t2;
        vel = d.v * 1000 * 0.5;
      } else {
        // a click on a side card brings it to the centre
        if (d.hit >= 0) {
          const s = Math.round(wrap(d.hit - off));
          if (s !== 0) api.current.go(s, true);
        }
      }
      kick();
    };
    const leave = () => { tilt.tx = 0; tilt.ty = 0; lens = null; };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);

    const ro = new ResizeObserver(() => { rebuild(); place(); });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    place();
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      st.removeEventListener("pointerdown", down);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [faces.join("|"), inks.join("|")]);

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); api.current.go(1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); api.current.go(-1, true); }
  };
  const copy = (num: string) => {
    api.current.touch();
    tick(2200, 1600, 0.025, 0.035);
    try { void navigator.clipboard?.writeText(num.replace(/\s/g, "")).catch(() => {}); } catch { /* fine */ }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };
  const eye = () => {
    api.current.touch();
    tick(shownRef.current ? 900 : 1300, shownRef.current ? 700 : 1800, 0.03, 0.03);
    setShown((v) => !v);
  };

  return (
    <div ref={root} className="orl-root">
      <style>{css}</style>
      <div className="orl-in">

      <header className="orl-nav">
        <a className="orl-logo" href="#" onClick={(e) => e.preventDefault()} aria-label="Orla home">
          <Mark />
          <span>Orla</span>
        </a>
        <nav className="orl-links" aria-label="Main">
          {["Home", "Cards", "Pricing", "Business", "Help"].map((l, i) => (
            <a key={l} href="#" className={i === 0 ? "orl-on" : undefined} aria-current={i === 0 ? "page" : undefined} onClick={(e) => e.preventDefault()}>{l}</a>
          ))}
        </nav>
        <div className="orl-acts">
          <a href="#" className="orl-login" onClick={(e) => e.preventDefault()}>Log in</a>
          <a href="#" className="orl-open" onClick={(e) => e.preventDefault()}>Open account</a>
          <button type="button" className="orl-menu" aria-label="Menu"><i /><i /></button>
        </div>
      </header>

      <div className="orl-copy">
        <a href="#" className="orl-ann" onClick={(e) => e.preventDefault()}>
          <span>Try your Portrait Card now</span>
          <span className="orl-dot" aria-hidden>·</span>
          <span className="orl-more">Learn more <svg viewBox="0 0 12 12" aria-hidden><path d="M2 6h8M6.8 2.8 10 6l-3.2 3.2" /></svg></span>
        </a>
        <h1 className="orl-h1">
          <span className="orl-l1">{headline}</span>
          <span className="orl-l2">{subline}</span>
        </h1>
        <p className="orl-p">Send Orla one picture of you and we print it as a fine dot screen, in violet, amber or teal. Same account, same tap to pay, a card nobody else has.</p>
        <button type="button" className="orl-cta" onClick={() => { tick(1200, 1700, 0.04, 0.035); onCta?.(); }}>
          {cta}
          <span className="orl-disc" aria-hidden><svg viewBox="0 0 12 12"><path d="M2 6h8M6.8 2.8 10 6l-3.2 3.2" /></svg></span>
        </button>
      </div>

      <canvas ref={streakCv} className="orl-streaks" aria-hidden />

      <div
        ref={stage}
        className="orl-stage"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="Portrait cards. Left and right arrows turn the arc."
        onKeyDown={onKey}
      >
        {CARDS.map((c, i) => {
          const on = i === center;
          const g = c.number.split(" ");
          return (
            <div
              key={i}
              ref={(n) => { cardEls.current[i] = n; }}
              className="orl-card"
              data-orl-i={i}
              data-on={on ? "1" : "0"}
              aria-hidden={!on}
              style={{ "--ink": inks[c.ink] } as CSSProperties}
            >
              <canvas ref={(n) => { cvs.current[i] = n; }} className="orl-ht" />
              <i className="orl-shade" />
              <i className="orl-sheen" />
              <div className="orl-face">
                <div className="orl-top">
                  <Mark />
                  <span>Portrait<br />Card</span>
                </div>
                <div className="orl-info">
                  <small>Card no.</small>
                  <div className="orl-row">
                    <span className="orl-num" aria-label={on && shown ? c.number : `Card ending ${g[3]}`}>
                      {g[0]}{" "}
                      <span className="orl-mask" data-show={on && shown ? "1" : "0"}><b>{g[1]}</b><em>****</em></span>{" "}
                      <span className="orl-mask" data-show={on && shown ? "1" : "0"}><b>{g[2]}</b><em>****</em></span>{" "}
                      {g[3]}
                    </span>
                    <button type="button" className="orl-ib" tabIndex={on ? 0 : -1} aria-label={copied && on ? "Copied" : "Copy card number"} onClick={() => copy(c.number)}>
                      {copied && on ? <TickIcon /> : <CopyIcon />}
                    </button>
                  </div>
                  <small>Card holder</small>
                  <div className="orl-name">{c.holder}</div>
                  <div className="orl-row orl-last">
                    <div><small>Exp date</small><span>{c.exp}</span></div>
                    <div><small>CVV</small><span className="orl-mask" data-show={on && shown ? "1" : "0"}><b>{c.cvv}</b><em>{c.cvv[0]}**</em></span></div>
                    <button type="button" className="orl-ib" tabIndex={on ? 0 : -1} aria-pressed={on && shown} aria-label={on && shown ? "Hide card details" : "Show card details"} onClick={eye}>
                      <EyeIcon open={on && shown} />
                    </button>
                  </div>
                </div>
              </div>
              <i className="orl-glass" />
            </div>
          );
        })}
      </div>
      <p className="orl-sr" aria-live="polite">{`${CARDS[center].holder}'s card in the centre`}</p>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600&display=swap");
@property --orl-a { syntax: "<angle>"; inherits: false; initial-value: 0deg; }

.orl-root { position: relative; width: 100%; height: var(--design-h, 100svh); min-height: 640px; overflow: hidden; isolation: isolate; container-type: size;
  background: radial-gradient(120% 70% at 50% 108%, #15131f 0%, #0d0d12 55%), #0d0d12; color: #e4e4ea;
  font-family: "Plus Jakarta Sans", "Helvetica Neue", Arial, sans-serif; -webkit-font-smoothing: antialiased; }
.orl-in { --u: min(calc(100cqw / 1440), calc(100cqh / 900)); --cw: calc(236 * var(--u)); --ch: calc(var(--cw) * 1.45); position: absolute; inset: 0; }
.orl-root *, .orl-root *::before, .orl-root *::after { box-sizing: border-box; }
.orl-root[data-off="1"] * { animation-play-state: paused !important; }
.orl-sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
.orl-root a { color: inherit; text-decoration: none; }
.orl-root a:focus-visible, .orl-root button:focus-visible, .orl-stage:focus-visible { outline: 2px solid #b9a2ff; outline-offset: 3px; }

/* nav */
.orl-nav { position: absolute; z-index: 5; left: calc(48 * var(--u)); right: calc(48 * var(--u)); top: calc(40 * var(--u)); height: calc(46 * var(--u));
  display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; }
.orl-logo { display: inline-flex; align-items: center; gap: calc(12 * var(--u)); font-size: calc(25 * var(--u)); font-weight: 500; letter-spacing: -.02em; color: #f2f2f5; justify-self: start; border-radius: 8px; }
.orl-logo svg { width: calc(30 * var(--u)); height: calc(30 * var(--u)); fill: #f2f2f5; }
.orl-links { display: flex; gap: calc(4 * var(--u)); padding: calc(4 * var(--u)); border-radius: 999px; background: #17171d; box-shadow: inset 0 0 0 1px rgba(255,255,255,.04); }
.orl-links a { padding: 0 calc(20 * var(--u)); height: calc(38 * var(--u)); display: grid; place-items: center; border-radius: 999px; font-size: calc(14.5 * var(--u)); font-weight: 400; color: #a9a9b4;
  transition: background .25s, color .25s; }
.orl-links a:hover { background: #26262e; color: #ededf2; }
.orl-links a.orl-on { background: #f4f4f6; color: #0d0d12; font-weight: 600; }
.orl-acts { justify-self: end; display: flex; gap: calc(10 * var(--u)); align-items: center; }
.orl-root .orl-login, .orl-root .orl-open { height: calc(40 * var(--u)); padding: 0 calc(26 * var(--u)); display: grid; place-items: center; border-radius: 999px; font-size: calc(14.5 * var(--u)); font-weight: 500;
  transition: transform .2s cubic-bezier(.3,1.4,.5,1), background .2s; }
.orl-root .orl-login { background: #1b1b22; color: #ececf1; }
.orl-login:hover { background: #24242c; }
.orl-root .orl-open { background: #f6f6f8; color: #0d0d12; font-weight: 600; }
.orl-login:active, .orl-open:active { transform: scale(.97); }
.orl-menu { display: none; }

/* copy */
.orl-copy { position: absolute; z-index: 4; left: 0; right: 0; top: calc(158 * var(--u)); display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 24px; }
.orl-ann { position: relative; display: inline-flex; align-items: center; gap: calc(7 * var(--u)); height: calc(34 * var(--u)); padding: 0 calc(16 * var(--u)); border-radius: 999px;
  font-size: calc(13.5 * var(--u)); font-weight: 400; color: #e6e6ec; background: #0f0f16; isolation: isolate; transition: transform .25s cubic-bezier(.3,1.4,.5,1); white-space: nowrap; }
.orl-ann::before { content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1px; z-index: -1;
  background: conic-gradient(from var(--orl-a), rgba(138,99,255,.35), #9d7bff 9%, #3fd9c8 17%, #f5b544 24%, rgba(245,181,68,.15) 33%, rgba(138,99,255,.22) 60%, rgba(138,99,255,.35));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: orl-spin 5.5s linear infinite; }
.orl-ann::after { content: ""; position: absolute; inset: -6px; border-radius: inherit; z-index: -2; opacity: .35;
  background: conic-gradient(from var(--orl-a), transparent, rgba(157,123,255,.5) 9%, rgba(63,217,200,.35) 17%, transparent 30%); filter: blur(10px); animation: orl-spin 5.5s linear infinite; }
@keyframes orl-spin { to { --orl-a: 360deg; } }
.orl-ann:hover { transform: translateY(-1px); }
.orl-ann:active { transform: scale(.97); }
.orl-dot { color: #6c6c78; }
.orl-more { display: inline-flex; align-items: center; gap: 4px; color: #b49bff; }
.orl-more svg { width: calc(12 * var(--u)); height: calc(12 * var(--u)); fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; transition: transform .25s cubic-bezier(.3,1.4,.5,1); }
.orl-ann:hover .orl-more svg { transform: translateX(3px); }

.orl-h1 { margin: calc(30 * var(--u)) 0 0; font-weight: 300; display: flex; flex-direction: column; align-items: center; }
.orl-l1 { font-size: calc(66 * var(--u)); line-height: 1.08; letter-spacing: -.012em; color: #dedee4; }
.orl-l2 { font-size: calc(41 * var(--u)); line-height: 1.2; letter-spacing: -.01em; color: #5d5d69; margin-top: calc(4 * var(--u)); }
.orl-p { margin: calc(24 * var(--u)) 0 0; max-width: calc(540 * var(--u)); font-size: calc(16 * var(--u)); line-height: 1.6; color: #b7b7c1; font-weight: 400; }
.orl-cta { margin-top: calc(32 * var(--u)); display: inline-flex; align-items: center; gap: calc(12 * var(--u)); height: calc(44 * var(--u)); padding: 0 calc(7 * var(--u)) 0 calc(20 * var(--u));
  border: 0; border-radius: 999px; background: #f6f6f8; color: #0d0d12; font-family: inherit; font-size: calc(14.5 * var(--u)); font-weight: 600; line-height: 1; cursor: pointer;
  box-shadow: 0 10px 30px -12px rgba(160,140,255,.45); transition: transform .25s cubic-bezier(.3,1.4,.5,1); }
.orl-cta:hover { transform: translateY(-1px); }
.orl-cta:active { transform: scale(.97); }
.orl-disc { width: calc(30 * var(--u)); height: calc(30 * var(--u)); border-radius: 50%; background: #0d0d12; display: grid; place-items: center; transition: transform .3s cubic-bezier(.3,1.4,.5,1); }
.orl-cta:hover .orl-disc { transform: rotate(-35deg); }
.orl-disc svg { width: 46%; height: 46%; fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }

/* light streaks behind the cards */
.orl-streaks { position: absolute; z-index: 1; left: 0; bottom: 0; width: 100%; height: calc(var(--ch) * 1.02); filter: blur(1.2px) saturate(1.2); pointer-events: none;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 18%, #000 86%, transparent); mask-image: linear-gradient(180deg, transparent, #000 22%, #000 90%, transparent); }

/* the arc */
.orl-stage { position: absolute; z-index: 2; left: 0; right: 0; top: calc(100% - var(--ch) * .935); height: var(--ch); perspective: calc(var(--cw) * 5.4); perspective-origin: 50% 100%;
  touch-action: pan-y; cursor: grab; outline: none; border-radius: 20px; }
.orl-stage:active { cursor: grabbing; }
.orl-card { --g: 0; --sx: .5; --sh: 0; position: absolute; left: calc(50% - var(--cw) / 2); top: 0; width: var(--cw); height: var(--ch); border-radius: calc(var(--cw) * .075);
  overflow: hidden; transform-origin: 50% 50%; will-change: transform; font-size: calc(var(--cw) * .0636); color: #fff; user-select: none; -webkit-user-select: none;
  box-shadow: 0 30px 60px -30px rgba(0,0,0,calc(.9 - var(--g) * .9)), 0 0 0 1px rgba(255,255,255,.07) inset; background: rgba(17,16,24,calc(1 - var(--g))); }
.orl-ht { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: calc(1 - var(--g)); }
.orl-shade { position: absolute; inset: 0; pointer-events: none; opacity: calc(1 - var(--g));
  background: linear-gradient(180deg, color-mix(in srgb, var(--ink) 30%, transparent) 0%, transparent 30%, transparent 46%, rgba(8,6,14,.38) 80%, rgba(8,6,14,.55) 100%); mix-blend-mode: normal; }
.orl-sheen { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: screen; opacity: calc((.35 + var(--sh) * .65) * (1 - var(--g)));
  background: linear-gradient(115deg, transparent calc(var(--sx) * 100% - 34%), rgba(255,255,255,.16) calc(var(--sx) * 100% - 6%), transparent calc(var(--sx) * 100% + 22%)),
    linear-gradient(180deg, rgba(255,255,255,.10), transparent 18%); }
.orl-face { position: absolute; inset: 0; padding: 1.1em 1.05em; display: flex; flex-direction: column; justify-content: space-between; opacity: calc(1 - var(--g) * 1.4);
  text-shadow: 0 1px 8px rgba(0,0,0,.35); }
.orl-top { display: flex; align-items: center; gap: .6em; }
.orl-top svg { width: 1.9em; height: 1.9em; fill: #fff; flex: none; }
.orl-top span { font-size: .74em; line-height: 1.12; font-weight: 500; letter-spacing: -.005em; }
.orl-info { padding-bottom: calc(var(--ch) * .085); }
.orl-info small, .orl-last small { display: block; font-size: .54em; letter-spacing: .06em; text-transform: uppercase; opacity: .9; font-weight: 600; }
.orl-row { display: flex; align-items: center; justify-content: space-between; gap: .4em; margin: .15em 0 .7em; }
.orl-num { font-size: 1.02em; font-weight: 500; letter-spacing: .02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.orl-name { font-size: .92em; font-weight: 500; text-transform: uppercase; letter-spacing: .015em; margin: .15em 0 .7em; white-space: nowrap; }
.orl-last { margin: 0; align-items: flex-end; justify-content: flex-start; gap: 1.6em; }
.orl-last span { display: inline-block; margin-top: .15em; font-size: .92em; font-weight: 500; font-variant-numeric: tabular-nums; }
.orl-last .orl-ib { margin-left: auto; }
.orl-mask { position: relative; display: inline-grid; vertical-align: bottom; overflow: hidden; }
.orl-mask b, .orl-mask em { grid-area: 1 / 1; font-style: normal; font-weight: inherit; justify-self: center; transition: transform .42s cubic-bezier(.3,1.3,.5,1), opacity .3s; }
.orl-mask b { transform: translateY(100%); opacity: 0; }
.orl-mask[data-show="1"] b { transform: none; opacity: 1; }
.orl-mask[data-show="1"] em { transform: translateY(-100%); opacity: 0; }
.orl-mask:nth-of-type(2) b, .orl-mask:nth-of-type(2) em { transition-delay: .06s; }
.orl-ib { flex: none; width: 1.75em; height: 1.75em; border-radius: 50%; border: 0; padding: 0; display: grid; place-items: center; cursor: pointer; color: #fff;
  background: rgba(255,255,255,.2); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: transform .2s cubic-bezier(.3,1.4,.5,1), background .2s; }
.orl-ib:hover { background: rgba(255,255,255,.32); }
.orl-ib:active { transform: scale(.9); }
.orl-ib svg { width: 58%; height: 58%; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
.orl-card[data-on="0"] .orl-ib { pointer-events: none; }
/* the ghost: frosted glass with a lit rim, where a card fades out at the ends */
.orl-glass { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: var(--g);
  background: linear-gradient(180deg, rgba(255,255,255,.05), rgba(255,255,255,.012) 45%, rgba(255,255,255,0));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 1px rgba(255,255,255,.06); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); }

/* phone: the headline breaks in two, sized by the width; three cards, the centre one large */
@container (max-width: 640px) {
  .orl-in { --u: calc(100cqw / 390); --cw: min(calc(238 * var(--u)), 28.5cqh); --ch: calc(var(--cw) * 1.45); }
  .orl-nav { left: 16px; right: 16px; top: 14px; height: 40px; grid-template-columns: 1fr auto; }
  .orl-links, .orl-root .orl-login { display: none; }
  .orl-logo { font-size: 21px; gap: 9px; }
  .orl-logo svg { width: 25px; height: 25px; }
  .orl-root .orl-open { height: 36px; padding: 0 16px; font-size: 13px; }
  .orl-menu { display: grid; align-content: center; justify-items: center; gap: 5px; width: 36px; height: 36px; border-radius: 50%; border: 0; background: #1b1b22; cursor: pointer; }
  .orl-menu i { display: block; width: 14px; height: 1.5px; border-radius: 1px; background: #ececf1; }
  .orl-copy { top: 78px; padding: 0 16px; }
  .orl-ann { height: 30px; font-size: 11.5px; padding: 0 12px; gap: 5px; }
  .orl-more svg { width: 10px; height: 10px; }
  .orl-h1 { margin-top: 20px; }
  .orl-l1 { font-size: calc(11.6cqw); line-height: 1.04; letter-spacing: -.02em; max-width: 9.2em; text-wrap: balance; }
  .orl-l2 { font-size: calc(5.6cqw); margin-top: 8px; }
  .orl-p { margin-top: 14px; font-size: 13.5px; line-height: 1.55; max-width: 330px; }
  .orl-cta { margin-top: 18px; height: 42px; font-size: 14px; padding: 0 6px 0 18px; gap: 10px; }
  .orl-disc { width: 30px; height: 30px; }
  .orl-stage { top: calc(100% - var(--ch) * .96); perspective: calc(var(--cw) * 4.2); }
  .orl-streaks { height: calc(var(--ch) * 1.4); }
}
@container (max-height: 700px) and (max-width: 640px) { .orl-p { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .orl-ann::before, .orl-ann::after { animation: none; }
  .orl-mask b, .orl-mask em { transition: none; }
}
`;
