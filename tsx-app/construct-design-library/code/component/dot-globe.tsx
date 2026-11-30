"use client";
// Construct Design · dot-globe. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-globe

/**
 * DOT GLOBE
 *
 * The world in dots on a ball of dark glass: lit from the upper left in a
 * cold white, falling into your accent colour on the night side, with the
 * far side's continents showing faintly through (they slide the other way,
 * which is what makes it a ball). A few cities sit on it as crisp pins and
 * routes fly between them as hairlines: one leaves a city, arcs over the
 * surface and lands on another with a ring.
 *
 * Grab it and it gives a little in your hand; throw it and the dots smear
 * into streaks exactly as long as the spin is fast, it ticks past a detent
 * every 15° as it runs down, the axis nods and bobs back on a spring, and
 * it eases into its slow drift again. The land is real: a 2° map of the
 * continents is packed into a 1 KB string below, and every dot is laid out
 * evenly over the sphere, so the poles don't bunch up.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. Put your
 * own places in CITIES.
 *
 *   <DotGlobe tone="#3d6eff" speed={8} />
 *
 * Props
 *   tone     the accent: pins, routes, the night side     "#3d6eff"
 *   land     the dots in the light                         "#f2f5ff"
 *   speed    the drift, in degrees a second                8
 *   label    what a screen reader hears                    "A globe of dots with …"
 *   sound    a grab click, a detent every 15°, a whoosh when thrown   true
 *   routes   lines that fly from city to city              true
 *   autoplay it throws itself now and then while nobody is near       true
 *
 * Self-play: left alone (and on screen) a hand you can't see takes it every
 * few seconds: it turns back a touch, is thrown, and coasts into its drift.
 * No sound. It stops the moment a pointer or the keyboard is on it and
 * starts again a couple of seconds after they leave. autoplay={false}
 * switches it off.
 *
 * Drawn on a canvas at the screen's pixel density. It only animates while
 * it is on screen and the tab is visible, and cleans up on unmount.
 *
 * Keyboard: Tab to it, Left/Right spin it (it coasts like a flick),
 * Up/Down tilt it. Touch: drag sideways to spin; vertical swipes still
 * scroll the page.
 * Reduced motion: no drift, no coasting, no streaks and no pulse. It turns
 * only while you drag it or press a key.
 */

import { useCallback, useEffect, useRef, type CSSProperties } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

type Props = {
  tone?: string;
  land?: string;
  speed?: number;
  label?: string;
  sound?: boolean;
  routes?: boolean;
  autoplay?: boolean;
};

/* ------------------------------------------------------------ the map */

// Land on a 180 × 90 grid (2° cells, north to south, from 180° W), one row
// per "." and run-length encoded: each character is a run of sea, then of
// land, then sea… as 0–63 in the alphabet below. Made from Natural Earth's
// 1:110m land (public domain); Antarctica is left off.
const AL = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
const MASK = `
  _0_0S._0_0S._0_0S.N8ba_0D.H11b2pS1G.B243154og5B4C.u2a1254rh1G2B.y3311116bjC2ddd312f.s31131311214
  12ahB2cl12q.01a2f1274228ad11n2d15319j1a21a1.876192321211312348dm9c3121L15.35F455aoe111c1R.0223D1
  1367694d524111_07.8B921174p52_0g.771s84b3o62_0421144.948m8421z63X51319.b1bm77s251123W948.81go2ap
  3515Wa39.po2bn2122_0761b.qAq21_0611i.r11r1132q_0811i.su51p_0721i.ss12u71821152Gm.sru73225642F32i
  .sqw44122141a2C51j.sox581121c2w4161j.tnz243116b2y2232k.umz871311G3124k.vjAacG52n.whAe141Kt.y871z
  t1At.x11681xo172xu.y115Go27115ru.B472wq1b5n21t.B44241ts196928A.C42281rr28765611z.E6Ar26a46761t.I
  4xt14c39561t.K2yt11e39651t.L144qu22c2912281r.M11118nwd1118121B.Panvf1l1r.Pdl2114lo11252v.Peuiq11
  143v.Ofuhr24411t.Ohrht23462n.Okpfv22312311113j.Nnoew18174h.Onnex3d541b.PloeC1317211619.Pkqd_07.Q
  jpe41E331i.Qjpe41B632a16.Sgqd33A822h.Tfqc43Ach.Tfrb42yh717.Tdtb42xif.Tbva51yje.Tbw8Fkd.Sbx8Fkd.S
  by6Hjd.Saz5I459e.S7_0o1a6b13.R9_0z5c12.R6_0T21.R411_0E2c22.S4_0G1b23.R4_0S24.R4_0Y.Q4_051T.Q3_0-
  .R3_0Z.S2_0Z._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S
  ._0_0S._0_0S._0_0S`.replace(/\s/g, "");

/** The grid, decoded once: 1 = land. */
let GRID: Uint8Array | null = null;
function grid() {
  if (GRID) return GRID;
  const g = new Uint8Array(180 * 90);
  MASK.split(".").forEach((row, j) => {
    let i = 0;
    let land = 0;
    for (const ch of row) {
      const n = AL.indexOf(ch);
      if (land) g.fill(1, j * 180 + i, j * 180 + i + n);
      i += n;
      land ^= 1;
    }
  });
  return (GRID = g);
}

const isLand = (lat: number, lon: number) => {
  const j = Math.min(89, Math.max(0, Math.floor((90 - lat) / 2)));
  const i = Math.min(179, Math.max(0, Math.floor((lon + 180) / 2)));
  return grid()[j * 180 + i] === 1;
};

const CITIES: [number, number][] = [
  [37.77, -122.42], // San Francisco
  [40.71, -74.0], // New York
  [-23.55, -46.63], // São Paulo
  [51.51, -0.13], // London
  [6.52, 3.38], // Lagos
  [19.08, 72.88], // Mumbai
  [1.35, 103.82], // Singapore
  [35.68, 139.69], // Tokyo
  [-33.87, 151.21], // Sydney
];

const RAD = Math.PI / 180;
const unit = (lat: number, lon: number) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)] as const;

/** Points spread evenly over the sphere (a Fibonacci lattice), split into land and sea. */
function lattice(n: number) {
  const land: number[] = [];
  const sea: number[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let k = 0; k < n; k++) {
    const y = 1 - (2 * (k + 0.5)) / n;
    const r = Math.sqrt(1 - y * y);
    const t = golden * k;
    const x = Math.cos(t) * r;
    const z = Math.sin(t) * r;
    const lat = Math.asin(y) / RAD;
    const lon = Math.atan2(x, z) / RAD;
    (isLand(lat, lon) ? land : sea).push(x, y, z);
  }
  return { land: new Float32Array(land), sea: new Float32Array(sea) };
}

const DOTS = 9000; // how many dots the whole sphere is made of
const TILT = 22 * RAD; // the latitude that faces you at rest
const START = -28 * RAD; // the longitude that faces you at first: the Atlantic

export default function DotGlobe({
  tone = "#3d6eff",
  land = "#f2f5ff",
  speed = 8,
  label = "A globe of dots with glowing cities, turning slowly. Drag it or use the arrow keys to spin it.",
  sound = true,
  routes = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  const blipRef = useRef(blip);
  blipRef.current = blip;
  const notch = useRef(0); // the 15° step last ticked while dragging
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const opts = useRef({ tone, land, speed, routes, autoplay });
  opts.current = { tone, land, speed, routes, autoplay };
  const st = useRef({
    yaw: START, // the longitude facing you
    pitch: TILT, // the latitude facing you
    vYaw: 0, // radians per second
    vPitch: 0,
    drag: null as null | { id: number; x: number; y: number; t: number; samples: [number, number, number][] },
    held: 0, // last time a hand or key touched it, for easing the tilt home
    near: false, // a pointer is over it, or the keyboard is on it
    loud: false, // you threw it: it ticks as it runs down
    redraw: () => {},
    wake: () => {},
    still: false,
  });

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const s = st.current;
    const pts = lattice(DOTS);
    const cities = CITIES.map(([la, lo]) => unit(la, lo));
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let clock = 0;
    let visible = true;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.still = motion.matches;

    // The routes in the air: from city a to city b, born at `t0` on the clock.
    type Route = { a: number; b: number; t0: number; angle: number; landed: boolean };
    const flights: Route[] = [];
    const rings: { city: number; t0: number }[] = [];
    let nextFlight = 0.6;
    let hadRoutes = opts.current.routes;
    let nextSpin = 4.5;
    let wind = 0; // when the self-play began winding up for a throw
    let lastTick = 0;
    const facing = (c: readonly [number, number, number]) => {
      const z1 = c[2] * Math.cos(s.yaw) + c[0] * Math.sin(s.yaw);
      return c[1] * Math.sin(s.pitch) + z1 * Math.cos(s.pitch);
    };
    const launch = () => {
      // leave from a city you can see, for one that isn't too near or too far
      const from = cities.map((c, i) => [facing(c), i] as const).filter(([z]) => z > 0.25);
      if (!from.length) return;
      const a = from[Math.floor(Math.random() * from.length)][1];
      const all = cities
        .map((c, i) => [Math.acos(Math.max(-1, Math.min(1, c[0] * cities[a][0] + c[1] * cities[a][1] + c[2] * cities[a][2]))), i] as const)
        .filter(([ang, i]) => i !== a && ang > 0.35 && ang < 2.3 && !flights.some((f) => f.a === a && f.b === i));
      // better when you can watch it land; over the horizon if there is no other
      const seen = all.filter(([, i]) => facing(cities[i]) > -0.1);
      const to = seen.length ? seen : all;
      if (!to.length) return;
      const [angle, b] = to[Math.floor(Math.random() * to.length)];
      flights.push({ a, b, t0: clock, angle, landed: false });
    };

    // Light comes from the upper left, slightly in front.
    const L = [-0.45, 0.55, 0.7];
    const ll = Math.hypot(L[0], L[1], L[2]);
    const lx = L[0] / ll;
    const ly = L[1] / ll;
    const lz = L[2] / ll;

    const draw = () => {
      const { tone, land } = opts.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const R = Math.max(1, Math.min(w, h) * 0.42);
      const cx = w / 2;
      const cy = h / 2;
      const cosL = Math.cos(s.yaw);
      const sinL = Math.sin(s.yaw);
      const cosA = Math.cos(s.pitch);
      const sinA = Math.sin(s.pitch);
      const TAU = Math.PI * 2;
      // every circle goes through here: a radius can never reach the canvas negative
      const disc = (x: number, y: number, r: number) => {
        ctx.beginPath();
        ctx.arc(x, y, Math.max(0, r), 0, TAU);
      };

      // Atmosphere: a thin cold haze, a little brighter on the lit side.
      const halo = ctx.createRadialGradient(cx - R * 0.1, cy - R * 0.12, R * 0.9, cx, cy, R * 1.17);
      halo.addColorStop(0, hexA(land, 0.14));
      halo.addColorStop(0.4, hexA(tone, 0.05));
      halo.addColorStop(1, hexA(tone, 0));
      ctx.fillStyle = halo;
      disc(cx, cy, R * 1.17);
      ctx.fill();

      // The body: near-black glass, lit from the upper left.
      const body = ctx.createRadialGradient(cx - R * 0.38, cy - R * 0.42, R * 0.05, cx, cy, R);
      body.addColorStop(0, "#23262e");
      body.addColorStop(0.55, "#0f1014");
      body.addColorStop(1, "#050608");
      ctx.fillStyle = body;
      disc(cx, cy, R);
      ctx.fill();

      // Thrown hard, the dots smear along the way they travel: a real shutter,
      // about 1/100 s long, so the streak is as long as the spin is fast.
      const smear = s.still ? 0 : Math.min(26, Math.max(0, Math.abs(s.vYaw) - 0.9) * R * 0.0095);
      const spacing = R * Math.sqrt((4 * Math.PI) / DOTS);
      ctx.lineCap = "round";
      // mode 0 the sea · 1 land in shadow (the accent) · 2 land in the light · 3 the far side
      const dots = (arr: Float32Array, size: number, colour: string, mode: 0 | 1 | 2 | 3) => {
        ctx.fillStyle = colour;
        ctx.strokeStyle = colour;
        for (let k = 0; k < arr.length; k += 3) {
          const x = arr[k];
          const y = arr[k + 1];
          const z = arr[k + 2];
          // turn to the longitude, then tilt to the latitude
          const x1 = x * cosL - z * sinL;
          const z1 = z * cosL + x * sinL;
          const y2 = y * cosA - z1 * sinA;
          const z2 = y * sinA + z1 * cosA;
          let a: number;
          let r = size;
          if (mode === 3) {
            if (z2 > -0.08) continue;
            a = Math.min(1, -z2 * 2.4) * 0.17;
          } else {
            if (z2 <= 0.02) continue;
            const lit = Math.max(0, Math.min(1, x1 * lx + y2 * ly + z2 * lz));
            const k2 = lit * lit * (3 - 2 * lit);
            const edge = Math.min(1, z2 * 3.4); // fade into the limb
            a = mode === 0 ? edge * (0.05 + 0.2 * k2) : mode === 1 ? edge * (1 - k2) * 0.62 : edge * (0.08 + 0.92 * k2);
            r = size * (0.5 + 0.5 * z2);
          }
          const px = cx + x1 * R;
          const py = cy - y2 * R;
          if (smear > 0.8) {
            // which way this dot is moving on the screen as the globe turns
            const hx = -z1 * smear * 0.5;
            const hy = x1 * sinA * smear * 0.5;
            a /= 1 + Math.hypot(hx, hy) / (3 * r + 0.01);
            if (a < 0.012) continue;
            ctx.globalAlpha = a;
            ctx.lineWidth = Math.max(0.1, r * 2);
            ctx.beginPath();
            ctx.moveTo(px - hx, py - hy);
            ctx.lineTo(px + hx, py + hy);
            ctx.stroke();
          } else {
            if (a < 0.012) continue;
            ctx.globalAlpha = a;
            disc(px, py, r);
            ctx.fill();
          }
        }
      };
      // The far side first, faint, through the glass: it slides the other
      // way, and that is what makes it a ball and not a disc.
      dots(pts.land, spacing * 0.2, tone, 3);
      dots(pts.sea, spacing * 0.13, land, 0);
      dots(pts.land, spacing * 0.37, tone, 1);
      dots(pts.land, spacing * 0.37, land, 2);
      ctx.globalAlpha = 1;

      // A sheen where the light lands, and the accent wrapping the far limb.
      ctx.save();
      disc(cx, cy, R);
      ctx.clip();
      const sheen = ctx.createRadialGradient(cx - R * 0.45, cy - R * 0.5, 0, cx - R * 0.45, cy - R * 0.5, R * 0.95);
      sheen.addColorStop(0, "rgba(255, 255, 255, 0.11)");
      sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = sheen;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      const back = ctx.createRadialGradient(cx - R * 0.11, cy - R * 0.13, R * 0.8, cx, cy, R * 1.01);
      back.addColorStop(0, hexA(tone, 0));
      back.addColorStop(0.6, hexA(tone, 0.1));
      back.addColorStop(1, hexA(tone, 0.44));
      ctx.fillStyle = back;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore();

      // A thin lit rim.
      const rim = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      rim.addColorStop(0, hexA(land, 0.6));
      rim.addColorStop(0.45, hexA(land, 0.1));
      rim.addColorStop(1, hexA(tone, 0.3));
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1;
      disc(cx, cy, R - 0.5);
      ctx.stroke();

      // The routes: a great-circle arc lifted off the surface, drawn from its
      // tail to its head so it thins out behind itself. A hairline, not a glow.
      const pr = Math.max(2, R * 0.019);
      for (let n = flights.length - 1; n >= 0; n--) {
        const f = flights[n];
        const A = cities[f.a];
        const B = cities[f.b];
        const fly = 0.9 + f.angle * 0.75; // seconds in the air
        const p = (clock - f.t0) / fly;
        const ease = (u: number) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
        const head = ease(p);
        const tail = ease(p - 0.5);
        if (p >= 1 && !f.landed) {
          f.landed = true;
          rings.push({ city: f.b, t0: clock });
        }
        if (tail >= 1) {
          flights.splice(n, 1);
          continue;
        }
        const sinO = Math.sin(f.angle) || 1;
        const lift = 0.08 + f.angle * 0.11;
        const STEPS = 40;
        let px0 = 0;
        let py0 = 0;
        let ok0 = false;
        for (let k = 0; k <= STEPS; k++) {
          const u = tail + ((head - tail) * k) / STEPS;
          const wa = Math.sin((1 - u) * f.angle) / sinO;
          const wb = Math.sin(u * f.angle) / sinO;
          const alt = 1 + lift * Math.sin(Math.PI * u);
          const x = (A[0] * wa + B[0] * wb) * alt;
          const y = (A[1] * wa + B[1] * wb) * alt;
          const z = (A[2] * wa + B[2] * wb) * alt;
          const x1 = x * cosL - z * sinL;
          const z1 = z * cosL + x * sinL;
          const y2 = y * cosA - z1 * sinA;
          const z2 = y * sinA + z1 * cosA;
          // in front of the planet, or peeking out past its edge
          const ok = z2 > 0 || x1 * x1 + y2 * y2 > 1.01;
          const px = cx + x1 * R;
          const py = cy - y2 * R;
          if (k > 0 && ok && ok0) {
            const q = k / STEPS;
            const front = z2 > 0 ? 1 : 0.3;
            ctx.strokeStyle = q > 0.86 ? "#ffffff" : tone;
            ctx.globalAlpha = (0.1 + 0.9 * q * q) * front;
            ctx.lineWidth = Math.max(1, pr * (0.3 + 0.34 * q));
            ctx.beginPath();
            ctx.moveTo(px0, py0);
            ctx.lineTo(px, py);
            ctx.stroke();
          }
          if (k === STEPS && ok && p < 1) {
            ctx.globalAlpha = z2 > 0 ? 1 : 0.35;
            ctx.fillStyle = "#fff";
            disc(px, py, pr * 0.6);
            ctx.fill();
          }
          px0 = px;
          py0 = py;
          ok0 = ok;
        }
      }
      ctx.globalAlpha = 1;

      // The cities: a white core in a crisp ring of the accent, and a thin
      // ring that breathes out. No soft glow.
      cities.forEach(([x, y, z], n) => {
        const x1 = x * cosL - z * sinL;
        const z1 = z * cosL + x * sinL;
        const y2 = y * cosA - z1 * sinA;
        const z2 = y * sinA + z1 * cosA;
        if (z2 <= 0) return;
        const a = Math.min(1, z2 * 4);
        const px = cx + x1 * R;
        const py = cy - y2 * R;
        if (!s.still) {
          const p = (clock / 2.8 + n * 0.37) % 1;
          ctx.globalAlpha = a * (1 - p) * (1 - p) * 0.7;
          ctx.strokeStyle = tone;
          ctx.lineWidth = 1;
          disc(px, py, pr * 1.6 + p * pr * 4.5);
          ctx.stroke();
        }
        // a route has just landed here: one wide ring, and the pin swells
        let swell = 1;
        for (let k = rings.length - 1; k >= 0; k--) {
          if (rings[k].city !== n) continue;
          const q = (clock - rings[k].t0) / 0.9;
          if (q >= 1) {
            rings.splice(k, 1);
            continue;
          }
          const out = 1 - (1 - q) ** 3;
          swell = 1 + 0.8 * Math.sin(Math.PI * Math.min(1, q * 2.2)) * (1 - q);
          ctx.globalAlpha = a * (1 - q);
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.25;
          disc(px, py, pr + out * pr * 8);
          ctx.stroke();
        }
        ctx.globalAlpha = a;
        ctx.fillStyle = "#07080b";
        disc(px, py, pr * 1.75 * swell);
        ctx.fill();
        ctx.strokeStyle = tone;
        ctx.lineWidth = Math.max(1.25, pr * 0.55);
        disc(px, py, pr * 1.45 * swell);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        disc(px, py, pr * 0.62 * swell);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      clock += dt;
      // switched off: the routes in the air go at once; switched on: two leave at once
      if (opts.current.routes !== hadRoutes) {
        hadRoutes = opts.current.routes;
        if (!hadRoutes) flights.length = 0;
        else if (!s.still) {
          launch();
          launch();
          nextFlight = clock + 0.7;
        }
      }
      if (opts.current.routes && clock > nextFlight) {
        nextFlight = clock + 0.7 + Math.random() * 1.1;
        if (flights.length < 4) launch();
      }
      // SELF-PLAY: nobody near for a while? A hand takes it: back a touch
      // (the wind-up), then the throw. Silent.
      const alone = opts.current.autoplay && !s.drag && !s.near && now - s.held > 2500;
      if (!alone) {
        nextSpin = clock + 3.2;
        wind = 0;
      } else if (!wind && clock > nextSpin) wind = clock;
      if (!s.drag) {
        // the Earth turns east, so the longitude facing you falls
        const drift = -opts.current.speed * RAD * (s.still ? 0 : 1);
        if (wind && clock - wind < 0.36) s.vYaw += (1.5 - s.vYaw) * (1 - Math.exp(-dt / 0.1));
        else if (wind) {
          wind = 0;
          nextSpin = clock + 6.5 + Math.random() * 3;
          s.vYaw = -(5.4 + Math.random() * 2.4);
          s.vPitch += (Math.random() - 0.5) * 2.6;
          s.loud = false;
        } else s.vYaw += (drift - s.vYaw) * (1 - Math.exp(-dt / 1.35)); // a long coast, then the drift again
        // the axis is on a spring: it nods when thrown and bobs back to its tilt
        const home = TILT + (s.still ? 0 : 0.07 * Math.sin(clock * 0.45));
        const pull = now - s.held > 1100 ? 13 : 0;
        s.vPitch += (-(s.pitch - home) * pull - s.vPitch * 3.6) * dt;
        s.yaw += s.vYaw * dt;
        s.pitch = Math.min(1.15, Math.max(-1.15, s.pitch + s.vPitch * dt));
        // thrown by you, it keeps ticking past its detents as it runs down
        if (s.loud) {
          if (Math.abs(s.vYaw) < 0.7) s.loud = false;
          else {
            const n = Math.round(s.yaw / (15 * RAD));
            if (n !== notch.current) {
              notch.current = n;
              if (now - lastTick > 46) {
                lastTick = now;
                blipRef.current({ f: 2600, noise: true, d: 0.012, g: Math.min(0.02, 0.006 + Math.abs(s.vYaw) * 0.002) });
              }
            }
          }
        }
      }
      draw();
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const run = visible && !document.hidden && !s.still;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      if (!raf) draw();
    };
    s.redraw = () => {
      if (!raf) draw();
    };
    s.wake = sync;

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      if (!raf) draw();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    const onMotion = () => {
      s.still = motion.matches;
      sync();
    };
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", sync);
    resize();
    sync();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  // A colour change while it's standing still needs a repaint.
  useEffect(() => st.current.redraw(), [tone, land]);

  const radius = () => {
    const r = box.current?.getBoundingClientRect();
    return r ? Math.min(r.width, r.height) * 0.42 : 120;
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={box}
        className="dgl"
        style={{ "--tone": tone, "--land": land } as CSSProperties}
        tabIndex={0}
        role="img"
        aria-label={label}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          const s = st.current;
          e.currentTarget.setPointerCapture(e.pointerId);
          s.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, samples: [[e.timeStamp, s.yaw, s.pitch]] };
          s.vYaw = 0;
          s.vPitch = 0;
          s.loud = false;
          s.held = performance.now();
          notch.current = Math.round(s.yaw / (15 * RAD));
          blip({ f: 1900, noise: true, d: 0.02, g: 0.04 });
          e.currentTarget.setAttribute("data-grab", "true");
        }}
        onPointerMove={(e) => {
          const s = st.current;
          const d = s.drag;
          if (!d || d.id !== e.pointerId) return;
          // One pixel of drag turns the surface under your hand by one pixel.
          const R = radius();
          s.yaw -= (e.clientX - d.x) / R;
          if (e.pointerType !== "touch") s.pitch = Math.min(1.15, Math.max(-1.15, s.pitch + (e.clientY - d.y) / R));
          // a soft detent for every 15° of longitude that passes under your hand
          const n = Math.round(s.yaw / (15 * RAD));
          if (n !== notch.current) {
            notch.current = n;
            blip({ f: 2800, noise: true, d: 0.012, g: 0.018 });
          }
          d.x = e.clientX;
          d.y = e.clientY;
          d.samples.push([e.timeStamp, s.yaw, s.pitch]);
          if (d.samples.length > 6) d.samples.shift();
          s.held = performance.now();
          s.redraw();
        }}
        onPointerUp={(e) => {
          const s = st.current;
          const d = s.drag;
          if (!d || d.id !== e.pointerId) return;
          s.drag = null;
          e.currentTarget.setAttribute("data-grab", "false");
          if (s.still) return;
          const [t0, y0, p0] = d.samples[0];
          const [t1, y1, p1] = d.samples[d.samples.length - 1];
          const dt = (t1 - t0) / 1000;
          if (dt > 0 && dt < 0.2 && e.timeStamp - t1 < 80) {
            s.vYaw = Math.max(-13, Math.min(13, (y1 - y0) / dt));
            s.loud = true;
            s.vPitch = Math.max(-4, Math.min(4, (p1 - p0) / dt));
            // a flick: a short air whoosh, louder the harder you threw it
            blip({ f: 900, to: 2400, noise: true, d: 0.06, g: Math.min(0.045, 0.012 + Math.abs(s.vYaw) * 0.005) });
          }
        }}
        onPointerCancel={() => {
          st.current.drag = null;
          box.current?.setAttribute("data-grab", "false");
        }}
        onPointerEnter={() => (st.current.near = true)}
        onPointerLeave={() => {
          st.current.near = false;
          st.current.held = performance.now();
        }}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && (st.current.near = true)}
        onBlur={() => {
          st.current.near = false;
          st.current.held = performance.now();
        }}
        onKeyDown={(e) => {
          const s = st.current;
          const map: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
          const m = map[e.key];
          if (!m) return;
          e.preventDefault();
          s.held = performance.now();
          blip({ f: 2800, noise: true, d: 0.014, g: 0.025 });
          if (s.still) {
            // No coasting: turn 15° at a time.
            s.yaw += m[0] * 15 * RAD;
            s.pitch = Math.min(1.15, Math.max(-1.15, s.pitch + m[1] * 10 * RAD));
            s.redraw();
          } else {
            s.vYaw += m[0] * 2.2;
            s.vPitch += m[1] * 1.6;
          }
        }}
      >
        <canvas ref={canvas} className="dgl-canvas" aria-hidden />
      </div>
    </>
  );
}

/** "#rrggbb" + alpha → "rgba(…)". */
function hexA(hex: string, a: number) {
  const h = hex.replace("#", "");
  const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h.slice(0, 6), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${Math.max(0, Math.min(1, a)).toFixed(3)})`;
}

const css = `
.dgl {
  position: relative;
  width: clamp(240px, 72%, 470px);
  aspect-ratio: 1;
  border-radius: 999px;
  touch-action: pan-y;
  cursor: grab;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.dgl[data-grab="true"] { cursor: grabbing; }
/* in the hand it gives a little; let go and it springs back out */
.dgl[data-grab="true"] .dgl-canvas { transform: scale(0.972); transition-duration: 140ms; transition-timing-function: cubic-bezier(.2, .8, .3, 1); }
.dgl:focus-visible::after {
  content: "";
  position: absolute;
  inset: calc(8% - 5px);
  border-radius: inherit;
  box-shadow: 0 0 0 2px var(--tone);
  pointer-events: none;
}
/* The planet before the canvas has drawn (server render, slow connection):
   the same dark body and lit rim, so the tile is never an empty square. */
.dgl::before {
  content: "";
  position: absolute;
  inset: 8%;
  border-radius: 50%;
  background: radial-gradient(circle at 31% 29%, #23262e 4%, #0f1014 56%, #050608);
  box-shadow: inset 1px 1px 0 color-mix(in srgb, var(--land) 22%, transparent), 0 0 46px 6px color-mix(in srgb, var(--land) 7%, transparent);
}
.dgl-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; transition: transform 480ms cubic-bezier(.3, 1.6, .5, 1); }
@media (prefers-reduced-motion: reduce) { .dgl-canvas { transition: none; transform: none !important; } }
`;
