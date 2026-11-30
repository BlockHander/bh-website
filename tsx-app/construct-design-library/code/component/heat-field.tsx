"use client";
// Construct Design · heat-field. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=heat-field

/**
 * HEAT FIELD
 *
 * A fire with no flames in it: a panel of heat that rises from a pale floor
 * through orange and red into black, and never sits still. Nothing here is a
 * picture or a video. A tiny image (52×40) is worked out dot by dot every
 * frame, one number per dot for how hot it is, read off a ramp of colours,
 * then stretched over the panel under a blur. Move the pointer up and it
 * burns hotter, down and it sinks; the reading in the corner, set in dots,
 * follows. Click and it flares. Left alone, it breathes between two
 * temperatures.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <HeatField />
 *   <HeatField palette="gas" label="Boiler" min={30} max={70} />
 *
 * Props
 *   palette   "fire" | "gas" (blue) | "violet"                 "fire"
 *   speed     how fast the heat moves (0.4 to 2)               1
 *   min, max  the readings at the bottom and the top           16, 30
 *   value     where it starts                                  23
 *   unit      what follows the number                          "°"
 *   label     the word on the floor ("" hides it)              "Living room"
 *   onChange  called with the reading when a person changes it
 *   sound     a tick per degree, a soft breath on the flare    true
 *   autoplay  breathes between two readings while nobody is on it   true
 *
 * Keyboard: it is a slider. ↑/↓ change the reading by one, Home/End go to
 * the ends, Enter or Space flares it.
 * Reduced motion: the field holds still but still answers the pointer and
 * the keys; nothing breathes by itself.
 */

import { useCallback, useEffect, useRef, useState, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Palette = "fire" | "gas" | "violet";
type Props = {
  palette?: Palette;
  speed?: number;
  min?: number;
  max?: number;
  value?: number;
  unit?: string;
  label?: string;
  onChange?: (value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* ------------------------------------------------------------------- dots
   The library's dot font: seven rows per glyph, "1" is a lit dot. */
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["01110", "10001", "00001", "00110", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "°": ["010", "101", "010", "000", "000", "000", "000"],
  "%": ["11001", "11010", "00010", "00100", "01000", "01011", "10011"],
  "-": ["00000", "00000", "00000", "01110", "00000", "00000", "00000"],
  " ": ["00", "00", "00", "00", "00", "00", "00"],
};
const r2 = (n: number) => Math.round(n * 100) / 100;

/** A text set in dots, as one SVG path (a small circle per lit dot). */
function Dots({ text, pitch }: { text: string; pitch: number }) {
  const rad = pitch * 0.43;
  let d = "";
  let x = 0;
  for (const ch of text) {
    const g = FONT[ch] ?? FONT[" "];
    const w = g[0].length;
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < w; c++)
        if (g[r][c] === "1") d += `M${r2((x + c + 0.5) * pitch - rad)} ${r2((r + 0.5) * pitch)}a${r2(rad)} ${r2(rad)} 0 1 0 ${r2(rad * 2)} 0a${r2(rad)} ${r2(rad)} 0 1 0 ${r2(-rad * 2)} 0Z`;
    x += w + 1;
  }
  const width = r2(Math.max(0, x - 1) * pitch);
  const height = r2(7 * pitch);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden focusable="false">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ field */
const FW = 52;
const FH = 40;
type Stop = [number, number, number, number];
const RAMPS: Record<Palette, Stop[]> = {
  fire: [[0, 0, 0, 0], [0.1, 26, 3, 2], [0.26, 92, 7, 5], [0.44, 196, 16, 10], [0.58, 240, 30, 10], [0.7, 255, 76, 12], [0.8, 255, 138, 18], [0.89, 255, 186, 60], [0.96, 250, 214, 142], [1, 247, 224, 180]],
  gas: [[0, 0, 0, 0], [0.1, 1, 6, 16], [0.26, 3, 26, 62], [0.44, 8, 62, 138], [0.58, 18, 100, 214], [0.7, 40, 142, 238], [0.8, 84, 182, 244], [0.89, 142, 214, 240], [0.96, 200, 236, 238], [1, 228, 246, 240]],
  violet: [[0, 0, 0, 0], [0.1, 12, 2, 20], [0.26, 44, 8, 70], [0.44, 106, 18, 144], [0.58, 168, 31, 180], [0.7, 224, 58, 160], [0.8, 255, 106, 138], [0.89, 255, 165, 154], [0.96, 255, 212, 192], [1, 255, 232, 220]],
};
function ramp(stops: Stop[]) {
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const v = i / 255;
    let k = 0;
    while (k < stops.length - 2 && v > stops[k + 1][0]) k++;
    const a = stops[k];
    const b = stops[k + 1];
    const f = Math.max(0, Math.min(1, (v - a[0]) / (b[0] - a[0])));
    for (let c = 0; c < 3; c++) lut[i * 3 + c] = a[c + 1] + (b[c + 1] - a[c + 1]) * f;
  }
  return lut;
}
/* tongues: [where across, how wide, how tall, how strong, how fast, where in its climb]; the last two are dark */
const TONGUES = [
  [0.16, 0.13, 0.2, 0.25, 0.05, 0.0],
  [0.74, 0.13, 0.24, 0.32, 0.043, 0.37],
  [0.46, 0.15, 0.2, 0.2, 0.058, 0.71],
  [0.92, 0.1, 0.22, 0.25, 0.037, 0.18],
  [0.05, 0.1, 0.2, 0.19, 0.047, 0.55],
  [0.6, 0.11, 0.17, -0.2, 0.027, 0.83],
  [0.3, 0.13, 0.15, -0.18, 0.021, 0.29],
];
/** One frame: how hot every dot is, as a colour. `level` is how high the heat stands (0.3 low, 1 full). */
function paint(img: ImageData, lut: Uint8ClampedArray, level: number, t: number) {
  const px = img.data;
  let o = 0;
  for (let y = 0; y < FH; y++) {
    const v = 1 - (y + 0.5) / FH;
    for (let x = 0; x < FW; x++) {
      const flat = (x + 0.5) / FW;
      // the air shimmers: every row is pushed a little sideways, and the push climbs
      const u = flat + 0.034 * Math.sin(v * 6.4 - t * 0.9 + flat * 3) + 0.015 * Math.sin(v * 14.2 - t * 1.7 + 2);
      // the front: where the heat ends, a wavering line across the panel
      const front = level * (0.86 + 0.13 * Math.sin(u * 7.3 + t * 0.5) + 0.09 * Math.sin(u * 13.1 - t * 0.83 + 1.7) + 0.05 * Math.sin(u * 21.7 + t * 1.31 + 4.1));
      const b = 1 - v / front;
      let heat = b > 0 ? Math.pow(b, 0.92) : 0;
      for (const g of TONGUES) {
        const p = (t * g[4] + g[5]) % 1; // each tongue climbs from the floor to the front, over and over
        const cx = g[0] + 0.05 * Math.sin(t * 0.33 + g[5] * 9);
        const dx = (u - cx) / g[1];
        const dy = (v - p * front * 1.04) / (g[2] * (0.6 + level * 0.5));
        heat += g[3] * Math.sin(Math.PI * p) * (1 - p * 0.45) * Math.exp(-(dx * dx + dy * dy));
      }
      const i = (heat <= 0 ? 0 : heat >= 1 ? 255 : (heat * 255) | 0) * 3;
      px[o++] = lut[i];
      px[o++] = lut[i + 1];
      px[o++] = lut[i + 2];
      px[o++] = 255;
    }
  }
}

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the component */
      }
    },
    [on],
  );
}

export default function HeatField({ palette = "fire", speed = 1, min = 16, max = 30, value = 23, unit = "°", label = "Living room", onChange, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const blip = useBlip(sound);
  const lo = Math.min(min, max);
  const hi = Math.max(min, max, lo + 1);
  const clamp = (n: number) => Math.max(lo, Math.min(hi, Math.round(n)));
  const [n, setN] = useState(clamp(value));
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const busy = useRef(false); // a pointer is on it, or it has the keyboard
  const want = useRef(clamp(value)); // the reading it is heading for (a fraction while the pointer moves)
  const have = useRef(lo); // the reading the field is drawn at; it follows `want` softly
  const flare = useRef(0);
  const shown = useRef(clamp(value));
  const spd = useRef(speed);
  spd.current = speed;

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

  /* the picture, thirty times a second while it is on screen */
  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c || !live) return;
    const lut = ramp(RAMPS[palette] ?? RAMPS.fire);
    const img = c.createImageData(FW, FH);
    let id = 0;
    let odd = false;
    let clock = 0;
    let last = performance.now();
    const draw = (ms: number) => {
      id = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (ms - last) / 1000);
      last = ms;
      clock += dt * Math.max(0, spd.current);
      odd = !odd;
      if (odd && !calm) return;
      flare.current *= 0.92;
      have.current += (want.current - have.current) * (calm ? 1 : 0.08);
      const level = 0.34 + ((have.current - lo) / (hi - lo)) * 0.72 + flare.current * 0.24;
      paint(img, lut, level, calm ? 7.3 : clock + 3);
      c.putImageData(img, 0, 0);
    };
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [live, calm, palette, lo, hi]);

  const set = useCallback(
    (to: number, by: "hand" | "self") => {
      want.current = Math.max(lo, Math.min(hi, to));
      const whole = Math.round(want.current);
      if (whole === shown.current) return;
      shown.current = whole;
      setN(whole);
      if (by === "hand") {
        onChange?.(whole);
        blip([{ f: 900 + ((whole - lo) / (hi - lo)) * 900, d: 0.014, g: 0.026 }]);
      }
    },
    [lo, hi, onChange, blip],
  );
  const burst = useCallback(
    (quiet = false) => {
      flare.current = 1;
      if (!quiet) blip([{ f: 150, to: 90, d: 0.06, g: 0.05, type: "triangle" }, { f: 520, to: 900, d: 0.05, g: 0.02, at: 0.02 }]);
    },
    [blip],
  );

  /* by itself: it breathes between a low and a high reading */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let up = false;
    const span = hi - lo;
    const id = setInterval(() => {
      if (busy.current) return;
      up = !up;
      set(lo + span * (up ? 0.86 : 0.3), "self");
    }, 2800);
    return () => clearInterval(id);
  }, [autoplay, live, calm, lo, hi, set]);

  const point = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const k = 1 - (e.clientY - r.top) / r.height; // 0 at the floor, 1 at the top
    set(lo + Math.max(0, Math.min(1, (k - 0.08) / 0.84)) * (hi - lo), "hand");
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      return burst();
    }
    const by = e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -1e3 : e.key === "End" ? 1e3 : 0;
    if (!by) return;
    e.preventDefault();
    set(Math.round(want.current) + by, "hand");
  };

  return (
    <div
      ref={root}
      className="htf-root"
      data-palette={palette}
      role="slider"
      tabIndex={0}
      aria-label={label || "Heat"}
      aria-orientation="vertical"
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={n}
      aria-valuetext={`${n}${unit}`}
      onPointerEnter={() => (busy.current = true)}
      onPointerMove={point}
      onPointerDown={(e) => {
        busy.current = true;
        point(e);
      }}
      onPointerLeave={() => (busy.current = false)}
      onClick={() => burst()}
      onFocus={() => (busy.current = true)}
      onBlur={() => (busy.current = false)}
      onKeyDown={key}
    >
      <style>{css}</style>
      <canvas ref={canvas} className="htf-field" width={FW} height={FH} aria-hidden />
      <span className="htf-edge" aria-hidden />
      <span className="htf-reading" aria-hidden>
        <Dots text={`${n}${unit}`} pitch={3.5} />
      </span>
      {label ? <span className="htf-label">{label}</span> : null}
    </div>
  );
}

const css = `
.htf-root { position: relative; width: 316px; height: 244px; border-radius: 38px; overflow: hidden; background: #000; color: #fff; cursor: ns-resize; isolation: isolate;
  user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; touch-action: none; font: inherit; transition: transform 320ms cubic-bezier(.3,1.4,.5,1); }
.htf-root:active { transform: scale(.985); }
.htf-root:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
/* the tiny picture, stretched and blurred; it overhangs the panel so the blur has no soft border */
.htf-field { position: absolute; left: -6%; top: -6%; width: 112%; height: 112%; filter: blur(8px) saturate(1.08); pointer-events: none; }
.htf-edge { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); background: linear-gradient(180deg, rgba(0,0,0,.42) 0, rgba(0,0,0,0) 30%); }
.htf-reading { position: absolute; right: 24px; top: 23px; line-height: 0; pointer-events: none; }
.htf-reading svg { display: block; filter: drop-shadow(0 0 5px rgba(255,255,255,.3)); }
.htf-label { position: absolute; left: 24px; bottom: 19px; font-size: 14px; font-weight: 500; letter-spacing: -.003em; line-height: 1; color: rgba(46,18,4,.78); pointer-events: none; }
.htf-root[data-palette="gas"] .htf-label { color: rgba(4,30,60,.78); }
.htf-root[data-palette="violet"] .htf-label { color: rgba(60,8,50,.78); }
@media (prefers-reduced-motion: reduce) { .htf-root { transition: none; } }
`;
