"use client";
// Construct Design · sereno. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=sereno

/**
 * SERENO · iPhone app screen (Travel)
 *
 * A weather app for people who go out for the light. The sky is not a
 * photograph and not a flat gradient: a soft sun painted every frame on a
 * small canvas (a hot centre, a wide bloom, a paler ring), under film grain,
 * on a white screen. Two pages of one sky:
 *
 *   Now      the time and the place, the temperature set huge on a heavy
 *            rule, the sky in a few words, and the hours of the day in a row.
 *            Run a finger along the hours: the sun travels across the screen,
 *            its light turns from the pale yellow of noon to orange, to the
 *            coral and lilac of dusk, and the temperature rolls with it
 *   Sunset   swipe up (or the key at the top right): the same sky goes to
 *            dusk while a sheet of readings slides up. Tonight's sunset, a
 *            countdown to the golden hour that really counts down, small
 *            gauges that fill tick by tick, and a strip you drag to read how
 *            far you can see
 *
 * Left alone, it plays itself: the day runs back to noon and on through the
 * afternoon to dusk, the page turns to the sunset, the gauges fill, and it
 * comes back; silent, and paused for six seconds after any touch. At the
 * ends of the day the sky is designed too: a low pink and gold sun at
 * seven, and at nine in the evening a deep sky with a small pale moon.
 *
 * One file, React only; Inter Tight and Geist Mono from Google Fonts; no
 * pictures.
 *
 *   <Sereno />
 *   <Sereno place="Cefalù, Sicily" unit="F" pace={0.5} />
 *
 * Props
 *   place   the name under the time                              "Otranto, Puglia"
 *   unit    "C" | "F"                                            "C"
 *   pace    how fast it plays by itself                          1   (0 = still)
 *   sound   a fine tick as the hour changes under your finger,
 *           a soft pair of notes as the page turns               true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the key at the top right (Enter turns the page), the
 * hours (←/→ move an hour, Home/End the ends of the day) and, on the sunset
 * page, the visibility strip (←/→ one kilometre, Shift five). Reduced
 * motion: no drift, no grain flicker, no self-play; the sky and the numbers
 * change at once.
 * DEMO: the self-play (`pace`) is for the gallery. Pass pace={0} in a real app.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  place?: string;
  unit?: "C" | "F";
  pace?: number;
  sound?: boolean;
};

/* ------------------------------------------------------------------ the day */
const H0 = 7; // the first hour of the row
const TEMPS = [19, 20, 22, 24, 26, 28, 29, 31, 31, 30, 29, 27, 25, 23, 21]; // °C, 07:00 to 21:00
type Kind = "sun" | "partly" | "low" | "dusk" | "night";
const KINDS: Kind[] = ["low", "sun", "sun", "sun", "sun", "sun", "partly", "partly", "sun", "sun", "sun", "low", "low", "dusk", "night"];
const NOW = 9; // 16:00
const HI = 31;
const LO = 19;
const COL = 52; // one hour of the row, px
const VISIBLE = 7;

const wordsFor = (h: number) =>
  h < 10 ? "Cool and clear" : h < 13 ? "Clear and bright" : h < 15 ? "High, thin cloud" : h < 18 ? "Clear, long light" : h < 20 ? "The golden hour" : h < 21 ? "Last light" : "A clear night";
const clock = (h: number) => `${h}:00`;
const toUnit = (c: number, unit: "C" | "F") => (unit === "F" ? (c * 9) / 5 + 32 : c);

/* ------------------------------------------------------------------ the sky
   One soft sun on a small canvas. Its colour is a ramp read by distance from
   the centre: core, bloom, rim, then the ground. The hour picks the ramp and
   the place; the sunset page moves the same sun under the horizon and makes
   it huge, so day turns to dusk without a cut. */
type RGB = readonly [number, number, number];
type Ramp = { h: number; core: RGB; mid: RGB; rim: RGB; bg: RGB };
const PAPER: RGB = [253, 252, 250];
const RAMPS: Ramp[] = [
  { h: 7, core: [255, 150, 112], mid: [255, 198, 136], rim: [251, 224, 214], bg: PAPER }, // dawn: a low pink and gold sun
  { h: 12, core: [255, 244, 196], mid: [255, 208, 92], rim: [255, 234, 176], bg: PAPER },
  { h: 16, core: [240, 82, 50], mid: [248, 138, 44], rim: [252, 208, 152], bg: PAPER },
  { h: 19.5, core: [236, 82, 98], mid: [247, 150, 110], rim: [214, 190, 236], bg: PAPER },
  { h: 21, core: [238, 120, 112], mid: [150, 112, 190], rim: [84, 86, 162], bg: [48, 52, 118] }, // night: the sky goes deep
];
const DUSK: Omit<Ramp, "h"> = { core: [247, 126, 36], mid: [247, 198, 150], rim: [160, 168, 218], bg: [136, 149, 208] };

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function rampAt(h: number): Omit<Ramp, "h"> {
  const x = clamp(h, RAMPS[0].h, RAMPS[RAMPS.length - 1].h);
  let i = 0;
  while (i < RAMPS.length - 2 && x > RAMPS[i + 1].h) i++;
  const a = RAMPS[i];
  const b = RAMPS[i + 1];
  const t = (x - a.h) / (b.h - a.h);
  return { core: mix(a.core, b.core, t), mid: mix(a.mid, b.mid, t), rim: mix(a.rim, b.rim, t), bg: mix(a.bg, b.bg, t) };
}

/** The sky is modelled in a 393×600 box at the top of the screen; the canvas runs on to the bottom of the screen. */
const MODEL = 852 / 600;
const MODEL_ASP = 600 / 393;

/** Paints the sky for an hour (7 to 21), a dusk amount (0 the day page, 1 the sunset page) and a time in seconds. */
function paintSky(ctx: CanvasRenderingContext2D, img: ImageData, hour: number, dusk: number, t: number) {
  const W = img.width;
  const H = img.height;
  const px = img.data;
  const day = rampAt(hour);
  const core = mix(day.core, DUSK.core, dusk);
  const mid = mix(day.mid, DUSK.mid, dusk);
  const rim = mix(day.rim, DUSK.rim, dusk);
  const bg = mix(day.bg, DUSK.bg, dusk);
  // where the sun is: an arc over the day, sinking after 19:30; under the horizon on the sunset page
  const p = clamp((hour - H0) / 14, 0, 1);
  const night = smooth(19.5, 21, hour);
  const cx = lerp(lerp(0.26 + 0.66 * p, 0.62, night * 0.9), 0.5, dusk) + 0.012 * Math.sin(t * 0.5);
  const cy = lerp(0.6 - 0.34 * Math.sin(Math.PI * p) + 0.3 * night, 0.71, dusk) + 0.01 * Math.cos(t * 0.37);
  const R = lerp(0.8, 1.02, dusk) * (1 + 0.03 * Math.sin(t * 0.9));
  const sx = lerp(lerp(1, 0.5, night), 0.42, dusk); // once it has set, the glow lies wide along the horizon
  const wob = 1 - 0.75 * dusk;
  const mask = 1 - dusk;
  // at night a small pale glow where the moon is
  const moon = smooth(20, 21, hour) * (1 - dusk);
  const mx = 0.66 + 0.006 * Math.sin(t * 0.4);
  const my = 0.3;
  // under the sunset sheet nothing is seen: those rows are left as they are
  const rows = dusk > 0.985 ? Math.ceil(H * 0.48) : H;
  let o = 0;
  for (let y = 0; y < rows; y++) {
    const v = ((y + 0.5) / H) * MODEL;
    const dy = (v - cy) * MODEL_ASP * 0.86;
    // low on the screen the sky always ends in the page's own colour, whatever the hour
    const fade = mask * smooth(0.76, 0.99, v);
    for (let x = 0; x < W; x++) {
      let c: RGB;
      if (fade > 0.999) c = PAPER;
      else {
        const u = (x + 0.5) / W;
        const dx = (u - cx) * sx;
        const ang = Math.atan2(dy, dx);
        const k = Math.hypot(dx, dy) / (R * (1 + wob * (0.1 * Math.sin(2 * ang + 0.6 + t * 0.21) + 0.05 * Math.sin(3 * ang - t * 0.13))));
        c = k < 0.34 ? mix(core, mid, smooth(0, 0.34, k)) : k < 0.7 ? mix(mid, rim, smooth(0.34, 0.7, k)) : mix(rim, bg, smooth(0.7, 1, k));
        // the hot centre, and a paler ring where the bloom ends
        const hot = (1 - smooth(0, 0.2, k)) * 0.16 * wob;
        const ring = Math.exp(-Math.pow((k - 0.84) / 0.07, 2)) * 0.12 * (1 - 0.7 * moon);
        const lift = Math.min(1, hot + ring);
        if (lift > 0) c = mix(c, [255, 238, 204], lift);
        if (moon > 0) {
          const k2 = Math.hypot(u - mx, (v - my) * MODEL_ASP) / 0.3;
          const glow = Math.pow(1 - smooth(0, 1, k2), 2) * 0.5 + (1 - smooth(0.05, 0.15, k2)) * 0.5;
          if (glow > 0) c = mix(c, [246, 243, 255], glow * moon);
        }
        if (fade > 0) c = mix(c, PAPER, fade);
      }
      px[o++] = c[0];
      px[o++] = c[1];
      px[o++] = c[2];
      px[o++] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

/** Film grain, drawn once: mid grey noise that the sky reads through `overlay` (white stays white). */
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

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.03, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------ small drawings */
function Glyph({ kind }: { kind: Kind }) {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  if (kind === "night")
    return (
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M18.6 17.9a7 7 0 0 1-7.4-9.6 7 7 0 1 0 9.2 8.9 7 7 0 0 1-1.8.7Z" />
      </svg>
    );
  if (kind === "dusk" || kind === "low")
    return (
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M8.4 18a5.6 5.6 0 0 1 11.2 0" />
        <path d="M4 18h20" />
        {kind === "dusk" ? <path d="M8 22h12" /> : null}
        {[-60, -30, 0, 30, 60].map((r) => (
          <path key={r} d="M14 9.4V7" transform={`rotate(${r} 14 18)`} />
        ))}
      </svg>
    );
  if (kind === "partly")
    return (
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M9.2 20.5a4.2 4.2 0 0 1-.5-8.4 5.6 5.6 0 0 1 10.6 1.3 3.6 3.6 0 0 1-.3 7.1Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
      <circle cx="14" cy="14" r="4.6" />
      {rays.map((r) => (
        <path key={r} d="M14 6.6V4.4" transform={`rotate(${r} 14 14)`} />
      ))}
    </svg>
  );
}

/** A tiny gauge: nine ticks, filled from the bottom, cool to warm. */
const TICKS = ["#a9c2ea", "#c3d2e6", "#f1dfae", "#f7d184", "#f8bf66", "#f8aa50", "#f7943f", "#f47d34", "#f0652e"];
function Gauge({ level, on, wait }: { level: number; on: boolean; wait: number }) {
  return (
    <span className="srn-gauge" aria-hidden>
      {TICKS.map((c, i) => {
        const n = TICKS.length - 1 - i; // drawn top to bottom, counted bottom to top
        const lit = on && n < level;
        return <i key={c} style={{ background: lit ? TICKS[n] : undefined, transitionDelay: `${lit ? wait + n * 55 : 0}ms` }} data-lit={lit} />;
      })}
    </span>
  );
}

const READINGS: { label: string; value: string; level: number }[] = [
  { label: "Sky tonight", value: "Vivid", level: 8 },
  { label: "Air", value: "24°", level: 6 },
  { label: "Cloud base", value: "High", level: 7 },
  { label: "Humidity", value: "41%", level: 4 },
];
const VIS_MAX = 40;

export default function Sereno({ place = "Otranto, Puglia", unit = "C", pace = 1, sound = true }: Props) {
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const grain = useRef<HTMLCanvasElement>(null);
  const figure = useRef<HTMLSpanElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);

  const [page, setPage] = useState<0 | 1>(0);
  const [sel, setSel] = useState(NOW);
  const [first, setFirst] = useState(Math.min(TEMPS.length - VISIBLE, Math.max(0, NOW - 3)));
  const [vis, setVis] = useState(23);
  const [left, setLeft] = useState(42 * 60 + 18); // seconds to the golden hour
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);

  // what the loop reads
  const want = useRef({ hour: H0 + NOW, page: 0, unit, pace });
  const at = useRef({ hour: H0 + NOW, dusk: 0, temp: 0, touched: -1e9, phase: 0, scrub: false, sel: NOW, t0: 0 });
  useEffect(() => {
    want.current.unit = unit;
    want.current.pace = pace;
  }, [unit, pace]);
  useEffect(() => {
    want.current.page = page;
  }, [page]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (grain.current) paintGrain(grain.current);
  }, []);

  /** Choose an hour (0 to 14); the row follows so the choice stays in view. */
  const choose = useCallback((i: number, follow = true) => {
    const n = clamp(Math.round(i), 0, TEMPS.length - 1);
    want.current.hour = H0 + n;
    at.current.sel = n;
    setSel(n);
    if (follow) setFirst((f) => clamp(n < f + 1 ? n - 1 : n > f + VISIBLE - 2 ? n - VISIBLE + 2 : f, 0, TEMPS.length - VISIBLE));
    return n;
  }, []);

  const turn = useCallback(
    (to: 0 | 1, byHand: boolean) => {
      setPage((p) => {
        if (p !== to && byHand) blip(to ? [{ f: 520, to: 660, d: 0.05, g: 0.03 }] : [{ f: 660, to: 520, d: 0.05, g: 0.03 }]);
        return to;
      });
    },
    [blip],
  );
  const touch = () => {
    at.current.touched = performance.now();
  };

  /* ------------------------------------------------ one loop: the sky, the figure, the self-play */
  useEffect(() => {
    const c = sky.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const img = ctx.createImageData(c.width, c.height);
    const write = () => {
      const el = figure.current;
      if (el) el.textContent = String(Math.round(toUnit(at.current.temp, want.current.unit)));
    };
    const tempAt = (h: number) => {
      const x = clamp(h - H0, 0, TEMPS.length - 1);
      const i = Math.min(TEMPS.length - 2, Math.floor(x));
      return lerp(TEMPS[i], TEMPS[i + 1], x - i);
    };
    if (calm || !live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // still: the finished frame for what is chosen, no loop
      at.current.hour = want.current.hour;
      at.current.dusk = want.current.page;
      at.current.temp = tempAt(at.current.hour);
      paintSky(ctx, img, at.current.hour, at.current.dusk, 0);
      write();
      return;
    }
    let raf = 0;
    let last = performance.now();
    let frame = 0;
    if (!at.current.t0) at.current.t0 = last;
    const t0 = at.current.t0;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const a = at.current;
      const w = want.current;
      // the self-play: evening comes on, the page turns to the sunset, and back
      if (w.pace > 0 && now - a.touched > 6000) {
        a.phase += dt * w.pace;
        const A = 9;
        const B = 6.4;
        const ph = a.phase % (A + B);
        if (ph < A) {
          if (w.page !== 0) {
            w.page = 0;
            setPage(0);
          }
          // from now back to noon, then on through the afternoon to dusk
          const h = ph < 3.3 ? H0 + NOW - 4 * ease(clamp((ph - 1) / 2.2, 0, 1)) : 12 + 8 * ease(clamp((ph - 3.5) / 4.8, 0, 1));
          if (Math.round(h) - H0 !== a.sel) choose(Math.round(h) - H0);
          w.hour = h;
        } else if (w.page !== 1) {
          w.page = 1;
          setPage(1);
        } else if (ph > A + B - 0.9) {
          w.hour = H0 + NOW; // the day winds back while the sheet leaves
        }
      }
      a.hour += (w.hour - a.hour) * (1 - Math.exp(-dt * (a.scrub ? 9 : 5)));
      a.dusk += (w.page - a.dusk) * (1 - Math.exp(-dt * 3.4));
      const target = tempAt(a.hour);
      a.temp = a.temp === 0 ? target : a.temp + (target - a.temp) * (1 - Math.exp(-dt * 7));
      write();
      if (frame++ % 2 === 0) paintSky(ctx, img, a.hour, a.dusk, (now - t0) / 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [calm, live, choose, page, sel, unit]);

  // the grain flickers like film, a few times a second
  useEffect(() => {
    if (calm || !live) return;
    const el = grain.current;
    if (!el) return;
    let n = 0;
    const id = window.setInterval(() => {
      n = (n * 37 + 11) % 97;
      el.style.transform = `translate3d(${-(n % 12) * 3}px, ${-((n * 7) % 12) * 3}px, 0)`;
    }, 120);
    return () => window.clearInterval(id);
  }, [calm, live]);

  // the countdown really counts down
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 59 * 60 + 59)), 1000);
    return () => window.clearInterval(id);
  }, [live]);

  /* ------------------------------------------------ the hours: a finger runs along them */
  const hourUnder = (e: RPointerEvent) => {
    const el = track.current;
    if (!el) return sel;
    const r = el.getBoundingClientRect();
    return clamp(Math.floor(((e.clientX - r.left) / r.width) * TEMPS.length), 0, TEMPS.length - 1);
  };
  const scrubTo = (e: RPointerEvent, follow: boolean) => {
    const n = hourUnder(e);
    if (n !== sel) {
      blip([{ f: 1500 + n * 22, d: 0.018, g: 0.022 }]);
      choose(n, follow);
    }
  };
  const onHoursDown = (e: RPointerEvent<HTMLDivElement>) => {
    touch();
    at.current.scrub = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scrubTo(e, false);
  };
  const onHoursMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!at.current.scrub) return;
    touch();
    scrubTo(e, false);
  };
  const onHoursUp = () => {
    if (!at.current.scrub) return;
    at.current.scrub = false;
    choose(sel); // now the row may slide to keep the choice in view
  };
  const onHoursKey = (e: RKeyboardEvent) => {
    const to = e.key === "ArrowRight" ? sel + 1 : e.key === "ArrowLeft" ? sel - 1 : e.key === "Home" ? 0 : e.key === "End" ? TEMPS.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    touch();
    const n = choose(to);
    if (n !== sel) blip([{ f: 1500 + n * 22, d: 0.018, g: 0.022 }]);
  };

  /* ------------------------------------------------ the page: swipe up for the sunset, down for now */
  const swipe = useRef<{ y: number; x: number } | null>(null);
  const onDown = (e: RPointerEvent) => {
    touch();
    if ((e.target as HTMLElement).closest("[data-own]")) return;
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: RPointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dy = e.clientY - s.y;
    if (Math.abs(dy) < 36 || Math.abs(dy) < Math.abs(e.clientX - s.x)) return;
    turn(dy < 0 ? 1 : 0, true);
  };

  /* ------------------------------------------------ the visibility strip */
  const strip = useRef<HTMLDivElement>(null);
  const dragVis = useRef(false);
  const visAt = (e: RPointerEvent) => {
    const el = strip.current;
    if (!el) return vis;
    const r = el.getBoundingClientRect();
    return clamp(Math.round(((e.clientX - r.left) / r.width) * VIS_MAX), 2, VIS_MAX);
  };
  const onVisKey = (e: RKeyboardEvent) => {
    const step = e.shiftKey ? 5 : 1;
    const to = e.key === "ArrowRight" || e.key === "ArrowUp" ? vis + step : e.key === "ArrowLeft" || e.key === "ArrowDown" ? vis - step : null;
    if (to === null) return;
    e.preventDefault();
    touch();
    setVis(clamp(to, 2, VIS_MAX));
  };

  const hour = H0 + sel;
  const sunset = page === 1;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const deg = (c: number) => Math.round(toUnit(c, unit));

  return (
    <div
      ref={root}
      className="srn-root"
      data-page={page}
      data-night={!sunset && sel === TEMPS.length - 1}
      data-live={live}
      data-calm={calm}
      onPointerDown={onDown}
      onPointerUp={onUp}
      onPointerCancel={() => (swipe.current = null)}
      onKeyDown={touch}
    >
      <style>{css}</style>

      <div className="srn-sky" aria-hidden>
        <canvas ref={sky} width={131} height={284} className="srn-paint" />
        <canvas ref={grain} width={473} height={932} className="srn-grain" />
      </div>

      <StatusBar />

      <header className="srn-head">
        <p className="srn-when">{sunset ? "Tonight, Sat 13 June" : `${clock(hour)}${sel === NOW ? ", now" : ""} · Sat 13 June`}</p>
        <p className="srn-place">{place}</p>
      </header>
      <button type="button" className="srn-key" data-own aria-label={sunset ? "Back to now" : "Tonight's sunset"} aria-pressed={sunset} onClick={() => (touch(), turn(sunset ? 0 : 1, true))}>
        <span />
        <span />
      </button>
      <p className="srn-facing" aria-hidden>
        Facing west · 271°
      </p>

      {/* ---------------------------------------------------------- now */}
      <section className="srn-now" aria-hidden={sunset} aria-label="Now">
        <div className="srn-temp">
          <p className="srn-fig" aria-label={`${deg(TEMPS[sel])} degrees`}>
            <span ref={figure} suppressHydrationWarning>
              {Math.round(toUnit(TEMPS[NOW], unit))}
            </span>
            <i>°{unit}</i>
          </p>
          <p className="srn-range">
            <span>
              <Arrow up /> {deg(HI)}°{unit}
            </span>
            <span>
              <Arrow /> {deg(LO)}°{unit}
            </span>
          </p>
        </div>
        <span className="srn-rule" aria-hidden />
        <p className="srn-words" key={wordsFor(hour)}>
          {wordsFor(hour)}
        </p>
        <div
          className="srn-hours"
          data-own
          role="listbox"
          aria-label="The hours of today"
          aria-orientation="horizontal"
          aria-activedescendant={`${uid}-h-${sel}`}
          tabIndex={sunset ? -1 : 0}
          onKeyDown={onHoursKey}
          onPointerDown={onHoursDown}
          onPointerMove={onHoursMove}
          onPointerUp={onHoursUp}
          onPointerCancel={onHoursUp}
        >
          <div className="srn-clip">
          <div ref={track} className="srn-track" style={{ transform: `translate3d(${-first * COL}px,0,0)` }}>
            {TEMPS.map((c, i) => (
              <div key={i} id={`${uid}-h-${i}`} role="option" aria-selected={i === sel} className="srn-hour" data-on={i === sel} data-now={i === NOW}>
                <b>{deg(c)}°</b>
                <Glyph kind={KINDS[i]} />
                <span>{clock(H0 + i)}</span>
              </div>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------- sunset */}
      <section className="srn-sheet" aria-hidden={!sunset} aria-label="Tonight's sunset">
        <div className="srn-row">
          <p className="srn-label">
            Tonight&rsquo;s sunset
            <span className="srn-dots" aria-hidden>
              <i style={{ background: "#f58638" }} />
              <i style={{ background: "#f6c696" }} />
              <i style={{ background: "#a0a8da" }} />
            </span>
          </p>
          <p className="srn-label srn-date">13.06.26</p>
        </div>
        <p className="srn-sub">From the harbour wall</p>
        <div className="srn-row srn-timerow">
          <p className="srn-time">
            8:21<i>pm</i>
          </p>
          <svg className="srn-halfsun" viewBox="0 0 72 40" width="72" height="40" aria-hidden>
            <path d="M22 34a14 14 0 0 1 28 0" />
            <path d="M4 34h64" />
            {[-75, -50, -25, 0, 25, 50, 75].map((r, i) => (
              <path key={r} className="srn-ray" d="M36 14.5V5" transform={`rotate(${r} 36 34)`} style={{ transitionDelay: `${sunset ? 380 + i * 70 : 0}ms` }} />
            ))}
          </svg>
        </div>
        <div className="srn-pair">
          <div>
            <p className="srn-label">Golden hour in</p>
            <p className="srn-big srn-count" aria-live="off">
              {mm}:{ss}
            </p>
          </div>
          <div>
            <p className="srn-label">Walk to the wall</p>
            <p className="srn-big">0.4 km</p>
          </div>
        </div>
        <div className="srn-grid">
          {READINGS.map((r, i) => (
            <div key={r.label} className="srn-read">
              <div>
                <p className="srn-label">{r.label}</p>
                <p className="srn-val">{r.label === "Air" ? `${deg(24)}°` : r.value}</p>
              </div>
              <Gauge level={r.level} on={sunset} wait={520 + i * 130} />
            </div>
          ))}
        </div>
        <p className="srn-label srn-vislabel">Visibility, km</p>
        <div
          ref={strip}
          className="srn-strip"
          data-own
          role="slider"
          aria-label="Visibility in kilometres"
          aria-valuemin={2}
          aria-valuemax={VIS_MAX}
          aria-valuenow={vis}
          tabIndex={sunset ? 0 : -1}
          data-low={vis < 10}
          style={{ "--srn-v": `${((sunset ? vis : 2) / VIS_MAX) * 100}%` } as CSSProperties}
          onKeyDown={onVisKey}
          onPointerDown={(e) => {
            touch();
            dragVis.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            setVis(visAt(e));
          }}
          onPointerMove={(e) => {
            if (!dragVis.current) return;
            touch();
            setVis(visAt(e));
          }}
          onPointerUp={() => (dragVis.current = false)}
          onPointerCancel={() => (dragVis.current = false)}
        >
          <span className="srn-fill" />
          <span className="srn-knob" />
          <b>{vis}</b>
        </div>
      </section>

      <span className="srn-home" aria-hidden />
    </div>
  );
}

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg viewBox="0 0 8 12" width="8" height="12" aria-hidden style={up ? undefined : { transform: "rotate(180deg)" }}>
      <path d="M4 11V1.6M1 4.4l3-3 3 3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="srn-status" aria-hidden>
      <span className="srn-clock">9:41</span>
      <span className="srn-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300..700&family=Geist+Mono:wght@400..500&display=swap');

.srn-root {
  --srn-ink: #1b1a19; --srn-dim: rgba(27,26,25,.56); --srn-paper: #fdfcfa; --srn-sheet: #f3f1ee;
  --srn-out: cubic-bezier(.2,.8,.2,1); --srn-turn: cubic-bezier(.62,.02,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: var(--srn-ink); background: var(--srn-paper);
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 400; font-size: 16px; line-height: 1.21;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; touch-action: none;
}
/* the same in any project, with or without a CSS reset: its own box model, line height and resets */
.srn-root, .srn-root *, .srn-root *::before, .srn-root *::after { box-sizing: border-box; }
.srn-root canvas, .srn-root svg { display: block; max-width: none; }
:where(.srn-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; appearance: none; -webkit-appearance: none; -webkit-tap-highlight-color: transparent; }
:where(.srn-root) p { margin: 0; padding: 0; }
.srn-root :focus-visible { outline: 2px solid var(--srn-ink); outline-offset: 3px; border-radius: 8px; }
.srn-root[data-live="false"] * { animation-play-state: paused !important; }

/* the sky: a painted canvas under grain; the gradient here is only the first paint, before the canvas has drawn */
.srn-sky { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(96% 42% at 80% 22%, #f15634 0%, #f88c2e 34%, #fcd098 70%, #fdfcfa 100%); }
.srn-paint { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.srn-grain { position: absolute; left: -40px; top: -40px; width: 473px; height: 932px; mix-blend-mode: overlay; opacity: .36; pointer-events: none; }

.srn-status { position: absolute; inset: 0 0 auto; height: 60px; line-height: 1.175; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.srn-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.srn-sys { display: flex; gap: 6px; align-items: center; }
.srn-sys svg { fill: currentColor; display: block; }

.srn-head { position: absolute; left: 28px; top: 86px; z-index: 3; }
.srn-when { font-size: 13.5px; color: rgba(27,26,25,.62); letter-spacing: -.005em; font-variant-numeric: tabular-nums; }
.srn-place { font-size: 15.5px; font-weight: 600; letter-spacing: -.015em; margin-top: 3px; }
.srn-key { position: absolute; right: 16px; top: 80px; z-index: 4; width: 48px; height: 48px; display: grid; place-content: center; gap: 7px; border-radius: 50%; transition: transform .18s var(--srn-out); }
.srn-key:active { transform: scale(.92); }
.srn-key span { display: block; width: 24px; height: 2px; border-radius: 2px; background: var(--srn-ink); transition: transform .6s var(--srn-turn), width .6s var(--srn-turn), background-color .5s; transform-origin: 50% 50%; }
.srn-root[data-page="1"] .srn-key span { width: 14px; }
.srn-root[data-page="1"] .srn-key span:first-child { transform: translate(-4.4px, 4.5px) rotate(42deg); }
.srn-root[data-page="1"] .srn-key span:last-child { transform: translate(4.4px, -4.5px) rotate(-42deg); }
.srn-facing { position: absolute; left: 28px; top: 362px; z-index: 3; font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace; line-height: 1.3; font-size: 10px; letter-spacing: .09em; text-transform: uppercase; color: rgba(27,26,25,.7); opacity: 0; transform: translateY(8px); transition: opacity .5s var(--srn-out), transform .7s var(--srn-out); }
.srn-root[data-page="1"] .srn-facing { opacity: 1; transform: none; transition-delay: .35s; }

/* ---- now */
.srn-now { position: absolute; inset: 0; z-index: 2; pointer-events: none; transition: transform .9s var(--srn-turn), opacity .5s var(--srn-out); }
.srn-now > * { pointer-events: auto; }
.srn-root[data-page="1"] .srn-now { transform: translateY(46px); opacity: 0; pointer-events: none; visibility: hidden; transition: transform .7s var(--srn-turn), opacity .32s ease-in, visibility 0s .7s; }
.srn-temp { position: absolute; left: 26px; right: 28px; top: 500px; display: flex; justify-content: space-between; align-items: flex-end; }
.srn-fig { display: flex; align-items: flex-end; gap: 12px; font-size: 128px; line-height: .84; font-weight: 600; letter-spacing: -.055em; font-variant-numeric: tabular-nums; }
.srn-fig i { font-style: normal; font-size: 34px; line-height: 1; font-weight: 300; letter-spacing: -.02em; color: rgba(27,26,25,.6); padding-bottom: 6px; }
.srn-range { display: grid; gap: 34px; padding-bottom: 8px; font-size: 13.5px; color: rgba(27,26,25,.62); font-variant-numeric: tabular-nums; text-align: right; }
.srn-range span { display: inline-flex; gap: 5px; align-items: center; justify-content: flex-end; }
.srn-rule { position: absolute; left: 28px; right: 28px; top: 626px; height: 2px; background: var(--srn-ink); border-radius: 2px; }
.srn-words { position: absolute; left: 28px; top: 640px; font-size: 31px; line-height: 1.1; font-weight: 300; letter-spacing: -.028em; color: rgba(27,26,25,.64); animation: srn-in .5s var(--srn-out) both; }
@keyframes srn-in { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

.srn-hours { position: absolute; left: 14px; right: 0; top: 706px; height: 100px; cursor: ew-resize; touch-action: none; border-radius: 10px 0 0 10px; }
.srn-hours:focus-visible { outline-offset: -2px; border-radius: 10px 0 0 10px; }
.srn-clip { height: 100%; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, #000 0, #000 88%, transparent 100%); mask-image: linear-gradient(90deg, #000 0, #000 88%, transparent 100%); }
.srn-track { display: flex; width: ${COL * TEMPS.length}px; transition: transform .6s var(--srn-out); }
.srn-hour { flex: 0 0 ${COL}px; display: grid; justify-items: center; gap: 7px; padding-top: 12px; color: rgba(27,26,25,.42); transition: transform .34s cubic-bezier(.3,1.5,.5,1), color .25s; }
.srn-hour b { font-size: 12.5px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.srn-hour span { font-size: 11px; font-variant-numeric: tabular-nums; }
.srn-hour svg { fill: none; stroke: currentColor; stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; display: block; }
.srn-hour[data-on="true"] { color: var(--srn-ink); transform: translateY(-7px); }
.srn-hour[data-on="true"] svg { stroke-width: 1.6; }
.srn-hour[data-now="true"] span { text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1.5px; }

/* ---- sunset */
.srn-sheet { position: absolute; left: 0; right: 0; top: 392px; height: 460px; z-index: 5; background: var(--srn-sheet); padding: 22px 28px 0; box-sizing: border-box; transform: translateY(100%); transition: transform .8s var(--srn-turn), visibility 0s .8s; visibility: hidden; }
.srn-root[data-page="1"] .srn-sheet { transform: none; visibility: visible; transition: transform .95s var(--srn-turn); }
.srn-row { display: flex; justify-content: space-between; align-items: center; }
.srn-label { font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace; line-height: 1.3; font-size: 10px; letter-spacing: .09em; text-transform: uppercase; color: rgba(27,26,25,.6); display: flex; align-items: center; gap: 9px; }
.srn-date { font-variant-numeric: tabular-nums; }
.srn-dots { display: inline-flex; gap: 4px; }
.srn-dots i { width: 5px; height: 5px; border-radius: 50%; }
.srn-sub { font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace; line-height: 1.3; font-size: 8.5px; letter-spacing: .1em; text-transform: uppercase; color: rgba(27,26,25,.4); margin-top: 5px; }
.srn-timerow { margin-top: 12px; align-items: flex-end; }
.srn-time { font-size: 62px; line-height: .9; font-weight: 500; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.srn-time i { font-style: normal; font-size: 21px; font-weight: 300; letter-spacing: -.01em; color: rgba(27,26,25,.38); margin-left: 6px; }
.srn-halfsun { fill: none; stroke: var(--srn-ink); stroke-width: 1.5; stroke-linecap: round; margin-bottom: 4px; overflow: visible; }
.srn-ray { stroke-dasharray: 10; stroke-dashoffset: 10; transition: stroke-dashoffset .5s var(--srn-out); }
.srn-root[data-page="1"] .srn-ray { stroke-dashoffset: 0; }
.srn-pair { display: grid; grid-template-columns: 1fr 1fr; margin-top: 20px; }
.srn-big { font-size: 31px; line-height: 1; font-weight: 400; letter-spacing: -.035em; margin-top: 9px; font-variant-numeric: tabular-nums; }
.srn-grid { display: grid; grid-template-columns: 1fr 1fr; row-gap: 16px; margin-top: 20px; }
.srn-read { display: flex; justify-content: space-between; align-items: flex-end; padding-right: 26px; }
.srn-read:nth-child(even) { padding-right: 2px; }
.srn-val { font-size: 21px; line-height: 1; letter-spacing: -.025em; margin-top: 8px; font-variant-numeric: tabular-nums; }
.srn-gauge { display: grid; gap: 2px; }
.srn-gauge i { display: block; width: 11px; height: 2.5px; border-radius: 1px; background: rgba(27,26,25,.13); transform: scaleX(.55); transition: background-color .3s, transform .4s cubic-bezier(.3,1.5,.5,1); }
.srn-gauge i[data-lit="true"] { transform: none; }
.srn-vislabel { margin-top: 22px; }
.srn-strip { --srn-v: 57%; position: relative; height: 48px; margin-top: 10px; border-radius: 11px; overflow: hidden; cursor: ew-resize; touch-action: none; background: linear-gradient(90deg, rgba(246,226,160,.34), rgba(243,223,176,.34) 32%, rgba(169,198,238,.34) 78%, rgba(207,223,245,.34)); }
.srn-fill { position: absolute; inset: 0; background: linear-gradient(90deg, #f6e2a0, #f3dfb0 32%, #a9c6ee 78%, #cfdff5); clip-path: inset(0 calc(100% - var(--srn-v)) 0 0 round 11px); transition: clip-path .9s var(--srn-out); }
.srn-knob { position: absolute; top: 10px; bottom: 10px; left: var(--srn-v); width: 3px; margin-left: -8px; border-radius: 2px; background: var(--srn-ink); transition: left .9s var(--srn-out); }
.srn-strip:active .srn-fill, .srn-strip:active .srn-knob { transition-duration: .12s; }
.srn-strip b { position: absolute; left: 14px; top: 0; line-height: 48px; font-size: 22px; font-weight: 500; letter-spacing: -.03em; font-variant-numeric: tabular-nums; transition: left .3s var(--srn-out); }
.srn-strip[data-low="true"] b { left: calc(var(--srn-v) + 10px); }

/* at night the top of the sky is deep: what sits on it turns pale */
.srn-status, .srn-head, .srn-when { transition: color .5s var(--srn-out); }
.srn-root[data-night="true"] .srn-status, .srn-root[data-night="true"] .srn-head { color: #fbfaff; }
.srn-root[data-night="true"] .srn-when { color: rgba(251,250,255,.74); }
.srn-root[data-night="true"] .srn-key span { background: #fbfaff; }
.srn-root[data-night="true"] .srn-key:focus-visible { outline-color: #fbfaff; }

.srn-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--srn-ink); z-index: 9; }

.srn-root[data-calm="true"] *, .srn-root[data-calm="true"] { transition-duration: 0s !important; transition-delay: 0s !important; animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  .srn-root, .srn-root * { transition-duration: 0s !important; transition-delay: 0s !important; animation: none !important; }
}
`;
