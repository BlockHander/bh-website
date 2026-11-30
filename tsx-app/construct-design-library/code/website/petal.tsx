"use client";
// Construct Design · petal. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=petal

/**
 * PETAL · website hero
 *
 * The first screen of a skincare brand, petal & co. The picture is a summer
 * portrait: a freckled face half hidden behind blush peonies, low sun behind
 * her. It is built in depth and drawn live in WebGL: her face is the far
 * plane, the peonies are a separate cut-out plane in front of her that sways
 * in a slow breeze (the whole bunch leans from its stems, each bloom drifts a
 * little on its own), and warm light passes over the frame like a light leak
 * while the sun flickers through leaves. Loose petals drift across the lens,
 * some behind the headline and some in front of it, out of focus. The word
 * "spring." writes itself on in an italic serif and then breathes, catching
 * the light each time it passes.
 *
 * The pointer moves the planes apart (face, peonies, type, near petals), its
 * movement pushes the peonies like a breath of air, and the warm light leans
 * toward it. The one piece of product UI is the serum card: Add to bag works
 * (a soft pop, the bag counts up).
 *
 * One file, React only. The typefaces come from Google Fonts (in the CSS).
 *
 *   <Petal />
 *   <Petal word="summer." price={48} cta="Add to bag" />
 *
 * Props
 *   brand    the wordmark                                  "petal & co"
 *   line     the headline before the italic word            "Skin that feels like"
 *   word     the italic word that writes itself on          "spring."
 *   product  the product name                              "Peony Barrier Serum"
 *   detail   the product's line                            "30 ml · ceramides + peony"
 *   price    the price in euro                             42
 *   cta      the button                                    "Add to bag"
 *   accent   the italic word's colour                      "#ffd6dc"
 *   breeze   how hard the breeze blows (1 = as shown)       1
 *   plate    the portrait                                  "/design/websites/petal/plate.webp"
 *   under    the portrait with the peonies painted out     "/design/websites/petal/under.webp"
 *   mask     the peonies' mask (red channel)               "/design/websites/petal/mask.webp"
 *   petals   four loose petals, a 2×2 sheet with alpha     "/design/websites/petal/petals.webp"
 *   bottle   the product shot                              "/design/websites/petal/serum.webp"
 *   sound    tiny synthesized sounds on interaction        true
 *   onAdd    called when the product is added
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the portrait is re-framed
 * on her eye and the peonies' edge, the copy is stacked, the card is full width.
 * The scene pauses off screen and in a hidden tab. Without WebGL the portrait
 * is shown still. Reduced motion: no entrance, one still frame, no petals.
 * Keyboard: the bag and Add to bag are buttons (Enter/Space).
 * "Added" resets itself after about 1.8 s so the next visitor can try again
 * (remove the timeout in `add` to keep it).
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  brand?: string;
  line?: string;
  word?: string;
  product?: string;
  detail?: string;
  price?: number;
  cta?: string;
  accent?: string;
  breeze?: number;
  plate?: string;
  under?: string;
  mask?: string;
  petals?: string;
  bottle?: string;
  sound?: boolean;
  onAdd?: () => void;
};

const IMG_AR = 1.5; // the plate is 3:2

/* Sound: a tiny synthesized pop or tick, made in the browser. Silent when
   `sound` is false, when <html data-cd-mute="1">, and until the visitor has
   interacted. Delete this hook and its calls to make it silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
        const d = Math.min(b.d ?? 0.05, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.04, 0.06), t + 0.005);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* Where the plate sits in a box, like `background-size: cover` with a focus
   point and a little overscan so the parallax never shows an edge:
   plate uv = (x0, y0) + screen uv × (sx, sy). */
type PlateMap = { x0: number; y0: number; sx: number; sy: number };
const OVER = 1.045;
const coverMap = (w: number, h: number, fx: number, fy: number): PlateMap => {
  const ar = w / Math.max(1, h);
  let sx = ar > IMG_AR ? 1 : ar / IMG_AR;
  let sy = ar > IMG_AR ? IMG_AR / ar : 1;
  sx /= OVER;
  sy /= OVER;
  return { x0: fx * (1 - sx), y0: fy * (1 - sy), sx, sy };
};
const focusFor = (w: number, h: number): [number, number] => (w / Math.max(1, h) < 0.8 ? [0.6, 0.45] : [0.5, 0.5]);

/* ---------- WebGL: the portrait in two planes, the breeze, the light ---------- */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Three plate reads a pixel (face plane, peony plane, peony mask); the rest is math.
const FRAG = `
precision mediump float;
varying vec2 vUv;
uniform sampler2D uUnder;
uniform sampler2D uPlate;
uniform sampler2D uMask;
uniform vec4 uMap;
uniform float uT;
uniform float uAng;
uniform float uIntro;
uniform float uAr;
uniform vec2 uParW;
uniform vec2 uParP;
uniform vec2 uPush;
uniform vec2 uP;
uniform vec2 uLeak;
uniform vec2 uRes;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

void main() {
  // the entrance: the frame settles from a slightly closer, sun-washed shot
  vec2 sv = (vUv - 0.5) / (1.0 + 0.05 * (1.0 - uIntro)) + 0.5;
  vec2 uv = uMap.xy + sv * uMap.zw;

  // far plane: her face (peonies painted out under their edge)
  vec3 col = texture2D(uUnder, uv + uParW).rgb;

  // near plane: the peonies. The bunch leans from its stems (a pivot below the
  // bottom-left corner), each bloom drifts slowly on its own, the near-lens
  // blooms in the corner part a little more, and the pointer's movement pushes.
  vec2 pv = uv + uParP;
  float near = smoothstep(0.62, 0.0, length((pv - vec2(0.0, 1.0)) * vec2(1.0, 1.4)));
  pv += uParP * near * 0.8;
  vec2 piv = vec2(0.04, 1.18);
  vec2 d = (pv - piv) * vec2(1.5, 1.0);
  float ca = cos(uAng), sa = sin(uAng);
  vec2 rot = vec2(d.x * ca - d.y * sa, d.x * sa + d.y * ca) / vec2(1.5, 1.0) + piv;
  vec2 q = rot;
  float t = uT;
  vec2 drift = vec2(
    sin(q.y * 4.3 + t * 0.47) * sin(q.x * 3.1 - t * 0.29),
    sin(q.x * 3.7 - q.y * 2.1 + t * 0.38)
  ) * 0.0028;
  vec2 dp = (q - uP) * vec2(uAr, 1.0);
  float closeP = exp(-dot(dp, dp) * 5.0);
  q += drift + uPush * (0.35 + closeP);
  float m = texture2D(uMask, q).r;
  vec3 pc = texture2D(uPlate, q).rgb;
  col = mix(col, pc, m);

  // light: a warm leak passing over the frame (screen blend), the sun
  // flickering through leaves top left, a little bloom on the petals in it.
  vec2 s = vUv * vec2(uAr, 1.0);
  vec2 L = uLeak * vec2(uAr, 1.0);
  vec2 dl = s - L;
  vec2 dir = normalize(vec2(0.42, 1.0));
  float along = dot(dl, dir), across = dot(dl, vec2(-dir.y, dir.x));
  float span = exp(-(along * along) / 1.4);
  float leak = exp(-(across * across) / 0.06) * span;
  float core = exp(-(across * across) / 0.006) * span;
  float fringe = exp(-((across + 0.16) * (across + 0.16)) / 0.012) * span;
  vec3 leakCol = vec3(1.0, 0.72, 0.48) * leak * 0.3 + vec3(1.0, 0.9, 0.74) * core * 0.3 + vec3(1.0, 0.38, 0.22) * fringe * 0.16;
  float flick = 0.55 + 0.25 * sin(t * 1.3) * sin(t * 0.71 + 1.0) + 0.2 * sin(t * 2.1 + sin(t * 0.9) * 2.0);
  vec2 sunP = (vec2(0.12, -0.02) - uMap.xy) / uMap.zw;
  vec2 ds = (vUv - sunP) * vec2(uAr, 1.0);
  float sun = exp(-dot(ds, ds) * 9.0) * (0.12 + 0.2 * flick) + exp(-dot(ds, ds) * 60.0) * 0.18 * flick;
  vec3 sunCol = vec3(1.0, 0.86, 0.62) * sun;
  vec3 light = leakCol + sunCol + vec3(1.0, 0.8, 0.7) * (1.0 - uIntro) * 0.45;
  col = 1.0 - (1.0 - col) * (1.0 - clamp(light, 0.0, 1.0));
  col *= 1.0 + m * (leak * 0.08 + core * 0.1);

  // a soft vignette and fine film grain
  float vg = smoothstep(1.25, 0.35, length((vUv - vec2(0.55, 0.5)) * vec2(1.1, 1.0)));
  col *= 0.88 + 0.12 * vg;
  col += (hash(floor(vUv * uRes) + floor(t * 24.0)) - 0.5) * 0.028;
  gl_FragColor = vec4(col, 1.0);
}`;

/* ---------- petals: a time function, so any moment looks the same ---------- */

type PetalSpec = { sp: number; per: number; ph: number; y0: number; drop: number; size: number; blur: number; spin: number; near: boolean; alpha: number };
const PETALS: PetalSpec[] = [
  // in front of the type: big, out of focus, fast
  { sp: 0, per: 13, ph: 6.2, y0: 0.08, drop: 0.55, size: 0.17, blur: 14, spin: 1.4, near: true, alpha: 0.85 },
  { sp: 3, per: 17, ph: 1.0, y0: 0.42, drop: 0.5, size: 0.13, blur: 10, spin: -1.1, near: true, alpha: 0.8 },
  // behind the type, near her: smaller, softly focused
  { sp: 1, per: 11, ph: 2.2, y0: 0.0, drop: 0.62, size: 0.068, blur: 7, spin: 2.2, near: false, alpha: 0.85 },
  { sp: 2, per: 14, ph: 9.3, y0: 0.2, drop: 0.45, size: 0.05, blur: 6.5, spin: -1.8, near: false, alpha: 0.85 },
  { sp: 0, per: 19, ph: 4.4, y0: -0.05, drop: 0.7, size: 0.042, blur: 8, spin: 1.5, near: false, alpha: 0.8 },
];

/* ---------- the component ---------- */

export default function Petal({
  brand = "petal & co",
  line = "Skin that feels like",
  word = "spring.",
  product = "Peony Barrier Serum",
  detail = "30 ml · ceramides + peony",
  price = 42,
  cta = "Add to bag",
  accent = "#ffd6dc",
  breeze = 1,
  plate = "/design/websites/petal/plate.webp",
  under = "/design/websites/petal/under.webp",
  mask = "/design/websites/petal/mask.webp",
  petals = "/design/websites/petal/petals.webp",
  bottle = "/design/websites/petal/serum.webp",
  sound = true,
  onAdd,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const midRef = useRef<HTMLCanvasElement>(null);
  const nearRef = useRef<HTMLCanvasElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<SVGTextElement>(null);
  const sheenRef = useRef<SVGLinearGradientElement>(null);
  const breezeRef = useRef(breeze);
  breezeRef.current = breeze;
  const [ready, setReady] = useState(false);
  const [wordW, setWordW] = useState(0);
  const [count, setCount] = useState(0);
  const [added, setAdded] = useState(false);
  const [bump, setBump] = useState(0);
  const blip = useBlip(sound);
  const uid = "pt" + useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids = { sheen: uid + "-sheen", wipe: uid + "-wipe" };

  // Measure the italic word once its face has loaded, so the SVG fits it exactly.
  useEffect(() => {
    let off = false;
    const measure = () => {
      const el = wordRef.current;
      if (!el || off) return;
      try {
        const w = el.getComputedTextLength();
        if (w > 0) setWordW(w);
      } catch {
        /* keep the estimate */
      }
    };
    measure();
    const f = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (f) void f.ready.then(measure);
    const t = window.setTimeout(measure, 1200);
    return () => {
      off = true;
      window.clearTimeout(t);
    };
  }, [word]);

  // The scene: WebGL portrait, two petal canvases, the type plane and the sheen.
  useEffect(() => {
    const root = rootRef.current;
    const cv = glRef.current;
    const mid = midRef.current;
    const nr = nearRef.current;
    if (!root || !cv || !mid || !nr) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let alive = true;
    const t0 = performance.now();
    let tPrev = t0;
    let clock = 0;

    // pointer: eased position, presence, and a critically damped push (no overshoot)
    const ptr = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, on: 0, onT: 0, vx: 0, vy: 0, px: 0, py: 0, pvx: 0, pvy: 0, lx: 0.5, ly: 0.5 };
    const move = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      const x = (e.clientX - r.left) / Math.max(1, r.width);
      const y = (e.clientY - r.top) / Math.max(1, r.height);
      ptr.vx += (x - ptr.tx) * 1.0;
      ptr.vy += (y - ptr.ty) * 1.0;
      ptr.tx = x;
      ptr.ty = y;
      ptr.onT = 1;
    };
    const leave = () => (ptr.onT = 0);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);

    // WebGL
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false }) as WebGLRenderingContext | null;
    type GLS = {
      prog: WebGLProgram;
      tex: WebGLTexture[];
      u: Record<string, WebGLUniformLocation | null>;
      loaded: number;
    };
    let G: GLS | null = null;
    if (gl) {
      const sh = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "aPos");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const names = ["uUnder", "uPlate", "uMask", "uMap", "uT", "uAng", "uIntro", "uAr", "uParW", "uParP", "uPush", "uP", "uLeak", "uRes"];
        const u: Record<string, WebGLUniformLocation | null> = {};
        names.forEach((n) => (u[n] = gl.getUniformLocation(prog, n)));
        const tex = [0, 1, 2].map((i) => {
          const tx = gl.createTexture()!;
          gl.activeTexture(gl.TEXTURE0 + i);
          gl.bindTexture(gl.TEXTURE_2D, tx);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([200, 150, 140, 255]));
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          return tx;
        });
        gl.uniform1i(u.uUnder, 0);
        gl.uniform1i(u.uPlate, 1);
        gl.uniform1i(u.uMask, 2);
        G = { prog, tex, u, loaded: 0 };
        const g = G;
        [under, plate, mask].forEach((src, i) => {
          const im = new Image();
          im.decoding = "async";
          im.onload = () => {
            if (!alive) return;
            gl.activeTexture(gl.TEXTURE0 + i);
            gl.bindTexture(gl.TEXTURE_2D, g.tex[i]);
            gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
            g.loaded++;
            if (g.loaded === 3) setReady(true);
          };
          im.src = src;
        });
      }
    }

    // petal sprites: four petals, each pre-blurred once per depth
    const sheet = new Image();
    let sprites: (HTMLCanvasElement | null)[] = [];
    sheet.onload = () => {
      if (!alive) return;
      sprites = PETALS.map((p) => {
        const s = 220;
        const pad = Math.ceil(p.blur * 2.5);
        const c = document.createElement("canvas");
        c.width = c.height = s + pad * 2;
        const x = c.getContext("2d");
        if (!x) return null;
        if ("filter" in x) x.filter = `blur(${(p.blur * s) / 300}px)`;
        const sx = (p.sp % 2) * (sheet.naturalWidth / 2);
        const sy = Math.floor(p.sp / 2) * (sheet.naturalHeight / 2);
        x.drawImage(sheet, sx, sy, sheet.naturalWidth / 2, sheet.naturalHeight / 2, pad, pad, s, s);
        // warm the petals to the plate's low sun
        x.filter = "none";
        x.globalCompositeOperation = "source-atop";
        x.fillStyle = "rgba(255,176,128,0.32)";
        x.fillRect(0, 0, c.width, c.height);
        return c;
      });
    };
    sheet.src = petals;

    let W = 0;
    let H = 0;
    let dpr = 1;
    const wordBox = { x: 0, w: 0 };
    const size = () => {
      const r = root.getBoundingClientRect();
      const wb = wordRef.current?.ownerSVGElement?.getBoundingClientRect();
      if (wb) {
        wordBox.x = wb.left - r.left;
        wordBox.w = wb.width;
      }
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const pd = Math.min(1.5, dpr);
      for (const c of [mid, nr]) {
        c.width = Math.round(W * pd);
        c.height = Math.round(H * pd);
      }
      if (gl) gl.viewport(0, 0, cv.width, cv.height);
    };
    size();
    const ro = new ResizeObserver(size);
    const resize2 = window.setTimeout(size, 1500);
    ro.observe(root);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(root);
    const vis = () => {
      if (!document.hidden && visible && !raf) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("visibilitychange", vis);

    const drawPetals = (t: number, px: number, py: number) => {
      const pd = Math.min(1.5, dpr);
      const cm = mid.getContext("2d");
      const cn = nr.getContext("2d");
      if (!cm || !cn) return;
      cm.setTransform(1, 0, 0, 1, 0, 0);
      cn.setTransform(1, 0, 0, 1, 0, 0);
      cm.clearRect(0, 0, mid.width, mid.height);
      cn.clearRect(0, 0, nr.width, nr.height);
      if (still || !sprites.length) return;
      const unit = Math.max(W, H * 1.2);
      PETALS.forEach((p, i) => {
        const img = sprites[i];
        if (!img) return;
        const s = (((t * (0.8 + 0.2 * breezeRef.current) + p.ph) / p.per) % 1 + 1) % 1;
        const ease = s; // constant drift: a breeze, not a throw
        const x = (-0.2 + 1.4 * ease) * W + Math.sin(s * 6.283 * 1.3 + i) * 0.03 * W - px * (p.near ? 46 : 14);
        const y = (p.y0 + p.drop * ease) * H + Math.sin(s * 6.283 * 0.9 + i * 2) * 0.05 * H - py * (p.near ? 30 : 9);
        const sz = p.size * unit;
        const flip = Math.cos(s * 6.283 * 1.1 + i * 1.7);
        const c = p.near ? cn : cm;
        c.setTransform(pd, 0, 0, pd, 0, 0);
        c.translate(x, y);
        c.rotate(p.spin * s * 2.2 + i);
        c.scale(0.35 + 0.65 * Math.abs(flip), 1);
        c.globalAlpha = p.alpha;
        const k = sz / 220;
        c.drawImage(img, (-img.width / 2) * k, (-img.height / 2) * k, img.width * k, img.height * k);
      });
      cm.globalAlpha = 1;
      cn.globalAlpha = 1;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!visible || document.hidden) return;
      const dt = Math.min(0.05, (now - tPrev) / 1000);
      tPrev = now;
      clock += dt;
      const t = still ? 6 : clock + 3.5;
      const intro = still ? 1 : Math.min(1, (now - t0) / 1400);
      const ie = 1 - Math.pow(1 - intro, 3);

      // the pointer, eased; with no pointer, a slow dolly
      ptr.on += (ptr.onT - ptr.on) * Math.min(1, dt * 2.5);
      const ax = 0.5 + 0.22 * Math.sin(t * 0.23) ;
      const ay = 0.5 + 0.14 * Math.sin(t * 0.17 + 1.2);
      const gx = still ? 0.5 : ax + (ptr.tx - ax) * ptr.on;
      const gy = still ? 0.5 : ay + (ptr.ty - ay) * ptr.on;
      const k = 1 - Math.exp(-dt * 2.2);
      ptr.x += (gx - ptr.x) * k;
      ptr.y += (gy - ptr.y) * k;
      const px = (ptr.x - 0.5) * 2;
      const py = (ptr.y - 0.5) * 2;
      // the push: a critically damped spring driven by the pointer's movement
      const w0 = 3.2;
      ptr.pvx += (ptr.vx * 0.9 - w0 * w0 * ptr.px - 2 * w0 * ptr.pvx) * dt;
      ptr.pvy += (ptr.vy * 0.9 - w0 * w0 * ptr.py - 2 * w0 * ptr.pvy) * dt;
      ptr.vx *= Math.exp(-dt * 10);
      ptr.vy *= Math.exp(-dt * 10);
      ptr.px += ptr.pvx * dt;
      ptr.py += ptr.pvy * dt;
      const pushX = Math.max(-0.02, Math.min(0.02, -ptr.px * 0.06));
      const pushY = Math.max(-0.02, Math.min(0.02, -ptr.py * 0.04));

      // the breeze: a lean from the stems, two slow sines, never a jolt
      const b = breezeRef.current;
      const ang = still ? 0 : -b * (0.017 * Math.sin(t * 0.6) + 0.0075 * Math.sin(t * 0.97 + 1.3) + 0.004);

      // the light leak: a warm beam sweeping left to right every 9 s; leans to the pointer
      const lp = ((t / 9) % 1 + 1) % 1;
      let lx = -0.3 + 1.6 * lp;
      let ly = 0.35 + 0.1 * Math.sin(lp * 6.283);
      if (still) {
        lx = 0.32;
        ly = 0.12;
      }
      lx += (ptr.tx - lx) * ptr.on * 0.5;
      ly += (ptr.ty - ly) * ptr.on * 0.5;
      ptr.lx += (lx - ptr.lx) * (ptr.on > 0.05 ? k : 1);
      ptr.ly += (ly - ptr.ly) * (ptr.on > 0.05 ? k : 1);

      if (gl && G && G.loaded === 3) {
        const [fx, fy] = focusFor(W, H);
        const m = coverMap(W, H, fx, fy);
        const u = G.u;
        gl.uniform4f(u.uMap, m.x0, m.y0, m.sx, m.sy);
        gl.uniform1f(u.uT, t);
        gl.uniform1f(u.uAng, ang);
        gl.uniform1f(u.uIntro, ie);
        gl.uniform1f(u.uAr, W / H);
        gl.uniform2f(u.uParW, px * 0.0028 * m.sx, py * 0.0022 * m.sy);
        gl.uniform2f(u.uParP, px * 0.0085 * m.sx, py * 0.0065 * m.sy);
        gl.uniform2f(u.uPush, pushX * m.sx, pushY * m.sy);
        gl.uniform2f(u.uP, m.x0 + ptr.tx * m.sx, m.y0 + ptr.ty * m.sy);
        gl.uniform2f(u.uLeak, ptr.lx, ptr.ly);
        gl.uniform2f(u.uRes, cv.width / 1.5, cv.height / 1.5);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }

      drawPetals(t, px, py);

      // the type plane sits between the peonies and the near petals
      const ty = typeRef.current;
      if (ty) ty.style.transform = `translate3d(${(-px * 14).toFixed(2)}px, ${(-py * 9).toFixed(2)}px, 0)`;
      // "spring." catches the light as the leak passes (same 9 s clock)
      const sg = sheenRef.current;
      if (sg) {
        const wr = wordBox;
        const sx = still ? 0.4 : wr.w > 0 ? (ptr.lx * W - wr.x) / wr.w : -1;
        sg.setAttribute("x1", (sx - 0.35).toFixed(3));
        sg.setAttribute("x2", (sx + 0.35).toFixed(3));
      }

      if (!still) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    // under reduced motion draw a few frames so textures and sprites land, then stop
    const settle = still ? window.setInterval(() => !raf && (raf = requestAnimationFrame(frame)), 400) : 0;
    const settleStop = still ? window.setTimeout(() => window.clearInterval(settle), 4000) : 0;

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.clearInterval(settle);
      window.clearTimeout(settleStop);
      window.clearTimeout(resize2);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [plate, under, mask, petals]);

  const resetRef = useRef(0);
  useEffect(() => () => window.clearTimeout(resetRef.current), []);
  const add = () => {
    blip({ f: 520, to: 780, d: 0.045, g: 0.04 });
    blip({ f: 1040, to: 1180, d: 0.05, g: 0.028, at: 0.07 });
    setCount((c) => c + 1);
    setBump((b) => b + 1);
    setAdded(true);
    onAdd?.();
    window.clearTimeout(resetRef.current);
    // demo reset: lets the next visitor try again
    resetRef.current = window.setTimeout(() => setAdded(false), 1800);
  };

  const fmt = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const ww = wordW > 0 ? wordW : word.length * 0.44 * 104;

  return (
    <div ref={rootRef} className={`pt-root${ready ? " pt-ready" : ""}`} style={{ "--pt-accent": accent, "--pt-plate": `url(${plate})` } as CSSProperties}>
      <style>{css}</style>
      <div className="pt-still" aria-hidden="true" />
      <canvas ref={glRef} className="pt-gl" aria-hidden="true" />
      <div className="pt-shade" aria-hidden="true" />
      <canvas ref={midRef} className="pt-petals" aria-hidden="true" />

      <nav className="pt-nav" aria-label="Main">
        <a className="pt-logo" href="#" onClick={(e) => e.preventDefault()}>
          {brand}
        </a>
        <div className="pt-links">
          <a href="#" onClick={(e) => e.preventDefault()}>Shop</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Rituals</a>
          <a href="#" onClick={(e) => e.preventDefault()}>Journal</a>
        </div>
        <button type="button" className="pt-bag" aria-live="polite" aria-label={`Bag, ${count} item${count === 1 ? "" : "s"}`}>
          Bag (<span key={bump} className={bump ? "pt-count pt-pop" : "pt-count"}>{count}</span>)
        </button>
      </nav>

      <div ref={typeRef} className="pt-type">
        <h1 className="pt-h">
          <span className="pt-l pt-l1">
            <span>{line.split(" ").slice(0, -1).join(" ")}</span>
          </span>
          <span className="pt-l pt-l2">
            <span>{line.split(" ").slice(-1)[0]} </span>
            <svg className="pt-word" style={{ width: `${(ww + 24) / 104}em`, height: `${116 / 104}em` }} viewBox={`0 0 ${ww + 24} 116`} aria-hidden="true">
              <defs>
                <linearGradient ref={sheenRef} id={ids.sheen} gradientUnits="objectBoundingBox" x1="-0.6" y1="0" x2="0" y2="0.2">
                  <stop offset="0" stopColor="var(--pt-accent)" />
                  <stop offset="0.5" stopColor="#fffaf2" />
                  <stop offset="1" stopColor="var(--pt-accent)" />
                </linearGradient>
                <linearGradient id={ids.wipe + "g"} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#000" />
                  <stop offset="0.16" stopColor="#fff" />
                  <stop offset="0.84" stopColor="#fff" />
                  <stop offset="1" stopColor="#000" />
                </linearGradient>
                <mask id={ids.wipe} maskUnits="userSpaceOnUse" x={-ww} y="-20" width={ww * 3 + 200} height="160">
                  <rect className="pt-wipe" x="-90" y="-10" width={ww + 200} height="140" fill={`url(#${ids.wipe}g)`} />
                </mask>
              </defs>
              <g mask={`url(#${ids.wipe})`}>
                <text ref={wordRef} className="pt-ink" x="6" y="88" fill={`url(#${ids.sheen})`}>
                  {word}
                </text>
                <text className="pt-stroke" x="6" y="88">
                  {word}
                </text>
              </g>
            </svg>
            <span className="pt-sr">{word}</span>
          </span>
        </h1>
      </div>

      <canvas ref={nearRef} className="pt-petals pt-near" aria-hidden="true" />

      <div className="pt-card">
        <img className="pt-thumb" src={bottle} alt="" width={84} height={100} />
        <div className="pt-meta">
          <div className="pt-name">{product}</div>
          <div className="pt-detail">{detail}</div>
          <div className="pt-price">{fmt.format(price)}</div>
        </div>
        <button type="button" className={`pt-add${added ? " pt-added" : ""}`} onClick={add} aria-label={added ? `${product} added to bag` : `${cta}, ${product}, ${fmt.format(price)}`}>
          <span className="pt-add-a">{cta}</span>
          <span className="pt-add-b" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14">
              <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Added
          </span>
        </button>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&family=Instrument+Serif:ital@0;1&display=swap");
.pt-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;
  background:#c98f7f;color:#fff;font-family:"Inter Tight",system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.pt-still{position:absolute;inset:-2.5%;background:var(--pt-plate) 50% 50%/cover no-repeat}
.pt-gl{position:absolute;inset:0;width:100%;height:100%;display:block;opacity:0;transition:opacity .5s ease}
.pt-ready .pt-gl{opacity:1}
.pt-shade{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(90deg,rgba(64,22,22,.46),rgba(64,22,22,.16) 40%,transparent 60%),linear-gradient(180deg,rgba(40,14,14,.2),transparent 16%)}
.pt-petals{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}

.pt-nav{position:absolute;left:44px;right:44px;top:30px;display:flex;align-items:center;gap:30px;font-size:14px;font-weight:500;z-index:5;
  animation:pt-fade .7s .35s both}
.pt-logo{font-family:"Instrument Serif",serif;font-size:26px;font-weight:400;color:#fff;text-decoration:none;margin-right:auto;letter-spacing:-.01em}
.pt-links{display:flex;gap:28px}
.pt-links a{color:#fff;opacity:.85;text-decoration:none;transition:opacity .2s}
.pt-links a:hover{opacity:1}
.pt-bag{font:inherit;font-size:13.5px;font-weight:500;padding:10px 18px;border-radius:999px;background:#fff;color:#3a1515;border:0;cursor:pointer;
  font-variant-numeric:tabular-nums;transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.pt-bag:active{transform:scale(.97)}
.pt-count{display:inline-block}
.pt-pop{animation:pt-pop .45s cubic-bezier(.3,1.6,.5,1)}

.pt-type{position:absolute;left:56px;top:150px;max-width:640px;z-index:3;will-change:transform}
.pt-h{margin:0;font-weight:500;font-size:84px;line-height:.98;letter-spacing:-.05em;text-shadow:0 2px 30px rgba(70,20,20,.18)}
.pt-l{display:block;overflow:hidden;padding-bottom:.06em;margin-bottom:-.06em}
.pt-l>span{display:inline-block;animation:pt-rise .9s cubic-bezier(.2,.8,.2,1) both}
.pt-l1>span{animation-delay:.15s}
.pt-l2>span{animation-delay:.28s}
.pt-l2{overflow:visible}
.pt-word{display:inline-block;vertical-align:-.27em;margin-left:.1em;overflow:visible;font-size:104px;
  animation:pt-breathe 6s 2s ease-in-out infinite;transform-origin:20% 70%}
.pt-word text{font-family:"Instrument Serif",serif;font-style:italic;font-size:104px;letter-spacing:-.02em}
.pt-ink{opacity:0;animation:pt-ink .6s 1.05s ease-out both,pt-reink 12s 7.5s ease-in-out infinite;filter:drop-shadow(0 0 18px rgba(255,214,220,.35))}
.pt-stroke{fill:none;stroke:var(--pt-accent);stroke-width:1.3;stroke-dasharray:420;stroke-dashoffset:420;
  animation:pt-draw 1.15s .4s cubic-bezier(.45,.05,.3,1) both,pt-out .5s 1.35s ease-out both,pt-redraw 12s 7.5s linear infinite}
.pt-wipe{transform:translateX(-100%);animation:pt-wipe 1.05s .4s cubic-bezier(.45,.05,.3,1) both,pt-rewipe 12s 7.5s infinite}
.pt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

.pt-card{position:absolute;left:56px;bottom:48px;z-index:6;display:flex;gap:16px;align-items:center;background:#fff;color:#3a1515;
  border-radius:18px;padding:10px 12px 10px 10px;box-shadow:0 1px 0 rgba(255,255,255,.6) inset,0 18px 40px -16px rgba(60,15,15,.45),0 2px 6px rgba(60,15,15,.12);
  animation:pt-card .8s .75s cubic-bezier(.2,.9,.25,1.05) both}
.pt-thumb{width:70px;height:84px;border-radius:12px;object-fit:cover;display:block;background:#f3c9c9}
.pt-name{font-weight:600;font-size:15px;letter-spacing:-.01em}
.pt-detail{opacity:.6;font-size:13px;margin-top:1px}
.pt-price{font-weight:600;font-size:20px;margin-top:4px;font-variant-numeric:tabular-nums;letter-spacing:-.01em}
.pt-add{position:relative;margin-left:10px;font:inherit;font-size:15px;font-weight:500;border:0;cursor:pointer;border-radius:999px;
  background:#3a1515;color:#fff;padding:14px 24px;overflow:hidden;transition:background .3s ease,transform .2s cubic-bezier(.3,1.4,.5,1)}
.pt-add:hover{background:#4a1d1d}
.pt-add:active{transform:scale(.97)}
.pt-add-a,.pt-add-b{display:inline-flex;align-items:center;gap:7px;transition:transform .38s cubic-bezier(.3,1.3,.5,1),opacity .25s}
.pt-add-b{position:absolute;inset:0;justify-content:center;transform:translateY(110%);opacity:0}
.pt-added{background:#c2185b}
.pt-added:hover{background:#c2185b}
.pt-added .pt-add-a{transform:translateY(-110%);opacity:0}
.pt-added .pt-add-b{transform:none;opacity:1}
.pt-root a:focus-visible,.pt-root button:focus-visible{outline:2px solid #fff;outline-offset:3px}
.pt-card button:focus-visible{outline-color:#3a1515}

@keyframes pt-fade{from{opacity:0}to{opacity:1}}
@keyframes pt-rise{from{transform:translateY(105%)}to{transform:none}}
@keyframes pt-draw{to{stroke-dashoffset:0}}
@keyframes pt-out{to{opacity:0}}
@keyframes pt-ink{to{opacity:1}}
@keyframes pt-wipe{to{transform:none}}
/* every 12 s the word lifts off left to right and writes itself on again */
@keyframes pt-rewipe{0%{transform:none;animation-timing-function:cubic-bezier(.5,0,.6,1)}5.5%{transform:translateX(100%)}5.51%{transform:translateX(-100%);animation-timing-function:cubic-bezier(.45,.05,.3,1)}6.5%{transform:translateX(-100%);animation-timing-function:cubic-bezier(.45,.05,.3,1)}15%{transform:none}100%{transform:none}}
@keyframes pt-redraw{0%,6.4%{opacity:0;stroke-dashoffset:420}6.5%{opacity:1;stroke-dashoffset:420}15.5%{opacity:1;stroke-dashoffset:0}19%,100%{opacity:0;stroke-dashoffset:0}}
@keyframes pt-reink{0%,5%{opacity:1}6%,12.5%{opacity:0}17.5%,100%{opacity:1}}
@keyframes pt-breathe{0%,100%{transform:scale(1);filter:drop-shadow(0 0 0 rgba(255,220,225,0))}50%{transform:scale(1.022);filter:drop-shadow(0 0 22px rgba(255,220,225,.45))}}
@keyframes pt-card{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@keyframes pt-pop{0%{transform:scale(1)}40%{transform:scale(1.35)}100%{transform:scale(1)}}

@container (max-width: 1100px){
  .pt-h{font-size:72px}
  .pt-word{font-size:89px}
}
@container (max-width: 640px){
  .pt-nav{left:20px;right:20px;top:20px}
  .pt-links{display:none}
  .pt-logo{font-size:24px}
  .pt-shade{background:linear-gradient(180deg,rgba(60,20,20,.42),rgba(60,20,20,.1) 36%,transparent 55%,rgba(60,20,20,.18))}
  .pt-type{left:20px;right:20px;top:96px}
  .pt-h{font-size:54px}
  .pt-word{font-size:67px}
  .pt-card{left:16px;right:16px;bottom:20px;padding:10px}
  .pt-add{margin-left:auto;padding:13px 18px;font-size:14px}
  .pt-thumb{width:58px;height:70px}
  .pt-name{font-size:14px}
  .pt-detail{font-size:12px}
  .pt-price{font-size:18px}
}
@media (prefers-reduced-motion: reduce){
  .pt-nav,.pt-card,.pt-l>span,.pt-ink,.pt-stroke,.pt-wipe,.pt-word{animation:none}
  .pt-ink{opacity:1}
  .pt-stroke{opacity:0}
  .pt-wipe{transform:none}
  .pt-gl{transition:none}
}
`;
