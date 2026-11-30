"use client";
// Construct Design · till. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=till

/**
 * TILL · iPhone app screen (Finance)
 *
 * A founder's month, as a tank of glass marbles. Every payment the business
 * has taken in November is one marble: small smoke ones for Starter (€19),
 * pearls for Studio (€49), big amber ones for Team (€149). The pile is the
 * revenue; the dashed line across the tank is the goal.
 *
 *   it is live        a sale arrives every few seconds: a marble drops in,
 *                     knocks the others about, glows where it lands, and the
 *                     big number rolls up by its price
 *   stir it           drag a finger through the pile and the marbles get out
 *                     of the way (real collisions, they settle again); a tap
 *                     makes them jump
 *   MRR / New / Churn the three numbers under the tank are lenses: New lights
 *                     the marbles of this month's new customers, Churn marks
 *                     the ones who paid and then cancelled
 *   slide to pay out  the handle is a marble too: roll it down the groove
 *                     into the socket and the balance is sent (let go early
 *                     and it rolls back)
 *
 * One file, React only; Red Hat Display from Google Fonts; no pictures (the
 * marbles are drawn once to small sprites, then a canvas moves them).
 *
 *   <Till />
 *   <Till tone="#6cc4ff" goal={30000} />
 *
 * Props
 *   tone     the colour of the Team marbles, the handle and the goal line   "#ffb23e"
 *   goal     this month's goal in euros (the dashed line)                   24000
 *   sound    a glass tick per sale, clacks when you stir, the payout clink  true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the three lenses (Enter), and to the payout handle
 * (→ rolls it a quarter, End or Enter sends, ← rolls back).
 * Reduced motion: the pile stands still and no sales drop in.
 * After a payout the handle comes back by itself and the balance returns, so
 * the next visitor can send it again: remove that timer in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  goal?: number;
  sound?: boolean;
};

type Lens = "all" | "new" | "churn";
const PLANS = [
  { name: "Starter", price: 19, r: 5.2 },
  { name: "Studio", price: 49, r: 8.1 },
  { name: "Team", price: 149, r: 12.8 },
] as const;
// The month so far: 162 Starter, 158 Studio and 38 Team payments = €16,482.
const START = [162, 158, 38];
const START_REV = 16482;
const START_MRR = 18428;
const START_NEW = 23;
const PAYOUT = 4312.8;
// What comes in while you watch (plan, who, first payment or a renewal).
const SALES: { plan: 0 | 1 | 2; who: string; fresh: boolean }[] = [
  { plan: 1, who: "Lena Kowalczyk, Berlin", fresh: false },
  { plan: 0, who: "Tomás Ribeiro, Porto", fresh: true },
  { plan: 2, who: "Okafor & Daughters, Lagos", fresh: false },
  { plan: 1, who: "Studio Halden, Oslo", fresh: false },
  { plan: 0, who: "Mei Tanaka, Osaka", fresh: false },
  { plan: 1, who: "Amélie Roux, Lyon", fresh: true },
  { plan: 0, who: "Noor Rahimi, Rotterdam", fresh: false },
  { plan: 2, who: "Ridgeline Coffee, Denver", fresh: true },
  { plan: 1, who: "Casa Pinho, Lisbon", fresh: false },
  { plan: 0, who: "Jonas Lindqvist, Malmö", fresh: false },
  { plan: 1, who: "Farah Aziz, Dubai", fresh: false },
  { plan: 0, who: "Brightside Bakery, Leeds", fresh: true },
];
const GAPS = [3400, 4600, 2900, 5200, 3700, 4300];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
let settled: Float32Array | null = null;
const hex = (h: string): [number, number, number] => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "0");
  const n = parseInt(f.slice(0, 6), 16);
  return Number.isNaN(n) ? [255, 178, 62] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (c: [number, number, number], to: number, k: number, a = 1) => `rgba(${c.map((v) => Math.round(v + (to - v) * k)).join(",")},${a})`;
const euro = (n: number) => `€${Math.round(n).toLocaleString("en-US")}`;

export default function Till({ tone = "#ffb23e", goal = 24000, sound = true }: Props) {
  const [rev, setRev] = useState(START_REV);
  const [mrr, setMrr] = useState(START_MRR);
  const [fresh, setFresh] = useState(START_NEW);
  const [lens, setLens] = useState<Lens>("all");
  const [sale, setSale] = useState<{ id: number; plan: 0 | 1 | 2; who: string; fresh: boolean } | null>(null);
  const [kx, setKx] = useState(0);
  const [drag, setDrag] = useState(false);
  const [sent, setSent] = useState(false);
  const play = useSound(sound);

  const canvas = useRef<HTMLCanvasElement>(null);
  const sim = useRef<{ drop: (plan: 0 | 1 | 2, isNew: boolean) => void; count: () => number } | null>(null);
  const live = useRef({ lens: "all" as Lens, tone: hex(tone), visible: true, land: (_plan: number, _isNew: boolean) => {}, clack: () => {} });
  const knob = useRef({ x0: 0, k0: 0, scale: 1, notch: 0 });
  const timers = useRef<number[]>([]);

  useEffect(() => {
    live.current.lens = lens;
  }, [lens]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  // a marble has landed: now the money counts
  live.current.land = (plan, isNew) => {
    setRev((v) => v + PLANS[plan].price);
    if (isNew) {
      setFresh((v) => v + 1);
      setMrr((v) => v + PLANS[plan].price);
    }
    play([{ f: 2500 - plan * 520, d: 0.03, g: 0.04 }, { f: 3900 - plan * 700, d: 0.02, g: 0.02, at: 0.012 }], false);
  };
  live.current.clack = () => play({ f: 1700, d: 0.014, g: 0.03, noise: true }, false);

  /* ------------------------------------------------- sales, as they happen */
  useEffect(() => {
    if (typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0, id = 0;
    const next = () => {
      id = window.setTimeout(() => {
        if (live.current.visible && sim.current && sim.current.count() < 440) {
          const s = SALES[i % SALES.length];
          sim.current.drop(s.plan, s.fresh);
          setSale({ id: i, ...s });
          i++;
        }
        next();
      }, i === 0 ? 1100 : GAPS[i % GAPS.length]);
    };
    next();
    return () => window.clearTimeout(id);
  }, []);

  /* ------------------------------------------------------------- the tank */
  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const W = 361, H = 352, CR = 36, MAX = 470, PAD = 3;
    const dpr = Math.min(3, window.devicePixelRatio || 2);
    cv.width = W * dpr;
    cv.height = H * dpr;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const x = new Float32Array(MAX), y = new Float32Array(MAX), px = new Float32Array(MAX), py = new Float32Array(MAX);
    const rad = new Float32Array(MAX), al = new Float32Array(MAX).fill(1), glow = new Float32Array(MAX);
    const kind = new Uint8Array(MAX), flag = new Uint8Array(MAX), falling = new Uint8Array(MAX), hit = new Uint8Array(MAX);
    let n = 0;
    let seed = 20261118;
    const rnd = () => {
      seed = (seed * 48271) % 2147483647;
      return seed / 2147483647;
    };

    // the month so far, shuffled, dropped from a loose column and left to settle before the first frame
    const order: number[] = [];
    START.forEach((c, k) => {
      for (let i = 0; i < c; i++) order.push(k);
    });
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    const total = order.length;
    order.forEach((k, i) => {
      rad[n] = PLANS[k].r;
      kind[n] = k;
      x[n] = px[n] = rad[n] + 4 + rnd() * (W - 2 * rad[n] - 8);
      y[n] = py[n] = H - rad[n] - 2 - (i / total) * 250;
      n++;
    });
    // 23 of them are first payments (11 Starter, 10 Studio, 2 Team); 9 paid and then cancelled (5 Starter, 4 Studio)
    const mark = (k: number, count: number, bit: number) => {
      let left = count, guard = 0;
      while (left > 0 && guard++ < 5000) {
        const i = Math.floor(rnd() * total);
        if (kind[i] === k && !flag[i]) {
          flag[i] = bit;
          left--;
        }
      }
    };
    mark(0, 11, 1); mark(1, 10, 1); mark(2, 2, 1); mark(0, 5, 2); mark(1, 4, 2);

    const CELL = 27, OFF = 520, cols = Math.ceil(W / CELL), rows = Math.ceil((H + OFF) / CELL);
    const head = new Int32Array(cols * rows), next = new Int32Array(MAX);
    const ptr = { on: false, x: 0, y: 0, moved: 0 };
    let moving = 0;

    const walls = (i: number) => {
      const r = rad[i];
      if (ptr.on) {
        const dx = x[i] - ptr.x, dy = y[i] - ptr.y, lim = r + 26, d2 = dx * dx + dy * dy;
        if (d2 < lim * lim) {
          const d = Math.sqrt(d2) || 0.01;
          x[i] += (dx / d) * (lim - d);
          y[i] += (dy / d) * (lim - d);
        }
      }
      if (x[i] < r) x[i] = r;
      else if (x[i] > W - r) x[i] = W - r;
      if (y[i] > H - r) {
        y[i] = H - r;
        if (falling[i]) hit[i] = 1;
      }
      if (y[i] > H - CR) {
        const cx = x[i] < CR ? CR : x[i] > W - CR ? W - CR : -1;
        if (cx > 0) {
          const dx = x[i] - cx, dy = y[i] - (H - CR), d = Math.hypot(dx, dy), lim = CR - r;
          if (d > lim && d > 0) {
            x[i] = cx + (dx / d) * lim;
            y[i] = H - CR + (dy / d) * lim;
          }
        }
      }
    };
    const step = () => {
      moving = 0;
      for (let sub = 0; sub < 2; sub++) {
        for (let i = 0; i < n; i++) {
          let vx = (x[i] - px[i]) * 0.985, vy = (y[i] - py[i]) * 0.985 + 0.2;
          const sp = Math.hypot(vx, vy);
          if (sp > 8) {
            vx *= 8 / sp;
            vy *= 8 / sp;
          }
          px[i] = x[i];
          py[i] = y[i];
          x[i] += vx;
          y[i] += vy;
        }
        head.fill(-1);
        for (let i = 0; i < n; i++) {
          const c = clamp(Math.floor(x[i] / CELL), 0, cols - 1) + clamp(Math.floor((y[i] + OFF) / CELL), 0, rows - 1) * cols;
          next[i] = head[c];
          head[c] = i;
        }
        for (let it = 0; it < 4; it++) {
          for (let i = 0; i < n; i++) {
            const cx = clamp(Math.floor(x[i] / CELL), 0, cols - 1), cy = clamp(Math.floor((y[i] + OFF) / CELL), 0, rows - 1);
            for (let gy = Math.max(0, cy - 1); gy <= Math.min(rows - 1, cy + 1); gy++)
              for (let gx = Math.max(0, cx - 1); gx <= Math.min(cols - 1, cx + 1); gx++)
                for (let j = head[gx + gy * cols]; j >= 0; j = next[j]) {
                  if (j <= i) continue;
                  const dx = x[j] - x[i], dy = y[j] - y[i], lim = rad[i] + rad[j], d2 = dx * dx + dy * dy;
                  if (d2 >= lim * lim) continue;
                  const d = Math.sqrt(d2) || 0.01, o = lim - d, wi = (rad[j] * rad[j]) / (rad[i] * rad[i] + rad[j] * rad[j]);
                  const nx = dx / d, ny = dy / d;
                  x[i] -= nx * o * wi;
                  y[i] -= ny * o * wi;
                  x[j] += nx * o * (1 - wi);
                  y[j] += ny * o * (1 - wi);
                  if (falling[i] && !falling[j]) hit[i] = 1;
                  if (falling[j] && !falling[i]) hit[j] = 1;
                }
          }
          for (let i = 0; i < n; i++) walls(i);
        }
        // glass on glass has friction: what barely moved did not move
        for (let i = 0; i < n; i++) {
          const m = Math.abs(x[i] - px[i]) + Math.abs(y[i] - py[i]);
          if (m < 0.045 && !falling[i]) {
            x[i] = px[i];
            y[i] = py[i];
          } else moving++;
        }
      }
      for (let i = 0; i < n; i++)
        if (falling[i] && hit[i]) {
          falling[i] = 0;
          hit[i] = 0;
          glow[i] = 1;
          live.current.land(kind[i], (flag[i] & 1) === 1);
        }
    };
    // settle once per page: a second Till (the gallery shows two) starts from the same pile
    if (settled && settled.length === n * 2) for (let i = 0; i < n; i++) { x[i] = settled[i * 2]; y[i] = settled[i * 2 + 1]; }
    else {
      for (let i = 0; i < 150; i++) step();
      settled = new Float32Array(n * 2);
      for (let i = 0; i < n; i++) { settled[i * 2] = x[i]; settled[i * 2 + 1] = y[i]; }
    }
    for (let i = 0; i < n; i++) {
      px[i] = x[i];
      py[i] = y[i];
    }

    // each kind of marble is painted once
    let sprites: HTMLCanvasElement[] = [], shadows: HTMLCanvasElement[] = [], painted = "";
    const paint = () => {
      const t = live.current.tone;
      painted = t.join();
      const looks = [
        { stops: [[0, "#9499aa"], [0.38, "#3d404c"], [1, "#16171c"]] as [number, string][], caustic: "rgba(190,205,240,.4)", rim: "rgba(255,255,255,.22)" },
        { stops: [[0, "#ffffff"], [0.5, "#e6e8f0"], [1, "#8f94a6"]] as [number, string][], caustic: "rgba(255,255,255,.55)", rim: "rgba(255,255,255,.5)" },
        { stops: [[0, mix(t, 255, 0.72)], [0.3, mix(t, 255, 0.12)], [0.76, mix(t, 0, 0.22)], [1, mix(t, 0, 0.6)]] as [number, string][], caustic: mix(t, 255, 0.55, 0.8), rim: mix(t, 255, 0.6, 0.5) },
      ];
      sprites = looks.map((look, k) => {
        const r = PLANS[k].r, s = Math.ceil((r + PAD) * 2 * dpr), c = document.createElement("canvas");
        c.width = c.height = s;
        const g = c.getContext("2d");
        if (!g) return c;
        g.scale(dpr, dpr);
        const cx = r + PAD, cy = r + PAD;
        const body = g.createRadialGradient(cx - r * 0.36, cy - r * 0.42, r * 0.04, cx, cy, r);
        look.stops.forEach(([o, col]) => body.addColorStop(o, col));
        g.fillStyle = body;
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.fill();
        g.save();
        g.clip();
        // the light that comes through the glass and gathers on the far side
        const ca = g.createRadialGradient(cx + r * 0.32, cy + r * 0.4, 0, cx + r * 0.32, cy + r * 0.4, r * 0.8);
        ca.addColorStop(0, look.caustic);
        ca.addColorStop(1, "rgba(255,255,255,0)");
        g.globalCompositeOperation = "lighter";
        g.fillStyle = ca;
        g.fillRect(0, 0, s, s);
        g.restore();
        g.fillStyle = "rgba(255,255,255,.92)";
        g.beginPath();
        g.ellipse(cx - r * 0.36, cy - r * 0.44, r * 0.24, r * 0.13, -0.6, 0, Math.PI * 2);
        g.fill();
        g.strokeStyle = look.rim;
        g.lineWidth = 0.6;
        g.beginPath();
        g.arc(cx, cy, r - 0.3, 0, Math.PI * 2);
        g.stroke();
        return c;
      });
      shadows = PLANS.map((p) => {
        const R = p.r * 1.7, s = Math.ceil(R * 2 * dpr), c = document.createElement("canvas");
        c.width = c.height = s;
        const g = c.getContext("2d");
        if (!g) return c;
        g.scale(dpr, dpr);
        const sh = g.createRadialGradient(R, R, p.r * 0.5, R, R, R);
        sh.addColorStop(0, "rgba(0,0,0,.62)");
        sh.addColorStop(1, "rgba(0,0,0,0)");
        g.fillStyle = sh;
        g.fillRect(0, 0, R * 2, R * 2);
        return c;
      });
    };

    let dirty = true, lensNew = 0, lensChurn = 0, raf = 0, prev = 0, still = 0, lastClack = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!live.current.visible) return;
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      if (painted !== live.current.tone.join()) {
        paint();
        dirty = true;
      }
      if (still < 50 && !reduced) {
        step();
        dirty = true;
        still = moving > 0 || ptr.on ? 0 : still + 1;
        if (ptr.on && moving > 14 && now - lastClack > 95) {
          lastClack = now;
          live.current.clack();
        }
      }
      // the lenses fade in and out, each marble towards its own brightness
      const L = live.current.lens, e = reduced ? 1 : 1 - Math.exp(-dt * 9);
      const tn = L === "new" ? 1 : 0, tc = L === "churn" ? 1 : 0;
      if (Math.abs(tn - lensNew) > 0.004 || Math.abs(tc - lensChurn) > 0.004) dirty = true;
      lensNew += (tn - lensNew) * e;
      lensChurn += (tc - lensChurn) * e;
      for (let i = 0; i < n; i++) {
        const want = L === "all" ? 1 : L === "new" ? (flag[i] & 1 ? 1 : 0.14) : flag[i] & 2 ? 1 : 0.14;
        if (Math.abs(want - al[i]) > 0.004) {
          al[i] += (want - al[i]) * e;
          dirty = true;
        }
        if (glow[i] > 0) {
          glow[i] = Math.max(0, glow[i] - dt / 2.2);
          dirty = true;
        }
      }
      if (!dirty) return;
      dirty = false;
      const [tr, tg, tb] = live.current.tone;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < n; i++) {
        const R = rad[i] * 1.7;
        ctx.globalAlpha = al[i] * 0.85;
        ctx.drawImage(shadows[kind[i]], x[i] - R + 1, y[i] - R + 3, R * 2, R * 2);
      }
      for (let i = 0; i < n; i++) {
        const s = (rad[i] + PAD) * 2;
        ctx.globalAlpha = al[i];
        ctx.drawImage(sprites[kind[i]], x[i] - rad[i] - PAD, y[i] - rad[i] - PAD, s, s);
      }
      ctx.globalAlpha = 1;
      // deeper in the tank there is less light
      const depth = ctx.createLinearGradient(0, H - 250, 0, H);
      depth.addColorStop(0, "rgba(8,8,12,0)");
      depth.addColorStop(1, "rgba(8,8,12,.5)");
      ctx.globalCompositeOperation = "source-atop";
      ctx.fillStyle = depth;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "source-over";
      // lens marks
      if (lensNew > 0.02 || lensChurn > 0.02)
        for (let i = 0; i < n; i++) {
          if (flag[i] & 1 && lensNew > 0.02) {
            ctx.strokeStyle = `rgba(255,255,255,${0.95 * lensNew})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.arc(x[i], y[i], rad[i] + 2.6, 0, Math.PI * 2);
            ctx.stroke();
          } else if (flag[i] & 2 && lensChurn > 0.02) {
            ctx.fillStyle = `rgba(12,8,8,${0.62 * lensChurn})`;
            ctx.beginPath();
            ctx.arc(x[i], y[i], rad[i], 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = `rgba(255,92,77,${lensChurn})`;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(x[i], y[i], rad[i] + 2.4, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x[i] - rad[i] * 0.45, y[i]);
            ctx.lineTo(x[i] + rad[i] * 0.45, y[i]);
            ctx.stroke();
          }
        }
      // a sale that has just landed is still warm
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < n; i++) {
        const gl = falling[i] ? 0.7 : glow[i];
        if (gl <= 0) continue;
        const R = rad[i] * 3.4 + 8, g = ctx.createRadialGradient(x[i], y[i], rad[i] * 0.4, x[i], y[i], R);
        g.addColorStop(0, `rgba(${tr},${tg},${tb},${0.7 * gl})`);
        g.addColorStop(0.35, `rgba(${tr},${tg},${tb},${0.22 * gl})`);
        g.addColorStop(1, `rgba(${tr},${tg},${tb},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(x[i] - R, y[i] - R, R * 2, R * 2);
        ctx.strokeStyle = `rgba(255,255,255,${0.8 * gl})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x[i], y[i], rad[i] + 1.5 + (1 - gl) * 9, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
    };
    paint();
    raf = requestAnimationFrame(frame);

    sim.current = {
      count: () => n,
      drop: (plan, isNew) => {
        if (n >= MAX) return;
        rad[n] = PLANS[plan].r;
        kind[n] = plan;
        flag[n] = isNew ? 1 : 0;
        falling[n] = 1;
        hit[n] = 0;
        al[n] = 1;
        glow[n] = 0;
        x[n] = px[n] = 40 + rnd() * (W - 80);
        y[n] = -rad[n] - 6;
        py[n] = y[n] - 2.5;
        n++;
        still = 0;
      },
    };

    // stirring
    const at = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect(), k = b.width / W || 1;
      ptr.x = (e.clientX - b.left) / k;
      ptr.y = (e.clientY - b.top) / k;
    };
    const down = (e: PointerEvent) => {
      cv.setPointerCapture?.(e.pointerId);
      at(e);
      // a tap makes the ones around it jump
      for (let i = 0; i < n; i++) {
        const dx = x[i] - ptr.x, dy = y[i] - ptr.y, d = Math.hypot(dx, dy);
        if (d < 64 && d > 0) {
          const f = 3.4 * (1 - d / 64);
          px[i] -= (dx / d) * f;
          py[i] -= (dy / d) * f + f * 0.5;
        }
      }
      ptr.on = true;
      still = 0;
      live.current.clack();
    };
    const move = (e: PointerEvent) => {
      if (!ptr.on) return;
      at(e);
      still = 0;
    };
    const up = () => {
      ptr.on = false;
      still = 0;
    };
    cv.addEventListener("pointerdown", down);
    cv.addEventListener("pointermove", move);
    cv.addEventListener("pointerup", up);
    cv.addEventListener("pointercancel", up);
    const io = new IntersectionObserver(([en]) => {
      live.current.visible = en.isIntersecting;
      prev = 0;
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      cv.removeEventListener("pointerdown", down);
      cv.removeEventListener("pointermove", move);
      cv.removeEventListener("pointerup", up);
      cv.removeEventListener("pointercancel", up);
      sim.current = null;
    };
  }, []);
  useEffect(() => {
    live.current.tone = hex(tone);
  }, [tone]);

  /* ------------------------------------------------------- slide to pay out */
  const TRAVEL = 297;
  const send = () => {
    if (sent) return;
    setKx(1);
    setSent(true);
    play([{ f: 2200, d: 0.02, g: 0.05, noise: true }, { f: 1046, d: 0.06, g: 0.05, at: 0.03 }, { f: 1568, d: 0.06, g: 0.045, at: 0.12 }]);
    // Demo: the handle comes back so the next person can send it.
    timers.current.push(
      window.setTimeout(() => {
        setSent(false);
        setKx(0);
      }, 3200)
    );
  };
  const knobDown = (e: RPointerEvent<HTMLButtonElement>) => {
    if (sent) return;
    const el = e.currentTarget;
    el.setPointerCapture?.(e.pointerId);
    knob.current = { x0: e.clientX, k0: kx, scale: el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1, notch: Math.floor(kx * 8) };
    setDrag(true);
    play({ f: 300, to: 420, d: 0.03, g: 0.03 });
  };
  const knobMove = (e: RPointerEvent<HTMLButtonElement>) => {
    if (!drag || sent) return;
    const K = knob.current, v = clamp(K.k0 + (e.clientX - K.x0) / K.scale / TRAVEL, 0, 1);
    const notch = Math.floor(v * 8);
    if (notch !== K.notch) {
      K.notch = notch;
      play({ f: 1500 + notch * 170, d: 0.014, g: 0.03, noise: true }, false);
    }
    setKx(v);
  };
  const knobUp = () => {
    if (!drag) return;
    setDrag(false);
    if (kx > 0.9) send();
    else {
      setKx(0);
      if (kx > 0.05) play({ f: 380, to: 240, d: 0.05, g: 0.03 }, false);
    }
  };
  const knobKey = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (sent) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      if (kx >= 0.75) send();
      else setKx((v) => v + 0.25);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setKx((v) => Math.max(0, v - 0.25));
    } else if (e.key === "End" || e.key === "Enter") {
      e.preventDefault();
      send();
    }
  };

  const pick = (l: Lens) => {
    setLens((cur) => (cur === l ? "all" : l));
    play({ f: l === "churn" ? 700 : l === "new" ? 1200 : 950, d: 0.03, g: 0.035 });
  };
  const pct = Math.round((rev / Math.max(1, goal)) * 100);
  const goalY = clamp(352 - (goal / START_REV) * 214, 30, 300);
  const payout = PAYOUT.toLocaleString("en-US", { minimumFractionDigits: 2 });

  return (
    <div className="tl-root" data-lens={lens} style={{ "--tl-tone": tone } as CSSProperties} onPointerDownCapture={() => play([])} onKeyDownCapture={() => play([])}>
      <style>{css}</style>
      <StatusBar />

      <header className="tl-top">
        <button type="button" className="tl-glass tl-shop" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <i aria-hidden>M</i>
          Moura Studio
          <svg viewBox="0 0 12 12" aria-hidden>
            <path d="m3 4.5 3 3 3-3" />
          </svg>
        </button>
        <p className="tl-live">
          <i aria-hidden />
          Live
        </p>
      </header>

      <section className="tl-hero">
        <p className="tl-k">November so far</p>
        <p className="tl-rev" aria-label={`${rev} euros`}>
          <Roll value={euro(rev)} />
        </p>
        <p className="tl-sub">
          <b>{pct}%</b> of your {euro(goal)} goal · 12 days left
        </p>
      </section>

      <div className="tl-tank">
        <canvas ref={canvas} className="tl-canvas" aria-label={`A tank of marbles, one for each of this month's payments. ${euro(rev)} so far.`} />
        <ul className="tl-key" aria-label="One marble is one payment">
          {PLANS.map((p, i) => (
            <li key={p.name}>
              <i data-k={i} aria-hidden />
              {p.name} <b>€{p.price}</b>
            </li>
          ))}
        </ul>
        <p className="tl-goal" style={{ top: goalY }} aria-hidden>
          <span>Goal €{+(goal / 1000).toFixed(1)}k</span>
        </p>
        {sale ? (
          <p key={sale.id} className="tl-sale" role="status">
            <b>+€{PLANS[sale.plan].price}</b>
            <span>
              {PLANS[sale.plan].name}
              {sale.fresh ? " · new" : ""} · {sale.who}
            </span>
          </p>
        ) : null}
        <i className="tl-glint" aria-hidden />
      </div>

      <div className="tl-lenses" role="group" aria-label="What the tank shows">
        <button type="button" className="tl-lens" aria-pressed={lens === "all"} onClick={() => { setLens("all"); play({ f: 950, d: 0.03, g: 0.035 }); }}>
          <span className="tl-lens-k">MRR</span>
          <span className="tl-lens-v">
            <Roll value={euro(mrr)} />
          </span>
          <span className="tl-lens-d tl-up">↑ 4.0% on October</span>
        </button>
        <button type="button" className="tl-lens" aria-pressed={lens === "new"} onClick={() => pick("new")}>
          <span className="tl-lens-k">
            <i className="tl-mk tl-mk-new" aria-hidden />
            New
          </span>
          <span className="tl-lens-v">
            <Roll value={String(fresh)} />
          </span>
          <span className="tl-lens-d tl-up">+{euro(997 + (mrr - START_MRR))} a month</span>
        </button>
        <button type="button" className="tl-lens" aria-pressed={lens === "churn"} onClick={() => pick("churn")}>
          <span className="tl-lens-k">
            <i className="tl-mk tl-mk-churn" aria-hidden />
            Churn
          </span>
          <span className="tl-lens-v">2.3%</span>
          <span className="tl-lens-d">9 left, −€291</span>
        </button>
      </div>

      <section className="tl-pay" data-sent={sent} data-drag={drag}>
        <div className="tl-pay-h">
          <p>
            <span className="tl-k">Ready to pay out</span>
            <b className="tl-avail">
              <Roll value={sent ? "€0.00" : `€${payout}`} />
            </b>
          </p>
          <p className="tl-bank">
            <b>Revolut Business ·· 4417</b>
            <span className="tl-k">Arrives Thu 19 Nov</span>
          </p>
        </div>
        <div className="tl-slide" style={{ "--tl-x": `${kx * TRAVEL}px`, "--tl-k": kx } as CSSProperties}>
          <i className="tl-fill" aria-hidden />
          <span className="tl-slide-t" aria-hidden>
            Slide to pay out
            <svg viewBox="0 0 30 12">
              <path d="m2 2 4 4-4 4M12 2l4 4-4 4M22 2l4 4-4 4" />
            </svg>
          </span>
          <span className="tl-sent" aria-live="polite">
            {sent ? `Sent. €${payout} is on its way.` : ""}
          </span>
          <i className="tl-socket" aria-hidden />
          <button
            type="button"
            className="tl-knob"
            role="slider"
            aria-label={`Slide to pay out ${payout} euros to Revolut Business`}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(kx * 100)}
            onPointerDown={knobDown}
            onPointerMove={knobMove}
            onPointerUp={knobUp}
            onPointerCancel={knobUp}
            onKeyDown={knobKey}
          >
            <i className="tl-vane" style={{ transform: `rotate(${kx * 608}deg)` }} aria-hidden />
            <i className="tl-shine" aria-hidden />
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="m6.5 12.5 3.6 3.6 7.4-8" />
            </svg>
          </button>
        </div>
      </section>

      <div className="tl-home" aria-hidden />
    </div>
  );
}

// Digits on wheels: change the value and each one rolls to its place.
function Roll({ value }: { value: string }) {
  return (
    <span className="tl-roll">
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={value.length - i} className="tl-roll-d" aria-hidden>
            <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {"0123456789".split("").map((d) => (
                <i key={d}>{d}</i>
              ))}
            </span>
          </span>
        ) : (
          <span key={value.length - i} className="tl-roll-c" aria-hidden>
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
    <div className="tl-status" aria-hidden>
      <span className="tl-clock">9:41</span>
      <span className="tl-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@500..900&display=swap');

.tl-root {
  --tl-ink: #f5f5f7; --tl-ink2: #8f9099; --tl-ink3: #5a5b63; --tl-bg: #0a0a0c;
  --tl-spring: cubic-bezier(.3,1.4,.5,1);
  --tl-display: "Red Hat Display", -apple-system, system-ui, sans-serif;
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(ellipse 420px 300px at 50% 46%, #17171c 0, #0a0a0c 100%);
  color: var(--tl-ink); font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.tl-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.tl-root button:focus-visible { outline: 2px solid var(--tl-tone); outline-offset: 3px; }
.tl-root p { margin: 0; }

.tl-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.tl-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.tl-sys { display: flex; gap: 6px; align-items: center; }
.tl-sys svg { fill: currentColor; display: block; }

.tl-glass { background: rgba(255,255,255,.08); -webkit-backdrop-filter: blur(20px) saturate(1.5); backdrop-filter: blur(20px) saturate(1.5); box-shadow: inset 0 1px 0 rgba(255,255,255,.16), inset 0 0 0 .5px rgba(255,255,255,.1), 0 10px 24px -12px rgba(0,0,0,.6); }
.tl-top { position: absolute; top: 58px; left: 16px; right: 20px; z-index: 4; display: flex; align-items: center; justify-content: space-between; }
.tl-shop { height: 44px; padding: 0 14px 0 7px; border-radius: 22px; display: inline-flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 600; letter-spacing: -.01em; transition: transform .3s var(--tl-spring); }
.tl-shop:active { transform: scale(.95); }
.tl-shop i { width: 30px; height: 30px; border-radius: 50%; background: var(--tl-ink); color: #0a0a0c; display: grid; place-items: center; font: 800 15px/1 var(--tl-display); font-style: normal; }
.tl-shop svg { width: 12px; height: 12px; fill: none; stroke: var(--tl-ink2); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.tl-live { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 600; color: var(--tl-ink2); }
.tl-live i { width: 7px; height: 7px; border-radius: 50%; background: var(--tl-tone); box-shadow: 0 0 0 0 var(--tl-tone); animation: tl-live 1.8s ease-out infinite; }
@keyframes tl-live { from { box-shadow: 0 0 0 0 color-mix(in oklab, var(--tl-tone) 70%, transparent); } to { box-shadow: 0 0 0 9px color-mix(in oklab, var(--tl-tone) 0%, transparent); } }

.tl-hero { position: absolute; top: 118px; left: 24px; right: 24px; z-index: 3; }
.tl-k { display: block; font-size: 13px; font-weight: 500; color: var(--tl-ink2); letter-spacing: -.003em; }
.tl-rev { margin-top: 2px !important; font-family: var(--tl-display); font-weight: 800; font-size: 66px; line-height: 1; letter-spacing: -.045em; }
.tl-sub { margin-top: 6px !important; font-size: 14px; font-weight: 500; color: var(--tl-ink2); font-variant-numeric: tabular-nums; }
.tl-sub b { color: var(--tl-ink); font-weight: 600; }
.tl-key { position: absolute; left: 13px; top: 12px; margin: 0; padding: 0; list-style: none; display: flex; gap: 11px; align-items: center; pointer-events: none; }
.tl-key li { display: flex; align-items: center; gap: 5px; font-size: 11.5px; font-weight: 500; color: var(--tl-ink2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.tl-key b { color: #c9cad2; font-weight: 600; }
.tl-key i { width: 11px; height: 11px; border-radius: 50%; box-shadow: inset 0 0 0 .5px rgba(255,255,255,.3); }
.tl-key i[data-k="0"] { width: 8px; height: 8px; background: radial-gradient(circle at 34% 30%, #9499aa, #3d404c 45%, #16171c); }
.tl-key i[data-k="1"] { width: 10px; height: 10px; background: radial-gradient(circle at 34% 30%, #fff, #e6e8f0 50%, #8f94a6); }
.tl-key i[data-k="2"] { background: radial-gradient(circle at 34% 30%, color-mix(in oklab, var(--tl-tone) 30%, #fff), var(--tl-tone) 45%, color-mix(in oklab, var(--tl-tone) 60%, #000)); }
.tl-roll { display: inline-flex; line-height: 1.1; }
.tl-roll-d { display: inline-block; height: 1.1em; overflow: hidden; text-align: center; font-variant-numeric: tabular-nums; }
.tl-roll-d > span { display: flex; flex-direction: column; transition: transform .8s var(--tl-spring); will-change: transform; }
.tl-roll-d i { font-style: normal; height: 1.1em; display: block; }
.tl-roll-c { display: inline-block; }

/* the tank: glass walls, an open top, a rounded floor */
.tl-tank { position: absolute; top: 236px; left: 16px; width: 361px; height: 352px; z-index: 2; border-radius: 10px 10px 36px 36px;
  background: linear-gradient(180deg, rgba(255,255,255,0) 0, rgba(255,255,255,.035) 60%, rgba(255,255,255,.06) 100%);
  box-shadow: inset 1px 0 0 rgba(255,255,255,.1), inset -1px 0 0 rgba(255,255,255,.1), inset 0 -1.5px 0 rgba(255,255,255,.2), inset 0 -40px 50px -30px rgba(255,255,255,.07), 0 40px 50px -30px rgba(0,0,0,.9); }
.tl-tank::before { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 22%); mask-image: linear-gradient(180deg, transparent 0, #000 22%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); }
.tl-canvas { position: absolute; inset: 0; width: 361px; height: 352px; display: block; border-radius: inherit; touch-action: none; cursor: grab; }
.tl-canvas:active { cursor: grabbing; }
.tl-glint { position: absolute; left: 7px; top: 70px; bottom: 44px; width: 5px; border-radius: 3px; background: linear-gradient(180deg, rgba(255,255,255,0), rgba(255,255,255,.22) 30%, rgba(255,255,255,.05) 100%); pointer-events: none; filter: blur(.6px); }
.tl-goal { position: absolute; left: 0; right: 0; height: 0; border-top: 1.5px dashed color-mix(in oklab, var(--tl-tone) 70%, transparent); pointer-events: none; }
.tl-goal span { position: absolute; right: 12px; top: -22px; font-size: 11.5px; font-weight: 600; letter-spacing: .01em; color: var(--tl-tone); font-variant-numeric: tabular-nums; }
.tl-sale { position: absolute; left: 12px; top: 54px; max-width: 320px; height: 38px; padding: 0 14px 0 12px; border-radius: 19px; display: inline-flex; align-items: center; gap: 9px; font-size: 13px; pointer-events: none; white-space: nowrap;
  background: rgba(30,30,36,.72); -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 .5px rgba(255,255,255,.1), 0 14px 26px -14px rgba(0,0,0,.8);
  animation: tl-sale 3s both; }
.tl-sale b { font-family: var(--tl-display); font-weight: 800; font-size: 16px; color: var(--tl-tone); letter-spacing: -.02em; }
.tl-sale span { color: #c9cad2; font-weight: 500; overflow: hidden; text-overflow: ellipsis; }
@keyframes tl-sale { 0% { opacity: 0; transform: translateY(-26px) scale(.86); animation-timing-function: cubic-bezier(.3,1.5,.5,1); } 14% { opacity: 1; transform: none; } 86% { opacity: 1; transform: none; } 100% { opacity: 0; transform: translateY(8px) scale(.97); } }

.tl-lenses { position: absolute; top: 600px; left: 16px; right: 16px; z-index: 3; display: grid; grid-template-columns: 1.24fr 1fr 1fr; gap: 6px; }
.tl-lens { height: 76px; padding: 11px 12px 0; border-radius: 20px; background: rgba(255,255,255,.055); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.07); display: flex; flex-direction: column; transition: background .3s, color .3s, transform .35s var(--tl-spring); }
.tl-lens:active { transform: scale(.95); }
.tl-lens-k { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 600; color: var(--tl-ink2); transition: color .3s; }
.tl-lens-v { margin-top: 3px; font-family: var(--tl-display); font-weight: 800; font-size: 23px; line-height: 1.1; letter-spacing: -.035em; }
.tl-lens-d { margin-top: 3px; font-size: 11.5px; font-weight: 500; color: var(--tl-ink2); white-space: nowrap; font-variant-numeric: tabular-nums; transition: color .3s; }
.tl-up { color: #7fd6a2; }
.tl-mk { width: 9px; height: 9px; border-radius: 50%; }
.tl-mk-new { box-shadow: inset 0 0 0 1.5px currentColor; }
.tl-mk-churn { box-shadow: inset 0 0 0 1.5px #ff5c4d; background: linear-gradient(#ff5c4d, #ff5c4d) center / 5px 1.5px no-repeat; }
.tl-lens[aria-pressed="true"] { background: var(--tl-ink); color: #0a0a0c; }
.tl-lens[aria-pressed="true"] .tl-lens-k, .tl-lens[aria-pressed="true"] .tl-lens-d { color: #55565e; }
.tl-lens[aria-pressed="true"] .tl-up { color: #14753f; }
.tl-lens:first-child[aria-pressed="true"] { background: rgba(255,255,255,.1); color: var(--tl-ink); box-shadow: inset 0 0 0 1px rgba(255,255,255,.34); }
.tl-lens:first-child[aria-pressed="true"] .tl-lens-k, .tl-lens:first-child[aria-pressed="true"] .tl-lens-d { color: var(--tl-ink2); }
.tl-lens:first-child[aria-pressed="true"] .tl-up { color: #7fd6a2; }

.tl-pay { position: absolute; left: 16px; right: 16px; bottom: 36px; z-index: 3; }
.tl-pay-h { display: flex; align-items: flex-end; justify-content: space-between; padding: 0 8px; }
.tl-avail { display: block; margin-top: 1px; font-family: var(--tl-display); font-weight: 800; font-size: 22px; letter-spacing: -.03em; }
.tl-bank { text-align: right; }
.tl-bank b { display: block; font-size: 13.5px; font-weight: 600; letter-spacing: -.005em; margin-bottom: 3px; }
.tl-slide { position: relative; height: 64px; margin-top: 12px; border-radius: 32px; overflow: hidden;
  background: linear-gradient(180deg, rgba(0,0,0,.5), rgba(255,255,255,.05)); box-shadow: inset 0 2px 6px rgba(0,0,0,.7), inset 0 0 0 .5px rgba(255,255,255,.1), 0 1px 0 rgba(255,255,255,.07); }
.tl-fill { position: absolute; left: 4px; top: 4px; bottom: 4px; width: calc(56px + var(--tl-x)); border-radius: 28px; background: linear-gradient(90deg, color-mix(in oklab, var(--tl-tone) 6%, transparent), color-mix(in oklab, var(--tl-tone) 42%, transparent)); opacity: calc(var(--tl-k) * 1.6); }
.tl-slide-t { position: absolute; inset: 0 0 0 30px; display: flex; align-items: center; justify-content: center; gap: 10px; font-size: 16px; font-weight: 600; letter-spacing: -.01em; opacity: calc(1 - var(--tl-k) * 2.4); pointer-events: none;
  background: linear-gradient(100deg, #8f9099 0 38%, #fff 50%, #8f9099 62% 100%) 0 0 / 260% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: tl-shimmer 2.8s linear infinite; }
.tl-slide-t svg { width: 30px; height: 12px; fill: none; stroke: #8f9099; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.tl-slide-t svg path { animation: tl-chev 1.4s ease-in-out infinite; }
@keyframes tl-shimmer { from { background-position: 100% 0; } to { background-position: -30% 0; } }
@keyframes tl-chev { 0%, 100% { opacity: .3; } 50% { opacity: 1; } }
.tl-sent { position: absolute; inset: 0 60px 0 0; display: grid; place-items: center; font-size: 15.5px; font-weight: 600; letter-spacing: -.01em; opacity: 0; transform: translateX(-14px); transition: opacity .2s, transform .2s; pointer-events: none; font-variant-numeric: tabular-nums; }
.tl-pay[data-sent="true"] .tl-sent { opacity: 1; transform: none; transition: opacity .35s ease .25s, transform .55s var(--tl-spring) .25s; }
.tl-socket { position: absolute; right: 6px; top: 6px; width: 52px; height: 52px; border-radius: 50%; background: rgba(0,0,0,.55); box-shadow: inset 0 3px 6px rgba(0,0,0,.9), 0 1px 0 rgba(255,255,255,.1); }
.tl-knob { position: absolute; left: 4px; top: 4px; width: 56px; height: 56px; border-radius: 50%; touch-action: none; cursor: grab; overflow: hidden;
  transform: translateX(var(--tl-x)); transition: transform .6s var(--tl-spring);
  background: radial-gradient(circle at 36% 30%, color-mix(in oklab, var(--tl-tone) 30%, #fff) 0, var(--tl-tone) 38%, color-mix(in oklab, var(--tl-tone) 62%, #000) 100%);
  box-shadow: 0 6px 14px -4px rgba(0,0,0,.8), 0 0 22px -4px color-mix(in oklab, var(--tl-tone) 60%, transparent), inset 0 -3px 6px color-mix(in oklab, var(--tl-tone) 40%, #000), inset 0 0 0 .5px rgba(255,255,255,.4); }
.tl-pay[data-drag="true"] .tl-knob { transition: none; cursor: grabbing; }
.tl-pay[data-sent="true"] .tl-knob { transform: translateX(var(--tl-x)) scale(.9); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.4), inset 0 -3px 6px color-mix(in oklab, var(--tl-tone) 40%, #000); }
.tl-vane { position: absolute; inset: 9px; border-radius: 50%; transition: transform .6s var(--tl-spring);
  background: radial-gradient(ellipse 50% 13% at 50% 50%, rgba(255,255,255,.85), rgba(255,255,255,0) 100%), radial-gradient(ellipse 13% 46% at 50% 50%, rgba(255,255,255,.4), rgba(255,255,255,0) 100%); }
.tl-pay[data-drag="true"] .tl-vane { transition: none; }
.tl-pay[data-sent="true"] .tl-vane { opacity: 0; transition: opacity .2s; }
.tl-shine { position: absolute; left: 11px; top: 7px; width: 18px; height: 10px; border-radius: 50%; background: rgba(255,255,255,.85); transform: rotate(-32deg); filter: blur(.6px); }
.tl-knob svg { position: absolute; inset: 14px; width: 28px; height: 28px; fill: none; stroke: #1a1203; stroke-width: 2.8; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 18; stroke-dashoffset: 18; }
.tl-pay[data-sent="true"] .tl-knob svg { stroke-dashoffset: 0; transition: stroke-dashoffset .35s ease .2s; }

.tl-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .tl-live i, .tl-slide-t, .tl-slide-t svg path { animation: none; }
  .tl-slide-t { color: #c9cad2; background: none; }
  .tl-sale { animation: none; }
  .tl-roll-d > span, .tl-knob, .tl-vane { transition-duration: .01s; }
}
`;
