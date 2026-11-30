"use client";
// Construct Design · maison-sel. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=maison-sel

/**
 * MAISON SEL · website hero
 *
 * The shop hero of a fragrance house with three scents of one shore: noon,
 * dusk and midnight. The bottle is the hero, shot on salted basalt in the
 * water, and it is a separate layer from the sea behind it, so the two slide
 * apart a little under the pointer, with soft discs of light drifting close to
 * the lens in front of both.
 *
 * The signature is the light. A field of water caustics is computed live and
 * pooled where the pointer is, as if you were holding the sun; the same light
 * runs, magnified, inside the glass. When nobody is pointing, the light rests
 * on the note that is playing: the three notes are pinned to what they are in
 * the picture (the salt, the juice, the stone) and take turns like a dry-down.
 *
 * Pick another scent and its whole world opens from the bottle outward: the
 * sea, the juice, the light, the headline, the notes and the price. Pick a
 * size, add to bag (a struck-glass sound, the water flares, the bag counts).
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <MaisonSel />
 *   <MaisonSel start={2} size="50" sound={false} onAdd={(item) => cart.add(item)} />
 *
 * Props
 *   scenes     the three scenes WITHOUT the bottle (3:2), in scent order
 *              ["/design/websites/maison-sel/marin.webp", ".../rose.webp", ".../noir.webp"]
 *   bottles    the three bottles alone, same frame as their scene (transparent)
 *              ["/design/websites/maison-sel/marin-bottle.webp", ".../rose-bottle.webp", ".../noir-bottle.webp"]
 *   start      the scent shown first: 0 Sel Marin, 1 Sel Rose, 2 Sel Noir     0
 *   size       the size selected first: "100" | "50"                          "100"
 *   brand      the wordmark                                                   "Maison Sel"
 *   sound      a quiet struck-glass sound on scent, size and add              true
 *   onScent    called with the scent's index when one is picked
 *   onAdd      called with { scent, size, price } when "Add to bag" is pressed
 *
 * Sound: WebAudio, created on the first click, never before a gesture, silent
 * while document.documentElement.dataset.cdMute === "1".
 * The "Added" state of the button resets itself after 1.8s so the next visitor
 * can try it (remove the timeout in your shop). Fills its container's width;
 * height is var(--design-h, 100svh), never under 640px. Responsive by container
 * query (the phone is recomposed around the bottle).
 * Keyboard: arrows move between scents and between sizes, Enter/Space adds.
 * Paused off screen. Reduced motion: one still frame of light, scenes change
 * with a short fade, nothing drifts or cycles.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Size = "50" | "100";
type Props = {
  scenes?: string[];
  bottles?: string[];
  start?: number;
  size?: Size;
  brand?: string;
  sound?: boolean;
  onScent?: (index: number) => void;
  onAdd?: (item: { scent: string; size: Size; price: number }) => void;
};

type Note = {
  stage: string;
  when: string;
  name: string;
  at: [number, number]; // where it is in the picture (0–1 across, 0–1 down)
  left?: boolean; // its label sits on the left of its pin
};
type Scent = {
  name: string;
  no: string;
  hour: string;
  place: string;
  head: [string, string];
  line: string;
  notes: [Note, Note, Note];
  price: Record<Size, number>;
  deep: string; // the darkest colour of its world (ground, ink on the button)
  accent: string; // its light (second headline line, rings, progress)
  light: [number, number, number]; // the colour of its caustics
  pitch: number; // its glass rings a little lower at night
};

const SCENTS: Scent[] = [
  {
    name: "Sel Marin",
    no: "N° 03",
    hour: "12:00",
    place: "Es Caló, Formentera",
    head: ["Wear the sea", "at noon."],
    line: "Sea salt, fig leaf and wet basalt: the swim off the rocks at Es Caló, kept on skin for nine hours.",
    notes: [
      { stage: "Top", when: "0–20 min", name: "Sea salt", at: [0.826, 0.508] },
      { stage: "Heart", when: "20 min–3 h", name: "Fig leaf", at: [0.752, 0.372] },
      { stage: "Base", when: "3–9 h", name: "Wet basalt", at: [0.488, 0.812], left: true },
    ],
    price: { "50": 98, "100": 148 },
    deep: "#031247",
    accent: "#a5f0ff",
    light: [214, 248, 255],
    pitch: 1,
  },
  {
    name: "Sel Rose",
    no: "N° 05",
    hour: "19:40",
    place: "Ses Salines, Formentera",
    head: ["Wear the salt flats", "at dusk."],
    line: "Pink pepper, fleur de sel and warm driftwood: the salt pans of Ses Salines at the hour the water turns rose.",
    notes: [
      { stage: "Top", when: "0–20 min", name: "Pink pepper", at: [0.792, 0.588] },
      { stage: "Heart", when: "20 min–3 h", name: "Fleur de sel", at: [0.736, 0.38] },
      { stage: "Base", when: "3–9 h", name: "Driftwood", at: [0.47, 0.83], left: true },
    ],
    price: { "50": 104, "100": 156 },
    deep: "#3b0518",
    accent: "#ffc9d8",
    light: [255, 220, 230],
    pitch: 0.89,
  },
  {
    name: "Sel Noir",
    no: "N° 07",
    hour: "00:30",
    place: "Cap de Barbaria, Formentera",
    head: ["Wear the shore", "after midnight."],
    line: "Black salt, vetiver and cold stone: the rocks at Cap de Barbaria under a full moon, with nobody else there.",
    notes: [
      { stage: "Top", when: "0–20 min", name: "Black salt", at: [0.81, 0.648] },
      { stage: "Heart", when: "20 min–3 h", name: "Vetiver", at: [0.755, 0.4] },
      { stage: "Base", when: "3–9 h", name: "Cold stone", at: [0.48, 0.83], left: true },
    ],
    price: { "50": 112, "100": 168 },
    deep: "#05070c",
    accent: "#d5deeb",
    light: [226, 236, 248],
    pitch: 0.75,
  },
];

// A small seeded generator, so the lights near the lens are placed the same way on every mount.
function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function MaisonSel({
  scenes = ["/design/websites/maison-sel/marin.webp", "/design/websites/maison-sel/rose.webp", "/design/websites/maison-sel/noir.webp"],
  bottles = [
    "/design/websites/maison-sel/marin-bottle.webp",
    "/design/websites/maison-sel/rose-bottle.webp",
    "/design/websites/maison-sel/noir-bottle.webp",
  ],
  start = 0,
  size: initialSize = "100",
  brand = "Maison Sel",
  sound = true,
  onScent,
  onAdd,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const water = useRef<HTMLCanvasElement>(null);
  const inner = useRef<HTMLCanvasElement>(null);
  const near = useRef<HTMLCanvasElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const scentTabs = useRef<(HTMLButtonElement | null)[]>([]);
  const flare = useRef(0);
  const tint = useRef<[number, number, number]>(SCENTS[0].light);
  const rest = useRef<[number, number]>([0.72, 0.5]); // where the light waits when nobody points
  const held = useRef(false); // a note is being hovered: the dry-down waits
  const audio = useRef<AudioContext | null>(null);

  const first = Math.max(0, Math.min(SCENTS.length - 1, Math.round(start)));
  const [on, setOn] = useState(first);
  const [prev, setPrev] = useState(first);
  const [size, setSize] = useState<Size>(initialSize);
  const [note, setNote] = useState(0);
  const [bag, setBag] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setOn((cur) => {
      if (cur !== first) setPrev(cur);
      return first;
    });
  }, [first]);
  useEffect(() => setSize(initialSize), [initialSize]);

  const scent = SCENTS[on];
  useEffect(() => {
    tint.current = SCENTS[on].light;
  }, [on]);

  // Demo reset: the button offers the bottle again after 1.8s (the bag keeps its count).
  useEffect(() => {
    if (!added) return;
    const t = setTimeout(() => setAdded(false), 1800);
    return () => clearTimeout(t);
  }, [added]);

  // The dry-down: top, heart, base take turns (it waits while a note is hovered).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => {
      if (!held.current) setNote((n) => (n + 1) % 3);
    }, 3600);
    return () => clearInterval(t);
  }, []);

  // Where the playing note is on screen: the light goes to wait there.
  const aim = useCallback(() => {
    const el = root.current;
    const d = dots.current[note];
    if (!el || !d) return;
    const r = el.getBoundingClientRect();
    const b = d.getBoundingClientRect();
    if (!r.width || !r.height) return;
    rest.current = [(b.left + b.width / 2 - r.left) / r.width, (b.top + b.height / 2 - r.top) / r.height];
  }, [note]);
  const aimNow = useRef(aim);
  useEffect(() => {
    aimNow.current = aim;
    aim();
    const t = setTimeout(aim, 950); // again once the pins have travelled to the new scene
    return () => clearTimeout(t);
  }, [aim, on]);

  // The light and the lens.
  //  · caustics: the classic "water turbulence" iteration on a small canvas, scaled up so it
  //    stays soft; pooled where the pointer is (CSS mask), and shown again inside the glass.
  //  · near the lens: a few big soft discs of light and fine salt in the air, on their own canvas.
  //  · --ms-px / --ms-py: the pointer, eased, for the planes to slide apart.
  useEffect(() => {
    const el = root.current;
    const cw = water.current;
    const ci = inner.current;
    const cn = near.current;
    if (!el || !cw || !ci || !cn) return;
    const ctx = cw.getContext("2d");
    const ctxIn = ci.getContext("2d");
    const ctxNear = cn.getContext("2d");
    if (!ctx || !ctxIn || !ctxNear) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 256;
    let H = 160;
    let img = ctx.createImageData(W, H);
    let nw = 2;
    let nh = 2;
    let rw = 1;
    const fit = () => {
      const r = el.getBoundingClientRect();
      rw = Math.max(1, r.width);
      // about 41,000 cells whatever the shape of the hero (256 × 160 on a desktop, 138 × 298 on a phone)
      const shape = Math.max(0.3, Math.min(3, r.height / rw));
      W = Math.round(Math.sqrt(41000 / shape));
      H = Math.round(W * shape);
      cw.width = ci.width = W;
      cw.height = ci.height = H;
      img = ctx.createImageData(W, H);
      nw = Math.max(2, Math.round(r.width / 2));
      nh = Math.max(2, Math.round(r.height / 2));
      cn.width = nw;
      cn.height = nh;
      aimNow.current();
    };

    const TAU = Math.PI * 2;
    const ITER = 5;
    const st = new Float64Array(ITER);
    const ct = new Float64Array(ITER);
    const drawWater = (time: number) => {
      const d = img.data;
      const boost = 1 + flare.current * 0.45;
      const [cr, cg, cb] = tint.current;
      for (let n = 0; n < ITER; n++) {
        const t = time * (1 - 3.5 / (n + 1));
        st[n] = Math.sin(t);
        ct[n] = Math.cos(t);
      }
      for (let y = 0; y < H; y++) {
        const py = (((y / W) * 2.2 * 1.3 * TAU) % TAU) - 250;
        for (let x = 0; x < W; x++) {
          const px = (((x / W) * 2.2 * TAU) % TAU) - 250;
          // i = p + (cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x)), five times;
          // the sines and cosines of i are kept and reused (angle sums), 4 calls a step instead of 6.
          let sx = Math.sin(px);
          let cx = Math.cos(px);
          let sy = Math.sin(py);
          let cy = Math.cos(py);
          let c = 1;
          for (let n = 0; n < ITER; n++) {
            const s = st[n];
            const k = ct[n];
            const ix = px + (k * cx + s * sx) + (s * cy + k * sy);
            const iy = py + (s * cy - k * sy) + (k * cx - s * sx);
            sx = Math.sin(ix);
            cx = Math.cos(ix);
            sy = Math.sin(iy);
            cy = Math.cos(iy);
            const a = (px * 0.005) / (sx * k + cx * s);
            const b = (py * 0.005) / (cy * k - sy * s);
            c += 1 / Math.sqrt(a * a + b * b);
          }
          c = 1.17 - Math.pow(c / ITER, 1.4);
          const c2 = c * c;
          const c4 = c2 * c2;
          // (… ^ 8: a net of thin bright lines, nothing between them, or it veils the picture)
          let v = (c4 * c4 * 1.3 - 0.05) * boost;
          v = v < 0 ? 0 : v > 1 ? 1 : v;
          const o = (y * W + x) * 4;
          d[o] = cr;
          d[o + 1] = cg;
          d[o + 2] = cb;
          d[o + 3] = v * 255;
        }
      }
      ctx.putImageData(img, 0, 0);
      ctxIn.putImageData(img, 0, 0);
    };

    // Near the lens: discs (big, faint, they move the most) and salt (small, bright).
    const rnd = seeded(11);
    // (kept to the open water and the corners: never over the bottle, the type or the notes)
    const zones: [number, number, number, number, number][] = [
      [0.0, 0.34, 0.11, 0.36, 7], // x0, x1, y0, y1, how many
      [0.88, 1.0, 0.11, 0.28, 3],
      [0.36, 0.5, 0.88, 1.0, 2],
      [0.92, 1.02, 0.6, 0.98, 3],
    ];
    const discs = zones.flatMap(([x0, x1, y0, y1, n]) =>
      Array.from({ length: n }, () => ({
        x: x0 + rnd() * (x1 - x0),
        y: y0 + rnd() * (y1 - y0),
        r: 0.007 + rnd() * rnd() * 0.034,
        a: 0.1 + rnd() * 0.16,
        d: 0.5 + rnd() * 0.5,
        ph: rnd() * TAU,
        sp: 0.2 + rnd() * 0.5,
      })),
    );
    const salt = Array.from({ length: 36 }, () => ({ x: rnd(), y: rnd(), r: 0.4 + rnd() * 1.0, a: 0.2 + rnd() * 0.5, d: 0.15 + rnd() * 0.3, ph: rnd() * TAU, sp: 0.5 + rnd() * 1.4 }));
    const drawNear = (time: number, px: number, py: number) => {
      const [cr, cg, cb] = tint.current;
      const k = nw / rw; // canvas pixels per CSS pixel
      const lift = 1 + flare.current * 1.2;
      ctxNear.clearRect(0, 0, nw, nh);
      ctxNear.globalCompositeOperation = "lighter";
      for (const s of discs) {
        const x = s.x * nw + Math.sin(time * 0.11 * s.sp + s.ph) * nw * 0.012 + px * s.d * 34 * k;
        const y = s.y * nh + Math.cos(time * 0.09 * s.sp + s.ph) * nh * 0.014 + py * s.d * 18 * k;
        const r = s.r * nw;
        const a = s.a * (0.7 + 0.3 * Math.sin(time * 0.4 * s.sp + s.ph)) * lift;
        const g = ctxNear.createRadialGradient(x, y, r * 0.2, x, y, r);
        g.addColorStop(0, `rgba(${cr},${cg},${cb},${(a * 0.55).toFixed(3)})`);
        g.addColorStop(0.82, `rgba(${cr},${cg},${cb},${a.toFixed(3)})`);
        g.addColorStop(1, `rgba(${cr},${cg},${cb},0)`);
        ctxNear.fillStyle = g;
        ctxNear.beginPath();
        ctxNear.arc(x, y, r, 0, TAU);
        ctxNear.fill();
      }
      for (const s of salt) {
        const x = (((s.x + time * 0.004 * s.sp) % 1) + 1) % 1;
        const y = (((s.y - time * 0.006 * s.sp) % 1) + 1) % 1;
        const a = s.a * Math.max(0, Math.sin(time * 0.9 * s.sp + s.ph)) * lift;
        if (a < 0.02 || y < 0.1) continue; // (none across the nav)
        ctxNear.fillStyle = `rgba(${cr},${cg},${cb},${Math.min(1, a).toFixed(3)})`;
        ctxNear.beginPath();
        ctxNear.arc(x * nw + px * s.d * 34 * k, y * nh + py * s.d * 18 * k, s.r * k * 1.6, 0, TAU);
        ctxNear.fill();
      }
    };

    let raf = 0;
    let visible = true;
    let last = performance.now();
    let acc = 1;
    let clock = 23;
    let lx = rest.current[0];
    let ly = rest.current[1];
    let tx = lx;
    let ty = ly;
    let px = 0;
    let py = 0;
    let pointer = false;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt * 0.42;
      flare.current = Math.max(0, flare.current - dt * 0.9);
      const gx = pointer ? tx : rest.current[0];
      const gy = pointer ? ty : rest.current[1];
      lx += (gx - lx) * (pointer ? 0.07 : 0.03);
      ly += (gy - ly) * (pointer ? 0.07 : 0.03);
      const wx = pointer ? (tx - 0.5) * 2 : 0;
      const wy = pointer ? (ty - 0.5) * 2 : 0;
      px += (wx - px) * 0.06;
      py += (wy - py) * 0.06;
      el.style.setProperty("--ms-lx", `${(lx * 100).toFixed(2)}%`);
      el.style.setProperty("--ms-ly", `${(ly * 100).toFixed(2)}%`);
      el.style.setProperty("--ms-px", px.toFixed(4));
      el.style.setProperty("--ms-py", py.toFixed(4));
      acc += dt;
      if (acc > 1 / 24) {
        acc = 0;
        drawWater(clock);
        drawNear(clock, px, py);
      }
      if (visible) raf = requestAnimationFrame(frame);
    };
    fit();
    lx = tx = rest.current[0];
    ly = ty = rest.current[1];
    el.style.setProperty("--ms-lx", `${(lx * 100).toFixed(2)}%`);
    el.style.setProperty("--ms-ly", `${(ly * 100).toFixed(2)}%`);
    drawWater(clock);
    drawNear(clock, 0, 0);
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    if (still) return () => ro.disconnect();

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width;
      ty = (e.clientY - r.top) / r.height;
      pointer = e.pointerType !== "touch" || e.buttons > 0;
    };
    const leave = () => {
      pointer = false;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      el.classList.toggle("ms-paused", !visible);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
    };
  }, []);

  useEffect(
    () => () => {
      audio.current?.close().catch(() => {});
    },
    [],
  );

  /* Sound: a struck glass, a sine and a quieter inharmonic partial, gone in 55 ms, peak ≤ 0.05.
     Silent when `sound` is false, when the page sets <html data-cd-mute="1">, and before any
     gesture (the AudioContext is only made inside a click or key press). */
  const ring = (freq: number, peak: number) => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      if (!audio.current) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        audio.current = new AC();
      }
      const ac = audio.current;
      if (ac.state === "suspended") void ac.resume();
      const t = ac.currentTime;
      const out = ac.createGain();
      out.gain.setValueAtTime(0.0001, t);
      out.gain.exponentialRampToValueAtTime(peak, t + 0.003);
      out.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      out.connect(ac.destination);
      [
        [freq, 1],
        [freq * 2.76, 0.28],
      ].forEach(([f, g]) => {
        const o = ac.createOscillator();
        const v = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        v.gain.value = g;
        o.connect(v).connect(out);
        o.start(t);
        o.stop(t + 0.06);
      });
    } catch {
      /* no audio, no problem */
    }
  };

  const pickScent = (i: number) => {
    if (i === on) return;
    setPrev(on);
    setOn(i);
    setAdded(false);
    flare.current = 0.8;
    ring(1568 * SCENTS[i].pitch, 0.04);
    onScent?.(i);
  };
  const scentKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (on + d + SCENTS.length) % SCENTS.length;
    pickScent(n);
    scentTabs.current[n]?.focus();
  };
  const pickSize = (s: Size) => {
    if (s !== size) ring((s === "50" ? 2300 : 1760) * scent.pitch, 0.032);
    setSize(s);
  };
  const add = () => {
    if (added) return;
    ring(1318 * scent.pitch, 0.05);
    flare.current = 1;
    setAdded(true);
    setBag((b) => b + 1);
    onAdd?.({ scent: scent.name, size, price: scent.price[size] });
  };
  const hold = (i: number | null) => {
    held.current = i !== null;
    if (i !== null) setNote(i);
  };

  const playing = scent.notes[note];

  return (
    <div
      ref={root}
      className={`ms-root${added ? " ms-flare" : ""}`}
      style={{ "--ms-deep": scent.deep, "--ms-accent": scent.accent, "--ms-cut-on": `url("${bottles[on] ?? bottles[0]}")` } as CSSProperties}
    >
      <style>{css}</style>

      {/* The picture. Each scent is a world: the sea (far), the bottle (its own layer). The one on show opens from the bottle outward. */}
      <div className="ms-stage" aria-hidden>
        <div className="ms-cover">
          {SCENTS.map((s, i) => (
            <div
              key={s.name}
              className={`ms-scene${i === on ? " ms-on" : i === prev ? " ms-prev" : ""}`}
              style={{ "--ms-img": `url("${scenes[i] ?? scenes[0]}")`, "--ms-cut": `url("${bottles[i] ?? bottles[0]}")` } as CSSProperties}
            >
              <div className="ms-plate" />
              <div className="ms-bottle" />
              {/* NEAR: a corner of the same stone, close to the lens and out of focus */}
              <div className="ms-fore" />
            </div>
          ))}
          {/* light through the glass: the same caustics, magnified, inside the bottle's outline; then a band of sun */}
          <div className="ms-glass">
            <canvas ref={inner} className="ms-inner" />
          </div>
          <div className="ms-glint" />
        </div>
        {/* The light: live caustics, pooled where the pointer (the sun) is. The stone cap stays out of it (it is matt). */}
        <canvas ref={water} className="ms-water" />
        <div className="ms-sun" />
        <div className="ms-cover ms-caps">
          {SCENTS.map((s, i) => (
            <div
              key={s.name}
              className={`ms-scene${i === on ? " ms-on" : i === prev ? " ms-prev" : ""}`}
              style={{ "--ms-cut": `url("${bottles[i] ?? bottles[0]}")` } as CSSProperties}
            >
              <div className="ms-cap" />
            </div>
          ))}
        </div>
      </div>

      {/* Near the lens: soft discs of light and salt in the air. */}
      <canvas ref={near} className="ms-near" aria-hidden />
      <div className="ms-shade" aria-hidden />
      <div className="ms-grain" aria-hidden />

      {/* The notes, pinned to what they are in the picture. */}
      <div className="ms-stage ms-over">
        <ol className="ms-notes" aria-label={`Notes of ${scent.name}`}>
          {scent.notes.map((n, i) => (
            <li
              key={n.stage}
              className={`ms-note${i === note ? " ms-playing" : ""}${n.left ? " ms-flip" : ""}`}
              style={{ "--ax": n.at[0], "--ay": n.at[1] } as CSSProperties}
              onPointerEnter={() => hold(i)}
              onPointerLeave={() => hold(null)}
            >
              <span
                className="ms-dot"
                ref={(d) => {
                  dots.current[i] = d;
                }}
                aria-hidden
              />
              <span className="ms-lead" aria-hidden />
              <span className="ms-chip">
                <span className="ms-chip-k">
                  {n.stage} <i>·</i> {n.when}
                </span>
                <span className="ms-chip-v" key={n.name}>
                  {n.name}
                </span>
                <span className="ms-chip-bar" aria-hidden />
              </span>
            </li>
          ))}
        </ol>
      </div>

      <header className="ms-nav">
        <a className="ms-mark" href="#">
          {brand}
        </a>
        <nav className="ms-links" aria-label="Main">
          <a href="#">Parfums</a>
          <a href="#">Discovery set</a>
          <a href="#">Refills</a>
          <a href="#">The house</a>
        </nav>
        <a href="#" className={`ms-bag${bag ? " ms-bagged" : ""}`} aria-live="polite" aria-label={`Bag, ${bag} item${bag === 1 ? "" : "s"}`}>
          Bag <span key={bag}>{bag}</span>
        </a>
      </header>

      <div className="ms-copy">
        <div className="ms-head">
          <p className="ms-eyebrow">
            <b>
              {scent.name} {scent.no}
            </b>
            <span>Eau de parfum</span>
            <span className="ms-where">
              {scent.place} · {scent.hour}
            </span>
          </p>
          <h1 className="ms-h1" key={on} aria-label={`${scent.head[0]} ${scent.head[1]}`}>
            <span aria-hidden>{scent.head[0]}</span>
            <span aria-hidden>{scent.head[1]}</span>
          </h1>
          <p className="ms-line" key={`l${on}`}>
            {scent.line}
          </p>
        </div>

        <div className="ms-shop">
          {/* the playing note, in words (it replaces the pinned labels where there is no room for them) */}
          <p className="ms-dry" aria-hidden>
            <span key={`${on}-${note}`}>
              <b>{playing.stage}</b> {playing.when} <i>·</i> {playing.name}
            </span>
          </p>

          <div className="ms-scents" role="radiogroup" aria-label="Scent" onKeyDown={scentKeys}>
            {SCENTS.map((s, i) => (
              <button
                key={s.name}
                ref={(b) => {
                  scentTabs.current[i] = b;
                }}
                type="button"
                role="radio"
                aria-checked={i === on}
                tabIndex={i === on ? 0 : -1}
                className="ms-scent"
                onClick={() => pickScent(i)}
              >
                <span className="ms-swatch" style={{ backgroundImage: `url("${scenes[i] ?? scenes[0]}")` }} aria-hidden />
                <span className="ms-scent-name">{s.name}</span>
                <span className="ms-scent-hour">{s.hour}</span>
              </button>
            ))}
          </div>

          <div className="ms-buy">
            <div className="ms-sizes" role="radiogroup" aria-label="Size">
              {(["50", "100"] as Size[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={size === s}
                  className="ms-size"
                  onClick={() => pickSize(s)}
                  onKeyDown={(e) => {
                    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                      e.preventDefault();
                      pickSize(s === "50" ? "100" : "50");
                      const sib = e.currentTarget.parentElement?.querySelector<HTMLButtonElement>(`[data-size="${s === "50" ? "100" : "50"}"]`);
                      sib?.focus();
                    }
                  }}
                  data-size={s}
                  tabIndex={size === s ? 0 : -1}
                >
                  {s} ml
                </button>
              ))}
              <span className="ms-pill" data-at={size} aria-hidden />
            </div>
            <button type="button" className={`ms-add${added ? " ms-done" : ""}`} onClick={add} aria-live="polite">
              <span className="ms-add-label">
                Add to bag
                <b key={`${on}-${size}`} className="ms-price">
                  €{scent.price[size]}
                </b>
              </span>
              <span className="ms-add-done" aria-hidden={!added}>
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {scent.name}, {size} ml
              </span>
            </button>
          </div>

          <p className="ms-proof">
            <span className="ms-stars">
              <svg viewBox="0 0 12 12" aria-hidden>
                <path d="M6 .8l1.6 3.3 3.6.5-2.6 2.5.6 3.6L6 9l-3.2 1.7.6-3.6L.8 4.6l3.6-.5z" fill="currentColor" />
              </svg>
              4.8 <i>from 2,140 reviews</i>
            </span>
            <span className="ms-ship">Free EU shipping, 30-day returns</span>
          </p>
        </div>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600&display=swap');

.ms-root {
  --ms-px: 0; --ms-py: 0; --ms-lx: 72%; --ms-ly: 50%;
  --ms-deep: #031247; --ms-accent: #a5f0ff; --ms-salt: #f4f8ff;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background-color: var(--ms-deep); transition: background-color 1s cubic-bezier(.3,.7,.2,1);
  color: var(--ms-salt);
  font-family: "Jost", ui-sans-serif, system-ui, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ms-root p, .ms-root ol, .ms-root h1 { margin: 0; padding: 0; }

/* ── The picture ─────────────────────────────────────────────────────────────
   .ms-stage is a size container, so the 3:2 picture can be laid out like
   background-size: cover with plain lengths (--cw/--ch/--cx/--cy), and the notes
   can be pinned to places IN the picture from another layer. The picture is
   kept top-aligned (the cap stays under the nav) and never grows past 112% of
   the hero's height, so the bottle always fits; on very wide heroes it sits to
   the right and fades into the ground on the left. */
.ms-stage { position: absolute; inset: 0; z-index: 0; container-type: size; overflow: hidden; pointer-events: none; }
.ms-cover, .ms-notes {
  --ch: clamp(100cqh, 66.667cqw, 112cqh);
  --cw: calc(var(--ch) * 1.5);
  /* wider than the hero: slid so the bottle keeps to the right and the open water stays under the copy;
     narrower than the hero: pushed to the right edge */
  --cx: max(100cqw - var(--cw), min(0px, 97cqw - var(--cw) * .8));
  --cy: 0px;
}
.ms-cover {
  position: absolute; left: var(--cx); top: var(--cy); width: var(--cw); height: var(--ch);
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 20%); mask-image: linear-gradient(90deg, transparent 0, #000 20%);
}
/* the stone cap again, above the light (it opens with its world, like the scene under it) */
.ms-cap {
  position: absolute; inset: 0; background: var(--ms-cut) 50% 50% / 100% 100% no-repeat; transform-origin: 65.5% 4%;
  transform: translate3d(calc(var(--ms-px) * 5px), calc(var(--ms-py) * 2px), 0) scale(1.035);
  clip-path: inset(0 0 75.5% 0);
}
.ms-scene { position: absolute; inset: 0; visibility: hidden; }
.ms-scene.ms-prev { visibility: visible; z-index: 1; }
.ms-scene.ms-on { visibility: visible; z-index: 2; animation: ms-open 1.25s cubic-bezier(.62,0,.2,1) both; }
/* (the cap of the world that is leaving goes once the new one has opened over it) */
.ms-caps .ms-scene.ms-prev { animation: ms-capout .45s .3s both; }
@keyframes ms-capout { to { opacity: 0; visibility: hidden; } }
/* a new world opens from the bottle outward */
@keyframes ms-open { from { clip-path: circle(0% at 65.5% 42%); } to { clip-path: circle(130% at 65.5% 42%); } }
/* FAR: the sea and the stone. MIDDLE: the bottle. Both grow from the top of the cap (so it never leaves the frame) and slide apart with the pointer. */
.ms-plate, .ms-bottle {
  position: absolute; inset: 0; background: 50% 50% / 100% 100% no-repeat; transform-origin: 65.5% 4%;
}
.ms-plate { background-image: var(--ms-img); transform: translate3d(calc(var(--ms-px) * -9px), calc(var(--ms-py) * -3px), 0) scale(1.035); }
.ms-bottle { background-image: var(--ms-cut); transform: translate3d(calc(var(--ms-px) * 5px), calc(var(--ms-py) * 2px), 0) scale(1.035); }
.ms-fore {
  position: absolute; right: -7%; bottom: -9%; width: 40%; height: 36%;
  background: var(--ms-img) 97% 96% / 330% auto no-repeat;
  filter: blur(1.3cqi) brightness(.72) saturate(1.1);
  -webkit-mask-image: radial-gradient(64% 70% at 66% 74%, #000 34%, transparent 78%); mask-image: radial-gradient(64% 70% at 66% 74%, #000 34%, transparent 78%);
  transform: translate3d(calc(var(--ms-px) * 30px), calc(var(--ms-py) * 14px), 0);
}
/* light through the glass */
.ms-glass, .ms-glint {
  position: absolute; inset: 0; z-index: 3; transform-origin: 65.5% 4%;
  transform: translate3d(calc(var(--ms-px) * 5px), calc(var(--ms-py) * 2px), 0) scale(1.035);
  -webkit-mask: var(--ms-cut-on) 50% 50% / 100% 100% no-repeat, linear-gradient(180deg, transparent 27%, #000 30%);
          mask: var(--ms-cut-on) 50% 50% / 100% 100% no-repeat, linear-gradient(180deg, transparent 27%, #000 30%);
  -webkit-mask-composite: source-in; mask-composite: intersect;
}
.ms-glass { mix-blend-mode: screen; opacity: .6; overflow: hidden; }
/* (laid over the hero exactly like the light outside, then magnified a little from the bottle's middle, as glass does) */
.ms-inner { position: absolute; left: calc(var(--cx) * -1); top: calc(var(--cy) * -1); width: 100cqw; height: 100cqh; transform-origin: 62% 48%; transform: scale(1.3); }
.ms-glint {
  mix-blend-mode: screen;
  background: linear-gradient(102deg, transparent 0 48.9%, rgba(255,255,255,.2) 49.6%, rgba(255,255,255,.6) 50%, rgba(255,255,255,.16) 50.5%, transparent 51.1% 100%) 58% 0 / 200% 100% no-repeat;
  animation: ms-glint 8s cubic-bezier(.35,.1,.5,.9) 5s infinite;
}
@keyframes ms-glint { 0% { background-position: 58% 0; } 50%, 100% { background-position: 16% 0; } }

/* The light: a live caustic field, pooled where the pointer (the sun) is. */
.ms-water {
  position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none;
  mix-blend-mode: screen; opacity: .9;
  -webkit-mask-image: radial-gradient(30cqi 26cqi at var(--ms-lx) var(--ms-ly), #000 0%, rgba(0,0,0,.5) 40%, rgba(0,0,0,.05) 100%);
          mask-image: radial-gradient(30cqi 26cqi at var(--ms-lx) var(--ms-ly), #000 0%, rgba(0,0,0,.5) 40%, rgba(0,0,0,.05) 100%);
}
.ms-sun {
  position: absolute; inset: 0; z-index: 1; pointer-events: none; mix-blend-mode: soft-light;
  background: radial-gradient(22cqi 20cqi at var(--ms-lx) var(--ms-ly), var(--ms-accent), transparent 70%);
  opacity: .7;
}
.ms-flare .ms-sun { animation: ms-sunflare 1.4s cubic-bezier(.2,.7,.2,1); }
@keyframes ms-sunflare { 0% { filter: brightness(1); opacity: .7; } 18% { filter: brightness(1.8); opacity: 1; } 100% { filter: brightness(1); opacity: .7; } }
/* NEAR: the lens. */
.ms-near { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; mix-blend-mode: screen; filter: blur(.12cqi); }
/* shade for the type: left, top (nav) and bottom, in a neutral dark so it suits the three worlds */
.ms-shade {
  position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background:
    radial-gradient(46cqi 40cqi at 0% 100%, rgba(3,5,12,.62), rgba(3,5,12,0) 72%),
    linear-gradient(90deg, rgba(3,5,12,.62) 0%, rgba(3,5,12,.34) 26%, rgba(3,5,12,0) 52%),
    linear-gradient(180deg, rgba(3,5,12,.5) 0%, rgba(3,5,12,0) 15%),
    linear-gradient(0deg, rgba(3,5,12,.55) 0%, rgba(3,5,12,0) 30%);
}
.ms-grain {
  position: absolute; inset: 0; z-index: 2; pointer-events: none; opacity: .13; mix-blend-mode: overlay;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ── The notes, pinned to the picture ──────────────────────────────────────── */
.ms-over { z-index: 4; overflow: visible; }
.ms-notes { position: absolute; inset: 0; list-style: none; transform: translate3d(calc(var(--ms-px) * -4px), 0, 0); }
.ms-note {
  position: absolute; display: flex; align-items: center; pointer-events: auto; cursor: default;
  left: calc(var(--cx) + var(--ax) * var(--cw)); top: calc(var(--cy) + var(--ay) * var(--ch));
  height: 0; transition: left .9s cubic-bezier(.3,.8,.2,1), top .9s cubic-bezier(.3,.8,.2,1);
}
.ms-dot {
  position: relative; flex: none; width: 9px; height: 9px; margin-left: -4.5px; border-radius: 50%;
  background: var(--ms-salt); box-shadow: 0 0 0 1px rgba(3,5,12,.25), 0 0 12px rgba(255,255,255,.6);
  transition: transform .4s cubic-bezier(.3,1.5,.5,1);
}
.ms-dot::after {
  content: ""; position: absolute; inset: -9px; border-radius: 50%; border: 1px solid var(--ms-salt); opacity: 0; transform: scale(.4);
}
.ms-playing .ms-dot { transform: scale(1.25); }
.ms-playing .ms-dot::after { animation: ms-ping 1.8s cubic-bezier(.2,.7,.3,1) infinite; }
@keyframes ms-ping { 0% { opacity: .9; transform: scale(.4); } 100% { opacity: 0; transform: scale(1.5); } }
.ms-lead { flex: none; width: 30px; height: 1px; background: linear-gradient(90deg, rgba(244,248,255,.9), rgba(244,248,255,.35)); transform-origin: 0 50%; }
.ms-chip {
  position: relative; flex: none; display: grid; gap: 1px; min-width: 132px; padding: 9px 14px 10px; border-radius: 12px; overflow: hidden;
  background: rgba(3,5,12,.4); box-shadow: inset 0 0 0 1px rgba(244,248,255,.14);
  -webkit-backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3);
  opacity: .86; transition: opacity .5s, background .5s;
}
.ms-playing .ms-chip, .ms-note:hover .ms-chip { opacity: 1; background: rgba(3,5,12,.5); }
.ms-chip-k { font-size: 10px; font-weight: 500; letter-spacing: .14em; text-transform: uppercase; color: rgba(244,248,255,.66); white-space: nowrap; }
.ms-chip-k i { font-style: normal; opacity: .6; margin: 0 2px; }
.ms-chip-v { font-size: 17px; font-weight: 400; letter-spacing: -.005em; white-space: nowrap; animation: ms-word .7s cubic-bezier(.2,.8,.2,1) both; }
.ms-chip-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 1.5px; background: var(--ms-accent); transform: scaleX(0); transform-origin: 0 50%; transition: background-color 1s; }
.ms-playing .ms-chip-bar { animation: ms-fill 3.6s linear both; }
@keyframes ms-fill { to { transform: scaleX(1); } }
@keyframes ms-word { from { opacity: 0; transform: translateY(8px); filter: blur(4px); } }
/* a note near the right edge puts its label on the left of its pin */
.ms-flip { flex-direction: row-reverse; translate: -100% 0; }
.ms-flip .ms-lead { background: linear-gradient(270deg, rgba(244,248,255,.9), rgba(244,248,255,.35)); }
.ms-flip .ms-dot { margin-left: 0; margin-right: -4.5px; }

/* ── Nav ───────────────────────────────────────────────────────────────────── */
.ms-nav {
  position: absolute; z-index: 6; inset: 30px 3.2cqi auto; display: flex; align-items: center; gap: 44px;
  font-size: 14px; letter-spacing: .01em;
}
.ms-nav a { color: inherit; text-decoration: none; }
.ms-mark { font-weight: 500; font-size: 15px; letter-spacing: .34em; text-transform: uppercase; white-space: nowrap; }
.ms-links { display: flex; gap: 28px; margin-right: auto; }
.ms-links a { opacity: .74; transition: opacity .2s; }
.ms-links a:hover { opacity: 1; }
.ms-bag { display: inline-flex; align-items: center; gap: 10px; margin-left: auto; font-weight: 500; }
.ms-bag span {
  display: inline-grid; place-items: center; min-width: 24px; height: 24px; padding: 0 7px; border-radius: 999px;
  box-shadow: inset 0 0 0 1px rgba(244,248,255,.5); font-size: 12px; font-variant-numeric: tabular-nums;
  transition: background .3s, color .3s;
}
.ms-bagged span { background: var(--ms-salt); color: var(--ms-deep); animation: ms-bump .55s cubic-bezier(.3,1.7,.5,1); }
@keyframes ms-bump { 40% { transform: scale(1.28); } }
.ms-root a:focus-visible, .ms-root button:focus-visible { outline: 1.5px solid var(--ms-accent); outline-offset: 3px; border-radius: 999px; }

/* ── Copy and shop ─────────────────────────────────────────────────────────── */
.ms-copy {
  position: absolute; z-index: 5; left: 3.2cqi; bottom: 38px; top: 96px; width: min(39cqi, 560px);
  display: flex; flex-direction: column; justify-content: flex-end; gap: 34px;
}
.ms-eyebrow { display: flex; flex-wrap: nowrap; white-space: nowrap; align-items: center; gap: 6px 12px; font-size: 12px; letter-spacing: .16em; text-transform: uppercase; color: rgba(244,248,255,.7); }
.ms-eyebrow b { font-weight: 500; color: var(--ms-salt); }
.ms-eyebrow span::before { content: ""; display: inline-block; width: 14px; height: 1px; margin-right: 12px; vertical-align: middle; background: rgba(244,248,255,.4); }
.ms-h1 {
  margin-top: 18px; font-weight: 400; font-size: clamp(40px, 5.3cqi, 88px); line-height: .98; letter-spacing: -.028em; white-space: nowrap;
}
.ms-h1 span { display: block; animation: ms-rise 1s cubic-bezier(.16,.8,.2,1) both; }
.ms-h1 span + span { color: var(--ms-accent); animation-delay: .09s; transition: color 1s; }
@keyframes ms-rise { from { opacity: 0; transform: translateY(.34em); filter: blur(10px); } }
.ms-line {
  margin-top: 30px; max-width: 25.5em; font-size: 16.5px; line-height: 1.5; font-weight: 400; color: rgba(244,248,255,.84); text-wrap: pretty;
  animation: ms-rise 1s .16s cubic-bezier(.16,.8,.2,1) both;
}

.ms-shop { display: grid; gap: 14px; justify-items: start; }
.ms-dry { display: none; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: rgba(244,248,255,.74); }
.ms-dry span { display: inline-block; animation: ms-word .6s cubic-bezier(.2,.8,.2,1) both; }
.ms-dry b { font-weight: 500; color: var(--ms-accent); margin-right: 4px; }
.ms-dry i { font-style: normal; opacity: .5; margin: 0 4px; }

/* scents: a real swatch of each sea */
.ms-scents { display: flex; gap: 6px; margin-left: -8px; }
.ms-scent {
  display: grid; grid-template-columns: auto auto; grid-template-rows: auto auto; column-gap: 10px; align-items: center; text-align: left;
  padding: 7px 14px 7px 8px; border: 0; border-radius: 999px; background: none; color: inherit; font: inherit; cursor: pointer;
  opacity: .62; transition: opacity .3s, background .3s;
}
.ms-scent:hover { opacity: .9; }
.ms-scent[aria-checked="true"] { opacity: 1; background: rgba(244,248,255,.1); box-shadow: inset 0 0 0 1px rgba(244,248,255,.16); }
.ms-swatch {
  grid-row: 1 / 3; width: 30px; height: 30px; border-radius: 50%; background-size: 1100% auto; background-position: 22% 46%;
  box-shadow: inset 0 0 0 1px rgba(244,248,255,.35); transition: transform .45s cubic-bezier(.3,1.5,.5,1), box-shadow .3s;
}
.ms-scent[aria-checked="true"] .ms-swatch { transform: scale(1.08); box-shadow: inset 0 0 0 1px rgba(244,248,255,.5), 0 0 0 2px var(--ms-deep), 0 0 0 3.5px var(--ms-salt); }
.ms-scent-name { font-size: 14.5px; font-weight: 500; line-height: 1.15; white-space: nowrap; }
.ms-scent-hour { font-size: 11px; letter-spacing: .1em; line-height: 1.15; color: rgba(244,248,255,.62); font-variant-numeric: tabular-nums; }

.ms-buy { display: flex; align-items: center; gap: 10px; }
.ms-sizes {
  position: relative; display: grid; grid-template-columns: 1fr 1fr; height: 54px; padding: 4px; border-radius: 999px;
  background: rgba(3,5,12,.38); box-shadow: inset 0 0 0 1px rgba(244,248,255,.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3);
}
.ms-size {
  position: relative; z-index: 1; min-width: 76px; border: 0; background: none; cursor: pointer; color: var(--ms-salt);
  font: inherit; font-size: 14px; font-weight: 500; border-radius: 999px; transition: color .3s;
}
.ms-size[aria-checked="true"] { color: var(--ms-deep); }
.ms-pill {
  position: absolute; z-index: 0; top: 4px; bottom: 4px; left: 4px; width: calc(50% - 4px); border-radius: 999px;
  background: var(--ms-salt); transition: transform .5s cubic-bezier(.3,1.5,.5,1);
}
.ms-pill[data-at="100"] { transform: translateX(100%); }
.ms-add {
  position: relative; height: 54px; min-width: 232px; padding: 0 26px; border: 0; border-radius: 999px; cursor: pointer;
  background: var(--ms-salt); color: var(--ms-deep); font: inherit; font-size: 15px; font-weight: 500; letter-spacing: .005em;
  overflow: hidden; transition: background .3s, color 1s, transform .25s cubic-bezier(.3,1.5,.5,1);
}
.ms-add:hover { background: #fff; }
.ms-add:active { transform: scale(.97); }
.ms-add-label, .ms-add-done {
  display: flex; align-items: center; justify-content: center; gap: 12px; position: absolute; inset: 0; white-space: nowrap;
  transition: transform .45s cubic-bezier(.2,.8,.2,1), opacity .3s;
}
.ms-price { display: inline-block; font-weight: 500; font-variant-numeric: tabular-nums; padding-left: 12px; border-left: 1px solid rgba(3,5,12,.22); animation: ms-roll .55s cubic-bezier(.3,1.6,.5,1) both; }
@keyframes ms-roll { from { transform: translateY(70%); opacity: 0; } }
.ms-add-done { transform: translateY(100%); opacity: 0; gap: 9px; }
.ms-add-done svg { width: 16px; height: 16px; }
.ms-done .ms-add-label { transform: translateY(-100%); opacity: 0; }
.ms-done .ms-add-done { transform: none; opacity: 1; }

.ms-proof { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 18px; margin-top: 4px; font-size: 13px; color: rgba(244,248,255,.7); }
.ms-stars { display: inline-flex; align-items: center; gap: 6px; color: var(--ms-salt); font-weight: 500; font-variant-numeric: tabular-nums; }
.ms-stars svg { width: 12px; height: 12px; color: var(--ms-accent); transition: color 1s; }
.ms-stars i { font-style: normal; font-weight: 400; color: rgba(244,248,255,.7); }

.ms-paused .ms-glint, .ms-paused .ms-chip-bar, .ms-paused .ms-dot::after { animation-play-state: paused; }

@container (max-width: 1280px) {
  /* Less room beside the bottle: the pinned labels go (the dots stay, the playing note is said in words),
     and the stone that now runs under the copy is put in shade, so no line of type sits on bright salt. */
  .ms-chip, .ms-lead { display: none; }
  .ms-dry { display: block; }
  .ms-where { display: none; }
  .ms-shade::before {
    content: ""; position: absolute; inset: 0;
    background: linear-gradient(90deg, rgba(3,5,12,.8) 0, rgba(3,5,12,.7) 44cqi, rgba(3,5,12,0) 64cqi);
    -webkit-mask-image: linear-gradient(0deg, #000 0, #000 44%, transparent 68%); mask-image: linear-gradient(0deg, #000 0, #000 44%, transparent 68%);
  }
}
@container (max-width: 1100px) {
  .ms-links { display: none; }
  .ms-copy { width: min(48cqi, 520px); }
}
@container (max-width: 560px) {
  /* Phone: recomposed around the bottle. The picture is a band in the middle (it fades into the
     ground above and below), the headline sits over the sea above the cap, the shop at the bottom. */
  .ms-cover, .ms-notes { --ch: 68cqh; --cw: calc(var(--ch) * 1.5); --cy: 20.5cqh; --cx: calc(50cqw - var(--cw) * .655); }
  .ms-cover {
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 15%, #000 80%, transparent 100%);
            mask-image: linear-gradient(180deg, transparent 0, #000 15%, #000 80%, transparent 100%);
  }
  .ms-fore { display: none; }
  .ms-shade::before { content: none; }
  .ms-shade { background: linear-gradient(180deg, rgba(3,5,12,.5) 0%, rgba(3,5,12,.1) 30%, rgba(3,5,12,0) 46%), linear-gradient(0deg, rgba(3,5,12,.82) 0%, rgba(3,5,12,.6) 21%, rgba(3,5,12,0) 36%); }
  .ms-nav { inset: 20px 20px auto; }
  .ms-mark { font-size: 13.5px; letter-spacing: .3em; }
  .ms-copy { left: 20px; right: 20px; top: 70px; bottom: 18px; width: auto; justify-content: space-between; gap: 0; }
  .ms-eyebrow { font-size: 10.5px; letter-spacing: .14em; gap: 4px 9px; }
  .ms-eyebrow span::before { width: 10px; margin-right: 9px; }
  .ms-where { display: none; }
  .ms-h1 { margin-top: 12px; font-size: 9.2cqi; }
  .ms-line { display: none; }
  .ms-shop { gap: 11px; justify-items: stretch; }
  .ms-dry { font-size: 11px; }
  .ms-scents { margin-left: 0; gap: 4px; justify-content: space-between; }
  .ms-scent { padding: 6px 10px 6px 6px; column-gap: 7px; }
  .ms-swatch { width: 26px; height: 26px; }
  .ms-scent-name { font-size: 13px; }
  .ms-scent-hour { font-size: 10px; }
  .ms-buy { gap: 8px; }
  .ms-sizes { height: 52px; }
  .ms-size { min-width: 62px; font-size: 13px; }
  .ms-add { flex: 1; min-width: 0; height: 52px; padding: 0 12px; font-size: 14px; }
  .ms-add-label { gap: 9px; }
  .ms-price { padding-left: 9px; }
  .ms-proof { font-size: 12px; justify-content: space-between; margin-top: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .ms-scene.ms-on { animation: ms-fade .3s both; }
  .ms-h1 span, .ms-line, .ms-chip-v, .ms-dry span, .ms-price, .ms-bagged span, .ms-playing .ms-chip-bar, .ms-playing .ms-dot::after, .ms-flare .ms-sun { animation: none; }
  .ms-glint { animation: none; opacity: 0; }
  .ms-pill, .ms-add-label, .ms-add-done, .ms-note { transition: none; }
}
@keyframes ms-fade { from { opacity: 0; } }
`;
