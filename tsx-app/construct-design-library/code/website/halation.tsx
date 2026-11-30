"use client";
// Construct Design · halation. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=halation

/**
 * HALATION · website hero
 *
 * The first screen of a studio that designs calm interfaces for AI products.
 * A dark rounded stage sits on pale grey. Through it runs a river of light,
 * drawn in code: hundreds of small rectangular shards flow toward you along a
 * curved course, white-hot and dense down the middle, thinning and breaking
 * into orange, green, blue and violet at the edges, each one stretched along
 * its own direction of travel. It starts as a point of light far away, top
 * right, and widens as it comes. A figure with a staff stands on it, a black
 * silhouette with the light around the boots.
 *
 * The river never rests: it flows, its course sways slowly, and every few
 * seconds a pulse of brighter light travels down it. When the pulse passes
 * the figure the rim of the coat brightens; when it reaches the giant word
 * the letters pick up colour from below.
 *
 * The pointer bends the river toward itself. A press throws a burst of
 * shards from that point and sends a pulse on from there (with a soft
 * shimmer of sound).
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Halation />
 *   <Halation word="Undertow" tone="#17101b" flow={1.4} />
 *
 * Props
 *   brand    the wordmark, centred in the nav            "Halation"
 *   word     the giant word, bottom left                 "Afterglow"
 *   line     the statement (the page's h1)               "Software that waits for you."
 *   cta      both buttons                                "Start a project"
 *   tone     the stage's dark                            "#0c1715"
 *   flow     how fast the river runs, 1 = normal         1
 *   figure   the person, a transparent cut-out           "/design/websites/halation/figure.webp"
 *   sound    a tiny synthesized shimmer on a press       true
 *   onCta    called when either button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the stage fills the
 * screen, the river runs top to bottom, the copy sits top left on the dark
 * and the word at the bottom.
 * The river pauses off screen and in a hidden tab. Before the script runs
 * (and without a canvas) a drawn glow stands in for it, so the first frame is
 * never an empty stage.
 * Reduced motion: one finished frame of the river, no flow, no pulses.
 * Keyboard: after the nav, "Send a pulse of light" (Enter or Space); while it
 * has focus the left and right arrows bend the river.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";

type Props = {
  brand?: string;
  word?: string;
  line?: string;
  cta?: string;
  tone?: string;
  flow?: number;
  figure?: string;
  sound?: boolean;
  onCta?: () => void;
};

/* Sound: a tiny synthesized shimmer, made in the browser.
   Silent when `sound` is false, when <html data-cd-mute="1">, and until the
   visitor has interacted. Delete this hook and its calls to make it silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; q?: number; at?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.04, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + (b.noise ? 0.006 : 0.004));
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
          bp.frequency.setValueAtTime(b.f, t);
          if (b.to) bp.frequency.exponentialRampToValueAtTime(b.to, t + d);
          bp.Q.value = b.q ?? 1.2;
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
        /* no sound is fine */
      }
    },
    [on],
  );
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const sstep = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

/* The colours the light breaks into at the river's edges. */
const SPECTRUM: [number, number, number][] = [
  [255, 112, 36], // orange
  [255, 176, 52], // amber
  [255, 72, 64], // red
  [132, 236, 96], // green
  [52, 224, 188], // teal
  [64, 148, 255], // blue
  [150, 108, 255], // violet
  [255, 92, 172], // pink
];
/* What a pulse lends the giant word: a hue for the hot middle, and its partner for the fringe. */
const HUES: [number, number][] = [[28, 190], [205, 330], [42, 172], [12, 215], [268, 32]];

/* A soft round sprite, drawn once and stamped many times (cheaper than a gradient a frame). */
function glowSprite(r: number, g: number, b: number, size = 96) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  if (x) {
    const gr = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gr.addColorStop(0, `rgba(${r},${g},${b},1)`);
    gr.addColorStop(0.35, `rgba(${r},${g},${b},.42)`);
    gr.addColorStop(0.7, `rgba(${r},${g},${b},.1)`);
    gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
    x.fillStyle = gr;
    x.fillRect(0, 0, size, size);
  }
  return c;
}

const TABLE = 72; // samples of the river's course a frame
const ZMAX = 1.1; // shards live from z = 0 (far) to a little past the bottom edge

export default function Halation({
  brand = "Halation",
  word = "Afterglow",
  line = "Software that waits for you.",
  cta = "Start a project",
  tone = "#0c1715",
  flow = 1,
  figure = "/design/websites/halation/figure.webp",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const back = useRef<HTMLCanvasElement>(null);
  const front = useRef<HTMLCanvasElement>(null);
  const fig = useRef<HTMLImageElement>(null);
  const wordEl = useRef<HTMLDivElement>(null);
  const flowRef = useRef(flow);
  flowRef.current = flow;
  const blip = useBlip(sound);
  const blipRef = useRef(blip);
  blipRef.current = blip;

  // what the pointer and the keyboard tell the river (read by the frame loop)
  const input = useRef({ x: 0, y: 0, on: false, touched: -1e9, press: null as null | { x: number; y: number; loud: boolean }, key: 0, keyAt: -1e9, pulse: false });

  useEffect(() => {
    const st = stage.current;
    const cb = back.current;
    const cf = front.current;
    if (!st || !cb || !cf) return;
    const bx = cb.getContext("2d");
    const fx = cf.getContext("2d");
    if (!bx || !fx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const white = glowSprite(255, 250, 240);
    const warm = glowSprite(255, 150, 60);
    const cool = glowSprite(70, 190, 255);
    const dark = glowSprite(0, 0, 0);
    const small = document.createElement("canvas");
    const sx = small.getContext("2d");

    let W = 0;
    let H = 0;
    let k = 1; // buffer pixels per CSS pixel
    let phone = false;
    let zF = 0.6; // where the figure stands
    let wordBox = { l: 0, w: 1, z: 0.9 };

    // the river's course: y falls away with depth, x swings, the width opens
    const yOf = (z: number) => H * (phone ? 0.09 + 1.0 * Math.pow(z, 1.4) : 0.085 + 1.06 * Math.pow(z, 1.45));
    const zOfY = (y: number) => (phone ? Math.pow(clamp((y / H - 0.09) / 1.0, 0, 1.3), 1 / 1.4) : Math.pow(clamp((y / H - 0.085) / 1.06, 0, 1.3), 1 / 1.45));
    const xBase = (z: number) => W * (phone ? 0.9 - 0.4 * Math.sin(Math.min(z, 1.1) * 1.9) : 0.86 - 0.5 * Math.sin(Math.min(z, 1.1) * 2.25));
    const hwOf = (z: number) => W * (phone ? 0.018 + 0.5 * Math.pow(z, 1.6) : 0.008 + 0.25 * Math.pow(z, 1.6));
    const sizeOf = (z: number) => (phone ? 1.4 + 9.5 * Math.pow(z, 1.55) : 1.7 + 17 * Math.pow(z, 1.55));
    const speedOf = (z: number) => 0.12 + 0.44 * Math.pow(z, 1.4); // dz a second, before `flow`
    const nearDim = (z: number) => 1 - 0.7 * sstep(0.68, 1.0, z); // quieter where the word and the copy are

    const TX = new Float32Array(TABLE + 2);
    const TY = new Float32Array(TABLE + 2);
    const TH = new Float32Array(TABLE + 2);
    let bend = 0;
    let bendZ = 0.6;
    const course = (t: number) => {
      for (let i = 0; i <= TABLE + 1; i++) {
        const z = (i / TABLE) * ZMAX;
        // the far end is fixed, and the river always passes under the figure's boots
        const pin = (z - zF) / 0.17;
        const env = sstep(0.02, 0.4, z) * (1 - 0.88 * Math.exp(-pin * pin));
        const sway = (Math.sin(t * 0.23 + z * 2.4) * 0.04 + Math.sin(t * 0.41 + z * 5.1) * 0.012) * W;
        const d = (z - bendZ) / 0.3;
        TX[i] = xBase(z) + (sway + bend * Math.exp(-d * d)) * env;
        TY[i] = yOf(z);
        TH[i] = hwOf(z);
      }
    };

    // the shards
    let N = 0;
    let Z = new Float32Array(0);
    let U = new Float32Array(0);
    let SD = new Float32Array(0);
    let WD = new Float32Array(0);
    let LN = new Float32Array(0);
    let AL = new Float32Array(0);
    let TILT = new Float32Array(0);
    let COL: string[] = [];
    const spawn = (i: number, z: number) => {
      Z[i] = z;
      const r = (Math.random() + Math.random() + Math.random()) / 3 - 0.5;
      const u = clamp(r * 3.1, -1.3, 1.3);
      U[i] = u;
      const sd = Math.random();
      SD[i] = sd;
      const au = Math.abs(u);
      // tiles in the middle, slivers at the banks
      WD[i] = (0.5 + Math.random() * 0.55) * (1 - 0.35 * sstep(0.5, 1.1, au));
      LN[i] = 0.45 + Math.random() * 0.75;
      TILT[i] = (Math.random() - 0.5) * 0.3;
      AL[i] = (0.42 + 0.58 * Math.random()) * (1 - 0.5 * Math.pow(Math.min(1, au), 1.5));
      // white in the middle, the spectrum toward the edges (warm on one bank, cool on the other, mixed)
      const f = sstep(0.2, 0.8, au) * (0.55 + 0.45 * sd);
      const bias = u < 0 ? 0 : 3;
      const pick = Math.random() < 0.68 ? bias + Math.floor(Math.random() * 4) : Math.floor(Math.random() * SPECTRUM.length);
      const c = SPECTRUM[pick % SPECTRUM.length];
      COL[i] = `rgb(${Math.round(255 + (c[0] - 255) * f)},${Math.round(250 + (c[1] - 250) * f)},${Math.round(238 + (c[2] - 238) * f)})`;
    };
    const seed = () => {
      N = phone ? 950 : 1700;
      Z = new Float32Array(N);
      U = new Float32Array(N);
      SD = new Float32Array(N);
      WD = new Float32Array(N);
      LN = new Float32Array(N);
      AL = new Float32Array(N);
      TILT = new Float32Array(N);
      COL = new Array(N);
      for (let i = 0; i < N; i++) spawn(i, Math.random() * ZMAX);
      // let it run for a while unseen, so the first frame is a river in full flow
      for (let s = 0; s < 240; s++) for (let i = 0; i < N; i++) {
        Z[i] += speedOf(Z[i]) * 0.05;
        if (Z[i] > ZMAX) spawn(i, Math.random() * 0.02);
      }
    };

    // pulses of brighter light, and the bursts a press throws
    const pulses: { z: number; hue: [number, number] }[] = [];
    let nextPulse = 0.9;
    let hueI = 0;
    type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; s: number; col: string };
    const sparks: Spark[] = [];
    const burst = (x: number, y: number, n: number) => {
      const sc = sizeOf(clamp(zOfY(y), 0.05, 1));
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const v = (90 + Math.random() * 430) * (0.5 + sc / 14);
        const c = Math.random() < 0.4 ? [255, 250, 238] : SPECTRUM[Math.floor(Math.random() * SPECTRUM.length)];
        sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.55 + v * 0.3, life: 0, max: 0.5 + Math.random() * 0.7, s: sc * (0.5 + Math.random() * 0.9), col: `rgb(${c[0]},${c[1]},${c[2]})` });
      }
      if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
    };

    const measure = () => {
      W = st.clientWidth;
      H = st.clientHeight;
      if (W < 10 || H < 10) return false;
      phone = W < 620;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const bw = Math.round(clamp(W * dpr, 320, phone ? 620 : 1040));
      k = bw / W;
      const bh = Math.round(H * k);
      for (const c of [cb, cf]) {
        if (c.width !== bw || c.height !== bh) {
          c.width = bw;
          c.height = bh;
        }
      }
      small.width = Math.max(8, Math.round(bw / 6));
      small.height = Math.max(8, Math.round(bh / 6));
      // the figure stands on the river's own line, feet at 60% of the height (53% on a phone)
      zF = zOfY(H * (phone ? 0.545 : 0.61));
      const fh = H * (phone ? 0.27 : 0.335);
      const fw = fh * (341 / 780);
      st.style.setProperty("--hln-fx", `${(xBase(zF) - fw * 0.5).toFixed(1)}px`);
      st.style.setProperty("--hln-fy", `${(yOf(zF) - fh * 0.985).toFixed(1)}px`);
      st.style.setProperty("--hln-fh", `${fh.toFixed(1)}px`);
      const w = wordEl.current;
      if (w) wordBox = { l: w.offsetLeft, w: Math.max(1, w.offsetWidth), z: clamp(zOfY(w.offsetTop + w.offsetHeight * 0.62), 0.5, 1.02) };
      return true;
    };

    let lastG = -1;
    let lastF = -1;
    let lastX = -1;
    let lastHue: [number, number] | null = null;
    const draw = (t: number, dt: number) => {
      const inp = input.current;
      const idle = t - inp.touched > 6;
      // where the river is asked to bend: the pointer, the arrow keys, or (left alone) a slow hand of its own
      let tz = bendZ;
      let tb = 0;
      const lim = W * (phone ? 0.11 : 0.085);
      if (inp.on && !still) {
        tz = clamp(zOfY(inp.y), 0.12, 1);
        tb = clamp((inp.x - (xBase(tz) + 0)) * 0.5, -lim, lim);
      } else if (t - inp.keyAt < 2.2) {
        tz = 0.62;
        tb = inp.key * lim;
      } else if (idle && !still) {
        tz = 0.6 + 0.24 * Math.sin(t * 0.31);
        tb = lim * 0.72 * Math.sin(t * 0.47 + 1);
      }
      const kb = 1 - Math.exp(-dt * 2.6);
      bend += (tb - bend) * kb;
      bendZ += (tz - bendZ) * kb;
      course(t);

      const at = (z: number) => {
        const f = clamp((z / ZMAX) * TABLE, 0, TABLE);
        const i = Math.floor(f);
        return [i, f - i] as const;
      };
      const xAt = (z: number) => {
        const [i, r] = at(z);
        return TX[i] + (TX[i + 1] - TX[i]) * r;
      };

      // pulses
      const fl = clamp(flowRef.current || 1, 0.3, 2.5);
      if (!still) {
        if (t > nextPulse || inp.pulse) {
          pulses.push({ z: 0, hue: HUES[hueI++ % HUES.length] });
          nextPulse = t + 3.1;
          inp.pulse = false;
        }
        for (const p of pulses) p.z += (0.16 + 0.62 * Math.pow(p.z, 1.3)) * fl * dt;
        while (pulses.length && pulses[0].z > 1.25) pulses.shift();
      }
      if (inp.press) {
        const pz = clamp(zOfY(inp.press.y), 0.05, 1);
        burst(inp.press.x, inp.press.y, 54);
        pulses.push({ z: pz, hue: HUES[hueI++ % HUES.length] });
        if (inp.press.loud) {
          blipRef.current({ f: 4200, to: 8200, d: 0.06, g: 0.028, noise: true, q: 0.9 });
          blipRef.current({ f: 990, to: 1480, d: 0.05, g: 0.018, at: 0.012 });
        }
        inp.press = null;
      }
      const boostAt = (z: number) => {
        let b = 0;
        for (const p of pulses) {
          const d = (z - p.z) / 0.075;
          b += Math.exp(-d * d);
        }
        return b;
      };

      // back: the glow of the river bed, then the shards behind the figure
      bx.setTransform(1, 0, 0, 1, 0, 0);
      bx.globalCompositeOperation = "source-over";
      bx.clearRect(0, 0, cb.width, cb.height);
      fx.setTransform(1, 0, 0, 1, 0, 0);
      fx.globalCompositeOperation = "source-over";
      fx.clearRect(0, 0, cf.width, cf.height);
      bx.globalCompositeOperation = "lighter";
      fx.globalCompositeOperation = "lighter";

      // the far end is a point of light
      {
        const r = W * (phone ? 0.2 : 0.13) * k;
        bx.globalAlpha = 0.5;
        bx.drawImage(white, TX[0] * k - r, TY[0] * k - r * 0.55, r * 2, r * 1.1);
        bx.globalAlpha = 0.22;
        bx.drawImage(cool, TX[0] * k - r * 2.1, TY[0] * k - r * 0.7, r * 4.2, r * 1.5);
      }
      for (let i = 2; i <= TABLE; i += 2) {
        const z = (i / TABLE) * ZMAX;
        const b = boostAt(z);
        const dim = nearDim(z) * (1 - sstep(1.0, ZMAX, z));
        const x = TX[i] * k;
        const y = TY[i] * k;
        const rx = (TH[i] * 1.2 + 10) * k;
        const ry = Math.max(rx * 0.46, 7 * k);
        const ctx = z <= zF ? bx : fx;
        ctx.globalAlpha = Math.min(1, 0.085 * (1 + 1.6 * b) * dim);
        ctx.drawImage(white, x - rx, y - ry, rx * 2, ry * 2);
        ctx.globalAlpha = Math.min(1, 0.2 * (1 + 1.3 * b) * dim);
        ctx.drawImage(white, x - rx * 0.5, y - ry * 0.55, rx, ry * 1.1);
        ctx.globalAlpha = Math.min(1, 0.05 * (1 + b) * dim);
        ctx.drawImage(warm, x - rx * 1.9, y - ry * 0.9, rx * 1.9, ry * 1.8);
        ctx.drawImage(cool, x + rx * 0.05, y - ry * 0.9, rx * 1.9, ry * 1.8);
      }

      for (let i = 0; i < N; i++) {
        let z = Z[i];
        const dz = speedOf(z) * fl;
        if (!still) {
          z += dz * dt;
          if (z > ZMAX) {
            spawn(i, Math.random() * 0.02);
            z = Z[i];
          } else Z[i] = z;
        }
        const u = U[i];
        const f = (z / ZMAX) * TABLE;
        const j = Math.min(TABLE - 1, Math.floor(f));
        const r = f - j;
        const x0 = TX[j] + (TX[j + 1] - TX[j]) * r + u * (TH[j] + (TH[j + 1] - TH[j]) * r);
        const y0 = TY[j] + (TY[j + 1] - TY[j]) * r;
        // one step on along its own lane: the direction it travels, and how fast on the screen
        const x1 = TX[j + 1] + (TX[j + 2] - TX[j + 1]) * r + u * (TH[j + 1] + (TH[j + 2] - TH[j + 1]) * r);
        const y1 = TY[j + 1] + (TY[j + 2] - TY[j + 1]) * r;
        const dx = x1 - x0;
        const dy = y1 - y0;
        const d = Math.hypot(dx, dy) || 1;
        const tl = TILT[i];
        const c = dx / d - (dy / d) * tl;
        const s = dy / d + (dx / d) * tl;
        const v = (d / (ZMAX / TABLE)) * dz; // px a second
        const b = pulses.length ? boostAt(z) : 0;
        const au = Math.abs(u);
        const sc = sizeOf(z) * (1 + 0.32 * b);
        const len = (sc * LN[i] + v * (0.012 + 0.085 * au * au + 0.05 * sstep(0.7, 1.02, z))) * k;
        const wd = sc * WD[i] * k;
        const tw = 0.72 + 0.28 * Math.sin(t * (2 + SD[i] * 7) + SD[i] * 40);
        const a = AL[i] * sstep(0, 0.05, z) * (1 - sstep(1.0, ZMAX, z)) * nearDim(z) * tw * (1 + 1.5 * b);
        if (a < 0.012) continue;
        const ctx = z <= zF ? bx : fx;
        ctx.globalAlpha = a > 1 ? 1 : a;
        ctx.fillStyle = COL[i];
        ctx.setTransform(c * len, s * len, -s * wd, c * wd, x0 * k, y0 * k);
        ctx.fillRect(-0.5, -0.5, 1, 1);
      }

      // bursts, always in front
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.max) {
          sparks.splice(i, 1);
          continue;
        }
        p.vx *= 1 - dt * 1.8;
        p.vy *= 1 - dt * 1.8;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const sp = Math.hypot(p.vx, p.vy) || 1;
        const q = 1 - p.life / p.max;
        fx.globalAlpha = q * q;
        fx.fillStyle = p.col;
        const len = (p.s + sp * 0.035) * k;
        const wd = p.s * 0.55 * k;
        fx.setTransform((p.vx / sp) * len, (p.vy / sp) * len, (-p.vy / sp) * wd, (p.vx / sp) * wd, p.x * k, p.y * k);
        fx.fillRect(-0.5, -0.5, 1, 1);
      }

      // bloom: each layer, shrunk and laid back over itself
      if (sx) {
        for (const [ctx, cv, amt] of [[bx, cb, 0.6], [fx, cf, 0.5]] as const) {
          sx.setTransform(1, 0, 0, 1, 0, 0);
          sx.globalCompositeOperation = "copy";
          sx.drawImage(cv, 0, 0, small.width, small.height);
          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.globalAlpha = amt;
          ctx.drawImage(small, 0, 0, cv.width, cv.height);
        }
      }

      // the figure's weight on the light: a soft dark pool under the boots
      {
        const fh = H * (phone ? 0.27 : 0.335);
        const rx = fh * 0.2 * k;
        const ry = rx * 0.3;
        bx.setTransform(1, 0, 0, 1, 0, 0);
        bx.globalCompositeOperation = "source-over";
        bx.globalAlpha = 0.6;
        bx.drawImage(dark, xBase(zF) * k - rx, yOf(zF) * k - ry * 0.9, rx * 2, ry * 2);
      }

      // what the light does to the page: the coat's rim, then the word from below
      const bf = Math.min(1, boostAt(zF));
      if (Math.abs(bf - lastF) > 0.01 && fig.current) {
        fig.current.style.setProperty("--hln-f", bf.toFixed(2));
        lastF = bf;
      }
      const w = wordEl.current;
      if (w) {
        let g = 0;
        let hue = lastHue ?? HUES[0];
        for (const p of pulses) {
          const d = (p.z - wordBox.z) / 0.16;
          const e = Math.exp(-d * d);
          if (e > g) {
            g = e;
            hue = p.hue;
          }
        }
        g = Math.min(1, 0.12 + g);
        const xp = clamp(((xAt(wordBox.z) - wordBox.l) / wordBox.w) * 100, -10, 110);
        if (Math.abs(g - lastG) > 0.006) {
          w.style.setProperty("--hln-g", g.toFixed(3));
          lastG = g;
        }
        if (Math.abs(xp - lastX) > 0.4) {
          w.style.setProperty("--hln-x", `${xp.toFixed(1)}%`);
          lastX = xp;
        }
        if (hue !== lastHue) {
          w.style.setProperty("--hln-h", String(hue[0]));
          w.style.setProperty("--hln-h2", String(hue[1]));
          lastHue = hue;
        }
      }
    };

    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let t = 0;
    let ready = false;
    const frame = (now: number) => {
      raf = 0;
      if (!running) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      t += dt;
      draw(t, dt);
      if (!ready) {
        ready = true;
        st.dataset.live = "true";
      }
      raf = requestAnimationFrame(frame);
    };
    const paintStill = () => {
      // one finished frame: the river in full, a pulse resting at the figure
      pulses.length = 0;
      pulses.push({ z: zF, hue: HUES[0] });
      draw(7.3, 0);
      st.dataset.live = "true";
    };
    const start = () => {
      if (running || still || !visible || document.hidden) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    let sized = false;
    const resize = () => {
      const wasPhone = phone;
      if (!measure()) return;
      if (!sized || wasPhone !== phone) {
        seed();
        sized = true;
      }
      if (still) paintStill();
      else if (!running) {
        draw(t, 0);
        st.dataset.live = "true";
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(st);
    if (wordEl.current) ro.observe(wordEl.current); // a longer word moves where the pulse meets it
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(st);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    // the word is measured again once the typeface is in
    void document.fonts?.ready.then(() => resize()).catch(() => {});
    // reduced motion: a press or a key still shows, as one new still frame
    const poke = still
      ? window.setInterval(() => {
          const inp = input.current;
          if (inp.press || inp.pulse) {
            const loud = inp.press?.loud;
            pulses.length = 0;
            pulses.push({ z: inp.press ? clamp(zOfY(inp.press.y), 0.05, 1) : zF, hue: HUES[hueI++ % HUES.length] });
            if (loud) blipRef.current({ f: 990, to: 1480, d: 0.05, g: 0.018 });
            inp.press = null;
            inp.pulse = false;
            draw(7.3, 0);
          }
        }, 120)
      : 0;
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (poke) window.clearInterval(poke);
    };
  }, []);

  // pointer: positions in the stage's own pixels (the gallery may show the page scaled)
  const local = (e: ReactPointerEvent<HTMLDivElement>) => {
    const st = stage.current;
    if (!st) return { x: 0, y: 0 };
    const r = st.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / Math.max(1, r.width)) * st.clientWidth, y: ((e.clientY - r.top) / Math.max(1, r.height)) * st.clientHeight };
  };
  const stamp = () => {
    // the frame loop keeps its own clock that only runs on screen; a touch is stamped far in its future and decays there
    input.current.touched = 1e9;
    window.clearTimeout(release.current);
    release.current = window.setTimeout(() => {
      input.current.touched = -1e9;
    }, 6000);
  };
  const release = useRef(0);
  useEffect(() => () => window.clearTimeout(release.current), []);

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && e.buttons === 0) return;
    const p = local(e);
    const inp = input.current;
    inp.x = p.x;
    inp.y = p.y;
    inp.on = true;
    stamp();
  };
  const onLeave = () => {
    input.current.on = false;
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    const p = local(e);
    const inp = input.current;
    inp.x = p.x;
    inp.y = p.y;
    inp.on = e.pointerType !== "touch";
    inp.press = { x: p.x, y: p.y, loud: true };
    stamp();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const inp = input.current;
    inp.key = e.key === "ArrowLeft" ? -1 : 1;
    inp.keyAt = 1e9;
    stamp();
    window.clearTimeout(keyOff.current);
    keyOff.current = window.setTimeout(() => {
      input.current.keyAt = -1e9;
    }, 2200);
  };
  const keyOff = useRef(0);
  useEffect(() => () => window.clearTimeout(keyOff.current), []);
  const sendPulse = () => {
    const st = stage.current;
    const inp = input.current;
    if (st) inp.press = { x: st.clientWidth * 0.44, y: st.clientHeight * 0.62, loud: true };
    inp.pulse = true;
    stamp();
  };

  return (
    <div ref={root} className="hln-root" style={{ "--hln-ink": tone } as CSSProperties}>
      <style>{css}</style>
      <div ref={stage} className="hln-stage" onPointerMove={onMove} onPointerLeave={onLeave} onPointerDown={onDown}>
        <div className="hln-fall" aria-hidden />
        <canvas ref={back} className="hln-cv" aria-hidden />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={fig} className="hln-fig" src={figure} alt="" width={341} height={780} decoding="async" draggable={false} />
        <canvas ref={front} className="hln-cv hln-cv-front" aria-hidden />
        <div className="hln-shade" aria-hidden />
        <div className="hln-grain" aria-hidden />

        <header className="hln-nav">
          <nav className="hln-links" aria-label="Sections">
            <a href="#work">Work</a>
            <a href="#method">Method</a>
            <a href="#notes">Notes</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="hln-brand" href="#top">
            {brand}
          </a>
          <button type="button" className="hln-pill hln-pill-nav" onClick={onCta}>
            <span>{cta}</span>
            <i aria-hidden>
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M3 8h9.2M8.6 4.2 12.4 8l-3.8 3.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
          </button>
        </header>

        <button type="button" className="hln-key" onClick={sendPulse} onKeyDown={onKey}>
          Send a pulse of light
        </button>

        <h1 className="hln-line">{line}</h1>

        <div ref={wordEl} className="hln-word" aria-hidden>
          {word}
        </div>

        <div className="hln-side">
          <p className="hln-meta">
            <i aria-hidden />
            <span>
              Booking spring 2027<span className="hln-more"> · 3 of 5 places left</span>
            </span>
          </p>
          <p className="hln-copy">
            {brand} designs the quiet layer between people and their models: interfaces that listen first and speak when it matters.
          </p>
          <button type="button" className="hln-pill" onClick={onCta}>
            <span>{cta}</span>
            <i aria-hidden>
              <svg viewBox="0 0 16 16" width="14" height="14">
                <path d="M3 8h9.2M8.6 4.2 12.4 8l-3.8 3.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </i>
          </button>
        </div>
      </div>
    </div>
  );
}

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

const css = `@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&display=swap');
.hln-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;
  background:#d9dad5;color:#f6f5f0;font-family:'Inter Tight',ui-sans-serif,system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif;
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;--hln-ink:#0c1715}
.hln-root *{box-sizing:border-box}
.hln-stage{position:absolute;inset:clamp(8px,1.8cqi,28px);border-radius:clamp(20px,2cqi,30px);overflow:hidden;isolation:isolate;touch-action:pan-y;
  background:radial-gradient(120% 95% at 78% 4%,color-mix(in srgb,var(--hln-ink) 78%,#3d5f55) 0%,var(--hln-ink) 52%,color-mix(in srgb,var(--hln-ink) 62%,#000) 100%);
  box-shadow:0 1px 0 rgba(255,255,255,.5),0 30px 60px -40px rgba(20,30,28,.55)}
/* before the script runs: a drawn glow where the river will be */
.hln-fall{position:absolute;inset:0;transition:opacity .5s ease;
  background:radial-gradient(16% 9% at 84% 8.5%,rgba(255,250,240,.9),rgba(255,250,240,0) 100%),
    radial-gradient(30% 22% at 58% 38%,rgba(255,246,230,.5),rgba(255,246,230,0) 100%),
    radial-gradient(34% 26% at 44% 62%,rgba(255,250,240,.62),rgba(255,250,240,0) 100%),
    radial-gradient(40% 30% at 30% 58%,rgba(255,140,60,.2),rgba(255,140,60,0) 100%),
    radial-gradient(40% 30% at 62% 70%,rgba(70,180,255,.2),rgba(70,180,255,0) 100%)}
.hln-stage[data-live="true"] .hln-fall{opacity:0}
.hln-cv{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.hln-fig{position:absolute;left:var(--hln-fx,40.5%);top:var(--hln-fy,27.6%);height:var(--hln-fh,33.5%);width:auto;display:block;pointer-events:none;user-select:none;
  filter:brightness(calc(1 + var(--hln-f,0) * 1.1)) contrast(calc(1 + var(--hln-f,0) * .12));
  -webkit-mask-image:linear-gradient(to top,rgba(0,0,0,.35) 0,#000 4.5%);mask-image:linear-gradient(to top,rgba(0,0,0,.35) 0,#000 4.5%)}
/* the bottom of the stage stays dark enough for the word and the copy */
.hln-shade{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(to top,color-mix(in srgb,var(--hln-ink) 86%,transparent) 0%,color-mix(in srgb,var(--hln-ink) 52%,transparent) 20%,transparent 44%),
    linear-gradient(to left,color-mix(in srgb,var(--hln-ink) 70%,transparent) 0%,transparent 36%)}
.hln-grain{position:absolute;inset:0;pointer-events:none;background-image:${GRAIN};background-size:180px 180px;opacity:.13;mix-blend-mode:overlay}

.hln-nav{position:absolute;left:1cqi;right:1cqi;top:1cqi;height:4.7cqi;min-height:52px;border-radius:999px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;
  padding:0 .62cqi 0 2.1cqi;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14);
  -webkit-backdrop-filter:blur(22px) saturate(1.25);backdrop-filter:blur(22px) saturate(1.25);box-shadow:inset 0 1px 0 rgba(255,255,255,.12)}
.hln-links{display:flex;gap:2.05cqi;font-size:max(13px,1.14cqi);font-weight:500;letter-spacing:-.005em}
.hln-links a,.hln-brand{color:inherit;text-decoration:none;border-radius:6px;outline-offset:6px}
.hln-links a{opacity:.86;transition:opacity .2s}
.hln-links a:hover{opacity:1}
.hln-brand{font-size:max(16px,1.46cqi);font-weight:500;letter-spacing:-.015em}
.hln-pill{appearance:none;border:0;margin:0;cursor:pointer;font:inherit;display:inline-flex;align-items:center;gap:.9cqi;height:max(40px,3.2cqi);padding:0 .42cqi 0 1.5cqi;
  border-radius:999px;background:#f7f6f1;color:#101312;font-size:max(13px,1.12cqi);font-weight:500;letter-spacing:-.005em;
  transition:transform .25s cubic-bezier(.2,.8,.2,1),background .2s}
.hln-pill i{display:grid;place-items:center;width:max(30px,2.36cqi);height:max(30px,2.36cqi);border-radius:50%;background:#101312;color:#f7f6f1;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.hln-pill:hover i{transform:translateX(2px) rotate(-12deg)}
.hln-pill:active{transform:scale(.97)}
.hln-pill-nav{justify-self:end}
.hln-root :focus-visible{outline:2px solid #fff;outline-offset:3px}
.hln-key{position:absolute;left:2.2cqi;top:7.2cqi;appearance:none;border:1px solid rgba(255,255,255,.3);background:rgba(10,16,15,.7);color:#fff;font:inherit;font-size:13px;
  padding:8px 14px;border-radius:999px;opacity:0;pointer-events:none;cursor:pointer}
.hln-key:focus-visible{opacity:1;pointer-events:auto}

.hln-line{position:absolute;left:69.8%;top:44%;margin:0;font-size:max(18px,1.86cqi);font-weight:400;letter-spacing:-.018em;line-height:1.15;max-width:26cqi;text-wrap:balance}
.hln-word{position:absolute;left:2.5cqi;bottom:1.7cqi;font-size:14.3cqi;line-height:1;font-weight:400;letter-spacing:-.045em;white-space:nowrap;padding:0 .04em .04em 0;
  color:transparent;-webkit-text-fill-color:transparent;pointer-events:none;user-select:none;
  background:radial-gradient(70% 115% at var(--hln-x,52%) 112%,hsl(var(--hln-h,28) 100% 60% / calc(var(--hln-g,.12) * 1)) 0%,hsl(var(--hln-h2,190) 96% 66% / calc(var(--hln-g,.12) * .82)) 30%,hsl(var(--hln-h2,190) 96% 66% / 0) 62%),linear-gradient(#f7f6f1,#f7f6f1);
  -webkit-background-clip:text;background-clip:text}
.hln-side{position:absolute;left:69.8%;right:2.4cqi;bottom:2.5cqi;display:flex;flex-direction:column;align-items:flex-start}
.hln-meta{margin:0 0 1cqi;display:flex;align-items:center;gap:.6cqi;font-size:max(11px,.86cqi);font-weight:500;letter-spacing:.01em;opacity:.7}
.hln-meta i{width:.5cqi;height:.5cqi;min-width:6px;min-height:6px;border-radius:50%;background:#ffb24a;box-shadow:0 0 0 0 rgba(255,178,74,.6);animation:hln-dot 2.4s ease-out infinite}
.hln-copy{margin:0 0 1.9cqi;font-size:max(13px,1.14cqi);line-height:1.38;font-weight:400;letter-spacing:-.004em;opacity:.92;max-width:27cqi;text-wrap:pretty}
@keyframes hln-dot{0%{box-shadow:0 0 0 0 rgba(255,178,74,.6)}70%,100%{box-shadow:0 0 0 .6cqi rgba(255,178,74,0)}}

@container (max-width:900px){
  .hln-links{gap:16px}
  .hln-line{left:62%;max-width:34cqi}
  .hln-side{left:62%}
  .hln-copy{max-width:none}
}
@container (max-width:640px){
  .hln-stage{inset:8px;border-radius:26px}
  .hln-nav{left:8px;right:8px;top:8px;height:54px;grid-template-columns:1fr auto;padding:0 7px 0 18px}
  .hln-links{display:none}
  .hln-brand{font-size:18px}
  .hln-pill{height:40px;gap:9px;padding:0 5px 0 15px;font-size:13.5px}
  .hln-pill i{width:30px;height:30px}
  .hln-key{left:16px;top:70px}
  .hln-line{left:20px;top:92px;font-size:25px;line-height:1.1;max-width:54%}
  .hln-side{left:20px;right:auto;top:160px;bottom:auto;width:52%}
  .hln-meta{order:2;margin:14px 0 0;font-size:11px;gap:7px}
  .hln-more{display:none}
  .hln-copy{font-size:13.5px;line-height:1.36;margin:0 0 14px;max-width:none}
  .hln-word{left:16px;bottom:16px;font-size:21.6cqi}
  .hln-shade{background:linear-gradient(to top,color-mix(in srgb,var(--hln-ink) 88%,transparent) 0%,color-mix(in srgb,var(--hln-ink) 50%,transparent) 14%,transparent 30%),
    linear-gradient(to right,color-mix(in srgb,var(--hln-ink) 66%,transparent) 0%,transparent 60%) top/100% 42% no-repeat}
  .hln-fall{background:radial-gradient(22% 7% at 90% 9%,rgba(255,250,240,.9),rgba(255,250,240,0) 100%),radial-gradient(50% 24% at 54% 52%,rgba(255,250,240,.6),rgba(255,250,240,0) 100%)}
}
@media (prefers-reduced-motion: reduce){
  .hln-meta i{animation:none}
  .hln-pill,.hln-pill i,.hln-fall{transition:none}
}
`;
