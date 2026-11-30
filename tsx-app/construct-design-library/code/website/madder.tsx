"use client";
// Construct Design · madder. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=madder

/**
 * MADDER · website hero
 *
 * The shop hero of a clothing label that dyes every piece to order. Six
 * garments, cut in undyed cotton, hang on a steel rail that curves away into
 * a daylight studio. Flick the rail: it carries its speed, the hangers swing
 * behind the movement and settle, and each piece that passes the middle gives
 * a small click. The piece in the middle is the one you are buying: it hangs
 * nearest, sharp, its shadow on the wall.
 * Pick a colour and the dye climbs the cloth from the hem to the collar while
 * the piece dips on its hanger; the wall takes a little of the colour and so
 * does the headline. Pick a size and the piece and its measured length follow.
 * "Add to bag" adds it.
 *
 * The cloth is ONE photograph of six undyed pieces. Every colour is that
 * photograph multiplied by a flat dye colour, cut to the garment's own shape,
 * so a new colour is one line in DYES.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Madder />
 *   <Madder brand="Madder" onAdd={(line) => cart.add(line)} />
 *
 * Props
 *   wall       the studio wall (1536×1024)                        "/design/websites/madder/wall.webp"
 *   garments   a 3×2 sprite of six undyed pieces on hangers (alpha, 700×1000 cells, hook at the top centre)
 *                                                                 "/design/websites/madder/garments.webp"
 *   brand      the wordmark                                       "Madder"
 *   cta        the main button (the price is added)               "Add to bag"
 *   onAdd      called with { piece, colour, size, price }
 *   sound      a click per piece passing, a soft note for the dye true
 *
 * Pointer: drag or flick the rail, or click a piece to bring it to the middle.
 * Keyboard: focus the rail and use the arrow keys; colours and sizes are radio
 * buttons. Sound starts only after a first click or key press and is silent
 * while the gallery is muted (html[data-cd-mute="1"]).
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query. Paused off screen. Left alone, the
 * rail moves on by one piece every few seconds until someone touches it.
 * Reduced motion: the rail steps without swing, the colour changes at once,
 * nothing moves by itself.
 * The "Added" state clears itself after 1.9 s so the next visitor can try it.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";

type Line = { piece: string; colour: string; size: string; price: number };
type Props = {
  wall?: string;
  garments?: string;
  brand?: string;
  cta?: string;
  onAdd?: (line: Line) => void;
  sound?: boolean;
};

// The six pieces, in the order of the sprite's cells. top/bot/left = where the cloth starts and ends in
// its cell (fractions), chest/length = size M in cm, dye = the colour it hangs in until someone changes it.
type Piece = { name: string; cloth: string; price: number; chest: number; length: number; dye: number; top: number; bot: number; left: number };
const PIECES: Piece[] = [
  { name: "Heavy tee", cloth: "280 g jersey", price: 48, chest: 58, length: 71, dye: 3, top: 0.136, bot: 0.687, left: 0.139 },
  { name: "Loopback crew", cloth: "420 g loopback", price: 95, chest: 61, length: 68, dye: 6, top: 0.135, bot: 0.693, left: 0.143 },
  { name: "Hoodie", cloth: "480 g brushed fleece", price: 118, chest: 63, length: 70, dye: 5, top: 0.084, bot: 0.698, left: 0.151 },
  { name: "Overshirt", cloth: "9 oz twill", price: 128, chest: 60, length: 75, dye: 2, top: 0.096, bot: 0.723, left: 0.164 },
  { name: "Chore jacket", cloth: "12 oz canvas", price: 165, chest: 59, length: 72, dye: 1, top: 0.093, bot: 0.697, left: 0.147 },
  { name: "Car coat", cloth: "bonded cotton twill", price: 240, chest: 62, length: 102, dye: 4, top: 0.086, bot: 0.978, left: 0.086 },
];
// hex = what the cloth is multiplied by; text = the same colour, dark enough to read on the pale wall.
const DYES = [
  { name: "Undyed", hex: "#efe8d9", text: "#111315" },
  { name: "Madder", hex: "#b1242b", text: "#a41d25" },
  { name: "Indigo", hex: "#233b72", text: "#233b72" },
  { name: "Weld", hex: "#dcae1c", text: "#7a5a00" },
  { name: "Walnut", hex: "#6a4732", text: "#5c3c29" },
  { name: "Nettle", hex: "#5f7343", text: "#44592b" },
  { name: "Woad", hex: "#7fa5c9", text: "#2b5c8c" },
  { name: "Iron", hex: "#2a2a2d", text: "#111315" },
];
const SIZES = ["XS", "S", "M", "L", "XL"];
const SIZE_K = [0.94, 0.97, 1, 1.03, 1.06]; // how much bigger the piece hangs
const N = PIECES.length;
const START = 4; // the chore jacket, in madder
const STEP = 0.5; // the angle between two hangers on the rail (radians)
const DEPTH = 2.6; // how fast the rail falls away: the neighbours hang at 3/4 size, the next at under half
const HOOK = 0.012; // the hook's apex in its cell
const OMEGA = [7.6, 7.2, 6.8, 6.6, 6.3, 5.2]; // each piece swings at its own pace (the coat slowest)

type AudioWin = Window & { webkitAudioContext?: typeof AudioContext };
const mod = (a: number, n: number) => ((a % n) + n) % n;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function Madder({
  wall = "/design/websites/madder/wall.webp",
  garments = "/design/websites/madder/garments.webp",
  brand = "Madder",
  cta = "Add to bag",
  onAdd,
  sound = true,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLDivElement | null)[]>([]);
  const rule = useRef<HTMLDivElement>(null);
  const rail = useRef<SVGGElement>(null);
  // The rail: where it is (in pieces), how fast, where it is going.
  const sim = useRef({ pos: START, vel: 0, target: START, down: false, drag: false, downI: -1, lastX: 0, lastT: 0, moved: 0, human: 0, touched: false, spacing: 360 });
  const wipe = useRef<{ i: number; t0: number } | null>(null);
  const nudge = useRef({ dip: 0, swing: 0 });
  const ptr = useRef({ x: 0, y: 0 });
  const audio = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  const lastTick = useRef(0);
  const resetT = useRef(0);
  const selRef = useRef(START);
  const sizeRef = useRef(2);
  const [sel, setSel] = useState(START);
  const [dyes, setDyes] = useState<number[]>(() => PIECES.map((p) => p.dye));
  const [was, setWas] = useState<number[]>(() => PIECES.map((p) => p.dye));
  const [size, setSize] = useState(2);
  const [bag, setBag] = useState(0);
  const [added, setAdded] = useState(false);

  // Three small sounds: a hanger clicking past, the dye going in, the piece landing in the bag.
  const play = useCallback(
    (kind: "tick" | "dye" | "add") => {
      if (!sound || !armed.current || document.documentElement.dataset.cdMute === "1") return;
      const now = performance.now();
      if (kind === "tick" && now - lastTick.current < 38) return;
      lastTick.current = now;
      try {
        if (!audio.current) {
          const AC = window.AudioContext || (window as AudioWin).webkitAudioContext;
          if (!AC) return;
          audio.current = new AC();
        }
        const ctx = audio.current;
        if (ctx.state === "suspended") void ctx.resume();
        const note = (type: OscillatorType, f0: number, f1: number, peak: number, len: number, at = 0) => {
          const t = ctx.currentTime + at;
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = type;
          o.frequency.setValueAtTime(f0, t);
          o.frequency.exponentialRampToValueAtTime(f1, t + len);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(peak, t + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t + len);
          o.connect(g).connect(ctx.destination);
          o.start(t);
          o.stop(t + len + 0.01);
        };
        if (kind === "tick") note("triangle", 2100 + Math.random() * 300, 1500, 0.03, 0.03);
        else if (kind === "dye") note("sine", 190, 330, 0.05, 0.06);
        else {
          note("sine", 660, 640, 0.045, 0.05);
          note("sine", 990, 970, 0.04, 0.055, 0.07);
        }
      } catch {
        /* no audio */
      }
    },
    [sound],
  );

  // One loop: the rail (a spring toward the piece it is going to), the hangers (pendulums pushed by the
  // rail's acceleration), the dye climbing, and the planes easing apart under the pointer.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const S = sim.current;
    const K = still ? 420 : 74; // spring
    const C = still ? 41 : 12.5; // damping (a little under critical: it overshoots once)
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let lastAuto = last + 1200;
    let W = 1;
    let H = 1;
    let cw = 1;
    let ch = 1;
    let R = 1;
    let cx = 0;
    let railY = 0;
    let drop = 0;
    let prevVel = 0;
    let dipY = 0;
    let dipV = 0;
    let kSize = 1;
    let px = 0;
    let py = 0;
    const sw = PIECES.map(() => ({ a: 0, v: 0 }));
    const looks: string[] = PIECES.map(() => "");
    let intro = !still; // while the rail runs in, the page already names the piece it will stop on

    // A point on the rail, `d` pieces from the middle. The rail is an arc that sweeps back on both
    // sides: farther round it a piece is smaller (s), lower, and turned away (phi).
    const at = (d: number) => {
      const phi = d * STEP;
      const s = 1 / (1 + DEPTH * (1 - Math.cos(phi)));
      return { x: cx + R * Math.sin(phi), y: railY + drop * (1 - s), s, phi };
    };

    const fit = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      const tall = W <= 640;
      ch = tall ? H * 0.465 : Math.min(H * 0.78, W * 0.52);
      cw = ch * 0.7;
      R = tall ? W * 0.95 : Math.max(W * 0.56, cw * 1.56);
      cx = W * 0.5;
      railY = tall ? H * 0.256 : H * 0.1;
      drop = tall ? 40 : 120;
      S.spacing = R * STEP;
      el.style.setProperty("--md-cw", `${cw.toFixed(1)}px`);
      el.style.setProperty("--md-ch", `${ch.toFixed(1)}px`);
      el.style.setProperty("--md-cx", `${cx.toFixed(1)}px`);
      el.style.setProperty("--md-rail", `${railY.toFixed(1)}px`);
      // Draw the rail.
      const g = rail.current;
      if (g) {
        let d = "";
        for (let i = -34; i <= 34; i++) {
          const p = at((i / 34) * 3.1);
          d += `${i === -34 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }
        g.querySelectorAll("path").forEach((p) => p.setAttribute("d", d));
        // The two flanges where its brackets meet the wall.
        g.querySelectorAll("circle").forEach((c, i) => {
          const p = at(i ? 1.5 : -1.5);
          c.setAttribute("cx", p.x.toFixed(1));
          c.setAttribute("cy", p.y.toFixed(1));
          c.setAttribute("r", (7 * p.s + 2.5).toFixed(1));
        });
      }
    };

    const frame = (now: number) => {
      const dt = Math.min(0.033, (now - last) / 1000) || 0.016;
      last = now;
      if (!S.drag) {
        S.vel += (-K * (S.pos - S.target) - C * S.vel) * dt;
        S.pos += S.vel * dt;
        if (Math.abs(S.pos - S.target) < 0.0004 && Math.abs(S.vel) < 0.003) {
          S.pos = S.target;
          S.vel = 0;
        }
        // Left alone, it moves on by one piece.
        if (!still && now - S.human > (S.touched ? 16000 : 5200) && now - lastAuto > 5200) {
          S.target = Math.round(S.target) + 1;
          lastAuto = now;
        }
      }
      const ax = clamp(-(S.vel - prevVel) / dt, -70, 70); // the rail's acceleration, as the hangers feel it
      prevVel = S.vel;
      if (intro && Math.abs(S.pos - S.target) < 0.5) intro = false;
      const n = intro ? selRef.current : mod(Math.round(S.pos), N);
      if (n !== selRef.current) {
        selRef.current = n;
        setSel(n);
        play("tick");
      }
      if (nudge.current.dip) {
        dipV += 230 * nudge.current.dip;
        sw[n].v += 26 * nudge.current.swing;
        nudge.current = { dip: 0, swing: 0 };
      }
      dipV += (-150 * dipY - 13 * dipV) * dt;
      dipY += dipV * dt;
      kSize += (SIZE_K[sizeRef.current] - kSize) * (still ? 1 : 0.16);
      px += (ptr.current.x - px) * 0.06;
      py += (ptr.current.y - py) * 0.06;
      el.style.setProperty("--md-px", px.toFixed(4));
      el.style.setProperty("--md-py", py.toFixed(4));

      let selTop = 0;
      let selK = 1;
      for (let i = 0; i < N; i++) {
        const node = els.current[i];
        if (!node) continue;
        let d = mod(i - S.pos, N);
        if (d >= N / 2) d -= N;
        const a = Math.abs(d);
        const p = at(d);
        const w = sw[i];
        if (!still) {
          const om = OMEGA[i];
          w.v += (-om * om * w.a - 2 * 0.13 * om * w.v + ax * 5.4) * dt;
          w.a = clamp(w.a + w.v * dt, -17, 17);
        }
        const focus = Math.max(0, 1 - a);
        const k = p.s * (1 + (kSize - 1) * focus);
        const idle = still ? 0 : Math.sin(now / 1900 + i * 1.3) * 0.4;
        const top = p.y - (HOOK * ch + ch * 0.011) * k + dipY * focus;
        node.style.transform = `translate3d(${(p.x - cw / 2).toFixed(1)}px, ${top.toFixed(1)}px, 0) scale(${k.toFixed(4)}) perspective(1400px) rotateY(${(((p.phi * 180) / Math.PI) * 0.9).toFixed(2)}deg) rotate(${(w.a + idle).toFixed(2)}deg)`;
        // Farther round the rail: softer, paler, and gone before it turns its back.
        const blur = Math.round(Math.min(3.2, a * 1.3) * 4) / 4;
        const look = `${blur}|${Math.round(a * 5)}`;
        if (look !== looks[i]) {
          looks[i] = look;
          node.style.filter = `${blur ? `blur(${blur}px) ` : ""}drop-shadow(${Math.round(20 * p.s)}px ${Math.round(24 * p.s)}px ${Math.round(18 + a * 6)}px rgba(22,26,32,${(0.34 - Math.min(0.2, a * 0.07)).toFixed(2)}))`;
          node.style.zIndex = String(60 - Math.round(a * 10));
        }
        node.style.opacity = clamp((2.75 - a) / 0.8, 0, 1).toFixed(3);
        if (i === n) {
          selTop = top;
          selK = k;
        }
      }

      // The dye climbs from the hem to the collar.
      const wp = wipe.current;
      if (wp) {
        const node = els.current[wp.i];
        const pc = PIECES[wp.i];
        const t = still ? 1 : clamp((now - wp.t0) / 1050, 0, 1);
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const from = (1 - pc.bot) * 100 - 16;
        const to = (1 - pc.top) * 100 + 6;
        node?.style.setProperty("--md-w", t >= 1 ? "130%" : `${(from + (to - from) * e).toFixed(2)}%`);
        if (t >= 1) wipe.current = null;
      }

      // The length rule beside the piece in the middle; it steps aside while the rail moves.
      const r = rule.current;
      if (r) {
        const pc = PIECES[n];
        const off = Math.abs(S.pos - Math.round(S.pos));
        r.style.opacity = clamp(1 - off * 7 - Math.abs(S.vel) * 1.4, 0, 1).toFixed(2);
        r.style.transform = `translate3d(${(cx - (0.5 - pc.left) * cw * selK - 20).toFixed(1)}px, ${(selTop + pc.top * ch * selK).toFixed(1)}px, 0)`;
        r.style.height = `${((pc.bot - pc.top) * ch * selK).toFixed(1)}px`;
      }
      raf = visible && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf && visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    fit();
    if (!still) S.pos = START - 2.4; // the rail runs in from the side and the hangers swing to a stop
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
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
  }, [play]);

  useEffect(
    () => () => {
      window.clearTimeout(resetT.current);
      void audio.current?.close();
    },
    [],
  );

  const touch = () => {
    armed.current = true;
    sim.current.human = performance.now();
    sim.current.touched = true;
  };
  const step = (d: number) => {
    touch();
    sim.current.target = Math.round(sim.current.target) + d;
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button) return;
    touch();
    const S = sim.current;
    const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-i]");
    Object.assign(S, { down: true, drag: false, moved: 0, lastX: e.clientX, lastT: performance.now(), downI: hit ? Number(hit.dataset.i) : -1 });
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const S = sim.current;
    if (!S.down) return;
    const now = performance.now();
    const dx = e.clientX - S.lastX;
    S.moved += Math.abs(dx);
    if (!S.drag && S.moved > 5) S.drag = true;
    if (S.drag) {
      const dp = -dx / S.spacing;
      const dt = Math.max(0.008, (now - S.lastT) / 1000);
      S.pos += dp;
      S.vel = S.vel * 0.45 + (dp / dt) * 0.55;
      S.human = now;
    }
    S.lastX = e.clientX;
    S.lastT = now;
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const S = sim.current;
    if (!S.down) return;
    S.down = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    if (S.drag) {
      S.drag = false;
      if (performance.now() - S.lastT > 90) S.vel = 0; // it was held still before letting go
      S.vel = clamp(S.vel, -11, 11);
      S.target = Math.round(S.pos + S.vel * 0.24); // a flick carries it on
    } else if (S.downI >= 0) {
      // A click on a piece brings it to the middle.
      let d = mod(S.downI - Math.round(S.target), N);
      if (d >= N / 2) d -= N;
      S.target = Math.round(S.target) + d;
    }
  };
  const onKey = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    step(d);
  };

  const piece = PIECES[sel];
  const dye = DYES[dyes[sel]];
  const grow = size - 2;
  const length = piece.length + grow * 2;
  const chest = piece.chest + grow * 2.5;
  const pickDye = (n: number) => {
    touch();
    const i = selRef.current;
    if (dyes[i] === n) return;
    const pc = PIECES[i];
    els.current[i]?.style.setProperty("--md-w", `${((1 - pc.bot) * 100 - 16).toFixed(2)}%`);
    wipe.current = { i, t0: performance.now() };
    nudge.current = { dip: 1, swing: n > dyes[i] ? 1 : -1 };
    setWas((v) => v.map((x, k) => (k === i ? dyes[i] : x)));
    setDyes((v) => v.map((x, k) => (k === i ? n : x)));
    play("dye");
  };
  const pickSize = (n: number) => {
    touch();
    if (n === size) return;
    nudge.current = { dip: 0.35, swing: n > size ? 0.5 : -0.5 };
    sizeRef.current = n;
    setSize(n);
    play("tick");
  };
  const add = () => {
    touch();
    setBag((b) => b + 1);
    setAdded(true);
    play("add");
    onAdd?.({ piece: piece.name, colour: dye.name, size: SIZES[size], price: piece.price });
    // Demo only: clear the "Added" state so the next visitor can try it.
    window.clearTimeout(resetT.current);
    resetT.current = window.setTimeout(() => setAdded(false), 1900);
  };

  return (
    <div
      ref={root}
      className={added ? "md-root md-added" : "md-root"}
      style={{ "--md-wall": `url("${wall}")`, "--md-sprite": `url("${garments}")`, "--md-dye": dye.hex, "--md-text": dye.text } as CSSProperties}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        ptr.current = { x: (e.clientX - r.left) / r.width - 0.5, y: (e.clientY - r.top) / r.height - 0.5 };
      }}
      onPointerLeave={() => (ptr.current = { x: 0, y: 0 })}
      onKeyDown={() => (armed.current = true)}
    >
      <style>{css}</style>

      {/* Far: the wall and its window light. The colour of the piece in the middle bounces onto it. */}
      <div className="md-wall" aria-hidden />
      <div className="md-pool" aria-hidden />
      <div className="md-bounce" aria-hidden />

      {/* Mid: the rail and what hangs on it. */}
      <div
        className="md-stage"
        role="group"
        aria-roledescription="carousel"
        aria-label={`The six pieces. ${piece.name} in ${dye.name} is in the middle.`}
        tabIndex={0}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onKey}
      >
        <svg className="md-rail" aria-hidden>
          <defs>
            <linearGradient id={`${uid}f`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#15171a" stopOpacity="0" />
              <stop offset=".16" stopColor="#15171a" stopOpacity=".9" />
              <stop offset=".84" stopColor="#15171a" stopOpacity=".9" />
              <stop offset="1" stopColor="#15171a" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`${uid}h`} x1="0" x2="1" y1="0" y2="0">
              <stop offset=".2" stopColor="#fff" stopOpacity="0" />
              <stop offset=".42" stopColor="#fff" stopOpacity=".55" />
              <stop offset=".7" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <g ref={rail}>
            <path className="md-tube" stroke={`url(#${uid}f)`} />
            <path className="md-shine" stroke={`url(#${uid}h)`} />
            <circle className="md-flange" />
            <circle className="md-flange" />
          </g>
        </svg>
        {PIECES.map((p, i) => (
          <div
            key={p.name}
            ref={(n) => void (els.current[i] = n)}
            className={i === sel ? "md-g md-on" : "md-g"}
            data-i={i}
            style={{ "--md-bp": `${(i % 3) * 50}% ${Math.floor(i / 3) * 100}%`, opacity: 0 } as CSSProperties}
          >
            <div className="md-cloth" />
            <div className="md-tint md-tint-new">
              <i style={{ backgroundColor: DYES[dyes[i]].hex }} />
            </div>
            <div className="md-tint md-tint-old">
              <i style={{ backgroundColor: DYES[was[i]].hex }} />
            </div>
          </div>
        ))}
        <div ref={rule} className="md-rule" aria-hidden>
          <span>{length} cm</span>
        </div>
      </div>

      {/* Near the lens: one more piece on a closer rail, far out of focus, in the colour you picked. */}
      <div className="md-near" aria-hidden>
        <div className="md-cloth" />
        <div className="md-tint md-tint-new">
          <i />
        </div>
      </div>
      <div className="md-grain" aria-hidden />

      <header className="md-nav">
        <a className="md-brand" href="#">
          <svg viewBox="0 0 22 22" aria-hidden>
            <circle cx="11" cy="11" r="9.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path className="md-brand-dye" d="M2.4 12.2a8.7 8.7 0 0 0 17.2 0c-2.6-1.3-5 1-8.6 0s-6-1.3-8.6 0z" />
          </svg>
          {brand}
        </a>
        <nav className="md-links" aria-label="Main">
          <a href="#" aria-current="page">Shop</a>
          <a href="#">Colours</a>
          <a href="#">The dye house</a>
          <a href="#">Repairs</a>
        </nav>
        <a className="md-bag" href="#" aria-label={`Bag, ${bag} ${bag === 1 ? "piece" : "pieces"}`}>
          Bag
          <span key={bag} className={bag ? "md-count md-has" : "md-count"}>
            {bag}
          </span>
        </a>
      </header>

      <div className="md-copy">
        <h1 className="md-title">
          <span>Dyed to order,</span> <span>in your colour.</span>
        </h1>
        <p className="md-sub">Six pieces cut in undyed organic cotton in Porto. Yours goes into the vat the Monday after you order: no stock, no sale rail, nothing left over.</p>
      </div>

      <div className="md-pager">
        <button type="button" onClick={() => step(-1)} aria-label="Previous piece">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M10 3.5 5.5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span>
          <b>{String(sel + 1).padStart(2, "0")}</b> / {String(N).padStart(2, "0")}
        </span>
        <button type="button" onClick={() => step(1)} aria-label="Next piece">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M6 3.5 10.5 8 6 12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <section className="md-buy" aria-label={piece.name}>
        <div className="md-buy-head">
          <h2 key={sel}>{piece.name}</h2>
          <p className="md-price">€{piece.price}</p>
        </div>
        <p className="md-meta" key={`m${sel}`}>
          {piece.cloth} · chest {chest} cm · length {length} cm
        </p>
        <div className="md-row">
          <span className="md-label">
            <span>Colour</span>
            <b>{dye.name}</b>
          </span>
          <div className="md-dyes" role="radiogroup" aria-label="Colour">
            {DYES.map((d, n) => (
              <button key={d.name} type="button" role="radio" aria-checked={dyes[sel] === n} aria-label={d.name} className={dyes[sel] === n ? "is-on" : ""} style={{ "--c": d.hex } as CSSProperties} onClick={() => pickDye(n)} />
            ))}
          </div>
        </div>
        <div className="md-row">
          <span className="md-label">Size</span>
          <div className="md-sizes" role="radiogroup" aria-label="Size">
            {SIZES.map((s, n) => (
              <button key={s} type="button" role="radio" aria-checked={size === n} className={size === n ? "is-on" : ""} onClick={() => pickSize(n)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <button type="button" className="md-add" onClick={add} aria-live="polite">
          <span className="md-add-a">
            {cta}
            <b>€{piece.price}</b>
          </span>
          <span className="md-add-b">
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8.4l3.2 3.2L13 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            In your bag · {dye.name}, {SIZES[size]}
          </span>
        </button>
        <p className="md-ship">Dyed on Monday, shipped Thursday 26 November.</p>
      </section>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@75..110,400..700&display=swap');

.md-root {
  --md-ink: #111315; --md-dim: rgba(17,19,21,.66); --md-line: rgba(17,19,21,.16);
  --md-dye: #b1242b; --md-text: #a41d25; --md-px: 0; --md-py: 0; --md-cw: 30cqi; --md-ch: 43cqi; --md-cx: 50cqi; --md-rail: 11%;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #c9cdd0; color: var(--md-ink);
  font-family: "Archivo", ui-sans-serif, system-ui, sans-serif; font-stretch: 100%;
  -webkit-font-smoothing: antialiased;
}

/* ── the room ──────────────────────────────────────────────────────────── */
.md-wall {
  position: absolute; inset: -3%; z-index: -3; pointer-events: none;
  background: var(--md-wall) 50% 100% / cover no-repeat;
  transform: translate3d(calc(var(--md-px) * -16px), calc(var(--md-py) * -9px), 0);
  animation: md-day 14s ease-in-out infinite alternate;
}
@keyframes md-day { from { filter: brightness(1.02); } to { filter: brightness(1.09); } } /* a cloud passes */
.md-pool {
  position: absolute; z-index: -2; pointer-events: none; left: calc(var(--md-cx) - 30cqi); top: 4%; width: 60cqi; height: 80%; mix-blend-mode: soft-light;
  background: radial-gradient(closest-side, rgba(255,255,255,.9), rgba(255,255,255,0));
}
.md-bounce {
  position: absolute; z-index: -2; pointer-events: none; left: calc(var(--md-cx) - 46cqi); top: -6%; width: 92cqi; height: 96%;
  background-color: var(--md-dye); opacity: .17; transition: background-color 1.1s ease;
  -webkit-mask: radial-gradient(closest-side, #000, transparent); mask: radial-gradient(closest-side, #000, transparent);
  transform: translate3d(calc(var(--md-px) * -8px), 0, 0);
}

.md-stage {
  position: absolute; inset: 0; z-index: 1; touch-action: pan-y; cursor: grab; user-select: none; -webkit-user-select: none; outline: none;
  transform: translate3d(calc(var(--md-px) * 10px), calc(var(--md-py) * 5px), 0);
}
.md-stage:active { cursor: grabbing; }
.md-stage:focus-visible::after { content: ""; position: absolute; left: calc(var(--md-cx) - 40px); top: calc(var(--md-rail) - 22px); width: 80px; height: 3px; border-radius: 2px; background: var(--md-ink); }
.md-rail { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; filter: drop-shadow(18px 22px 9px rgba(22,26,32,.26)); }
.md-tube { fill: none; stroke-width: 7; stroke-linecap: round; }
.md-shine { fill: none; stroke-width: 1.4; stroke-linecap: round; transform: translateY(-1.8px); }
.md-flange { fill: #1b1d20; stroke: rgba(255,255,255,.22); stroke-width: 1; }

/* A piece: the undyed photograph, and its colour multiplied on top, cut to its own shape. */
.md-g, .md-near { position: absolute; left: 0; top: 0; width: var(--md-cw); height: var(--md-ch); }
.md-g { transform-origin: 50% 0; will-change: transform, opacity; cursor: pointer; --md-w: 130%; }
.md-g.md-on { cursor: inherit; }
.md-cloth, .md-tint, .md-tint i { position: absolute; inset: 0; display: block; }
.md-cloth { background: var(--md-sprite) var(--md-bp) / 300% 200% no-repeat; }
.md-tint { mix-blend-mode: multiply; pointer-events: none; }
.md-tint i { -webkit-mask: var(--md-sprite) var(--md-bp) / 300% 200% no-repeat; mask: var(--md-sprite) var(--md-bp) / 300% 200% no-repeat; }
/* Window light across the cloth: brighter on the left shoulder, falling off to the right. */
.md-g::after {
  content: ""; position: absolute; inset: 0; pointer-events: none; mix-blend-mode: soft-light;
  background: linear-gradient(104deg, rgba(255,255,255,.42) 0%, rgba(255,255,255,0) 46%, rgba(0,0,0,.3) 100%);
  -webkit-mask: var(--md-sprite) var(--md-bp) / 300% 200% no-repeat; mask: var(--md-sprite) var(--md-bp) / 300% 200% no-repeat;
}
/* The new colour below the line, the old one above it; where they overlap the cloth is wet and darker. */
.md-g .md-tint-new { -webkit-mask: linear-gradient(to top, #000 var(--md-w), transparent calc(var(--md-w) + 9%)); mask: linear-gradient(to top, #000 var(--md-w), transparent calc(var(--md-w) + 9%)); }
.md-g .md-tint-old { -webkit-mask: linear-gradient(to top, transparent calc(var(--md-w) - 5%), #000 calc(var(--md-w) + 4%)); mask: linear-gradient(to top, transparent calc(var(--md-w) - 5%), #000 calc(var(--md-w) + 4%)); }

.md-rule {
  position: absolute; left: 0; top: 0; z-index: 70; width: 9px; pointer-events: none; opacity: 0;
  border-left: 1px solid rgba(17,19,21,.5); background: linear-gradient(rgba(17,19,21,.5), rgba(17,19,21,.5)) 0 0 / 9px 1px no-repeat, linear-gradient(rgba(17,19,21,.5), rgba(17,19,21,.5)) 0 100% / 9px 1px no-repeat;
}
.md-rule span { position: absolute; right: 12px; top: 50%; writing-mode: vertical-rl; transform: translateY(-50%) rotate(180deg); white-space: nowrap; font-size: 11.5px; font-weight: 500; letter-spacing: .04em; color: var(--md-dim); font-variant-numeric: tabular-nums; }

.md-near {
  --md-bp: 0% 0%; z-index: 4; pointer-events: none; left: calc(100% - var(--md-cw) * .62); top: calc(var(--md-ch) * -.5);
  transform-origin: 0 0; transform: translate3d(calc(var(--md-px) * 54px), calc(var(--md-py) * 26px), 0) scale(1.8) rotate(3deg);
  filter: blur(9px);
}
.md-near .md-tint i { background-color: var(--md-dye); transition: background-color 1.1s ease; }
.md-grain {
  position: absolute; inset: 0; z-index: 5; pointer-events: none; opacity: .16; mix-blend-mode: multiply;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ── the page ──────────────────────────────────────────────────────────── */
.md-nav { position: absolute; z-index: 10; inset: 24px 44px auto; display: flex; align-items: center; gap: 34px; pointer-events: none; }
.md-nav a { pointer-events: auto; }
.md-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-size: 21px; font-weight: 600; font-stretch: 92%; letter-spacing: -.03em; }
.md-brand svg { width: 22px; height: 22px; }
.md-brand-dye { fill: var(--md-dye); transition: fill 1.1s ease; }
.md-links { display: flex; gap: 28px; margin-left: 16px; font-size: 14px; font-weight: 500; }
.md-links a { color: var(--md-dim); text-decoration: none; transition: color .2s; }
.md-links a:hover, .md-links a[aria-current] { color: var(--md-ink); }
.md-bag { text-decoration: none; }
.md-bag { margin-left: auto; display: inline-flex; align-items: center; gap: 9px; height: 36px; padding: 0 7px 0 15px; border-radius: 18px; background: rgba(255,255,255,.72); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); font-size: 14px; font-weight: 500; color: var(--md-ink); }
.md-count { display: grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px; box-sizing: border-box; border-radius: 11px; background: rgba(17,19,21,.1); font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; }
.md-count.md-has { background: var(--md-ink); color: #fff; animation: md-bump .5s cubic-bezier(.3,1.9,.5,1); }
@keyframes md-bump { from { transform: scale(.4); } }
.md-root a:focus-visible, .md-root button:focus-visible { outline: 2px solid var(--md-ink); outline-offset: 3px; border-radius: 8px; }

.md-copy { position: absolute; z-index: 10; left: 44px; bottom: 44px; width: min(470px, 33cqi); pointer-events: none; }
.md-title { margin: 0; font-size: clamp(38px, 4.3cqi, 68px); font-weight: 500; font-stretch: 88%; line-height: .96; letter-spacing: -.035em; }
.md-title span { display: block; white-space: nowrap; animation: md-up 1s cubic-bezier(.2,.8,.2,1) both; }
.md-title span + span { animation-delay: .08s; color: var(--md-text); transition: color 1.1s ease; }
.md-sub { margin: 20px 0 0; font-size: 15px; line-height: 1.5; color: var(--md-dim); text-wrap: pretty; animation: md-up 1s .16s cubic-bezier(.2,.8,.2,1) both; }
@keyframes md-up { from { opacity: 0; transform: translateY(16px); } }

.md-pager { position: absolute; z-index: 10; left: var(--md-cx); bottom: 40px; transform: translateX(-50%); display: flex; align-items: center; gap: 12px; font-size: 12.5px; color: var(--md-dim); font-variant-numeric: tabular-nums; letter-spacing: .04em; }
.md-pager b { font-weight: 600; color: var(--md-ink); }
.md-pager button { display: grid; place-items: center; width: 34px; height: 34px; padding: 0; border: 0; border-radius: 50%; background: rgba(255,255,255,.5); color: var(--md-ink); cursor: pointer; box-shadow: inset 0 0 0 1px rgba(17,19,21,.1); transition: background .2s, transform .3s cubic-bezier(.3,1.6,.5,1); }
.md-pager button:hover { background: #fff; }
.md-pager button:active { transform: scale(.9); transition-duration: .07s; }
.md-pager svg { width: 16px; height: 16px; }

.md-buy {
  position: absolute; z-index: 10; right: 30px; bottom: 30px; width: 372px; box-sizing: border-box; padding: 20px 20px 15px; border-radius: 20px;
  background: rgba(255,255,255,.62); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), 0 34px 60px -34px rgba(20,24,30,.5);
  -webkit-backdrop-filter: blur(22px) saturate(1.25); backdrop-filter: blur(22px) saturate(1.25);
  animation: md-up 1s .24s cubic-bezier(.2,.8,.2,1) both;
}
.md-buy-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.md-buy-head h2 { margin: 0; font-size: 24px; font-weight: 600; font-stretch: 92%; letter-spacing: -.03em; animation: md-name .45s cubic-bezier(.2,.8,.2,1) both; }
.md-price { margin: 0; font-size: 20px; font-weight: 500; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.md-meta { margin: 6px 0 0; font-size: 13px; color: var(--md-dim); font-variant-numeric: tabular-nums; animation: md-name .45s .04s cubic-bezier(.2,.8,.2,1) both; }
@keyframes md-name { from { opacity: 0; transform: translateY(8px); } }
.md-row { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--md-line); }
.md-label { font-size: 13px; color: var(--md-dim); white-space: nowrap; }
.md-label b { font-weight: 600; color: var(--md-ink); }
.md-label span { margin-right: 6px; }
.md-dyes { display: flex; gap: 6px; }
.md-dyes button {
  position: relative; width: 20px; height: 20px; padding: 0; border: 0; border-radius: 50%; background: var(--c); cursor: pointer;
  box-shadow: inset 0 0 0 1px rgba(17,19,21,.16); transition: transform .35s cubic-bezier(.3,1.8,.5,1);
}
.md-dyes button::after { content: ""; position: absolute; inset: -4px; border-radius: 50%; box-shadow: 0 0 0 1.5px var(--md-ink); opacity: 0; transform: scale(.7); transition: opacity .2s, transform .35s cubic-bezier(.3,1.8,.5,1); }
.md-dyes button:hover { transform: scale(1.12); }
.md-dyes button.is-on::after { opacity: 1; transform: none; }
.md-sizes { display: flex; gap: 4px; }
.md-sizes button { min-width: 38px; height: 30px; padding: 0 8px; border: 0; border-radius: 8px; background: none; color: var(--md-dim); font: inherit; font-size: 13px; font-weight: 500; cursor: pointer; transition: background .2s, color .2s, transform .3s cubic-bezier(.3,1.6,.5,1); }
.md-sizes button:hover { color: var(--md-ink); background: rgba(17,19,21,.07); }
.md-sizes button.is-on { background: var(--md-ink); color: #fff; }
.md-sizes button:active { transform: scale(.92); }
.md-add {
  position: relative; display: grid; width: 100%; height: 52px; margin-top: 18px; padding: 0 20px; border: 0; border-radius: 12px; cursor: pointer; overflow: hidden;
  font: inherit; font-size: 15px; font-weight: 600; background: var(--md-ink); color: #fff;
  box-shadow: 0 14px 28px -14px rgba(17,19,21,.6); transition: transform .3s cubic-bezier(.3,1.6,.5,1), background .3s;
}
.md-add > span { grid-area: 1 / 1; display: flex; align-items: center; justify-content: space-between; gap: 12px; transition: transform .45s cubic-bezier(.3,1.3,.4,1), opacity .2s; }
.md-add b { font-weight: 500; font-variant-numeric: tabular-nums; opacity: .78; }
.md-add > .md-add-b { justify-content: center; gap: 9px; transform: translateY(130%); opacity: 0; }
.md-add-b svg { width: 16px; height: 16px; }
.md-add:hover { background: #000; }
.md-add:active { transform: scale(.975); transition-duration: .07s; }
.md-added .md-add-a { transform: translateY(-130%); opacity: 0; }
.md-added .md-add > .md-add-b { transform: none; opacity: 1; }
.md-ship { margin: 12px 0 0; font-size: 12.5px; color: var(--md-dim); text-align: center; }

@container (max-width: 1180px) {
  .md-links { display: none; }
  .md-sub { font-size: 14px; }
  .md-buy { width: 300px; padding: 16px 16px 12px; }
  .md-dyes { gap: 5px; }
  .md-dyes button { width: 18px; height: 18px; }
  .md-label span { display: none; }
  .md-sizes button { min-width: 32px; padding: 0 5px; }
  .md-near { display: none; }
}
/* Phone: headline on top, the rail in the middle, the buying part across the bottom. */
@container (max-width: 640px) {
  .md-nav { inset: 16px 20px auto; }
  .md-copy { left: 20px; right: 20px; top: 66px; bottom: auto; width: auto; }
  .md-title { font-size: 9.6cqi; }
  .md-sub { margin-top: 10px; font-size: 13.5px; line-height: 1.42; }
  .md-pager { display: none; }
  .md-buy { left: 20px; right: 20px; bottom: 18px; width: auto; padding: 0; border-radius: 0; background: none; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .md-buy-head h2 { font-size: 21px; }
  .md-price { font-size: 18px; }
  .md-ship, .md-rule { display: none; }
  .md-meta { margin-top: 4px; font-size: 12.5px; }
  .md-row { margin-top: 11px; padding-top: 10px; }
  .md-dyes { gap: 8px; }
  .md-dyes button { width: 23px; height: 23px; }
  .md-label span { display: inline; }
  .md-sizes button { min-width: 40px; height: 32px; }
  .md-add { margin-top: 14px; height: 54px; }
}
@media (prefers-reduced-motion: reduce) {
  .md-wall, .md-title span, .md-sub, .md-buy, .md-buy-head h2, .md-meta, .md-count.md-has { animation: none; }
  .md-wall, .md-stage, .md-bounce { transform: none; }
  .md-near { transform: scale(1.8) rotate(3deg); }
  .md-add, .md-add > span, .md-dyes button, .md-dyes button::after, .md-sizes button, .md-pager button { transition: none; }
}
`;
