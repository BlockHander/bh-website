"use client";
// Construct Design · lump. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=lump

/**
 * LUMP · iPhone app screen (Finance)
 *
 * The pay screen of a one-person company's money app. Sending and getting
 * paid are the same screen, and it never navigates: it changes state.
 *
 *   the amount     is the right edge of the phone: one huge number turned 90°.
 *                  Drag along it like a thumbwheel (up is more), flick it and
 *                  it keeps rolling, digit by digit
 *   who            is a blob: five soft lobes fused into one shape, with a
 *                  lowercase monogram instead of a photo. Pick someone else in
 *                  the row and the blob flows into their shape. Poke it or
 *                  pull it and it wobbles like jelly
 *   send / get paid   the two big words at the top are the switch
 *   the white disc    press it and the blob swells until its colour is the
 *                  whole screen, the amount swings off the edge and lands
 *                  flat, and a black bubble says it is done
 *
 * The blobs are metaballs, drawn in SVG: a small field is sampled on a grid
 * and its outline traced (marching squares) into one path, every frame.
 *
 * One file, React only; Funnel Display from Google Fonts; no pictures.
 *
 *   <Lump />
 *   <Lump tone="#59c3ff" start={2400} />
 *
 * Props
 *   tone     the one flat colour (keep it light enough for black type)   "#ff5fa2"
 *   start    the amount the screen opens with, in euros                  1840
 *   sound    a tick per step, a blup on the blob, a chime when it lands  true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the amount (↑ ↓ change it by 10, PageUp/PageDown by 100,
 * Home/End), to the words, the people, the blob (Enter nudges it) and the
 * disc (Enter sends). Reduced motion: the blob holds still, the colour and
 * the amount change place without the swell and the swing.
 * After it lands the screen goes back by itself (see DEMO below) so the next
 * visitor can send again: remove that timer in a real app.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  start?: number;
  sound?: boolean;
};

type Mode = "send" | "ask";
type Phase = "compose" | "sending" | "landed" | "back";

const W = 393;
const H = 852;
const BALANCE = 12406.2;
const STEP = 10; // euros per notch
const PX = 5; // points of drag per notch
const BX = 120; // where the big blob lives
const BY = 358;
const FONT = 190; // the amount, before it is fitted
const LINE = 0.8;
const DROP = 22; // the black blob sits this much lower once the amount has landed above it

// Five lobes each (x, y, radius, from the blob's centre), so one shape can flow into the next.
const PEOPLE: { name: string; mono: string; what: string; short: string; lobes: [number, number, number][] }[] = [
  { name: "halima ncube", short: "halima", mono: "hn", what: "photographer · cape town", lobes: [[-40, -38, 46], [44, -44, 38], [-38, 46, 40], [44, 40, 48], [0, 0, 24]] },
  { name: "studio brandt", short: "studio brandt", mono: "sb", what: "client · hamburg", lobes: [[-44, -44, 50], [-12, -10, 44], [16, 14, 44], [46, 44, 52], [-58, -62, 22]] },
  { name: "teodor vlad", short: "teodor", mono: "tv", what: "developer · cluj", lobes: [[0, -50, 48], [-48, 30, 50], [48, 30, 50], [0, 6, 42], [0, -86, 18]] },
  { name: "pilar ortega", short: "pilar", mono: "po", what: "copywriter · valencia", lobes: [[-14, 12, 72], [56, -56, 34], [-70, 62, 24], [-14, 12, 50], [72, -78, 16]] },
  { name: "kestrel print co.", short: "kestrel", mono: "kp", what: "printer · leeds", lobes: [[-46, -48, 42], [-48, 2, 44], [-42, 50, 44], [10, 54, 44], [56, 46, 42]] },
];
const N = 5;
const DIGITS = "0123456789".split("");

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const money = (n: number) => n.toLocaleString("en-US");
const cents = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------ the blob --
   A metaball outline as an SVG path. Each lobe adds r⁴/d⁴ to a field; where
   the sum passes 1 is the skin, so one lobe alone is exactly a circle of its
   radius and two near each other grow a neck. The field is sampled on a grid
   that fits the lobes, the skin is found on every grid edge (marching
   squares), the crossings are chained into loops and smoothed. */
const GX = 112;
const GY = 164;
type Grid = { f: Float32Array; ex: Float32Array; ey: Float32Array; la: Int32Array; lb: Int32Array; seen: Uint8Array; used: Int32Array };
const makeGrid = (): Grid => {
  const n = GX * GY;
  return { f: new Float32Array(n), ex: new Float32Array(n * 2), ey: new Float32Array(n * 2), la: new Int32Array(n * 2).fill(-1), lb: new Int32Array(n * 2).fill(-1), seen: new Uint8Array(n * 2), used: new Int32Array(n * 2) };
};
// which grid edges a cell's skin joins, for each of the 16 corner patterns (0 top, 1 right, 2 bottom, 3 left)
const CASES: number[][] = [[], [3, 2], [2, 1], [3, 1], [0, 1], [3, 0, 2, 1], [0, 2], [3, 0], [3, 0], [0, 2], [0, 1, 3, 2], [0, 1], [3, 1], [2, 1], [3, 2], []];

function blobPath(g: Grid, lobes: ArrayLike<number>, count: number, minCell: number, bx0: number, by0: number, bx1: number, by1: number): string {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < count; i++) {
    const x = lobes[i * 3], y = lobes[i * 3 + 1], r = lobes[i * 3 + 2] * 1.5 + 8;
    if (lobes[i * 3 + 2] < 0.5) continue;
    if (x - r < x0) x0 = x - r;
    if (y - r < y0) y0 = y - r;
    if (x + r > x1) x1 = x + r;
    if (y + r > y1) y1 = y + r;
  }
  x0 = Math.max(bx0, x0);
  y0 = Math.max(by0, y0);
  x1 = Math.min(bx1, x1);
  y1 = Math.min(by1, y1);
  if (x1 - x0 < 2 || y1 - y0 < 2) return "";
  const cell = Math.max(minCell, (x1 - x0) / (GX - 2), (y1 - y0) / (GY - 2));
  const nx = Math.min(GX, Math.ceil((x1 - x0) / cell) + 1), ny = Math.min(GY, Math.ceil((y1 - y0) / cell) + 1);
  const { f, ex, ey, la, lb, seen, used } = g;
  for (let j = 0; j < ny; j++) {
    const py = y0 + j * cell;
    for (let i = 0; i < nx; i++) {
      const px = x0 + i * cell;
      let sum = 0;
      for (let k = 0; k < count; k++) {
        const r = lobes[k * 3 + 2];
        if (r < 0.5) continue;
        const dx = px - lobes[k * 3], dy = py - lobes[k * 3 + 1];
        const q = (r * r) / Math.max(1, dx * dx + dy * dy);
        sum += q * q;
      }
      // 1 − sum^(−¼) is 1 − d/r for a single lobe: straight enough to interpolate along a grid edge
      let v = 1 - 1 / Math.sqrt(Math.sqrt(Math.max(1e-4, sum)));
      if ((i === 0 || j === 0 || i === nx - 1 || j === ny - 1) && v > -0.02) v = -0.02;
      f[j * nx + i] = v;
    }
  }
  let nUsed = 0;
  const point = (id: number) => {
    if (seen[id]) return;
    seen[id] = 1;
    used[nUsed++] = id;
    const n = id >> 1, i = n % nx, j = (n / nx) | 0;
    const a = f[n];
    if (id & 1) {
      const b = f[n + nx];
      ex[id] = x0 + i * cell;
      ey[id] = y0 + (j + a / (a - b)) * cell;
    } else {
      const b = f[n + 1];
      ex[id] = x0 + (i + a / (a - b)) * cell;
      ey[id] = y0 + j * cell;
    }
  };
  const link = (a: number, b: number) => {
    if (la[a] < 0) la[a] = b;
    else lb[a] = b;
    if (la[b] < 0) la[b] = a;
    else lb[b] = a;
  };
  for (let j = 0; j < ny - 1; j++)
    for (let i = 0; i < nx - 1; i++) {
      const n = j * nx + i;
      const code = (f[n] > 0 ? 8 : 0) | (f[n + 1] > 0 ? 4 : 0) | (f[n + nx + 1] > 0 ? 2 : 0) | (f[n + nx] > 0 ? 1 : 0);
      if (code === 0 || code === 15) continue;
      const edge = [n * 2, (n + 1) * 2 + 1, (n + nx) * 2, n * 2 + 1];
      const c = CASES[code];
      for (let s = 0; s < c.length; s += 2) {
        const a = edge[c[s]], b = edge[c[s + 1]];
        point(a);
        point(b);
        link(a, b);
      }
    }
  const out: string[] = [];
  const r1 = (v: number) => Math.round(v * 10) / 10;
  for (let u = 0; u < nUsed; u++) {
    const startId = used[u];
    if (seen[startId] === 2) continue;
    const xs: number[] = [], ys: number[] = [];
    let prev = -1, cur = startId;
    while (cur >= 0 && seen[cur] !== 2) {
      seen[cur] = 2;
      xs.push(ex[cur]);
      ys.push(ey[cur]);
      const next = la[cur] !== prev ? la[cur] : lb[cur];
      prev = cur;
      cur = next;
    }
    const m = xs.length;
    if (m < 3) continue;
    out.push(`M${r1((xs[m - 1] + xs[0]) / 2)} ${r1((ys[m - 1] + ys[0]) / 2)}`);
    for (let k = 0; k < m; k++) {
      const k2 = (k + 1) % m;
      out.push(`Q${r1(xs[k])} ${r1(ys[k])} ${r1((xs[k] + xs[k2]) / 2)} ${r1((ys[k] + ys[k2]) / 2)}`);
    }
    out.push("Z");
  }
  for (let u = 0; u < nUsed; u++) {
    const id = used[u];
    seen[id] = 0;
    la[id] = -1;
    lb[id] = -1;
  }
  return out.join("");
}

// the little shapes in the row: the same lobes, a fifth of the size, traced once
let miniGrid: Grid | null = null;
function miniPaths(): string[] {
  const g = miniGrid ?? (miniGrid = makeGrid());
  return PEOPLE.map((p) => {
    const flat: number[] = [];
    p.lobes.forEach(([x, y, r]) => flat.push(21 + x * 0.19, 21 + y * 0.19, r * 0.19));
    return blobPath(g, flat, N, 0.75, -6, -6, 48, 48);
  });
}

export default function Lump({ tone = "#ff5fa2", start = 1840, sound = true }: Props) {
  const [mode, setMode] = useState<Mode>("send");
  const [who, setWho] = useState(0);
  const [amount, setAmount] = useState(() => clamp(Math.round(start / STEP) * STEP, STEP, 12400));
  const [phase, setPhase] = useState<Phase>("compose");
  const [lit, setLit] = useState(false); // the colour has reached the type: it turns black
  const [scrub, setScrub] = useState(false);
  const play = useSound(sound);
  const minis = useMemo(miniPaths, []);

  const root = useRef<HTMLDivElement>(null);
  const floodEl = useRef<SVGPathElement>(null);
  const inkEl = useRef<SVGPathElement>(null);
  const amtEl = useRef<HTMLDivElement>(null);
  const monoEl = useRef<HTMLSpanElement>(null);
  const markEl = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);
  const limit = mode === "send" ? Math.floor(BALANCE / STEP) * STEP : 20000;
  const S = useRef({
    phase: "compose" as Phase, who: 0, amount, limit, t0: 0, visible: true, tw: 520,
    av: amount / STEP, sv: 0, drag: null as null | { y: number; av: number; k: number; t: number; ly: number; v: number },
    pull: { on: false, gx: 0, gy: 0, x: 0, y: 0, w: [0, 0, 0, 0, 0] },
    poke: (_x: number, _y: number, _f: number) => {},
    step: (_n: number) => {}, landed: () => {}, home: () => {}, light: (_on: boolean) => {}, lastTick: 0,
  }).current;
  S.who = who;
  S.limit = limit;

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  useEffect(() => {
    const v = clamp(Math.round(start / STEP) * STEP, STEP, 12400);
    setAmount(v);
    S.amount = v;
    S.av = v / STEP;
  }, [start, S]);

  // one notch of the wheel
  S.step = (n: number) => {
    if (n === S.amount) return;
    S.amount = n;
    setAmount(n);
    const now = typeof performance !== "undefined" ? performance.now() : 0;
    if (now - S.lastTick > 26) {
      S.lastTick = now;
      play({ f: 760 + (n / S.limit) * 1500, d: 0.016, g: 0.032, type: "triangle" }, false);
    }
  };
  S.landed = () => {
    S.phase = "landed";
    setPhase("landed");
    play([{ f: 784, d: 0.06, g: 0.05 }, { f: 1175, d: 0.06, g: 0.05, at: 0.09 }, { f: 1568, d: 0.05, g: 0.035, at: 0.18 }], false);
    // DEMO: the screen goes back by itself so the next visitor can send. Remove in a real app.
    timers.current.push(window.setTimeout(() => back(), 5200));
  };
  S.home = () => {
    S.phase = "compose";
    setPhase("compose");
  };
  S.light = (on: boolean) => setLit(on);

  const go = () => {
    if (S.phase !== "compose") return;
    S.phase = "sending";
    S.t0 = 0; // the next frame starts the clock
    S.sv = 0;
    setPhase("sending");
    play([{ f: 170, to: 80, d: 0.06, g: 0.06 }, { f: 392, d: 0.03, g: 0.03, at: 0.1 }, { f: 523, d: 0.03, g: 0.03, at: 0.2 }, { f: 659, d: 0.03, g: 0.03, at: 0.3 }]);
  };
  const back = () => {
    if (S.phase !== "landed") return;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    S.phase = "back";
    S.t0 = 0;
    setPhase("back");
    play({ f: 420, to: 250, d: 0.05, g: 0.035 }, false);
  };

  /* ------------------------------------------------ everything that moves */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grid = makeGrid(), grid2 = makeGrid();
    // lobes: x, y, vx, vy, r, rv
    const L = new Float32Array(N * 6);
    PEOPLE[S.who].lobes.forEach(([x, y, r], i) => {
      L[i * 6] = BX + x;
      L[i * 6 + 1] = BY + y;
      L[i * 6 + 4] = r;
    });
    const flat = new Float32Array(N * 3), flat2 = new Float32Array(N * 3);
    const A = { a: -90, av: 0, x: 239, xv: 0, y: 778, yv: 0, s: 1, sv: 0, st: 0, swung: false };
    let ink = 0, inkV = 0, markY = 0, raf = 0, prev = 0, t = 0, hic = 3.2, first = true;

    S.poke = (x, y, force) => {
      for (let i = 0; i < N; i++) {
        const dx = L[i * 6] - x, dy = L[i * 6 + 1] - y, d = Math.hypot(dx, dy) || 1, k = force / (1 + d / 60);
        L[i * 6 + 2] += (dx / d) * k;
        L[i * 6 + 3] += (dy / d) * k;
        L[i * 6 + 5] -= k * 0.22;
      }
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!S.visible) {
        prev = 0;
        return;
      }
      const dt = clamp((now - (prev || now)) / 1000 || 0.016, 0.001, 0.033);
      prev = now;
      t += dt;

      // the wheel keeps rolling after a flick
      if (!S.drag && Math.abs(S.sv) > 0.6 && S.phase === "compose") {
        S.av += S.sv * dt;
        S.sv *= Math.exp(-dt * 3.4);
        const max = S.limit / STEP;
        if (S.av < 1 || S.av > max) {
          S.av = clamp(S.av, 1, max);
          S.sv = 0;
        }
        S.step(Math.round(S.av) * STEP);
      } else if (!S.drag) S.sv = 0;

      // the colour: 1 is the blob at rest, 12 is the whole screen
      let grow = 1;
      if (!S.t0 && (S.phase === "sending" || S.phase === "back")) S.t0 = now;
      if (S.phase === "sending") {
        const p = reduced ? 1 : clamp((now - S.t0) / 780, 0, 1);
        grow = 1 + 11 * ease(p);
        if (p > 0.42 && !A.swung) {
          A.swung = true;
          S.light(true);
        }
        if (p >= 1) S.landed();
      } else if (S.phase === "landed") grow = 12;
      else if (S.phase === "back") {
        const p = reduced ? 1 : clamp((now - S.t0) / 660, 0, 1);
        grow = 12 - 11 * ease(p);
        if (p > 0.4 && A.swung) {
          A.swung = false;
          S.light(false);
        }
        if (p >= 1) S.home();
      }

      // jelly: every lobe is on a spring to its place in the shape
      const shape = PEOPLE[S.who].lobes;
      if (!reduced && S.phase === "compose" && t > hic) {
        hic = t + 4.5 + Math.random() * 3;
        S.poke(BX + (Math.random() - 0.5) * 120, BY + 90, 70);
      }
      for (let i = 0; i < N; i++) {
        let tx = BX + shape[i][0], ty = BY + shape[i][1], tr = shape[i][2];
        if (!reduced) {
          tx += Math.sin(t * 0.83 + i * 1.7) * 3.4;
          ty += Math.cos(t * 0.69 + i * 2.3) * 3.4;
          tr *= 1 + Math.sin(t * 1.1 + i * 1.3) * 0.028;
        }
        if (S.pull.on) {
          tx += (S.pull.x - S.pull.gx) * S.pull.w[i];
          ty += (S.pull.y - S.pull.gy) * S.pull.w[i];
        }
        const o = i * 6;
        if (reduced) {
          L[o] = tx;
          L[o + 1] = ty;
          L[o + 4] = tr;
        } else {
          L[o + 2] += ((tx - L[o]) * 150 - L[o + 2] * 9) * dt;
          L[o + 3] += ((ty - L[o + 1]) * 150 - L[o + 3] * 9) * dt;
          L[o + 5] += ((tr - L[o + 4]) * 210 - L[o + 5] * 10) * dt;
          L[o] += L[o + 2] * dt;
          L[o + 1] += L[o + 3] * dt;
          L[o + 4] += L[o + 5] * dt;
        }
        flat[i * 3] = L[o];
        flat[i * 3 + 1] = L[o + 1];
        flat[i * 3 + 2] = Math.max(0, L[o + 4]) * grow;
      }
      floodEl.current?.setAttribute("d", grow > 11.6 ? `M-2-2H${W + 2}V${H + 2}H-2Z` : blobPath(grid, flat, N, 3, -14, -14, W + 14, H + 14));

      // the black blob that holds the monogram once the colour is everywhere
      const inkTo = S.phase === "landed" ? 0.84 : 0;
      if (reduced) ink = inkTo;
      else {
        inkV += ((inkTo - ink) * (inkTo ? 190 : 420) - inkV * (inkTo ? 13 : 40)) * dt;
        ink = Math.max(0, ink + inkV * dt);
      }
      if (ink > 0.02) {
        for (let i = 0; i < N; i++) {
          flat2[i * 3] = BX - 6 + (L[i * 6] - BX) * ink;
          flat2[i * 3 + 1] = BY + DROP + (L[i * 6 + 1] - BY) * ink;
          flat2[i * 3 + 2] = L[i * 6 + 4] * ink;
        }
        inkEl.current?.setAttribute("d", blobPath(grid2, flat2, N, 3, -14, -14, W + 14, H + 14));
      } else inkEl.current?.setAttribute("d", "");

      // the monogram rides the blob
      if (monoEl.current) {
        let cx = 0, cy = 0, wsum = 0;
        for (let i = 0; i < N; i++) {
          const w = L[i * 6 + 4] * L[i * 6 + 4];
          cx += L[i * 6] * w;
          cy += L[i * 6 + 1] * w;
          wsum += w;
        }
        const k = Math.min(1, ink / 0.84);
        monoEl.current.style.transform = `translate(${(cx / wsum - BX - 6 * k).toFixed(1)}px,${(cy / wsum - BY + DROP * k).toFixed(1)}px) scale(${(1 - 0.16 * k).toFixed(3)})`;
      }

      // the amount: on the edge, turned 90°, or flat across the top once it has landed
      const s1 = Math.min(1, 656 / S.tw), s2 = Math.min(0.74, 353 / S.tw);
      const toA = A.swung ? 0 : -90, toX = A.swung ? 20 : 390 - FONT * LINE * s1, toY = A.swung ? 166 : 778, toS = A.swung ? s2 : s1;
      const toSt = S.drag || Math.abs(S.sv) > 1 ? clamp(Math.abs(S.drag ? S.drag.v : S.sv * PX) / 2600, 0, 0.07) : 0;
      if (reduced || first) {
        A.a = toA;
        A.x = toX;
        A.y = toY;
        A.s = toS;
        first = false;
      } else {
        A.av += ((toA - A.a) * 74 - A.av * 7.4) * dt;
        A.a += A.av * dt;
        A.xv += ((toX - A.x) * 130 - A.xv * 17) * dt;
        A.x += A.xv * dt;
        A.yv += ((toY - A.y) * 130 - A.yv * 17) * dt;
        A.y += A.yv * dt;
        A.sv += ((toS - A.s) * 170 - A.sv * 17) * dt;
        A.s += A.sv * dt;
        A.st += (toSt - A.st) * Math.min(1, dt * 12);
      }
      if (amtEl.current) amtEl.current.style.transform = `translate(${A.x.toFixed(1)}px,${A.y.toFixed(1)}px) rotate(${A.a.toFixed(2)}deg) scale(${(A.s * (1 + A.st)).toFixed(4)},${(A.s * (1 - A.st * 0.6)).toFixed(4)})`;

      // the ring on the track: how much of what you can send this is
      const my = -(S.amount / S.limit) * 330;
      markY = reduced ? my : markY + (my - markY) * Math.min(1, dt * 14);
      if (markEl.current) markEl.current.style.transform = `translateY(${markY.toFixed(1)}px)`;
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([en]) => {
      S.visible = en.isIntersecting;
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [S]);

  // the number's own width (it is fitted to the edge, and to the screen when it lands)
  useEffect(() => {
    const measure = () => {
      if (amtEl.current) S.tw = amtEl.current.offsetWidth || S.tw;
    };
    measure();
    let alive = true;
    void document.fonts?.ready.then(() => alive && measure());
    return () => {
      alive = false;
    };
  }, [amount, S]);

  /* --------------------------------------------------------------- hands */
  const scale = () => {
    const b = root.current?.getBoundingClientRect();
    return b ? { k: b.width / W || 1, left: b.left, top: b.top } : { k: 1, left: 0, top: 0 };
  };
  const wheelDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (S.phase !== "compose") return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    S.drag = { y: e.clientY, av: S.av, k: scale().k, t: performance.now(), ly: e.clientY, v: 0 };
    S.sv = 0;
    setScrub(true);
    play([]);
  };
  const wheelMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = S.drag;
    if (!d) return;
    const now = performance.now(), dtm = Math.max(1, now - d.t);
    d.v = d.v * 0.6 + (((d.ly - e.clientY) / d.k / dtm) * 1000) * 0.4; // points a second, up is positive
    d.t = now;
    d.ly = e.clientY;
    S.av = clamp(d.av + (d.y - e.clientY) / d.k / PX, 1, S.limit / STEP);
    S.step(Math.round(S.av) * STEP);
  };
  const wheelUp = () => {
    const d = S.drag;
    if (!d) return;
    S.drag = null;
    setScrub(false);
    if (performance.now() - d.t < 90 && Math.abs(d.v) > 140) S.sv = d.v / PX;
  };
  const wheelKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (S.phase !== "compose") return;
    const by = e.key === "ArrowUp" || e.key === "ArrowRight" ? STEP : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -STEP : e.key === "PageUp" ? 100 : e.key === "PageDown" ? -100 : 0;
    const to = e.key === "Home" ? STEP : e.key === "End" ? S.limit : by ? clamp(S.amount + by, STEP, S.limit) : -1;
    if (to < 0) return;
    e.preventDefault();
    S.av = to / STEP;
    S.sv = 0;
    S.step(to);
  };

  const blobDown = (e: RPointerEvent<HTMLButtonElement>) => {
    const { k, left, top } = scale();
    const x = (e.clientX - left) / k, y = (e.clientY - top) / k;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const shape = PEOPLE[S.who].lobes;
    S.pull = { on: true, gx: x, gy: y, x, y, w: shape.map(([lx, ly]) => 0.85 * Math.exp(-((BX + lx - x) ** 2 + (BY + ly - y) ** 2) / (2 * 62 * 62))) };
    S.poke(x, y, 150);
    play({ f: 300, to: 170, d: 0.055, g: 0.05 });
  };
  const blobMove = (e: RPointerEvent<HTMLButtonElement>) => {
    if (!S.pull.on) return;
    const { k, left, top } = scale();
    S.pull.x = (e.clientX - left) / k;
    S.pull.y = (e.clientY - top) / k;
  };
  const blobUp = () => {
    if (!S.pull.on) return;
    const far = Math.hypot(S.pull.x - S.pull.gx, S.pull.y - S.pull.gy);
    S.pull.on = false;
    if (far > 24) play({ f: 210, to: 330, d: 0.05, g: 0.04 }, false);
  };

  const choose = (i: number) => {
    if (i === who || S.phase !== "compose") return;
    S.who = i;
    setWho(i);
    S.poke(BX, BY + 40, 110);
    play([{ f: 340 + i * 40, to: 200, d: 0.05, g: 0.045 }, { f: 620 + i * 60, d: 0.025, g: 0.025, at: 0.05 }]);
  };
  const swap = (m: Mode) => {
    if (m === mode || S.phase !== "compose") return;
    setMode(m);
    const max = m === "send" ? Math.floor(BALANCE / STEP) * STEP : 20000;
    S.limit = max;
    if (S.amount > max) {
      S.av = max / STEP;
      S.step(max);
    }
    play({ f: m === "send" ? 660 : 520, d: 0.03, g: 0.035, type: "triangle" });
  };

  const p = PEOPLE[who];
  const landed = phase === "landed";
  const busy = phase !== "compose";
  const left = mode === "send" ? BALANCE - amount : BALANCE;

  return (
    <div ref={root} className="lp-root" data-phase={phase} data-mode={mode} data-lit={lit} data-scrub={scrub} style={{ "--lp-tone": tone } as CSSProperties} onPointerDownCapture={() => play([])} onKeyDownCapture={() => play([])}>
      <style>{css}</style>
      <StatusBar />

      {/* ------------------------------------------------ what the colour covers */}
      <div className="lp-under" aria-hidden={busy}>
        <svg className="lp-line" viewBox={`0 0 ${W} ${H}`} aria-hidden>
          <path d="M-20 300C6 244 84 222 150 232c56 10 90.5 36 90.5 104v354c0 70-44 86-90.5 86H66a64 64 0 0 1 0-128 64 64 0 0 1 0 128" />
        </svg>
        <p className="lp-brand">
          <svg viewBox="0 0 18 14" aria-hidden>
            <circle cx="6" cy="8" r="6" />
            <circle cx="13.2" cy="5" r="4.4" />
          </svg>
          lump
        </p>
        <p className="lp-bal">
          <b>€{cents(BALANCE)}</b> ready
        </p>
        <div className="lp-modes" role="radiogroup" aria-label="What this does">
          <button type="button" role="radio" aria-checked={mode === "send"} tabIndex={busy ? -1 : 0} onClick={() => swap("send")}>
            send
          </button>
          <button type="button" role="radio" aria-checked={mode === "ask"} tabIndex={busy ? -1 : 0} onClick={() => swap("ask")}>
            get paid
          </button>
        </div>
        <div className="lp-people" role="radiogroup" aria-label={mode === "send" ? "Who gets it" : "Who pays"}>
          {PEOPLE.map((q, i) => (
            <button key={q.mono} type="button" role="radio" aria-checked={i === who} aria-label={q.name} tabIndex={busy ? -1 : 0} className="lp-mini" onClick={() => choose(i)}>
              <svg viewBox="0 0 42 42" aria-hidden>
                <path d={minis[i]} />
              </svg>
              <span aria-hidden>{q.mono}</span>
            </button>
          ))}
        </div>
        <p className="lp-note">
          <b>
            {mode === "send" ? "lands in" : "sends a"}
            <br />
            {mode === "send" ? "seconds" : "pay link"}
          </b>
          <span>{mode === "send" ? "no fee" : "invoice 031"}</span>
        </p>
        <i ref={markEl} className="lp-mark" aria-hidden>
          <svg viewBox="0 0 12 22">
            <path d="m2.5 7 3.5-3.5L9.5 7M2.5 15l3.5 3.5 3.5-3.5" />
          </svg>
        </i>
      </div>

      {/* ------------------------------------------------ the blob, and the colour it becomes */}
      <svg className="lp-flood" viewBox={`0 0 ${W} ${H}`} aria-hidden>
        <path ref={floodEl} fill={tone} />
        <path ref={inkEl} className="lp-ink" />
      </svg>

      {/* ------------------------------------------------ what rides on top */}
      <button type="button" className="lp-poke" aria-label={`${p.name}. Press to nudge the blob.`} tabIndex={busy ? -1 : 0} onPointerDown={blobDown} onPointerMove={blobMove} onPointerUp={blobUp} onPointerCancel={blobUp} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); S.poke(BX - 30, BY + 80, 160); play({ f: 300, to: 170, d: 0.055, g: 0.05 }); } }} />
      <span ref={monoEl} className="lp-mono" aria-hidden>
        <b key={p.mono}>{p.mono}</b>
      </span>
      <p className="lp-who" aria-live="polite">
        <b key={p.name}>{p.name}</b>
        <span key={p.what}>{p.what}</span>
      </p>

      <div ref={amtEl} className="lp-amt" style={{ transform: "translate(238px,778px) rotate(-90deg)" }} aria-hidden>
        <span className="lp-cur">€</span>
        <Roll value={money(amount)} />
      </div>
      <div
        className="lp-wheel"
        role="slider"
        tabIndex={busy ? -1 : 0}
        aria-label={mode === "send" ? "Amount to send, in euros" : "Amount to ask for, in euros"}
        aria-orientation="vertical"
        aria-valuemin={STEP}
        aria-valuemax={limit}
        aria-valuenow={amount}
        aria-valuetext={`€${money(amount)}`}
        onPointerDown={wheelDown}
        onPointerMove={wheelMove}
        onPointerUp={wheelUp}
        onPointerCancel={wheelUp}
        onKeyDown={wheelKey}
      />

      <div className="lp-after" aria-hidden={!landed}>
        <p className="lp-word">{mode === "send" ? "sent" : "asked"}</p>
        <p className="lp-time">
          <b>{mode === "send" ? "0.8" : "14"}</b>
          <span>{mode === "send" ? "seconds" : "days to pay"}</span>
        </p>
        <div className="lp-bubble" role="status">
          {landed ? (
            <>
              <b>{mode === "send" ? "it has landed" : "the pay link is out"}</b>
              <span>{mode === "send" ? `${p.short} has it. ref LMP-48213` : `${p.short} gets a nudge in 3 days. ref INV-031`}</span>
              <span className="lp-left">
                <svg viewBox="0 0 18 14" aria-hidden>
                  <circle cx="6" cy="8" r="6" />
                  <circle cx="13.2" cy="5" r="4.4" />
                </svg>
                €{cents(left)} {mode === "send" ? "left to spend" : "ready"}
              </span>
            </>
          ) : null}
        </div>
        <button type="button" className="lp-done" tabIndex={landed ? 0 : -1} onClick={back}>
          done
        </button>
      </div>

      <button type="button" className="lp-go" aria-label={landed ? "Done" : mode === "send" ? `Send €${money(amount)} to ${p.name}` : `Ask ${p.name} for €${money(amount)}`} onClick={() => (landed ? back() : go())}>
        <svg viewBox="0 0 48 48" aria-hidden>
          <g className="lp-arrow">
            <path d="M9 24h29M27 12.5 38.5 24 27 35.5" />
          </g>
          <path className="lp-tick" d="m13 25 8 8 15-17" />
        </svg>
      </button>

      <div className="lp-home" aria-hidden />
    </div>
  );
}

// Digits on wheels: change the value and each one rolls to its place.
function Roll({ value }: { value: string }) {
  return (
    <span className="lp-roll">
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={value.length - i} className="lp-d">
            <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {DIGITS.map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={`c${value.length - i}`} className="lp-c">
            {ch}
          </span>
        )
      )}
    </span>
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
    <div className="lp-status" aria-hidden>
      <span className="lp-clock">9:41</span>
      <span className="lp-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Funnel+Display:wght@300..8&display=swap');

.lp-root {
  --lp-ink: #0b0b0d; --lp-paper: #f6f6f4; --lp-dim: #8b8b93;
  --lp-spring: cubic-bezier(.3,1.45,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; background: var(--lp-ink); color: var(--lp-paper);
  font-family: "Funnel Display", -apple-system, "SF Pro Display", system-ui, sans-serif; font-weight: 400;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.lp-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.lp-root button:focus-visible, .lp-wheel:focus-visible { outline: 2px solid var(--lp-paper); outline-offset: 3px; }
.lp-root[data-lit="true"] button:focus-visible { outline-color: var(--lp-ink); }
.lp-root p { margin: 0; }

.lp-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; transition: color .3s; }
.lp-root[data-lit="true"] .lp-status { color: var(--lp-ink); }
.lp-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.lp-sys { display: flex; gap: 6px; align-items: center; }
.lp-sys svg { fill: currentColor; display: block; }
.lp-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--lp-paper); z-index: 9; transition: background .3s; }
.lp-root[data-lit="true"] .lp-home { background: var(--lp-ink); }

/* under the colour */
.lp-under { position: absolute; inset: 0; z-index: 1; }
.lp-line { position: absolute; inset: 0; width: 393px; height: 852px; fill: none; stroke: var(--lp-tone); stroke-width: 1.1; stroke-linecap: round; opacity: .55; pointer-events: none; }
.lp-brand { position: absolute; left: 20px; top: 62px; display: flex; align-items: center; gap: 7px; font-size: 17px; font-weight: 600; letter-spacing: -.03em; }
.lp-brand svg { width: 18px; height: 14px; fill: var(--lp-tone); }
.lp-bal { position: absolute; right: 20px; top: 65px; font-size: 13px; color: var(--lp-dim); font-variant-numeric: tabular-nums; letter-spacing: -.005em; }
.lp-bal b { font-weight: 500; color: var(--lp-paper); }
.lp-modes { position: absolute; left: 17px; top: 98px; display: flex; flex-direction: column; align-items: flex-start; }
.lp-modes button { font-size: 60px; line-height: .96; letter-spacing: -.05em; font-weight: 400; color: rgba(246,246,244,.24); transition: color .3s, transform .5s var(--lp-spring); transform-origin: 0 60%; padding: 0 6px 2px 2px; }
.lp-modes button[aria-checked="true"] { color: var(--lp-paper); }
.lp-modes button:not([aria-checked="true"]) { transform: scale(.94); }
.lp-modes button:active { transform: scale(.9); }

.lp-people { position: absolute; left: 16px; top: 548px; display: flex; gap: 6px; }
.lp-mini { position: relative; width: 39px; height: 42px; display: grid; place-items: center; transition: transform .45s var(--lp-spring); }
.lp-mini::after { content: ""; position: absolute; inset: -3px -3px; }
.lp-mini svg { position: absolute; left: -1.5px; top: 0; width: 42px; height: 42px; fill: #1e1e23; transition: fill .25s; overflow: visible; }
.lp-mini span { position: relative; font-size: 13px; font-weight: 500; letter-spacing: -.02em; color: rgba(246,246,244,.62); transition: color .25s; }
.lp-mini[aria-checked="true"] { transform: translateY(-5px) scale(1.08); }
.lp-mini[aria-checked="true"] svg { fill: var(--lp-tone); }
.lp-mini[aria-checked="true"] span { color: var(--lp-ink); }
.lp-mini:active { transform: scale(.88); }

.lp-note { position: absolute; left: 128px; top: 680px; display: flex; flex-direction: column; gap: 5px; }
.lp-note b { font-size: 19px; line-height: 1; font-weight: 500; letter-spacing: -.03em; }
.lp-note span { font-size: 13px; color: var(--lp-dim); }
.lp-mark { position: absolute; left: 229px; top: 672px; width: 23px; height: 23px; border-radius: 50%; background: var(--lp-ink); box-shadow: inset 0 0 0 1.1px var(--lp-tone); display: grid; place-items: center; transition: box-shadow .2s, scale .35s var(--lp-spring); }
.lp-mark svg { width: 9px; height: 16px; fill: none; stroke: var(--lp-tone); stroke-width: 1.3; stroke-linecap: round; stroke-linejoin: round; }
.lp-root[data-scrub="true"] .lp-mark { scale: 1.25; box-shadow: inset 0 0 0 12px var(--lp-tone); }
.lp-root[data-scrub="true"] .lp-mark svg { stroke: var(--lp-ink); }

/* the blob and the colour */
.lp-flood { position: absolute; inset: 0; z-index: 2; width: 393px; height: 852px; pointer-events: none; overflow: hidden; }
.lp-ink { fill: var(--lp-ink); }

.lp-poke { position: absolute; z-index: 3; left: 22px; top: 260px; width: 196px; height: 196px; border-radius: 50%; touch-action: none; cursor: grab; }
.lp-poke:active { cursor: grabbing; }
.lp-root:not([data-phase="compose"]) :is(.lp-poke, .lp-wheel) { pointer-events: none; }
.lp-mono { position: absolute; z-index: 3; left: 20px; top: 318px; width: 200px; height: 80px; display: grid; place-items: center; pointer-events: none; font-size: 70px; line-height: 1; letter-spacing: -.06em; font-weight: 500; color: var(--lp-ink); transition: color .28s; }
.lp-mono b { font-weight: inherit; display: block; animation: lp-pop .5s var(--lp-spring) both; }
.lp-root[data-phase="landed"] .lp-mono { color: var(--lp-tone); transition-delay: .06s; }
@keyframes lp-pop { from { transform: scale(.5) rotate(-8deg); opacity: 0; } }
.lp-who { position: absolute; z-index: 3; left: 20px; top: 470px; width: 214px; display: flex; flex-direction: column; gap: 5px; pointer-events: none; transition: color .2s; }
.lp-who b { font-size: 26px; line-height: 1; letter-spacing: -.035em; font-weight: 500; white-space: nowrap; animation: lp-rise .45s var(--lp-spring) both; }
.lp-who span { font-size: 13.5px; color: var(--lp-dim); transition: color .2s; animation: lp-rise .45s var(--lp-spring) .04s both; }
@keyframes lp-rise { from { transform: translateY(9px); opacity: 0; } }
.lp-root:not([data-phase="compose"]) .lp-who { color: var(--lp-ink); }
.lp-root:not([data-phase="compose"]) .lp-who span { color: rgba(11,11,13,.62); }

/* the amount */
.lp-amt { position: absolute; z-index: 4; left: 0; top: 0; transform-origin: 0 0; will-change: transform; white-space: nowrap; pointer-events: none; display: flex; align-items: flex-start;
  font-size: 190px; line-height: .8; height: .8em; letter-spacing: -.02em; font-weight: 500; color: var(--lp-tone); transition: color .22s; }
.lp-root[data-lit="true"] .lp-amt { color: var(--lp-ink); }
.lp-cur { font-size: .46em; line-height: 1; margin: .2em .06em 0 0; font-weight: 400; }
.lp-roll { display: inline-flex; }
.lp-d { display: inline-block; height: .8em; width: .57em; overflow: hidden; text-align: center; }
.lp-d > span { display: flex; flex-direction: column; transition: transform .42s var(--lp-spring); will-change: transform; }
.lp-d i { font-style: normal; height: .8em; display: block; }
.lp-c { display: inline-block; width: .2em; text-align: center; }
.lp-wheel { position: absolute; z-index: 5; left: 226px; top: 100px; right: 0; bottom: 60px; touch-action: none; cursor: ns-resize; border-radius: 28px; outline-offset: -6px !important; }

/* after it has landed */
.lp-after { position: absolute; inset: 0; z-index: 4; pointer-events: none; color: var(--lp-ink); }
.lp-after > * { opacity: 0; transform: translateY(18px) scale(.94); transition: opacity .14s, transform .14s; }
.lp-root[data-phase="landed"] .lp-after > * { opacity: 1; transform: none; pointer-events: auto; transition: opacity .25s ease var(--d, 0s), transform .6s var(--lp-spring) var(--d, 0s); }
.lp-word { position: absolute; left: 19px; top: 98px; font-size: 60px; line-height: .96; letter-spacing: -.05em; transform-origin: 0 60%; }
.lp-time { position: absolute; left: 244px; top: 318px; width: 124px; height: 124px; border-radius: 50%; box-shadow: inset 0 0 0 1.2px var(--lp-ink); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; --d: .16s; }
.lp-time b { font-size: 44px; line-height: .9; letter-spacing: -.05em; font-weight: 400; }
.lp-time span { font-size: 12.5px; letter-spacing: -.005em; }
.lp-bubble { position: absolute; left: 20px; top: 532px; width: 286px; min-height: 96px; box-sizing: border-box; padding: 20px 24px 21px; border-radius: 36px 36px 36px 7px; background: var(--lp-ink); color: var(--lp-paper); display: flex; flex-direction: column; gap: 5px; transform-origin: 0 100%; --d: .1s; }
.lp-bubble b { font-size: 23px; line-height: 1.05; letter-spacing: -.035em; font-weight: 500; }
.lp-bubble span { font-size: 13.5px; color: #a2a2aa; letter-spacing: -.003em; }
.lp-bubble .lp-left { margin-top: 7px; display: flex; align-items: center; gap: 7px; color: var(--lp-tone); font-variant-numeric: tabular-nums; }
.lp-left svg { width: 16px; height: 12px; fill: var(--lp-tone); }
.lp-done { position: absolute; left: 124px; top: 666px; width: 92px; height: 92px; border-radius: 50%; background: var(--lp-ink) !important; color: var(--lp-paper) !important; text-align: center !important; font-size: 18px !important; letter-spacing: -.02em; --d: .2s; }
.lp-root[data-phase="landed"] .lp-done:active { transform: scale(.93); transition-duration: .12s; transition-delay: 0s; }

/* the white disc */
.lp-go { position: absolute; z-index: 6; left: 20px; top: 666px; width: 92px; height: 92px; border-radius: 50%; background: #fff !important; display: grid; place-items: center; transition: transform .5s var(--lp-spring); }
.lp-go:active { transform: scale(.9); transition-duration: .12s; }
.lp-go svg { width: 48px; height: 48px; fill: none; stroke: var(--lp-ink); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
.lp-arrow { transform-origin: 24px 24px; transform: rotate(-45deg); transition: transform .6s var(--lp-spring), opacity .2s; }
.lp-arrow path { animation: lp-nudge 2.8s cubic-bezier(.5,0,.2,1) infinite; }
@keyframes lp-nudge { 0%, 62%, 100% { transform: none; } 74% { transform: translateX(-4px); } 86% { transform: translateX(5px); } }
.lp-root[data-mode="ask"] .lp-arrow { transform: rotate(135deg); }
.lp-root:not([data-phase="compose"]) .lp-arrow { transform: rotate(-45deg) translateX(46px); opacity: 0; transition: transform .35s cubic-bezier(.5,0,.9,.4), opacity .2s .1s; }
.lp-root[data-mode="ask"]:not([data-phase="compose"]) .lp-arrow { transform: rotate(135deg) translateX(46px); }
.lp-tick { stroke-dasharray: 36; stroke-dashoffset: 36; transition: stroke-dashoffset .15s; }
.lp-root[data-phase="landed"] .lp-tick { stroke-dashoffset: 0; transition: stroke-dashoffset .4s cubic-bezier(.3,.8,.3,1) .12s; }
.lp-root[data-phase="sending"] .lp-go { animation: lp-thump .7s var(--lp-spring); }
@keyframes lp-thump { 0% { transform: scale(.86); } 100% { transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .lp-arrow path, .lp-mono b, .lp-who b, .lp-who span, .lp-root[data-phase="sending"] .lp-go { animation: none; }
  .lp-d > span, .lp-after > *, .lp-root[data-phase="landed"] .lp-after > *, .lp-arrow, .lp-mini, .lp-modes button { transition-duration: .01s; transition-delay: 0s; }
}
`;
