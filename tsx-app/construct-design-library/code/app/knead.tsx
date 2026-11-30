"use client";
// Construct Design · knead. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=knead

/**
 * KNEAD · iPhone app screen (Finance)
 *
 * A month's budget you build with your hands. Every pot of money is a soft
 * piece of dough with its own shape: needs are one colour, wants another,
 * later a third, and a piece is as big as what you put in it.
 *
 *   drag a pot in     from the row at the bottom onto the dotted canvas (or
 *                     tap it and it hops in). Near another piece it is pulled
 *                     in and they fuse: same kind into one mass, different
 *                     kinds along a thin seam
 *   move them         pieces stretch a neck as you pull one away, snap back
 *                     together when you let go nearby, and push each other
 *                     out of the way. Drag one back down to take it out
 *   tap a pot         and two round buttons feed it or thin it; it swells or
 *                     shrinks, and its neighbours make room
 *   the numbers       the total, what is still loose and the three shares
 *                     roll to their new values on every change
 *   the round tick    sets the plan: everything draws together into one
 *                     lump and holds
 *
 * The dough is metaballs, drawn in SVG: a field is sampled on a grid and each
 * kind's outline traced (marching squares) into a path, every frame.
 *
 * One file, React only; Parkinsans from Google Fonts; no pictures.
 *
 *   <Knead />
 *   <Knead tone="#ffd23f" income={5200} />
 *
 * Props
 *   tone     the colour of the needs (the biggest mass)              "#e6ff4a"
 *   income   what comes in this month, in euros                      4200
 *   sound    a pop on pick-up, a blup when pieces fuse, a tick per
 *            step, four notes when the plan is set                    true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to a pot. Enter puts it in (or selects it), the arrows move
 * it, + and − feed and thin it, Backspace takes it out. Tab to the tick, Enter.
 * Reduced motion: no breathing and no wobble; pieces still follow the finger.
 * After the plan is set the screen opens again by itself (see DEMO below) so
 * the next visitor can build: remove that timer in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  income?: number;
  sound?: boolean;
};

const W = 393;
const XMIN = 8, XMAX = 385, YMIN = 258, YMAX = 644; // the canvas
const TRAY = 652; // below this line a pot is out of the plan
const SLOT_Y = 714;
const KINDS = ["needs", "wants", "later"] as const;
const COLOURS = ["var(--kn-tone)", "#5b7dff", "#f4f4f1"];

// Each pot: its kind, what is in it, where it starts (null = waiting in the row) and its lobes (x, y, radius).
const POTS: { name: string; kind: 0 | 1 | 2; amount: number; at: [number, number] | null; lobes: [number, number, number][] }[] = [
  { name: "rent", kind: 0, amount: 1150, at: [122, 376], lobes: [[-36, -32, 42], [-38, 22, 40], [8, 36, 40], [48, 28, 36]] },
  { name: "tax pot", kind: 0, amount: 640, at: [262, 344], lobes: [[0, -26, 36], [-28, 20, 36], [28, 20, 36]] },
  { name: "groceries", kind: 0, amount: 380, at: [258, 454], lobes: [[-24, -6, 32], [24, 8, 30]] },
  { name: "savings", kind: 2, amount: 500, at: [140, 514], lobes: [[-8, 6, 46], [36, -34, 22]] },
  { name: "eating out", kind: 1, amount: 220, at: [276, 536], lobes: [[-22, 0, 25], [22, 0, 25]] },
  { name: "travel", kind: 1, amount: 300, at: null, lobes: [[-25, 19, 25], [2, -2, 25], [27, -23, 23]] },
  { name: "gifts", kind: 1, amount: 180, at: null, lobes: [[-11, 4, 25], [17, -10, 19]] },
  { name: "cushion", kind: 2, amount: 250, at: null, lobes: [[-15, -15, 21], [15, -15, 21], [-15, 15, 21], [15, 15, 21]] },
];
const NP = POTS.length;
const NL = POTS.reduce((n, p) => n + p.lobes.length, 0);
const DIGITS = "0123456789".split("");

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const money = (n: number) => Math.round(n).toLocaleString("en-US");
const stepOf = (n: number) => (n < 300 ? 10 : n < 800 ? 20 : 50);

/* ------------------------------------------------------------ the dough --
   Metaball outlines as SVG paths. Each lobe adds r⁴/d⁴ to its group's field.
   A point belongs to a group when the fields together pass 1 (it is inside
   the dough) and that group's field beats every other group's by SEAM (which
   leaves a hairline between kinds). The field is sampled on a grid that fits
   the group, the skin is found on every grid edge (marching squares), the
   crossings are chained into loops and smoothed. */
const GX = 132;
const GY = 136;
const SEAM = 1.3;
type Grid = { f: Float32Array; ex: Float32Array; ey: Float32Array; la: Int32Array; lb: Int32Array; seen: Uint8Array; used: Int32Array; sums: Float64Array; near: Int32Array };
const makeGrid = (): Grid => {
  const n = GX * GY;
  return { f: new Float32Array(n), ex: new Float32Array(n * 2), ey: new Float32Array(n * 2), la: new Int32Array(n * 2).fill(-1), lb: new Int32Array(n * 2).fill(-1), seen: new Uint8Array(n * 2), used: new Int32Array(n * 2), sums: new Float64Array(16), near: new Int32Array(64) };
};
// which grid edges a cell's skin joins, for each of the 16 corner patterns (0 top, 1 right, 2 bottom, 3 left)
const CASES: number[][] = [[], [3, 2], [2, 1], [3, 1], [0, 1], [3, 0, 2, 1], [0, 2], [3, 0], [3, 0], [0, 2], [0, 1, 3, 2], [0, 1], [3, 1], [2, 1], [3, 2], []];

// lobes: x, y, r, group (four numbers each)
function regionPath(g: Grid, lobes: Float32Array, count: number, group: number, minCell: number): string {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (let i = 0; i < count; i++) {
    if (lobes[i * 4 + 3] !== group || lobes[i * 4 + 2] < 0.5) continue;
    const x = lobes[i * 4], y = lobes[i * 4 + 1], r = lobes[i * 4 + 2] * 1.5 + 6;
    if (x - r < x0) x0 = x - r;
    if (y - r < y0) y0 = y - r;
    if (x + r > x1) x1 = x + r;
    if (y + r > y1) y1 = y + r;
  }
  if (x1 - x0 < 2 || y1 - y0 < 2) return "";
  const cell = Math.max(minCell, (x1 - x0) / (GX - 2), (y1 - y0) / (GY - 2));
  const nx = Math.min(GX, Math.ceil((x1 - x0) / cell) + 1), ny = Math.min(GY, Math.ceil((y1 - y0) / cell) + 1);
  const { f, ex, ey, la, lb, seen, used, sums, near } = g;
  // only the lobes that can be felt inside this box
  let nNear = 0;
  for (let i = 0; i < count && nNear < 64; i++) {
    const r = lobes[i * 4 + 2], reach = r * 3.4;
    if (r < 0.5 || lobes[i * 4] + reach < x0 || lobes[i * 4] - reach > x1 || lobes[i * 4 + 1] + reach < y0 || lobes[i * 4 + 1] - reach > y1) continue;
    near[nNear++] = i;
  }
  for (let j = 0; j < ny; j++) {
    const py = y0 + j * cell;
    for (let i = 0; i < nx; i++) {
      const px = x0 + i * cell;
      sums.fill(0);
      for (let k = 0; k < nNear; k++) {
        const o = near[k] * 4, r = lobes[o + 2];
        const dx = px - lobes[o], dy = py - lobes[o + 1];
        const q = (r * r) / Math.max(1, dx * dx + dy * dy);
        sums[lobes[o + 3]] += q * q;
      }
      let total = 0, other = 0;
      for (let k = 0; k < 16; k++) {
        total += sums[k];
        if (k !== group && sums[k] > other) other = sums[k];
      }
      // 1 − field^(−¼) is 1 − d/r for a single lobe: straight enough to interpolate along a grid edge
      let v = 1 - 1 / Math.sqrt(Math.sqrt(Math.max(1e-4, total)));
      if (other > 0) {
        const w = 1 - Math.sqrt(Math.sqrt((other * SEAM) / Math.max(1e-6, sums[group])));
        if (w < v) v = w;
      }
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

type Piece = {
  x: number; y: number; vx: number; vy: number; pvx: number; pvy: number;
  sc: number; scv: number; placed: boolean; held: boolean; fly: boolean; tx: number; ty: number;
  jx: number[]; jy: number[]; jvx: number[]; jvy: number[]; jr: number; jrv: number;
  ext: number; ax: number; ay: number; fx: number; fy: number;
};
const slotX = (k: number, n: number) => 48 + k * (n > 3 ? 198 / (n - 1) : 66);

export default function Knead({ tone = "#e6ff4a", income = 4200, sound = true }: Props) {
  const [amounts, setAmounts] = useState(() => POTS.map((p) => p.amount));
  const [inPlan, setInPlan] = useState(() => POTS.map((p) => p.at !== null));
  const [sel, setSel] = useState(-1);
  const [drag, setDrag] = useState(-1);
  const [phase, setPhase] = useState<"edit" | "set">("edit");
  const [nope, setNope] = useState(0);
  const play = useSound(sound);

  const root = useRef<HTMLDivElement>(null);
  const kindEls = useRef<(SVGPathElement | null)[]>([]);
  const miniEls = useRef<(SVGPathElement | null)[]>([]);
  const labelEls = useRef<(HTMLButtonElement | null)[]>([]);
  const stepEl = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const S = useRef({
    amounts: POTS.map((p) => p.amount), sel: -1, phase: "edit" as "edit" | "set", settle: 0, visible: true, sig: "", lastFuse: 0,
    P: [] as Piece[],
    press: null as null | { i: number; x: number; y: number; gx: number; gy: number; moved: boolean; fromTray: boolean },
    sync: (_flags: boolean[]) => {}, fused: () => {},
  }).current;
  S.sel = sel;

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  S.sync = (flags) => setInPlan(flags);
  S.fused = () => {
    const now = performance.now();
    if (now - S.lastFuse < 140) return;
    S.lastFuse = now;
    play([{ f: 290, to: 160, d: 0.055, g: 0.05 }, { f: 880, d: 0.02, g: 0.02, at: 0.03 }], false);
  };

  /* ------------------------------------------------ everything that moves */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grid = makeGrid();
    const lobes = new Float32Array(NL * 4);
    const P: Piece[] = POTS.map((p, i) => {
      const ext = Math.max(...p.lobes.map(([x, y, r]) => Math.hypot(x, y) + r));
      let ax = 0, ay = 0, w = 0;
      p.lobes.forEach(([x, y, r]) => {
        ax += x * r * r;
        ay += y * r * r;
        w += r * r;
      });
      const waiting = POTS.slice(0, i).filter((q) => !q.at).length;
      return {
        x: p.at ? p.at[0] : slotX(waiting, 3), y: p.at ? p.at[1] : SLOT_Y, vx: 0, vy: 0, pvx: 0, pvy: 0,
        sc: p.at ? 1 : 22 / ext, scv: 0, placed: !!p.at, held: false, fly: false, tx: 0, ty: 0,
        jx: p.lobes.map(() => 0), jy: p.lobes.map(() => 0), jvx: p.lobes.map(() => 0), jvy: p.lobes.map(() => 0), jr: 0, jrv: 0,
        ext, ax: ax / w, ay: ay / w, fx: 0, fy: 0,
      };
    });
    S.P = P;
    let contacts = new Set<number>(), quiet = true, t = 0, raf = 0, prev = 0, hop = 2.6;

    const physics = (dt: number) => {
      for (let i = 0; i < NP; i++) P[i].fx = P[i].fy = 0;
      const now = new Set<number>();
      let cx = 0, cy = 0, cn = 0;
      for (let i = 0; i < NP; i++) {
        const a = P[i];
        if (!a.placed || a.held || a.fly) continue;
        cx += a.x;
        cy += a.y;
        cn++;
        for (let j = i + 1; j < NP; j++) {
          const b = P[j];
          if (!b.placed || b.held || b.fly) continue;
          let gapMin = 1e9, nx = 0, ny = 0, over = false;
          for (const [ox, oy, or] of POTS[i].lobes)
            for (const [qx, qy, qr] of POTS[j].lobes) {
              const dx = b.x + qx * b.sc - (a.x + ox * a.sc), dy = b.y + qy * b.sc - (a.y + oy * a.sc);
              const d = Math.hypot(dx, dy) || 0.01, touch = (or * a.sc + qr * b.sc) * 0.86;
              if (d < touch) {
                const push = (touch - d) * 300;
                a.fx -= (dx / d) * push;
                a.fy -= (dy / d) * push;
                b.fx += (dx / d) * push;
                b.fy += (dy / d) * push;
                over = true;
              }
              if (d - touch < gapMin) {
                gapMin = d - touch;
                nx = dx / d;
                ny = dy / d;
              }
            }
          // close but not touching: they pull each other in (this is the snap)
          if (!over && gapMin < 30) {
            const pull = gapMin * 46;
            a.fx += nx * pull;
            a.fy += ny * pull;
            b.fx -= nx * pull;
            b.fy -= ny * pull;
          }
          if (gapMin < 5) now.add(i * 16 + j);
        }
      }
      if (!quiet) for (const k of now) if (!contacts.has(k)) {
        const a = P[k >> 4], b = P[k & 15];
        a.jrv += 2.2;
        b.jrv += 2.2;
        S.fused();
      }
      contacts = now;
      if (cn) {
        cx /= cn;
        cy /= cn;
      }
      let k = 0;
      for (let i = 0; i < NP; i++) {
        const a = P[i], pot = POTS[i], full = Math.sqrt(S.amounts[i] / pot.amount);
        const mass = 0.6 + S.amounts[i] / 600;
        let scTo = full;
        if (a.held || a.fly) {
          a.fx = (a.tx - a.x) * 300 - a.vx * 26;
          a.fy = (a.ty - a.y) * 300 - a.vy * 26;
          if (a.fly && Math.hypot(a.tx - a.x, a.ty - a.y) < 14) {
            a.fly = false;
            a.placed = true;
          }
        } else if (!a.placed) {
          scTo = 22 / a.ext;
          a.fx = (slotX(k, waitingCount()) - a.x) * 170 - a.vx * 19;
          a.fy = (SLOT_Y - a.y) * 170 - a.vy * 19;
        } else {
          if (S.settle > 0) {
            a.fx += (cx - a.x) * 3.5 * mass;
            a.fy += (cy - a.y) * 3.5 * mass;
          }
          a.fx = a.fx / mass - a.vx * 7;
          a.fy = a.fy / mass - a.vy * 7;
        }
        if (!a.placed && !a.held && !a.fly) k++;
        else if (a.held && !a.placed) k++; // its place in the row is kept while you hold it
        a.vx += a.fx * dt;
        a.vy += a.fy * dt;
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        if (a.held && a.y > TRAY - 8) scTo = full * 0.8;
        if (reduced) a.sc = scTo;
        else {
          a.scv += ((scTo - a.sc) * 210 - a.scv * 15) * dt;
          a.sc += a.scv * dt;
        }
        // the canvas has edges
        if (a.placed && !a.held && !a.fly)
          for (const [ox, oy, or] of pot.lobes) {
            const r = or * a.sc, X = a.x + ox * a.sc, Y = a.y + oy * a.sc;
            if (X - r < XMIN) { a.x += XMIN - (X - r); if (a.vx < 0) a.vx *= -0.2; }
            if (X + r > XMAX) { a.x -= X + r - XMAX; if (a.vx > 0) a.vx *= -0.2; }
            if (Y - r < YMIN) { a.y += YMIN - (Y - r); if (a.vy < 0) a.vy *= -0.2; }
            if (Y + r > YMAX) { a.y -= Y + r - YMAX; if (a.vy > 0) a.vy *= -0.2; }
          }
        // jelly: each lobe lags behind the piece and springs back
        const dvx = a.vx - a.pvx, dvy = a.vy - a.pvy;
        a.pvx = a.vx;
        a.pvy = a.vy;
        if (!reduced && !quiet) {
          for (let l = 0; l < pot.lobes.length; l++) {
            const w = 0.35 + 0.75 * (Math.hypot(pot.lobes[l][0], pot.lobes[l][1]) / a.ext);
            a.jvx[l] += (-a.jx[l] * 190 - a.jvx[l] * 10) * dt - dvx * 0.5 * w;
            a.jvy[l] += (-a.jy[l] * 190 - a.jvy[l] * 10) * dt - dvy * 0.5 * w;
            const lim = pot.lobes[l][2] * a.sc * 0.55;
            a.jx[l] = clamp(a.jx[l] + a.jvx[l] * dt, -lim, lim);
            a.jy[l] = clamp(a.jy[l] + a.jvy[l] * dt, -lim, lim);
          }
          a.jrv += (-a.jr * 230 - a.jrv * 9) * dt;
          a.jr = clamp(a.jr + a.jrv * dt, -0.2, 0.2);
        }
      }
    };
    const waitingCount = () => {
      let n = 0;
      for (let i = 0; i < NP; i++) if (!P[i].placed && !P[i].fly) n++;
      return n;
    };
    // the pieces find each other once, before the first frame
    for (let i = 0; i < 260; i++) physics(1 / 60);
    quiet = false;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!S.visible) {
        prev = 0;
        return;
      }
      const dt = clamp((now - (prev || now)) / 1000 || 0.016, 0.001, 0.033);
      prev = now;
      t += dt;
      if (S.settle > 0) S.settle -= dt;
      physics(dt / 2);
      physics(dt / 2);

      // a pot in the row hops now and then: it wants in
      if (!reduced && S.phase === "edit" && !S.press && t > hop) {
        hop = t + 4.2;
        const w = P.find((p) => !p.placed && !p.held && !p.fly);
        if (w) {
          w.vy -= 150;
          w.jrv += 1.6;
        }
      }

      // lobes → field → paths
      let n = 0;
      const flags: boolean[] = [];
      for (let i = 0; i < NP; i++) {
        const a = P[i], pot = POTS[i], loose = !a.placed && !a.held && !a.fly;
        flags.push(a.held || a.fly ? a.fly || a.y < TRAY : a.placed);
        for (let l = 0; l < pot.lobes.length; l++) {
          const breathe = reduced ? 0 : 1;
          lobes[n * 4] = a.x + pot.lobes[l][0] * a.sc + a.jx[l] + breathe * Math.sin(t * 0.9 + i * 1.3 + l * 2.1) * 1.5 * Math.min(1, a.sc);
          lobes[n * 4 + 1] = a.y + pot.lobes[l][1] * a.sc + a.jy[l] + breathe * Math.cos(t * 0.75 + i * 1.9 + l * 1.4) * 1.5 * Math.min(1, a.sc);
          lobes[n * 4 + 2] = Math.max(0, pot.lobes[l][2] * a.sc * (1 + a.jr * (l % 2 ? -1 : 1)));
          lobes[n * 4 + 3] = loose ? 3 + i : pot.kind;
          n++;
        }
        const mini = miniEls.current[i];
        if (mini) mini.setAttribute("d", loose ? regionPath(grid, lobes.subarray((n - pot.lobes.length) * 4, n * 4), pot.lobes.length, 3 + i, 1.1) : "");
        // its label rides on it (or sits under it in the row)
        const lab = labelEls.current[i];
        if (lab) {
          const out = clamp((1 - a.sc) / (1 - 22 / a.ext) || 0, 0, 1) * (loose ? 1 : 0);
          let jx = 0, jy = 0;
          for (let l = 0; l < pot.lobes.length; l++) {
            jx += a.jx[l];
            jy += a.jy[l];
          }
          const lx = a.x + a.ax * a.sc * (1 - out) + jx / pot.lobes.length, ly = a.y + a.ay * a.sc * (1 - out) + jy / pot.lobes.length + out * 48;
          lab.style.transform = `translate(${lx.toFixed(1)}px,${ly.toFixed(1)}px) translate(-50%,-50%)`;
          if (i === S.sel && stepEl.current) stepEl.current.style.transform = `translate(${lx.toFixed(1)}px,${(ly + 40).toFixed(1)}px) translate(-50%,-50%)`;
        }
      }
      for (let g = 0; g < 3; g++) kindEls.current[g]?.setAttribute("d", regionPath(grid, lobes, n, g, 3));
      const sig = flags.join();
      if (sig !== S.sig) {
        S.sig = sig;
        S.sync(flags);
      }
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

  /* --------------------------------------------------------------- hands */
  const at = (e: { clientX: number; clientY: number }) => {
    const b = root.current?.getBoundingClientRect();
    const k = b ? b.width / W || 1 : 1;
    return { x: (e.clientX - (b?.left ?? 0)) / k, y: (e.clientY - (b?.top ?? 0)) / k };
  };
  const hit = (x: number, y: number) => {
    let best = -1, bestD = 1e9;
    S.P.forEach((a, i) => {
      if (!a.placed) {
        const d = Math.hypot(a.x - x, a.y + 14 - y);
        if (d < 40 && d < bestD) {
          best = i;
          bestD = d;
        }
        return;
      }
      for (const [ox, oy, or] of POTS[i].lobes) {
        const d = Math.hypot(a.x + ox * a.sc - x, a.y + oy * a.sc - y) / (or * a.sc + 3);
        if (d < 1 && d < bestD) {
          best = i;
          bestD = d;
        }
      }
    });
    return best;
  };
  const hopIn = (i: number) => {
    const a = S.P[i];
    if (!a || a.placed || a.fly) return;
    a.fly = true;
    a.tx = 150 + ((i * 53) % 110);
    a.ty = 300;
    a.jrv -= 2;
    play([{ f: 440, to: 660, d: 0.045, g: 0.04 }]);
  };
  const takeOut = (i: number) => {
    const a = S.P[i];
    if (!a || !a.placed) return;
    a.placed = false;
    a.jrv += 2;
    if (S.sel === i) setSel(-1);
    play({ f: 420, to: 240, d: 0.05, g: 0.04 });
  };
  const feed = (i: number, dir: 1 | -1) => {
    const cur = S.amounts[i], next = clamp(cur + dir * stepOf(dir > 0 ? cur : cur - 1), 20, 2400);
    if (next === cur) return;
    S.amounts[i] = next;
    setAmounts([...S.amounts]);
    const a = S.P[i];
    if (a) a.jrv += dir * 1.8;
    play({ f: 760 + (next / 2400) * 900 + (dir > 0 ? 120 : 0), d: 0.02, g: 0.035, type: "triangle" });
  };

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const p = at(e), i = hit(p.x, p.y);
    if (i < 0) {
      if (sel >= 0) setSel(-1);
      return;
    }
    const a = S.P[i];
    a.jrv -= 1.4;
    if (S.phase === "set") {
      play({ f: 300, to: 180, d: 0.05, g: 0.04 });
      return;
    }
    e.currentTarget.setPointerCapture?.(e.pointerId);
    S.press = { i, x: p.x, y: p.y, gx: a.placed ? p.x - a.x : 0, gy: a.placed ? p.y - a.y : 26, moved: false, fromTray: !a.placed };
    play([]);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const pr = S.press;
    if (!pr) return;
    const p = at(e), a = S.P[pr.i];
    if (!pr.moved && Math.hypot(p.x - pr.x, p.y - pr.y) > 6) {
      pr.moved = true;
      a.held = true;
      a.fly = false;
      setDrag(pr.i);
      if (sel >= 0) setSel(-1);
      play({ f: 520, to: 740, d: 0.03, g: 0.035 });
    }
    if (pr.moved) {
      a.tx = p.x - pr.gx;
      a.ty = p.y - pr.gy;
    }
  };
  const up = () => {
    const pr = S.press;
    if (!pr) return;
    S.press = null;
    const a = S.P[pr.i];
    if (pr.moved) {
      a.held = false;
      const inside = a.y < TRAY;
      if (!inside && a.placed) play({ f: 420, to: 240, d: 0.05, g: 0.04 }, false);
      if (inside && !a.placed) play({ f: 250, to: 150, d: 0.05, g: 0.045 }, false);
      a.placed = inside;
      a.jrv += 1.6;
      setDrag(-1);
    } else if (pr.fromTray) hopIn(pr.i);
    else {
      setSel((s) => (s === pr.i ? -1 : pr.i));
      play({ f: 620, d: 0.025, g: 0.03, type: "triangle" });
    }
  };
  const potKey = (i: number) => (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (S.phase === "set") return;
    const a = S.P[i];
    if (!a) return;
    const k = e.key;
    if (k === "Enter" || k === " ") {
      e.preventDefault();
      if (a.placed) setSel((s) => (s === i ? -1 : i));
      else hopIn(i);
    } else if (k === "+" || k === "=") feed(i, 1);
    else if (k === "-" || k === "_") feed(i, -1);
    else if (k === "Backspace" || k === "Delete") takeOut(i);
    else if (a.placed && k.startsWith("Arrow")) {
      e.preventDefault();
      a.vx += k === "ArrowLeft" ? -260 : k === "ArrowRight" ? 260 : 0;
      a.vy += k === "ArrowUp" ? -260 : k === "ArrowDown" ? 260 : 0;
    }
  };

  const total = amounts.reduce((s, v, i) => s + (inPlan[i] ? v : 0), 0);
  const loose = income - total;
  const by = [0, 1, 2].map((k) => amounts.reduce((s, v, i) => s + (inPlan[i] && POTS[i].kind === k ? v : 0), 0));
  const pct = by.map((v) => (total ? Math.round((v / total) * 100) : 0));
  const pots = inPlan.filter(Boolean).length;

  const commit = () => {
    if (S.phase === "set") return edit();
    if (loose < 0 || !pots) {
      setNope((n) => n + 1);
      play({ f: 150, d: 0.06, g: 0.04, type: "square" });
      return;
    }
    S.phase = "set";
    S.settle = 1.5;
    S.P.forEach((a) => {
      if (a.placed) a.jrv -= 2.6;
    });
    setSel(-1);
    setPhase("set");
    play([{ f: 523, d: 0.05, g: 0.045 }, { f: 659, d: 0.05, g: 0.045, at: 0.08 }, { f: 784, d: 0.05, g: 0.045, at: 0.16 }, { f: 1046, d: 0.06, g: 0.05, at: 0.25 }]);
    // DEMO: the plan opens again by itself so the next visitor can build. Remove in a real app.
    timers.current.push(window.setTimeout(edit, 5600));
  };
  const edit = () => {
    if (S.phase !== "set") return;
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
    S.phase = "edit";
    setPhase("edit");
    play({ f: 520, to: 380, d: 0.04, g: 0.035 }, false);
  };

  return (
    <div ref={root} className="kn-root" data-phase={phase} data-drag={drag >= 0} data-out={drag >= 0 && !inPlan[drag]} style={{ "--kn-tone": tone } as CSSProperties} onPointerDownCapture={() => play([])} onKeyDownCapture={() => play([])}>
      <style>{css}</style>
      <StatusBar />

      <header className="kn-top">
        <p className="kn-month">
          <svg viewBox="0 0 20 16" aria-hidden>
            <circle cx="6.5" cy="9.5" r="6.5" />
            <circle cx="14" cy="5.5" r="5" />
          </svg>
          december
        </p>
        <p className="kn-loose" data-over={loose < 0}>
          <b>
            €<Roll value={money(Math.abs(loose))} />
          </b>{" "}
          {loose < 0 ? "too much" : "still loose"}
        </p>
      </header>
      <p className="kn-total" aria-label={`${total} euros planned of ${income}`}>
        <span className="kn-eur" aria-hidden>
          €
        </span>
        <Roll value={money(total)} />
      </p>
      <div className="kn-split" role="img" aria-label={`Needs ${pct[0]}%, wants ${pct[1]}%, later ${pct[2]}%`}>
        {KINDS.map((k, i) => (
          <span key={k} className="kn-seg" data-small={pct[i] < 27} data-none={by[i] === 0} style={{ flexGrow: Math.max(by[i], 1), background: COLOURS[i] }}>
            <b>
              <Roll value={String(pct[i])} />%
            </b>
            <i>{k}</i>
          </span>
        ))}
      </div>

      <div className="kn-stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <i className="kn-dots" aria-hidden />
        <svg className="kn-dough" viewBox={`0 0 ${W} 852`} aria-hidden>
          {COLOURS.map((c, i) => (
            <path key={c} ref={(n) => { kindEls.current[i] = n; }} style={{ fill: c }} />
          ))}
          {POTS.map((p, i) => (
            <path key={p.name} ref={(n) => { miniEls.current[i] = n; }} style={{ fill: COLOURS[p.kind] }} />
          ))}
        </svg>
        <p className="kn-rowt">{pots === NP ? "every pot is in" : "pots you can add"}</p>
        <p className="kn-drop" aria-hidden>
          let go down here to leave it out
        </p>
        {POTS.map((p, i) => (
          <button
            key={p.name}
            ref={(n) => { labelEls.current[i] = n; }}
            type="button"
            className="kn-pot"
            data-in={inPlan[i]}
            data-sel={sel === i}
            aria-pressed={inPlan[i] ? sel === i : undefined}
            aria-label={`${p.name}, €${amounts[i]}, ${KINDS[p.kind]}, ${inPlan[i] ? "in the plan" : "not in the plan"}`}
            tabIndex={phase === "set" ? -1 : 0}
            style={{ transform: `translate(${p.at ? p.at[0] : 48}px,${p.at ? p.at[1] : SLOT_Y + 48}px) translate(-50%,-50%)` }}
            onKeyDown={potKey(i)}
          >
            <b>{p.name}</b>
            <span>€{money(amounts[i])}</span>
          </button>
        ))}
      </div>

      <div ref={stepEl} className="kn-step" data-on={sel >= 0 && phase === "edit"}>
        <button type="button" aria-label={sel >= 0 ? `Less for ${POTS[sel].name}` : "Less"} tabIndex={sel >= 0 ? 0 : -1} onClick={() => sel >= 0 && feed(sel, -1)}>
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M3.5 8h9" />
          </svg>
        </button>
        <button type="button" aria-label={sel >= 0 ? `More for ${POTS[sel].name}` : "More"} tabIndex={sel >= 0 ? 0 : -1} onClick={() => sel >= 0 && feed(sel, 1)}>
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M3.5 8h9M8 3.5v9" />
          </svg>
        </button>
      </div>

      <div className="kn-bubble" role="status" aria-hidden={phase !== "set"}>
        {phase === "set" ? (
          <>
            <b>december is set.</b>
            <span>
              {pots} pots · €{money(total)} · €{money(Math.max(0, loose))} loose
            </span>
          </>
        ) : null}
      </div>
      <button key={nope} type="button" className="kn-go" data-nope={nope > 0} aria-label={phase === "set" ? "Edit the plan" : "Set the plan"} onClick={commit}>
        <svg viewBox="0 0 48 48" aria-hidden>
          <path d="m12 25 8.5 8.5L37 15" />
        </svg>
        <span aria-hidden>edit</span>
      </button>

      <div className="kn-home" aria-hidden />
    </div>
  );
}

// Digits on wheels: change the value and each one rolls to its place.
function Roll({ value }: { value: string }) {
  return (
    <span className="kn-roll" aria-hidden>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={value.length - i} className="kn-d">
            <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {DIGITS.map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={`c${value.length - i}`} className="kn-c">
            {ch}
          </span>
        )
      )}
    </span>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
        const o = ac.createOscillator();
        o.type = s.type ?? "sine";
        o.frequency.setValueAtTime(s.f, t0);
        if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
        o.connect(g);
        o.start(t0);
        o.stop(t0 + d + 0.01);
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="kn-status" aria-hidden>
      <span className="kn-clock">9:41</span>
      <span className="kn-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Parkinsans:wght@300..8&display=swap');

.kn-root {
  --kn-ink: #0c0c0e; --kn-paper: #f4f4f1; --kn-dim: #8d8d95;
  --kn-spring: cubic-bezier(.3,1.45,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; background: var(--kn-ink); color: var(--kn-paper);
  font-family: "Parkinsans", -apple-system, "SF Pro Display", system-ui, sans-serif; font-weight: 400;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.kn-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.kn-root button:focus-visible { outline: 2px solid var(--kn-paper); outline-offset: 3px; }
.kn-root p { margin: 0; }

.kn-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.kn-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.kn-sys { display: flex; gap: 6px; align-items: center; }
.kn-sys svg { fill: currentColor; display: block; }
.kn-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--kn-paper); z-index: 9; }

.kn-top { position: absolute; left: 20px; right: 20px; top: 62px; display: flex; align-items: baseline; justify-content: space-between; z-index: 3; }
.kn-month { display: flex; align-items: center; gap: 8px; font-size: 18px; font-weight: 600; letter-spacing: -.035em; }
.kn-month svg { width: 20px; height: 16px; fill: var(--kn-tone); }
.kn-loose { font-size: 13.5px; color: var(--kn-dim); letter-spacing: -.01em; }
.kn-loose b { font-weight: 600; color: var(--kn-paper); font-size: 15px; }
.kn-loose[data-over="true"] b { color: #ff6a55; }
.kn-total { position: absolute; left: 14px; top: 84px; z-index: 3; display: flex; align-items: flex-start; font-size: 116px; line-height: 1; letter-spacing: -.055em; font-weight: 500; }
.kn-eur { font-size: .42em; line-height: 1; margin: .34em .1em 0 0; font-weight: 400; letter-spacing: 0; color: var(--kn-dim); }
.kn-roll { display: inline-flex; flex: none; line-height: 1; }
.kn-d { display: inline-block; flex: none; height: 1em; overflow: hidden; }
.kn-d > span { display: flex; flex-direction: column; transition: transform .7s var(--kn-spring); will-change: transform; }
.kn-d i { font-style: normal; height: 1em; line-height: 1; display: block; text-align: center; font-variant-numeric: tabular-nums; }
.kn-c { display: inline-block; }

.kn-split { position: absolute; left: 16px; right: 16px; top: 218px; height: 30px; display: flex; gap: 4px; z-index: 3; }
.kn-seg { flex: 1 1 0; min-width: 48px; height: 30px; border-radius: 15px; box-sizing: border-box; padding: 0 11px; display: flex; align-items: center; justify-content: space-between; gap: 6px; overflow: hidden; color: var(--kn-ink); white-space: nowrap; transition: flex-grow .7s var(--kn-spring), opacity .3s, min-width .4s; }
.kn-seg b { font-size: 13.5px; line-height: 1.2; font-weight: 700; letter-spacing: -.03em; display: inline-flex; flex: none; }
.kn-seg .kn-d { height: 1.2em; }
.kn-seg .kn-d i { height: 1.2em; line-height: 1.2; }
.kn-loose .kn-roll { vertical-align: bottom; line-height: 1.25; }
.kn-loose .kn-d { height: 1.25em; }
.kn-loose .kn-d i { height: 1.25em; line-height: 1.25; }
.kn-seg i { font-style: normal; font-size: 12.5px; font-weight: 500; letter-spacing: -.01em; }
.kn-seg[data-small="true"] { justify-content: center; padding: 0 6px; }
.kn-seg[data-small="true"] > i { display: none; }
.kn-seg[data-none="true"] { opacity: .28; }

/* the canvas and the row under it */
.kn-stage { position: absolute; inset: 246px 0 0; z-index: 2; touch-action: none; cursor: grab; }
.kn-root[data-drag="true"] .kn-stage { cursor: grabbing; }
.kn-dots { position: absolute; left: 0; right: 0; top: 0; height: 404px; pointer-events: none; transition: opacity .6s;
  background: radial-gradient(circle, rgba(244,244,241,.26) 1.1px, transparent 1.7px) 9.5px 9px / 22px 22px;
  -webkit-mask-image: linear-gradient(transparent 0, #000 7%, #000 93%, transparent 100%); mask-image: linear-gradient(transparent 0, #000 7%, #000 93%, transparent 100%); }
.kn-root[data-phase="set"] .kn-dots { opacity: .25; }
.kn-dough { position: absolute; left: 0; top: -246px; width: 393px; height: 852px; pointer-events: none; overflow: visible; }
.kn-rowt, .kn-drop { position: absolute; left: 20px; top: 412px; font-size: 13px; color: var(--kn-dim); letter-spacing: -.01em; transition: opacity .25s, transform .4s var(--kn-spring); pointer-events: none; }
.kn-drop { opacity: 0; transform: translateY(6px); color: var(--kn-paper); }
.kn-root[data-drag="true"] .kn-rowt { opacity: 0; }
.kn-root[data-drag="true"] .kn-drop { opacity: 1; transform: none; }
.kn-root[data-phase="set"] :is(.kn-rowt, .kn-drop) { opacity: 0; }

.kn-pot { position: absolute; left: 0; top: -246px; display: flex; flex-direction: column; align-items: center; gap: 2px; pointer-events: none; white-space: nowrap; border-radius: 12px; padding: 4px 6px !important; color: var(--kn-paper); will-change: transform; transition: color .25s, opacity .3s; }
.kn-pot b { font-size: 14.5px; line-height: 1; font-weight: 600; letter-spacing: -.035em; }
.kn-pot span { font-size: 12px; line-height: 1; font-weight: 500; letter-spacing: -.01em; opacity: .62; font-variant-numeric: tabular-nums; }
.kn-pot[data-in="true"] { color: var(--kn-ink); }
.kn-pot[data-in="true"] span { opacity: .7; }
.kn-pot:focus-visible { outline-color: var(--kn-paper); box-shadow: 0 0 0 2px var(--kn-ink); }
.kn-root[data-phase="set"] .kn-pot:not([data-in="true"]) { opacity: 0; }
.kn-root[data-phase="set"] .kn-dough path:nth-child(n+4) { opacity: 0; transition: opacity .3s; }

.kn-step { position: absolute; left: 0; top: 0; z-index: 4; display: flex; gap: 8px; opacity: 0; pointer-events: none; scale: .6; transition: opacity .15s, scale .15s; }
.kn-step[data-on="true"] { opacity: 1; scale: 1; pointer-events: auto; transition: opacity .2s, scale .45s var(--kn-spring); }
.kn-step button { position: relative; width: 38px; height: 38px; border-radius: 50%; background: var(--kn-ink); box-shadow: inset 0 0 0 1.2px rgba(244,244,241,.5); display: grid; place-items: center; transition: transform .35s var(--kn-spring); }
.kn-step button::after { content: ""; position: absolute; inset: -4px; }
.kn-step button:active { transform: scale(.86); transition-duration: .1s; }
.kn-step svg { width: 16px; height: 16px; fill: none; stroke: var(--kn-paper); stroke-width: 1.5; stroke-linecap: round; }

/* setting the plan */
.kn-go { position: absolute; z-index: 5; right: 20px; top: 668px; width: 92px; height: 92px; border-radius: 50%; background: #fff !important; display: grid; place-items: center; transition: transform .5s var(--kn-spring), background .3s, box-shadow .3s; }
.kn-go:active { transform: scale(.9); transition-duration: .12s; }
.kn-go svg { grid-area: 1 / 1; width: 48px; height: 48px; fill: none; stroke: var(--kn-ink); stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 40; stroke-dashoffset: 0; transition: stroke-dashoffset .3s, opacity .2s; }
.kn-go span { grid-area: 1 / 1; font-size: 18px; letter-spacing: -.02em; color: var(--kn-paper); opacity: 0; transform: scale(.7); transition: opacity .2s, transform .45s var(--kn-spring); }
.kn-root[data-phase="set"] .kn-go { background: var(--kn-ink) !important; box-shadow: inset 0 0 0 1.2px rgba(244,244,241,.5); }
.kn-root[data-phase="set"] .kn-go svg { stroke-dashoffset: 40; opacity: 0; }
.kn-root[data-phase="set"] .kn-go span { opacity: 1; transform: none; transition-delay: .5s; }
.kn-go[data-nope="true"] { animation: kn-nope .4s; }
@keyframes kn-nope { 20% { transform: translateX(-7px); } 45% { transform: translateX(6px); } 70% { transform: translateX(-3px); } }
.kn-bubble { position: absolute; z-index: 4; left: 20px; top: 668px; width: 244px; height: 92px; box-sizing: border-box; padding: 0 22px; border-radius: 36px 36px 7px 36px; background: var(--kn-tone); color: var(--kn-ink); display: flex; flex-direction: column; justify-content: center; gap: 6px; opacity: 0; transform: translateY(24px) scale(.9); transform-origin: 100% 100%; transition: opacity .15s, transform .15s; pointer-events: none; }
.kn-bubble b { font-size: 23px; line-height: 1; font-weight: 600; letter-spacing: -.045em; }
.kn-bubble span { font-size: 12.5px; line-height: 1.2; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.kn-root[data-phase="set"] .kn-bubble { opacity: 1; transform: none; transition: opacity .25s .25s, transform .6s var(--kn-spring) .25s; }

@media (prefers-reduced-motion: reduce) {
  .kn-d > span, .kn-seg, .kn-bubble, .kn-root[data-phase="set"] .kn-bubble, .kn-go, .kn-step, .kn-step[data-on="true"] { transition-duration: .01s; transition-delay: 0s; }
  .kn-go[data-nope="true"] { animation: none; }
}
`;
