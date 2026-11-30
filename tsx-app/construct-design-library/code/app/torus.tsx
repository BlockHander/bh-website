"use client";
// Construct Design · torus. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=torus

/**
 * TORUS · iPhone app screen (Health)
 *
 * The morning read of a smart ring. Six readings (recovery, sleep, strain,
 * skin temperature, heart, breath) are six aura cards: each one a soft glow
 * of its own colours seen through frosted glass, with one figure set in
 * round dots, like an LED panel. Near-black everywhere else.
 *
 *   the deck        the cards lie in a loose pile. Drag the top one down and
 *                   let go: it drops away and the next one comes forward, with
 *                   the momentum of your flick. Tap one behind to bring it up.
 *   fan it          the left glass button spreads the pile into a hand of
 *                   cards around a pivot. Flick sideways and the whole fan
 *                   turns like a wheel and settles on a card.
 *   open one        tap the front card: it grows until its aura IS the screen.
 *                   The little tick ring in its corner becomes the instrument:
 *                   one tick per quarter of an hour since midnight. Drag round
 *                   the ring and the dot figure reads the night back to you.
 *   live            the bright pill takes a heart reading now: the deck turns
 *                   to Heart, the dots blank, and the new number lands dot by
 *                   dot.
 *
 * One file, React only; Albert Sans from Google Fonts; no pictures (the glows
 * are blurred shapes with a grain, the digits a 5×7 dot map).
 *
 *   <Torus />
 *   <Torus layout="fan" grain={0.3} />
 *
 * Props
 *   layout   how the cards lie when it opens: "stack" or "fan"        "stack"
 *   grain    how much grain sits on the glows (0 to 1)                0.5
 *   sound    a tick per card, a rise when one opens, ring ticks       true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the deck, arrows turn it, Enter opens the front card,
 * Escape closes it; when it is open the arrows walk the ring. The three
 * buttons at the bottom are real buttons.
 * Reduced motion: the cards change places without the springs and the glows
 * stand still.
 * After you let go of the ring the marker goes back to "now" by itself, and
 * the pill goes back to "Live" after a reading: remove those two timers if
 * your app wants them to stay.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  layout?: "stack" | "fan";
  grain?: number;
  sound?: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ease = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};
const r2 = (v: number) => Math.round(v * 100) / 100;
const pad = (n: number) => String(n).padStart(2, "0");

/* ------------------------------------------------------------- the data */
// The day is 96 quarter-hours. It is 09:41, so slots 0 to 38 have happened.
const SLOTS = 96;
const NOW = 38;
const wob = (s: number, k: number) => Math.sin(s * 0.9 + k) * 0.5 + Math.sin(s * 0.37 + k * 2.1) * 0.5;

type Metric = {
  key: string;
  name: string;
  state: string;
  unit: string;
  /** the line over the figure */
  cap: string;
  /** core, mid, far, edge and a second hue of the aura, and the colour the pill takes */
  glow: [string, string, string, string, string];
  hot: string;
  note: string;
  stats: [string, string][];
  at: (slot: number) => number;
  fmt: (v: number) => string;
  /** how tall the tick of a slot is, 0 to 1 */
  tick: (slot: number) => number;
  arc: { min: number; max: number; lo: number; hi: number; label: string };
};

const one = (v: number) => v.toFixed(1);
const METRICS: Metric[] = [
  {
    key: "sleep", name: "Sleep", state: "Long and deep", unit: "hours", cap: "hours asleep",
    glow: ["#e3ecff", "#2f55ff", "#1e0f80", "#04030f", "#b23cff"], hot: "#b9ccff",
    note: "Asleep at 23:18, up at 07:00. Deep sleep ran 1 h 52, your best this week.",
    stats: [["Deep", "1 h 52"], ["REM", "1 h 38"], ["Awake", "9 min"]],
    at: (s) => Math.min(462, 42 + s * 15),
    fmt: (v) => `${Math.floor(v / 60)}:${pad(Math.round(v % 60))}`,
    tick: (s) => (s < 28 ? 0.3 + 0.7 * Math.abs(Math.sin((s + 2) * 0.52)) : 0.06),
    arc: { min: 240, max: 600, lo: 348, hi: 490, label: "Your last 30 nights: 5:48 to 8:10" },
  },
  {
    key: "recovery", name: "Recovery", state: "Primed", unit: "out of 100", cap: "out of 100",
    glow: ["#e8ff6a", "#24dc7c", "#0a6f62", "#021310", "#18a8ff"], hot: "#8effa6",
    note: "Up 6 on yesterday. HRV 62 ms and a resting 51 say today can take a hard session.",
    stats: [["HRV", "62 ms"], ["Resting", "51 bpm"], ["Sleep debt", "20 min"]],
    at: (s) => (s >= NOW ? 78 : Math.round(s <= 28 ? 41 + 39 * ease(s / 28) + wob(s, 1) * 1.2 : 80 - (s - 28) * 0.2)),
    fmt: (v) => String(Math.round(v)),
    tick: (s) => (s <= 28 ? 0.18 + 0.82 * ease(s / 28) : 1 - (s - 28) * 0.012),
    arc: { min: 0, max: 100, lo: 52, hi: 88, label: "Your last 30 days: 52 to 88" },
  },
  {
    key: "strain", name: "Strain", state: "Light so far", unit: "out of 21", cap: "out of 21",
    glow: ["#ffd23a", "#ff3b1f", "#8a0c44", "#0d0206", "#ff2e93"], hot: "#ffb43c",
    note: "A 22-minute walk is all so far. Aim for 12 to 14 to match your recovery.",
    stats: [["Active", "22 min"], ["Burned", "412 kcal"], ["Peak", "118 bpm"]],
    at: (s) => (s >= NOW ? 4.6 : s < 28 ? 0.1 + s * 0.007 : 0.3 + (s - 28) * 0.43),
    fmt: one,
    tick: (s) => (s < 28 ? 0.05 + 0.04 * Math.abs(wob(s, 3)) : 0.3 + 0.7 * Math.abs(Math.sin((s - 27) * 0.7))),
    arc: { min: 0, max: 21, lo: 12, hi: 14, label: "Today's target: 12 to 14" },
  },
  {
    key: "temp", name: "Skin temp", state: "A touch warm", unit: "degrees off your baseline", cap: "°C off your baseline",
    glow: ["#ffe1f3", "#ff3d9a", "#5c14ad", "#090312", "#ff9a3c"], hot: "#ff9bd6",
    note: "0.3° over your baseline all night. Normal after a late dinner; one to watch.",
    stats: [["Baseline", "34.6°"], ["Night peak", "+0.4°"], ["Above", "2 nights"]],
    at: (s) => (s >= NOW ? 0.3 : Math.round((0.1 + 0.3 * ease(s / 16) - 0.1 * ease((s - 22) / 12) + wob(s, 5) * 0.03) * 10) / 10),
    fmt: (v) => `${v < -0.04 ? "-" : "+"}${Math.abs(v).toFixed(1)}`,
    tick: (s) => 0.25 + 0.75 * ease(s / 16) - 0.3 * ease((s - 22) / 12),
    arc: { min: -1, max: 1, lo: -0.3, hi: 0.3, label: "Your normal band: -0.3 to +0.3" },
  },
  {
    key: "heart", name: "Heart", state: "Calm", unit: "beats a minute", cap: "beats a minute",
    glow: ["#e2fff9", "#00cbc4", "#0a3f86", "#01080f", "#5a6bff"], hot: "#84f5e8",
    note: "Lowest at 04:30 with 47 bpm. At 58 now, four under your morning average.",
    stats: [["Lowest", "47 bpm"], ["Average", "54 bpm"], ["Peak", "118 bpm"]],
    at: (s) => (s >= NOW ? 58 : Math.round(61 - 14 * ease(s / 18) + 19 * ease((s - 24) / 6) - 8 * ease((s - 30) / 8) + wob(s, 2) * 1.4)),
    fmt: (v) => String(Math.round(v)),
    tick: (s) => 0.55 - 0.45 * ease(s / 18) + 0.75 * ease((s - 24) / 6) - 0.3 * ease((s - 30) / 8) + 0.06 * wob(s, 2),
    arc: { min: 40, max: 130, lo: 47, hi: 118, label: "Today's span: 47 to 118" },
  },
  {
    key: "breath", name: "Breath", state: "Steady", unit: "breaths a minute", cap: "breaths a minute",
    glow: ["#ffffff", "#b3bdd0", "#454c66", "#07080b", "#8fa3ff"], hot: "#ffffff",
    note: "14.2 breaths a minute overnight, right on your average. Oxygen held at 97%.",
    stats: [["Oxygen", "97%"], ["Lowest", "95%"], ["Pauses", "0"]],
    at: (s) => (s >= NOW ? 14.2 : Math.round((14.2 + wob(s, 4) * 0.4 - 0.5 * ease(s / 14) + 0.5 * ease((s - 22) / 8)) * 10) / 10),
    fmt: one,
    tick: (s) => 0.5 + 0.3 * wob(s, 4) - 0.2 * ease(s / 14) + 0.2 * ease((s - 22) / 8),
    arc: { min: 10, max: 20, lo: 13.4, hi: 15.1, label: "Your last 30 nights: 13.4 to 15.1" },
  },
];
const N = METRICS.length;
const HEART = 4;
const TICKS = METRICS.map((m) => Array.from({ length: SLOTS }, (_, s) => (s <= NOW ? r2(5 + 19 * clamp(m.tick(s), 0, 1)) : 4)));
// What the ring finds when you ask for a live reading, one after the other.
const LIVE = [57, 59, 56, 58, 60, 57];

/* --------------------------------------------------------- the dot figures */
// 5×7, the classic LED map. ":" "." are one column wide, "+" and "-" three.
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
  ".": ["0", "0", "0", "0", "0", "0", "1"],
  "+": ["000", "000", "010", "111", "010", "000", "000"],
  "-": ["000", "000", "000", "111", "000", "000", "000"],
  "~": ["00000", "00000", "00000", "10101", "00000", "00000", "00000"],
};

// A value in dots. Change the text and every dot that has to switch does so a moment after its neighbour.
function Dots({ text }: { text: string }) {
  const chars = text.split("");
  return (
    <span className="to-dots" role="img" aria-label={text.replace(/~/g, "")}>
      {chars.map((ch, i) => {
        const g = FONT[ch] ?? FONT["-"];
        const w = g[0].length;
        return (
          <span key={`${chars.length - i}-${w}`} className="to-g" style={{ gridTemplateColumns: `repeat(${w}, var(--p))` }} aria-hidden>
            {g.flatMap((row, r) => row.split("").map((b, c) => <i key={r * w + c} data-on={b === "1" ? "" : undefined} style={{ "--k": r + c } as CSSProperties} />))}
          </span>
        );
      })}
    </span>
  );
}

/* ------------------------------------------------------- where a card lies */
const CW = 329, CH = 396, CX = 196.5, CY = 438, SW = 393, SH = 852;
const TILT = [-3.2, 2.6, -2.2, 3.4, -2.8, 2.1];
const SHIFT = [-9, 8, -6, 10, -8, 6];
type Pose = { w: number; h: number; x: number; y: number; r: number; s: number; a: number; z: number; dim: number; lab: number; f: number; rad: number };

// One function for every card in every state: `pos` is which card is in front (a float while
// it moves), `o` is 0 for the pile and 1 for the fan, `f` is how far the open card has grown.
function pose(i: number, pos: number, o: number, f: number, open: number, t: number): Pose {
  let d = i - pos;
  d -= N * Math.round(d / N);
  const ad = Math.abs(d), back = Math.max(0, d), gone = Math.max(0, -d), near = Math.min(1, back);
  // the pile: the ones behind sit higher, smaller and a little askew; the one you flick drops away
  const sx = CX + SHIFT[i] * near + gone * 30;
  const sy = CY - 66 * back + 5 * back * back + gone * 620 + Math.sin(t * 0.8 + i * 1.9) * 1.6 * (1 - near);
  const ss = 1 - 0.075 * back + 0.03 * gone;
  const sr = TILT[i] * near + gone * 9;
  const sa = d >= 0 ? clamp((2.85 - d) / 0.5, 0, 1) : clamp(1 - (gone - 0.5) / 0.4, 0, 1);
  // the fan: a hand of cards round a pivot under the screen, the middle one lifted
  const lift = Math.max(0, 1 - ad), ang = (d * 14 * Math.PI) / 180, rc = 330 + 34 * lift;
  const fx = CX + rc * Math.sin(ang), fy = 748 - rc * Math.cos(ang), fs = 0.68 + 0.12 * lift, fr = d * 14;
  const fa = clamp((2.8 - ad) / 0.5, 0, 1);
  let p: Pose = {
    w: CW, h: CH,
    x: lerp(sx, fx, o), y: lerp(sy, fy, o), r: lerp(sr, fr, o), s: lerp(ss, fs, o), a: lerp(sa, fa, o),
    z: o > 0.5 ? 50 - Math.round(ad * 10) : d >= -0.001 ? 50 - Math.round(d * 10) : 80,
    dim: lerp(Math.min(0.5, 0.17 * back), Math.min(0.5, 0.14 * ad), o), lab: lerp(1 - near, 1 - Math.min(1, ad * 0.3), o), f: 0, rad: 46,
  };
  if (i === open && f > 0.0005) {
    const k = clamp(f, 0, 1.06);
    p = { w: lerp(CW, SW, k), h: lerp(CH, SH, k), x: lerp(p.x, SW / 2, k), y: lerp(p.y, SH / 2, k), r: p.r * (1 - k), s: lerp(p.s, 1, k), a: 1, z: 200, dim: p.dim * (1 - k), lab: 1, f: clamp(f, 0, 1), rad: 46 * (1 - clamp(f, 0, 1)) };
  } else if (f > 0.0005) {
    p.a *= clamp(1 - f * 1.6, 0, 1);
    p.s *= 1 - 0.06 * clamp(f, 0, 1);
  }
  return p;
}
const poseStyle = (p: Pose): CSSProperties =>
  ({
    width: r2(p.w), height: r2(p.h), opacity: r2(p.a), zIndex: p.z, borderRadius: r2(p.rad), visibility: p.a < 0.01 ? "hidden" : "visible",
    transform: `translate3d(${r2(p.x - p.w / 2)}px,${r2(p.y - p.h / 2)}px,0) rotate(${r2(p.r)}deg) scale(${r2(p.s * 100) / 100})`,
    "--f": r2(p.f), "--dim": r2(p.dim), "--lab": r2(p.lab),
  }) as CSSProperties;

// The grain: one small tile of turbulence, laid over every glow.
const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='1.7 0 0 0 -.35 1.7 0 0 0 -.35 1.7 0 0 0 -.35 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
)}")`;

export default function Torus({ layout = "stack", grain = 0.5, sound = true }: Props) {
  const [focus, setFocus] = useState(0);
  const [mode, setMode] = useState<"stack" | "fan">(layout);
  const [open, setOpen] = useState<number | null>(null);
  const [scrub, setScrub] = useState<number | null>(null);
  const [scrubbing, setScrubbing] = useState(false);
  const [heart, setHeart] = useState(58);
  const [reading, setReading] = useState<"idle" | "reading" | "done">("idle");
  const [flash, setFlash] = useState<{ id: number; text: string } | null>(null);
  const play = useSound(sound);

  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const wave = useRef<HTMLCanvasElement>(null);
  const S = useRef({ pos: 0, v: 0, target: 0 as number | null, drag: false, o: layout === "fan" ? 1 : 0, vo: 0, oT: layout === "fan" ? 1 : 0, f: 0, vf: 0, fT: 0, open: -1, idx: 0, reading: false, hold: false });
  const G = useRef({ x0: 0, y0: 0, p0: 0, k: 1, t: 0, lp: 0, v: 0, moved: false, card: -1 });
  const live = useRef({ onIndex: (_i: number) => {} });
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  };
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  live.current.onIndex = (i) => {
    setFocus(i);
    play([{ f: 2600, d: 0.014, g: 0.03, noise: true }, { f: 660 + i * 70, d: 0.03, g: 0.018 }], false);
  };

  useEffect(() => {
    setMode(layout);
    S.current.oT = layout === "fan" ? 1 : 0;
  }, [layout]);

  /* ------------------------------------------- the springs that move the deck */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, prev = 0, visible = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        prev = 0;
        return;
      }
      const dt = Math.min(0.034, (now - (prev || now)) / 1000);
      prev = now;
      const s = S.current;
      if (!s.drag && s.target !== null) {
        if (reduced) {
          s.pos = s.target;
          s.v = 0;
        } else {
          for (let n = 0; n < 2; n++) {
            s.v += (-150 * (s.pos - s.target) - 19 * s.v) * (dt / 2);
            s.pos += s.v * (dt / 2);
          }
          if (Math.abs(s.pos - s.target) < 0.001 && Math.abs(s.v) < 0.01) s.pos = s.target;
        }
      }
      if (reduced) {
        s.o = s.oT;
        s.f = s.fT;
      } else {
        for (let n = 0; n < 2; n++) {
          s.vo += (-170 * (s.o - s.oT) - 19 * s.vo) * (dt / 2);
          s.o += s.vo * (dt / 2);
          s.vf += (-190 * (s.f - s.fT) - 22 * s.vf) * (dt / 2);
          s.f += s.vf * (dt / 2);
        }
      }
      if (s.fT === 0 && Math.abs(s.f) < 0.0005 && Math.abs(s.vf) < 0.01) s.open = -1;
      const t = reduced ? 0 : now / 1000;
      for (let i = 0; i < N; i++) {
        const c = cards.current[i];
        if (!c) continue;
        const st = poseStyle(pose(i, s.pos, s.o, s.f, s.open, t)) as Record<string, string | number>;
        c.style.width = `${st.width}px`;
        c.style.height = `${st.height}px`;
        c.style.transform = String(st.transform);
        c.style.opacity = String(st.opacity);
        c.style.zIndex = String(st.zIndex);
        c.style.borderRadius = `${st.borderRadius}px`;
        c.style.visibility = String(st.visibility);
        c.style.setProperty("--f", String(st["--f"]));
        c.style.setProperty("--dim", String(st["--dim"]));
        c.style.setProperty("--lab", String(st["--lab"]));
      }
      el.style.setProperty("--F", String(r2(clamp(s.f, 0, 1))));
      const idx = (((Math.round(s.pos) % N) + N) % N);
      if (idx !== s.idx) {
        s.idx = idx;
        live.current.onIndex(idx);
      }
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  /* ------------------------------------------ the pulse that runs in the pill */
  useEffect(() => {
    const cv = wave.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const COLS = 12, ROWS = 5, P = 5, D = 3.3;
    const dpr = Math.min(3, window.devicePixelRatio || 2);
    cv.width = COLS * P * dpr;
    cv.height = ROWS * P * dpr;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const BEAT = [2, 2, 2, 1, 2, 3, 0, 4, 2, 1, 2, 2, 2, 2];
    let raf = 0, prev = 0, off = 0, drawn = -1, was = false;
    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      const busy = S.current.reading;
      off += dt * (busy ? 17 : 7);
      const step = reduced ? 0 : Math.floor(off);
      if (step === drawn && busy === was) return;
      drawn = step;
      was = busy;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, COLS * P, ROWS * P);
      for (let c = 0; c < COLS; c++) {
        const row = BEAT[(step + c) % BEAT.length];
        for (let r = 0; r < ROWS; r++) {
          const lit = r === row || (busy && (r - 2) * (r - row) <= 0);
          g.fillStyle = `rgba(6,8,10,${lit ? 0.92 : 0.16})`;
          g.beginPath();
          g.arc(c * P + P / 2, r * P + P / 2, D / 2, 0, Math.PI * 2);
          g.fill();
        }
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  // the heart is never quite still
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    const id = window.setInterval(() => {
      if (S.current.reading || S.current.hold) return;
      i++;
      setHeart(57 + [1, 0, 2, 1, 3, 1, 0, 2][i % 8]);
    }, 3800);
    return () => window.clearInterval(id);
  }, []);

  /* ----------------------------------------------------------- what you do */
  const go = useCallback((to: number) => {
    const s = S.current, base = s.target ?? Math.round(s.pos);
    let d = to - base;
    d -= N * Math.round(d / N);
    s.target = base + d;
  }, []);
  const step = (n: number) => {
    const s = S.current;
    s.target = (s.target ?? Math.round(s.pos)) + n;
  };
  const openCard = (i: number) => {
    const s = S.current;
    s.open = i;
    s.fT = 1;
    setOpen(i);
    setScrub(null);
    play([{ f: 220, to: 470, d: 0.06, g: 0.045 }, { f: 1900, d: 0.02, g: 0.025, noise: true }]);
  };
  const closeCard = () => {
    S.current.fT = 0;
    setOpen(null);
    setScrub(null);
    setScrubbing(false);
    play({ f: 470, to: 230, d: 0.055, g: 0.04 });
  };
  const toggleFan = () => {
    if (open !== null) return closeCard();
    const next = mode === "fan" ? "stack" : "fan";
    setMode(next);
    S.current.oT = next === "fan" ? 1 : 0;
    play(next === "fan" ? [{ f: 420, to: 780, d: 0.05, g: 0.035 }, { f: 2400, d: 0.03, g: 0.02, noise: true }] : { f: 780, to: 400, d: 0.05, g: 0.035 });
  };

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if (open !== null) return;
    const el = e.currentTarget, s = S.current;
    el.setPointerCapture?.(e.pointerId);
    const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
    G.current = { x0: e.clientX, y0: e.clientY, p0: s.pos, k: el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1, t: e.timeStamp, lp: s.pos, v: 0, moved: false, card: hit ? Number(hit.dataset.i) : -1 };
    s.drag = true;
    s.v = 0;
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = S.current, g = G.current;
    if (!s.drag) return;
    const dx = (e.clientX - g.x0) / g.k, dy = (e.clientY - g.y0) / g.k;
    if (!g.moved && Math.hypot(dx, dy) < 6) return;
    g.moved = true;
    s.pos = g.p0 + (s.oT === 1 ? -dx / 104 : dy / 250);
    const dt = Math.max(1, e.timeStamp - g.t) / 1000;
    g.v = lerp(g.v, (s.pos - g.lp) / dt, 0.5);
    g.lp = s.pos;
    g.t = e.timeStamp;
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const s = S.current, g = G.current;
    if (!s.drag) return;
    s.drag = false;
    if (!g.moved) {
      s.target = Math.round(s.pos);
      if (g.card < 0) return;
      if (g.card === s.idx) openCard(g.card);
      else go(g.card);
      return;
    }
    const v = e.timeStamp - g.t > 90 ? 0 : clamp(g.v, -14, 14);
    s.v = v;
    s.target = Math.round(s.pos + clamp(v * 0.2, -2.6, 2.6));
  };
  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (open !== null) {
      if (e.key === "Escape") closeCard();
      else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        nudge(e.key === "ArrowRight" ? 1 : -1);
      }
      return;
    }
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openCard(S.current.idx);
    }
  };

  /* ------------------------------------------------ the ring of the open card */
  const back = useRef(0);
  const settle = () => {
    window.clearTimeout(back.current);
    // Demo: the marker returns to "now" so the next person finds today's number.
    back.current = later(() => setScrub(null), 1700);
  };
  const setSlot = (slot: number) => {
    setScrub((cur) => {
      if (cur !== slot) play({ f: 2900 + slot * 14, d: 0.012, g: 0.022, noise: true }, false);
      return slot;
    });
  };
  const ringAt = (e: RPointerEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    let a = Math.atan2(e.clientX - (b.left + b.width / 2), -(e.clientY - (b.top + b.height / 2)));
    if (a < 0) a += Math.PI * 2;
    let slot = Math.round((a / (Math.PI * 2)) * SLOTS);
    if (slot > NOW) slot = slot > (NOW + SLOTS) / 2 ? 0 : NOW;
    setSlot(slot);
  };
  const ringDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    window.clearTimeout(back.current);
    setScrubbing(true);
    play([]);
    ringAt(e);
  };
  const ringUp = () => {
    if (!scrubbing) return;
    setScrubbing(false);
    settle();
  };
  const nudge = (n: number) => {
    setSlot(clamp((scrub ?? NOW) + n, 0, NOW));
    settle();
  };

  /* -------------------------------------------------------- the two buttons */
  const reads = useRef(0);
  const takeReading = () => {
    if (reading !== "idle") return;
    setReading("reading");
    S.current.reading = true;
    if (open === null) go(HEART);
    play({ f: 660, d: 0.03, g: 0.035 });
    [520, 1380].forEach((ms) => later(() => play({ f: 170, to: 110, d: 0.05, g: 0.045 }, false), ms));
    later(() => {
      const v = LIVE[reads.current++ % LIVE.length];
      S.current.reading = false;
      S.current.hold = true;
      setHeart(v);
      setReading("done");
      play([{ f: 880, d: 0.05, g: 0.04 }, { f: 1320, d: 0.06, g: 0.04, at: 0.07 }], false);
      // Demo: the pill says "Live" again after a moment.
      later(() => {
        setReading("idle");
        S.current.hold = false;
      }, 2600);
    }, 2300);
  };
  const sync = () => {
    const id = Date.now();
    setFlash({ id, text: "Synced at 09:41. The ring has 82% left, about five days." });
    play([{ f: 1200, d: 0.03, g: 0.03 }, { f: 1500, d: 0.04, g: 0.03, at: 0.05 }]);
    later(() => setFlash((f) => (f && f.id === id ? null : f)), 2800);
  };

  const first = useMemo(() => METRICS.map((_, i) => poseStyle(pose(i, 0, layout === "fan" ? 1 : 0, 0, -1, 0))), [layout]);
  const M = METRICS[open ?? focus];
  const figure = (i: number) => {
    const m = METRICS[i];
    if (i === HEART && reading === "reading") return "~~";
    if (open === i && scrub !== null) return m.fmt(m.at(scrub));
    if (i === HEART) return String(heart);
    return m.fmt(m.at(NOW));
  };
  const when = scrub === null ? "Now, 09:41" : `At ${pad(Math.floor(scrub / 4))}:${pad((scrub % 4) * 15)}`;
  const left = open !== null ? "close" : mode === "fan" ? "stack" : "fan";

  return (
    <div ref={root} className="to-root" data-open={open !== null} style={{ "--hot": M.hot, "--to-noise": NOISE, "--to-grain": clamp(grain, 0, 1) } as CSSProperties} onPointerDownCapture={() => play([])} onKeyDownCapture={() => play([])}>
      <style>{css}</style>
      <StatusBar />
      <i className="to-amb" aria-hidden />

      <header className="to-head">
        <p className="to-date">Wed 18 Nov</p>
        <p className="to-title">Today</p>
        <p className="to-band">
          <svg viewBox="0 0 20 20" aria-hidden>
            <circle cx="10" cy="10" r="7" />
            <circle cx="10" cy="10" r="7" pathLength="100" strokeDasharray="82 100" />
          </svg>
          Ring 82%
        </p>
      </header>

      <div
        className="to-stage"
        role="group"
        aria-roledescription="deck of readings"
        aria-label={`Today's readings. In front: ${M.name}, ${figure(open ?? focus).replace(/~/g, "")} ${M.unit}, ${M.state}.`}
        tabIndex={0}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={keys}
      >
        {METRICS.map((m, i) => (
          <article
            key={m.key}
            ref={(el) => {
              cards.current[i] = el;
            }}
            data-i={i}
            className="to-card"
            data-front={focus === i}
            data-fast={open === i && scrubbing}
            aria-hidden={open !== null && open !== i}
            style={{ ...first[i], "--c0": m.glow[0], "--c1": m.glow[1], "--c2": m.glow[2], "--e": m.glow[3], "--c3": m.glow[4] } as CSSProperties}
          >
            <span className="to-aura" aria-hidden>
              <i className="to-a1" />
              <i className="to-a4" />
              <i className="to-a2" />
              <i className="to-a3" />
              <i className="to-a5" />
            </span>
            <i className="to-grain" aria-hidden />
            <i className="to-rim" aria-hidden />

            <span className="to-ring" aria-hidden>
              <svg viewBox="-200 -200 400 400">
                {TICKS[i].map((len, s) => (
                  <line key={s} x1="0" x2="0" y1={-150} y2={-150 - len} transform={`rotate(${s * 3.75})`} className={s <= NOW ? "to-tk to-tk-on" : "to-tk"} />
                ))}
                <text x="0" y="-128" className="to-hr">
                  00
                </text>
                <text x="0" y="128" className="to-hr">
                  12
                </text>
                <g className="to-mark" style={{ transform: `rotate(${(open === i && scrub !== null ? scrub : NOW) * 3.75}deg)` }}>
                  <line x1="0" x2="0" y1={-146} y2={-183} />
                  <circle cx="0" cy={-190} r="5.5" />
                </g>
              </svg>
            </span>

            <p className="to-lab">
              <b>{m.name}</b>
              <span>{m.state}</span>
            </p>
            <p className="to-fig">
              <span className="to-cap">{m.cap}</span>
              <Dots text={figure(i)} />
            </p>
            <p className="to-when">{open === i ? when : "Now, 09:41"}</p>

            <div className="to-panel">
              <Arc m={m} />
              <ul className="to-stats">
                {m.stats.map(([k, v]) => (
                  <li key={k}>
                    <span>{k}</span>
                    <b>{v}</b>
                  </li>
                ))}
              </ul>
            </div>

            {open === i ? (
              <div
                className="to-scrub"
                role="slider"
                tabIndex={0}
                aria-label={`${m.name} through the day`}
                aria-valuemin={0}
                aria-valuemax={NOW}
                aria-valuenow={scrub ?? NOW}
                aria-valuetext={`${when}: ${figure(i)} ${m.unit}`}
                onPointerDown={ringDown}
                onPointerMove={(e) => scrubbing && ringAt(e)}
                onPointerUp={ringUp}
                onPointerCancel={ringUp}
              />
            ) : null}
            <i className="to-dim" aria-hidden />
          </article>
        ))}
      </div>

      <div className="to-read">
        <p className="to-pager" aria-hidden>
          {METRICS.map((m, i) => (
            <i key={m.key} data-on={focus === i} />
          ))}
          <span>
            {pad(focus + 1)} / {pad(N)}
          </span>
        </p>
        <p key={flash ? flash.id : M.key} className="to-note" role="status">
          {flash ? flash.text : M.note}
        </p>
      </div>

      <nav className="to-bar" aria-label="Deck">
        <button type="button" className="to-gl" data-icon={left} onClick={toggleFan} aria-label={left === "close" ? `Close ${M.name}` : left === "fan" ? "Fan the cards out" : "Gather the cards"}>
          <svg viewBox="0 0 24 24" data-k="fan" aria-hidden>
            <rect x="8.4" y="4.6" width="7.2" height="11.4" rx="2.1" transform="rotate(-27 12 21)" className="to-soft" />
            <rect x="8.4" y="4.6" width="7.2" height="11.4" rx="2.1" transform="rotate(27 12 21)" className="to-soft" />
            <rect x="8.4" y="4" width="7.2" height="11.4" rx="2.1" className="to-cut" />
          </svg>
          <svg viewBox="0 0 24 24" data-k="stack" aria-hidden>
            <path d="M8.5 5.2h7M7.3 7.8h9.4" />
            <rect x="6" y="10.4" width="12" height="9" rx="2.4" className="to-solid" />
          </svg>
          <svg viewBox="0 0 24 24" data-k="close" aria-hidden>
            <path d="m7 7 10 10M17 7 7 17" />
          </svg>
        </button>
        <button type="button" className="to-pill" data-state={reading} onClick={takeReading} aria-label={reading === "done" ? `${heart} beats a minute` : reading === "reading" ? "Reading your heart" : "Take a live heart reading"}>
          <span key={reading} className="to-pill-t">
            {reading === "done" ? `${heart} bpm` : reading === "reading" ? "Reading" : "Live"}
          </span>
          <canvas ref={wave} className="to-wave" aria-hidden />
        </button>
        <button type="button" className="to-gl" onClick={sync} aria-label="Sync the ring">
          <svg key={flash ? flash.id : 0} viewBox="0 0 24 24" className={flash ? "to-spin" : undefined} aria-hidden>
            <circle cx="12" cy="12" r="6.6" />
            <circle cx="12" cy="5.4" r="1.7" className="to-solid" />
          </svg>
        </button>
      </nav>

      <div className="to-home" aria-hidden />
    </div>
  );
}

// Where today sits in the range that is normal for you: a shallow arc with a band and a marker.
function Arc({ m }: { m: Metric }) {
  const R = 456.5, cy = 484.5, th = (17.86 * Math.PI) / 180;
  const pt = (t: number, off = 0): [number, number] => {
    const a = (t * 2 - 1) * th;
    return [r2(150 + (R + off) * Math.sin(a)), r2(cy - (R + off) * Math.cos(a))];
  };
  const k = (v: number) => clamp((v - m.arc.min) / (m.arc.max - m.arc.min), 0, 1);
  const seg = (a: number, b: number) => `M${pt(a).join(" ")}A${R} ${R} 0 0 1 ${pt(b).join(" ")}`;
  const now = pt(k(m.at(NOW)));
  return (
    <div className="to-arc" aria-hidden>
      <svg viewBox="0 0 300 58">
        {Array.from({ length: 29 }, (_, i) => {
          const a = pt(i / 28, -4), b = pt(i / 28, i % 7 === 0 ? -12 : -8);
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="to-arc-t" />;
        })}
        <path d={seg(0, 1)} className="to-arc-l" />
        <path d={seg(k(m.arc.lo), k(m.arc.hi))} className="to-arc-b" />
        <circle cx={now[0]} cy={now[1]} r="6" className="to-arc-m" />
      </svg>
      <p>{m.arc.label}</p>
    </div>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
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
          o.type = s.type ?? "sine";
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
    <div className="to-status" aria-hidden>
      <span className="to-clock">9:41</span>
      <span className="to-sys">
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
          <rect x="2" y="2" width="16" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Albert+Sans:wght@300..600&display=swap');

.to-root {
  --to-spring: cubic-bezier(.3,1.45,.5,1); --F: 0;
  position: relative; overflow: hidden; width: 393px; height: 852px; background: #050506; color: #fff;
  font-family: "Albert Sans", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 400;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.to-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.to-root button:focus-visible, .to-stage:focus-visible, .to-scrub:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.to-stage:focus-visible { outline-offset: -6px; border-radius: 50px; }
.to-root p, .to-root ul { margin: 0; padding: 0; list-style: none; }

.to-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 30; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.to-clock { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.to-sys { display: flex; gap: 6px; align-items: center; }
.to-sys svg { fill: currentColor; display: block; }

/* the light the front card throws on the dark behind it */
.to-amb { position: absolute; left: -20px; top: 170px; width: 433px; height: 560px; border-radius: 50%; background-color: var(--hot); opacity: calc(.15 * (1 - var(--F))); filter: blur(80px); transition: background-color .8s ease; animation: to-amb 7s ease-in-out infinite alternate; pointer-events: none; }
@keyframes to-amb { from { transform: scale(.92); } to { transform: scale(1.06) translateY(-14px); } }

.to-head { position: absolute; left: 32px; right: 22px; top: 66px; z-index: 6; pointer-events: none; opacity: calc(1 - var(--F) * 2.5); transform: translateY(calc(var(--F) * -14px)); }
.to-date { font-size: 14px; color: rgba(255,255,255,.5); letter-spacing: .01em; }
.to-title { font-size: 38px; line-height: 1.08; font-weight: 300; letter-spacing: -.035em; margin-top: 1px !important; }
.to-band { position: absolute; right: 0; top: 4px; height: 36px; padding: 0 13px 0 9px; border-radius: 18px; display: inline-flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.82); font-variant-numeric: tabular-nums;
  background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.12); }
.to-band svg { width: 20px; height: 20px; fill: none; stroke: rgba(255,255,255,.22); stroke-width: 2.2; transform: rotate(-90deg); }
.to-band svg circle + circle { stroke: var(--hot); stroke-linecap: round; transition: stroke .8s; }

.to-stage { position: absolute; inset: 0; z-index: 5; touch-action: none; cursor: grab; outline: none; }
.to-stage:active { cursor: grabbing; }
.to-root[data-open="true"] .to-stage { cursor: default; }

/* ------------------------------------------------------------ an aura card */
.to-card { position: absolute; left: 0; top: 0; margin: 0; overflow: hidden; background: var(--e); transform-origin: 50% 50%; will-change: transform; --f: 0; --dim: 0;
  box-shadow: 0 30px 50px -24px rgba(0,0,0,.9); }
.to-aura { position: absolute; inset: -12%; filter: blur(calc(24px + var(--f) * 26px)) saturate(1.12); }
.to-aura i { position: absolute; animation-play-state: paused; }
.to-card[data-front="true"] .to-aura i { animation-play-state: running; }
.to-a1 { inset: 12%; border-radius: 26%; background: var(--c2); animation: to-a1 11s ease-in-out infinite alternate; }
.to-a2 { left: 30%; top: 19%; width: 58%; height: 54%; border-radius: 44%; background: var(--c1); animation: to-a2 9s ease-in-out infinite alternate; }
.to-a3 { left: calc(52% - var(--f) * 22%); top: calc(33% + var(--f) * 38%); width: calc(33% + var(--f) * 8%); height: calc(24% - var(--f) * 4%); opacity: calc(1 - var(--f) * .25); border-radius: 50%; background: var(--c0); animation: to-a3 6s ease-in-out infinite alternate; }
.to-a4 { left: 10%; top: 10%; width: 44%; height: 30%; border-radius: 50%; background: var(--c3); opacity: .62; animation: to-a4 14s ease-in-out infinite alternate; }
.to-a5 { left: 22%; top: 28%; width: 56%; height: 30%; border-radius: 50%; background: var(--c2); opacity: calc(var(--f) * .9); }
@keyframes to-a1 { from { transform: scale(1); } to { transform: scale(1.05) rotate(3deg); } }
@keyframes to-a2 { from { transform: translate(-3%, 2%) scale(.96); } to { transform: translate(5%, -4%) scale(1.07); } }
@keyframes to-a3 { from { transform: translate(-6%, 4%) scale(.9); } to { transform: translate(10%, -8%) scale(1.14); } }
@keyframes to-a4 { from { transform: translate(-4%, -4%) scale(.9); } to { transform: translate(22%, 16%) scale(1.2); } }
.to-grain { position: absolute; inset: 0; background-image: var(--to-noise); background-size: 200px 200px; mix-blend-mode: overlay; opacity: var(--to-grain); pointer-events: none; }
.to-rim { position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(140deg, rgba(255,255,255,.13), rgba(255,255,255,0) 26%);
  box-shadow: inset 0 0 34px 2px var(--e), inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1.5px 0 rgba(255,255,255,.26); }
.to-dim { position: absolute; inset: 0; background: #000; opacity: var(--dim); pointer-events: none; }

.to-lab { position: absolute; left: calc(26px + var(--f) * 4px); top: calc(24px + var(--f) * 46px); transform-origin: 0 0; transform: scale(calc(1 + var(--f) * .4)); opacity: var(--lab, 1); pointer-events: none; }
.to-lab b { display: block; font-weight: 500; font-size: 21px; letter-spacing: -.02em; line-height: 1.15; }
.to-lab span { display: block; margin-top: 2px; font-size: 15px; color: rgba(255,255,255,.66); letter-spacing: -.005em; }

.to-fig { position: absolute; left: calc(24px + var(--f) * (50% - 24px)); top: calc((100% - 153px) * (1 - var(--f)) + 302px * var(--f)); padding-top: 26px !important; transform: translateX(calc(var(--f) * -50%)); white-space: nowrap; pointer-events: none; }
.to-cap { position: absolute; top: 0; left: calc(2px + var(--f) * 50%); transform: translateX(calc(var(--f) * -50%)); font-size: 14px; letter-spacing: .005em; color: rgba(255,255,255,.74); }
.to-dots { display: flex; gap: var(--p); --p: 15px; --d: 11px; color: #fff; filter: drop-shadow(0 1px 9px rgba(0,0,0,.28)) drop-shadow(0 0 6px rgba(255,255,255,.3)); }
.to-g { display: grid; grid-auto-rows: var(--p); height: calc(var(--p) * 6 + var(--d)); }
.to-g i { width: var(--d); height: var(--d); border-radius: 50%; background: currentColor; opacity: 0; transform: scale(.2);
  transition: transform .4s var(--to-spring), opacity .16s; transition-delay: calc(var(--k) * var(--stg, 17ms)); }
.to-g i[data-on] { opacity: 1; transform: none; }
.to-card[data-fast="true"] { --stg: 3ms; }
.to-when { position: absolute; left: 0; right: 0; top: 446px; text-align: center; font-size: 13.5px; letter-spacing: .01em; color: rgba(255,255,255,.7); font-variant-numeric: tabular-nums; opacity: calc(var(--f) * 2 - 1); pointer-events: none; }

/* the instrument: small in the corner of the card, the whole day when the card is open */
.to-ring { position: absolute; width: calc(88px + var(--f) * 312px); height: calc(88px + var(--f) * 312px); left: calc((100% - 62px) * (1 - var(--f)) + 50% * var(--f)); top: calc(62px + var(--f) * 316px); transform: translate(-50%, -50%); pointer-events: none; }
.to-ring svg { display: block; width: 100%; height: 100%; overflow: visible; }
.to-tk { stroke: rgba(255,255,255,.3); stroke-width: calc(.9px + var(--f) * .5px); vector-effect: non-scaling-stroke; stroke-linecap: round; }
.to-tk-on { stroke: rgba(255,255,255,.95); }
.to-hr { fill: rgba(255,255,255,.6); font-size: 11.5px; letter-spacing: .08em; text-anchor: middle; dominant-baseline: central; opacity: calc(var(--f) * 2 - 1); }
.to-mark { transition: transform .55s var(--to-spring); opacity: calc(var(--f) * 2 - 1); }
.to-card[data-fast="true"] .to-mark { transition: none; }
.to-mark line { stroke: #fff; stroke-width: 2px; vector-effect: non-scaling-stroke; stroke-linecap: round; }
.to-mark circle { fill: #fff; filter: drop-shadow(0 0 6px rgba(255,255,255,.8)); }
.to-scrub { position: absolute; left: 50%; top: 378px; width: 392px; height: 392px; margin: -196px 0 0 -196px; border-radius: 50%; touch-action: none; cursor: grab; outline: none; z-index: 2; }
.to-scrub:active { cursor: grabbing; }
.to-scrub:focus-visible { outline-offset: -14px; }

.to-panel { position: absolute; left: 16px; top: 582px; width: 361px; height: 158px; border-radius: 34px; opacity: calc(var(--f) * 2.5 - 1.5); pointer-events: none;
  background: rgba(6,6,8,.3); -webkit-backdrop-filter: blur(26px) saturate(1.5); backdrop-filter: blur(26px) saturate(1.5); box-shadow: inset 0 1px 0 rgba(255,255,255,.24), inset 0 0 0 .5px rgba(255,255,255,.16); }
.to-arc { position: absolute; left: 50%; top: 12px; width: 300px; margin-left: -150px; text-align: center; }
.to-arc svg { display: block; width: 300px; height: 58px; overflow: visible; fill: none; }
.to-arc-l { stroke: rgba(255,255,255,.34); stroke-width: 1; }
.to-arc-t { stroke: rgba(255,255,255,.4); stroke-width: 1; }
.to-arc-b { stroke: #fff; stroke-width: 3; stroke-linecap: round; }
.to-arc-m { fill: #fff; stroke: rgba(0,0,0,.55); stroke-width: 3; paint-order: stroke; }
.to-arc p { margin-top: 2px !important; font-size: 13px; color: rgba(255,255,255,.72); font-variant-numeric: tabular-nums; }
.to-stats { position: absolute; left: 24px; right: 20px; top: 100px; display: grid; grid-template-columns: repeat(3, 1fr); }
.to-stats li { padding-left: 12px; border-left: 1px solid rgba(255,255,255,.22); }
.to-stats li:first-child { padding-left: 0; border-left: 0; }
.to-stats span { display: block; font-size: 12.5px; color: rgba(255,255,255,.62); }
.to-stats b { display: block; margin-top: 2px; font-size: 17px; font-weight: 500; letter-spacing: -.015em; font-variant-numeric: tabular-nums; }

/* ------------------------------------------------- under the deck, the bar */
.to-read { position: absolute; left: 32px; right: 32px; top: 660px; z-index: 4; pointer-events: none; opacity: calc(1 - var(--F) * 2.5); }
.to-pager { display: flex; align-items: flex-end; gap: 5px; height: 14px; }
.to-pager i { width: 1.5px; height: 7px; border-radius: 1px; background: rgba(255,255,255,.3); transition: height .4s var(--to-spring), background-color .3s; }
.to-pager i[data-on="true"] { height: 14px; background: var(--hot); }
.to-pager span { margin-left: 6px; font-size: 11.5px; letter-spacing: .08em; color: rgba(255,255,255,.45); line-height: 1; font-variant-numeric: tabular-nums; }
.to-note { margin-top: 9px !important; font-size: 15px; line-height: 1.38; color: rgba(255,255,255,.78); letter-spacing: -.005em; animation: to-note .5s var(--to-spring) both; text-wrap: pretty; }
@keyframes to-note { from { opacity: 0; transform: translateY(8px); } }

.to-bar { position: absolute; left: 22px; right: 22px; bottom: 38px; z-index: 20; display: flex; align-items: center; justify-content: space-between; }
.to-gl { position: relative; width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center;
  background: rgba(255,255,255,.09); -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.26), inset 0 0 0 .5px rgba(255,255,255,.16), inset 0 -8px 14px -8px rgba(255,255,255,.12), 0 12px 24px -12px rgba(0,0,0,.7);
  transition: transform .35s var(--to-spring); }
.to-gl:active { transform: scale(.9); }
.to-root[data-open="true"] .to-gl { background: rgba(10,10,14,.3); }
.to-gl svg { grid-area: 1 / 1; width: 24px; height: 24px; fill: none; stroke: #fff; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; transition: opacity .2s, transform .45s var(--to-spring); }
.to-gl .to-solid { fill: #fff; stroke: none; }
.to-gl .to-soft { fill: rgba(255,255,255,.5); stroke: none; }
.to-gl .to-cut { fill: #fff; stroke: #26262a; stroke-width: 1.5; paint-order: stroke; }
.to-gl svg[data-k] { opacity: 0; transform: scale(.4) rotate(-40deg); }
.to-gl[data-icon="fan"] svg[data-k="fan"], .to-gl[data-icon="stack"] svg[data-k="stack"], .to-gl[data-icon="close"] svg[data-k="close"] { opacity: 1; transform: none; }
.to-spin { animation: to-spin .9s var(--to-spring); }
@keyframes to-spin { to { transform: rotate(360deg); } }
.to-pill { height: 54px; min-width: 150px; padding: 0 20px 0 22px; border-radius: 27px; display: inline-flex; align-items: center; justify-content: center; gap: 12px; color: #06080a;
  background-color: var(--hot); box-shadow: inset 0 1.5px 0 rgba(255,255,255,.6), inset 0 -10px 16px -8px rgba(0,0,0,.18), 0 0 34px -4px var(--hot), 0 12px 24px -12px rgba(0,0,0,.8);
  transition: background-color .8s ease, box-shadow .8s ease, transform .35s var(--to-spring), min-width .5s var(--to-spring); }
.to-pill:active { transform: scale(.95); }
.to-pill[data-state="reading"] { min-width: 176px; }
.to-pill-t { font-size: 16.5px; font-weight: 600; letter-spacing: -.015em; font-variant-numeric: tabular-nums; animation: to-pt .4s var(--to-spring) both; }
@keyframes to-pt { from { opacity: 0; transform: translateY(7px); } }
.to-wave { width: 60px; height: 25px; display: block; }

.to-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 30; }

@media (prefers-reduced-motion: reduce) {
  .to-amb, .to-aura i, .to-note, .to-pill-t, .to-spin { animation: none; }
  .to-g i, .to-mark, .to-gl svg, .to-pager i { transition-duration: .01s; transition-delay: 0s; }
}
`;
