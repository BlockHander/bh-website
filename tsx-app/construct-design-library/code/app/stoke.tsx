"use client";
// Construct Design · stoke. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stoke

/**
 * STOKE · iPhone app screen (Home)
 *
 * One screen per thing in your home, and the screen IS the thing. A tall
 * rounded panel fills the phone; under it a rail of names (the one in the
 * middle is the thing you are looking at) and a dark bar with three keys.
 *
 *   Fireplace   the panel is the fire: a field of heat drawn in code, red and
 *               orange rising from a pale floor into black. A scale of
 *               temperatures set in dots stands at the right. Roll it and the
 *               fire grows or sinks with the number
 *   Kettle      a photograph of the kettle floating over its own glow, a
 *               sentence with two values set as dot chips, and a big dot
 *               reading. Tap the reading: it boils, counting up, the glow rises
 *   Bath        the same field as water: deep blue warming to pale
 *   Lamp        the field is the light itself: a warm bloom whose size and
 *               warmth follow the scale, in per cent
 *
 * Swipe the rail or the panel, tap a name, or use the arrow keys: the field
 * cross-fades and the name slides to the middle and grows. The round key in
 * the bar gives a boost (the fire flares, the lamp pulses, the kettle boils).
 *
 * Left alone, the screen plays itself (silently), and stops for six seconds
 * whenever someone touches it.
 *
 * One file, React only; Inter Tight from Google Fonts; one picture (the kettle).
 *
 *   <Stoke />
 *   <Stoke start="Lamp" unit="F" />
 *
 * Props
 *   start    the thing it opens on                         "Fireplace"
 *   unit     degrees shown as Celsius or Fahrenheit        "C"
 *   kettle   the photograph on the Kettle screen           "/design/apps/stoke/kettle.webp"
 *   sound    a tick per step of the scale, a tap on keys   true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the scale (↑/↓, Home/End), the reading on the Kettle
 * (Enter), the rail (←/→) and the three keys. Reduced motion: the field holds
 * still (it still answers the scale), nothing slides far, nothing plays by
 * itself.
 * DEMO: the kettle cools back to where it was two seconds after it boils, so
 * the next visitor can try. Remove that timer in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Name = "Lamp" | "Fireplace" | "Kettle" | "Bath";
type Props = {
  start?: Name;
  unit?: "C" | "F";
  kettle?: string;
  sound?: boolean;
};

const THINGS: Name[] = ["Lamp", "Fireplace", "Kettle", "Bath"];
const FIRE = [17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]; // °C the fireplace can hold the room at
const BATH = [32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44];
const LAMP = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
const ROOM = 21; // what the living room is at now
const COOLED = 62; // where the kettle has cooled to

/* ------------------------------------------------------------------- dots
   The library's dot font: seven rows per glyph, "1" is a lit dot, figures
   five dots wide (the same figures as Dot amount), with capitals added. */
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
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  G: ["01110", "10001", "10000", "10111", "10001", "10001", "01110"],
  I: ["111", "010", "010", "010", "010", "010", "111"],
  L: ["10000", "10000", "10000", "10000", "10000", "10000", "11111"],
  M: ["10001", "11011", "10101", "10101", "10001", "10001", "10001"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
  O: ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  P: ["11110", "10001", "10001", "11110", "10000", "10000", "10000"],
  R: ["11110", "10001", "10001", "11110", "10100", "10010", "10001"],
  S: ["01111", "10000", "10000", "01110", "00001", "00001", "11110"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  U: ["10001", "10001", "10001", "10001", "10001", "10001", "01110"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  "°": ["010", "101", "010", "000", "000", "000", "000"],
  "%": ["11001", "11010", "00010", "00100", "01000", "01011", "10011"],
  "~": ["00100", "00100", "01010", "01010", "10001", "10001", "01110"], // a drop
  " ": ["00", "00", "00", "00", "00", "00", "00"],
};
const r2 = (n: number) => Math.round(n * 100) / 100;

/** A text set in dots, as one SVG path (a small circle per lit dot). */
function Dots({ text, pitch, className }: { text: string; pitch: number; className?: string }) {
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
    <svg className={className} width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden focusable="false">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

/* ------------------------------------------------------------------ field
   The heat is a small picture (44×76) worked out dot by dot every frame and
   stretched over the panel with a blur: one number per dot (how hot), read
   off a ramp of colours. "rise": a front that climbs from the floor with
   tongues drifting up through it. "bloom": a pool of light around a point. */
const FW = 44;
const FH = 76;
type Stop = [number, number, number, number];
const RAMPS: Record<"fire" | "water" | "lamp", Stop[]> = {
  fire: [[0, 0, 0, 0], [0.1, 26, 3, 2], [0.26, 92, 7, 5], [0.44, 196, 16, 10], [0.58, 240, 30, 10], [0.7, 255, 76, 12], [0.8, 255, 138, 18], [0.89, 255, 186, 60], [0.96, 250, 214, 142], [1, 247, 224, 180]],
  water: [[0, 0, 0, 0], [0.1, 1, 6, 16], [0.26, 3, 26, 62], [0.44, 8, 62, 138], [0.58, 18, 100, 214], [0.7, 40, 142, 238], [0.8, 84, 182, 244], [0.89, 142, 214, 240], [0.96, 200, 236, 238], [1, 228, 246, 240]],
  lamp: [[0, 0, 0, 0], [0.1, 16, 8, 2], [0.28, 70, 36, 6], [0.46, 158, 88, 16], [0.62, 226, 146, 46], [0.76, 252, 190, 98], [0.88, 255, 222, 168], [0.96, 255, 240, 214], [1, 255, 248, 236]],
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
/* tongues: [where across, how wide, how tall, how strong, how fast, where in its climb] */
const TONGUES = [
  [0.2, 0.19, 0.2, 0.25, 0.05, 0.0],
  [0.76, 0.19, 0.24, 0.32, 0.043, 0.37],
  [0.48, 0.22, 0.2, 0.2, 0.058, 0.71],
  [0.9, 0.14, 0.22, 0.25, 0.037, 0.18],
  [0.08, 0.15, 0.2, 0.19, 0.047, 0.55],
  [0.62, 0.16, 0.17, -0.2, 0.027, 0.83],
  [0.3, 0.19, 0.15, -0.18, 0.021, 0.29],
];
function paint(img: ImageData, lut: Uint8ClampedArray, mode: "rise" | "bloom", level: number, t: number) {
  const px = img.data;
  let o = 0;
  for (let y = 0; y < FH; y++) {
    const v = 1 - (y + 0.5) / FH;
    for (let x = 0; x < FW; x++) {
      const flat = (x + 0.5) / FW;
      let heat = 0;
      if (mode === "rise") {
        // the air shimmers: every row is pushed a little sideways, and the push climbs
        const u = flat + 0.05 * Math.sin(v * 6.4 - t * 0.9 + flat * 3) + 0.022 * Math.sin(v * 14.2 - t * 1.7 + 2);
        const front = level * (0.86 + 0.13 * Math.sin(u * 5.1 + t * 0.5) + 0.09 * Math.sin(u * 9.3 - t * 0.83 + 1.7) + 0.05 * Math.sin(u * 14.9 + t * 1.31 + 4.1));
        const b = 1 - v / front;
        heat = b > 0 ? Math.pow(b, 0.92) : 0;
        for (const g of TONGUES) {
          const p = (t * g[4] + g[5]) % 1;
          const cx = g[0] + 0.07 * Math.sin(t * 0.33 + g[5] * 9);
          const dx = (u - cx) / g[1];
          const dy = (v - p * front * 1.04) / (g[2] * (0.6 + level * 0.5));
          heat += g[3] * Math.sin(Math.PI * p) * (1 - p * 0.45) * Math.exp(-(dx * dx + dy * dy));
        }
      } else {
        const s = 0.15 + 0.27 * level;
        const dx = flat - (0.43 + 0.018 * Math.sin(t * 0.31));
        const dy = (v - (0.5 + 0.014 * Math.sin(t * 0.43 + 1))) * (FH / FW);
        const q = dx * dx + dy * dy;
        heat = (0.5 + 0.52 * level) * (1 + 0.03 * Math.sin(t * 1.1)) * Math.exp(-q / (s * s)) + 0.2 * level * Math.exp(-q / (s * s * 9));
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
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------ scale
   Seven values in a column; the one in the middle is the one that is set.
   The column has ONE number, --stk-pos (which value is in the middle, as a
   fraction while it moves); every value works out its own place, size and
   brightness from it in CSS. Dragging, a flick and the arrow keys all just
   move that number, and a spring brings it to rest on a value. */
const GAP = 58;
function Scale({ values, index, unit, label, active, calm, onStep }: { values: number[]; index: number; unit: string; label: string; active: boolean; calm: boolean; onStep: (i: number, by: "hand" | "key") => void }) {
  const el = useRef<HTMLDivElement>(null);
  const first = useRef(index); // the place it was drawn at on the server; React never rewrites it
  const pos = useRef(index);
  const vel = useRef(0);
  const goal = useRef(index);
  const shown = useRef(index);
  const frame = useRef(0);
  const drag = useRef<{ id: number; y: number; at: number; lastY: number; lastT: number; v: number } | null>(null);
  const step = useRef(onStep);
  step.current = onStep;
  const max = values.length - 1;

  const write = useCallback(() => {
    el.current?.style.setProperty("--stk-pos", pos.current.toFixed(3));
  }, []);
  const settle = useCallback(() => {
    cancelAnimationFrame(frame.current);
    if (calm) {
      pos.current = goal.current;
      vel.current = 0;
      write();
      return;
    }
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      vel.current += ((goal.current - pos.current) * 190 - vel.current * 24) * dt;
      pos.current += vel.current * dt;
      if (Math.abs(goal.current - pos.current) < 0.002 && Math.abs(vel.current) < 0.02) {
        pos.current = goal.current;
        vel.current = 0;
        write();
        return;
      }
      write();
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [calm, write]);
  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  /* the value was set from outside (the screen playing itself, or a key) */
  useEffect(() => {
    if (drag.current || index === goal.current) return;
    goal.current = index;
    shown.current = index;
    settle();
  }, [index, settle]);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (!active) return;
    e.stopPropagation();
    cancelAnimationFrame(frame.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, y: e.clientY, at: pos.current, lastY: e.clientY, lastT: performance.now(), v: 0 };
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    const k = e.currentTarget.getBoundingClientRect().height / e.currentTarget.offsetHeight || 1; // the gallery may scale the phone
    let p = g.at + (e.clientY - g.y) / k / GAP; // pull down: the higher values come to the middle
    if (p < 0) p = p / 3;
    if (p > max) p = max + (p - max) / 3;
    const now = performance.now();
    if (now > g.lastT) g.v = (e.clientY - g.lastY) / k / GAP / ((now - g.lastT) / 1000);
    g.lastY = e.clientY;
    g.lastT = now;
    pos.current = p;
    write();
    const near = Math.max(0, Math.min(max, Math.round(p)));
    if (near !== shown.current) {
      shown.current = near;
      step.current(near, "hand");
    }
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    const g = drag.current;
    if (!g || g.id !== e.pointerId) return;
    drag.current = null;
    const fresh = performance.now() - g.lastT < 80 ? g.v : 0;
    const to = Math.max(0, Math.min(max, Math.round(pos.current + Math.max(-3, Math.min(3, fresh * 0.16)))));
    vel.current = fresh;
    goal.current = to;
    if (to !== shown.current) {
      shown.current = to;
      step.current(to, "hand");
    }
    settle();
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const by = e.key === "ArrowUp" || e.key === "ArrowRight" ? 1 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -1 : e.key === "Home" ? -99 : e.key === "End" ? 99 : 0;
    if (!by) return;
    e.preventDefault();
    e.stopPropagation();
    const to = Math.max(0, Math.min(max, goal.current + by));
    if (to !== goal.current) step.current(to, "key");
  };

  return (
    <div
      ref={el}
      className="stk-scale"
      role="slider"
      tabIndex={active ? 0 : -1}
      aria-label={label}
      aria-orientation="vertical"
      aria-valuemin={values[0]}
      aria-valuemax={values[max]}
      aria-valuenow={values[index]}
      aria-valuetext={`${values[index]}${unit}`}
      style={{ "--stk-pos": first.current } as CSSProperties}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={key}
    >
      {values.map((v, i) => (
        <span key={v} className="stk-val" style={{ "--stk-i": i } as CSSProperties}>
          <Dots text={`${v}${unit}`} pitch={3.5} />
        </span>
      ))}
    </div>
  );
}

const mod = (n: number, m: number) => ((n % m) + m) % m;
const clock = (min: number) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;

export default function Stoke({ start = "Fireplace", unit = "C", kettle = "/design/apps/stoke/kettle.webp", sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [at, setAt] = useState(Math.max(0, THINGS.indexOf(start))); // a place on the rail; it only ever counts on, so the rail can go round
  const [dir, setDir] = useState(1);
  const [fire, setFire] = useState(6); // 23°
  const [bath, setBath] = useState(6); // 38°
  const [lamp, setLamp] = useState(6); // 70%
  const [temp, setTemp] = useState(COOLED); // the kettle
  const [boil, setBoil] = useState<"idle" | "boiling" | "ready">("idle");
  const [pressed, setPressed] = useState<"" | "all" | "boost" | "add">("");
  const [added, setAdded] = useState(false);
  const [hop, setHop] = useState(0); // counts presses of the home key, to replay its spring
  const [pull, setPull] = useState(0); // the rail under a finger, in px
  const thing = THINGS[mod(at, THINGS.length)];
  const touched = useRef(-1e9);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const later = useCallback((name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(fn, ms);
  }, []);
  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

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

  /* ---------------------------------------------------------- the field */
  const canvases = useRef<Record<string, HTMLCanvasElement | null>>({});
  const want = useRef({ Fireplace: 0, Bath: 0, Lamp: 0 }); // how hot each field should be, 0 to 1 and a little over
  const have = useRef({ Fireplace: 0.2, Bath: 0.2, Lamp: 0.1 });
  const flare = useRef(0);
  const seen = useRef<Record<string, number>>({}); // when each field was last on screen
  const now = useRef(thing);
  now.current = thing;
  want.current.Fireplace = 0.42 + (fire / (FIRE.length - 1)) * 0.62;
  want.current.Bath = 0.36 + (bath / (BATH.length - 1)) * 0.6;
  want.current.Lamp = (lamp + 1) / LAMP.length;
  useEffect(() => {
    if (!live) return;
    const luts = { Fireplace: ramp(RAMPS.fire), Bath: ramp(RAMPS.water), Lamp: ramp(RAMPS.lamp) };
    const ctxs: Record<string, { c: CanvasRenderingContext2D; img: ImageData } | null> = {};
    for (const k of ["Fireplace", "Bath", "Lamp"] as const) {
      const cv = canvases.current[k];
      const c = cv?.getContext("2d") ?? null;
      ctxs[k] = c ? { c, img: c.createImageData(FW, FH) } : null;
    }
    let id = 0;
    let odd = false;
    const draw = (ms: number) => {
      id = requestAnimationFrame(draw);
      odd = !odd;
      if (odd && !calm) return; // thirty pictures a second is plenty for something this soft
      flare.current *= 0.93;
      for (const k of ["Fireplace", "Bath", "Lamp"] as const) {
        const x = ctxs[k];
        if (!x) continue;
        if (now.current === k) seen.current[k] = ms;
        else if (ms - (seen.current[k] ?? -1e9) > 700) continue; // not on screen, not fading out
        have.current[k] += (want.current[k] - have.current[k]) * (calm ? 1 : 0.07);
        const t = calm ? 7.3 : ms / 1000;
        paint(x.img, luts[k], k === "Lamp" ? "bloom" : "rise", have.current[k] + flare.current * (k === "Lamp" ? 0.3 : 0.22), k === "Bath" ? t * 0.55 + 40 : t);
        x.c.putImageData(x.img, 0, 0);
      }
    };
    id = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(id);
  }, [live, calm]);

  /* ---------------------------------------------------------- the things you can do */
  const go = useCallback(
    (by: number, quiet = false) => {
      if (!by) return;
      setDir(by > 0 ? 1 : -1);
      setAt((a) => a + by);
      if (!quiet) blip([{ f: 220, to: 150, d: 0.04, g: 0.045, type: "triangle" }]);
    },
    [blip],
  );
  const setValue = useCallback(
    (which: Name, i: number, by: "hand" | "key" | "self") => {
      if (which === "Fireplace") setFire(i);
      else if (which === "Bath") setBath(i);
      else setLamp(i);
      if (by !== "self") blip([{ f: 1500 + i * 55, d: 0.014, g: 0.03 }]);
    },
    [blip],
  );
  const tempNow = useRef(COOLED);
  const boilNow = useRef<"idle" | "boiling" | "ready">("idle");
  const startBoil = useCallback(
    (quiet = false) => {
      if (boilNow.current !== "idle") return;
      setBoil((boilNow.current = "boiling"));
      if (!quiet) blip([{ f: 300, to: 520, d: 0.06, g: 0.04, type: "triangle" }]);
      const rise = () => {
        const next = Math.min(100, tempNow.current + (calm ? 38 : 1));
        setTemp((tempNow.current = next));
        if (next < 100) return later("boil", calm ? 300 : 52, rise);
        setBoil((boilNow.current = "ready"));
        if (!quiet) blip([{ f: 1320, d: 0.05, g: 0.035 }, { f: 1760, d: 0.05, g: 0.03, at: 0.07 }]);
        // DEMO: it cools back by itself so the next visitor can boil it again
        later("boil", 2000, () => {
          setTemp((tempNow.current = COOLED));
          setBoil((boilNow.current = "idle"));
        });
      };
      later("boil", 240, rise);
    },
    [blip, later, calm],
  );
  const boost = useCallback(
    (quiet = false) => {
      if (now.current === "Kettle") startBoil(quiet);
      else flare.current = 1;
      if (!quiet) blip([{ f: 170, to: 110, d: 0.04, g: 0.05, type: "triangle" }, { f: 760, to: 1100, d: 0.05, g: 0.025, at: 0.03 }]);
    },
    [blip, startBoil],
  );
  const tap = (which: "all" | "boost" | "add") => {
    setPressed(which);
    later("press", 190, () => setPressed(""));
  };

  /* ---------------------------------------------------------- alive when nobody is there */
  const state = useRef({ fire, bath, lamp });
  state.current = { fire, bath, lamp };
  useEffect(() => {
    if (!live || calm) return;
    let n = 0;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      const s = state.current;
      const t = now.current;
      const k = n++;
      if (t === "Fireplace") {
        if (k % 3 === 0) setValue("Fireplace", Math.min(FIRE.length - 1, s.fire + 3), "self");
        else if (k % 3 === 1) setValue("Fireplace", Math.max(0, s.fire - 4), "self");
        else {
          setValue("Fireplace", 6, "self");
          go(1, true);
        }
      } else if (t === "Kettle") {
        if (boilNow.current === "idle" && k % 3 !== 2) startBoil(true);
        else if (boilNow.current !== "boiling") go(1, true);
      } else if (t === "Bath") {
        if (k % 2 === 0) setValue("Bath", s.bath >= 8 ? 4 : s.bath + 3, "self");
        else go(1, true);
      } else {
        if (k % 3 === 0) setValue("Lamp", s.lamp >= 8 ? 3 : 9, "self");
        else if (k % 3 === 1) setValue("Lamp", 2, "self");
        else {
          setValue("Lamp", 6, "self");
          go(1, true);
        }
      }
    };
    let id = setTimeout(function run() {
      play();
      id = setTimeout(run, 2200);
    }, 1400);
    return () => clearTimeout(id);
  }, [live, calm, go, setValue, startBoil]);

  /* ---------------------------------------------------------- swiping the rail and the panel */
  const swipe = useRef<{ id: number; x: number; y: number; rail: boolean; moved: boolean } | null>(null);
  const swipeDown = (rail: boolean) => (e: RPointerEvent<HTMLDivElement>) => {
    if (rail) e.currentTarget.setPointerCapture(e.pointerId);
    swipe.current = { id: e.pointerId, x: e.clientX, y: e.clientY, rail, moved: false };
  };
  const swipeMove = (e: RPointerEvent<HTMLDivElement>) => {
    const g = swipe.current;
    if (!g || g.id !== e.pointerId || !g.rail) return;
    const k = e.currentTarget.getBoundingClientRect().width / e.currentTarget.offsetWidth || 1;
    const dx = (e.clientX - g.x) / k;
    if (Math.abs(dx) > 6) g.moved = true;
    if (g.moved) setPull(Math.max(-150, Math.min(150, dx)));
  };
  const swipeUp = (e: RPointerEvent<HTMLDivElement>) => {
    const g = swipe.current;
    if (!g || g.id !== e.pointerId) return;
    swipe.current = null;
    const k = e.currentTarget.getBoundingClientRect().width / e.currentTarget.offsetWidth || 1;
    const dx = (e.clientX - g.x) / k;
    const dy = (e.clientY - g.y) / k;
    setPull(0);
    if (g.rail && !g.moved) {
      // a tap on the rail: the name under the finger comes to the middle
      const r = e.currentTarget.getBoundingClientRect();
      return go(Math.round((e.clientX - (r.left + r.width / 2)) / k / 100));
    }
    const far = g.rail && Math.abs(dx) > 150 ? 2 : 1; // a long pull on the rail passes two names; the panel turns one page at a time
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(dx < 0 ? far : -far);
  };

  /* `start` was changed from outside: take the short way round to it */
  const started = useRef(start);
  useEffect(() => {
    if (started.current === start) return;
    started.current = start;
    setAt((a) => {
      let by = Math.max(0, THINGS.indexOf(start)) - mod(a, THINGS.length);
      if (by > 2) by -= THINGS.length;
      if (by < -1) by += THINGS.length;
      return a + by;
    });
  }, [start]);

  /* the keyboard moved the rail: the focus goes with the name that is now in the middle */
  const follow = useRef(false);
  useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    root.current?.querySelector<HTMLElement>('.stk-name[aria-selected="true"]')?.focus();
  }, [at]);

  /* ---------------------------------------------------------- what the screen says */
  const deg = (c: number) => (unit === "F" ? Math.round((c * 9) / 5 + 32) : c);
  const fireT = FIRE[fire];
  const reach = fireT > ROOM ? `reaching ${deg(fireT)}° by ${clock(18 * 60 + 52 + (fireT - ROOM) * 7)}` : "holding it there";
  const bathT = BATH[bath];
  const lampV = LAMP[lamp];
  const heads: Record<Exclude<Name, "Kettle">, [string, string]> = {
    Fireplace: ["Living room", `Room is ${deg(ROOM)}°, ${reach}`],
    Bath: ["Upstairs bath", `Filling, ${Math.max(3, 9 + (bathT - 38))} min to ${deg(bathT)}°`],
    Lamp: ["Reading lamp", `${2100 + lampV * 9} K, ${lampV >= 60 ? "bright enough to read" : "low for the evening"}`],
  };
  const chip = boil === "ready" ? "READY" : boil === "boiling" ? "BOILING" : "1 MIN 40";
  const slots = [-3, -2, -1, 0, 1, 2, 3].map((d) => at + d);

  return (
    <div
      ref={root}
      className="stk-root"
      data-live={live}
      data-dir={dir}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <StatusBar />

      <div className="stk-panel" onPointerDown={swipeDown(false)} onPointerUp={swipeUp} onPointerCancel={() => (swipe.current = null)} onPointerLeave={() => (swipe.current = null)}>
        {(["Fireplace", "Bath", "Lamp"] as const).map((k) => (
          <div key={k} className="stk-scene" data-on={thing === k} aria-hidden={thing !== k}>
            <canvas
              ref={(el) => {
                canvases.current[k] = el;
              }}
              className="stk-field"
              width={FW}
              height={FH}
            />
            <div className="stk-shade" />
            <div className="stk-head">
              <b>{heads[k][0]}</b>
              <span>{heads[k][1]}</span>
            </div>
            <Scale
              values={(k === "Fireplace" ? FIRE : k === "Bath" ? BATH : LAMP).map((v) => (k === "Lamp" ? v : deg(v)))}
              index={k === "Fireplace" ? fire : k === "Bath" ? bath : lamp}
              unit={k === "Lamp" ? "%" : "°"}
              label={k === "Fireplace" ? "Room temperature" : k === "Bath" ? "Bath temperature" : "Lamp brightness"}
              active={thing === k}
              calm={calm}
              onStep={(i, by) => setValue(k, i, by)}
            />
          </div>
        ))}

        <div className="stk-scene stk-kettle" data-on={thing === "Kettle"} data-boil={boil} aria-hidden={thing !== "Kettle"} style={{ "--stk-heat": r2((temp - COOLED) / (100 - COOLED)) } as CSSProperties}>
          <div className="stk-photo" style={{ backgroundImage: `url(${kettle})` }} />
          <div className="stk-glow" />
          <div className="stk-shade" />
          <p className="stk-says">
            <span>
              The water&rsquo;s at{" "}
              <i className="stk-chip">
                <Dots text={`${deg(temp)}°`} pitch={2.9} />
              </i>{" "}
              now.
            </span>
            <span>{boil === "ready" ? "Pour it over the second pot." : boil === "boiling" ? "On its way for the second pot." : "Boil it again for the second pot."}</span>
            <span>
              {boil === "ready" ? "It\u2019s" : boil === "boiling" ? "Now" : "Ready in"}{" "}
              <i className="stk-chip" data-hot={boil !== "idle"}>
                <Dots text={chip} pitch={2.9} />
              </i>
            </span>
          </p>
          <button type="button" className="stk-big" tabIndex={thing === "Kettle" ? 0 : -1} aria-label={`Water at ${deg(temp)} degrees. ${boil === "idle" ? "Boil it" : boil === "boiling" ? "Boiling" : "Ready"}`} onClick={() => startBoil()}>
            <Dots text={`~ ${deg(temp)}°`} pitch={7.4} />
          </button>
        </div>
      </div>

      <div
        className="stk-rail"
        role="tablist"
        aria-label="Things at home"
        onPointerDown={swipeDown(true)}
        onPointerMove={swipeMove}
        onPointerUp={swipeUp}
        onPointerCancel={() => {
          swipe.current = null;
          setPull(0);
        }}
        onKeyDown={(e) => {
          if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          follow.current = true;
          go(e.key === "ArrowRight" ? 1 : -1);
        }}
      >
        <div className="stk-track" data-held={pull !== 0} style={{ transform: `translateX(${r2(-at * 100 + pull)}px)` }}>
          {slots.map((k) => {
            const name = THINGS[mod(k, THINGS.length)];
            return (
              <button
                key={k}
                type="button"
                role="tab"
                className="stk-name"
                aria-selected={k === at}
                tabIndex={k === at ? 0 : -1}
                style={{ left: k * 100 }}
                onClick={(e) => {
                  if (e.detail !== 0) return; // a finger is handled by the rail; this is the keyboard
                  follow.current = true;
                  go(k - at);
                }}
              >
                <span>{name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <nav className="stk-bar" aria-label="Stoke">
        <button
          type="button"
          className="stk-key"
          data-down={pressed === "all"}
          aria-label="Next thing"
          onClick={() => {
            tap("all");
            go(1);
          }}
        >
          <svg viewBox="0 0 34 14" width="34" height="14" aria-hidden>
            {[0, 1, 2, 3, 4].map((c) => [0, 1].map((r) => <circle key={`${c}-${r}`} cx={3 + c * 7} cy={3.5 + r * 7} r="2.5" />))}
          </svg>
        </button>
        <button
          type="button"
          className="stk-key stk-home"
          data-down={pressed === "boost"}
          aria-label={thing === "Kettle" ? "Boil the kettle" : `Boost the ${thing.toLowerCase()}`}
          onClick={() => {
            tap("boost");
            setHop((h) => h + 1);
            boost();
          }}
        >
          <svg key={hop} data-hop={hop > 0} viewBox="0 0 48 44" width="48" height="44" aria-hidden>
            <path d="M24 3.500C30.600 3.500 45 26.500 45 33.500 45 39.500 38.500 41.500 24 41.500S3 39.500 3 33.500C3 26.500 17.400 3.500 24 3.500Z" />
          </svg>
        </button>
        <button
          type="button"
          className="stk-key stk-add"
          data-down={pressed === "add"}
          data-open={added}
          aria-label="Add a thing"
          aria-pressed={added}
          onClick={() => {
            tap("add");
            setAdded((a) => !a);
            blip([{ f: added ? 640 : 880, d: 0.03, g: 0.035 }]);
            later("add", 1800, () => setAdded(false)); // DEMO: the cross turns back by itself
          }}
        >
          <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={`h${i}`} cx={3 + i * 7} cy="17" r="2.5" />
            ))}
            {[0, 1, 3, 4].map((i) => (
              <circle key={`v${i}`} cx="17" cy={3 + i * 7} r="2.5" />
            ))}
          </svg>
        </button>
      </nav>
      <span className="stk-indicator" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="stk-status" aria-hidden>
      <span className="stk-clock">9:41</span>
      <span className="stk-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.400.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.900 3.2 6.100 2.3 8.5 2.3Z" />
          <path d="M8.5 5.900c1.400 0 2.700.5 3.700 1.400l1.200-1.200C12.100 4.800 10.400 4.100 8.500 4.100s-3.600.7-4.900 2l1.200 1.200c1-.9 2.300-1.400 3.700-1.400Z" />
          <path d="M8.5 9.400c.5 0 1 .2 1.300.5L8.500 11.300 7.200 9.900c.3-.3.8-.5 1.300-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.800" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.400" />
          <path d="M26 4.500v4c.8-.3 1.400-1.100 1.400-2s-.6-1.700-1.400-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&display=swap');
.stk-root {
  --stk-spring: cubic-bezier(.3,1.4,.5,1); --stk-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 393px; height: 852px; overflow: hidden; background: #000; color: #fff;
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 400;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; isolation: isolate;
}
.stk-root *, .stk-root *::before, .stk-root *::after { box-sizing: border-box; }
.stk-key, .stk-name, .stk-big { font: inherit; color: inherit; margin: 0; padding: 0; border: 0; background: none; cursor: pointer; }
.stk-root :focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 10px; }
.stk-root[data-live="false"] * { animation-play-state: paused !important; }

.stk-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.stk-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.stk-sys { display: flex; gap: 6px; align-items: center; }
.stk-sys svg { fill: currentColor; display: block; }

/* ---- the panel: every thing is a scene stacked in it; the one that is on fades in over the others */
.stk-panel { position: absolute; left: 6px; top: 6px; width: 381px; height: 650px; border-radius: 47px 47px 40px 40px; overflow: hidden; background: #000; touch-action: pan-y; }
.stk-scene { position: absolute; inset: 0; opacity: 0; visibility: hidden; pointer-events: none; transition: opacity 520ms ease, visibility 0s 520ms; }
.stk-scene[data-on="true"] { opacity: 1; visibility: visible; pointer-events: auto; transition: opacity 520ms ease, visibility 0s; z-index: 1; }
.stk-field { position: absolute; left: -6%; top: -4%; width: 112%; height: 108%; filter: blur(9px) saturate(1.08); }
.stk-shade { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(0,0,0,.5) 0, rgba(0,0,0,0) 22%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); border-radius: inherit; }
.stk-head { position: absolute; left: 24px; top: 62px; display: grid; gap: 5px; line-height: 1; transition: transform 560ms var(--stk-out), opacity 300ms ease; transform: translateX(calc(var(--stk-from, 1) * 26px)); opacity: 0; }
.stk-scene[data-on="true"] .stk-head { transform: none; opacity: 1; transition-delay: 90ms; }
.stk-head b { font-weight: 500; font-size: 16px; letter-spacing: -.005em; }
.stk-head span { font-size: 13.5px; color: rgba(255,255,255,.56); font-variant-numeric: tabular-nums; }
.stk-root[data-dir="1"] { --stk-from: 1; }
.stk-root[data-dir="-1"] { --stk-from: -1; }

/* ---- the scale: one number (--stk-pos) places, sizes and dims every value */
.stk-scale { position: absolute; right: 0; top: 150px; width: 104px; height: 420px; cursor: grab; touch-action: none; border-radius: 26px;
  transition: transform 560ms var(--stk-out), opacity 300ms ease; transform: translateX(calc(var(--stk-from, 1) * 30px)); opacity: 0; }
.stk-scene[data-on="true"] .stk-scale { transform: none; opacity: 1; transition-delay: 60ms; }
.stk-scale:active { cursor: grabbing; }
.stk-root .stk-scale:focus-visible { outline-offset: -6px; border-radius: 26px; }
.stk-val { --stk-off: calc(var(--stk-i) - var(--stk-pos)); --stk-d: max(var(--stk-off), calc(var(--stk-off) * -1));
  position: absolute; right: 24px; top: 50%; display: block; line-height: 0; color: #fff; transform-origin: 100% 50%; pointer-events: none;
  transform: translateY(calc(-50% - var(--stk-off) * 58px)) scale(calc(1.24 - .24 * min(var(--stk-d), 1) - .03 * clamp(0, var(--stk-d) - 1, 3)));
  opacity: clamp(0, calc(1 - .5 * min(var(--stk-d), 1) - .16 * clamp(0, var(--stk-d) - 1, 2) - .22 * clamp(0, var(--stk-d) - 3, 1)), 1); }
.stk-val svg { display: block; filter: drop-shadow(0 0 5px rgba(255,255,255,.28)); }

/* ---- the kettle */
.stk-kettle { background: #000; }
.stk-photo { position: absolute; inset: 0; background-size: 100% auto; background-repeat: no-repeat; background-position: 50% 100%; transition: transform 900ms var(--stk-out), filter 600ms ease; transform: scale(1.04) translateY(calc(var(--stk-heat) * -8px)); animation: stk-float 7s ease-in-out infinite alternate; }
@keyframes stk-float { from { translate: 0 -5px; rotate: -.6deg; } to { translate: 0 6px; rotate: .7deg; } }
.stk-glow { position: absolute; left: -20%; right: -20%; bottom: -34%; height: 76%; pointer-events: none; mix-blend-mode: screen; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(206,255,92,.95) 0, rgba(150,236,40,.6) 34%, rgba(90,190,20,.22) 62%, rgba(60,150,10,0) 100%);
  opacity: calc(.12 + var(--stk-heat) * .88); transform: scale(calc(.82 + var(--stk-heat) * .3)); transition: opacity 240ms linear, transform 240ms linear; animation: stk-breathe 4.6s ease-in-out infinite alternate; }
@keyframes stk-breathe { from { filter: brightness(.9); } to { filter: brightness(1.12); } }
.stk-says { position: absolute; left: 22px; right: 16px; top: 68px; margin: 0; display: grid; gap: 9px; font-size: 20px; line-height: 28px; letter-spacing: -.012em; transition: transform 560ms var(--stk-out), opacity 300ms ease; transform: translateX(calc(var(--stk-from, 1) * 26px)); opacity: 0; }
.stk-scene[data-on="true"] .stk-says { transform: none; opacity: 1; transition-delay: 90ms; }
.stk-says > span { display: block; white-space: nowrap; }
.stk-chip { display: inline-flex; align-items: center; height: 28px; padding: 0 8px; margin: 0 1px; border-radius: 7px; background: rgba(255,255,255,.13); color: rgba(255,255,255,.94); vertical-align: top; transition: background-color 300ms ease, color 300ms ease; }
.stk-chip svg { display: block; }
.stk-chip[data-hot="true"] { background: #c8f04a; color: #10160a; }
.stk-big { position: absolute; left: 50%; bottom: 78px; translate: -50% 0; padding: 14px 18px; border-radius: 22px; color: #fff; line-height: 0; transition: transform 320ms var(--stk-spring), color 300ms ease, opacity 300ms ease; opacity: 0; }
.stk-scene[data-on="true"] .stk-big { opacity: 1; }
.stk-big svg { display: block; filter: drop-shadow(0 0 9px rgba(214,255,120,.5)); }
.stk-big:active { transform: scale(.95); }
.stk-kettle[data-boil="ready"] .stk-big { color: #eaffb0; }

/* ---- the rail: the names stand 100 apart on a track; the track slides, the one in the middle grows */
.stk-rail { position: absolute; left: 0; right: 0; top: 664px; height: 76px; overflow: hidden; touch-action: pan-y; cursor: grab;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 13%, #000 87%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 13%, #000 87%, transparent 100%); }
.stk-track { position: absolute; left: 50%; top: 0; height: 100%; width: 0; transition: transform 620ms var(--stk-spring); }
.stk-track[data-held="true"] { transition: none; }
.stk-name { position: absolute; top: 0; height: 100%; width: 100px; margin-left: -50px; display: grid; place-items: center; font-size: 15.5px; color: #7b7b7b; white-space: nowrap; }
.stk-name span { display: block; transition: transform 520ms var(--stk-spring), color 300ms ease; }
.stk-name[aria-selected="true"] span { transform: scale(1.3); color: #fff; }
.stk-name:focus-visible { outline-offset: -14px; }

/* ---- the bar */
.stk-bar { position: absolute; left: 6px; right: 6px; top: 740px; height: 106px; border-radius: 34px 34px 46px 46px; background: #1c1c1c; box-shadow: inset 0 0 0 1px rgba(255,255,255,.05); display: flex; align-items: flex-start; justify-content: space-between; padding: 12px 22px 0; }
.stk-key { width: 72px; height: 64px; display: grid; place-items: center; border-radius: 22px; color: #fff; transition: transform 380ms var(--stk-spring), background-color 200ms ease; }
.stk-key svg { display: block; fill: currentColor; transition: transform 460ms var(--stk-spring); }
.stk-key[data-down="true"], .stk-key:active { transform: scale(.88); transition-duration: 90ms; }
.stk-home svg[data-hop="true"] { animation: stk-hop 620ms var(--stk-spring); transform-origin: 50% 90%; }
@keyframes stk-hop { 0% { transform: scale(1.12, .78) translateY(4px); } 45% { transform: scale(.92, 1.14) translateY(-5px); } 100% { transform: none; } }
.stk-add[data-open="true"] svg { transform: rotate(45deg); }
.stk-indicator { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 3; pointer-events: none; }

@media (prefers-reduced-motion: reduce) {
  .stk-photo, .stk-glow, .stk-home svg[data-hop="true"] { animation: none; }
  .stk-scene, .stk-head, .stk-scale, .stk-says, .stk-track, .stk-name span, .stk-key, .stk-key svg, .stk-big { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
