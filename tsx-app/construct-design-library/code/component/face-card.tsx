"use client";
// Construct Design · face-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=face-card

/**
 * FACE CARD
 *
 * A bank card that carries the holder's portrait, printed as a halftone dot
 * screen: a soft duotone of the photo underneath and a 45° screen of dots on
 * top, each dot sized by the brightness under it, tinted violet, amber or
 * teal. Over it, in white: the mark, the card number with a copy button, the
 * holder, the expiry and the CVV with an eye button.
 *
 * Point at it and it tilts toward you, a sheen slides across, and the dots
 * under your pointer swell like a lens. The eye rolls the hidden digits open
 * (and shut); the copy button copies the number and turns into a tick. Left
 * alone, a light sweeps across the print every few seconds, the dots breathe,
 * the card sways a little, and now and then it shows its digits for a moment.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FaceCard face="/me.jpg" ink="#17c3b2" holder="Ines M. Carver" number="4920 5530 2291 1554" />
 *
 * Props
 *   face       the portrait photograph (any photo; it is set in dots)  "/design/components/face-card/face.webp"
 *   ink        the duotone tint                                         "#8a63ff"
 *   label      the small line beside the mark ("\n" breaks it)          "Portrait\nCard"
 *   holder     the name on the card                                     "Ines M. Carver"
 *   number     the card number (the first and last four always show)    "4920 5530 2291 1554"
 *   exp        the expiry                                               "07/28"
 *   cvv        the security code (its first figure shows)               "205"
 *   onReveal   called with true/false when the digits open or close
 *   onCopy     called with the number when it is copied
 *   sound      a soft click on the eye, a tick on copy                  true
 *   autoplay   shows the digits by itself now and then, silently,
 *              while nobody is on it; set false in your app             true
 *
 * Keyboard: Tab to the copy button and the eye; Enter or Space presses them.
 * Reduced motion: no sway, no sweep, no breathing; the digits change at once.
 * Self-demo: the copied tick turns back after 1.6 s, the autoplay reveal hides
 * itself after 1.8 s (delete those timers in your app).
 * Sound: silent until the visitor interacts, when `sound` is false, and under
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  face?: string;
  ink?: string;
  label?: string;
  holder?: string;
  number?: string;
  exp?: string;
  cvv?: string;
  onReveal?: (shown: boolean) => void;
  onCopy?: (number: string) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const W = 196, H = 284; // the card, in px
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick. Silent when `sound` is false, under
   <html data-cd-mute="1">, and until the visitor has touched the page. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number, d = 0.03, g = 0.035) => {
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
   The photo becomes a print: a soft duotone from a small blurred copy, then a
   45° screen of dots whose radius follows the brightness. Built once; each
   frame only the radii change (breath, the sweep, the lens). */
type Screen = { base: HTMLCanvasElement; pts: Float32Array; n: number; cell: number; dot: string };
const hex = (h: string): [number, number, number] => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "0").slice(0, 6);
  const n = parseInt(f, 16);
  return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [138, 99, 255];
};
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);

function buildScreen(img: HTMLImageElement, w: number, h: number, ink: string, cell: number): Screen | null {
  const gw = Math.round(w / 2), gh = Math.round(h / 2);
  const c = document.createElement("canvas");
  c.width = gw;
  c.height = gh;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g || !img.naturalWidth) return null;
  const s = Math.max(gw / img.naturalWidth, gh / img.naturalHeight);
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  g.filter = "blur(1.1px)";
  g.drawImage(img, (gw - dw) / 2, (gh - dh) * 0.42, dw, dh);
  g.filter = "none";
  const data = g.getImageData(0, 0, gw, gh);
  const px = data.data;
  const L = new Float32Array(gw * gh);
  const hist = new Uint32Array(256);
  for (let i = 0; i < L.length; i++) {
    const v = px[i * 4] * 0.299 + px[i * 4 + 1] * 0.587 + px[i * 4 + 2] * 0.114;
    L[i] = v;
    hist[v | 0]++;
  }
  let acc = 0, lo = 0, hi = 255;
  for (let i = 0; i < 256; i++) { acc += hist[i]; if (acc > L.length * 0.04) { lo = i; break; } }
  acc = 0;
  for (let i = 255; i >= 0; i--) { acc += hist[i]; if (acc > L.length * 0.01) { hi = i; break; } }
  const span = Math.max(20, hi - lo);
  const T = hex(ink), K = [7, 7, 12], Wh = [255, 255, 255];
  const dark = mix(K, T, 0.3), mid = mix(K, T, 0.86), top = mix(T, Wh, 0.3);
  for (let y = 0; y < gh; y++) {
    for (let x = 0; x < gw; x++) {
      const i = y * gw + x;
      const vx = (x / gw - 0.5) * 2, vy = (y / gh - 0.38) * 1.6;
      const l = Math.min(1, Math.max(0, (L[i] - lo) / span)) * (1 - 0.32 * Math.min(1, vx * vx * 0.6 + vy * vy * 0.5));
      L[i] = l;
      const col = l < 0.5 ? mix(dark, mid, l / 0.5) : mix(mid, top, (l - 0.5) / 0.5);
      px[i * 4] = col[0] * 0.84;
      px[i * 4 + 1] = col[1] * 0.84;
      px[i * 4 + 2] = col[2] * 0.84;
      px[i * 4 + 3] = 255;
    }
  }
  g.putImageData(data, 0, 0);
  const K2 = Math.SQRT1_2, list: number[] = [];
  const reach = Math.ceil(((w + h) * K2) / cell) + 2;
  for (let a = -reach; a <= reach; a++) {
    for (let b = -reach; b <= reach; b++) {
      const u = (a + 0.5) * cell, v = (b + 0.5) * cell;
      const x = (u - v) * K2 + w / 2, y = (u + v) * K2 + h / 2;
      if (x < -cell || y < -cell || x > w + cell || y > h + cell) continue;
      const sx = Math.min(gw - 1, Math.max(0, Math.round((x / w) * gw))), sy = Math.min(gh - 1, Math.max(0, Math.round((y / h) * gh)));
      list.push(x, y, L[sy * gw + sx]);
    }
  }
  const d = mix(T, Wh, 0.42);
  return { base: c, pts: new Float32Array(list), n: list.length / 3, cell, dot: `rgb(${d.map((v) => Math.round(v)).join(",")})` };
}

function drawScreen(ctx: CanvasRenderingContext2D, S: Screen, dpr: number, breath: number, sweep: number, lens: { x: number; y: number; k: number } | null) {
  const { pts, n, cell } = S;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.drawImage(S.base, 0, 0, W, H);
  ctx.fillStyle = S.dot;
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  const span = W + H * 0.4;
  for (let i = 0; i < n; i++) {
    const x = pts[i * 3], y = pts[i * 3 + 1], l = pts[i * 3 + 2];
    let k = breath;
    if (sweep > -1) { const q = (x + y * 0.4) / span - sweep; k += 0.42 * Math.exp(-(q * q) / 0.012); }
    let lb = 0;
    if (lens) { const dx = x - lens.x, dy = y - lens.y; lb = lens.k * Math.exp(-(dx * dx + dy * dy) / 1100); k += 0.6 * lb; }
    const r = cell * ((0.04 + 0.5 * l) * k + 0.32 * lb);
    if (r < 0.2) continue;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, Math.min(r, cell * 0.74), 0, 6.2832);
  }
  ctx.fill();
  ctx.globalAlpha = 1;
  if (sweep > -1) {
    const g = ctx.createLinearGradient(0, 0, W, H * 0.4);
    const c0 = Math.min(0.98, Math.max(0.02, sweep));
    g.addColorStop(Math.max(0, c0 - 0.12), "rgba(255,255,255,0)");
    g.addColorStop(c0, "rgba(255,255,255,0.10)");
    g.addColorStop(Math.min(1, c0 + 0.12), "rgba(255,255,255,0)");
    ctx.globalCompositeOperation = "lighter";
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "source-over";
  }
}

const Mark = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <circle cx="6.5" cy="6.5" r="5.5" />
    <circle cx="17.5" cy="6.5" r="3.9" />
    <circle cx="6.5" cy="17.5" r="3.9" />
    <circle cx="17.5" cy="17.5" r="2.4" />
  </svg>
);

export default function FaceCard({
  face = "/design/components/face-card/face.webp",
  ink = "#8a63ff",
  label = "Portrait\nCard",
  holder = "Ines M. Carver",
  number = "4920 5530 2291 1554",
  exp = "07/28",
  cvv = "205",
  onReveal,
  onCopy,
  sound = true,
  autoplay = true,
}: Props) {
  const card = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  const tick = useTick(sound);
  const touched = useRef(-1e9);
  const live = useRef({ autoplay, onReveal });
  live.current = { autoplay, onReveal };

  useEffect(() => {
    const el = card.current, c = cv.current;
    if (!el || !c) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const ctx = c.getContext("2d");
    let S: Screen | null = null, dead = false, raf = 0, prev = 0, T = 0, seen = true, nextShow = 4.5, frameNo = 0;
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let ptr: { x: number; y: number } | null = null;
    const lens = { x: W / 2, y: H / 2, k: 0 };

    const im = new Image();
    im.decoding = "async";
    im.crossOrigin = "anonymous";
    im.onload = () => {
      if (dead) return;
      try { S = buildScreen(im, W, H, ink, 3); } catch { S = null; /* a photo from another origin without CORS can't be read */ }
      if (ctx && S) drawScreen(ctx, S, dpr, 1, -1, null);
    };
    im.src = face;

    const apply = () => {
      el.style.transform = `perspective(900px) rotateY(${r2(tilt.x)}deg) rotateX(${r2(tilt.y)}deg)`;
      el.style.setProperty("--sx", String(r2(0.5 + tilt.x / 18)));
      el.style.setProperty("--sh", String(r2(Math.min(1, (Math.abs(tilt.x) + Math.abs(tilt.y)) / 8))));
    };
    const frame = (dt: number, now: number) => {
      T += dt / 1000;
      frameNo++;
      const idle = now - touched.current > 6000;
      if (!ptr) {
        // a slow sway while nobody is on it
        tilt.tx = Math.sin(T * 0.55) * 5;
        tilt.ty = Math.sin(T * 0.4 + 1) * 3;
      }
      const ke = 1 - Math.exp(-dt / 130);
      tilt.x += (tilt.tx - tilt.x) * ke;
      tilt.y += (tilt.ty - tilt.y) * ke;
      lens.k += ((ptr ? 1 : 0) - lens.k) * ke;
      if (ptr) { lens.x += (ptr.x - lens.x) * ke * 1.6; lens.y += (ptr.y - lens.y) * ke * 1.6; }
      apply();
      if (live.current.autoplay && idle) {
        nextShow -= dt / 1000;
        if (nextShow <= 0) {
          nextShow = 7;
          setShown(true);
          window.setTimeout(() => { if (!dead && performance.now() - touched.current > 6000) setShown(false); }, 1800);
        }
      }
      if (S && ctx && frameNo % 2 === 0) {
        const cyc = (T * 0.2) % 1;
        drawScreen(ctx, S, dpr, 1 + 0.06 * Math.sin(T * 1.25), cyc < 0.52 ? -0.2 + (cyc / 0.52) * 1.4 : -1, lens.k > 0.01 ? lens : null);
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
      if (reduced.matches) { tilt.x = tilt.tx = 0; tilt.y = tilt.ty = 0; apply(); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      touched.current = performance.now();
      const r = el.getBoundingClientRect();
      const kx = (e.clientX - r.left) / r.width, ky = (e.clientY - r.top) / r.height;
      ptr = { x: kx * W, y: ky * H };
      tilt.tx = (kx - 0.5) * 16;
      tilt.ty = -(ky - 0.5) * 12;
      if (reduced.matches && S && ctx) drawScreen(ctx, S, dpr, 1, -1, { ...ptr, k: 1 });
      kick();
    };
    const leave = () => {
      ptr = null;
      tilt.tx = 0;
      tilt.ty = 0;
      if (reduced.matches && S && ctx) drawScreen(ctx, S, dpr, 1, -1, null);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [face, ink]);

  const g = number.split(" ");
  const first = g[0] ?? "", last = g[g.length - 1] ?? "", middle = g.slice(1, -1);
  const eye = () => {
    touched.current = performance.now();
    tick(shown ? 900 : 1300, shown ? 700 : 1800);
    setShown((v) => { live.current.onReveal?.(!v); return !v; });
  };
  const copy = () => {
    touched.current = performance.now();
    tick(2200, 1600, 0.025);
    try { void navigator.clipboard?.writeText(number.replace(/\s/g, "")).catch(() => {}); } catch { /* fine */ }
    onCopy?.(number);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div ref={card} className="fcd-card" style={{ "--ink": ink } as CSSProperties}>
      <style>{css}</style>
      <canvas ref={cv} className="fcd-ht" aria-hidden />
      <i className="fcd-shade" aria-hidden />
      <i className="fcd-sheen" aria-hidden />
      <div className="fcd-face">
        <div className="fcd-top">
          <Mark />
          <span>{label.split("\n").map((l, i) => <span key={i}>{l}</span>)}</span>
        </div>
        <div className="fcd-info">
          <small>Card no.</small>
          <div className="fcd-row">
            <span className="fcd-num" aria-label={shown ? number : `Card ending ${last}`}>
              {first}{" "}
              {middle.map((m, i) => (
                <span key={i}>
                  <span className="fcd-mask" data-show={shown ? "1" : "0"} style={{ "--d": `${i * 60}ms` } as CSSProperties}><b>{m}</b><em>{"*".repeat(m.length)}</em></span>{" "}
                </span>
              ))}
              {last}
            </span>
            <button type="button" className="fcd-ib" aria-label={copied ? "Copied" : "Copy card number"} onClick={copy}>
              {copied
                ? <svg viewBox="0 0 16 16" aria-hidden><path d="M3.6 8.4l2.8 2.7 6-6.2" /></svg>
                : <svg viewBox="0 0 16 16" aria-hidden><rect x="5.2" y="5.2" width="7.6" height="7.6" rx="2" /><path d="M10.6 3.4a2 2 0 0 0-1.9-1.4H4.2A2.2 2.2 0 0 0 2 4.2v4.5a2 2 0 0 0 1.4 1.9" /></svg>}
            </button>
          </div>
          <small>Card holder</small>
          <div className="fcd-name">{holder}</div>
          <div className="fcd-row fcd-last">
            <div><small>Exp date</small><span>{exp}</span></div>
            <div><small>CVV</small><span className="fcd-mask" data-show={shown ? "1" : "0"} style={{ "--d": "120ms" } as CSSProperties}><b>{cvv}</b><em>{cvv.slice(0, 1)}{"*".repeat(Math.max(0, cvv.length - 1))}</em></span></div>
            <button type="button" className="fcd-ib" aria-pressed={shown} aria-label={shown ? "Hide card details" : "Show card details"} onClick={eye}>
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M1.6 8s2.4-4.4 6.4-4.4S14.4 8 14.4 8s-2.4 4.4-6.4 4.4S1.6 8 1.6 8Z" />
                <circle cx="8" cy="8" r="1.9" />
                <path className="fcd-slash" d="M2.6 13.4L13.4 2.6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
      <p className="fcd-sr" aria-live="polite">{shown ? "Card details shown" : ""}{copied ? "Card number copied" : ""}</p>
    </div>
  );
}

const css = `
.fcd-card { --sx: .5; --sh: 0; position: relative; width: ${W}px; height: ${H}px; border-radius: 15px; overflow: hidden; flex: none; color: #fff; font-size: 12.5px;
  background: #111018; box-shadow: 0 0 0 1px rgba(255,255,255,.08) inset, 0 28px 50px -24px rgba(0,0,0,.85), 0 0 60px -20px color-mix(in srgb, var(--ink) 55%, transparent);
  will-change: transform; touch-action: none; user-select: none; -webkit-user-select: none; font-family: inherit; }
.fcd-card *, .fcd-card *::before, .fcd-card *::after { box-sizing: border-box; }
.fcd-ht { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.fcd-shade { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(180deg, color-mix(in srgb, var(--ink) 30%, transparent) 0%, transparent 30%, transparent 46%, rgba(8,6,14,.4) 80%, rgba(8,6,14,.6) 100%); }
.fcd-sheen { position: absolute; inset: 0; pointer-events: none; mix-blend-mode: screen; opacity: calc(.35 + var(--sh) * .65);
  background: linear-gradient(115deg, transparent calc(var(--sx) * 100% - 34%), rgba(255,255,255,.18) calc(var(--sx) * 100% - 6%), transparent calc(var(--sx) * 100% + 22%)),
    linear-gradient(180deg, rgba(255,255,255,.10), transparent 18%); }
.fcd-face { position: absolute; inset: 0; padding: 14px 13px 16px; display: flex; flex-direction: column; justify-content: space-between; text-shadow: 0 1px 8px rgba(0,0,0,.35); }
.fcd-top { display: flex; align-items: center; gap: 8px; }
.fcd-top svg { width: 24px; height: 24px; fill: #fff; flex: none; }
.fcd-top > span { display: flex; flex-direction: column; font-size: 9.5px; line-height: 1.12; font-weight: 500; }
.fcd-info small { display: block; font-size: 6.8px; letter-spacing: .06em; text-transform: uppercase; opacity: .9; font-weight: 600; }
.fcd-row { display: flex; align-items: center; justify-content: space-between; gap: 4px; margin: 2px 0 9px; }
.fcd-num { font-size: 12.6px; font-weight: 500; letter-spacing: .02em; font-variant-numeric: tabular-nums; white-space: nowrap; }
.fcd-name { font-size: 11.4px; font-weight: 500; text-transform: uppercase; letter-spacing: .015em; margin: 2px 0 9px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fcd-last { margin: 0; align-items: flex-end; justify-content: flex-start; gap: 20px; }
.fcd-last span { display: inline-block; margin-top: 2px; font-size: 11.4px; font-weight: 500; font-variant-numeric: tabular-nums; }
.fcd-last .fcd-ib { margin-left: auto; }
.fcd-mask { position: relative; display: inline-grid !important; vertical-align: bottom; overflow: hidden; margin: 0 !important; font-size: inherit !important; }
.fcd-mask b, .fcd-mask em { grid-area: 1 / 1; font-style: normal; font-weight: inherit; justify-self: center; transition: transform .42s cubic-bezier(.3,1.3,.5,1) var(--d, 0ms), opacity .3s var(--d, 0ms); }
.fcd-mask b { transform: translateY(100%); opacity: 0; }
.fcd-mask[data-show="1"] b { transform: none; opacity: 1; }
.fcd-mask[data-show="1"] em { transform: translateY(-100%); opacity: 0; }
.fcd-ib { flex: none; width: 23px; height: 23px; border-radius: 50%; border: 0; padding: 0; display: grid; place-items: center; cursor: pointer; color: #fff;
  background: rgba(255,255,255,.2); box-shadow: inset 0 0 0 1px rgba(255,255,255,.24); -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
  transition: transform .2s cubic-bezier(.3,1.4,.5,1), background .2s; }
.fcd-ib:hover { background: rgba(255,255,255,.34); }
.fcd-ib:active { transform: scale(.88); }
.fcd-ib:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.fcd-ib svg { width: 13px; height: 13px; fill: none; stroke: currentColor; stroke-width: 1.4; stroke-linecap: round; stroke-linejoin: round; }
.fcd-slash { stroke-dasharray: 16; stroke-dashoffset: 0; transition: stroke-dashoffset .3s ease; }
.fcd-ib[aria-pressed="true"] .fcd-slash { stroke-dashoffset: 16; }
.fcd-sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); }
@media (prefers-reduced-motion: reduce) {
  .fcd-mask b, .fcd-mask em, .fcd-slash { transition: none; }
}
`;
