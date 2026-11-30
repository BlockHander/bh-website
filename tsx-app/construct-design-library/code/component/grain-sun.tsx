"use client";
// Construct Design · grain-sun. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=grain-sun

/**
 * GRAIN SUN
 *
 * A weather card whose picture is the light itself: one soft sun painted on a
 * small canvas (a warm centre, a wide bloom, a paler ring) under film grain,
 * on white, with the temperature set huge on a heavy rule. Drag across the
 * card and the day goes by: the sun travels its arc, the light turns from the
 * pale yellow of noon to orange, to the coral and lilac of dusk, and the
 * temperature rolls with it.
 *
 * Left alone, the afternoon runs on to dusk and back by itself, slowly. It
 * hands over the moment you touch it and picks up again three seconds later.
 *
 * One file, React only. No pictures: the sky is drawn.
 *
 *   <GrainSun place="Otranto" unit="C" onChange={(hour) => setHour(hour)} />
 *
 * Props
 *   place      the name beside the time                                   "Otranto"
 *   unit       "C" | "F"                                                  "C"
 *   hour       the hour it opens at, 7 to 21                              16
 *   temps      fifteen temperatures in °C, 07:00 to 21:00                 a clear June day
 *   autoplay   let the day run by itself when nobody is touching it       true
 *   sound      a fine tick on every hour you drag past (silent under
 *              <html data-cd-mute="1"> and before the first gesture)      true
 *   onChange   called with the hour when it changes
 *
 * Keyboard: focus the card, then ←/→ move an hour, Home/End jump to 07:00 and
 * 21:00. Reduced motion: no autoplay, no drift, no grain flicker; the sky is
 * repainted once for each hour you choose.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  place?: string;
  unit?: "C" | "F";
  hour?: number;
  temps?: number[];
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (hour: number) => void;
};

const H0 = 7;
const H1 = 21;
const TEMPS = [19, 20, 22, 24, 26, 28, 29, 31, 31, 30, 29, 27, 25, 23, 21];
const wordsFor = (h: number) =>
  h < 10 ? "Cool and clear" : h < 13 ? "Clear and bright" : h < 15 ? "High, thin cloud" : h < 18 ? "Clear, long light" : h < 20 ? "The golden hour" : h < 21 ? "Last light" : "A clear night";

/* the sky: a colour ramp read by distance from the sun; the hour picks the ramp and the place */
type RGB = readonly [number, number, number];
type Ramp = { h: number; core: RGB; mid: RGB; rim: RGB; bg: RGB };
const RAMPS: Ramp[] = [
  { h: 7, core: [255, 150, 112], mid: [255, 198, 136], rim: [251, 224, 214], bg: [253, 252, 250] }, // dawn: a low pink and gold sun, as in the app
  { h: 12, core: [255, 244, 196], mid: [255, 208, 92], rim: [255, 234, 176], bg: [253, 252, 250] },
  { h: 16, core: [240, 82, 50], mid: [248, 138, 44], rim: [252, 208, 152], bg: [253, 252, 250] },
  { h: 19.5, core: [236, 82, 98], mid: [247, 150, 110], rim: [214, 190, 236], bg: [251, 249, 251] },
  { h: 21, core: [226, 118, 122], mid: [196, 160, 214], rim: [176, 178, 228], bg: [246, 245, 250] },
];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function paintSky(ctx: CanvasRenderingContext2D, img: ImageData, hour: number, t: number) {
  const W = img.width;
  const H = img.height;
  const px = img.data;
  const asp = H / W;
  const x = clamp(hour, H0, H1);
  let i = 0;
  while (i < RAMPS.length - 2 && x > RAMPS[i + 1].h) i++;
  const a = RAMPS[i];
  const b = RAMPS[i + 1];
  const f = (x - a.h) / (b.h - a.h);
  const core = mix(a.core, b.core, f);
  const mid = mix(a.mid, b.mid, f);
  const rim = mix(a.rim, b.rim, f);
  const bg = mix(a.bg, b.bg, f);
  const p = (x - H0) / (H1 - H0);
  const cx = 0.2 + 0.64 * p + 0.012 * Math.sin(t * 0.5);
  const cy = 0.62 - 0.4 * Math.sin(Math.PI * p) + 0.012 * Math.cos(t * 0.37);
  const R = 0.62 * (1 + 0.03 * Math.sin(t * 0.9));
  let o = 0;
  for (let y = 0; y < H; y++) {
    const v = (y + 0.5) / H;
    const dy = (v - cy) * asp;
    const fade = smooth(0.62, 0.96, v);
    for (let xx = 0; xx < W; xx++) {
      const dx = (xx + 0.5) / W - cx;
      const ang = Math.atan2(dy, dx);
      const k = Math.hypot(dx, dy) / (R * (1 + 0.1 * Math.sin(2 * ang + 0.6 + t * 0.21) + 0.05 * Math.sin(3 * ang - t * 0.13)));
      let c: RGB = k < 0.34 ? mix(core, mid, smooth(0, 0.34, k)) : k < 0.7 ? mix(mid, rim, smooth(0.34, 0.7, k)) : mix(rim, bg, smooth(0.7, 1, k));
      const lift = (1 - smooth(0, 0.2, k)) * 0.16 + Math.exp(-Math.pow((k - 0.84) / 0.07, 2)) * 0.12;
      c = mix(c, [255, 238, 204], lift);
      if (fade > 0) c = mix(c, bg, fade);
      px[o++] = c[0];
      px[o++] = c[1];
      px[o++] = c[2];
      px[o++] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

function paintGrain(c: HTMLCanvasElement) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const img = ctx.createImageData(c.width, c.height);
  let s = 20261124;
  for (let i = 0; i < img.data.length; i += 4) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const n = 128 + ((s >>> 24) - 128) * 0.5;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

export default function GrainSun({ place = "Otranto", unit = "C", hour = 16, temps = TEMPS, autoplay = true, sound = true, onChange }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const grain = useRef<HTMLCanvasElement>(null);
  const figure = useRef<HTMLSpanElement>(null);
  const [h, setH] = useState(() => clamp(Math.round(hour), H0, H1));
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const want = useRef({ hour: clamp(hour, H0, H1), unit, temps, autoplay });
  const at = useRef({ hour: clamp(hour, H0, H1), temp: 0, touched: -1e9, phase: 0, t0: 0, shown: -1, drag: null as null | { x: number; hour: number; w: number } });
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    want.current.unit = unit;
    want.current.temps = temps.length >= 2 ? temps : TEMPS;
    want.current.autoplay = autoplay;
  }, [unit, temps, autoplay]);
  /* a new opening hour is shown at once: the sun goes there and holds a moment, then the day runs on from it */
  const shownHour = useRef(hour);
  useEffect(() => {
    const v = clamp(hour, H0, H1);
    want.current.hour = v;
    setH(Math.round(v));
    if (shownHour.current === hour) return;
    shownHour.current = hour;
    at.current.shown = Math.round(v);
    at.current.touched = performance.now();
    at.current.phase = (Math.acos(1 - 2 * clamp((v - 15) / 5, 0, 1)) / (Math.PI * 2)) * 11;
  }, [hour]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    if (grain.current) paintGrain(grain.current);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      void audio.current?.close().catch(() => {});
    };
  }, []);

  const tick = useCallback(
    (n: number) => {
      if (!sound || document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (audio.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.024, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(1400 + n * 24, t);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.03);
      } catch {
        /* sound is a nicety */
      }
    },
    [sound],
  );

  /** Sets the hour (a fraction while dragging); says so when the whole hour changes. */
  const go = useCallback(
    (v: number, byHand: boolean) => {
      const x = clamp(v, H0, H1);
      want.current.hour = x;
      const n = Math.round(x);
      at.current.shown = n;
      setH((was) => {
        if (was !== n && byHand) tick(n - H0);
        return n;
      });
    },
    [tick],
  );
  useEffect(() => {
    onChange?.(h);
  }, [h, onChange]);

  useEffect(() => {
    const c = sky.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const img = ctx.createImageData(c.width, c.height);
    const tempAt = (x: number) => {
      const list = want.current.temps;
      const u = ((clamp(x, H0, H1) - H0) / (H1 - H0)) * (list.length - 1);
      const i = Math.min(list.length - 2, Math.floor(u));
      return lerp(list[i], list[i + 1], u - i);
    };
    const write = () => {
      const v = at.current.temp;
      if (figure.current) figure.current.textContent = String(Math.round(want.current.unit === "F" ? (v * 9) / 5 + 32 : v));
    };
    if (calm || !live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      at.current.hour = want.current.hour;
      at.current.temp = tempAt(at.current.hour);
      paintSky(ctx, img, at.current.hour, 0);
      write();
      return;
    }
    let raf = 0;
    let last = performance.now();
    let frame = 0;
    if (!at.current.t0) {
      at.current.t0 = last;
      // the autoplay starts from the hour it opens at, not from the start of its round
      at.current.phase = (Math.acos(1 - 2 * clamp((want.current.hour - 15) / 5, 0, 1)) / (Math.PI * 2)) * 11;
    }
    const t0 = at.current.t0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const a = at.current;
      const w = want.current;
      if (w.autoplay && !a.drag && now - a.touched > 3000) {
        // the afternoon runs to dusk and back: 15:00 to 20:00, eleven seconds a round
        a.phase += dt;
        const u = 0.5 - 0.5 * Math.cos((a.phase / 11) * Math.PI * 2);
        const v = 15 + 5 * u;
        w.hour = v;
        const n = Math.round(v);
        if (n !== a.shown) {
          a.shown = n;
          setH(n);
        }
      }
      a.hour += (w.hour - a.hour) * (1 - Math.exp(-dt * (a.drag ? 12 : now - a.touched > 3000 && now - a.touched < 6500 ? 1.5 : 5)));
      const target = tempAt(a.hour);
      a.temp = a.temp === 0 ? target : a.temp + (target - a.temp) * (1 - Math.exp(-dt * 8));
      write();
      if (frame++ % 2 === 0) paintSky(ctx, img, a.hour, (now - t0) / 1000);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [calm, live, h, unit]);

  useEffect(() => {
    if (calm || !live) return;
    const el = grain.current;
    if (!el) return;
    let n = 0;
    const id = window.setInterval(() => {
      n = (n * 37 + 11) % 97;
      el.style.transform = `translate3d(${-(n % 10) * 3}px, ${-((n * 7) % 10) * 3}px, 0)`;
    }, 120);
    return () => window.clearInterval(id);
  }, [calm, live]);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    at.current.touched = performance.now();
    at.current.drag = { x: e.clientX, hour: at.current.hour, w: r.width };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = at.current.drag;
    if (!d) return;
    at.current.touched = performance.now();
    go(d.hour + ((e.clientX - d.x) / d.w) * (H1 - H0) * 1.15, true);
  };
  const onUp = () => {
    if (!at.current.drag) return;
    at.current.drag = null;
    at.current.touched = performance.now();
    at.current.phase = (Math.acos(1 - 2 * clamp((want.current.hour - 15) / 5, 0, 1)) / (Math.PI * 2)) * 11; // the autoplay goes on from here
    go(Math.round(want.current.hour), false);
  };
  const onKey = (e: RKeyboardEvent) => {
    const to = e.key === "ArrowRight" || e.key === "ArrowUp" ? h + 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? h - 1 : e.key === "Home" ? H0 : e.key === "End" ? H1 : null;
    if (to === null) return;
    e.preventDefault();
    at.current.touched = performance.now();
    go(to, true);
  };

  const list = temps.length >= 2 ? temps : TEMPS;
  const shown = list[Math.round(((h - H0) / (H1 - H0)) * (list.length - 1))];
  return (
    <div
      ref={root}
      className="grs-card"
      role="slider"
      tabIndex={0}
      aria-label={`Hour of the day in ${place}`}
      aria-valuemin={H0}
      aria-valuemax={H1}
      aria-valuenow={h}
      aria-valuetext={`${h}:00, ${Math.round(unit === "F" ? (shown * 9) / 5 + 32 : shown)} degrees, ${wordsFor(h)}`}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
    >
      <style>{css}</style>
      <span className="grs-sky" aria-hidden>
        <canvas ref={sky} width={116} height={90} className="grs-paint" />
        <canvas ref={grain} width={408} height={328} className="grs-grain" />
      </span>
      <span className="grs-head">
        <span className="grs-when">{h}:00</span>
        <b>{place}</b>
      </span>
      <span className="grs-fig" aria-hidden>
        <span ref={figure} suppressHydrationWarning>
          {Math.round(unit === "F" ? (TEMPS[9] * 9) / 5 + 32 : TEMPS[9])}
        </span>
        <i>°{unit}</i>
      </span>
      <span className="grs-rule" aria-hidden />
      <span className="grs-words" key={wordsFor(h)}>
        {wordsFor(h)}
      </span>
    </div>
  );
}

const css = `
.grs-card {
  position: relative; display: block; width: 348px; max-width: 100%; height: 268px; border-radius: 30px; overflow: hidden; isolation: isolate;
  background: #fdfcfa; color: #1b1a19; font-family: inherit; font-size: 14px; line-height: 1.15; box-sizing: border-box; cursor: ew-resize; touch-action: pan-y; user-select: none; -webkit-user-select: none;
  box-shadow: 0 0 0 1px rgba(27,26,25,.05), 0 1px 2px rgba(27,26,25,.05), 0 22px 44px -26px rgba(120,60,20,.32);
  -webkit-font-smoothing: antialiased;
}
.grs-card *, .grs-card *::before, .grs-card *::after { box-sizing: border-box; }
.grs-card canvas { display: block; max-width: none; }
.grs-card:focus-visible { outline: 2px solid #1b1a19; outline-offset: 4px; }
.grs-sky { position: absolute; inset: 0; z-index: -1; background: radial-gradient(70% 80% at 62% 26%, #f15634 0%, #f88c2e 34%, #fcd098 70%, #fdfcfa 100%); }
.grs-paint { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.grs-grain { position: absolute; left: -30px; top: -30px; width: 408px; height: 328px; mix-blend-mode: overlay; opacity: .36; pointer-events: none; }
.grs-head { position: absolute; left: 22px; top: 20px; display: grid; gap: 2px; font-size: 13px; line-height: 1.2; }
.grs-when { color: rgba(27,26,25,.62); font-variant-numeric: tabular-nums; }
.grs-head b { font-weight: 600; font-size: 14.5px; letter-spacing: -.015em; }
.grs-fig { position: absolute; left: 20px; bottom: 58px; display: flex; align-items: flex-end; gap: 8px; font-size: 92px; line-height: .84; font-weight: 600; letter-spacing: -.055em; font-variant-numeric: tabular-nums; }
.grs-fig i { font-style: normal; font-size: 25px; line-height: 1; font-weight: 300; letter-spacing: -.02em; color: rgba(27,26,25,.6); padding-bottom: 4px; }
.grs-rule { position: absolute; left: 22px; right: 22px; bottom: 48px; height: 2px; border-radius: 2px; background: #1b1a19; }
.grs-words { position: absolute; left: 22px; bottom: 17px; font-size: 19px; line-height: 1; font-weight: 300; letter-spacing: -.025em; color: rgba(27,26,25,.64); animation: grs-in .45s cubic-bezier(.2,.8,.2,1) both; }
@keyframes grs-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) { .grs-words { animation: none; } }
`;
