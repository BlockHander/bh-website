"use client";
// Construct Design · haze. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=haze

/**
 * HAZE · website hero
 *
 * The first screen of a techwear brand that makes one rain shell system. A
 * hooded model in a smoked visor and a face mask stands in front of a giant
 * black wordmark on fog grey. A soft, blobby trail follows the pointer over
 * the model and shows the same man without the visor and the mask, edged with
 * a glowing violet rim; it closes again in under a second. Everything except
 * the model drifts away from the pointer. Small kit pieces show a violet tag on
 * hover and a dark spec card on click.
 *
 * It plays by itself: when nobody is pointing, a slow hand draws the trail
 * across the face in a loop, so the page is never still.
 *
 * One file, React and WebGL only (no library). Typefaces from Google Fonts
 * (loaded in the CSS). Without WebGL the masked picture stays and everything
 * else works.
 *
 *   <Haze />
 *   <Haze word="DUSK" accent="#E0313F" onPiece={(name) => openProduct(name)} />
 *
 * Props
 *   word       the wordmark behind the model (four wide letters)   "HAZE"
 *   eyebrow    the small line over the headline                    "Storm commute · Shell 04"
 *   headline   two lines                                           ["Made for bad forecasts.", "Worn on good days too."]
 *   masked     the model with visor and mask, cut out (alpha)      "/design/websites/haze/masked.webp"
 *   bare       the same frame without them, pixel for pixel        "/design/websites/haze/bare.webp"
 *   accent     the rim, the bands and the tags                     "#7C3AED"
 *   linger     how long the trail takes to close (1 = 0.8 s)       1
 *   autoplay   the trail draws itself when nobody is pointing      true
 *   onPiece    called with a kit piece's name when it is opened
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 560px. Everything is laid out in a 1440×900 frame that is scaled to the
 * container: wide containers anchor it to the bottom, a short landscape one
 * puts the model on the right with the copy in a column, a portrait one
 * stacks the copy at the top over a close crop of the head.
 * Pointer: move over the model to unmask; click a piece (visor, mask, hood,
 * sling, shell) for its specs; Esc or a click on empty ground closes them.
 * Touch: drag to unmask, tap a piece.
 * Pauses off screen and in a hidden tab.
 * Reduced motion: the masked picture, no trail, no drift; the specs still open.
 */

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

type Props = {
  word?: string;
  eyebrow?: string;
  headline?: [string, string];
  masked?: string;
  bare?: string;
  accent?: string;
  linger?: number;
  autoplay?: boolean;
  onPiece?: (name: string) => void;
};

const PIECES: { name: string; specs: string[]; hit: (x: number, y: number) => boolean }[] = [
  { name: "RAIN VISOR", specs: ["Smoked lens that will not fog", "Tucks under the hood", "Sheds water in beads"], hit: (x, y) => x >= 592 && x <= 818 && y >= 200 && y <= 300 },
  { name: "FILTER MASK", specs: ["Washable mesh shell", "Filter swaps in seconds", "Magnetic release"], hit: (x, y) => x >= 624 && x <= 792 && y >= 300 && y <= 420 },
  { name: "STORM HOOD", specs: ["Adjusts at three points", "Wired brim keeps its shape", "Cord locks for gloved hands"], hit: (x, y) => ((x - 705) / 150) ** 2 + ((y - 235) / 180) ** 2 <= 1 },
  { name: "DRY SLING", specs: ["Welded roll-top body", "Four litres", "Buckle opens with one hand"], hit: (x, y) => (x >= 585 && x <= 915 && y >= 590 && y <= 900) || (x >= 505 && x <= 640 && y >= 470 && y <= 640) },
  { name: "TAPED SHELL", specs: ["Three-layer membrane", "Every seam taped", "Pit zips for air"], hit: (x, y) => y > 420 && x >= 270 && x <= 1125 && ((x - 697) / 440) ** 2 + ((y - 930) / 520) ** 2 <= 1 },
];

/* Topographic lines: marching squares over three octaves of value noise, kept only towards the edges. */
function contours(): string[] {
  const hash = (x: number, y: number) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const vn = (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const f = (x: number, y: number) => vn(x / 260, y / 260) * 0.65 + vn(x / 120 + 9, y / 120 + 4) * 0.25 + vn(x / 55 + 31, y / 55 + 17) * 0.1;
  const G = 12, W = 1440, H = 900, cols = W / G, rows = H / G;
  const val: number[][] = [];
  for (let j = 0; j <= rows; j++) {
    val.push([]);
    for (let i = 0; i <= cols; i++) val[j].push(f(i * G, j * G));
  }
  const out = ["", "", "", ""];
  const lerp = (a: number, b: number, l: number) => (l - a) / (b - a || 1e-6);
  for (let l = 0.3; l <= 0.8; l += 0.03) {
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const cx = (i + 0.5) * G, cy = (j + 0.5) * G;
        const dx = Math.abs(cx - W / 2) / (W / 2), dy = Math.abs(cy - H / 2) / (H / 2);
        const w = Math.min(1, Math.max(0, (Math.max(dx * 1.05, dy * 0.6) - 0.35) / 0.5));
        if (w <= 0.05) continue;
        const a = val[j][i], b = val[j][i + 1], c = val[j + 1][i + 1], d = val[j + 1][i];
        const pts: [number, number][] = [];
        if (a > l !== b > l) pts.push([i * G + G * lerp(a, b, l), j * G]);
        if (b > l !== c > l) pts.push([(i + 1) * G, j * G + G * lerp(b, c, l)]);
        if (d > l !== c > l) pts.push([i * G + G * lerp(d, c, l), (j + 1) * G]);
        if (a > l !== d > l) pts.push([i * G, j * G + G * lerp(a, d, l)]);
        const g = w < 0.3 ? 0 : w < 0.55 ? 1 : w < 0.8 ? 2 : 3;
        for (let p = 0; p + 1 < pts.length; p += 2) out[g] += `M${pts[p][0].toFixed(1)} ${pts[p][1].toFixed(1)}L${pts[p + 1][0].toFixed(1)} ${pts[p + 1][1].toFixed(1)}`;
      }
    }
  }
  return out;
}

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D A,B,T;uniform float t;uniform vec2 px;uniform vec3 red;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float tr(vec2 q){return texture2D(T,q).r;}
void main(){
  float nz=vn(uv*vec2(10.,6.6)+t*vec2(.22,-.13))*.7+vn(uv*vec2(26.,17.)-t*.3)*.3;
  float v=tr(uv)+(nz-.5)*.11;
  float m=smoothstep(.40,.47,v);
  vec4 a=texture2D(A,uv),b=texture2D(B,uv);
  vec4 c=mix(a,b,m);
  vec2 e=px*1.6;
  float grad=length(vec2(tr(uv+vec2(e.x,0.))-tr(uv-vec2(e.x,0.)),tr(uv+vec2(0.,e.y))-tr(uv-vec2(0.,e.y))));
  float edge=smoothstep(.012,.07,grad);
  float glow=edge*(1.-smoothstep(0.,.2,abs(v-.43)));
  float line=edge*smoothstep(.405,.43,v)*(1.-smoothstep(.43,.455,v));
  vec3 rgb=mix(c.rgb,red,glow*.78);
  rgb=mix(rgb,mix(vec3(1.),red,.14),line*.9);
  rgb+=red*glow*glow*.25;
  gl_FragColor=vec4(rgb*c.a,c.a);
}`;

const hex3 = (hex: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  const n = m ? parseInt(m[1], 16) : 0x7c3aed;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};

export default function Haze({
  word = "HAZE",
  eyebrow = "Storm commute · Shell 04",
  headline = ["Made for bad forecasts.", "Worn on good days too."],
  masked = "/design/websites/haze/masked.webp",
  bare = "/design/websites/haze/bare.webp",
  accent = "#7C3AED",
  linger = 1,
  autoplay = true,
  onPiece,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const wm = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<string[] | null>(null);
  const [gl, setGl] = useState(false);
  const [spec, setSpec] = useState<{ i: number; x: number; y: number; low: boolean } | null>(null);
  const [intro, setIntro] = useState(true);
  const live = useRef({ accent, linger, autoplay, onPiece });
  live.current = { accent, linger, autoplay, onPiece };
  const specRef = useRef(spec);
  specRef.current = spec;

  useEffect(() => setLines(contours()), []);
  useEffect(() => {
    const t = setTimeout(() => setIntro(false), 620);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const el = root.current, fr = frame.current, cv = canvas.current;
    if (!el || !fr || !cv) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const L = { s: 1, fx: 0, fy: 0, k: 1, w: 1440, h: 900 };
    let base = 326; // the wordmark's size at which its letters span 1280 frame px

    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      L.w = w; L.h = h;
      const ar = w / h;
      let tier: "L" | "S" | "P" = "L", colR = 0;
      if (ar >= 1.05 && h >= 560) {
        L.s = w / 1440; L.fx = 0; L.fy = ar > 1.6 ? 0 : h - 900 * L.s; L.k = Math.min(w / 1440, h / 900);
      } else if (ar >= 1.05) {
        tier = "S"; L.s = h / 900; L.fx = 0.64 * w - 700 * L.s; L.fy = 0; L.k = L.s;
        const colw = Math.max(190, Math.min(330, L.fx + 300 * L.s - 32));
        el.style.setProperty("--colw", `${colw}px`);
        colR = 16 + colw;
      } else {
        tier = "P"; L.k = Math.min(1, w / 900);
        el.dataset.tier = "P";
        const stack = 64 + (card.current?.offsetHeight ?? 120) + 10 + (hint.current?.offsetHeight ?? 60) + 12;
        L.s = Math.min(w / 420, (h - stack) / 780, (w / 900) * 1.9);
        L.fx = w / 2 - 705 * L.s; L.fy = h - 900 * L.s;
      }
      if (hint.current) hint.current.style.top = tier === "P" ? `${64 + (card.current?.offsetHeight ?? 120) + 10}px` : "";
      el.dataset.tier = tier;
      el.style.setProperty("--k", String(L.k));
      el.style.setProperty("--s", String(L.s));
      fr.style.transform = `translate(${L.fx}px, ${L.fy}px) scale(${L.s})`;
      // the wordmark, refitted into the part of the frame that is on screen
      const winL = Math.max(0, tier === "S" ? (colR - L.fx) / L.s : -L.fx / L.s), winR = Math.min(1440, (w - L.fx) / L.s);
      const avail = tier === "L" ? 1280 : winR - winL - 40;
      const font = base * Math.min(1, avail / 1280);
      const mid = tier === "L" ? 735 : (winL + winR) / 2;
      if (wm.current) {
        wm.current.style.fontSize = `${font}px`;
        wm.current.style.left = `${mid}px`;
        wm.current.style.top = `${131 - 0.107 * font}px`;
      }
      fr.style.setProperty("--clx", `${tier === "L" ? 0 : -L.fx / L.s}px`);
      fr.style.setProperty("--crx", `${tier === "L" ? 0 : winR - 1440}px`);
      fr.style.setProperty("--tagx", `${tier === "L" ? 0 : Math.max(0, (colR - L.fx) / L.s + 16 / L.s - 255)}px`);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = Math.round(Math.min(2048, 1440 * L.s * dpr));
      if (cv.width !== cw) { cv.width = cw; cv.height = Math.round((cw * 956) / 1440); }
      kick();
    };
    const measure = () => {
      const m = wm.current?.querySelector<HTMLElement>(".haz-band");
      if (!m) return;
      const size = parseFloat(getComputedStyle(wm.current!).fontSize) || 326;
      const wpx = m.offsetWidth;
      if (wpx > 0) base = Math.max(240, Math.min(430, (size * 1280) / wpx));
      fit();
    };

    /* ---- the trail and the picture ---- */
    const trail = document.createElement("canvas");
    trail.width = 360; trail.height = 239;
    const tc = trail.getContext("2d")!;
    tc.fillStyle = "#000"; tc.fillRect(0, 0, 360, 239);
    let ctx: WebGLRenderingContext | null = null, uT: WebGLUniformLocation | null = null, uRed: WebGLUniformLocation | null = null, texT: WebGLTexture | null = null;
    let dead = false;
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(masked), load(bare)]).then(([a, b]) => {
      if (dead) return;
      const g = cv.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
      if (!g) return;
      const sh = (type: number, src: string) => { const s = g.createShader(type)!; g.shaderSource(s, src); g.compileShader(s); return s; };
      const pr = g.createProgram()!;
      g.attachShader(pr, sh(g.VERTEX_SHADER, VERT)); g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG)); g.linkProgram(pr);
      if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;
      g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
      const loc = g.getAttribLocation(pr, "p");
      g.enableVertexAttribArray(loc); g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
      const tex = (unit: number, src: TexImageSource) => {
        const t = g.createTexture();
        g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, t);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
        return t;
      };
      tex(0, a); tex(1, b); texT = tex(2, trail);
      g.uniform1i(g.getUniformLocation(pr, "A"), 0); g.uniform1i(g.getUniformLocation(pr, "B"), 1); g.uniform1i(g.getUniformLocation(pr, "T"), 2);
      g.uniform2f(g.getUniformLocation(pr, "px"), 1 / 360, 1 / 239);
      uT = g.getUniformLocation(pr, "t"); uRed = g.getUniformLocation(pr, "red");
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      draw(0);
      setGl(true);
      kick();
    }).catch(() => {});

    const draw = (time: number) => {
      if (!ctx) return;
      const g = ctx;
      g.viewport(0, 0, cv.width, cv.height);
      g.activeTexture(g.TEXTURE2); g.bindTexture(g.TEXTURE_2D, texT);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, trail);
      g.uniform1f(uT, time / 1000);
      const [r, gg, b] = hex3(live.current.accent);
      g.uniform3f(uRed, r, gg, b);
      g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    };

    let last: { x: number; y: number } | null = null;
    let energy = 0;
    const stamp = (fxp: number, fyp: number, big = 1) => {
      const x = (fxp / 1440) * 360, y = ((fyp + 28) / 956) * 239;
      const from = last && Math.hypot(x - last.x, y - last.y) <= 70 ? last : { x, y };
      const d = Math.hypot(x - from.x, y - from.y);
      const r = (24 + 10 * Math.min(1, d / 18)) * big, step = r * 0.25, n = Math.max(1, Math.ceil(d / step));
      tc.globalCompositeOperation = "lighter";
      for (let i = 1; i <= n; i++) {
        const px = from.x + ((x - from.x) * i) / n, py = from.y + ((y - from.y) * i) / n;
        const gr = tc.createRadialGradient(px, py, 0, px, py, r);
        gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(0.6, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)");
        tc.fillStyle = gr; tc.beginPath(); tc.arc(px, py, r, 0, 7); tc.fill();
      }
      tc.globalCompositeOperation = "source-over";
      last = { x, y };
      energy = 1;
    };

    /* ---- everything but the model drifts away from the pointer ---- */
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    const DEPTH: [string, number, boolean][] = [[".haz-chev", 24, false], [".haz-tags", 20, false], [".haz-deco", 18, false], [".haz-wm", 14, false], [".haz-glass", 9, false], [".haz-tex", 8, true], [".haz-card", 7, true], [".haz-hint", 7, true]];
    const layers = DEPTH.map(([sel, d, hud]) => ({ els: Array.from(el.querySelectorAll<HTMLElement>(sel)), d, hud }));
    const drift = () => {
      for (const l of layers) for (const n of l.els) n.style.translate = `${(-cur.x * l.d * (l.hud ? L.k : 1)).toFixed(2)}px ${(-cur.y * l.d * 0.7 * (l.hud ? L.k : 1)).toFixed(2)}px`;
    };

    let raf = 0, prev = 0, seen = true, lastInput = -1e9, autoT = 0;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(64, now - (prev || now));
      prev = now;
      const auto = live.current.autoplay && !reduced.matches && !specRef.current && now - lastInput > 2600;
      if (auto) {
        // a slow hand over the face: two sines that never quite repeat
        autoT += dt / 1000;
        // one slow figure of eight across the face, at one steady size; it swings wide, so the mask closes behind it
        const ax = 705 + 165 * Math.sin(autoT * 0.8);
        const ay = 286 + 74 * Math.sin(autoT * 1.6 + 1.2);
        stamp(ax, ay, 1.3);
        target.x = ((ax - 720) / 720) * 2.6; target.y = ((ay - 300) / 450) * 1.8;
      }
      const tau = 850 * Math.max(0.3, live.current.linger);
      tc.fillStyle = `rgba(0,0,0,${1 - Math.pow(0.05, dt / tau)})`;
      tc.fillRect(0, 0, 360, 239);
      energy *= Math.pow(0.05, dt / (900 * Math.max(0.3, live.current.linger)));
      const kx = 1 - Math.exp(-dt / 220);
      cur.x += (target.x - cur.x) * kx; cur.y += (target.y - cur.y) * kx;
      drift();
      draw(now);
      const moving = Math.abs(target.x - cur.x) + Math.abs(target.y - cur.y) > 0.002;
      if (energy <= 0.004 && !auto) { tc.fillStyle = "#000"; tc.fillRect(0, 0, 360, 239); draw(now); last = null; }
      if (seen && !document.hidden && (energy > 0.004 || moving || (live.current.autoplay && !reduced.matches))) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };

    /* ---- pointer ---- */
    const toFrame = (e: PointerEvent) => { const r = el.getBoundingClientRect(); return { px: e.clientX - r.left, py: e.clientY - r.top, x: (e.clientX - r.left - L.fx) / L.s, y: (e.clientY - r.top - L.fy) / L.s }; };
    const pieceAt = (x: number, y: number) => PIECES.findIndex((p) => p.hit(x, y));
    const showTip = (i: number, px: number, py: number) => {
      const t = tip.current;
      if (!t) return;
      if (i < 0 || specRef.current) { t.dataset.on = "0"; el.style.cursor = "crosshair"; return; }
      t.querySelector(".haz-tip-name")!.textContent = PIECES[i].name;
      const flipX = px > L.w - 190, flipY = py > L.h - 80;
      t.style.left = `${px + (flipX ? -18 : 18)}px`; t.style.top = `${py + (flipY ? -16 : 16)}px`;
      t.style.transform = `translate(${flipX ? "-100%" : "0"}, ${flipY ? "-100%" : "0"})`;
      t.dataset.on = "1"; el.style.cursor = "pointer";
    };
    let down = false;
    const move = (e: PointerEvent) => {
      const p = toFrame(e);
      lastInput = performance.now();
      if (!reduced.matches && (e.pointerType === "mouse" || down)) stamp(p.x, p.y);
      if (!reduced.matches) { target.x = (p.px / L.w) * 2 - 1; target.y = (p.py / L.h) * 2 - 1; }
      if (e.pointerType === "mouse") showTip(pieceAt(p.x, p.y), p.px, p.py);
      kick();
    };
    const leave = () => { target.x = 0; target.y = 0; last = null; showTip(-1, 0, 0); kick(); };
    const press = (e: PointerEvent) => { down = true; if (e.pointerType !== "mouse") { last = null; move(e); } };
    const release = (e: PointerEvent) => { down = false; if (e.pointerType !== "mouse") { target.x = 0; target.y = 0; last = null; } };
    const click = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest(".haz-spec, .haz-nav, .haz-logo")) return;
      const r = el.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      const i = pieceAt((px - L.fx) / L.s, (py - L.fy) / L.s);
      lastInput = performance.now();
      if (i < 0) return setSpec(null);
      const low = L.w < 640;
      setSpec({ i, x: Math.max(12, Math.min(L.w - 272, px + 20)), y: Math.max(12, Math.min(L.h - 190, py - 80)), low });
      showTip(-1, 0, 0);
      live.current.onPiece?.(PIECES[i].name);
    };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setSpec(null); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave); el.addEventListener("pointerdown", press);
    el.addEventListener("pointerup", release); el.addEventListener("pointercancel", release); el.addEventListener("click", click);
    window.addEventListener("keydown", key);

    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    // the wordmark's face arrives after the first layout: measure again whenever its letters change width
    let em = 0;
    const band = wm.current?.querySelector<HTMLElement>(".haz-band");
    const bo = new ResizeObserver(() => {
      if (!band || !wm.current) return;
      const size = parseFloat(getComputedStyle(wm.current).fontSize) || 326, now = band.offsetWidth / size;
      if (Math.abs(now - em) / (em || 1) > 0.004) { em = now; measure(); }
    });
    if (band) bo.observe(band);
    document.fonts?.load?.('900 100px "Archivo"').then(() => !dead && measure()).catch(() => {});
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    io.observe(el);
    const vis = () => kick();
    document.addEventListener("visibilitychange", vis);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect(); bo.disconnect();
      document.removeEventListener("visibilitychange", vis);
      reduced.removeEventListener?.("change", kick);
      window.removeEventListener("keydown", key);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); el.removeEventListener("pointerdown", press);
      el.removeEventListener("pointerup", release); el.removeEventListener("pointercancel", release); el.removeEventListener("click", click);
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [masked, bare]);

  const slices = useMemo(() => [0, 1, 2, 3, 4, 5], []);
  const open = spec ? PIECES[spec.i] : null;

  return (
    <div ref={root} className="haz-root" data-tier="L" data-intro={intro ? "1" : "0"} style={{ "--acc": accent } as CSSProperties} aria-label={`${word} rain shell hero`}>
      <style>{css}</style>
      <div className="haz-tex" aria-hidden>
        {lines ? (
          <svg viewBox="0 0 1440 900" preserveAspectRatio="none" fill="none" stroke="#9AA0A6" strokeWidth="1" strokeLinecap="round">
            {lines.map((d, i) => (
              <path key={i} d={d} strokeOpacity={[0.18, 0.36, 0.55, 0.75][i]} vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        ) : null}
      </div>

      <div ref={frame} className="haz-frame">
        <svg className="haz-chev haz-chev-r" viewBox="0 0 1440 900" aria-hidden>
          <polygon points="560,-400 723,-400 1515,195 1352,195" />
          <path d="M700 -205L1232 195" />
        </svg>
        <svg className="haz-chev haz-chev-l" viewBox="0 0 1440 900" aria-hidden>
          <polygon points="-54,462 101,462 281,642 281,660 -60,926 -60,792 134,636" />
          <path d="M214 470L386 642V660L74 904" />
        </svg>

        <div ref={wm} className="haz-wm" aria-hidden>
          <span className="haz-band">{word}</span>
          {slices.map((j) => (
            <span key={j} className="haz-slice" style={{ clipPath: `inset(${(j / 6) * 100}% 0 ${100 - ((j + 1) / 6) * 100}% 0)`, "--from": `${(j % 2 ? 1 : -1) * (40 + j * 18)}px`, animationDelay: `${60 + j * 22}ms` } as CSSProperties}>
              {word}
            </span>
          ))}
          <i className="haz-glass haz-g1" />
          <i className="haz-glass haz-g2"><b /></i>
        </div>

        <div className="haz-model">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={masked} alt="Model in a hooded rain shell, smoked visor and face mask, with a black sling bag" draggable={false} style={{ opacity: gl ? 0 : 1 }} />
          <canvas ref={canvas} style={{ opacity: gl ? 1 : 0 }} />
        </div>

        <svg className="haz-deco" viewBox="0 0 1440 900" fill="none" stroke="#4D4A4E" strokeWidth="1" aria-hidden>
          <g className="haz-lead" strokeOpacity=".75">
            <path d="M403 411H447L527 448" vectorEffect="non-scaling-stroke" />
            <path d="M430 465H462L498 486" vectorEffect="non-scaling-stroke" />
          </g>
          <path d="M282 626L462 497" strokeOpacity=".55" vectorEffect="non-scaling-stroke" />
          {[[265, 83], [980, 433], [1188, 578]].map(([x, y]) => (
            <g key={x} strokeOpacity=".8" strokeWidth="1.2">
              <circle cx={x} cy={y} r="7" vectorEffect="non-scaling-stroke" />
              <path d={`M${x - 13} ${y}H${x + 13}M${x} ${y - 13}V${y + 13}`} vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>

        <div className="haz-tags" aria-hidden>
          <span className="haz-tag" style={{ left: 288, top: 401 }}>KIT 01 / HOOD</span>
          <span className="haz-tag" style={{ left: 262, top: 455 }}>KIT 02 / SHELL + SLING</span>
          <i className="haz-br haz-br-tl" style={{ left: 281, top: 393 }} />
          <i className="haz-br haz-br-tl" style={{ left: 255, top: 447 }} />
          <i className="haz-br haz-br-br" style={{ left: 386, top: 409 }} />
          <i className="haz-br haz-br-br" style={{ left: 413, top: 463 }} />
        </div>
      </div>

      <a className="haz-logo" href="./" aria-label={`${word} home`} onClick={(e) => e.preventDefault()}>
        <i /><i /><i />
      </a>
      <nav className="haz-nav" aria-label="Main">
        <a href="#shop" onClick={(e) => e.preventDefault()}>Shop</a>
        <a href="#fabric" onClick={(e) => e.preventDefault()}>Fabric</a>
        <a href="#notes" onClick={(e) => e.preventDefault()}>Field notes</a>
      </nav>

      <div ref={card} className="haz-card">
        <svg className="haz-card-x" viewBox="0 0 24 24" fill="none" stroke="#4D4A4E" strokeWidth="1.2" aria-hidden>
          <circle cx="12" cy="12" r="5" /><path d="M2 12h20M12 2v20" />
        </svg>
        <p className="haz-eyebrow">{eyebrow}</p>
        <h1 className="haz-h">
          {headline[0]}
          <br />
          {headline[1]}
        </h1>
      </div>

      <div ref={hint} className="haz-hint">
        <span>Move over the model to unmask</span>
        <span>Click a piece for its specs ↗</span>
      </div>

      <div ref={tip} className="haz-tip" data-on="0" aria-hidden>
        <b className="haz-tip-name" />
        <span>CLICK TO VIEW <em>[SPECS]</em></span>
      </div>

      <div className="haz-spec" data-on={open ? "1" : "0"} data-low={spec?.low ? "1" : "0"} style={spec && !spec.low ? { left: spec.x, top: spec.y } : undefined} role="dialog" aria-label={open ? `${open.name} specs` : undefined} aria-hidden={!open}>
        <div className="haz-spec-t"><i />{open?.name ?? PIECES[0].name}</div>
        {(open ?? PIECES[0]).specs.map((s) => (
          <p key={s}>{s}</p>
        ))}
        <button type="button" aria-label="Close" tabIndex={open ? 0 : -1} onClick={() => setSpec(null)}>×</button>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&family=JetBrains+Mono:wght@500;700&family=Sora:wght@500;600&display=swap");

.haz-root { --bg: #E7E6EC; --mid: #4D4A4E; --ink: #111012; --panel: #1B1C1F; --k: 1; --s: 1;
  position: relative; width: 100%; height: var(--design-h, 100svh); min-height: 560px; overflow: hidden; background: var(--bg);
  font-family: "Sora", system-ui, sans-serif; -webkit-font-smoothing: antialiased; color: var(--ink); cursor: crosshair; touch-action: pan-y; user-select: none; -webkit-user-select: none; }
.haz-root *, .haz-root *::before, .haz-root *::after { box-sizing: border-box; }
.haz-tex { position: absolute; inset: -24px; opacity: .6; pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse 48% 58% at 50% 46%, transparent 35%, #000 80%); mask-image: radial-gradient(ellipse 48% 58% at 50% 46%, transparent 35%, #000 80%); }
.haz-tex svg { width: 100%; height: 100%; display: block; }
.haz-frame { position: absolute; left: 0; top: 0; width: 1440px; height: 900px; transform-origin: 0 0; pointer-events: none; }
.haz-chev { position: absolute; inset: 0; width: 1440px; height: 900px; overflow: visible; fill: var(--acc); }
.haz-chev path { fill: none; stroke: var(--acc); stroke-width: 2; }
.haz-chev-r { left: var(--crx, 0px); animation: haz-in-r .52s cubic-bezier(.2,.8,.2,1) .24s both; }
.haz-chev-l { left: var(--clx, 0px); animation: haz-in-l .52s cubic-bezier(.2,.8,.2,1) .18s both; }
.haz-root[data-tier="S"] .haz-chev-r, .haz-root[data-tier="P"] .haz-chev-r { clip-path: inset(0 -2000px -2000px -2000px); }
@keyframes haz-in-l { from { transform: translateX(-420px); } }
@keyframes haz-in-r { from { transform: translateX(420px); } }

.haz-wm { position: absolute; left: 735px; top: 96px; margin: 0; transform: translateX(-50%); font-family: "Archivo", "Arial Black", sans-serif; font-stretch: 125%; font-weight: 900; font-size: 326px; line-height: 1; letter-spacing: -.012em; color: var(--ink); white-space: nowrap; }
.haz-band { display: block; }
.haz-slice { position: absolute; left: 0; top: 0; display: none; }
.haz-root[data-intro="1"] .haz-band { opacity: 0; }
.haz-root[data-intro="1"] .haz-slice { display: block; animation: haz-slice .36s steps(5) both; }
@keyframes haz-slice { 0% { transform: translateX(var(--from)); opacity: 0; } 60% { transform: translateX(calc(var(--from) * -.25)); opacity: 1; } 100% { transform: none; opacity: 1; } }
.haz-glass { position: absolute; display: block; background: rgba(232,234,236,.34); -webkit-backdrop-filter: blur(11px) saturate(110%); backdrop-filter: blur(11px) saturate(110%); border: 1px solid rgba(255,255,255,.75); }
.haz-g1 { left: .07em; top: .626em; width: 1.03em; height: .26em; border-right: 0; -webkit-mask-image: linear-gradient(90deg, #000 80%, transparent); mask-image: linear-gradient(90deg, #000 80%, transparent); }
.haz-g2 { right: .05em; top: .4em; width: .56em; height: .2em; clip-path: polygon(.11em 0, 100% 0, 100% 100%, 0 100%, 0 .11em); }
.haz-g2 b { position: absolute; right: .04em; top: .03em; width: .028em; height: .14em; background: repeating-linear-gradient(-45deg, rgba(255,255,255,.95) 0 2px, transparent 2px 6px); }

.haz-model { position: absolute; left: 0; top: -28px; width: 1440px; height: 956px; animation: haz-model .42s cubic-bezier(.2,.7,.2,1) .12s both; }
.haz-model img, .haz-model canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; transition: opacity .25s; }
@keyframes haz-model { from { filter: brightness(1.9) contrast(.6); } to { filter: none; } }
.haz-deco { position: absolute; inset: 0; width: 1440px; height: 900px; overflow: visible; }
.haz-lead { transform: translateX(var(--tagx, 0px)); }
.haz-tags { position: absolute; inset: 0; transform: translateX(var(--tagx, 0px)); }
.haz-tag { position: absolute; display: inline-flex; align-items: center; height: max(21px, calc(22px / var(--s))); padding: 0 .64em; background: var(--acc); color: #fff;
  font: 700 max(11px, calc(11px / var(--s))) / 1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .02em; text-transform: uppercase; white-space: nowrap;
  clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px)); }
.haz-br { position: absolute; width: 10px; height: 10px; opacity: .7; }
.haz-br-tl { border-left: 1px solid var(--mid); border-top: 1px solid var(--mid); }
.haz-br-br { border-right: 1px solid var(--mid); border-bottom: 1px solid var(--mid); }

.haz-logo { position: absolute; left: max(16px, calc(38px * var(--k))); top: max(14px, calc(22px * var(--k))); width: max(44px, calc(62px * var(--k))); height: max(24px, calc(24px * var(--k))); background: var(--panel);
  display: flex; align-items: center; justify-content: center; gap: 3px; clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px)); }
.haz-logo i { width: 5px; height: 9px; background: var(--acc); transform: skewX(-20deg); }
.haz-nav { position: absolute; left: 50%; top: 0; transform: translateX(-50%); margin-top: max(12px, calc(18px * var(--k))); display: flex; align-items: center; gap: max(18px, calc(44px * var(--k))); padding: 0 max(14px, calc(22px * var(--k))); height: max(28px, calc(32px * var(--k)));
  border: 1px solid rgba(17,16,18,.16); border-radius: 0 0 8px 8px; background: rgba(240,241,242,.55); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.haz-nav a { font: 500 max(11px, calc(10px * var(--k))) / 1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .12em; text-transform: uppercase; color: var(--ink); text-decoration: none; padding: 7px 0; white-space: nowrap; transition: color .15s; }
.haz-nav a:hover, .haz-nav a:focus-visible { color: var(--acc); outline: none; }

.haz-card { position: absolute; right: max(16px, calc(42px * var(--k))); bottom: max(16px, calc(67px * var(--k))); width: max(250px, calc(435px * var(--k))); max-width: calc(100% - 32px);
  padding: max(14px, calc(31px * var(--k))) max(14px, calc(24px * var(--k))) max(16px, calc(55px * var(--k))) max(16px, calc(37px * var(--k)));
  background: rgba(236,238,240,.5); -webkit-backdrop-filter: blur(16px) saturate(120%); backdrop-filter: blur(16px) saturate(120%); border: 1px solid rgba(255,255,255,.85);
  clip-path: polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px); pointer-events: none; }
.haz-card-x { position: absolute; right: max(10px, calc(18px * var(--k))); top: max(10px, calc(18px * var(--k))); width: max(16px, calc(24px * var(--k))); height: max(16px, calc(24px * var(--k))); }
.haz-eyebrow { margin: 0 0 max(8px, calc(10px * var(--k))); font: 500 max(11px, calc(10.5px * var(--k))) / 1.2 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .12em; text-transform: uppercase; color: var(--mid); }
.haz-h { margin: 0; font: 600 max(17px, calc(30px * var(--k))) / 1.09 "Sora", system-ui, sans-serif; letter-spacing: -.03em; color: var(--ink); }

.haz-hint { position: absolute; left: max(16px, calc(40px * var(--k))); bottom: max(16px, calc(55px * var(--k))); width: max-content; max-width: calc(100% - 32px); min-width: min(100% - 32px, calc(418px * var(--k)));
  padding: max(10px, calc(20px * var(--k))) max(14px, calc(20px * var(--k))) max(10px, calc(20px * var(--k))) max(34px, calc(56px * var(--k))); background: var(--panel); color: #E9EAEC;
  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px); pointer-events: none; }
.haz-hint::before { content: ""; position: absolute; left: max(10px, calc(20px * var(--k))); top: 8px; bottom: 8px; width: max(8px, calc(12px * var(--k))); background: repeating-linear-gradient(-45deg, #E9EAEC 0 2px, transparent 2px 5px); }
.haz-hint span { display: block; font: 500 max(11px, calc(10.5px * var(--k))) / 1.7 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; }

.haz-tip { position: absolute; z-index: 5; pointer-events: none; opacity: 0; transition: opacity .16s; display: grid; justify-items: start; }
.haz-tip[data-on="1"] { opacity: 1; }
.haz-tip b { background: var(--acc); color: #fff; font: 700 11px/1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .04em; padding: 5px 8px; }
.haz-tip span { background: var(--panel); color: #E9EAEC; font: 500 11px/1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .08em; padding: 5px 8px; white-space: nowrap; }
.haz-tip em { font-style: normal; color: var(--acc); }

.haz-spec { position: absolute; z-index: 6; width: 260px; padding: 16px 18px; background: var(--panel); color: #E9EAEC; cursor: default;
  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);
  opacity: 0; transform: translateY(6px); pointer-events: none; transition: opacity .2s, transform .3s cubic-bezier(.2,.7,.2,1); }
.haz-spec[data-on="1"] { opacity: 1; transform: none; pointer-events: auto; }
.haz-spec[data-low="1"] { left: 50%; bottom: 16px; top: auto; margin-left: -130px; }
.haz-spec-t { display: flex; align-items: center; gap: 8px; font: 700 12px/1 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .12em; padding: 6px 30px 12px 0; }
.haz-spec-t i { width: 8px; height: 8px; background: var(--acc); }
.haz-spec p { margin: 0; padding: 9px 0; border-top: 1px solid rgba(255,255,255,.12); font: 500 11px/1.3 "JetBrains Mono", ui-monospace, monospace; letter-spacing: .06em; text-transform: uppercase; }
.haz-spec button { position: absolute; right: 8px; top: 8px; width: 28px; height: 28px; border: 0; background: none; color: #E9EAEC; font: 400 18px/1 "Sora", sans-serif; cursor: pointer; }
.haz-spec button:hover, .haz-spec button:focus-visible { color: var(--acc); outline: none; }

/* a short landscape: the copy in a column on the left, the model on the right */
.haz-root[data-tier="S"] .haz-card { left: 16px; right: auto; top: 56px; bottom: auto; width: var(--colw, 240px); }
.haz-root[data-tier="S"] .haz-hint { left: 16px; bottom: 14px; width: var(--colw, 240px); min-width: 0; }
.haz-root[data-tier="S"] .haz-hint span { white-space: normal; }
.haz-root[data-tier="S"] .haz-h { font-size: 16px; }
/* portrait: the copy stacked at the top over a close crop of the head */
.haz-root[data-tier="P"] .haz-nav { left: auto; right: 16px; transform: none; border-radius: 8px; gap: 16px; }
.haz-root[data-tier="P"] .haz-card { left: 16px; right: 16px; top: 64px; bottom: auto; width: auto; }
.haz-root[data-tier="P"] .haz-hint { left: 16px; right: 16px; bottom: auto; width: auto; min-width: 0; }
.haz-root[data-tier="P"] .haz-hint span { white-space: normal; }
.haz-root[data-tier="P"] .haz-tags, .haz-root[data-tier="P"] .haz-lead { display: none; }

@media (prefers-reduced-motion: reduce) {
  .haz-chev-l, .haz-chev-r, .haz-model, .haz-slice { animation: none !important; }
  .haz-root[data-intro="1"] .haz-band { opacity: 1; }
  .haz-root[data-intro="1"] .haz-slice { display: none; }
  .haz-spec, .haz-tip { transition: none; }
}
`;
