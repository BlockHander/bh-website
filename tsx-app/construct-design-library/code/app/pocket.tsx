"use client";
// Construct Design · pocket. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pocket

/**
 * POCKET · iPhone app screen (Finance)
 *
 * A budget you can see. The month's money is a liquid in one big glass, and
 * the number of euros left floats inside it, riding the surface. Under it the
 * envelopes are five small glasses of the same liquid. Nothing is a chart:
 * the level is the amount, the dashed line on the glass is where an even
 * month would be today, and the surface never quite stops moving.
 *
 * Four things to do, and they feel different:
 *   1. Pick up an envelope and hold it over another: it snaps to the rim,
 *      tips as far as it needs to (further the emptier it is) and pours.
 *      The euros roll across while it glugs, the pitch rising as the other
 *      glass fills. Let go and it swings home; Undo puts it back.
 *   2. Tap an envelope: the big glass becomes that envelope. The level
 *      springs to it with a slosh, the scale on the glass changes, the
 *      number rolls.
 *   3. Drag sideways on the big glass to go back through the month: it
 *      refills day by day with a tick per day, and the line under it shows
 *      that day's biggest spend.
 *   4. Tap + to log a spend: the envelope and the glass both drop.
 * Left alone, it shows itself: an envelope pours into another, the month
 * rewinds and comes back.
 *
 * One file, React only, no pictures: glass and liquid are SVG, moved by one
 * requestAnimationFrame loop (the liquid in a tilted glass is solved for its
 * real volume, which is why it pours from the lip when it should).
 *
 *   <Pocket />
 *   <Pocket tone="#0f9d8a" currency="$" />
 *
 * Props
 *   tone       the colour of the money                            "#2f6bff"
 *   currency   "€" | "$" | "£"                                    "€"
 *   sound      glugs while pouring, ticks, a clink on landing     true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to an envelope, Enter shows it in the big glass, ←/→ pours
 * 10 into the neighbour; the big glass is a slider over the days (←/→).
 * Reduced motion: no idle waves, bubbles or demo; levels still move.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  currency?: "€" | "$" | "£";
  sound?: boolean;
};

// The envelopes: what each started the month with, and what is left on day 13.
const ENV = [
  { name: "Home", budget: 420, left: 306.15 },
  { name: "Groceries", budget: 480, left: 291.35 },
  { name: "Eating out", budget: 280, left: 88.6 },
  { name: "Transport", budget: 160, left: 112.5 },
  { name: "Fun", budget: 260, left: 197 },
];
const BUDGET = ENV.reduce((a, e) => a + e.budget, 0);
const TODAY = 13;
const DAYS_IN = 30;
// Left at the end of each day (day 0 is the full budget), and the day's biggest spend.
const HIST = [1600, 1552.1, 1514.35, 1437.9, 1401.2, 1337.02, 1296.5, 1198.75, 1164.3, 1123.85, 1094.75, 1071.4, 1020.1, 995.6];
const BIG: [string, number][] = [
  ["", 0],
  ["Mercato di Porta Palazzo", 31.4],
  ["GTT, ten rides", 29],
  ["Esselunga", 58.2],
  ["Cinema Massimo", 24],
  ["Trattoria Valenza", 46.9],
  ["Farmacia Centrale", 22.8],
  ["Iren, electricity", 79],
  ["Orto Mercato", 18.6],
  ["Circolo dei Lettori", 27.5],
  ["Pasticceria Ghigo", 12.4],
  ["Libreria Luxemburg", 16],
  ["Da Michele", 34],
  ["Ciclofficina Vanchiglia", 20.1],
];
const WEEK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]; // 1 Nov 2026 is a Sunday
const SPENDS: [string, number, number][] = [
  ["Bar Zucca, lunch", 12.5, 2],
  ["Orto Mercato", 23.8, 1],
  ["GTT, single ride", 1.9, 3],
  ["Cinema Massimo", 9, 4],
];

const money = (n: number) => {
  const [a, b] = Math.max(0, n).toFixed(2).split(".");
  return [a.replace(/\B(?=(\d{3})+(?!\d))/g, ","), b];
};
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Where things sit (screen points).
const W = 393;
const CX = 196.5;
const H_BOT = 464; // the big glass: floor of the cavity
const H_FULL = 288; // and how far up "full" is
const V_Y = 594;
const HOME = ENV.map((_, i) => ({ x: 20 + (353 / 5) * (i + 0.5), y: V_Y }));

// A small glass, in its own coordinates (0,0 at its middle). The cavity as a polygon, so the
// liquid in a tilted glass can be cut to its true volume.
type P = [number, number];
const CAV: P[] = [[-21, -52], [-21, 29], [-19.4, 37.5], [-14.2, 44.5], [-6, 48], [6, 48], [14.2, 44.5], [19.4, 37.5], [21, 29], [21, -52]];
function cut(poly: P[], nx: number, ny: number, d: number): P[] {
  const out: P[] = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i];
    const b = poly[(i + 1) % poly.length];
    const da = a[0] * nx + a[1] * ny - d;
    const db = b[0] * nx + b[1] * ny - d;
    if (da >= 0) out.push(a);
    if (da >= 0 !== db >= 0) {
      const k = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
  }
  return out;
}
const area = (p: P[]) => {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const q = p[(i + 1) % p.length];
    s += p[i][0] * q[1] - q[0] * p[i][1];
  }
  return Math.abs(s) / 2;
};
const CAP = area(cut(CAV, 0, 1, -40));
// The liquid for a fill (0–1) when the surface makes the angle phi with the glass.
function settle(frac: number, phi: number) {
  const nx = -Math.sin(phi);
  const ny = Math.cos(phi);
  const want = clamp(frac, 0, 1) * CAP;
  let lo = -75;
  let hi = 75;
  for (let i = 0; i < 15; i++) {
    const mid = (lo + hi) / 2;
    if (area(cut(CAV, nx, ny, mid)) > want) lo = mid;
    else hi = mid;
  }
  const d = (lo + hi) / 2;
  return { poly: cut(CAV, nx, ny, d), nx, ny, d };
}
// How far a glass must tip before its liquid reaches the lip.
function tipFor(frac: number, dir: number) {
  let lo = 0;
  let hi = 1.9;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) / 2;
    const s = settle(frac, -dir * mid);
    if (dir * 21 * s.nx - 52 * s.ny - s.d > 0) hi = mid;
    else lo = mid;
  }
  return hi;
}

type Glass = { x: number; y: number; vx: number; vy: number; rot: number; rv: number; th: number; tv: number; f: number; lift: number };
type Drag = { i: number; px: number; py: number; gx: number; gy: number; target: number; to: number; only: number; rate: number; moved: number; ghost: boolean; glug: number };
type Sim = {
  t: number;
  f: number; fv: number; th: number; tv: number; x: number; xv: number; e: number; numY: number; numV: number; pace: number;
  scrub: number | null;
  glasses: Glass[];
  drag: Drag | null;
  stream: { head: number; tail: number; ax: number; ay: number; bx: number; by: number; dir: number };
  bubbles: { x: number; y: number; r: number; v: number; ph: number }[];
  touched: number;
  demo: { k: number; t: number; picked: boolean };
};

type Note =
  | { kind: "idle" }
  | { kind: "pour"; from: number; to: number; amt: number }
  | { kind: "moved"; from: number; to: number; amt: number }
  | { kind: "spent"; who: string; amt: number; env: number };

export default function Pocket({ tone = "#2f6bff", currency = "€", sound = true }: Props) {
  const [left, setLeft] = useState(() => ENV.map((e) => e.left));
  const [sel, setSel] = useState<number | null>(null);
  const [day, setDay] = useState<number | null>(null);
  const [carry, setCarry] = useState<number | null>(null);
  const [note, setNote] = useState<Note>({ kind: "idle" });
  const [spendN, setSpendN] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const bank = useRef(ENV.map((e) => e.left));
  const selRef = useRef<number | null>(null);
  const noteTimer = useRef(0);
  const backTimer = useRef(0);
  const press = useRef<{ i: number; x: number; y: number; id: number } | null>(null);
  const heroPress = useRef<{ x: number; at: number; from: number } | null>(null);
  const play = useSound(sound);

  // refs to everything the loop draws
  const heroG = useRef<SVGGElement>(null);
  const body = useRef<SVGPathElement>(null);
  const top = useRef<SVGPathElement>(null);
  const line = useRef<SVGPathElement>(null);
  const pace = useRef<SVGGElement>(null);
  const pace2 = useRef<SVGGElement>(null);
  const num = useRef<HTMLDivElement>(null);
  const bub = useRef<(SVGCircleElement | null)[]>([]);
  const ticks = useRef<(SVGTextElement | null)[]>([]);
  const vg = useRef<(SVGGElement | null)[]>([]);
  const vl = useRef<(SVGPathElement | null)[]>([]);
  const vs = useRef<(SVGEllipseElement | null)[]>([]);
  const vc = useRef<(SVGPathElement | null)[]>([]);
  const vsh = useRef<(SVGEllipseElement | null)[]>([]);
  const stream = useRef<SVGPathElement>(null);
  const stream2 = useRef<SVGPathElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const releaseRef = useRef<(ghost: boolean) => void>(() => {});

  const sim = useRef<Sim>({
    t: 0,
    f: HIST[TODAY] / BUDGET, fv: 0, th: 0, tv: 0, x: 0, xv: 0, e: 0.4, numY: 0, numV: 0, pace: (DAYS_IN - TODAY) / DAYS_IN,
    scrub: null,
    glasses: ENV.map((e, i) => ({ x: HOME[i].x, y: HOME[i].y, vx: 0, vy: 0, rot: 0, rv: 0, th: 0, tv: 0, f: e.left / e.budget, lift: 0 })),
    drag: null,
    stream: { head: 0, tail: 0, ax: 0, ay: 0, bx: 0, by: 0, dir: 1 },
    bubbles: Array.from({ length: 9 }, (_, i) => ({ x: 104 + ((i * 53) % 186), y: 300 + ((i * 71) % 150), r: 1.2 + ((i * 7) % 5) * 0.45, v: 14 + ((i * 13) % 9) * 2.2, ph: i * 1.7 })),
    touched: -1e9,
    demo: { k: 0, t: 0, picked: false },
  });

  const flush = useCallback(() => setLeft(bank.current.slice()), []);
  const say = useCallback((n: Note, ms = 0) => {
    window.clearTimeout(noteTimer.current);
    setNote(n);
    if (ms) noteTimer.current = window.setTimeout(() => setNote({ kind: "idle" }), ms);
  }, []);
  useEffect(
    () => () => {
      window.clearTimeout(noteTimer.current);
      window.clearTimeout(backTimer.current);
    },
    [],
  );
  const choose = useCallback((i: number | null) => {
    selRef.current = i;
    setSel(i);
    const s = sim.current;
    s.e = Math.min(3, s.e + 2);
    s.tv += i === null ? -1.1 : 1.1;
  }, []);

  // What the big glass holds: everything, or one envelope; today, or a day you scrubbed back to.
  const holds = useCallback((d: number | null, which: number | null, b: number[]) => {
    const cap = which === null ? BUDGET : ENV[which].budget;
    const now = which === null ? b.reduce((a, v) => a + v, 0) : b[which];
    if (d === null) return { cap, now };
    const k = clamp(d, 0, TODAY);
    const i = Math.min(TODAY - 1, Math.floor(k));
    const at = HIST[i] + (HIST[i + 1] - HIST[i]) * (k - i);
    return { cap, now: cap - (cap - now) * ((BUDGET - at) / (BUDGET - HIST[TODAY])) };
  }, []);

  // One loop: springs, slosh, the pour, the idle demo, and drawing all of it.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = sim.current;
    let raf = 0;
    let last = 0;
    let seen = true;
    let flushed = 0;
    let shownDay: number | null = null;

    const release = (ghost: boolean) => {
      const d = s.drag;
      if (!d) return;
      s.drag = null;
      setCarry(null);
      if (d.moved > 0.005 && d.to >= 0) {
        // the last drop: settle on a whole amount when there is room for it
        const b = bank.current;
        const whole = Math.round(d.moved);
        const fix = whole - d.moved;
        if (whole > 0 && b[d.i] - fix >= 0 && b[d.to] + fix <= ENV[d.to].budget) {
          b[d.i] -= fix;
          b[d.to] += fix;
          d.moved = whole;
        }
        flush();
        say(ghost ? { kind: "idle" } : { kind: "moved", from: d.i, to: d.to, amt: d.moved }, ghost ? 0 : 5200);
      } else if (!ghost) say({ kind: "idle" });
    };
    releaseRef.current = release;

    const demo = (dt: number) => {
      const D = s.demo;
      D.t += dt;
      const ghost = (from: number, to: number, amt: number) => {
        if (!s.drag && D.t < 0.1) {
          s.drag = { i: from, px: HOME[from].x, py: HOME[from].y, gx: 0, gy: 0, target: -1, to: -1, only: to, rate: 12, moved: 0, ghost: true, glug: 0 };
          setCarry(from);
        }
        const d = s.drag;
        if (!d) return D.t > 1.4;
        const k = clamp(D.t / 1.15, 0, 1);
        const e = k * k * (3 - 2 * k);
        const dir = HOME[to].x > HOME[from].x ? 1 : -1;
        d.px = HOME[from].x + (HOME[to].x - dir * 30 - HOME[from].x) * e;
        d.py = HOME[from].y - 96 * Math.sin(Math.min(1, k * 1.15) * 1.5708);
        if (d.moved >= amt || D.t > 6) {
          release(true);
          return false;
        }
        return false;
      };
      switch (D.k) {
        case 0: if (D.t > 0.7) { D.k = 1; D.t = 0; } break;
        case 1: if (ghost(4, 2, 24)) { D.k = 2; D.t = 0; } break;
        case 2: if (D.t > 3.4) { D.k = 3; D.t = 0; } break;
        case 3: { // rewind the month and come back
          const k = D.t < 1.7 ? D.t / 1.7 : D.t < 2.6 ? 1 : Math.max(0, 1 - (D.t - 2.6) / 1.3);
          s.scrub = TODAY - 7 * (k * k * (3 - 2 * k));
          if (D.t > 3.9) { s.scrub = null; D.k = 4; D.t = 0; }
          break;
        }
        case 4: if (D.t > 3) { D.k = 5; D.t = 0; } break;
        case 5: if (ghost(2, 4, 24)) { D.k = 6; D.t = 0; } break;
        case 6: if (D.t > 3) { D.k = 7; D.t = 0; D.picked = true; choose(1); } break;
        case 7: if (D.t > 3.2) { D.k = 0; D.t = 0; D.picked = false; choose(null); } break;
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.04, last ? (now - last) / 1000 : 0.016);
      last = now;
      s.t += dt;
      const b = bank.current;
      if (!still && now - s.touched > 4200 && (!s.drag || s.drag.ghost)) demo(dt);

      // the small glasses
      let pouring = false;
      for (let i = 0; i < ENV.length; i++) {
        const g = s.glasses[i];
        const home = HOME[i];
        const d = s.drag && s.drag.i === i ? s.drag : null;
        let tx = home.x;
        let ty = home.y;
        let trot = 0;
        let sol = settle(g.f, g.th - g.rot);
        if (d) {
          tx = d.px - d.gx;
          ty = d.py - d.gy;
          let j = -1;
          let best = 44;
          for (let k = 0; k < ENV.length; k++) {
            if (k === i || (d.only >= 0 && k !== d.only)) continue;
            const dx = Math.abs(tx - HOME[k].x);
            const dy = ty - HOME[k].y;
            if (dx < best && dy > -170 && dy < 30) { best = dx; j = k; }
          }
          d.target = j;
          if (j >= 0) {
            const dir = HOME[j].x >= home.x ? 1 : -1;
            const room = b[i] > 0.005 && b[j] < ENV[j].budget - 0.005;
            trot = dir * (room ? Math.min(1.75, tipFor(g.f, dir) + 0.16) : 0.5);
            const c = Math.cos(g.rot);
            const sn = Math.sin(g.rot);
            tx = HOME[j].x - dir * 4 - (dir * 21 * c + 52 * sn);
            ty = HOME[j].y - 52 - 17 - (dir * 21 * sn - 52 * c);
            const depth = dir * 21 * sol.nx - 52 * sol.ny - sol.d;
            if (depth > 0.5 && room) {
              d.rate = Math.min(70, d.rate + 44 * dt);
              const amt = Math.min(d.rate * dt, b[i], ENV[j].budget - b[j]);
              b[i] -= amt;
              b[j] += amt;
              d.moved += amt;
              d.to = j;
              pouring = true;
              s.glasses[j].tv += (Math.sin(s.t * 31) * 2.2) * dt * 9;
              const lx = dir * 21 * 1.05;
              s.stream.ax = g.x + (lx * c + 52 * sn) * 1.0;
              s.stream.ay = g.y + (lx * sn - 52 * c);
              s.stream.bx = HOME[j].x;
              s.stream.by = HOME[j].y + 48 - s.glasses[j].f * 88;
              s.stream.dir = dir;
              d.glug += dt;
              if (d.glug > 0.09 && !d.ghost) {
                d.glug = 0;
                const f0 = 380 + 620 * s.glasses[j].f;
                play({ f: f0, to: f0 * 1.45, d: 0.045, g: 0.035 }, false);
              }
              if (now - flushed > 70) {
                flushed = now;
                flush();
                if (!d.ghost) say({ kind: "pour", from: i, to: j, amt: d.moved });
              }
            } else d.rate = 12;
          } else trot = clamp(g.vx * 0.0015, -0.45, 0.45);
        }
        const ax = (tx - g.x) * (d ? 520 : 300) - g.vx * (d ? 38 : 24);
        const ay = (ty - g.y) * (d ? 520 : 300) - g.vy * (d ? 38 : 24);
        g.vx += ax * dt;
        g.vy += ay * dt;
        g.x += g.vx * dt;
        g.y += g.vy * dt;
        g.rv += ((trot - g.rot) * 120 - g.rv * 16) * dt;
        g.rot += g.rv * dt;
        g.tv += (-g.th * 85 - g.tv * 4.6 - ax * 0.00042) * dt;
        g.th = clamp(g.th + g.tv * dt, -0.6, 0.6);
        g.lift += ((d ? 1 : 0) - g.lift) * Math.min(1, dt * 12);
        g.f += (b[i] / ENV[i].budget - g.f) * Math.min(1, dt * 11);

        sol = settle(g.f, g.th - g.rot);
        vg.current[i]?.setAttribute("transform", `translate(${g.x.toFixed(2)} ${g.y.toFixed(2)}) rotate(${((g.rot * 180) / Math.PI).toFixed(2)}) scale(${(1 + g.lift * 0.06).toFixed(3)})`);
        const path = vl.current[i];
        const dd = sol.poly.length > 2 ? "M" + sol.poly.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L") + "Z" : "";
        if (path) path.setAttribute("d", dd);
        vc.current[i]?.setAttribute("d", dd);
        const ell = vs.current[i];
        if (ell) {
          const on = sol.poly.filter((p) => Math.abs(p[0] * sol.nx + p[1] * sol.ny - sol.d) < 0.01);
          if (on.length >= 2 && g.f > 0.015) {
            const [p, q] = [on[0], on[on.length - 1]];
            ell.setAttribute("cx", ((p[0] + q[0]) / 2).toFixed(1));
            ell.setAttribute("cy", ((p[1] + q[1]) / 2).toFixed(1));
            ell.setAttribute("rx", (Math.hypot(p[0] - q[0], p[1] - q[1]) / 2).toFixed(1));
            ell.setAttribute("transform", `rotate(${(((g.th - g.rot) * 180) / Math.PI).toFixed(1)} ${((p[0] + q[0]) / 2).toFixed(1)} ${((p[1] + q[1]) / 2).toFixed(1)})`);
            ell.style.opacity = "1";
          } else ell.style.opacity = "0";
        }
        const sh = vsh.current[i];
        if (sh) {
          sh.style.opacity = String(1 - g.lift * 0.55);
          sh.setAttribute("rx", (24 + g.lift * 8).toFixed(1));
        }
      }

      // the stream falls, and its last drop falls after it
      const st = s.stream;
      if (pouring) {
        st.head = Math.min(1, st.head + dt * 8);
        st.tail = 0;
      } else if (st.head > 0) {
        st.tail += dt * 8;
        if (st.tail >= st.head) st.head = st.tail = 0;
      }
      for (const el2 of [stream.current, stream2.current]) {
        if (!el2) continue;
        if (st.head <= 0) el2.style.opacity = "0";
        else {
          el2.style.opacity = "1";
          const wob = Math.sin(s.t * 26) * 1.2;
          el2.setAttribute("d", `M${st.ax.toFixed(1)} ${st.ay.toFixed(1)}C${(st.ax + st.dir * 7).toFixed(1)} ${(st.ay + 3).toFixed(1)} ${(st.bx + wob).toFixed(1)} ${(st.ay + 14).toFixed(1)} ${st.bx.toFixed(1)} ${st.by.toFixed(1)}`);
          el2.style.strokeDasharray = `${(st.head - st.tail).toFixed(3)} 3`;
          el2.style.strokeDashoffset = `${(-st.tail).toFixed(3)}`;
        }
      }

      // the big glass
      const which = selRef.current;
      const h = holds(s.scrub, which, b);
      const target = h.now / h.cap;
      const before = s.xv;
      const hp = heroPress.current;
      if (hp) hp.x *= Math.exp(-5 * dt);
      const want = hp ? hp.x : 0;
      s.xv += ((want - s.x) * 260 - s.xv * 22) * dt;
      s.x += s.xv * dt;
      s.fv += ((target - s.f) * 52 - s.fv * 8) * dt;
      s.f += s.fv * dt;
      s.e = Math.max(still ? 0 : 0.42, s.e * Math.exp(-1.1 * dt) + Math.abs(s.fv) * dt * 6);
      s.tv += (-s.th * 62 - s.tv * 3.6 - ((s.xv - before) / dt) * 0.00042) * dt;
      s.th = clamp(s.th + s.tv * dt, -0.3, 0.3);
      const L = H_BOT - clamp(s.f, 0, 1.03) * H_FULL;
      const tan = Math.tan(s.th);
      const front: string[] = [];
      const back: string[] = [];
      for (let k = 0; k <= 30; k++) {
        const x = 82 + (229 * k) / 30;
        const rip = s.e * (1.5 * Math.sin(x * 0.043 + s.t * 2.2) + 0.9 * Math.sin(x * 0.085 - s.t * 1.7 + 1));
        const base = L + tan * (x - CX) + rip;
        const e = 9 * Math.sqrt(Math.max(0, 1 - ((x - CX) / 114.6) ** 2));
        front.push(`${x.toFixed(1)} ${(base + e).toFixed(1)}`);
        back.push(`${x.toFixed(1)} ${(base - e).toFixed(1)}`);
      }
      body.current?.setAttribute("d", `M${front.join("L")}L311 482L82 482Z`);
      top.current?.setAttribute("d", `M${back.join("L")}L${front.slice().reverse().join("L")}Z`);
      line.current?.setAttribute("d", `M${front.join("L")}`);
      heroG.current?.setAttribute("transform", `translate(${s.x.toFixed(2)} 0) rotate(${(s.x * 0.16).toFixed(2)} ${CX} 478)`);
      const paceT = (DAYS_IN - (s.scrub ?? TODAY)) / DAYS_IN;
      s.pace += (paceT - s.pace) * Math.min(1, dt * 9);
      const py = `translate(0 ${(H_BOT - s.pace * H_FULL).toFixed(1)})`;
      pace.current?.setAttribute("transform", py);
      pace2.current?.setAttribute("transform", py);
      // the number rides just under the surface; when the glass is nearly empty it floats above it
      const sunk = clamp(s.f, 0, 1) * H_FULL >= 138;
      const paceY = H_BOT - s.pace * H_FULL;
      let ny = sunk ? L + 32 : L - 112;
      if (sunk && paceY > ny - 8 && paceY < ny + 90 && paceY + 110 < H_BOT) ny = paceY + 14;
      if (!sunk && paceY > ny - 22 && paceY < ny + 96) ny = paceY - 124;
      s.numV += ((ny - s.numY) * 150 - s.numV * 17) * dt;
      s.numY = s.numY === 0 ? ny : s.numY + s.numV * dt;
      if (num.current) {
        num.current.style.transform = `translate(${(s.x * 1.1).toFixed(1)}px, ${s.numY.toFixed(1)}px) rotate(${(s.th * 26).toFixed(2)}deg)`;
        if (num.current.dataset.sunk !== String(sunk)) num.current.dataset.sunk = String(sunk);
      }
      for (let k = 0; k < 8; k++) {
        const ty = H_BOT - ((k % 4) + 1) * 0.25 * H_FULL;
        const tk = ticks.current[k];
        if (tk) tk.style.opacity = ty > s.numY - 8 && ty < s.numY + 94 ? "0" : "1";
      }
      for (let k = 0; k < s.bubbles.length; k++) {
        const q = s.bubbles[k];
        if (!still) q.y -= q.v * dt * (1 + s.e * 0.5);
        if (q.y < L + 12) {
          q.y = 452 - Math.random() * 12;
          q.x = 104 + Math.random() * 186;
          q.v = 13 + Math.random() * 22;
        }
        const c = bub.current[k];
        if (c) {
          c.setAttribute("cx", (q.x + Math.sin(s.t * 2.3 + q.ph) * 3).toFixed(1));
          c.setAttribute("cy", q.y.toFixed(1));
          c.style.opacity = still || q.y < L + 26 ? "0" : "1";
        }
      }
      // the day under your finger, with a tick as each one goes by
      const dn = s.scrub === null ? null : Math.round(s.scrub);
      if (dn !== shownDay) {
        if (dn !== null && shownDay !== null && heroPress.current) play({ f: 900 + dn * 40, d: 0.02, g: 0.03 }, false);
        shownDay = dn;
        setDay(dn);
      }
      if (seen) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      seen = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [choose, flush, holds, play, say]);

  const local = (e: { clientX: number; clientY: number }) => {
    const r = root.current?.getBoundingClientRect();
    const k = r && r.width ? r.width / W : 1;
    return { x: (e.clientX - (r?.left ?? 0)) / k, y: (e.clientY - (r?.top ?? 0)) / k };
  };
  // A real hand arrives: the demo lets go at once.
  const wake = () => {
    const s = sim.current;
    s.touched = performance.now();
    if (s.drag?.ghost) releaseRef.current(true);
    if (s.demo.picked) choose(null);
    if (!heroPress.current && s.demo.k === 3) s.scrub = null;
    s.demo = { k: 0, t: 0, picked: false };
    play({ f: 1, d: 0.001, g: 0.0001 });
  };

  const vDown = (i: number) => (e: RPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    press.current = { i, x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const vMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    const s = sim.current;
    if (!p) return;
    s.touched = performance.now();
    const q = local(e);
    if (!s.drag) {
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 7) return;
      const g = s.glasses[p.i];
      s.drag = { i: p.i, px: q.x, py: q.y, gx: clamp(q.x - g.x, -20, 20), gy: clamp(q.y - g.y, -40, 40), target: -1, to: -1, only: -1, rate: 12, moved: 0, ghost: false, glug: 0 };
      setCarry(p.i);
      play({ f: 520, to: 760, d: 0.04, g: 0.03 });
    }
    s.drag.px = q.x;
    s.drag.py = q.y;
  };
  const vUp = () => {
    const p = press.current;
    const s = sim.current;
    if (!p) return;
    press.current = null;
    s.touched = performance.now();
    if (s.drag && !s.drag.ghost) {
      releaseRef.current(false);
      play([{ f: 2100, d: 0.02, g: 0.03, noise: true }, { f: 190, to: 120, d: 0.05, g: 0.04 }]);
    } else {
      choose(sel === p.i ? null : p.i);
      play({ f: sel === p.i ? 520 : 660, to: sel === p.i ? 390 : 880, d: 0.05, g: 0.04 });
    }
  };
  const vKey = (i: number) => (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const j = i + (e.key === "ArrowRight" ? 1 : -1);
    if (j < 0 || j >= ENV.length) return;
    e.preventDefault();
    const b = bank.current;
    const amt = Math.min(10, b[i], ENV[j].budget - b[j]);
    if (amt <= 0) return;
    b[i] -= amt;
    b[j] += amt;
    flush();
    say({ kind: "moved", from: i, to: j, amt }, 5200);
    play({ f: 500, to: 760, d: 0.05, g: 0.04 });
  };
  const undo = () => {
    if (note.kind !== "moved") return;
    const b = bank.current;
    b[note.from] += note.amt;
    b[note.to] -= note.amt;
    flush();
    say({ kind: "idle" });
    play({ f: 760, to: 480, d: 0.05, g: 0.04 });
  };
  const spend = () => {
    const b = bank.current;
    let [who, amt, env] = SPENDS[spendN % SPENDS.length];
    if (sel !== null) env = sel;
    setSpendN((n) => n + 1);
    amt = Math.min(amt, b[env]);
    if (amt <= 0) return;
    b[env] -= amt;
    flush();
    const s = sim.current;
    s.e = Math.min(3, s.e + 1.4);
    s.glasses[env].tv += 2.4;
    say({ kind: "spent", who, amt, env }, 4200);
    play([{ f: 300, to: 170, d: 0.06, g: 0.05 }, { f: 1300, d: 0.02, g: 0.025, noise: true, at: 0.05 }]);
  };

  // the big glass: sideways is time
  const hDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    window.clearTimeout(backTimer.current);
    heroPress.current = { x: 0, at: e.clientX, from: sim.current.scrub ?? TODAY };
  };
  const hMove = (e: RPointerEvent<HTMLDivElement>) => {
    const p = heroPress.current;
    if (!p) return;
    const s = sim.current;
    s.touched = performance.now();
    const k = root.current ? root.current.getBoundingClientRect().width / W || 1 : 1;
    s.scrub = clamp(p.from + (e.clientX - p.at) / k / 20, 0, TODAY);
    p.x = clamp(p.x * 0.6 + (e.movementX / k) * 1.5, -18, 18);
  };
  const hUp = () => {
    if (!heroPress.current) return;
    heroPress.current = null;
    const s = sim.current;
    s.touched = performance.now();
    if (s.scrub !== null) s.scrub = Math.round(s.scrub);
    backTimer.current = window.setTimeout(() => {
      sim.current.scrub = null;
    }, 1500);
  };
  const hKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const s = sim.current;
    const cur = Math.round(s.scrub ?? TODAY);
    s.scrub = e.key === "Home" ? 1 : e.key === "End" ? TODAY : clamp(cur + (e.key === "ArrowRight" ? 1 : -1), 0, TODAY);
    s.touched = performance.now();
    window.clearTimeout(backTimer.current);
    backTimer.current = window.setTimeout(() => {
      sim.current.scrub = null;
    }, 2600);
    play({ f: 900 + s.scrub * 40, d: 0.02, g: 0.03 });
  };

  const h = holds(day, sel, left);
  const [big, cents] = money(h.now);
  const total = left.reduce((a, v) => a + v, 0);
  const daysLeft = DAYS_IN - TODAY;
  const ahead = total - (BUDGET * daysLeft) / DAYS_IN;
  const scale = [0.25, 0.5, 0.75, 1].map((k) => ({ k, label: money(h.cap * k)[0] }));
  const order = ENV.map((_, i) => i).sort((a, b) => (a === carry ? 1 : 0) - (b === carry ? 1 : 0));
  const title = day !== null && day !== TODAY ? (day === 0 ? "Start of the month" : `${WEEK[(day - 1) % 7]} ${day} Nov`) : sel !== null ? ENV[sel].name : "Left this month";
  const cur = currency;

  const marks = (cls: string, ref: typeof pace, copy: number) => (
    <g className={cls}>
      {scale.map((m, k) => (
        <g key={m.k} transform={`translate(0 ${H_BOT - m.k * H_FULL})`}>
          <path d="M291 0h11" />
          <text ref={(n) => void (ticks.current[copy * 4 + k] = n)} x="286" y="3.6" textAnchor="end">{m.label}</text>
        </g>
      ))}
      <g ref={ref} transform={`translate(0 ${H_BOT - ((DAYS_IN - TODAY) / DAYS_IN) * H_FULL})`}>
        <path d="M95 0H282" className="pk-pace" />
        <text x="97" y="13">even pace</text>
      </g>
    </g>
  );

  return (
    <div ref={root} className="pk-root" style={{ "--pk-tone": tone } as CSSProperties} onPointerDownCapture={wake}>
      <style>{css}</style>
      <StatusBar />

      <header className="pk-top">
        <button type="button" className="pk-month" aria-label="November, change month" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          November
          <svg viewBox="0 0 12 12" aria-hidden><path d="m2.5 4.5 3.5 3.5 3.5-3.5" /></svg>
        </button>
        <div className="pk-glass pk-daypill" aria-label={`Day ${TODAY} of ${DAYS_IN}`}>
          <svg viewBox="0 0 20 20" aria-hidden>
            <circle cx="10" cy="10" r="7.5" className="pk-ring-bg" />
            <circle cx="10" cy="10" r="7.5" className="pk-ring" pathLength={DAYS_IN} strokeDasharray={`${TODAY} ${DAYS_IN}`} />
          </svg>
          {daysLeft} days to go
        </div>
      </header>

      <p className="pk-title" aria-live="polite"><span key={title}>{title}</span></p>

      <svg className="pk-scene" viewBox={`0 0 ${W} 852`} width={W} height={852} aria-hidden>
        <defs>
          <linearGradient id={`${uid}-liq`} gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="470">
            <stop offset="0" className="pk-s1" />
            <stop offset=".55" className="pk-s2" />
            <stop offset="1" className="pk-s3" />
          </linearGradient>
          <linearGradient id={`${uid}-vliq`} gradientUnits="userSpaceOnUse" x1="0" y1="-44" x2="0" y2="50">
            <stop offset="0" className="pk-s1" />
            <stop offset=".6" className="pk-s2" />
            <stop offset="1" className="pk-s3" />
          </linearGradient>
          <linearGradient id={`${uid}-round`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#000" stopOpacity=".26" />
            <stop offset=".16" stopColor="#000" stopOpacity="0" />
            <stop offset=".3" stopColor="#fff" stopOpacity=".16" />
            <stop offset=".46" stopColor="#fff" stopOpacity="0" />
            <stop offset=".84" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity=".3" />
          </linearGradient>
          <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#8f9db3" stopOpacity=".34" />
            <stop offset=".06" stopColor="#fff" stopOpacity=".75" />
            <stop offset=".2" stopColor="#fff" stopOpacity=".16" />
            <stop offset=".78" stopColor="#fff" stopOpacity=".1" />
            <stop offset=".94" stopColor="#fff" stopOpacity=".6" />
            <stop offset="1" stopColor="#8f9db3" stopOpacity=".38" />
          </linearGradient>
          <linearGradient id={`${uid}-streak`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`${uid}-shadow`}>
            <stop offset="0" stopColor="#1b2434" stopOpacity=".34" />
            <stop offset=".6" stopColor="#1b2434" stopOpacity=".1" />
            <stop offset="1" stopColor="#1b2434" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${uid}-caustic`}>
            <stop offset="0" className="pk-c1" />
            <stop offset="1" className="pk-c2" />
          </radialGradient>
          <radialGradient id={`${uid}-glow`}>
            <stop offset="0" stopColor="#fff" stopOpacity=".3" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <clipPath id={`${uid}-cav`}>
            <path d="M85 140 L91 428 Q93 464 132 464 L261 464 Q300 464 302 428 L308 140 Z" />
          </clipPath>
          <clipPath id={`${uid}-in`}>
            <path ref={body} d="" />
          </clipPath>
        </defs>

        {/* the big glass: its shadow and the light it throws, then glass, liquid, glass */}
        <ellipse cx="204" cy="486" rx="168" ry="26" fill={`url(#${uid}-caustic)`} />
        <ellipse cx={CX} cy="479" rx="124" ry="11" fill={`url(#${uid}-shadow)`} />
        <g ref={heroG}>
          <path d="M78 148 L84 430 Q86 478 134 478 L259 478 Q307 478 309 430 L315 148 Z" fill={`url(#${uid}-glass)`} />
          {marks("pk-marks", pace, 0)}
          <g clipPath={`url(#${uid}-cav)`}>
            <g clipPath={`url(#${uid}-in)`}>
              <rect x="78" y="130" width="240" height="360" fill={`url(#${uid}-liq)`} />
              <ellipse cx="150" cy="330" rx="70" ry="110" fill={`url(#${uid}-glow)`} className="pk-drift" />
              <ellipse cx="262" cy="400" rx="54" ry="80" fill={`url(#${uid}-glow)`} className="pk-drift pk-drift-b" />
              {sim.current.bubbles.map((q, i) => (
                <circle key={i} ref={(n) => void (bub.current[i] = n)} cx={q.x} cy={q.y} r={q.r} className="pk-bubble" />
              ))}
              <rect x="78" y="130" width="240" height="360" fill={`url(#${uid}-round)`} />
            </g>
            <path ref={top} d="" className="pk-top-face" />
            <path ref={line} d="" className="pk-meniscus" />
            <g clipPath={`url(#${uid}-in)`}>{marks("pk-marks pk-marks-in", pace2, 1)}</g>
          </g>
          <path d="M91 428 Q93 464 132 464 L261 464 Q300 464 302 428 L303 440 Q300 473 261 473 L132 473 Q93 473 90 440 Z" className="pk-base" />
          <rect x="97" y="170" width="7" height="262" rx="3.5" fill={`url(#${uid}-streak)`} opacity=".8" />
          <rect x="109" y="186" width="2.5" height="150" rx="1.25" fill={`url(#${uid}-streak)`} opacity=".5" />
          <rect x="291" y="176" width="3" height="200" rx="1.5" fill={`url(#${uid}-streak)`} opacity=".42" />
          <path d="M78 148 L84 430 Q86 478 134 478 L259 478 Q307 478 309 430 L315 148" className="pk-edge" />
          <ellipse cx={CX} cy="148" rx="118.5" ry="9.5" className="pk-rim" />
          <ellipse cx={CX} cy="148.6" rx="111.5" ry="7.2" className="pk-rim-in" />
        </g>

        {/* the stream, behind the glass that pours it */}
        <path ref={stream} d="" pathLength={1} className="pk-stream" style={{ opacity: 0 }} />
        <path ref={stream2} d="" pathLength={1} className="pk-stream pk-stream-hi" style={{ opacity: 0 }} />

        {HOME.map((p, i) => (
          <ellipse key={i} ref={(n) => void (vsh.current[i] = n)} cx={p.x} cy={p.y + 51} rx="24" ry="4.6" fill={`url(#${uid}-shadow)`} />
        ))}
        {order.map((i) => (
          <g key={i} ref={(n) => void (vg.current[i] = n)} transform={`translate(${HOME[i].x} ${HOME[i].y})`} className="pk-vial" data-on={sel === i}>
            <path d="M-25 -52 L-25 30 Q-25 52 -3 52 L3 52 Q25 52 25 30 L25 -52 Z" fill={`url(#${uid}-glass)`} />
            <path ref={(n) => void (vl.current[i] = n)} d="" fill={`url(#${uid}-vliq)`} />
            <clipPath id={`${uid}-v${i}`}><path ref={(n) => void (vc.current[i] = n)} d="" /></clipPath>
            <path d="M-21 -52 L-21 29 Q-21 48 -2 48 L2 48 Q21 48 21 29 L21 -52 Z" fill={`url(#${uid}-round)`} clipPath={`url(#${uid}-v${i})`} />
            <ellipse ref={(n) => void (vs.current[i] = n)} rx="20" ry="2.6" className="pk-top-face" />
            <rect x="-17.5" y="-42" width="3.4" height="74" rx="1.7" fill={`url(#${uid}-streak)`} opacity=".8" />
            <path d="M-25 -52 L-25 30 Q-25 52 -3 52 L3 52 Q25 52 25 30 L25 -52" className="pk-edge" />
            <ellipse cx="0" cy="-52" rx="25" ry="3.4" className="pk-rim" />
          </g>
        ))}
      </svg>

      <div ref={num} className="pk-num" data-sunk="true" data-long={big.length > 4} style={{ transform: `translate(0px, ${(H_BOT - (HIST[TODAY] / BUDGET) * H_FULL + 32).toFixed(1)}px)` }} aria-hidden>
        <p className="pk-amt">
          <i>{cur}</i>
          <Roll text={big} />
          <small><Roll text={`.${cents}`} /></small>
        </p>
        <p className="pk-of">of {cur}{money(h.cap)[0]} · {Math.round((h.now / h.cap) * 100)}%</p>
      </div>

      <div
        className="pk-hero"
        role="slider"
        tabIndex={0}
        aria-label="The month, day by day"
        aria-valuemin={0}
        aria-valuemax={TODAY}
        aria-valuenow={day ?? TODAY}
        aria-valuetext={`${title}: ${cur}${big}.${cents} left of ${cur}${money(h.cap)[0]}`}
        onPointerDown={hDown}
        onPointerMove={hMove}
        onPointerUp={hUp}
        onPointerCancel={hUp}
        onKeyDown={hKey}
      />

      <div className="pk-note" aria-live="polite" data-hide={carry !== null}>
        {day !== null && day !== TODAY && day > 0 ? (
          <p key={`d${day}`}><b>{BIG[day][0]}</b> −{cur}{BIG[day][1].toFixed(2)}<span> · the day's biggest</span></p>
        ) : note.kind === "pour" ? (
          <p key="pour"><b>{cur}{note.amt.toFixed(2)}</b><span> {ENV[note.from].name} → {ENV[note.to].name}</span></p>
        ) : note.kind === "moved" ? (
          <p key="moved">
            <b>{cur}{note.amt.toFixed(2)}</b><span> moved to {ENV[note.to].name}</span>
            <button type="button" className="pk-undo" onClick={undo}>Undo</button>
          </p>
        ) : note.kind === "spent" ? (
          <p key={`s${spendN}`}><b>{note.who}</b> −{cur}{note.amt.toFixed(2)}<span> · {ENV[note.env].name}</span></p>
        ) : (
          <p key="idle"><b>{cur}{(total / daysLeft).toFixed(2)}</b><span> a day until 1 Dec · </span>{cur}{Math.abs(ahead).toFixed(2)}<span> {ahead >= 0 ? "ahead" : "behind"}</span></p>
        )}
      </div>

      <div className="pk-vials">
        {ENV.map((e, i) => {
          const [a, c] = money(left[i]);
          return (
            <button
              key={e.name}
              type="button"
              className="pk-env"
              style={{ left: HOME[i].x - 35 }}
              aria-pressed={sel === i}
              aria-label={`${e.name}: ${cur}${a}.${c} left of ${cur}${e.budget}. Enter to show it, arrows to pour 10 into the next envelope`}
              data-carry={carry === i}
              onPointerDown={vDown(i)}
              onPointerMove={vMove}
              onPointerUp={vUp}
              onPointerCancel={vUp}
              onKeyDown={vKey(i)}
              onClick={(ev) => {
                if (ev.detail === 0) {
                  choose(sel === i ? null : i);
                  play({ f: 660, to: 880, d: 0.05, g: 0.04 });
                }
              }}
            >
              <span className="pk-env-name">{e.name}</span>
              <span className="pk-env-amt">{cur}{a}<small>.{c}</small></span>
            </button>
          );
        })}
      </div>
      <p className="pk-hint">Hold one over another to pour</p>

      <nav className="pk-bar" aria-label="Pocket">
        <div className="pk-glass pk-tabs">
          {(["Pocket", "Activity", "Goals"] as const).map((t, i) => (
            <button key={t} type="button" className="pk-tab" aria-current={i === 0 ? "page" : undefined} onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
              <svg viewBox="0 0 24 24" aria-hidden>
                {i === 0 ? (
                  <>
                    <path d="M6 4.5h12l-.9 12.2a3 3 0 0 1-3 2.8H9.9a3 3 0 0 1-3-2.8Z" />
                    <path d="M6.6 11.5c1.8-1.2 3.6 1.2 5.4 0s3.6 1.2 5.4 0" />
                  </>
                ) : i === 1 ? (
                  <path d="M4.5 7h15M4.5 12h15M4.5 17h9" />
                ) : (
                  <>
                    <circle cx="12" cy="12" r="8" />
                    <circle cx="12" cy="12" r="3.2" />
                  </>
                )}
              </svg>
              <span>{t}</span>
            </button>
          ))}
        </div>
        <button type="button" className="pk-glass pk-add" aria-label="Log a spend" onClick={spend}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M12 5v14M5 12h14" /></svg>
        </button>
      </nav>

      <div className="pk-home" aria-hidden />
    </div>
  );
}

// Digits that roll to the next value instead of swapping. Keyed from the right, so 995 → 1,002 keeps its columns.
function Roll({ text }: { text: string }) {
  const chars = text.split("");
  return (
    <span className="pk-roll">
      {chars.map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={chars.length - i} className="pk-col">
            <span className="pk-reel" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={chars.length - i} className="pk-sep">{ch}</span>
        ),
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
    [enabled],
  );
}

function StatusBar() {
  return (
    <div className="pk-status" aria-hidden>
      <span className="pk-clock">9:41</span>
      <span className="pk-sys">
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
          <rect x="2" y="2" width="18" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.pk-root {
  --pk-ink: #12151a;
  --pk-ink2: #636b77;
  --pk-ink3: #98a0ac;
  --pk-spring: cubic-bezier(.3,1.35,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(130% 62% at 50% 36%, #fbfcfd 0%, #eef0f3 55%, #e1e5ea 100%); color: var(--pk-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.pk-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.pk-root button:focus-visible, .pk-hero:focus-visible { outline: 2px solid var(--pk-tone); outline-offset: 3px; }
.pk-root p { margin: 0; }

.pk-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.pk-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.pk-sys { display: flex; gap: 6px; align-items: center; }
.pk-sys svg { fill: currentColor; display: block; }

.pk-glass {
  background: linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.5));
  -webkit-backdrop-filter: blur(20px) saturate(1.8); backdrop-filter: blur(20px) saturate(1.8);
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.9), inset 0 1.5px 0 #fff, inset 0 -1px 0 rgba(20,30,50,.05), 0 1px 1px rgba(20,30,50,.06), 0 14px 30px -14px rgba(20,30,50,.3);
}
.pk-top { position: absolute; top: 60px; left: 20px; right: 16px; height: 44px; display: flex; align-items: center; justify-content: space-between; z-index: 4; }
.pk-month { display: inline-flex !important; align-items: center; gap: 6px; height: 44px; font-size: 22px !important; font-weight: 700 !important; letter-spacing: -.02em; }
.pk-month svg { width: 13px; height: 13px; fill: none; stroke: var(--pk-ink2); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; margin-top: 2px; }
.pk-daypill { height: 36px; border-radius: 18px; padding: 0 14px 0 9px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; }
.pk-daypill svg { width: 20px; height: 20px; transform: rotate(-90deg); }
.pk-ring-bg { fill: none; stroke: rgba(20,30,50,.12); stroke-width: 3; }
.pk-ring { fill: none; stroke: var(--pk-ink); stroke-width: 3; stroke-linecap: round; }

.pk-title { position: absolute; top: 112px; left: 0; right: 0; text-align: center; font-size: 15px; font-weight: 600; color: var(--pk-ink2); height: 20px; z-index: 2; pointer-events: none; }
.pk-title span { display: inline-block; animation: pk-in .45s var(--pk-spring) both; }
@keyframes pk-in { from { opacity: 0; transform: translateY(7px) scale(.96); } }

.pk-scene { position: absolute; inset: 0; display: block; pointer-events: none; overflow: visible; }
.pk-s1 { stop-color: color-mix(in oklab, var(--pk-tone) 74%, #fff); }
.pk-s2 { stop-color: var(--pk-tone); }
.pk-s3 { stop-color: color-mix(in oklab, var(--pk-tone) 70%, #14081e); }
.pk-c1 { stop-color: var(--pk-tone); stop-opacity: .34; }
.pk-c2 { stop-color: var(--pk-tone); stop-opacity: 0; }
.pk-top-face { fill: color-mix(in oklab, var(--pk-tone) 58%, #fff); }
.pk-meniscus { fill: none; stroke: rgba(255,255,255,.75); stroke-width: 1.4; stroke-linecap: round; }
.pk-bubble { fill: rgba(255,255,255,.22); stroke: rgba(255,255,255,.6); stroke-width: .7; transition: opacity .3s; }
.pk-drift { animation: pk-drift 9s ease-in-out infinite alternate; }
.pk-drift-b { animation-duration: 12s; animation-direction: alternate-reverse; }
@keyframes pk-drift { from { transform: translate(-14px, 10px); } to { transform: translate(22px, -16px); } }
.pk-edge { fill: none; stroke: rgba(108,122,145,.5); stroke-width: 1; }
.pk-base { fill: rgba(255,255,255,.5); stroke: rgba(255,255,255,.9); stroke-width: .8; }
.pk-rim { fill: rgba(255,255,255,.26); stroke: #fff; stroke-width: 1.6; filter: drop-shadow(0 .6px 0 rgba(108,122,145,.55)); }
.pk-rim-in { fill: none; stroke: rgba(108,122,145,.3); stroke-width: 1; }
.pk-marks path { stroke: rgba(18,21,26,.3); stroke-width: 1.2; stroke-linecap: round; fill: none; }
.pk-marks text { fill: rgba(18,21,26,.42); font-size: 10.5px; font-weight: 600; font-variant-numeric: tabular-nums; letter-spacing: .01em; transition: opacity .25s; }
.pk-marks .pk-pace { stroke-dasharray: 1 6; stroke-width: 1.6; }
.pk-marks-in path { stroke: rgba(255,255,255,.75); }
.pk-marks-in text { fill: rgba(255,255,255,.85); }
.pk-stream { fill: none; stroke: var(--pk-tone); stroke-width: 5; stroke-linecap: round; }
.pk-stream-hi { stroke: rgba(255,255,255,.45); stroke-width: 1.3; transform: translateX(-1px); }
.pk-vial { transition: filter .3s; }

.pk-num { position: absolute; top: 0; left: 96px; width: 201px; z-index: 2; pointer-events: none; text-align: center; color: #fff; transition: color .35s ease; will-change: transform; }
.pk-num[data-sunk="false"] { color: var(--pk-ink); }
.pk-amt { font-size: 58px; font-weight: 700; letter-spacing: -.04em; line-height: 1; display: flex; justify-content: center; align-items: flex-start; font-variant-numeric: tabular-nums; }
.pk-amt i { font-style: normal; font-size: 30px; font-weight: 600; margin: 6px 3px 0 0; letter-spacing: 0; opacity: .9; }
.pk-amt small { font-size: 26px; font-weight: 650; letter-spacing: -.02em; margin: 5px 0 0 1px; opacity: .82; }
.pk-num[data-long="true"] .pk-amt { font-size: 47px; }
.pk-num[data-long="true"] .pk-amt i { font-size: 25px; margin-top: 5px; }
.pk-num[data-long="true"] .pk-amt small { font-size: 22px; margin-top: 4px; }
.pk-of { margin-top: 7px !important; font-size: 14px; font-weight: 600; opacity: .82; font-variant-numeric: tabular-nums; }
.pk-roll { display: inline-flex; font-variant-numeric: tabular-nums; line-height: 1; }
.pk-col { display: inline-block; height: 1em; overflow: hidden; animation: pk-col .4s var(--pk-spring) both; }
@keyframes pk-col { from { opacity: 0; max-width: 0; } to { opacity: 1; max-width: 1em; } }
.pk-reel { display: flex; flex-direction: column; transition: transform .55s cubic-bezier(.2,1.15,.35,1); will-change: transform; }
.pk-reel > span { height: 1em; line-height: 1; display: block; text-align: center; }
.pk-sep { display: inline-block; line-height: 1; }

.pk-hero { position: absolute; left: 70px; top: 140px; width: 253px; height: 346px; z-index: 3; touch-action: pan-y; cursor: ew-resize; border-radius: 24px 24px 60px 60px; }

.pk-note { position: absolute; top: 497px; left: 16px; right: 16px; height: 24px; z-index: 4; text-align: center; font-size: 14px; color: var(--pk-ink2); font-variant-numeric: tabular-nums; }
.pk-note[data-hide="true"] { opacity: 0; transform: translateY(-4px); }
.pk-note { transition: opacity .2s, transform .3s var(--pk-spring); }
.pk-note p { display: inline-flex; align-items: center; justify-content: center; white-space: pre; animation: pk-in .4s var(--pk-spring) both; height: 24px; }
.pk-note b { font-weight: 650; color: var(--pk-ink); display: inline-flex; }
.pk-undo { margin-left: 10px !important; height: 24px; padding: 0 10px !important; border-radius: 12px; background: var(--pk-ink) !important; color: #fff !important; font-size: 12.5px !important; font-weight: 650 !important; }

.pk-vials { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
.pk-env { position: absolute; top: 536px; width: 70px; height: 156px; pointer-events: auto; touch-action: none; display: flex !important; flex-direction: column; align-items: center; justify-content: flex-end; gap: 1px; border-radius: 18px; cursor: grab; }
.pk-env:active { cursor: grabbing; }
.pk-env-name { font-size: 11.5px; font-weight: 500; color: var(--pk-ink2); white-space: nowrap; transition: color .25s; }
.pk-env-amt { font-size: 14px; font-weight: 650; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.pk-env-amt small { font-size: 11px; font-weight: 600; color: var(--pk-ink2); }
.pk-env::after { content: ""; position: absolute; left: 50%; bottom: -8px; width: 5px; height: 5px; margin-left: -2.5px; border-radius: 50%; background: var(--pk-tone); transform: scale(0); transition: transform .4s var(--pk-spring); }
.pk-env[aria-pressed="true"]::after { transform: scale(1); }
.pk-env[aria-pressed="true"] .pk-env-name { color: var(--pk-ink); font-weight: 650; }
.pk-hint { position: absolute; top: 716px; left: 0; right: 0; text-align: center; font-size: 12.5px; color: var(--pk-ink3); font-weight: 500; }

.pk-bar { position: absolute; left: 14px; right: 14px; bottom: 28px; height: 60px; display: flex; gap: 8px; z-index: 5; }
.pk-tabs { flex: 1; border-radius: 30px; display: grid; grid-template-columns: repeat(3, 1fr); padding: 4px; }
.pk-tab { border-radius: 26px; display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: var(--pk-ink2) !important; transition: transform .3s var(--pk-spring); }
.pk-tab:active, .pk-add:active { transform: scale(.93); }
.pk-tab svg { width: 23px; height: 23px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.pk-tab span { font-size: 10.5px; font-weight: 600; }
.pk-tab[aria-current="page"] { background: rgba(20,30,50,.07); color: var(--pk-ink) !important; }
.pk-tab[aria-current="page"] svg path:first-child { fill: color-mix(in oklab, var(--pk-tone) 100%, transparent); stroke: var(--pk-tone); }
.pk-tab[aria-current="page"] svg path:last-child { stroke: #fff; }
.pk-add { width: 60px; height: 60px; border-radius: 50%; display: grid !important; place-items: center; transition: transform .3s var(--pk-spring); }
.pk-add svg { width: 24px; height: 24px; fill: none; stroke: var(--pk-ink); stroke-width: 2; stroke-linecap: round; }

.pk-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #12151a; z-index: 9; pointer-events: none; }

@media (prefers-reduced-motion: reduce) {
  .pk-drift, .pk-title span, .pk-note p, .pk-col { animation: none; }
  .pk-reel { transition: none; }
}
`;
