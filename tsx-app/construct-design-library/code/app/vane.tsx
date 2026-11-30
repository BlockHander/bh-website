"use client";
// Construct Design · vane. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=vane

/**
 * VANE · iPhone app screen (Travel)
 *
 * Weather and air for one city, read as light. The whole screen is one aura
 * and its colours ARE the conditions: cobalt when it is cold, lime and yellow
 * as it warms, red into magenta in the heat, an acid lobe from above while the
 * UV is high, deep blue and teal when the storm comes in. The hot core of the
 * glow is the sun itself: it rides a 24-hour ring.
 *
 *   turn the day      drag the bead round the ring (or flick it: the day keeps
 *                     turning and slows down). The aura, the big dot-matrix
 *                     temperature, the clock, UV, rain, wind and air all follow
 *   spin the vane     the wind tile is a wedge on a compass. Flick it and it
 *                     spins with its own weight, then swings back into the wind
 *   wipe the air      the air tile is a field of dots, one swollen dot per
 *                     particle. Drag a finger through it and they scatter
 *   °C / °F, Now      the round glass buttons: the units change dot by dot;
 *                     Now sends the bead back to 09:41 on a spring
 *   Play the day      the pill: the whole day runs by itself in about a minute
 *
 * One file, React only; Manrope from Google Fonts; no pictures (the aura is
 * layered radial gradients on a small canvas under a grain, the digits are
 * drawn from a 5×7 dot map).
 *
 *   <Vane />
 *   <Vane hour={19.5} unit="f" />
 *
 * Props
 *   hour     where the day starts when it mounts (0–24)             16
 *   unit     "c" or "f"                                             "c"
 *   sound    a tick every ten minutes you turn, clicks on the vane  true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the ring (← → ten minutes, PageUp/PageDown an hour, Home
 * is now), to the vane (Enter spins it), the air (Enter clears it) and the
 * three buttons. Reduced motion: the day does not play by itself and the aura
 * stands still; everything still answers.
 * The day plays by itself when it mounts so a gallery visitor finds it alive:
 * start with `playing` false in a real app.
 */

import { memo, useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  hour?: number;
  unit?: "c" | "f";
  sound?: boolean;
};

type RGB = [number, number, number];

/* ------------------------------------------------------------ the day (Madrid, a Tuesday in late May) */
const TEMP = [17, 16, 15, 13, 12, 11, 10, 10, 12, 15, 18, 21, 23, 25, 27, 28, 29, 29, 27, 22, 19, 18, 18, 17];
const FEEL = [16, 15, 14, 12, 11, 10, 9, 9, 11, 15, 18, 22, 24, 27, 29, 30, 31, 31, 28, 21, 18, 17, 17, 16];
const UV = [0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 5, 7, 8, 9, 9, 8, 6, 3, 1, 0, 0, 0, 0];
const RAIN = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 5, 5, 10, 45, 90, 75, 40, 15, 5];
const WIND = [8, 7, 6, 6, 5, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 22, 31, 42, 34, 22, 14, 10];
const FROM = [40, 40, 35, 30, 30, 25, 30, 40, 60, 90, 130, 170, 200, 215, 225, 230, 235, 245, 260, 275, 285, 300, 330, 370];
const AQI = [38, 36, 34, 33, 32, 34, 41, 58, 72, 66, 58, 52, 55, 63, 74, 86, 92, 88, 70, 38, 24, 22, 26, 32];
const RISE = 6 + 51 / 60;
const SET = 21 + 33 / 60;
const NOON = (RISE + SET) / 2;
const NOW = 9 + 41 / 60;

/* ------------------------------------------------------------ geometry */
const W = 393, H = 852, CX = 196.5, CY = 298, R = 144;
const TAU = Math.PI * 2;
const HORIZON = Math.cos(((NOON - RISE) / 24) * TAU); // cos of the ring angle where the sun crosses the horizon

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const wrap = (t: number) => ((t % 24) + 24) % 24;
const smooth = (k: number) => k * k * (3 - 2 * k);
const at = (arr: number[], t: number) => {
  const h = wrap(t), i = Math.floor(h) % 24;
  return lerp(arr[i], i === 23 ? (arr === FROM ? arr[0] + 360 : arr[0]) : arr[i + 1], h - Math.floor(h));
};
// The ring is a 24-hour clock with solar noon at the top.
const angleOf = (t: number) => ((t - NOON) / 24) * TAU;
const spot = (t: number, r = R): [number, number] => [CX + Math.sin(angleOf(t)) * r, CY - Math.cos(angleOf(t)) * r];
const mix = (a: RGB, b: RGB, k: number): RGB => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const rgba = (c: RGB, a: number) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const rgb = (c: RGB) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
const wob = (x: number) => Math.sin(x * 1.7 + 1.3) * 0.5 + Math.sin(x * 3.1 + 4.1) * 0.3 + Math.sin(x * 5.3 + 0.7) * 0.2;

/* The aura's three hues by temperature (°C): the hot core, the hue it fades through, the pale rim. */
const HEAT: [number, RGB, RGB, RGB][] = [
  [9, [18, 40, 255], [40, 150, 255], [190, 200, 255]],
  [14, [0, 124, 255], [0, 214, 206], [150, 238, 222]],
  [19, [10, 208, 110], [176, 246, 20], [232, 250, 120]],
  [23, [206, 250, 0], [255, 222, 0], [160, 244, 210]],
  [26, [255, 170, 0], [255, 92, 20], [255, 150, 190]],
  [29, [255, 22, 44], [255, 20, 150], [255, 196, 90]],
];
const STORM: [RGB, RGB, RGB] = [[16, 44, 240], [0, 196, 210], [140, 196, 232]];
const UV_LIME: RGB = [208, 255, 0];
function hues(temp: number, rain: number): [RGB, RGB, RGB] {
  let i = 0;
  while (i < HEAT.length - 2 && temp > HEAT[i + 1][0]) i++;
  const A = HEAT[i], B = HEAT[i + 1];
  const k = clamp((temp - A[0]) / (B[0] - A[0]), 0, 1);
  const wet = smooth(clamp((rain - 12) / 60, 0, 1));
  return [mix(mix(A[1], B[1], k), STORM[0], wet), mix(mix(A[2], B[2], k), STORM[1], wet), mix(mix(A[3], B[3], k), STORM[2], wet)];
}
const windHues = (kmh: number): [RGB, RGB] => {
  const k = clamp((kmh - 5) / 34, 0, 1);
  return [mix([96, 176, 255], [22, 40, 255], k), mix([178, 232, 255], [30, 206, 255], k)];
};
const AIR: [number, RGB, RGB][] = [
  [20, [140, 244, 70], [226, 255, 120]],
  [50, [236, 238, 20], [255, 246, 150]],
  [75, [255, 150, 20], [255, 214, 110]],
  [95, [255, 64, 110], [255, 168, 150]],
];
const airHues = (aqi: number): [RGB, RGB] => {
  let i = 0;
  while (i < AIR.length - 2 && aqi > AIR[i + 1][0]) i++;
  const k = clamp((aqi - AIR[i][0]) / (AIR[i + 1][0] - AIR[i][0]), 0, 1);
  return [mix(AIR[i][1], AIR[i + 1][1], k), mix(AIR[i][2], AIR[i + 1][2], k)];
};

/* ------------------------------------------------------------ the dot-matrix face (5×7) */
const GLYPH: Record<string, string[]> = {
  "0": [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "3": [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "6": [".###.", "#...#", "#....", "####.", "#...#", "#...#", ".###."],
  "7": ["#####", "....#", "...#.", "..#..", "..#..", "..#..", "..#.."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "#...#", ".###."],
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
  ":": [".", ".", "#", ".", "#", ".", "."],
  "°": [".#.", "#.#", ".#.", "...", "...", "...", "..."],
};
const Dots = memo(function Dots({ text, pitch, label, className = "" }: { text: string; pitch: number; label: string; className?: string }) {
  return (
    <span className={`vn-dm ${className}`} role="img" aria-label={label} style={{ "--vn-p": `${pitch}px` } as CSSProperties}>
      {text.split("").map((ch, gi) => {
        const g = GLYPH[ch] ?? GLYPH[" "];
        const w = g[0].length;
        return (
          <span key={gi} className="vn-g" style={{ gridTemplateColumns: `repeat(${w}, var(--vn-p))` }}>
            {g.flatMap((row, r) => row.split("").map((c, x) => <i key={r * w + x} data-on={c === "#"} style={{ "--vn-d": `${(x + r) * 15}ms` } as CSSProperties} />))}
          </span>
        );
      })}
    </span>
  );
});

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const pad = (n: number) => String(n).padStart(2, "0");
// Everything the screen says at one moment of the day.
function read(t: number, unit: "c" | "f") {
  const conv = (c: number) => Math.round(unit === "c" ? c : (c * 9) / 5 + 32);
  const temp = at(TEMP, t), rain = at(RAIN, t), uv = Math.round(at(UV, t)), aqi = Math.round(at(AQI, t)), wind = Math.round(at(WIND, t));
  const up = Math.cos(angleOf(t)) > HORIZON;
  const from = ((at(FROM, t) % 360) + 360) % 360;
  const sky = rain >= 60 ? "Thunderstorm" : rain >= 25 ? "Showers moving in" : !up ? "Clear night" : temp >= 27.5 ? "Hot and clear" : uv >= 7 ? "Strong sun" : temp < 14 ? "Cold and clear" : "Clear";
  const h = Math.floor(wrap(t) + 1e-6), m = Math.round((wrap(t) - h) * 60);
  const off = Math.round((wrap(t) - NOW) * 60);
  const gap = `${Math.floor(Math.abs(off) / 60)} h ${pad(Math.abs(off) % 60)}`;
  return {
    temp: conv(temp), feels: conv(at(FEEL, t)), rain: Math.round(rain / 5) * 5, uv, aqi, wind, up, from, sky,
    clock: Math.abs(off) < 6 ? "09:41" : `${pad(h)}:${pad(m)}`,
    when: Math.abs(off) < 6 ? "Now" : off > 0 ? `In ${gap}` : `${gap} ago`,
    uvWord: uv >= 8 ? "Very high" : uv >= 6 ? "High" : uv >= 3 ? "Moderate" : uv >= 1 ? "Low" : "None",
    rainWord: rain >= 60 ? "Heavy" : rain >= 25 ? "Likely" : rain >= 5 ? "Slight" : "Dry",
    airWord: aqi <= 40 ? "Good" : aqi <= 70 ? "Fair" : "Moderate",
    dir: COMPASS[Math.round(from / 45) % 8],
    gust: Math.round(wind * 1.45),
    pm: Math.max(2, Math.round(aqi * 0.21)),
    windHues: windHues(wind), airHues: airHues(aqi),
  };
}

type Mode = "play" | "drag" | "glide" | "seek" | "rest";

export default function Vane({ hour = 16, unit = "c", sound = true }: Props) {
  const [step, setStep] = useState(() => Math.round(wrap(hour) * 6) % 144); // the day in ten-minute steps
  const [deg, setDeg] = useState<"c" | "f">(unit);
  const [playing, setPlaying] = useState(true);
  const [grab, setGrab] = useState(false);
  const [first] = useState(() => ({ bead: spot(hour), vane: at(FROM, hour) }));
  const play = useSound(sound);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  const root = useRef<HTMLDivElement>(null);
  const aura = useRef<HTMLCanvasElement>(null);
  const field = useRef<HTMLCanvasElement>(null);
  const bead = useRef<HTMLDivElement>(null);
  const wedge = useRef<HTMLDivElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const live = useRef({
    t: wrap(hour), v: 0, mode: "play" as Mode, goal: wrap(hour), playing: true, wake: 0, step: Math.round(wrap(hour) * 6) % 144, tick: 0,
    finger: { x: CX, y: CY, on: false, heat: 0 },
    vane: { a: at(FROM, hour), v: 0, held: false, last: 0, lastT: 0, notch: 0 },
    air: { x: 0, y: 0, on: false, sweep: 0 },
  });

  useEffect(() => setDeg(unit), [unit]);
  useEffect(() => {
    const L = live.current;
    L.t = wrap(hour);
    L.v = 0;
    L.mode = L.playing ? "play" : "rest";
  }, [hour]);
  useEffect(() => {
    live.current.playing = playing;
  }, [playing]);

  const local = (e: { clientX: number; clientY: number }, el: HTMLElement | null) => {
    const b = el?.getBoundingClientRect();
    if (!b) return { x: 0, y: 0, s: 1 };
    const s = b.width / (el?.offsetWidth || 1) || 1;
    return { x: (e.clientX - b.left) / s, y: (e.clientY - b.top) / s, s };
  };

  /* ------------------------------------------------------------ one loop: the day, the aura, the vane, the air */
  useEffect(() => {
    const cv = aura.current, fc = field.current;
    const ctx = cv?.getContext("2d"), fx = fc?.getContext("2d");
    if (!cv || !ctx || !fc || !fx) return;
    const S = 1 / 3; // the aura is painted small and scaled up: soft for free
    cv.width = Math.round(W * S);
    cv.height = Math.round(H * S);
    const FW = 134, FH = 76, COLS = 16, ROWS = 9;
    const dpr = Math.min(3, window.devicePixelRatio || 2);
    fc.width = FW * dpr;
    fc.height = FH * dpr;
    const wiped = new Float32Array(COLS * ROWS);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L = live.current;
    const core = { x: spot(L.t)[0], y: spot(L.t)[1] };
    let time = 0, prev = 0, raf = 0, visible = true;

    const blob = (x: number, y: number, r: number, c: RGB, a: number, sx = 1, sy = 1) => {
      if (a <= 0.004) return;
      ctx.save();
      ctx.translate(x * S, y * S);
      ctx.scale(sx, sy);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * S);
      g.addColorStop(0, rgba(c, a));
      g.addColorStop(0.5, rgba(c, a * 0.82));
      g.addColorStop(0.8, rgba(c, a * 0.26));
      g.addColorStop(1, rgba(c, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r * S, 0, TAU);
      ctx.fill();
      ctx.restore();
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      if (!reduced) time += dt;

      // the day
      if (L.mode === "play") {
        if (reduced) L.mode = "rest";
        else L.t = wrap(L.t + dt * 0.4);
      } else if (L.mode === "drag") {
        const d = ((L.goal - L.t + 36) % 24) - 12;
        const next = d * (1 - Math.exp(-dt * 22));
        L.v = lerp(L.v, next / Math.max(dt, 0.001), 0.3);
        L.t = wrap(L.t + next);
      } else if (L.mode === "glide") {
        L.v *= Math.exp(-dt * 2.6);
        L.t = wrap(L.t + L.v * dt);
        if (Math.abs(L.v) < 0.25) {
          L.mode = "rest";
          L.wake = now + 2600;
        }
      } else if (L.mode === "seek") {
        const d = ((L.goal - L.t + 36) % 24) - 12;
        L.v += (d * 46 - L.v * 10.5) * dt;
        L.t = wrap(L.t + L.v * dt);
        if (Math.abs(d) < 0.02 && Math.abs(L.v) < 0.2) {
          L.t = L.goal;
          L.mode = "rest";
          L.wake = 0;
        }
      } else if (L.playing && L.wake && now > L.wake) L.mode = "play";
      const st = Math.round(L.t * 6) % 144;
      if (st !== L.step) {
        L.step = st;
        setStep(st);
        if (L.mode !== "play" && now - L.tick > 34) {
          L.tick = now;
          play({ f: 1500 + at(TEMP, L.t) * 46, d: 0.014, g: st % 6 === 0 ? 0.04 : 0.022, noise: true }, false);
        }
      }

      // the bead on the ring
      const ang = angleOf(L.t);
      const bx = CX + Math.sin(ang) * R, by = CY - Math.cos(ang) * R;
      if (bead.current) bead.current.style.transform = `translate(${bx.toFixed(2)}px, ${by.toFixed(2)}px)`;

      // the aura: its core is the sun, its colours are the conditions
      const follow = reduced ? 1 : 1 - Math.exp(-dt * 6);
      core.x += (bx - core.x) * follow;
      core.y += (by - core.y) * follow;
      const F = L.finger;
      F.heat += ((F.on ? 1 : 0) - F.heat) * (1 - Math.exp(-dt * (F.on ? 9 : 2.4)));
      const temp = at(TEMP, L.t), rain = at(RAIN, L.t), uv = at(UV, L.t);
      const day = smooth(clamp((Math.cos(ang) - HORIZON + 0.14) / 0.3, 0, 1));
      const wet = smooth(clamp((rain - 12) / 60, 0, 1));
      const [c1, c2, c3] = hues(temp, rain);
      const glow = 0.3 + 0.7 * day;
      const breath = 1 + 0.035 * Math.sin(time * 0.9) + 0.1 * F.heat;
      const dx = wob(time * 0.21) * 16, dy = wob(time * 0.17 + 9) * 14;
      const mx = CX - (core.x - CX) * 0.5, my = CY + 30 - (core.y - CY) * 0.5; // the rim hue gathers on the far side of the ring

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#f5f6f8";
      ctx.fillRect(0, 0, cv.width, cv.height);
      blob(mx - dx * 1.4, my + dy, 330 * breath, c3, 0.84 * glow, 1, 1.12);
      blob(lerp(core.x, CX, 0.3) + dx, lerp(core.y, CY, 0.3) - dy, 250 * breath, c2, glow, 1.08, 0.96);
      // rain comes in low and wide; the UV falls from above
      blob(CX - 60 + dx * 2, CY + 210 + dy, 300, STORM[1], 0.8 * wet, 1.3, 0.8);
      blob(core.x * 0.5 + CX * 0.5 - dx, core.y - 118 - uv * 4 + dy, 96 + uv * 13, UV_LIME, clamp(uv / 10, 0, 1) * 0.85 * (1 - wet), 1.25, 0.9);
      blob(core.x + dx * 0.5, core.y + dy * 0.5, 158 * breath, c1, glow, 1, 1);
      blob(core.x, core.y, 44 * breath, mix(c1, [255, 255, 255], 0.86), 0.8 * day * (1 - wet * 0.6));
      if (F.heat > 0.01) blob(F.x, F.y, 120, mix(c2, [255, 255, 255], 0.6), 0.55 * F.heat);
      // the ground comes back at the foot of the screen
      const foot = ctx.createLinearGradient(0, 610 * S, 0, H * S);
      foot.addColorStop(0, "rgba(245,246,248,0)");
      foot.addColorStop(1, "rgba(245,246,248,.94)");
      ctx.fillStyle = foot;
      ctx.fillRect(0, 600 * S, cv.width, cv.height);

      // the vane: it sits in the wind on a spring; a flick spins it
      const V = L.vane;
      const speed = at(WIND, L.t);
      const want = at(FROM, L.t) + (reduced ? 0 : wob(time * (0.5 + speed * 0.03)) * (3 + speed * 0.42));
      if (!V.held) {
        const near = want + 360 * Math.round((V.a - want) / 360);
        if (Math.abs(V.v) > 300) V.v *= Math.exp(-dt * 1.5);
        else V.v += ((near - V.a) * 38 - V.v * 5.2) * dt;
        V.a += V.v * dt;
        const notch = Math.floor(V.a / 30);
        if (notch !== V.notch) {
          V.notch = notch;
          if (Math.abs(V.v) > 150) play({ f: 2600, d: 0.012, g: 0.03, noise: true }, false);
        }
      }
      if (wedge.current) {
        wedge.current.style.transform = `rotate(${V.a.toFixed(2)}deg)`;
        wedge.current.style.setProperty("--vn-spread", `${(15 + speed * 0.62 + Math.min(40, Math.abs(V.v) * 0.05)).toFixed(1)}deg`);
      }

      // the air: one swollen dot per particle; a finger wipes them away and they drift back
      const A = L.air;
      const load = clamp(at(AQI, L.t) / 170, 0.08, 0.7);
      A.sweep = Math.max(0, A.sweep - dt * 0.9);
      fx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fx.clearRect(0, 0, FW, FH);
      const gx = FW / COLS, gy = FH / ROWS;
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c;
          const h1 = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1, h2 = Math.abs(Math.sin(i * 78.233 + 1.7) * 12345.678) % 1;
          let x = (c + 0.5) * gx, y = (r + 0.5) * gy;
          const live01 = 0.5 + 0.5 * Math.sin(time * (0.25 + h1 * 0.5) + h2 * TAU);
          let k = smooth(clamp((live01 - (1 - load) + 0.14) / 0.28, 0, 1));
          let push = 0;
          if (A.on) {
            const ddx = x - A.x, ddy = y - A.y, d = Math.hypot(ddx, ddy);
            if (d < 40) {
              push = (1 - d / 40) ** 2;
              wiped[i] = Math.max(wiped[i], push * 1.4);
              x += (ddx / (d || 1)) * push * 12;
              y += (ddy / (d || 1)) * push * 12;
            }
          }
          wiped[i] = Math.max(A.sweep, wiped[i] - dt * 0.55);
          k *= 1 - clamp(wiped[i], 0, 1);
          fx.fillStyle = `rgba(13,14,18,${0.24 + k * 0.7 + push * 0.2})`;
          fx.beginPath();
          fx.arc(x, y, 0.85 + k * 1.95, 0, TAU);
          fx.fill();
        }
      }
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      prev = 0;
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [play]);

  /* ------------------------------------------------------------ what you do */
  const aim = (e: RPointerEvent<HTMLDivElement>) => {
    const p = local(e, dial.current);
    live.current.goal = wrap(NOON + (Math.atan2(p.x - 170, 170 - p.y) / TAU) * 24);
  };
  const dialDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    aim(e);
    live.current.mode = "drag";
    live.current.v = 0;
    setGrab(true);
  };
  const dialMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (live.current.mode === "drag") aim(e);
  };
  const dialUp = () => {
    const L = live.current;
    if (L.mode !== "drag") return;
    L.v = clamp(L.v, -30, 30);
    L.mode = "glide";
    setGrab(false);
  };
  const jump = (to: number, spring = false) => {
    const L = live.current;
    L.goal = wrap(to);
    if (spring) {
      L.mode = "seek";
    } else {
      L.t = L.goal;
      L.v = 0;
      L.mode = "rest";
      L.wake = performance.now() + 2600;
    }
  };
  const dialKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const by = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : e.key === "PageUp" ? 6 : e.key === "PageDown" ? -6 : 0;
    if (by) {
      e.preventDefault();
      jump((Math.round(live.current.t * 6) + by) / 6);
    } else if (e.key === "Home") {
      e.preventDefault();
      toNow();
    }
  };
  const toNow = () => {
    setPlaying(false);
    live.current.playing = false;
    jump(NOW, true);
    play([{ f: 660, d: 0.045, g: 0.04 }, { f: 990, d: 0.05, g: 0.04, at: 0.07 }]);
  };
  const togglePlay = () => {
    const L = live.current;
    const on = !playing;
    setPlaying(on);
    L.playing = on;
    L.mode = on ? "play" : "rest";
    L.wake = 0;
    play({ f: on ? 520 : 780, to: on ? 880 : 440, d: 0.05, g: 0.04 });
  };
  const flip = () => {
    setDeg((d) => (d === "c" ? "f" : "c"));
    play({ f: 1250, d: 0.03, g: 0.04 });
  };

  const vaneAngle = (e: RPointerEvent<HTMLButtonElement>) => {
    const p = local(e, e.currentTarget);
    return (Math.atan2(p.x - 52, 52 - p.y) * 180) / Math.PI;
  };
  const vaneDown = (e: RPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const V = live.current.vane;
    V.held = true;
    V.v = 0;
    V.last = vaneAngle(e);
    V.lastT = e.timeStamp;
  };
  const vaneMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const V = live.current.vane;
    if (!V.held) return;
    const a = vaneAngle(e);
    const d = ((a - V.last + 540) % 360) - 180;
    const dt = Math.max(8, e.timeStamp - V.lastT) / 1000;
    V.a += d;
    V.v = lerp(V.v, d / dt, 0.5);
    V.last = a;
    V.lastT = e.timeStamp;
  };
  const vaneUp = (e: RPointerEvent<HTMLButtonElement>) => {
    const V = live.current.vane;
    if (!V.held) return;
    V.held = false;
    if (e.timeStamp - V.lastT > 90) V.v = 0;
    V.v = clamp(V.v, -1900, 1900);
    if (Math.abs(V.v) < 60) V.v = 760; // a tap is a push
    play({ f: 380, to: 620, d: 0.04, g: 0.035 });
  };
  const vaneKey = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      live.current.vane.v = 1100;
      play({ f: 380, to: 620, d: 0.04, g: 0.035 });
    }
  };
  const airAt = (e: RPointerEvent<HTMLButtonElement>, on: boolean) => {
    const p = local(e, field.current);
    const A = live.current.air;
    if (on && !A.on) play({ f: 3200, d: 0.02, g: 0.025, noise: true });
    A.x = p.x;
    A.y = p.y;
    A.on = on;
  };
  const airKey = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      live.current.air.sweep = 1;
      play({ f: 3200, d: 0.02, g: 0.025, noise: true });
    }
  };
  // the aura answers a finger anywhere on the screen
  const touch = (e: RPointerEvent<HTMLDivElement>, on: boolean | null) => {
    const F = live.current.finger;
    const p = local(e, root.current);
    F.x = p.x;
    F.y = p.y;
    if (on !== null) F.on = on;
  };

  const t = step / 6;
  const d = read(t, deg);
  const [riseX, horizonY] = spot(RISE);
  const setX = spot(SET)[0];

  return (
    <div
      ref={root}
      className="vn-root"
      data-day={d.up}
      data-grab={grab}
      onPointerDownCapture={(e) => {
        play([]);
        touch(e, true);
      }}
      onPointerMove={(e) => touch(e, null)}
      onPointerUp={(e) => touch(e, false)}
      onPointerCancel={(e) => touch(e, false)}
      onPointerLeave={(e) => touch(e, false)}
      onKeyDownCapture={() => play([])}
    >
      <style>{css}</style>
      <canvas ref={aura} className="vn-aura" aria-hidden />
      <svg className="vn-grain" aria-hidden>
        <filter id={`${uid}g`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${uid}g)`} />
      </svg>
      <StatusBar />

      <header className="vn-head">
        <div>
          <h1 className="vn-city">Madrid</h1>
          <p className="vn-date">Tuesday 26 May</p>
        </div>
        <div className="vn-clock" aria-live="off">
          <Dots text={d.clock} pitch={4.2} label={d.clock} className="vn-dm-clean" />
          <p className="vn-when">{d.when}</p>
        </div>
      </header>

      {/* the 24-hour ring: solar noon at the top, the solid arc is daylight */}
      <div
        ref={dial}
        className="vn-dial"
        role="slider"
        tabIndex={0}
        aria-label="Time of day"
        aria-valuemin={0}
        aria-valuemax={143}
        aria-valuenow={step}
        aria-valuetext={`${d.clock}, ${d.temp} degrees, ${d.sky}`}
        onPointerDown={dialDown}
        onPointerMove={dialMove}
        onPointerUp={dialUp}
        onPointerCancel={dialUp}
        onKeyDown={dialKey}
      >
        <svg className="vn-ring" viewBox={`${CX - 170} ${CY - 170} 340 340`} aria-hidden>
          <circle className="vn-night" cx={CX} cy={CY} r={R} />
          <path className="vn-daylight" d={`M${riseX} ${horizonY} A${R} ${R} 0 1 1 ${setX} ${horizonY}`} />
          {Array.from({ length: 144 }, (_, i) => {
            const a = angleOf(i / 6), big = i % 6 === 0, lit = Math.cos(a) > HORIZON;
            const r1 = R + 7, r2 = R + (big ? 16 : 11);
            return <line key={i} x1={CX + Math.sin(a) * r1} y1={CY - Math.cos(a) * r1} x2={CX + Math.sin(a) * r2} y2={CY - Math.cos(a) * r2} className="vn-tick" data-big={big} data-lit={lit} />;
          })}
          {[0, 3, 6, 9, 12, 15, 18, 21].map((h) => {
            const [x, y] = spot(h, R + 26);
            return (
              <text key={h} x={x} y={y + 3.4} className="vn-hour">
                {pad(h)}
              </text>
            );
          })}
          <line className="vn-horizon" x1={riseX} y1={horizonY} x2={setX} y2={horizonY} />
          <circle className="vn-pin" cx={riseX} cy={horizonY} r="2.4" />
          <circle className="vn-pin" cx={setX} cy={horizonY} r="2.4" />
          <text className="vn-sun" x={riseX + 13} y={horizonY - 8}>
            06:51
          </text>
          <text className="vn-sun" x={setX - 13} y={horizonY - 8} textAnchor="end">
            21:33
          </text>
        </svg>
        <div className="vn-temp">
          <Dots text={String(d.temp).padStart(2, " ")} pitch={14} label={`${d.temp} degrees`} />
          <Dots text="°" pitch={14} label="" className="vn-dm-clean vn-degree" />
        </div>
        <p className="vn-sky">
          <b key={d.sky}>{d.sky}</b>
          <span>Feels {d.feels}°</span>
        </p>
        <div ref={bead} className="vn-bead" style={{ transform: `translate(${first.bead[0].toFixed(2)}px, ${first.bead[1].toFixed(2)}px)` }} aria-hidden>
          <i />
        </div>
      </div>

      {/* two hairline scales */}
      <div className="vn-scales">
        <div className="vn-scale">
          <p>
            <b>UV {d.uv}</b>
            <span>{d.uvWord}</span>
          </p>
          <div className="vn-rule" style={{ "--vn-x": `${(d.uv / 11) * 100}%` } as CSSProperties}>
            <i />
          </div>
        </div>
        <div className="vn-scale">
          <p>
            <b>Rain {d.rain}%</b>
            <span>{d.rainWord}</span>
          </p>
          <div className="vn-rule" style={{ "--vn-x": `${d.rain}%` } as CSSProperties}>
            <i />
          </div>
        </div>
      </div>

      {/* wind: a wedge on a compass */}
      <section className="vn-tile vn-wind" style={{ "--vn-a": rgb(d.windHues[0]), "--vn-b": rgb(d.windHues[1]), "--vn-ox": `${(-Math.sin((d.from * Math.PI) / 180) * 26).toFixed(1)}px`, "--vn-oy": `${(Math.cos((d.from * Math.PI) / 180) * 26).toFixed(1)}px` } as CSSProperties}>
        <i className="vn-glow vn-glow-b" />
        <i className="vn-glow vn-glow-a" />
        <p className="vn-tile-h">
          <b>Wind</b>
          <span>from {d.dir}</span>
        </p>
        <button type="button" className="vn-vane" aria-label={`Wind ${d.wind} kilometres an hour from ${d.dir}. Spin the vane`} onPointerDown={vaneDown} onPointerMove={vaneMove} onPointerUp={vaneUp} onPointerCancel={vaneUp} onKeyDown={vaneKey}>
          <svg viewBox="0 0 104 104" aria-hidden>
            {Array.from({ length: 48 }, (_, i) => {
              const a = (i / 48) * TAU, r1 = i % 12 === 0 ? 43 : 46;
              return <line key={i} x1={52 + Math.sin(a) * r1} y1={52 - Math.cos(a) * r1} x2={52 + Math.sin(a) * 50} y2={52 - Math.cos(a) * 50} className="vn-tick" data-big={i % 12 === 0} data-lit />;
            })}
            {["N", "E", "S", "W"].map((c, i) => (
              <text key={c} x={52 + Math.sin((i * TAU) / 4) * 35} y={52 - Math.cos((i * TAU) / 4) * 35 + 3} className="vn-nesw">
                {c}
              </text>
            ))}
          </svg>
          <div ref={wedge} className="vn-wedge" style={{ transform: `rotate(${first.vane}deg)` }}>
            <i />
          </div>
          <b className="vn-hub" />
        </button>
        <p className="vn-tile-f">
          <Dots text={String(d.wind).padStart(2, " ")} pitch={3.6} label={`${d.wind}`} className="vn-dm-clean" />
          <span>km/h · gusts {d.gust}</span>
        </p>
      </section>

      {/* air: a field of dots */}
      <section className="vn-tile vn-air" style={{ "--vn-a": rgb(d.airHues[0]), "--vn-b": rgb(d.airHues[1]) } as CSSProperties}>
        <i className="vn-glow vn-glow-b" />
        <i className="vn-glow vn-glow-a" />
        <p className="vn-tile-h">
          <b>Air</b>
          <span>{d.airWord}</span>
        </p>
        <button type="button" className="vn-field" aria-label={`Air quality ${d.aqi}, ${d.airWord}. Wipe the particles away`} onPointerDown={(e) => { e.currentTarget.setPointerCapture?.(e.pointerId); airAt(e, true); }} onPointerMove={(e) => live.current.air.on && airAt(e, true)} onPointerUp={(e) => airAt(e, false)} onPointerCancel={(e) => airAt(e, false)} onKeyDown={airKey}>
          <canvas ref={field} aria-hidden />
        </button>
        <p className="vn-tile-f">
          <Dots text={String(d.aqi).padStart(2, " ")} pitch={3.6} label={`${d.aqi}`} className="vn-dm-clean" />
          <span>
            AQI · PM2.5 {d.pm}
          </span>
        </p>
      </section>

      <nav className="vn-bar" aria-label="Controls">
        <button type="button" className="vn-glass vn-round" aria-label={deg === "c" ? "Switch to Fahrenheit" : "Switch to Celsius"} onClick={flip}>
          <span key={deg}>°{deg.toUpperCase()}</span>
        </button>
        <button type="button" className="vn-pill" aria-pressed={playing} onClick={togglePlay}>
          <svg viewBox="0 0 20 20" aria-hidden>
            {playing ? <path d="M6 4.5h2.6v11H6zM11.4 4.5H14v11h-2.6z" /> : <path d="M6.6 4.1v11.8l9.6-5.9Z" />}
          </svg>
          <span key={String(playing)}>{playing ? "Pause the day" : "Play the day"}</span>
        </button>
        <button type="button" className="vn-glass vn-round" aria-label="Back to now, 09:41" onClick={toNow}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M19.4 4.6 4.8 10.7l6 1.9 1.9 6Z" />
          </svg>
        </button>
      </nav>
      <div className="vn-home" aria-hidden />
    </div>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; noise?: boolean; at?: number };
// Tiny synthesized sounds. Silent until the first gesture and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[], gesture = true) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = s.f;
          bp.Q.value = 1.2;
          src.connect(bp).connect(g);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(g);
          o.start(t0);
          o.stop(t0 + d + 0.01);
        }
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="vn-status" aria-hidden>
      <span className="vn-time">9:41</span>
      <span className="vn-sys">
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
          <rect x="2" y="2" width="19" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Manrope:wght@300..700&display=swap');

.vn-root {
  --vn-ink: #0d0e12;
  --vn-ink2: rgba(13,14,18,.62);
  --vn-ink3: rgba(13,14,18,.4);
  --vn-ground: #f5f6f8;
  --vn-spring: cubic-bezier(.3,1.45,.5,1);
  position: relative; overflow: hidden; isolation: isolate; width: 393px; height: 852px;
  background: var(--vn-ground); color: var(--vn-ink);
  font-family: "Manrope", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.vn-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.vn-root button:focus-visible, .vn-dial:focus-visible { outline: 2px solid var(--vn-ink); outline-offset: 3px; }
.vn-root p, .vn-root h1 { margin: 0; }

.vn-aura { position: absolute; inset: 0; width: 393px; height: 852px; display: block; z-index: 0; filter: saturate(1.28); }
.vn-grain { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; opacity: .5; mix-blend-mode: overlay; pointer-events: none; }

.vn-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.vn-time { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.vn-sys { display: flex; gap: 6px; align-items: center; }
.vn-sys svg { fill: currentColor; display: block; }

/* dot-matrix: every dot is its own little spring */
.vn-dm { display: inline-flex; gap: var(--vn-p); vertical-align: top; }
.vn-g { display: grid; grid-auto-rows: var(--vn-p); }
.vn-g i { position: relative; display: block; width: var(--vn-p); height: var(--vn-p); }
.vn-g i::after { content: ""; position: absolute; inset: 15%; border-radius: 50%; background: currentColor; opacity: .11; transform: scale(.5); transition: transform .38s var(--vn-spring) var(--vn-d), opacity .18s linear var(--vn-d); }
.vn-g i[data-on="true"]::after { opacity: 1; transform: none; }
.vn-dm-clean .vn-g i::after { opacity: 0; inset: 12%; }
.vn-dm-clean .vn-g i[data-on="true"]::after { opacity: 1; }

.vn-head { position: absolute; z-index: 3; top: 60px; left: 24px; right: 24px; display: flex; justify-content: space-between; align-items: flex-start; pointer-events: none; }
.vn-city { font-size: 30px; line-height: 34px; font-weight: 600; letter-spacing: -.035em; }
.vn-date { font-size: 14.5px; line-height: 20px; font-weight: 400; color: var(--vn-ink2); letter-spacing: -.01em; }
.vn-clock { display: flex; flex-direction: column; align-items: flex-end; gap: 5px; padding-top: 5px; }
.vn-when { font-size: 12.5px; line-height: 16px; font-weight: 500; color: var(--vn-ink2); font-variant-numeric: tabular-nums; letter-spacing: -.005em; }

.vn-dial { position: absolute; z-index: 3; left: ${CX - 170}px; top: ${CY - 170}px; width: 340px; height: 340px; border-radius: 50%; touch-action: none; cursor: grab; }
.vn-root[data-grab="true"] .vn-dial { cursor: grabbing; }
.vn-ring { position: absolute; inset: 0; width: 340px; height: 340px; overflow: visible; pointer-events: none; }
.vn-night { fill: none; stroke: var(--vn-ink); stroke-opacity: .5; stroke-width: 1.2; stroke-dasharray: .1 6.18; stroke-linecap: round; }
.vn-daylight { fill: none; stroke: var(--vn-ink); stroke-width: 1.5; stroke-linecap: round; }
.vn-tick { stroke: var(--vn-ink); stroke-width: .8; stroke-opacity: .2; stroke-linecap: round; }
.vn-tick[data-lit="true"] { stroke-opacity: .48; }
.vn-tick[data-big="true"] { stroke-width: 1.1; stroke-opacity: .42; }
.vn-tick[data-big="true"][data-lit="true"] { stroke-opacity: .9; }
.vn-hour { font-size: 9.5px; font-weight: 600; fill: var(--vn-ink); fill-opacity: .56; text-anchor: middle; letter-spacing: .03em; font-variant-numeric: tabular-nums; }
.vn-horizon { stroke: var(--vn-ink); stroke-opacity: .34; stroke-width: .8; }
.vn-pin { fill: var(--vn-ink); }
.vn-sun { font-size: 9.5px; font-weight: 600; fill: var(--vn-ink); fill-opacity: .6; letter-spacing: .02em; font-variant-numeric: tabular-nums; }
.vn-temp { position: absolute; left: 0; right: 0; top: ${170 - 24 - 49}px; display: flex; justify-content: center; gap: 8px; pointer-events: none; padding-left: 6px; }
.vn-sky { position: absolute; left: 0; right: 0; top: ${170 + Math.round(-HORIZON * R) + 11}px; display: flex; flex-direction: column; align-items: center; gap: 1px; pointer-events: none; }
.vn-sky b { font-size: 15.5px; line-height: 20px; font-weight: 600; letter-spacing: -.02em; animation: vn-in .4s var(--vn-spring) both; }
.vn-sky span { font-size: 12.5px; line-height: 17px; font-weight: 500; color: var(--vn-ink2); font-variant-numeric: tabular-nums; }
@keyframes vn-in { from { opacity: 0; transform: translateY(6px); filter: blur(3px); } }

/* the bead: the sun on the ring (a hollow ring once it is below the horizon) */
.vn-bead { position: absolute; left: ${-(CX - 170)}px; top: ${-(CY - 170)}px; width: 0; height: 0; pointer-events: none; will-change: transform; }
.vn-bead i { position: absolute; left: -19px; top: -19px; width: 38px; height: 38px; border-radius: 50%;
  background: radial-gradient(circle at 50% 50%, #fff 0 24%, rgba(255,255,255,.5) 27% 100%);
  -webkit-backdrop-filter: blur(8px) saturate(1.6); backdrop-filter: blur(8px) saturate(1.6);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.9), inset 0 1.5px 1px rgba(255,255,255,1), 0 0 0 .5px rgba(13,14,18,.14), 0 8px 18px -6px rgba(13,14,18,.4), 0 0 26px 4px rgba(255,255,255,.6);
  transition: transform .36s var(--vn-spring), background .5s, box-shadow .5s; }
.vn-root[data-grab="true"] .vn-bead i { transform: scale(1.26); }
.vn-root[data-day="false"] .vn-bead i { background: radial-gradient(circle at 50% 50%, rgba(13,14,18,.9) 0 13%, rgba(255,255,255,.62) 15% 100%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.9), 0 0 0 .5px rgba(13,14,18,.2), 0 8px 18px -6px rgba(13,14,18,.3); }

.vn-scales { position: absolute; z-index: 3; left: 24px; right: 24px; top: 487px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; pointer-events: none; }
.vn-scale { padding: 0 8px; }
.vn-scale p { display: flex; justify-content: space-between; align-items: baseline; font-size: 12.5px; line-height: 16px; font-variant-numeric: tabular-nums; letter-spacing: -.005em; }
.vn-scale b { font-weight: 700; }
.vn-scale span { font-weight: 500; color: var(--vn-ink2); }
.vn-rule { position: relative; height: 9px; margin-top: 7px; background: repeating-linear-gradient(90deg, rgba(13,14,18,.42) 0 .8px, transparent .8px calc((100% - .8px) / 22)) 0 100% / 100% 5px no-repeat; }
.vn-rule i { position: absolute; left: var(--vn-x); top: -3px; width: 0; height: 0; transition: left .5s var(--vn-spring); }
.vn-rule i::after { content: ""; position: absolute; left: -1px; top: 0; width: 2px; height: 12px; border-radius: 1px; background: var(--vn-ink); }
.vn-rule i::before { content: ""; position: absolute; left: -3.5px; top: -5px; width: 7px; height: 7px; border-radius: 50%; background: var(--vn-ink); }

/* tiles: a pane of frosted glass with its own small aura */
.vn-tile { position: absolute; z-index: 3; top: 532px; width: 166.5px; height: 172px; border-radius: 34px; overflow: hidden; isolation: isolate;
  background: rgba(255,255,255,.52); -webkit-backdrop-filter: blur(26px) saturate(1.5); backdrop-filter: blur(26px) saturate(1.5);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 1.5px 0 rgba(255,255,255,.95), 0 1px 1px rgba(20,24,40,.04), 0 22px 36px -24px rgba(20,24,60,.42); }
.vn-wind { left: 24px; }
.vn-air { right: 24px; }
.vn-glow { position: absolute; z-index: -1; border-radius: 50%; color: var(--vn-a); background: radial-gradient(circle closest-side, currentColor 0, currentColor 22%, transparent 100%); filter: blur(10px); transition: color .7s linear, transform 1.2s cubic-bezier(.3,1.1,.4,1); pointer-events: none; }
.vn-glow-b { color: var(--vn-b); left: -40px; top: -30px; width: 250px; height: 240px; opacity: .95; animation: vn-drift 11s ease-in-out infinite alternate; }
.vn-glow-a { left: 13px; top: 26px; width: 140px; height: 140px; transform: translate(var(--vn-ox, 0px), var(--vn-oy, 0px)); animation: vn-breathe 5.5s ease-in-out infinite; }
.vn-air .vn-glow-a { left: -10px; top: 46px; width: 150px; height: 150px; }
.vn-air .vn-glow-b { left: -20px; top: -40px; }
@keyframes vn-drift { from { translate: -8px -6px; } to { translate: 12px 10px; } }
@keyframes vn-breathe { 50% { scale: 1.12; } }
.vn-tile-h { position: absolute; left: 16px; right: 16px; top: 13px; display: flex; justify-content: space-between; align-items: baseline; pointer-events: none; }
.vn-tile-h b { font-size: 15.5px; line-height: 20px; font-weight: 700; letter-spacing: -.02em; }
.vn-tile-h span { font-size: 12.5px; font-weight: 500; color: var(--vn-ink2); }
.vn-tile-f { position: absolute; left: 16px; right: 16px; bottom: 13px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 11.5px; line-height: 14px; font-weight: 500; color: var(--vn-ink2); font-variant-numeric: tabular-nums; pointer-events: none; }
.vn-tile-f .vn-dm { color: var(--vn-ink); }

.vn-vane { position: absolute; left: 31.25px; top: 37px; width: 104px; height: 104px; border-radius: 50%; touch-action: none; cursor: grab; display: grid; place-items: center; }
.vn-vane:active { cursor: grabbing; }
.vn-vane svg { position: absolute; inset: 0; width: 104px; height: 104px; pointer-events: none; }
.vn-nesw { font-size: 7.5px; font-weight: 700; fill: var(--vn-ink); fill-opacity: .55; text-anchor: middle; letter-spacing: .04em; }
.vn-wedge { position: absolute; inset: 0; pointer-events: none; will-change: transform; }
.vn-wedge i { position: absolute; inset: 9px; border-radius: 50%;
  background: conic-gradient(from calc(var(--vn-spread, 26deg) * -1), rgba(13,14,18,0) 0deg, rgba(13,14,18,.92) 1.4deg, rgba(13,14,18,.92) calc(var(--vn-spread, 26deg) * 2 - 1.4deg), rgba(13,14,18,0) calc(var(--vn-spread, 26deg) * 2), rgba(13,14,18,0) 360deg);
  -webkit-mask: radial-gradient(circle closest-side, transparent 0 19%, rgba(0,0,0,.16) 21%, #000 100%); mask: radial-gradient(circle closest-side, transparent 0 19%, rgba(0,0,0,.16) 21%, #000 100%); }
.vn-hub { position: absolute; left: 50%; top: 50%; width: 9px; height: 9px; margin: -4.5px; border-radius: 50%; background: var(--vn-ink); box-shadow: 0 0 0 3px rgba(255,255,255,.55); }
.vn-wedge::after { content: ""; position: absolute; left: 50%; top: 1px; width: 0; height: 0; margin-left: -4px; border: 4px solid transparent; border-top: 7px solid var(--vn-ink); border-bottom: 0; }

.vn-field { position: absolute; left: 16px; top: 46px; width: 134px; height: 76px; touch-action: none; cursor: crosshair; display: block; border-radius: 10px; }
.vn-field canvas { width: 134px; height: 76px; display: block; pointer-events: none; }

/* bottom: two round panes of glass and one pill */
.vn-bar { position: absolute; z-index: 5; left: 24px; right: 24px; bottom: 44px; height: 54px; display: flex; align-items: center; justify-content: space-between; }
.vn-glass { background: linear-gradient(180deg, rgba(255,255,255,.86), rgba(255,255,255,.5)); -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 .5px rgba(13,14,18,.08), 0 12px 26px -12px rgba(14,18,40,.34), 0 1px 2px rgba(14,18,40,.05); }
.vn-round { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; font-size: 16px; font-weight: 700; letter-spacing: -.02em; transition: transform .32s var(--vn-spring); }
.vn-round:active { transform: scale(.9); }
.vn-round span { display: block; animation: vn-in .34s var(--vn-spring) both; }
.vn-round svg { width: 22px; height: 22px; fill: none; stroke: var(--vn-ink); stroke-width: 1.7; stroke-linejoin: round; }
.vn-pill { height: 54px; padding: 0 24px 0 20px; border-radius: 27px; background: var(--vn-ink); color: #fff; display: inline-flex; align-items: center; gap: 9px; font-size: 15.5px; font-weight: 600; letter-spacing: -.015em;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.2), 0 14px 26px -12px rgba(13,14,18,.7); transition: transform .32s var(--vn-spring); }
.vn-pill:active { transform: scale(.95); }
.vn-pill svg { width: 18px; height: 18px; fill: currentColor; }
.vn-pill span { display: block; min-width: 96px; text-align: left; animation: vn-in .34s var(--vn-spring) both; }
.vn-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--vn-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .vn-g i::after, .vn-rule i, .vn-bead i, .vn-glow { transition-duration: .01s; transition-delay: 0s; }
  .vn-glow, .vn-sky b, .vn-round span, .vn-pill span { animation: none; }
}
`;
