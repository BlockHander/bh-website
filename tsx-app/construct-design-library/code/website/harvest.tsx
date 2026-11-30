"use client";
// Construct Design · harvest. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=harvest

/**
 * HARVEST · website hero
 *
 * The shop hero of a farm-to-door vegetable box. A kraft box stands on an oak
 * table in a market garden at sunrise: mist and the glasshouse far behind,
 * pollen drifting through the low sun, a tomato vine out of focus near the
 * lens. This week's produce drops into the box from above the screen, each
 * piece tumbling, landing with a soft thud and settling with its leaves over
 * the rim.
 * The list on the right is the box. Untick the leeks and they hop out and
 * come to rest on the table beside it; tick them and they jump back in. The
 * price follows every change. Press the box to give it a shake. "Subscribe"
 * stamps the delivery label on the box and reserves it.
 * The scene has three planes that part a little under the pointer (the far
 * field, the table with the box, the vine by the lens).
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Harvest />
 *   <Harvest brand="Harvest" price={34} onSubscribe={(o) => checkout(o)} />
 *
 * Props
 *   scene      the table in the garden (1536×1024)        "/design/websites/harvest/scene.webp"
 *   box        the empty box, front view (alpha)          "/design/websites/harvest/box.webp"
 *   produce    a 4×2 sprite of eight cut-outs (alpha)     "/design/websites/harvest/produce.webp"
 *   vine       the branch near the lens (alpha)           "/design/websites/harvest/vine.webp"
 *   brand      the wordmark                               "Harvest"
 *   price      the box's price in euros with every item   34
 *   cta        the main button (the price is added)       "Subscribe"
 *   onSubscribe  called with { items, total, everyWeeks } when the button is pressed
 *   sound      a soft thud as each piece lands            true
 *
 * Keyboard: every row of the list is a checkbox, the delivery rhythm is a pair
 * of radio buttons, the box is a button (shake).
 * Sound starts only after a first click or key press and is silent while the
 * gallery is muted (html[data-cd-mute="1"]).
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the list becomes a row of
 * chips under the box. Paused off screen. Reduced motion: the box is packed
 * from the start, pieces change place without flight, the air stands still.
 * The "reserved" state clears itself after 2.8 s so the next visitor can try
 * it (remove the timeout in `subscribe` in a real shop).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Order = { items: string[]; total: number; everyWeeks: 1 | 2 };
type Props = {
  scene?: string;
  box?: string;
  produce?: string;
  vine?: string;
  brand?: string;
  price?: number;
  cta?: string;
  onSubscribe?: (order: Order) => void;
  sound?: boolean;
};

// Each piece: where it rests IN the box (x centre, y bottom, size, angle; fractions of the box) and how it
// lies ON THE TABLE when it is out: gx = its centre, gy = the line of the table under it (same units),
// ok = its size there, or = its angle, oh = half its height in that pose (a fraction of its own cell).
type Item = { name: string; short: string; farm: string; cell: number; x: number; y: number; s: number; r: number; gx: number; gy: number; ok: number; or: number; oh: number; eur: number };
const ITEMS: Item[] = [
  { name: "Rainbow carrots", short: "Carrots", farm: "Ashcombe Farm", cell: 0, x: 0.2, y: 0.66, s: 0.468, r: -16, gx: -0.5, gy: 1.125, ok: 0.64, or: -76, oh: 0.2, eur: 3.6 },
  { name: "Leeks", short: "Leeks", farm: "Wick Lane", cell: 4, x: 0.37, y: 0.66, s: 0.494, r: 9, gx: 1.25, gy: 1.15, ok: 0.68, or: 80, oh: 0.13, eur: 3.4 },
  { name: "Breakfast radishes", short: "Radishes", farm: "Ashcombe Farm", cell: 6, x: 0.6, y: 0.64, s: 0.442, r: -7, gx: 1.14, gy: 1.02, ok: 0.62, or: 62, oh: 0.3, eur: 2.9 },
  { name: "Beetroot", short: "Beetroot", farm: "Hollow Oak", cell: 1, x: 0.8, y: 0.65, s: 0.429, r: 13, gx: -0.35, gy: 0.93, ok: 0.62, or: -64, oh: 0.26, eur: 3.2 },
  { name: "Romanesco", short: "Romanesco", farm: "Cleeve Hill", cell: 2, x: 0.27, y: 0.8, s: 0.39, r: -8, gx: -0.22, gy: 1.14, ok: 0.64, or: 5, oh: 0.45, eur: 5.4 },
  { name: "Heirloom tomato", short: "Tomato", farm: "Glasshouse Co-op", cell: 3, x: 0.48, y: 0.8, s: 0.338, r: 5, gx: 1.37, gy: 1.08, ok: 0.66, or: -8, oh: 0.4, eur: 5.2 },
  { name: "Aubergine", short: "Aubergine", farm: "Glasshouse Co-op", cell: 7, x: 0.64, y: 0.82, s: 0.39, r: -32, gx: -0.57, gy: 0.95, ok: 0.66, or: -68, oh: 0.2, eur: 4.8 },
  { name: "Concorde pears", short: "Pears", farm: "Long Ashton Orchard", cell: 5, x: 0.82, y: 0.8, s: 0.351, r: 11, gx: -0.1, gy: 1.03, ok: 0.64, or: -6, oh: 0.47, eur: 5.5 },
];
const START_IN = ITEMS.map((_, i) => i !== 7); // the pears wait on the table: tick them to see them jump in

const SCENE = { w: 1536, h: 1024, edge: 0.6914 }; // where the table's far edge is in the photo
const BOX_ASPECT = 812 / 1233;
const G = 5.2; // gravity, box widths per second²

type Body = {
  x: number; y: number; vx: number; vy: number; r: number; k: number;
  tx: number; ty: number; tr: number; tk: number;
  state: "away" | "fly" | "rest" | "out" | "leaving";
  dest: "rest" | "out";
  t0: number; bounces: number; wob: number; inside: boolean;
};
type Mote = { x: number; y: number; z: number; vx: number; vy: number; ph: number };
type AudioWin = Window & { webkitAudioContext?: typeof AudioContext };
type Api = { toggle: (i: number, on: boolean) => void; shake: () => void };

// The throw that puts a piece in its pose on the table (its own transform turns about 50% 70% of the cell).
const outPose = (it: Item) => {
  const th = (it.or * Math.PI) / 180;
  return {
    x: it.gx - it.x - it.ok * it.s * 0.2 * Math.sin(th),
    y: it.gy * BOX_ASPECT - it.oh * it.ok * it.s - (it.y * BOX_ASPECT - 0.3 * it.s) + it.ok * it.s * 0.2 * Math.cos(th),
  };
};
const body = (): Body => ({ x: 0, y: 0, vx: 0, vy: 0, r: 0, k: 1, tx: 0, ty: 0, tr: 0, tk: 1, state: "away", dest: "rest", t0: 0, bounces: 0, wob: 0, inside: true });

export default function Harvest({
  scene = "/design/websites/harvest/scene.webp",
  box = "/design/websites/harvest/box.webp",
  produce = "/design/websites/harvest/produce.webp",
  vine = "/design/websites/harvest/vine.webp",
  brand = "Harvest",
  price = 34,
  cta = "Subscribe",
  onSubscribe,
  sound = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const shadows = useRef<(HTMLElement | null)[]>([]);
  const bodies = useRef<Body[]>(ITEMS.map(body));
  const kick = useRef<Api | null>(null);
  const armed = useRef(false);
  const audio = useRef<AudioContext | null>(null);
  const lastThud = useRef(0);
  const ptr = useRef({ x: 0, y: 0 });
  const resetT = useRef(0);
  const [inBox, setInBox] = useState<boolean[]>(START_IN);
  const [every, setEvery] = useState<1 | 2>(1);
  const [reserved, setReserved] = useState(false);

  // A soft thud: a sine falling from ~170 Hz to 62 Hz in 50 ms. `stamp` adds a short dry knock on top.
  const thud = useCallback(
    (strength: number, stamp = false) => {
      if (!sound || !armed.current || document.documentElement.dataset.cdMute === "1") return;
      const now = performance.now();
      if (!stamp && now - lastThud.current < 45) return;
      lastThud.current = now;
      try {
        if (!audio.current) {
          const AC = window.AudioContext || (window as AudioWin).webkitAudioContext;
          if (!AC) return;
          audio.current = new AC();
        }
        const ctx = audio.current;
        if (ctx.state === "suspended") void ctx.resume();
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(stamp ? 120 : 150 + Math.random() * 40, t);
        o.frequency.exponentialRampToValueAtTime(stamp ? 48 : 62, t + 0.05);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, 0.02 + strength * 0.04), t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + 0.06);
        if (stamp) {
          const k = ctx.createOscillator();
          const kg = ctx.createGain();
          k.type = "triangle";
          k.frequency.setValueAtTime(880, t);
          k.frequency.exponentialRampToValueAtTime(420, t + 0.03);
          kg.gain.setValueAtTime(0.0001, t);
          kg.gain.exponentialRampToValueAtTime(0.03, t + 0.003);
          kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.035);
          k.connect(kg).connect(ctx.destination);
          k.start(t);
          k.stop(t + 0.04);
        }
      } catch {
        /* no audio */
      }
    },
    [sound],
  );

  // One loop: the pieces (a small ballistic simulation, units = box widths), the pollen in the
  // light, and the three planes easing apart under the pointer.
  useEffect(() => {
    const el = root.current;
    const st = stage.current;
    const cv = air.current;
    if (!el || !st || !cv) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let B = 1; // the box's width in px
    let W = 1;
    let H = 1;
    let topOff = 0;
    let tall = false;
    let px = 0;
    let py = 0;

    const motes: Mote[] = [];
    for (let i = 0; i < 90; i++) {
      // Seeded here (in an effect), never in render.
      motes.push({ x: Math.random(), y: Math.random(), z: 0.25 + Math.random() * 0.75, vx: 0.004 + Math.random() * 0.01, vy: -0.002 - Math.random() * 0.008, ph: Math.random() * 6.28 });
    }

    const render = (i: number, now: number) => {
      const node = els.current[i];
      const b = bodies.current[i];
      const it = ITEMS[i];
      if (!node) return;
      if (b.state === "away") {
        node.style.opacity = "0";
        return;
      }
      node.style.opacity = "1";
      const sway = b.state === "rest" ? Math.sin(now / 1400 + i * 1.7) * 1.2 : 0;
      node.style.transform = `translate3d(${(b.x * B).toFixed(1)}px, ${(b.y * B).toFixed(1)}px, 0) rotate(${(b.r + sway + b.wob).toFixed(2)}deg) scale(${b.k.toFixed(3)})`;
      const slot = node.parentElement;
      if (slot) slot.style.zIndex = String(b.inside ? (it.y > 0.75 ? 2 : 1) : 6 + Math.round(it.gy * 20));
      const sh = shadows.current[i];
      if (sh) sh.style.opacity = b.state === "out" ? "1" : "0";
    };

    // Throw piece i so that it reaches (tx, ty) after `T` seconds, then let it bounce and settle there.
    const fly = (i: number, dest: "rest" | "out", T: number, delay = 0) => {
      const b = bodies.current[i];
      const it = ITEMS[i];
      b.dest = dest;
      const o = outPose(it);
      b.tx = dest === "out" ? o.x : 0;
      b.ty = dest === "out" ? o.y : 0;
      b.tr = dest === "out" ? it.or : it.r;
      b.tk = dest === "out" ? it.ok : 1;
      b.vx = (b.tx - b.x) / T;
      b.vy = (b.ty - b.y) / T - 0.5 * G * T;
      b.state = "fly";
      b.t0 = performance.now() + delay;
      b.bounces = 0;
    };
    const dropIn = (i: number, delay: number) => {
      const b = bodies.current[i];
      const it = ITEMS[i];
      // Start above the top of the hero, whatever the size.
      const above = (topOff + it.y * B * BOX_ASPECT + it.s * B) / B + 0.15 + (i % 3) * 0.06;
      b.x = (i % 2 ? 1 : -1) * (0.04 + (i % 3) * 0.02);
      b.y = -above;
      b.r = it.r + (i % 2 ? 1 : -1) * (160 + i * 25);
      b.k = 1;
      b.wob = 0;
      b.inside = true;
      fly(i, "rest", Math.sqrt((2 * above) / G), delay);
      b.vy = 0; // a plain fall
      const node = els.current[i];
      if (node) node.style.opacity = "0";
    };
    const place = (i: number, where: "rest" | "out" | "away") => {
      const b = bodies.current[i];
      const it = ITEMS[i];
      if (where === "away") b.state = "away";
      else if (where === "out") Object.assign(b, { ...outPose(it), tr: it.or, r: it.or, k: it.ok, state: "out", inside: false, wob: 0 });
      else Object.assign(b, { x: 0, y: 0, tr: it.r, r: it.r, k: 1, state: "rest", inside: true, wob: 0 });
      b.vx = b.vy = 0;
      render(i, performance.now());
    };

    const sim = (now: number, dt: number) => {
      bodies.current.forEach((b, i) => {
        if (b.state === "fly") {
          if (now < b.t0) return;
          b.vy += G * dt;
          b.y += b.vy * dt;
          if (b.bounces === 0) b.x += b.vx * dt;
          else b.x += (b.tx - b.x) * 0.3;
          // Going into the box: in front of everything on the way up, behind the front wall once it comes down.
          if (b.dest === "rest" && b.vy > 0) b.inside = true;
          const left = Math.max(0, Math.min(1, 1 - (b.ty - b.y) * 1.6));
          b.r += (b.tr - b.r) * (0.04 + left * 0.18);
          b.k += (b.tk - b.k) * 0.12;
          if (b.y >= b.ty && b.vy > 0) {
            b.y = b.ty;
            const strength = Math.min(1, b.vy / 3);
            if (b.bounces === 0) thud(strength);
            b.vy = -b.vy * (b.bounces === 0 ? 0.32 : 0.22);
            b.wob = (i % 2 ? 1 : -1) * (b.dest === "out" ? 4 : 9) * strength;
            b.bounces++;
            if (b.bounces >= 3 || Math.abs(b.vy) < 0.08) {
              b.state = b.dest;
              b.vy = 0;
              b.x = b.tx;
              b.k = b.tk;
            }
          }
          b.wob *= 0.86;
        } else if (b.state === "leaving") {
          b.vy += G * dt;
          b.y += b.vy * dt;
          b.x += b.vx * dt;
          b.r += b.vx * 380 * dt;
          if (b.y > 2.4) b.state = "away";
        } else if (b.state === "rest" || b.state === "out") {
          b.wob *= 0.9;
          b.r += (b.tr - b.r) * 0.2;
        }
        render(i, now);
      });
    };

    // Pollen: warm specks drifting up through the sun, brighter inside the shaft of light.
    const drawAir = (now: number, dt: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const sx = cv.width;
      const sy = cv.height;
      const u = sx / W; // device pixels per CSS pixel
      for (const m of motes) {
        m.x += (m.vx * m.z + Math.sin(now / 2300 + m.ph) * 0.004) * dt;
        m.y += (m.vy * m.z + Math.cos(now / 3100 + m.ph) * 0.003) * dt;
        if (m.x > 1.05) m.x = -0.05;
        if (m.y < -0.05) m.y = 1.05;
        // The shaft runs from the top left down to the right; distance from that line dims a speck.
        const d = Math.abs(m.y - (0.06 + m.x * 0.62));
        const lit = Math.max(0, 1 - d * 2.6);
        const a = (0.14 + 0.86 * lit * lit) * (0.5 + 0.5 * Math.sin(now / 900 + m.ph * 3));
        const rad = (0.9 + m.z * m.z * 3.6) * u;
        const X = m.x * sx + px * m.z * 26 * u;
        const Y = m.y * sy + py * m.z * 16 * u;
        const g = ctx.createRadialGradient(X, Y, 0, X, Y, rad);
        g.addColorStop(0, `rgba(255,224,170,${(a * (m.z > 0.8 ? 0.55 : 0.9)).toFixed(3)})`);
        g.addColorStop(1, "rgba(255,224,170,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(X, Y, rad, 0, 6.2832);
        ctx.fill();
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      px += (ptr.current.x - px) * 0.06;
      py += (ptr.current.y - py) * 0.06;
      el.style.setProperty("--hv-px", px.toFixed(4));
      el.style.setProperty("--hv-py", py.toFixed(4));
      sim(now, dt);
      drawAir(now, dt);
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf && visible && !still) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    kick.current = {
      toggle: (i, on) => {
        const b = bodies.current[i];
        if (still) return place(i, on ? "rest" : tall ? "away" : "out");
        if (on) {
          if (b.state === "away" || b.state === "leaving") dropIn(i, 0);
          else {
            b.inside = false;
            fly(i, "rest", 0.74);
          }
        } else if (tall) {
          // No table beside the box on a phone: the piece is tossed out of the picture.
          b.state = "leaving";
          b.inside = false;
          b.vy = -2.1;
          b.vx = (ITEMS[i].x < 0.5 ? -1 : 1) * (0.9 + Math.random() * 0.4);
        } else {
          b.inside = false;
          fly(i, "out", 0.78);
        }
        wake();
      },
      shake: () => {
        if (still) return;
        bodies.current.forEach((b, i) => {
          if (b.state !== "rest") return;
          fly(i, "rest", 0.3, (i % 4) * 30);
          b.vx = 0;
          b.vy = -(0.7 + ((i * 37) % 10) / 22);
          b.bounces = 1;
          b.r += (i % 2 ? 1 : -1) * 14;
        });
        wake();
      },
    };

    // Lay the photo so the table's far edge is known (bottom-anchored cover, a little closer on a phone),
    // and size the canvas.
    const fit = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      const wasTall = tall;
      tall = W <= 640;
      const s = Math.max(W / SCENE.w, H / SCENE.h) * (tall ? 1.3 : 1);
      el.style.setProperty("--hv-bw", `${(SCENE.w * s).toFixed(1)}px`);
      el.style.setProperty("--hv-table", `${((1 - SCENE.edge) * SCENE.h * s).toFixed(1)}px`);
      const r = st.getBoundingClientRect();
      B = r.width || 1;
      topOff = r.top - el.getBoundingClientRect().top;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      // Pieces that were lying on the table have nowhere to lie on a phone, and the other way round.
      if (wasTall !== tall) {
        bodies.current.forEach((b, i) => {
          if (tall && b.state === "out") place(i, "away");
          else if (!tall && b.state === "away") place(i, "out");
        });
      }
      const now = performance.now();
      bodies.current.forEach((_, i) => render(i, now));
      if (still) drawAir(now, 0);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    ro.observe(st);

    let packed = false;
    const pack = () => {
      packed = true;
      let n = 0;
      ITEMS.forEach((_, i) => {
        if (!START_IN[i]) return place(i, tall ? "away" : "out");
        if (still) place(i, "rest");
        else dropIn(i, 350 + n++ * 170);
      });
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !packed) pack();
      if (visible) wake();
    });
    io.observe(el);
    const onVis = () => wake();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [thud]);

  useEffect(
    () => () => {
      window.clearTimeout(resetT.current);
      void audio.current?.close();
    },
    [],
  );

  const toggle = (i: number) => {
    armed.current = true;
    const on = !inBox[i];
    setInBox((v) => v.map((x, k) => (k === i ? on : x)));
    kick.current?.toggle(i, on);
  };
  const sum = ITEMS.reduce((s, it, i) => s + (inBox[i] ? it.eur : 0), 0);
  const full = ITEMS.reduce((s, it) => s + it.eur, 0);
  const total = Math.round(((price * sum) / full) * 100) / 100;
  const count = inBox.filter(Boolean).length;
  const eur = (v: number) => "€" + (Number.isInteger(v) ? String(v) : v.toFixed(2));
  const each = (it: Item) => "€" + ((price * it.eur) / full).toFixed(2);
  const rhythm = every === 1 ? "a week" : "every 2 weeks";

  const subscribe = () => {
    if (reserved || count === 0) return;
    armed.current = true;
    setReserved(true);
    thud(1, true);
    kick.current?.shake();
    onSubscribe?.({ items: ITEMS.filter((_, i) => inBox[i]).map((it) => it.name), total, everyWeeks: every });
    // Demo only: clear the reserved state so the next visitor can try it.
    window.clearTimeout(resetT.current);
    resetT.current = window.setTimeout(() => setReserved(false), 2800);
  };

  return (
    <div
      ref={root}
      className={reserved ? "hv-root hv-reserved" : "hv-root"}
      style={{ "--hv-scene": `url("${scene}")`, "--hv-boximg": `url("${box}")` } as CSSProperties}
      onPointerDown={() => (armed.current = true)}
      onKeyDown={() => (armed.current = true)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ptr.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
      }}
      onPointerLeave={() => (ptr.current = { x: 0, y: 0 })}
    >
      <style>{css}</style>

      {/* Far: the garden. Mid: the same photo again, cut to the table, so the field can slide behind it. */}
      <div className="hv-far" aria-hidden />
      <div className="hv-rays" aria-hidden />
      <div className="hv-table" aria-hidden />

      <div className="hv-scene">
        <div className="hv-cast" aria-hidden />
        <div ref={stage} className="hv-stage">
          {ITEMS.map((it, i) => (
            <i key={it.name} ref={(n) => void (shadows.current[i] = n)} className="hv-tsh" style={{ left: `${it.gx * 100}%`, top: `${it.gy * 100}%`, width: `${it.s * it.ok * (Math.abs(it.or) > 40 ? 96 : 70)}%` }} aria-hidden />
          ))}
          <img className="hv-box" src={box} alt="" draggable={false} />
          {ITEMS.map((it, i) => (
            <div key={it.name} className="hv-item-slot" style={{ left: `${it.x * 100}%`, top: `${it.y * 100}%`, width: `${it.s * 100}%` } as CSSProperties}>
              <div
                ref={(n) => void (els.current[i] = n)}
                className="hv-item"
                style={{ backgroundImage: `url("${produce}")`, backgroundPosition: `${(it.cell % 4) * 33.333}% ${Math.floor(it.cell / 4) * 100}%`, opacity: 0 } as CSSProperties}
                role="img"
                aria-label={it.name}
              />
            </div>
          ))}
          <img className="hv-front" src={box} alt="" draggable={false} />
          <div className="hv-light" aria-hidden />
          <div className="hv-rim" aria-hidden />
          <div className="hv-label" aria-hidden>
            <b>{brand} · wk 48</b>
            <span>Thu 26 Nov</span>
            <span>
              {count} items · {eur(total)}
            </span>
            <i />
          </div>
          <button type="button" className="hv-shake" onClick={() => { armed.current = true; kick.current?.shake(); }} aria-label="Shake the box" />
        </div>
      </div>

      <canvas ref={air} className="hv-air" aria-hidden />
      <div className="hv-near" aria-hidden>
        <img className="hv-vine" src={vine} alt="" draggable={false} />
      </div>
      <div className="hv-shade" aria-hidden />
      <div className="hv-grain" aria-hidden />

      <header className="hv-nav">
        <a className="hv-brand" href="#">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3 15c3-1 6-1 9 0s6 1 9 0M3 19c3-1 6-1 9 0s6 1 9 0M12 13V5m0 0c0-2 2-3 4-3 0 2-2 3-4 3zm0 0c0-2-2-3-4-3 0 2 2 3 4 3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {brand}
        </a>
        <nav className="hv-links" aria-label="Main">
          <a href="#" aria-current="page">This week's box</a>
          <a href="#">The growers</a>
          <a href="#">How it works</a>
          <a href="#">Gift a box</a>
        </nav>
        <a className="hv-login" href="#">
          Log in
        </a>
      </header>

      <div className="hv-copy">
        <p className="hv-kicker">
          <i aria-hidden />
          Week 48 box · order by Monday 23:00
        </p>
        <h1 className="hv-title">
          <span>Vegetables picked Tuesday,</span> <span>at your door Thursday.</span>
        </h1>
        <p className="hv-sub">One box from 14 growers within 80 km of Bristol. Take out what you won't eat and the price follows. Skip any week.</p>
        <div className="hv-buy">
          <button type="button" className="hv-cta" onClick={subscribe} disabled={count === 0} aria-live="polite">
            <span className="hv-cta-a">
              {cta}
              <b>
                {eur(total)} {rhythm}
              </b>
            </span>
            <span className="hv-cta-b">
              <svg viewBox="0 0 16 16" aria-hidden>
                <path d="M3 8.4l3.2 3.2L13 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Reserved for Thursday 26 November
            </span>
          </button>
          <p className="hv-proof">2,318 Bristol households get one. No contract.</p>
        </div>
      </div>

      <section className="hv-list" aria-label="This week's box">
        <p className="hv-list-head">
          <b>In your box</b>
          <span>
            {count} of {ITEMS.length}
          </span>
        </p>
        <ul>
          {ITEMS.map((it, i) => (
            <li key={it.name}>
              <label className={inBox[i] ? "is-on" : ""}>
                <input type="checkbox" checked={inBox[i]} onChange={() => toggle(i)} />
                <span className="hv-tick" aria-hidden>
                  <svg viewBox="0 0 12 12">
                    <path d="M2.5 6.3l2.2 2.2 4.8-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="hv-name">
                  <span className="hv-long">{it.name}</span>
                  <span className="hv-short">{it.short}</span>
                </span>
                <span className="hv-farm">{it.farm}</span>
                <span className="hv-eur">{each(it)}</span>
              </label>
            </li>
          ))}
        </ul>
        <div className="hv-foot">
          <div className="hv-every" role="radiogroup" aria-label="Delivery">
            {([1, 2] as const).map((n) => (
              <button key={n} type="button" role="radio" aria-checked={every === n} className={every === n ? "is-on" : ""} onClick={() => setEvery(n)}>
                {n === 1 ? "Every week" : "Every 2 weeks"}
              </button>
            ))}
          </div>
          <p className="hv-total">
            <span>Delivery on Thursday is free</span>
            <b>{eur(total)}</b>
          </p>
        </div>
      </section>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&display=swap');

.hv-root {
  --hv-ink: #0a140f; --hv-fg: #f4f7f1; --hv-dim: rgba(236,243,234,.72); --hv-yolk: #ffd23f; --hv-leaf: #8fe36c;
  --hv-px: 0; --hv-py: 0; --hv-bw: 100cqi; --hv-table: 30%;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--hv-ink); color: var(--hv-fg);
  font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif; font-optical-sizing: auto;
  -webkit-font-smoothing: antialiased;
}

/* ── the scene ─────────────────────────────────────────────────────────── */
.hv-far, .hv-table { position: absolute; inset: 0; background: var(--hv-scene) 50% 100% / var(--hv-bw) auto no-repeat; pointer-events: none; }
.hv-far {
  z-index: -6; transform-origin: 50% calc(100% - var(--hv-table));
  transform: translate3d(calc(var(--hv-px) * -22px), 0, 0) scale(1.06);
  animation: hv-dawn 2.4s cubic-bezier(.2,.7,.2,1) both;
}
@keyframes hv-dawn { from { filter: brightness(.35) saturate(.6); } }
.hv-table { z-index: -4; clip-path: inset(calc(100% - var(--hv-table)) 0 0 0); }
/* The sun through the mist: slow shafts from the top left, in front of the field and behind the table. */
.hv-rays {
  position: absolute; z-index: -5; inset: -20% -10% 0 -20%; pointer-events: none; mix-blend-mode: screen; filter: blur(22px); opacity: .8;
  background: conic-gradient(from 96deg at 14% 14%, transparent 0deg, rgba(255,190,96,.2) 7deg, transparent 15deg, rgba(255,190,96,.13) 23deg, transparent 31deg, rgba(255,190,96,.16) 41deg, transparent 52deg, transparent 360deg);
  -webkit-mask: radial-gradient(70% 80% at 14% 14%, #000 10%, transparent 75%); mask: radial-gradient(70% 80% at 14% 14%, #000 10%, transparent 75%);
  transform-origin: 14% 14%; transform: translate3d(calc(var(--hv-px) * -10px), 0, 0);
  animation: hv-rays 16s ease-in-out infinite alternate;
}
@keyframes hv-rays { from { rotate: -2.5deg; opacity: .55; } to { rotate: 3deg; opacity: .9; } }

.hv-scene { position: absolute; z-index: 2; left: 55.5%; bottom: calc(var(--hv-table) * .3); width: min(44.5cqi, 720px); transform: translateX(-50%); }
.hv-stage { position: relative; width: 100%; aspect-ratio: 1233 / 812; }
/* What the box does to the table. The sun is low behind it on the left, so its shadow falls toward us and to the right. */
.hv-cast { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(50% 50% at 50% 50%, rgba(255,168,76,.26), transparent 100%) -22% 108% / 44% 22% no-repeat; }
.hv-cast::before {
  content: ""; position: absolute; left: 1.5%; right: 1.5%; top: 95%; height: 30%; transform-origin: 0 0; transform: skewX(42deg);
  background: linear-gradient(180deg, rgba(2,6,4,.9) 0%, rgba(2,6,4,.62) 40%, rgba(2,6,4,0) 100%); filter: blur(9px);
}
.hv-cast::after { content: ""; position: absolute; left: 1%; right: 0; top: 97.6%; height: 3.4%; background: rgba(1,4,2,.85); filter: blur(4px); border-radius: 50%; }
.hv-box, .hv-front { position: absolute; inset: 0; width: 100%; height: 100%; user-select: none; -webkit-user-drag: none; pointer-events: none; }
.hv-box { filter: brightness(.86) saturate(1.05); }
.hv-front { z-index: 4; clip-path: inset(55.4% 0 0 0); filter: brightness(.8) saturate(1.02); }
/* The front wall faces away from the sun: shade deepening to the right and toward the table, a warm rim on the left. Cut to the box's own shape. */
.hv-light, .hv-rim { position: absolute; inset: 0; z-index: 5; pointer-events: none; -webkit-mask: var(--hv-boximg) 0 0 / 100% 100% no-repeat; mask: var(--hv-boximg) 0 0 / 100% 100% no-repeat; clip-path: inset(55.4% 0 0 0); }
.hv-light { mix-blend-mode: multiply; background: linear-gradient(180deg, rgba(40,26,10,0) 56%, rgba(24,16,8,.5) 100%), linear-gradient(96deg, rgba(60,36,12,0) 0%, rgba(30,22,12,.34) 55%, rgba(10,12,8,.62) 100%); }
.hv-rim { mix-blend-mode: screen; background: linear-gradient(90deg, rgba(255,170,70,.5) 0%, rgba(255,170,70,0) 16%), linear-gradient(180deg, transparent 55.4%, rgba(255,214,150,.42) 55.6%, transparent 57.6%); }
.hv-item-slot { position: absolute; transform: translate(-50%, -100%); aspect-ratio: 1; z-index: 1; pointer-events: none; }
.hv-item {
  position: absolute; inset: 0; background-size: 400% 200%; background-repeat: no-repeat; will-change: transform;
  transform-origin: 50% 70%; filter: drop-shadow(7px 12px 9px rgba(4,10,6,.5)) saturate(1.06);
}
.hv-tsh {
  position: absolute; z-index: 5; aspect-ratio: 3; transform: translate(-36%, -46%); pointer-events: none; opacity: 0; transition: opacity .25s;
  background: radial-gradient(50% 50% at 50% 50%, rgba(3,8,5,.82), rgba(3,8,5,.35) 60%, transparent 100%); filter: blur(5px);
}
.hv-shake { position: absolute; z-index: 5; left: 4%; right: 4%; top: 56%; bottom: 0; border: 0; padding: 0; background: none; cursor: pointer; border-radius: 12px; }

/* The delivery label: stamped on the front wall when the box is reserved. */
.hv-label {
  position: absolute; z-index: 5; left: 63%; top: 63.5%; width: 24.5%; padding: 3.6% 4% 3.4%; box-sizing: border-box; pointer-events: none;
  display: grid; gap: 1px; background: #f4f6f2; color: #131a15; border-radius: 3px; font-size: clamp(8.5px, .95cqi, 14px); line-height: 1.25;
  box-shadow: 0 1px 0 rgba(0,0,0,.25), 3px 5px 10px rgba(20,10,0,.3);
  transform: rotate(-3deg) scale(1.7); opacity: 0; transition: opacity .12s, transform .12s;
}
.hv-label b { font-weight: 700; letter-spacing: .04em; text-transform: uppercase; font-size: .78em; white-space: nowrap; }
.hv-label span { font-variant-numeric: tabular-nums; white-space: nowrap; }
.hv-label i { display: block; height: clamp(8px, 1.1cqi, 16px); margin-top: 5%; background: repeating-linear-gradient(90deg, #131a15 0 2px, transparent 2px 3px, #131a15 3px 4px, transparent 4px 7px, #131a15 7px 10px, transparent 10px 12px); }
.hv-reserved .hv-label { opacity: 1; transform: rotate(-3deg) scale(1); transition: opacity .1s, transform .34s cubic-bezier(.3,1.7,.5,1); }

.hv-air { position: absolute; inset: 0; z-index: 3; width: 100%; height: 100%; pointer-events: none; mix-blend-mode: screen; }
/* Near the lens: a tomato vine, out of focus, moving the most. */
.hv-near { position: absolute; inset: 0; z-index: 4; pointer-events: none; transform: translate3d(calc(var(--hv-px) * 46px), calc(var(--hv-py) * 26px), 0); }
.hv-vine { position: absolute; right: -9%; top: -19%; width: 47cqi; max-width: none; filter: blur(7px) brightness(.62) saturate(.95); user-select: none; -webkit-user-drag: none; animation: hv-sway 9s ease-in-out infinite alternate; transform-origin: 100% 0; }
@keyframes hv-sway { from { rotate: -1.4deg; } to { rotate: 1.6deg; } }
.hv-shade {
  position: absolute; inset: 0; z-index: 4; pointer-events: none;
  background:
    linear-gradient(180deg, rgba(6,13,9,.62) 0%, rgba(6,13,9,0) 20%),
    radial-gradient(60% 46% at 16% 30%, rgba(6,13,9,.6), transparent 100%),
    linear-gradient(0deg, rgba(4,9,6,.36) 0%, rgba(4,9,6,0) 12%);
}
.hv-grain {
  position: absolute; inset: 0; z-index: 4; pointer-events: none; opacity: .13; mix-blend-mode: overlay;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ── the page ──────────────────────────────────────────────────────────── */
.hv-nav { position: absolute; z-index: 10; inset: 26px 44px auto; display: flex; align-items: center; gap: 30px; }
.hv-brand { display: inline-flex; align-items: center; gap: 8px; color: inherit; text-decoration: none; font-size: 22px; font-weight: 700; letter-spacing: -.035em; }
.hv-brand svg { width: 22px; height: 22px; color: var(--hv-yolk); }
.hv-links { display: flex; gap: 28px; margin-left: 22px; font-size: 14.5px; font-weight: 500; }
.hv-links a, .hv-login { color: var(--hv-dim); text-decoration: none; transition: color .2s; }
.hv-links a:hover, .hv-links a[aria-current], .hv-login:hover { color: var(--hv-fg); }
.hv-login { margin-left: auto; font-size: 14.5px; font-weight: 500; }
.hv-root a:focus-visible, .hv-root button:focus-visible, .hv-list label:has(input:focus-visible) { outline: 2px solid var(--hv-yolk); outline-offset: 3px; border-radius: 8px; }

.hv-copy { position: absolute; z-index: 6; left: 44px; top: 13.5%; pointer-events: none; }
.hv-kicker { margin: 0 0 20px; display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; color: var(--hv-dim); animation: hv-up .9s cubic-bezier(.2,.8,.2,1) both; }
.hv-kicker i { width: 7px; height: 7px; border-radius: 50%; background: var(--hv-leaf); box-shadow: 0 0 0 4px rgba(143,227,108,.2); animation: hv-pulse 2s ease-in-out infinite; }
@keyframes hv-pulse { 50% { box-shadow: 0 0 0 8px rgba(143,227,108,0); } }
.hv-title { margin: 0; font-size: clamp(38px, 4.5cqi, 72px); font-weight: 600; line-height: .98; letter-spacing: -.042em; text-wrap: balance; }
.hv-title span { display: block; animation: hv-up 1s cubic-bezier(.2,.8,.2,1) both; }
.hv-title span + span { animation-delay: .08s; color: var(--hv-yolk); }
.hv-sub { margin: 24px 0 0; max-width: 348px; font-size: 16px; line-height: 1.48; color: var(--hv-dim); text-wrap: pretty; animation: hv-up 1s .16s cubic-bezier(.2,.8,.2,1) both; }
@keyframes hv-up { from { opacity: 0; transform: translateY(18px); } }

.hv-buy { margin-top: 30px; pointer-events: auto; animation: hv-up 1s .24s cubic-bezier(.2,.8,.2,1) both; }
.hv-cta {
  position: relative; display: inline-grid; height: 54px; padding: 0 7px 0 24px; border: 0; border-radius: 999px; cursor: pointer; overflow: hidden;
  font: inherit; font-size: 16px; font-weight: 600; background: var(--hv-yolk); color: #17130a;
  box-shadow: 0 10px 30px -8px rgba(255,190,40,.5), inset 0 1px 0 rgba(255,255,255,.5);
  transition: transform .3s cubic-bezier(.3,1.6,.5,1), background .25s, box-shadow .25s;
}
.hv-cta > span { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 14px; white-space: nowrap; transition: transform .45s cubic-bezier(.3,1.3,.4,1), opacity .2s; }
.hv-cta b { display: grid; place-items: center; height: 40px; padding: 0 15px; border-radius: 999px; background: #17130a; color: var(--hv-yolk); font-weight: 600; font-variant-numeric: tabular-nums; }
.hv-cta-a { justify-content: space-between; }
.hv-cta-b { justify-content: center; gap: 9px; padding-right: 17px; transform: translateY(130%); opacity: 0; }
.hv-cta-b svg { width: 16px; height: 16px; }
.hv-cta:hover { background: #ffdc5e; }
.hv-cta:active { transform: scale(.96); transition-duration: .07s; }
.hv-cta:disabled { opacity: .5; cursor: default; }
.hv-reserved .hv-cta { background: var(--hv-leaf); box-shadow: 0 10px 30px -8px rgba(120,220,90,.5), inset 0 1px 0 rgba(255,255,255,.5); }
.hv-reserved .hv-cta-a { transform: translateY(-130%); opacity: 0; }
.hv-reserved .hv-cta-b { transform: none; opacity: 1; }
.hv-proof { margin: 14px 0 0 4px; font-size: 13.5px; color: var(--hv-dim); }

.hv-list {
  position: absolute; z-index: 6; right: 44px; top: 17%; width: 286px; box-sizing: border-box; padding: 16px 16px 14px;
  border-radius: 16px; background: rgba(9,17,12,.62); box-shadow: inset 0 0 0 1px rgba(236,243,234,.1), 0 30px 60px -20px rgba(0,0,0,.6);
  -webkit-backdrop-filter: blur(18px) saturate(1.2); backdrop-filter: blur(18px) saturate(1.2);
  animation: hv-up 1s .3s cubic-bezier(.2,.8,.2,1) both;
}
.hv-list-head { display: flex; justify-content: space-between; align-items: baseline; margin: 0 0 8px; padding: 0 4px 11px; border-bottom: 1px solid rgba(236,243,234,.1); font-size: 13px; color: var(--hv-dim); }
.hv-list-head b { font-size: 15px; font-weight: 600; letter-spacing: -.01em; color: var(--hv-fg); }
.hv-list-head span { font-variant-numeric: tabular-nums; }
.hv-list ul { list-style: none; margin: 0; padding: 0; display: grid; }
.hv-list label {
  position: relative; display: grid; grid-template-columns: 18px 1fr auto; column-gap: 11px; align-items: center; padding: 5px 4px;
  border-radius: 8px; cursor: pointer; transition: background .2s;
}
.hv-list label:hover { background: rgba(236,243,234,.07); }
.hv-list input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.hv-tick {
  grid-row: span 2; width: 18px; height: 18px; border-radius: 6px; display: grid; place-items: center; color: #17130a;
  box-shadow: inset 0 0 0 1.5px rgba(236,243,234,.42); transition: background .2s, box-shadow .2s, transform .35s cubic-bezier(.3,1.8,.5,1);
}
.hv-tick svg { width: 11px; height: 11px; opacity: 0; transform: scale(.4); transition: opacity .15s, transform .35s cubic-bezier(.3,1.8,.5,1); }
.hv-list label.is-on .hv-tick { background: var(--hv-yolk); box-shadow: none; }
.hv-list label.is-on .hv-tick svg { opacity: 1; transform: none; }
.hv-list label:active .hv-tick { transform: scale(.82); }
.hv-name { font-size: 14px; font-weight: 500; line-height: 1.2; transition: opacity .2s; }
.hv-short { display: none; }
.hv-farm { grid-column: 2; font-size: 12px; line-height: 1.25; color: rgba(236,243,234,.52); }
.hv-eur { grid-column: 3; grid-row: 1 / span 2; font-size: 13px; color: var(--hv-dim); font-variant-numeric: tabular-nums; transition: opacity .2s; }
.hv-list label:not(.is-on) .hv-name, .hv-list label:not(.is-on) .hv-eur { opacity: .45; }
.hv-list label:not(.is-on) .hv-eur { text-decoration: line-through; }
.hv-foot { margin-top: 9px; padding: 12px 4px 0; border-top: 1px solid rgba(236,243,234,.1); }
.hv-every { display: grid; grid-template-columns: 1fr 1fr; padding: 3px; border-radius: 10px; background: rgba(236,243,234,.08); }
.hv-every button { height: 30px; border: 0; border-radius: 8px; background: none; color: var(--hv-dim); font: inherit; font-size: 13px; font-weight: 500; cursor: pointer; transition: background .2s, color .2s; }
.hv-every button.is-on { background: rgba(236,243,234,.94); color: #10160f; }
.hv-total { display: flex; justify-content: space-between; align-items: baseline; margin: 12px 0 0; font-size: 12.5px; color: var(--hv-dim); }
.hv-total b { font-size: 19px; font-weight: 600; letter-spacing: -.02em; color: var(--hv-fg); font-variant-numeric: tabular-nums; }

@container (max-width: 1180px) {
  .hv-links { display: none; }
  .hv-farm { display: none; }
  .hv-list { width: 240px; }
  .hv-total span { display: none; }
  .hv-total { justify-content: flex-end; }
  .hv-list label { padding: 7px 4px; }
  .hv-sub { max-width: 300px; font-size: 15px; }
  }
/* Phone: headline, the box on the table, the list as a row of chips, the button across the bottom. */
@container (max-width: 640px) {
  .hv-nav { inset: 18px 20px auto; }
  .hv-brand { font-size: 20px; }
  .hv-copy { inset: 0; padding: 72px 20px 0; }
  .hv-kicker { margin-bottom: 12px; font-size: 12.5px; }
  .hv-title { font-size: 9.1cqi; line-height: 1; }
  .hv-sub { margin-top: 12px; max-width: none; font-size: 14px; line-height: 1.42; }
  .hv-scene { left: 50%; width: 96cqi; bottom: calc(var(--hv-table) * .5); }
  .hv-vine { right: -30%; top: 33%; width: 72cqi; filter: blur(5px) brightness(.6); }
  .hv-shade { background: linear-gradient(180deg, rgba(6,13,9,.78) 0%, rgba(6,13,9,.5) 30%, rgba(6,13,9,0) 46%), linear-gradient(0deg, rgba(4,9,6,.72) 0%, rgba(4,9,6,0) 22%); }
  .hv-buy { position: absolute; left: 20px; right: 20px; bottom: 18px; margin: 0; }
  .hv-cta { display: grid; width: 100%; height: 56px; }
  .hv-cta-a { justify-content: space-between; }
  .hv-proof { display: none; }
  .hv-list { left: 0; right: 0; top: auto; bottom: 90px; width: auto; padding: 0; border-radius: 0; background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .hv-list-head, .hv-foot, .hv-eur, .hv-long { display: none; }
  .hv-short { display: inline; }
  .hv-list ul { display: flex; gap: 8px; padding: 4px 20px; overflow-x: auto; scrollbar-width: none; -webkit-mask: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 44px), transparent); mask: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 44px), transparent); }
  .hv-list ul::-webkit-scrollbar { display: none; }
  .hv-list label {
    display: flex; gap: 8px; height: 38px; padding: 0 14px 0 10px; border-radius: 999px; white-space: nowrap;
    background: rgba(9,17,12,.66); box-shadow: inset 0 0 0 1px rgba(236,243,234,.14); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px);
  }
  .hv-list label.is-on { background: rgba(244,247,241,.95); color: #10160f; box-shadow: none; }
  .hv-list label:not(.is-on) .hv-name { opacity: .8; }
  .hv-name { font-size: 13.5px; }
}
@media (prefers-reduced-motion: reduce) {
  .hv-far, .hv-rays, .hv-vine, .hv-kicker, .hv-kicker i, .hv-title span, .hv-sub, .hv-buy, .hv-list { animation: none; }
  .hv-far, .hv-near, .hv-rays { transform: none; }
  .hv-tick, .hv-tick svg, .hv-cta, .hv-cta > span, .hv-label { transition: none; }
}
`;
