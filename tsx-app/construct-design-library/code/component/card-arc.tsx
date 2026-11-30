"use client";
// Construct Design · card-arc. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=card-arc

/**
 * CARD ARC
 *
 * A card picker shaped like the inside of a ring: tall bank cards stand on an
 * arc, the ones at the sides lean in and grow a little, the centre one sits
 * highest, and at both ends the arc fades into ghost cards of frosted glass.
 * Behind the cards, horizontal streaks of coloured light shoot sideways.
 * Each card is a portrait printed as a halftone dot screen, tinted violet,
 * amber or teal, with its number and holder in white.
 *
 * Turn it with the arrows, a drag (it carries your speed), a click on a side
 * card, or the left and right keys; it lands on a card with a small spring
 * and says which one is chosen. Left alone it turns by itself every few
 * seconds, and a light sweeps across the card in the middle.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CardArc onChange={(card) => setPaymentCard(card.number)} />
 *
 * Props
 *   cards     { face, ink, holder, number, exp, mirror? }[]     six cards
 *             face is a photo (set in dots), ink its tint
 *   start     the card in the centre at first                    1
 *   interval  seconds between turns while left alone             3.6
 *   streaks   how much light runs behind, 0–1.4                  1
 *   onChange  called with the card that comes to the centre
 *   sound     a soft tick as a card lands                        true
 *   autoplay  turns by itself, silently, while nobody is on it;
 *             set false in your app                              true
 *
 * Keyboard: Tab to the arc, left and right turn it; the two round buttons do
 * the same. The chosen card is announced.
 * Reduced motion: the arc changes card at once, no sweep, still streaks.
 * Sound: silent until the visitor interacts, when `sound` is false, and under
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

type ArcCard = { face: string; ink: string; holder: string; number: string; exp: string; mirror?: boolean };
type Props = {
  cards?: ArcCard[];
  start?: number;
  interval?: number;
  streaks?: number;
  onChange?: (card: ArcCard, index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const PIC = "/design/components/card-arc";
const CARDS: ArcCard[] = [
  { face: `${PIC}/face-1.webp`, ink: "#8a63ff", holder: "Maren K. Odell", number: "4920 7718 3305 0947", exp: "09/29" },
  { face: `${PIC}/face-2.webp`, ink: "#ff9124", holder: "Tomas R. Vidal", number: "4920 1184 6627 9456", exp: "12/30" },
  { face: `${PIC}/face-3.webp`, ink: "#17c3b2", holder: "Ines M. Carver", number: "4920 5530 2291 1554", exp: "07/28" },
  { face: `${PIC}/face-1.webp`, ink: "#8a63ff", holder: "Audra L. Penn", number: "4920 0472 8816 3021", exp: "03/31", mirror: true },
  { face: `${PIC}/face-2.webp`, ink: "#ff9124", holder: "Jonah E. Wren", number: "4920 6639 1407 7788", exp: "11/29", mirror: true },
  { face: `${PIC}/face-3.webp`, ink: "#17c3b2", holder: "Selma T. Rowe", number: "4920 2285 9930 4410", exp: "05/30", mirror: true },
];
const STEP = 14; // degrees between cards on the ring
const r2 = (n: number) => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ sound */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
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
      amp.gain.exponentialRampToValueAtTime(0.03, t + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.028);
      amp.connect(a.destination);
      const o = a.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(1700, t);
      o.frequency.exponentialRampToValueAtTime(1100, t + 0.028);
      o.connect(amp);
      o.start(t);
      o.stop(t + 0.04);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

/* ------------------------------------------------------------------ halftone */
type Screen = { base: HTMLCanvasElement; pts: Float32Array; n: number; w: number; h: number; cell: number; dot: string };
const hex = (h: string): [number, number, number] => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "0").slice(0, 6);
  const n = parseInt(f, 16);
  return Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [138, 99, 255];
};
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);

function buildScreen(img: HTMLImageElement, w: number, h: number, ink: string, mirror: boolean, cell: number): Screen | null {
  const gw = Math.max(8, Math.round(w / 2)), gh = Math.max(8, Math.round(h / 2));
  const c = document.createElement("canvas");
  c.width = gw;
  c.height = gh;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g || !img.naturalWidth) return null;
  const zoom = mirror ? 1.26 : 1;
  const s = Math.max(gw / img.naturalWidth, gh / img.naturalHeight) * zoom;
  const dw = img.naturalWidth * s, dh = img.naturalHeight * s;
  g.save();
  if (mirror) { g.translate(gw, 0); g.scale(-1, 1); }
  g.filter = "blur(0.8px)";
  g.drawImage(img, (gw - dw) / 2, (gh - dh) * (mirror ? 0.18 : 0.42), dw, dh);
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
  return { base: c, pts: new Float32Array(list), n: list.length / 3, w, h, cell, dot: `rgb(${d.map((v) => Math.round(v)).join(",")})` };
}

function drawScreen(ctx: CanvasRenderingContext2D, S: Screen, dpr: number, breath: number, sweep: number) {
  const { w, h, pts, n, cell } = S;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.drawImage(S.base, 0, 0, w, h);
  ctx.fillStyle = S.dot;
  ctx.globalAlpha = 0.8;
  ctx.beginPath();
  const span = w + h * 0.4;
  for (let i = 0; i < n; i++) {
    const x = pts[i * 3], y = pts[i * 3 + 1], l = pts[i * 3 + 2];
    let k = breath;
    if (sweep > -1) { const q = (x + y * 0.4) / span - sweep; k += 0.42 * Math.exp(-(q * q) / 0.012); }
    const r = cell * (0.04 + 0.5 * l) * k;
    if (r < 0.2) continue;
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, Math.min(r, cell * 0.74), 0, 6.2832);
  }
  ctx.fill();
  ctx.globalAlpha = 1;
}

/* ------------------------------------------------------------------ streaks
   drawn small and scaled up: the scaling is the motion blur */
type Streak = { x: number; y: number; len: number; th: number; v: number; c: string; a: number; ph: number };
const COLS = ["255,214,64", "150,110,255", "40,212,196", "255,226,92", "255,160,48", "120,140,255", "176,132,255"];
function seedStreaks(w: number, h: number, count: number): Streak[] {
  let s = 11;
  const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: count }, (_, i) => ({
    x: rnd() * w, y: h * (0.1 + 0.8 * rnd()), len: w * (0.05 + 0.16 * rnd()), th: 1.1 + 3 * rnd() * rnd(),
    v: (rnd() < 0.5 ? -1 : 1) * w * (0.015 + 0.06 * rnd()), c: COLS[i % COLS.length], a: 0.7 + 0.3 * rnd(), ph: rnd() * 6.28,
  }));
}
function drawStreaks(ctx: CanvasRenderingContext2D, list: Streak[], w: number, h: number, t: number, amount: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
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
    g.addColorStop(s.v > 0 ? 0.72 : 0.28, `rgba(${s.c},${r2(Math.min(1, a))})`);
    g.addColorStop(1, `rgba(${s.c},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(x, s.y - s.th / 2, len, s.th);
    if (s.th > 1.6) {
      ctx.fillStyle = `rgba(255,250,235,${r2(Math.min(1, a * 0.5))})`;
      ctx.fillRect(x + len * 0.28, s.y - 0.4, len * 0.5, 0.8);
    }
  }
  ctx.globalCompositeOperation = "source-over";
}

const Mark = () => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <circle cx="6.5" cy="6.5" r="5.5" />
    <circle cx="17.5" cy="6.5" r="3.9" />
    <circle cx="6.5" cy="17.5" r="3.9" />
    <circle cx="17.5" cy="17.5" r="2.4" />
  </svg>
);

export default function CardArc({ cards = CARDS, start = 1, interval = 3.6, streaks = 1, onChange, sound = true, autoplay = true }: Props) {
  const list = cards.length >= 3 ? cards : CARDS;
  const N = list.length;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const streakCv = useRef<HTMLCanvasElement>(null);
  const cardEls = useRef<(HTMLDivElement | null)[]>([]);
  const cvs = useRef<(HTMLCanvasElement | null)[]>([]);
  const s0 = ((Math.round(start) % N) + N) % N;
  const [center, setCenter] = useState(s0);
  const tick = useTick(sound);
  const api = useRef({ go: (_d: number, _user: boolean) => {} });
  const live = useRef({ interval, streaks, autoplay, onChange, tick, list });
  live.current = { interval, streaks, autoplay, onChange, tick, list };
  const key = list.map((c) => c.face + c.ink + (c.mirror ? "m" : "")).join("|");

  useEffect(() => {
    const el = root.current, st = stage.current, sc = streakCv.current;
    if (!el || !st || !sc) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const wrap = (v: number) => ((((v + N / 2) % N) + N) % N) - N / 2;
    let seen = true, raf = 0, prev = 0, T = 0, frameNo = 0, dead = false;
    let lastTouch = -1e9, nextTurn = 2.4;
    let off = s0, vel = 0, target = s0, centreIdx = s0;
    let drag: { x: number; off: number; id: number; moved: boolean; t: number; v: number; hit: number } | null = null;
    let cw = 128, ch = 186, sw = 160, sh = 60;
    const screens: (Screen | null)[] = list.map(() => null);
    const imgs = new Map<string, HTMLImageElement>();
    let streakList: Streak[] = [];
    const sctx = sc.getContext("2d");

    const rebuild = () => {
      const c0 = cardEls.current[0];
      if (!c0) return;
      cw = c0.offsetWidth || cw;
      ch = c0.offsetHeight || ch;
      const cell = Math.max(2.4, cw / 52);
      live.current.list.forEach((card, i) => {
        const cv = cvs.current[i], im = imgs.get(card.face);
        if (!cv) return;
        cv.width = Math.round(cw * dpr);
        cv.height = Math.round(ch * dpr);
        try { screens[i] = im ? buildScreen(im, cw, ch, card.ink, !!card.mirror, cell) : null; } catch { screens[i] = null; }
        const ctx = cv.getContext("2d"), S = screens[i];
        if (ctx && S) drawScreen(ctx, S, dpr, 1, -1);
      });
      sw = Math.max(60, Math.round(sc.offsetWidth / 2.5));
      sh = Math.max(24, Math.round(sc.offsetHeight / 2.5));
      sc.width = sw;
      sc.height = sh;
      streakList = seedStreaks(sw, sh, 30);
      if (sctx) drawStreaks(sctx, streakList, sw, sh, T + 3, live.current.streaks);
    };
    Array.from(new Set(list.map((c) => c.face))).forEach((src) => {
      const im = new Image();
      im.decoding = "async";
      im.crossOrigin = "anonymous";
      im.onload = () => { if (dead) return; imgs.set(src, im); rebuild(); };
      im.src = src;
    });

    const spacing = () => cw * 1.04;
    const place = () => {
      const R = spacing() / Math.sin((STEP * Math.PI) / 180);
      let best = 0, bestD = 9;
      list.forEach((_, i) => {
        const c = cardEls.current[i];
        if (!c) return;
        const s = wrap(i - off), as = Math.abs(s);
        if (as < bestD) { bestD = as; best = i; }
        const a = (s * STEP * Math.PI) / 180;
        const near = Math.max(0, 1 - as);
        const ghost = Math.min(1, Math.max(0, (as - 1.15) / 0.7));
        const vis = Math.min(1, Math.max(0, (2.75 - as) / 0.55));
        c.style.transform = `translate3d(${r2(R * Math.sin(a))}px, ${r2(-ch * 0.05 * near)}px, ${r2(R * (1 - Math.cos(a)))}px) rotateY(${r2(-s * STEP)}deg) scale(${r2(1 - ghost * 0.08)})`;
        c.style.opacity = String(r2(vis));
        c.style.zIndex = String(10 - Math.round(as * 2));
        c.style.setProperty("--g", String(r2(ghost)));
        c.style.visibility = vis < 0.01 ? "hidden" : "visible";
      });
      if (best !== centreIdx) {
        centreIdx = best;
        setCenter(best);
        const card = live.current.list[best];
        if (card) live.current.onChange?.(card, best);
      }
    };
    const frame = (dt: number, now: number) => {
      T += dt / 1000;
      frameNo++;
      if (live.current.autoplay && now - lastTouch > 6000 && !drag) {
        nextTurn -= dt / 1000;
        if (nextTurn <= 0) { nextTurn = Math.max(1.5, live.current.interval); target += 1; }
      }
      if (!drag) {
        const a = (target - off) * 70 - vel * 13;
        vel += a * (dt / 1000);
        off += vel * (dt / 1000);
        if (Math.abs(target - off) < 0.0005 && Math.abs(vel) < 0.001) { off = target; vel = 0; }
      }
      place();
      if (frameNo % 2 === 0) {
        list.forEach((_, i) => {
          const S = screens[i], cv = cvs.current[i];
          if (!S || !cv || Math.abs(wrap(i - off)) > 1.9) return;
          const ctx = cv.getContext("2d");
          if (!ctx) return;
          const cyc = (T * 0.22 + i * 0.37) % 1;
          drawScreen(ctx, S, dpr, 1 + 0.06 * Math.sin(T * 1.25 + i * 1.7), cyc < 0.52 ? -0.2 + (cyc / 0.52) * 1.4 : -1);
        });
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
      if (reduced.matches) { off = target; vel = 0; place(); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    api.current.go = (d: number, user: boolean) => {
      if (user) { lastTouch = performance.now(); nextTurn = live.current.interval; live.current.tick(); }
      target = Math.round(target + d);
      kick();
    };

    const now = () => performance.now();
    const down = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button")) return;
      lastTouch = now();
      const hitEl = (e.target as HTMLElement).closest("[data-crc-i]") as HTMLElement | null;
      drag = { x: e.clientX, off, id: e.pointerId, moved: false, t: now(), v: 0, hit: hitEl ? Number(hitEl.dataset.crcI) : -1 };
      vel = 0;
      try { st.setPointerCapture(e.pointerId); } catch { /* fine */ }
    };
    const move = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      lastTouch = now();
      const k = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1;
      const dx = (e.clientX - drag.x) / k;
      if (Math.abs(dx) > 4) drag.moved = true;
      const n = drag.off - dx / spacing();
      drag.v = (n - off) / Math.max(1, now() - drag.t);
      drag.t = now();
      off = n;
      place();
      kick();
    };
    const up = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      const d = drag;
      drag = null;
      if (d.moved) {
        const t2 = Math.round(off + Math.max(-0.8, Math.min(0.8, d.v * 120)));
        if (t2 !== target) live.current.tick();
        target = t2;
        vel = d.v * 500;
        if (reduced.matches) { off = target; vel = 0; place(); }
      } else if (d.hit >= 0) {
        const s = Math.round(wrap(d.hit - off));
        if (s !== 0) api.current.go(s, true);
      }
      kick();
    };
    st.addEventListener("pointerdown", down);
    st.addEventListener("pointermove", move);
    st.addEventListener("pointerup", up);
    st.addEventListener("pointercancel", up);
    const touch = () => { lastTouch = now(); };
    el.addEventListener("pointerenter", touch);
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
      st.removeEventListener("pointermove", move);
      st.removeEventListener("pointerup", up);
      st.removeEventListener("pointercancel", up);
      el.removeEventListener("pointerenter", touch);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, N]);

  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); api.current.go(1, true); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); api.current.go(-1, true); }
  };
  const cur = list[center] ?? list[0];

  return (
    <div ref={root} className="crc-root">
      <style>{css}</style>
      <div className="crc-in">
        <div className="crc-view">
        <canvas ref={streakCv} className="crc-streaks" aria-hidden />
        <div ref={stage} className="crc-stage" tabIndex={0} role="group" aria-roledescription="carousel" aria-label="Your cards. Left and right arrows turn the arc." onKeyDown={onKey}>
          {list.map((c, i) => {
            const g = c.number.split(" ");
            return (
              <div key={i} ref={(n) => { cardEls.current[i] = n; }} className="crc-card" data-crc-i={i} aria-hidden={i !== center} style={{ "--ink": c.ink } as CSSProperties}>
                <canvas ref={(n) => { cvs.current[i] = n; }} className="crc-ht" />
                <i className="crc-shade" />
                <div className="crc-face">
                  <div className="crc-top"><Mark /><span>Portrait<br />Card</span></div>
                  <div className="crc-info">
                    <small>Card no.</small>
                    <span className="crc-num">{g[0]} **** **** {g[g.length - 1]}</span>
                    <small>Card holder</small>
                    <span className="crc-name">{c.holder}</span>
                    <small>Exp date</small>
                    <span className="crc-exp">{c.exp}</span>
                  </div>
                </div>
                <i className="crc-glass" />
              </div>
            );
          })}
        </div>
        </div>
        <div className="crc-bar">
          <button type="button" className="crc-btn" aria-label="Previous card" onClick={() => api.current.go(-1, true)}>
            <svg viewBox="0 0 12 12" aria-hidden><path d="M7.4 2.6 4 6l3.4 3.4" /></svg>
          </button>
          <p className="crc-now" aria-live="polite">
            <span className="crc-dot" style={{ background: cur.ink }} />
            <span key={center} className="crc-who">{cur.holder} ·· {cur.number.slice(-4)}</span>
          </p>
          <button type="button" className="crc-btn" aria-label="Next card" onClick={() => api.current.go(1, true)}>
            <svg viewBox="0 0 12 12" aria-hidden><path d="M4.6 2.6 8 6 4.6 9.4" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

const css = `
.crc-root { width: min(100%, 540px); aspect-ratio: 440 / 300; container-type: inline-size; position: relative; font-family: inherit; color: #fff; user-select: none; -webkit-user-select: none; }
.crc-root *, .crc-root *::before, .crc-root *::after { box-sizing: border-box; }
.crc-in { --cw: 25cqw; --ch: calc(var(--cw) * 1.45); position: absolute; inset: 0; overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent); mask-image: linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent); }
.crc-view { position: absolute; left: 0; right: 0; top: 0; height: calc(13cqw + var(--ch) * .93);
  -webkit-mask-image: linear-gradient(180deg, #000 80%, transparent 100%); mask-image: linear-gradient(180deg, #000 80%, transparent 100%); }
.crc-streaks { position: absolute; left: 0; top: calc(12cqw); width: 100%; height: calc(var(--ch) * .85); filter: blur(1.1px) saturate(1.2); pointer-events: none;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent); mask-image: linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent); }
.crc-stage { position: absolute; left: 0; right: 0; top: 13cqw; height: var(--ch); perspective: calc(var(--cw) * 5.4); perspective-origin: 50% 100%;
  touch-action: pan-y; cursor: grab; outline: none; border-radius: 14px; }
.crc-stage:active { cursor: grabbing; }
.crc-stage:focus-visible { box-shadow: 0 0 0 2px rgba(185,162,255,.7); }
.crc-card { --g: 0; position: absolute; left: calc(50% - var(--cw) / 2); top: 0; width: var(--cw); height: var(--ch); border-radius: calc(var(--cw) * .075); overflow: hidden;
  will-change: transform; font-size: calc(var(--cw) * .066); background: rgba(17,16,24,calc(1 - var(--g)));
  box-shadow: 0 22px 40px -22px rgba(0,0,0,calc(.9 - var(--g) * .9)), 0 0 0 1px rgba(255,255,255,.07) inset; }
.crc-ht { position: absolute; inset: 0; width: 100%; height: 100%; display: block; opacity: calc(1 - var(--g)); }
.crc-shade { position: absolute; inset: 0; pointer-events: none; opacity: calc(1 - var(--g));
  background: linear-gradient(180deg, color-mix(in srgb, var(--ink) 30%, transparent) 0%, transparent 30%, transparent 46%, rgba(8,6,14,.4) 80%, rgba(8,6,14,.6) 100%),
    linear-gradient(180deg, rgba(255,255,255,.12), transparent 16%); }
.crc-face { position: absolute; inset: 0; padding: 1.1em 1.05em calc(var(--ch) * .14); display: flex; flex-direction: column; justify-content: space-between; opacity: calc(1 - var(--g) * 1.4); text-shadow: 0 1px 6px rgba(0,0,0,.35); }
.crc-top { display: flex; align-items: center; gap: .55em; }
.crc-top svg { width: 1.9em; height: 1.9em; fill: #fff; flex: none; }
.crc-top span { font-size: .74em; line-height: 1.12; font-weight: 500; }
.crc-info { display: flex; flex-direction: column; }
.crc-info small { font-size: .52em; letter-spacing: .06em; text-transform: uppercase; opacity: .9; font-weight: 600; }
.crc-num, .crc-name, .crc-exp { font-size: .95em; font-weight: 500; margin: .1em 0 .6em; white-space: nowrap; font-variant-numeric: tabular-nums; }
.crc-name { text-transform: uppercase; letter-spacing: .015em; overflow: hidden; text-overflow: ellipsis; }
.crc-exp { margin-bottom: 0; }
.crc-glass { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; opacity: var(--g);
  background: linear-gradient(180deg, rgba(255,255,255,.06), rgba(255,255,255,.015) 45%, rgba(255,255,255,0));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.16), inset 0 0 0 1px rgba(255,255,255,.07); -webkit-backdrop-filter: blur(3px); backdrop-filter: blur(3px); }
.crc-bar { position: absolute; left: 0; right: 0; bottom: 5cqw; display: flex; align-items: center; justify-content: center; gap: 12px; }
.crc-btn { width: 30px; height: 30px; border-radius: 50%; border: 0; padding: 0; display: grid; place-items: center; cursor: pointer; color: #ececf1; background: #1b1b22;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); transition: transform .2s cubic-bezier(.3,1.4,.5,1), background .2s; }
.crc-btn:hover { background: #26262e; }
.crc-btn:active { transform: scale(.9); }
.crc-btn:focus-visible { outline: 2px solid #b9a2ff; outline-offset: 2px; }
.crc-btn svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.crc-now { margin: 0; min-width: 168px; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 12.5px; font-weight: 500; color: #c9c9d2; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; }
.crc-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; transition: background .3s; box-shadow: 0 0 10px currentColor; }
.crc-who { display: inline-block; animation: crc-in .4s cubic-bezier(.3,1.3,.5,1); }
@keyframes crc-in { from { opacity: 0; transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) { .crc-who { animation: none; } }
`;
