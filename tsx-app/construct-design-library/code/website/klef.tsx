"use client";
// Construct Design · klef. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=klef

/**
 * KLEF · website hero
 *
 * The first screen of a pocket key for company money: any payment above
 * your limit waits until somebody squeezes the key. A warm, lit bone ground;
 * a hand rises from the bottom edge in a cobalt sleeve, holding a small
 * oxblood key with one amber light across it. Thin grooved lines with
 * raised glass nodes run across the ground behind the hand, and one glass
 * card at the bottom right holds the payment that is waiting.
 *
 * The signature: the hand is a photograph that turns like a held object (a
 * depth map shifts every pixel by its distance, in a small WebGL shader)
 * and sways from the wrist. Every few seconds it squeezes: the light on the
 * key flares, a pulse of light leaves the key along the line to the card,
 * the card goes from "Waiting for your key" to "Signed", lifts away, and the
 * next payment comes up from the stack. Small requests keep arriving along
 * the other lines in between, and each node they pass lights for a moment.
 * The pointer parts the planes (ground, lines, hand, card) a little; nothing
 * waits for it.
 *
 * One file, React only, a little WebGL (no library). Typefaces from Google
 * Fonts (loaded in the CSS): Bricolage Grotesque for the headline and the
 * amounts, Geist for everything else.
 *
 *   <Klef />
 *   <Klef pace={1.25} ground="#e3e6ea" onCta={(which) => router.push("/" + which)} />
 *
 * Props
 *   brand     the name in the nav                              "Klef"
 *   proof     the small line above the headline                "Used by 1,900 finance teams"
 *   headline  two lines; the second is the dark one            ["Company money moves", "when you say so."]
 *   line      the one sentence under it                        "A key for your pocket. …"
 *   cta       the filled button                                "Get your key"
 *   second    the light button                                 "See it sign"
 *   aside     two short lines at the bottom left               ["Limits you set.", "One squeeze to approve."]
 *   payments  what waits for the key: name, amount, why        five payments
 *   hand      the photograph, a transparent cut-out            "/design/websites/klef/hand.webp"
 *   depth     its depth map (mid grey = the axis of the turn)  "/design/websites/klef/depth.webp"
 *   ground    the colour of the page                           "#ece4d6"
 *   pace      how fast it all runs, 1 = one squeeze every 2.3 s 1
 *   autoplay  squeezes by itself                               true
 *   onCta     called with "start" or "demo"
 *   onSign    called with the payment that was just signed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never
 * under 640px. Responsive by container query: on a phone the headline is
 * sized by the width, the hand stands larger in the middle and the card
 * sits over the sleeve; the bottom-left lines drop away.
 * Everything pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame (the hand still, a payment waiting, no
 * pulses). Without WebGL the photograph itself sways.
 * Keyboard: the nav items and both buttons are real buttons.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Payment = { name: string; amount: string; why: string; time: string };
type Props = {
  brand?: string;
  proof?: string;
  headline?: [string, string];
  line?: string;
  cta?: string;
  second?: string;
  aside?: [string, string];
  payments?: Payment[];
  hand?: string;
  depth?: string;
  ground?: string;
  pace?: number;
  autoplay?: boolean;
  onCta?: (which: "start" | "demo") => void;
  onSign?: (payment: Payment) => void;
};

const PAYMENTS: Payment[] = [
  { name: "Payroll · March", amount: "€84,200.00", why: "Above your €25,000 limit", time: "09:41" },
  { name: "Nordlys Freight", amount: "€31,450.00", why: "First payment to this supplier", time: "09:44" },
  { name: "VAT · first quarter", amount: "€58,910.00", why: "Above your €25,000 limit", time: "09:52" },
  { name: "Office lease · Q2", amount: "€27,600.00", why: "Above your €25,000 limit", time: "10:03" },
  { name: "Kiln Studio", amount: "€12,800.00", why: "First payment to this supplier", time: "10:15" },
];

/* the picture's own geometry, as fractions of hand.webp (763 × 1123) */
const PIC = { w: 763, h: 1123, devX: 0.56, lineY: 0.262, stripA: [0.415, 0.2885], stripB: [0.733, 0.279] } as const;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* F = the photograph (premultiplied), D = depth (0.5 is the axis). Each pixel is pulled
   sideways by its depth × the angle; slopes are lit as they turn; the strip throws light. */
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform float ang,flare,breath;uniform vec2 sa,sb;
void main(){
  float d0=texture2D(D,uv).r-.5;
  vec2 q=uv+vec2(d0*ang*.085,0.);
  float d1=texture2D(D,q).r-.5;
  q=uv+vec2(mix(d0,d1,.6)*ang*.085,-d1*abs(ang)*.006);
  vec4 c=texture2D(F,q);
  float dl=texture2D(D,q-vec2(.014,0.)).r,dr=texture2D(D,q+vec2(.014,0.)).r;
  float lit=1.+(dr-dl)*ang*2.6;
  vec3 un=c.a>.02?c.rgb/c.a:vec3(0.);
  float e=smoothstep(.3,.7,un.r-un.b)*smoothstep(.72,.95,un.r)*smoothstep(.28,.55,un.g);
  vec2 pa=q-sa,ba=sb-sa;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);
  vec2 dv=(pa-ba*h)*vec2(1.,1.47);
  float halo=exp(-dot(dv,dv)/.0075);
  vec3 rgb=c.rgb*lit+c.a*(vec3(1.,.5,.08)*halo*(.07*breath+.6*flare)+vec3(1.,.82,.5)*e*(.22*breath+.9*flare));
  gl_FragColor=vec4(rgb,c.a);
}`;

/** A path of straight runs with rounded corners through the points. */
function orth(pts: number[][], r: number) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    if (i === pts.length - 1) { d += `L${x.toFixed(1)} ${y.toFixed(1)}`; break; }
    const [px, py] = pts[i - 1], [nx, ny] = pts[i + 1];
    const a = Math.hypot(x - px, y - py), b = Math.hypot(nx - x, ny - y), k = Math.min(r, a / 2, b / 2);
    d += `L${(x - ((x - px) / a) * k).toFixed(1)} ${(y - ((y - py) / a) * k).toFixed(1)}Q${x.toFixed(1)} ${y.toFixed(1)} ${(x + ((nx - x) / b) * k).toFixed(1)} ${(y + ((ny - y) / b) * k).toFixed(1)}`;
  }
  return d;
}

type Geo = { w: number; h: number; lines: string[]; main: string; feeds: string[]; nodes: { x: number; y: number; icon: number; big?: boolean }[] };
const EMPTY: Geo = { w: 1440, h: 900, lines: [], main: "", feeds: [], nodes: [] };
const FEEDS = 3, DOTS = 7;

const ICONS = [
  // bank
  <path key="0" d="M3 6.2 8 3l5 3.2M4 7v4.6M8 7v4.6M12 7v4.6M3 12.6h10" />,
  // person
  <path key="1" d="M8 8a2.4 2.4 0 1 0 0-4.8A2.4 2.4 0 0 0 8 8Zm-4.4 5c.5-2 2.2-3.1 4.4-3.1s3.9 1.1 4.4 3.1" />,
  // lock
  <path key="2" d="M4.2 7.4h7.6v5.2H4.2zM5.8 7.4V5.6a2.2 2.2 0 0 1 4.4 0v1.8" />,
  // receipt
  <path key="3" d="M4.4 2.8h7.2v10.4l-1.8-1.1-1.8 1.1-1.8-1.1-1.8 1.1zM6.4 6h3.2M6.4 8.4h3.2" />,
  // dots
  <path key="4" d="M4.2 8h.01M8 8h.01M11.8 8h.01" strokeWidth="2.2" />,
  // pause
  <path key="5" d="M6 4.6v6.8M10 4.6v6.8" />,
];

export default function Klef({
  brand = "Klef",
  proof = "Used by 1,900 finance teams",
  headline = ["Company money moves", "when you say so."],
  line = "A key for your pocket. Big payments wait until you squeeze it.",
  cta = "Get your key",
  second = "See it sign",
  aside = ["Limits you set.", "One squeeze to approve."],
  payments = PAYMENTS,
  hand = "/design/websites/klef/hand.webp",
  depth = "/design/websites/klef/depth.webp",
  ground = "#ece4d6",
  pace = 1,
  autoplay = true,
  onCta,
  onSign,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [geo, setGeo] = useState<Geo>(EMPTY);
  const [cur, setCur] = useState(0);
  const [signed, setSigned] = useState(false);
  const N = Math.max(1, payments.length);
  const live = useRef({ pace, autoplay, payments, onSign, cur });
  live.current = { pace, autoplay, payments, onSign, cur };

  /* ---- where the lines run: measured from the hand and the card, so they meet at any size ---- */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const hb = el.querySelector<HTMLElement>(".klf-hand"), card = el.querySelector<HTMLElement>(".klf-deck");
      if (!hb || !card || !w || !h) return;
      const bw = hb.offsetWidth, bh = hb.offsetHeight;
      const bx = hb.offsetLeft - bw * PIC.devX, by = hb.offsetTop;
      const dx = bx + bw * PIC.devX, y = by + bh * PIC.lineY;
      const cx = card.offsetLeft + card.offsetWidth * 0.5, cy = card.offsetTop - card.offsetHeight * 0.12;
      const narrow = w < 640;
      const r = Math.max(10, w * 0.011);
      const xl = narrow ? w * 0.1 : w * 0.2, xr = narrow ? w * 0.9 : w * 0.795;
      const yl = narrow ? h * 0.47 : h * 0.3, yr = narrow ? h * 0.5 : h * 0.335;
      const stubX = w * 0.085, stubY = y + (h - y) * 0.42;
      const main = orth([[dx, y], [cx, y], [cx, cy]], r);
      const lines = [
        orth([[-20, y], [cx, y], [cx, cy]], r),
        orth([[-20, yl], [xl, yl], [xl, y]], r),
        orth([[w + 20, yr], [xr, yr], [xr, y]], r),
        ...(narrow ? [] : [orth([[stubX, y], [stubX, stubY]], r)]),
      ];
      const feeds = [
        orth([[-20, y], [dx, y]], r),
        orth([[-20, yl], [xl, yl], [xl, y], [dx, y]], r),
        orth([[w + 20, yr], [xr, yr], [xr, y], [dx, y]], r),
      ];
      const nodes = narrow
        ? [{ x: xr, y, icon: 2, big: true }, { x: xl, y, icon: 0 }]
        : [
            { x: xr, y, icon: 2, big: true },
            { x: xl, y, icon: 0 },
            { x: w * 0.105, y: yl, icon: 1 },
            { x: w * 0.905, y: yr, icon: 4 },
            { x: stubX, y: stubY, icon: 3 },
            { x: xl, y: (y + yl) / 2, icon: 5 },
          ];
      el.style.setProperty("--klf-dx", `${((dx / w) * 100).toFixed(3)}%`);
      el.style.setProperty("--klf-dy", `${(((by + bh * 0.2) / h) * 100).toFixed(3)}%`);
      setGeo({ w, h, lines, main, feeds, nodes });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => ro.disconnect();
  }, []);

  /* ---- the loop: the hand, the squeeze, the pulse, the requests ---- */
  useEffect(() => {
    const el = root.current, canvas = cv.current;
    if (!el || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s);
    const scene = q<HTMLElement>(".klf-scene")!;

    let ctx: WebGLRenderingContext | null = null;
    let uAng: WebGLUniformLocation | null = null, uFlare: WebGLUniformLocation | null = null, uBreath: WebGLUniformLocation | null = null;
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(hand), load(depth)]).then(([f, d]) => {
      if (dead) return;
      canvas.width = PIC.w; canvas.height = PIC.h;
      const g = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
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
      [f, d].forEach((im, unit) => {
        g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, g.createTexture());
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 0 ? 1 : 0);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      });
      g.uniform1i(g.getUniformLocation(pr, "F"), 0); g.uniform1i(g.getUniformLocation(pr, "D"), 1);
      g.uniform2f(g.getUniformLocation(pr, "sa"), PIC.stripA[0], PIC.stripA[1]); g.uniform2f(g.getUniformLocation(pr, "sb"), PIC.stripB[0], PIC.stripB[1]);
      uAng = g.getUniformLocation(pr, "ang"); uFlare = g.getUniformLocation(pr, "flare"); uBreath = g.getUniformLocation(pr, "breath");
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      frame(0);
      setGl(true);
      kick();
    }).catch(() => {});

    const ptr = { x: 0, y: 0, on: false }, cam = { x: 0, y: 0 };
    const CYC = 2.3;
    let T = 0, cyc = 0.35 * CYC, phase = 0; // phase: 0 waiting, 1 pulse on its way, 2 signed, 3 deck moved
    let squeezeT = -9, flare = 0;
    const hits: number[] = [];
    const frame = (dt: number) => {
      const still = reduced.matches, L = live.current;
      const s = dt / 1000 * Math.max(0.25, L.pace);
      if (!still) { T += s; if (L.autoplay) cyc += s; }
      // one squeeze per cycle
      if (!still && cyc >= CYC) { cyc -= CYC; phase = 1; squeezeT = T; }
      const sq = T - squeezeT;
      const main = q<SVGPathElement>(".klf-main"), comet = q<SVGPathElement>(".klf-comet"), cometGlow = q<SVGPathElement>(".klf-comet-glow"), head = q<SVGCircleElement>(".klf-head");
      const pts: number[][] = [];
      const TRAVEL = 0.62, START = 0.08;
      if (main && comet && cometGlow && head) {
        const len = main.getTotalLength() || 1;
        const k = (sq - START) / TRAVEL;
        if (phase >= 1 && k > 0 && k < 1.25) {
          const e = k < 1 ? k * k * (3 - 2 * k) * 0.35 + k * 0.65 : 1;
          const at = Math.min(1, e) * len, tail = Math.min(at, len * 0.3);
          const fade = k > 1 ? Math.max(0, 1 - (k - 1) / 0.25) : 1;
          for (const c of [comet, cometGlow]) { c.style.strokeDasharray = `${tail.toFixed(1)} ${(len * 2).toFixed(1)}`; c.style.strokeDashoffset = `${(-(at - tail)).toFixed(1)}`; c.style.opacity = fade.toFixed(3); }
          const p = main.getPointAtLength(at);
          head.setAttribute("cx", p.x.toFixed(1)); head.setAttribute("cy", p.y.toFixed(1)); head.style.opacity = (k < 1 ? 1 : 0).toFixed(2);
          if (k < 1) pts.push([p.x, p.y, 1]);
        } else { comet.style.opacity = "0"; cometGlow.style.opacity = "0"; head.style.opacity = "0"; }
      }
      if (phase === 1 && sq >= START + TRAVEL) { phase = 2; setSigned(true); const p = L.payments[L.cur % L.payments.length]; if (p) L.onSign?.(p); }
      if (phase === 2 && sq >= START + TRAVEL + 0.8) { phase = 3; setSigned(false); setCur((c) => c + 1); }
      // the light on the key: breathing, and a flare on the squeeze
      flare = sq >= 0 && sq < 1.3 ? Math.min(1, sq / 0.1) * Math.exp(-Math.max(0, sq - 0.1) / 0.34) : 0;
      const breath = 0.5 + 0.5 * Math.sin(T * 2.6);
      // requests arriving on the other lines
      const feeds = el.querySelectorAll<SVGPathElement>(".klf-feed"), dots = el.querySelectorAll<SVGCircleElement>(".klf-dot"), tails = el.querySelectorAll<SVGPathElement>(".klf-tail");
      if (feeds.length === FEEDS) {
        for (let i = 0; i < dots.length; i++) {
          const path = feeds[i % FEEDS], len = path.getTotalLength() || 1;
          const speed = 330 + (i % 3) * 44, span = len + 120;
          const off = ((T * speed + i * 517) % span);
          const at = Math.min(len, off), p = path.getPointAtLength(at);
          const o = still ? 0 : Math.min(1, off / 60) * Math.max(0, Math.min(1, (len - off) / 90));
          dots[i].setAttribute("cx", p.x.toFixed(1)); dots[i].setAttribute("cy", p.y.toFixed(1)); dots[i].style.opacity = o.toFixed(2);
          const tl = Math.min(at, 54), tp = tails[i];
          if (tp) { tp.style.strokeDasharray = `${tl.toFixed(1)} ${(len * 2).toFixed(1)}`; tp.style.strokeDashoffset = `${(-(at - tl)).toFixed(1)}`; tp.style.opacity = (o * 0.55).toFixed(2); }
          if (o > 0.3) pts.push([p.x, p.y, 0.6]);
        }
      }
      // a node lights as something passes it
      const nodes = el.querySelectorAll<HTMLElement>(".klf-node");
      for (let i = 0; i < nodes.length; i++) {
        const nx = +(nodes[i].dataset.x || 0), ny = +(nodes[i].dataset.y || 0);
        let hit = 0;
        for (const p of pts) if (Math.abs(p[0] - nx) < 18 && Math.abs(p[1] - ny) < 18) hit = Math.max(hit, p[2]);
        hits[i] = Math.max(hit, (hits[i] || 0) * Math.exp(-dt / 260));
        nodes[i].style.setProperty("--hit", hits[i].toFixed(3));
      }
      // the hand: a slow turn, a sway from the wrist, a squeeze
      const kq = sq >= 0 && sq < 0.9 ? Math.sin(Math.min(1, sq / 0.16) * Math.PI * 0.5) * Math.exp(-Math.max(0, sq - 0.16) / 0.2) : 0;
      const kc = 1 - Math.exp(-dt / 240);
      // with no pointer the view drifts by itself, so the planes keep parting
      const ax = still ? 0 : Math.sin(T * 0.74) * 0.62 + Math.sin(T * 1.7 + 2) * 0.12, ay = still ? 0 : Math.cos(T * 0.58 + 0.4) * 0.5;
      cam.x += ((ptr.on ? ptr.x : ax) - cam.x) * kc; cam.y += ((ptr.on ? ptr.y : ay) - cam.y) * kc;
      const ang = still ? 0.2 : Math.sin(T * 1.45) * 1.02 + Math.sin(T * 0.63 + 1.1) * 0.25 + (ptr.on ? cam.x * 0.5 : 0) - kq * 0.4;
      const sway = still ? 0 : Math.sin(T * 1.05 + 0.6) * 2.8 + Math.sin(T * 2.3) * 0.5 - kq * 1.4;
      // the squeeze sends a ripple through the ground and a light across the headline
      const rp = sq >= 0 && sq < 1.25 ? sq / 1.25 : -1;
      scene.style.setProperty("--rs", rp < 0 ? "0" : (1 - Math.pow(1 - rp, 2.2)).toFixed(4));
      scene.style.setProperty("--ro", rp < 0 ? "0" : (Math.min(1, rp / 0.08) * Math.pow(1 - rp, 1.4)).toFixed(4));
      const rp2 = sq >= 0.16 && sq < 1.41 ? (sq - 0.16) / 1.25 : -1;
      scene.style.setProperty("--rs2", rp2 < 0 ? "0" : (1 - Math.pow(1 - rp2, 2.2)).toFixed(4));
      scene.style.setProperty("--ro2", rp2 < 0 ? "0" : (Math.min(1, rp2 / 0.08) * Math.pow(1 - rp2, 1.4) * 0.6).toFixed(4));
      const sw = sq >= 0.05 && sq < 1.0 ? (sq - 0.05) / 0.95 : -1;
      scene.style.setProperty("--sw", sw < 0 ? "0" : sw.toFixed(4));
      if (ctx) {
        ctx.viewport(0, 0, canvas.width, canvas.height);
        ctx.uniform1f(uAng, ang); ctx.uniform1f(uFlare, flare); ctx.uniform1f(uBreath, still ? 0.6 : breath);
        ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
      }
      scene.style.setProperty("--ang", ang.toFixed(4));
      scene.style.setProperty("--sway", sway.toFixed(3));
      scene.style.setProperty("--bob", still ? "0" : Math.sin(T * 1.45).toFixed(3));
      scene.style.setProperty("--sq", kq.toFixed(3));
      scene.style.setProperty("--fl", flare.toFixed(3));
      scene.style.setProperty("--br", (still ? 0.6 : breath).toFixed(3));
      scene.style.setProperty("--cx", cam.x.toFixed(4));
      scene.style.setProperty("--cy", cam.y.toFixed(4));
    };

    let raf = 0, prev = 0, seen = true;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = ((e.clientY - r.top) / r.height) * 2 - 1; ptr.on = true;
    };
    const leave = () => { ptr.on = false; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [hand, depth]);

  const at = ((cur % N) + N) % N;
  return (
    <section ref={root} className="klf-root" style={{ "--klf-ground": ground } as CSSProperties} aria-label={`${brand}: a pocket key for company money`}>
      <style>{css}</style>
      <div className="klf-scene">
        <div className="klf-ground" aria-hidden="true" />
        <div className="klf-plane klf-plane-lines" aria-hidden="true">
          <svg className="klf-svg" viewBox={`0 0 ${geo.w} ${geo.h}`} preserveAspectRatio="none">
            {geo.lines.map((d, i) => <path key={`s${i}`} className="klf-groove-lo" d={d} />)}
            {geo.lines.map((d, i) => <path key={`l${i}`} className="klf-groove" d={d} />)}
            {geo.feeds.map((d, i) => <path key={`f${i}`} className="klf-feed" d={d} />)}
            <path className="klf-main" d={geo.main} />
            <path className="klf-comet-glow" d={geo.main} />
            <path className="klf-comet" d={geo.main} />
            {Array.from({ length: DOTS }, (_, i) => <path key={`t${i}`} className="klf-tail" d={geo.feeds[i % FEEDS] || ""} />)}
            {Array.from({ length: DOTS }, (_, i) => <circle key={i} className="klf-dot" r={geo.w < 640 ? 2.4 : 3.4} cx={-40} cy={-40} />)}
            <circle className="klf-head" r={geo.w < 640 ? 4 : 5.5} cx={-40} cy={-40} />
          </svg>
          {geo.nodes.map((n, i) => (
            <span key={i} className={`klf-node${n.big ? " klf-node-big" : ""}`} data-x={n.x.toFixed(1)} data-y={n.y.toFixed(1)} style={{ left: `${((n.x / geo.w) * 100).toFixed(3)}%`, top: `${((n.y / geo.h) * 100).toFixed(3)}%` }}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{ICONS[n.icon]}</svg>
            </span>
          ))}
        </div>
        <div className="klf-pool" aria-hidden="true" />
        <div className="klf-glint" aria-hidden="true" />
        <div className="klf-plane klf-plane-ring" aria-hidden="true"><span className="klf-ring" /><span className="klf-ring klf-ring-2" /></div>

        <div className="klf-hand" aria-hidden="true">
          <div className="klf-arm">
            <img className="klf-shadow" src={hand} alt="" draggable={false} />
            <span className="klf-halo" />
            <img className={`klf-photo${gl ? " klf-off" : ""}`} src={hand} alt="" draggable={false} />
            <canvas ref={cv} className="klf-canvas" />
          </div>
        </div>

        <header className="klf-nav">
          <div className="klf-brand">
            <span className="klf-mark" aria-hidden="true"><i /></span>
            <b>{brand}</b>
            <button type="button" className="klf-menu" aria-label="Menu"><i /><i /></button>
          </div>
          <div className="klf-acct">
            <button type="button" className="klf-login">Log in</button>
            <button type="button" className="klf-signup" onClick={() => onCta?.("start")}>Sign up</button>
          </div>
        </header>

        <div className="klf-top">
          <p className="klf-proof"><span className="klf-mark klf-mark-s" aria-hidden="true"><i /></span>{proof}</p>
          <h1 className="klf-h"><span>{headline[0]}</span> <span className="klf-say">{headline[1]}</span></h1>
          <p className="klf-line">{line}</p>
          <div className="klf-cta">
            <button type="button" className="klf-btn klf-btn-a" onClick={() => onCta?.("start")}>{cta}</button>
            <button type="button" className="klf-btn klf-btn-b" onClick={() => onCta?.("demo")}>{second}</button>
          </div>
        </div>

        <p className="klf-aside"><span>{aside[0]}</span><span>{aside[1]}</span></p>

        <div className="klf-plane klf-plane-card">
          <div className="klf-deck" aria-live="polite">
            {payments.map((p, i) => {
              const slot = (((i - at) % N) + N) % N;
              const gone = N > 1 && slot === N - 1 && cur > 0;
              const cls = slot === 0 ? "is-front" : gone ? "is-gone" : slot === 1 ? "is-next" : slot === 2 ? "is-third" : "is-wait";
              const done = (slot === 0 && signed) || gone;
              return (
                <article key={i} className={`klf-pay ${cls}${done ? " is-signed" : ""}`} aria-hidden={slot !== 0}>
                  <div className="klf-pay-row">
                    <span className="klf-chip">
                      <span className="klf-chip-a"><i />Waiting for your key</span>
                      <span className="klf-chip-b"><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"><path d="M2.4 6.3 4.9 8.7 9.7 3.5" /></svg>Signed</span>
                    </span>
                    <time className="klf-time">{p.time}</time>
                  </div>
                  <p className="klf-name">{p.name}</p>
                  <p className="klf-amount">{p.amount}</p>
                  <p className="klf-why"><span>{p.why}</span><span>Signed with your key</span></p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist:wght@400;500;600&display=swap");
.klf-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);min-height:640px;
  --ink:#2a0a10;--ox:#74101c;--amber:#ff9d1c;--hot:#ff6a00;--cobalt:#2334d0;--muted:#9a8a80;
  background:var(--klf-ground,#ece4d6);color:var(--ink);font-family:"Geist",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.klf-root *,.klf-root *::before,.klf-root *::after{box-sizing:border-box}
.klf-root button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}
.klf-root p,.klf-root h1{margin:0}
.klf-scene{position:absolute;inset:0;--ang:0;--sway:0;--bob:0;--sq:0;--fl:0;--br:.6;--cx:0;--cy:0;--rs:0;--ro:0;--rs2:0;--ro2:0;--sw:0}

/* the ground: lit from above the hand, darker at the foot */
.klf-ground{position:absolute;inset:-3%;
  background:
    radial-gradient(46% 62% at 50% 64%,rgba(255,252,244,.96) 0%,rgba(255,250,240,.55) 42%,rgba(255,250,240,0) 74%),
    radial-gradient(60% 46% at 12% 0%,rgba(255,255,255,.55),rgba(255,255,255,0) 70%),
    radial-gradient(52% 50% at 96% 100%,rgba(116,16,28,.13),rgba(116,16,28,0) 72%),
    radial-gradient(48% 46% at 0% 100%,rgba(35,52,208,.07),rgba(35,52,208,0) 70%),
    radial-gradient(120% 100% at 50% 46%,rgba(92,52,30,0) 46%,rgba(92,52,30,.16) 100%),
    linear-gradient(180deg,rgba(255,255,255,.1),rgba(120,84,52,.16));
  transform:translate3d(calc(var(--cx)*-.5cqi),calc(var(--cy)*-.35cqi),0)}
.klf-ground::after{content:"";position:absolute;inset:0;opacity:.07;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .2 0 0 0 0 .1 0 0 0 0 .05 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}

.klf-plane{position:absolute;inset:0;pointer-events:none;will-change:transform}
.klf-plane-lines{transform:translate3d(calc(var(--cx)*-.85cqi),calc(var(--cy)*-.5cqi),0)}
.klf-plane-ring{transform:translate3d(calc(var(--cx)*-.85cqi),calc(var(--cy)*-.5cqi),0)}
.klf-plane-card{transform:translate3d(calc(var(--cx)*1.5cqi),calc(var(--cy)*.8cqi),0);z-index:6}
/* the squeeze, as a ripple in the ground: a lit band with a thin shadow behind it */
.klf-ring{position:absolute;left:var(--klf-dx,50%);top:var(--klf-dy,60%);width:60cqi;aspect-ratio:1;translate:-50% -50%;border-radius:50%;opacity:var(--ro);transform:scale(calc(var(--rs)*2.5));will-change:transform,opacity;
  background:radial-gradient(closest-side,rgba(255,170,60,0) 82%,rgba(255,150,40,.2) 90%,rgba(255,240,210,1) 95%,rgba(255,140,30,.6) 96.4%,rgba(120,40,20,.2) 97.4%,rgba(120,40,20,0) 100%)}
.klf-ring-2{opacity:var(--ro2);transform:scale(calc(var(--rs2)*2.5))}
.klf-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.klf-svg path{fill:none;vector-effect:non-scaling-stroke}
/* a line is a groove pressed into the ground: a dark edge with a lit edge under it */
.klf-groove{stroke:rgba(74,28,20,.27);stroke-width:1.15}
.klf-groove-lo{stroke:rgba(255,255,255,.95);stroke-width:1.15;transform:translate(0,1.3px)}
.klf-feed,.klf-main{stroke:none}
.klf-comet{stroke:var(--hot);stroke-width:2.6;stroke-linecap:round;opacity:0}
.klf-comet-glow{stroke:rgba(255,157,28,.38);stroke-width:12;stroke-linecap:round;opacity:0}
.klf-head{fill:#fff6e0;stroke:var(--hot);stroke-width:2;opacity:0;filter:drop-shadow(0 0 7px rgba(255,140,0,.95))}
.klf-dot{fill:var(--ox);opacity:0}
.klf-tail{stroke:var(--ox);stroke-width:2;stroke-linecap:round;opacity:0}

.klf-node{position:absolute;width:2.25cqi;height:2.25cqi;min-width:22px;min-height:22px;margin:0;translate:-50% -50%;border-radius:30%;display:grid;place-items:center;
  color:rgba(74,22,22,.62);--hit:0;
  background:linear-gradient(180deg,#fffdf8,#f1e8da);
  box-shadow:0 0 0 1px rgba(255,255,255,.9) inset,0 -1px 0 rgba(120,80,56,.16) inset,0 .6cqi 1.1cqi -.5cqi rgba(84,34,20,.5),0 .15cqi .3cqi rgba(84,34,20,.14),0 0 0 calc(var(--hit)*.32cqi) rgba(255,157,28,calc(var(--hit)*.4));
  transform:translateY(calc(var(--hit)*-.16cqi)) scale(calc(1 + var(--hit)*.16))}
.klf-node svg{width:58%;height:58%}
.klf-node-big{width:3cqi;height:3cqi;min-width:28px;min-height:28px;color:var(--ox)}
.klf-node::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,#ffc35a,#ff8a12);opacity:calc(var(--hit)*.9);mix-blend-mode:multiply}

/* the light the key throws on the ground behind it */
.klf-pool{position:absolute;left:50%;bottom:0;width:60cqi;height:100%;translate:-50% 0;pointer-events:none;
  background:radial-gradient(32% 30% at 51% 62%,rgba(255,170,50,.62),rgba(255,150,30,.2) 55%,rgba(255,150,30,0) 100%);opacity:calc(.16 + var(--br)*.08 + var(--fl)*.76);will-change:opacity}

/* the lacquer throws a patch of light on the ground; it swings as the key turns */
.klf-glint{position:absolute;left:var(--klf-dx,50%);top:var(--klf-dy,60%);width:34cqi;height:30cqi;translate:-50% -58%;pointer-events:none;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,255,250,.95),rgba(255,246,226,.55) 45%,rgba(255,240,214,0) 100%);
  transform:translate3d(calc(var(--ang)*-17cqi),calc(var(--bob)*.6cqi),0) scale(calc(1 + var(--fl)*.25));opacity:calc(.62 + var(--fl)*.38);will-change:transform,opacity}

/* the hand */
.klf-hand{position:absolute;left:50%;bottom:-22%;height:calc(122% - 25.5cqi);max-height:96%;aspect-ratio:763/1123;translate:-56% 0;z-index:3;
  transform:translate3d(calc(var(--cx)*1cqi),calc(var(--cy)*.45cqi),0)}
.klf-arm{position:absolute;inset:0;transform-origin:38% 104%;will-change:transform;
  transform:translate3d(0,calc(var(--bob)*.3cqi - var(--sq)*.45cqi),0) rotate(calc(var(--sway)*1deg)) scale(calc(1 + var(--sq)*.03))}
.klf-arm img,.klf-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
.klf-shadow{filter:brightness(0) blur(1.7cqi);opacity:.26;translate:calc(7% + var(--ang)*-1.6%) 4.5%;will-change:transform}
.klf-halo{position:absolute;left:57.4%;top:28.4%;width:92%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,rgba(255,176,60,.86),rgba(255,140,20,.26) 46%,rgba(255,140,20,0) 72%);
  opacity:calc(.24 + var(--br)*.1 + var(--fl)*.66);transform:scale(calc(.82 + var(--fl)*.5));will-change:transform,opacity}
.klf-photo.klf-off{opacity:0}

/* nav */
.klf-nav{position:absolute;left:0;right:0;top:0;z-index:8;display:flex;align-items:center;justify-content:space-between;padding:1.55cqi 2cqi 0}
.klf-brand{display:flex;align-items:center;gap:.62cqi;padding:.38cqi .38cqi .38cqi .5cqi;border-radius:.82cqi;font-size:1.12cqi;
  background:linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.5));box-shadow:0 0 0 1px rgba(255,255,255,.9) inset,0 .5cqi 1.2cqi -.6cqi rgba(84,34,20,.4)}
.klf-brand b{font-family:"Bricolage Grotesque",sans-serif;font-weight:650;font-size:1.3cqi;letter-spacing:-.03em;margin-right:2.6cqi}
.klf-mark{position:relative;width:1.62cqi;height:1.62cqi;border-radius:30%;flex:none;background:linear-gradient(160deg,#a01626,#5a0a13);box-shadow:0 0 0 1px rgba(255,255,255,.18) inset,0 .2cqi .4cqi -.1cqi rgba(90,10,19,.6)}
.klf-mark i{position:absolute;left:22%;right:22%;top:61%;height:11%;border-radius:1cqi;background:#ffb03a;box-shadow:0 0 .4cqi #ff9d1c}
.klf-mark-s{display:inline-block;width:1.08cqi;height:1.08cqi;margin-right:.5cqi;vertical-align:-.14cqi}
.klf-menu{width:2.05cqi;height:2.05cqi;border-radius:.56cqi;background:var(--ox) !important;display:grid;place-content:center;gap:.3cqi;box-shadow:0 0 0 1px rgba(255,255,255,.16) inset}
.klf-menu i{display:block;width:.86cqi;height:1.5px;background:#fff;border-radius:2px}
.klf-acct{display:flex;gap:.5cqi;font-size:.98cqi;font-weight:500}
.klf-acct button{height:2.7cqi;padding:0 1.25cqi !important;border-radius:.72cqi}
.klf-login{background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,255,255,.55)) !important;box-shadow:0 0 0 1px rgba(255,255,255,.9) inset,0 .5cqi 1.2cqi -.6cqi rgba(84,34,20,.4)}
.klf-signup{background:var(--ink) !important;color:#fff !important;box-shadow:0 0 0 1px rgba(255,255,255,.14) inset,0 .6cqi 1.2cqi -.5cqi rgba(42,10,16,.7)}

/* the top */
.klf-top{position:absolute;left:0;right:0;top:0;z-index:5;padding-top:5.5cqi;display:flex;flex-direction:column;align-items:center;text-align:center;transform:translate3d(calc(var(--cx)*.28cqi),calc(var(--cy)*.16cqi),0)}
.klf-proof{font-size:.98cqi;font-weight:500;color:rgba(42,10,16,.78);letter-spacing:-.005em}
.klf-h{margin-top:.9cqi !important;font-family:"Bricolage Grotesque","Geist",sans-serif;font-weight:620;font-size:4.85cqi;line-height:.95;letter-spacing:-.042em;font-variation-settings:"opsz" 96}
.klf-h span{display:block}
.klf-h span:first-child{color:#a8968a}
.klf-h span:last-child{color:var(--ink)}
/* the dark line takes the light of each squeeze, left to right */
.klf-say{background:linear-gradient(100deg,var(--ink) 0%,var(--ink) 38%,#b3401a 46%,#ff9d1c 50%,#b3401a 54%,var(--ink) 62%,var(--ink) 100%) no-repeat;background-size:300% 100%;background-position:calc(100% - var(--sw)*100%) 0;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.klf-line{margin-top:1.1cqi !important;font-size:1.16cqi;line-height:1.35;color:rgba(42,10,16,.66);max-width:38cqi}
.klf-cta{margin-top:1.3cqi;display:flex;gap:.6cqi}
.klf-btn{height:3cqi;padding:0 1.6cqi !important;border-radius:.8cqi;font-size:1.02cqi;font-weight:550;letter-spacing:-.005em;transition:transform .18s cubic-bezier(.3,1.4,.5,1)}
.klf-btn:active{transform:scale(.97)}
.klf-btn-a{color:#fff !important;background:linear-gradient(180deg,#8e1726,#650c16) !important;box-shadow:0 0 0 1px rgba(255,255,255,.2) inset,0 1px 0 rgba(255,255,255,.3) inset,0 .9cqi 1.6cqi -.7cqi rgba(116,16,28,.8),0 .2cqi .4cqi rgba(116,16,28,.3)}
.klf-btn-b{background:linear-gradient(180deg,#fff,#f6efe4) !important;box-shadow:0 0 0 1px rgba(255,255,255,.9) inset,0 .8cqi 1.5cqi -.7cqi rgba(84,34,20,.5),0 .15cqi .3cqi rgba(84,34,20,.12)}
.klf-root button:focus-visible{outline:2px solid var(--cobalt);outline-offset:2px}

/* bottom left: two lines */
.klf-aside{position:absolute;left:2.3cqi;bottom:6%;z-index:5;transform:translate3d(calc(var(--cx)*.28cqi),calc(var(--cy)*.16cqi),0);font-family:"Bricolage Grotesque",sans-serif;font-weight:560;font-size:1.72cqi;line-height:1.14;letter-spacing:-.03em}
.klf-aside span{display:block}
.klf-aside span:last-child{color:#a8968a}

/* the card: one glass plate, the next ones waiting behind it */
.klf-deck{position:absolute;right:2.3cqi;bottom:6%;width:20.6cqi;height:10.6cqi;pointer-events:auto;perspective:60cqi}
.klf-pay{position:absolute;inset:0;border-radius:1.25cqi;padding:1.05cqi 1.2cqi 1cqi;display:flex;flex-direction:column;transform-origin:50% 0;
  background:linear-gradient(180deg,#fffefb,#fbf5ec);
  box-shadow:0 0 0 1px rgba(255,255,255,.95) inset,0 1px 0 #fff inset,0 -1px 0 rgba(120,80,56,.12) inset,0 2.2cqi 3.4cqi -1.6cqi rgba(84,24,20,.55),0 .7cqi 1.2cqi -.5cqi rgba(84,24,20,.26),0 0 0 1px rgba(84,24,20,.05);
  transition:transform .56s cubic-bezier(.22,1.2,.36,1),opacity .4s ease,filter .4s ease}
.klf-pay>*{transition:opacity .3s ease}
.klf-pay.is-front{z-index:5}
.klf-pay.is-next{z-index:4;transform:translateY(-11%) scale(.925);filter:brightness(.965)}
.klf-pay.is-third{z-index:3;transform:translateY(-21%) scale(.85);filter:brightness(.93)}
.klf-pay.is-wait{z-index:1;transform:translateY(-27%) scale(.8);opacity:0;transition-duration:0s}
.klf-pay.is-gone{z-index:6;transform:translate(135%,-6%) rotate(5deg);transition:transform .5s cubic-bezier(.55,0,.85,.45)}
.klf-pay.is-next>*,.klf-pay.is-third>*,.klf-pay.is-wait>*{opacity:0}
.klf-pay.is-front.is-signed{animation:klf-stamp .5s cubic-bezier(.3,1.5,.5,1)}
.klf-pay::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 0 0 .14cqi var(--amber) inset,0 0 2.4cqi rgba(255,150,20,.55)}
.klf-pay.is-front.is-signed::after{animation:klf-ring .9s ease-out}
@keyframes klf-stamp{0%{transform:scale(1)}32%{transform:scale(1.045) translateY(-2%)}100%{transform:scale(1)}}
@keyframes klf-ring{0%{opacity:1}100%{opacity:0}}
.klf-pay-row{display:flex;align-items:center;justify-content:space-between}
.klf-chip{position:relative;display:inline-grid;height:1.72cqi;font-size:.84cqi;font-weight:550;letter-spacing:-.005em}
.klf-chip>span{grid-area:1/1;display:inline-flex;align-items:center;gap:.42cqi;height:100%;padding:0 .7cqi 0 .56cqi;border-radius:1cqi;white-space:nowrap;transition:opacity .22s ease,transform .36s cubic-bezier(.3,1.5,.5,1)}
.klf-chip-a{background:rgba(255,157,28,.2);color:#8a4500}
.klf-chip-a i{width:.5cqi;height:.5cqi;border-radius:50%;background:var(--hot);box-shadow:0 0 0 .22cqi rgba(255,106,0,.22);animation:klf-wait 1.1s ease-in-out infinite}
@keyframes klf-wait{50%{box-shadow:0 0 0 .42cqi rgba(255,106,0,0);transform:scale(.8)}}
.klf-chip-b{justify-self:start;background:var(--cobalt);color:#fff;opacity:0;transform:scale(.7);box-shadow:0 .4cqi .8cqi -.3cqi rgba(35,52,208,.7)}
.klf-chip-b svg{width:.86cqi;height:.86cqi}
.is-signed .klf-chip-a{opacity:0;transform:scale(.8)}
.is-signed .klf-chip-b{opacity:1;transform:scale(1)}
.klf-time{font-size:.8cqi;color:rgba(42,10,16,.5);font-variant-numeric:tabular-nums}
.klf-name{margin-top:.85cqi !important;font-size:.98cqi;font-weight:500;color:rgba(42,10,16,.78)}
.klf-amount{font-family:"Bricolage Grotesque",sans-serif;font-weight:620;font-size:2.72cqi;line-height:1.08;letter-spacing:-.04em;font-variant-numeric:tabular-nums}
.klf-why{position:relative;margin-top:auto !important;font-size:.84cqi;color:rgba(42,10,16,.56);display:grid}
.klf-why span{grid-area:1/1;transition:opacity .25s ease,transform .3s ease}
.klf-why span:last-child{opacity:0;transform:translateY(40%);color:var(--cobalt);font-weight:500}
.is-signed .klf-why span:first-child{opacity:0;transform:translateY(-40%)}
.is-signed .klf-why span:last-child{opacity:1;transform:none}

/* phone */
@container (max-width:640px){
  .klf-nav{padding:4cqi 4.2cqi 0}
  .klf-brand{gap:1.8cqi;padding:1.1cqi 1.1cqi 1.1cqi 1.5cqi;border-radius:2.6cqi}
  .klf-brand b{font-size:4.4cqi;margin-right:1.5cqi}
  .klf-mark{width:5.2cqi;height:5.2cqi}
  .klf-menu{width:6.6cqi;height:6.6cqi;border-radius:1.9cqi;gap:1cqi}
  .klf-menu i{width:2.9cqi}
  .klf-acct{font-size:3.5cqi}
  .klf-acct button{height:8.8cqi;padding:0 4cqi !important;border-radius:2.4cqi}
  .klf-login{display:none}
  .klf-top{padding-top:22cqi}
  .klf-proof{font-size:3.3cqi}
  .klf-mark-s{width:3.4cqi;height:3.4cqi;margin-right:1.4cqi;vertical-align:-.5cqi}
  .klf-h{font-size:9cqi;margin-top:3cqi !important}
  .klf-line{font-size:3.9cqi;max-width:80cqi;margin-top:3.6cqi !important}
  .klf-cta{margin-top:5cqi;gap:2cqi}
  .klf-btn{height:11cqi;padding:0 5cqi !important;border-radius:2.8cqi;font-size:3.7cqi}
  .klf-aside{display:none}
  .klf-hand{height:calc(100% - 96cqi);min-height:38%;max-height:56%;translate:-70% 0}
  .klf-shadow{filter:brightness(0) blur(4cqi)}
  .klf-pool{width:140cqi}
  .klf-deck{right:4.2cqi;bottom:3.5%;width:58cqi;height:30cqi}
  .klf-pay{border-radius:3.6cqi;padding:3cqi 3.4cqi 2.8cqi}
  .klf-chip{height:5cqi;font-size:2.5cqi}
  .klf-chip>span{gap:1.2cqi;padding:0 2cqi 0 1.6cqi;border-radius:3cqi}
  .klf-chip-a i{width:1.4cqi;height:1.4cqi}
  .klf-chip-b svg{width:2.5cqi;height:2.5cqi}
  .klf-time{font-size:2.4cqi}
  .klf-name{font-size:2.9cqi;margin-top:2.4cqi !important}
  .klf-amount{font-size:7.6cqi}
  .klf-why{font-size:2.5cqi}
  .klf-node{width:6cqi;height:6cqi}
  .klf-node-big{width:7.6cqi;height:7.6cqi}
}

@media (prefers-reduced-motion:reduce){
  .klf-pay,.klf-pay>*,.klf-chip>span,.klf-why span{transition:none}
  .klf-chip-a i,.klf-pay.is-front.is-signed,.klf-pay.is-front.is-signed::after{animation:none}
}
`;
