"use client";
// Construct Design · halcyon. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=halcyon

/**
 * HALCYON · website hero
 *
 * The first screen of Halcyon, a garden city in orbit that you tour with an AI
 * guide called Juno. The picture is the city at orbital sunrise: ivory towers
 * and glass domes on a great viaduct above a sea of clouds, the sun breaking
 * over the far end of it, a pale ringed planet in a teal sky.
 *
 * Small craft fly through it all the time, and they are really in the scene:
 * far ones are small, slow and hazy and pass BEHIND the towers (you see them
 * again through the arches), near ones are large, fast and sharp and pass in
 * front, each with a glowing twin engine trail that lights the haze around it.
 * Under them the plate is re-projected from a depth map, so the camera can
 * drift on a slow orbit and lean with the pointer; the cloud sea flows, the
 * windows flicker softly, the sun breathes. A craft near the pointer banks
 * toward it.
 *
 * Bottom right, Juno says hello: the bubbles type themselves in on a rhythm.
 * Press a bubble, the round button or either pill and Juno answers with the
 * next line and a soft chime.
 *
 * One file, React only. The typefaces come from Google Fonts (in the CSS).
 *
 *   <Halcyon />
 *   <Halcyon traffic={5} trail="#5fd6ff" cta="Take the tour" />
 *
 * Props
 *   brand     the wordmark                                 "Halcyon"
 *   cta       the main button (nav and hero)               "Board now"
 *   traffic   how many craft are in the air (3 to 10)      8
 *   trail     the colour of the engine trails              "#ff8a3d"
 *   drift     how far the camera drifts (1 = as shown)     1
 *   plate     the picture                                  "/design/websites/halcyon/plate.webp"
 *   maps      R depth (white = near), G clouds, B lights   "/design/websites/halcyon/maps.webp"
 *   ships     the three craft, cut out, at three sizes     "/design/websites/halcyon/ships.webp"
 *   sound     a soft chime when Juno answers               true
 *   onCta     called when the main button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the picture is re-framed on
 * the tall tower and the copy and the chat stack under it. One WebGL context,
 * device pixel ratio capped at 2, paused off screen and in a hidden tab.
 * Without WebGL the picture is shown flat (the chat still works). Reduced
 * motion: one finished frame with the craft in place, no typing.
 * Keyboard: the bubbles, the round button and the pills are real buttons.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  brand?: string;
  cta?: string;
  traffic?: number;
  trail?: string;
  drift?: number;
  plate?: string;
  maps?: string;
  ships?: string;
  sound?: boolean;
  onCta?: () => void;
};

/* ---- the scene, in plate units (x 0..1 across the picture, y in the same unit, so 0..2/3) ---- */
const IA = 1.5; // the plate is 3:2
const PIVOT = 0.4; // the depth that stays put while the camera drifts (the city)
const SUN: [number, number] = [0.921, 0.369]; // where the sun is, as fractions of the plate
const VANISH = 0.27; // the horizon the flight lanes converge on, far right
const MAXS = 10;

/* The craft atlas is 1024×512: three craft at three sizes (x, y, w, h in px). */
const ATLAS: [number, number, number, number][][] = [
  [
    [4, 4, 500, 107],
    [4, 119, 500, 127],
    [4, 254, 500, 161],
  ],
  [
    [516, 4, 250, 54],
    [516, 64, 250, 64],
    [516, 134, 250, 81],
  ],
  [
    [780, 4, 125, 27],
    [780, 35, 125, 32],
    [780, 71, 125, 40],
  ],
];
const SPR_LEN = [1, 1, 0.7]; // the courier, the ferry, the skiff

/* Ten slots, in the order `traffic` switches them on. cls 0 far, 1 middle, 2 near.
   z is the depth the craft flies at (the towers are about .3 to .44, the sky 0). */
const SLOTS: { cls: 0 | 1 | 2; z: number; clear: number; u0: number }[] = [
  { cls: 2, z: 0.92, clear: 1, u0: 0.3 },
  { cls: 1, z: 0.55, clear: 0.92, u0: 0.52 },
  { cls: 0, z: 0.12, clear: 0.5, u0: 0.3 },
  { cls: 1, z: 0.24, clear: 0.74, u0: 0.16 },
  { cls: 2, z: 0.9, clear: 1, u0: -0.42 },
  { cls: 0, z: 0.11, clear: 0.46, u0: 0.66 },
  { cls: 1, z: 0.56, clear: 0.92, u0: 0.86 },
  { cls: 0, z: 0.13, clear: 0.52, u0: 0.05 },
  { cls: 1, z: 0.25, clear: 0.74, u0: 0.7 },
  { cls: 2, z: 0.94, clear: 1, u0: -1.1 },
];

type Ship = {
  slot: number;
  cls: 0 | 1 | 2;
  z: number;
  clear: number;
  spr: number;
  dir: number;
  x: number;
  x1: number;
  yv: number;
  rec: number;
  amp: number;
  fq: number;
  ph: number;
  len: number;
  sp: number;
  tl: number;
  wait: number;
  oy: number;
  pitch: number;
};

/* What Juno says. The first two are on screen when the page loads. */
const LINES = [
  "Hello, I'm Juno, your guide.",
  "Where shall we start?",
  "The Glass Gardens open at sunrise.",
  "A skiff leaves Dock 4 in six minutes.",
  "Shall I hold you a window seat?",
  "The view from the Spire is clearest now.",
  "Or ask me anything about the city.",
];

const VERT = `attribute vec2 aPos;void main(){gl_Position=vec4(aPos,0.,1.);}`;
/* One pass: the plate re-projected by its depth map, the cloud sea flowing (two
   phases of the same picture, cross-faded), mist behind the piers, windows that
   flicker, the sun, then the craft back to front, each tested against the depth
   of the pixel it lands on so towers hide the ones behind them. */
const FRAG = `precision highp float;
uniform sampler2D uPlate;uniform sampler2D uMaps;uniform sampler2D uShips;
uniform vec2 uRes;uniform vec4 uRect;uniform vec2 uOff;uniform float uT;uniform float uSun;uniform vec3 uTrail;uniform vec2 uSunP;uniform float uGrain;
uniform vec4 uA[${MAXS}];uniform vec4 uB[${MAXS}];uniform vec4 uC[${MAXS}];uniform vec4 uE[${MAXS}];
const float PIV=${PIVOT.toFixed(2)};
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 q=p;
  for(int i=0;i<3;i++){q=p-uOff*(texture2D(uMaps,(q-uRect.xy)/uRect.zw).r-PIV);}
  vec2 uv=(q-uRect.xy)/uRect.zw;
  vec3 m=texture2D(uMaps,uv).rgb;
  float d=m.r;
  vec3 c;
  if(m.g>.01){
    float a=fract(uT/9.),b=fract(uT/9.+.5);
    vec2 f=vec2(.03,-.002)*(.3+d)*m.g;
    c=mix(texture2D(uPlate,uv+f*(a-.5)).rgb,texture2D(uPlate,uv+f*(b-.5)).rgb,abs(1.-2.*a));
  }else{c=texture2D(uPlate,uv).rgb;}
  float band=smoothstep(.385,.45,uv.y)*(1.-smoothstep(.55,.66,uv.y));
  if(band>.01){
    float mist=vn(vec2(uv.x*5.+uT*.035,uv.y*15.))*.6+vn(vec2(uv.x*12.-uT*.022,uv.y*31.+3.))*.4;
    mist=smoothstep(.42,.82,mist)*band*(1.-smoothstep(.2,.32,d));
    c=mix(c,mix(vec3(.82,.79,.9),vec3(1.,.84,.68),smoothstep(.3,1.,uv.x)),mist*.5);
  }
  if(m.b>.02){
    float h=hash(floor(uv*vec2(250.,166.)));
    c*=1.+m.b*(.5*(sin(uT*(.7+h*1.9)+h*40.)*.5+.5)-.12);
  }
  vec2 sv=(p-(uRect.xy+uSunP*uRect.zw-uOff*PIV))/uRect.z;
  float sr=length(sv);vec2 sn=sv/max(sr,1e-4);
  float rays=vn(sn*3.2+uT*.045)*.6+vn(sn*8.5-uT*.07+4.)*.4;
  rays=smoothstep(.36,.9,rays);
  vec3 L=vec3(1.,.8,.52)*(exp(-sr*40.)*.9+exp(-sr*6.5)*.3*uSun+rays*exp(-sr*3.4)*.4*smoothstep(0.,.05,sr)*uSun*(1.-.6*smoothstep(.1,.3,d)));
  c=1.-(1.-c)*(1.-clamp(L,0.,1.));
  for(int i=0;i<${MAXS};i++){
    vec4 A=uA[i];
    if(A.z<=0.)continue;
    vec4 B=uB[i];vec4 E=uE[i];
    vec2 rel=p-A.xy;float hl=A.z,hh=B.z;
    float R=hl+E.x+hh*9.;
    if(dot(rel,rel)>R*R)continue;
    float xs=dot(rel,B.xy);float ys=dot(rel,vec2(-B.y,B.x))*E.y;
    float vis=smoothstep(-.012,.012,A.w-d)*E.w;
    if(vis<=0.)continue;
    float ey=ys-hh*.14;float a=-(xs+hl*.93);
    float tt=clamp(a/E.x,0.,1.);
    float w=hh*(.13+.4*tt);float sep=hh*.3*(1.-tt*.8);
    float y1=(ey-sep)/w,y2=(ey+sep)/w;
    float along=smoothstep(-hh*.2,hh*.25,a)*pow(1.-tt,1.6)*step(a,E.x);
    float fl=.8+.2*vn(vec2(a/hh*.8-uT*9.,float(i)*7.3));
    float I=(exp(-y1*y1)+exp(-y2*y2))*.6*along*fl;
    float halo=exp(-length(vec2((a-hh*.6)*.4,ey))/(hh*1.9))*.3*E.z;
    c+=(uTrail*(I*1.35+halo*1.15)+vec3(1.,.93,.8)*I*I*.5)*vis*mix(.75,1.,B.w);
    if(abs(xs)<hl&&abs(ys)<hh){
      vec4 C=uC[i];
      vec4 s=texture2D(uShips,C.xy+(vec2(xs/hl,ys/hh)*.5+.5)*C.zw);
      vec3 sc=mix(c*s.a,s.rgb*vec3(1.05,1.,.95),B.w);
      c=mix(c,c*(1.-s.a)+sc,vis);
    }
  }
  c+=(fract(sin(dot(p+vec2(37.,17.)*floor(fract(uT)*60.),vec2(12.9898,78.233)))*43758.5453)-.5)*.026*uGrain;
  gl_FragColor=vec4(c,1.);
}`;

type Rect = { l: number; t: number; w: number; h: number };
function cover(W: number, H: number, fx: number, fy: number, over: number): Rect {
  const w = Math.max(W, H * IA) * over;
  const h = w / IA;
  const m = Math.min(8, (w - W) / 2, (h - H) / 2);
  const l = Math.min(-m, Math.max(W - w + m, W / 2 - w * fx));
  const t = Math.min(-m, Math.max(H - h + m, H / 2 - h * fy));
  return { l, t, w, h };
}
const loadImg = (src: string) =>
  new Promise<HTMLImageElement>((res, rej) => {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    im.onload = () => res(im);
    im.onerror = rej;
    im.src = src;
  });
function rgb(hex: string): [number, number, number] {
  const h = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!h) return [1, 0.54, 0.24];
  const n = parseInt(h[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/* Sound: a soft two-note chime, made in the browser. Silent when `sound` is
   false, when <html data-cd-mute="1">, and until the visitor has interacted. */
function useChime(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
    if (!on || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t0 = a.currentTime;
      const note = (f: number, at: number, g: number, len: number) => {
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t0 + at);
        amp.gain.exponentialRampToValueAtTime(g, t0 + at + 0.012);
        amp.gain.exponentialRampToValueAtTime(0.0001, t0 + at + len);
        amp.connect(a.destination);
        for (const [mul, k] of [
          [1, 1],
          [2.01, 0.22],
        ] as const) {
          const o = a.createOscillator();
          const og = a.createGain();
          og.gain.value = k;
          o.type = "sine";
          o.frequency.value = f * mul;
          o.connect(og);
          og.connect(amp);
          o.start(t0 + at);
          o.stop(t0 + at + len + 0.02);
        }
      };
      note(783.99, 0, 0.045, 0.5);
      note(1174.66, 0.085, 0.04, 0.62);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

export default function Halcyon({
  brand = "Halcyon",
  cta = "Board now",
  traffic = 8,
  trail = "#ff8a3d",
  drift = 1,
  plate = "/design/websites/halcyon/plate.webp",
  maps = "/design/websites/halcyon/maps.webp",
  ships = "/design/websites/halcyon/ships.webp",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);
  const live = useRef({ traffic, trail, drift });
  live.current = { traffic, trail, drift };
  const seen = useRef(true);
  const lastSaid = useRef(0);
  const nextLine = useRef(2);
  const [gl, setGl] = useState(false);
  const [calm, setCalm] = useState(false);
  /* The two bubbles: `top` is what Juno said before, `bot` is being typed (n letters so far). */
  const [chat, setChat] = useState({ top: LINES[0], bot: LINES[1], n: LINES[1].length, seq: 0 });
  const chime = useChime(sound);

  const say = useCallback((line?: string) => {
    lastSaid.current = typeof performance !== "undefined" ? performance.now() : 0;
    let l = line;
    if (!l) {
      l = LINES[nextLine.current % LINES.length];
      nextLine.current += 1;
    }
    const next = l;
    setChat((c) => (next === c.bot ? c : { top: c.bot, bot: next, n: 0, seq: c.seq + 1 }));
  }, []);
  const ask = (line?: string) => {
    say(line);
    chime();
  };

  /* Typing: one letter about every 30 ms. Under reduced motion the line is simply there. */
  useEffect(() => {
    if (chat.n >= chat.bot.length) return;
    if (calm) {
      setChat((c) => ({ ...c, n: c.bot.length }));
      return;
    }
    const id = window.setTimeout(() => setChat((c) => ({ ...c, n: Math.min(c.bot.length, c.n + 1) })), chat.n === 0 ? 260 : 30);
    return () => window.clearTimeout(id);
  }, [chat.n, chat.bot, calm]);

  /* The rhythm: every 6.5 s Juno offers the next thing, while the page is on screen. */
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setCalm(still);
    if (still) return;
    lastSaid.current = performance.now() - 2000;
    const id = window.setInterval(() => {
      if (document.hidden || !seen.current) {
        lastSaid.current = performance.now() - 3000;
        return;
      }
      if (performance.now() - lastSaid.current > 6500) say();
    }, 400);
    return () => window.clearInterval(id);
  }, [say]);

  useEffect(() => {
    const el = root.current;
    const cv = glRef.current;
    if (!el || !cv) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dead = false;
    let raf = 0;
    let visible = true;
    let W = 1;
    let H = 1;
    let dpr = 1;
    let lay = 1; // layout px per visual px (the gallery scales the whole design down)
    let phone = false;
    let rect: Rect = cover(1440, 810, 0.5, 0.405, 1.06);
    let sizeF = 1;
    let clock = 0;
    const ptr = { tx: 0, ty: 0, x: 0, y: 0, on: 0, px: 0, py: 0 };
    const off = { x: 0, y: 0 };

    let seed = 20261119;
    const rnd = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };

    /* --- the craft --- */
    const view = () => ({ l: -rect.l / rect.w, r: (W - rect.l) / rect.w });
    const scaleAt = (s: Ship, x: number) => {
      const v = view();
      return 1 - s.rec * (x - (v.l + v.r) / 2);
    };
    const yAt = (s: Ship, x: number) => VANISH + (s.yv - VANISH) * scaleAt(s, x) + s.amp * Math.sin(s.fq * x + s.ph);
    const spawn = (s: Ship, u0?: number) => {
      const v = view();
      const c = s.cls;
      s.dir = c === 2 ? 1 : rnd() < (c === 0 ? 0.55 : 0.84) ? 1 : -1;
      s.spr = Math.floor(rnd() * 3) % 3;
      s.len = [0.025 + 0.012 * rnd(), 0.056 + 0.03 * rnd(), 0.115 + 0.045 * rnd()][c] * sizeF * SPR_LEN[s.spr];
      s.sp = [0.022 + 0.016 * rnd(), 0.07 + 0.045 * rnd(), 0.19 + 0.08 * rnd()][c] * sizeF;
      s.tl = s.len * (c === 2 ? 1.5 + 0.9 * rnd() : 1.9 + 1.2 * rnd());
      s.yv = [0.07 + 0.17 * rnd(), 0.1 + 0.26 * rnd(), 0.11 + 0.24 * rnd()][c];
      s.rec = c === 0 ? 0.06 : 0.12 + 0.28 * rnd();
      s.amp = [0.003, 0.006, 0.008][c] * (0.5 + rnd());
      s.fq = 4 + 5 * rnd();
      s.ph = 6.283 * rnd();
      const lead = s.len * 0.7 + 0.01;
      const tail = s.len * 0.7 + s.tl * 1.3 + 0.02;
      const x0 = s.dir > 0 ? v.l - lead : v.r + lead;
      s.x1 = s.dir > 0 ? v.r + tail : v.l - tail;
      s.wait = 0;
      if (u0 === undefined) {
        s.x = x0;
        s.wait = rnd() * [1.4, 0.9, 1.8][c];
      } else if (u0 < 0) {
        s.x = x0;
        s.wait = -u0 * 4;
      } else {
        s.x = x0 + (s.x1 - x0) * u0;
      }
      s.oy = 0;
      s.pitch = Math.atan((yAt(s, s.x + 0.002) - yAt(s, s.x - 0.002)) / 0.004) * s.dir;
    };
    const fleet: Ship[] = SLOTS.map((o, i) => ({
      slot: i, cls: o.cls, z: o.z, clear: o.clear, spr: 0, dir: 1, x: 0, x1: 1, yv: 0.2, rec: 0, amp: 0, fq: 1, ph: 0, len: 0.1, sp: 0.1, tl: 0.2, wait: 0, oy: 0, pitch: 0,
    }));
    const order = fleet.slice().sort((a, b) => a.z - b.z); // drawn back to front
    const reseed = () => {
      seed = 20261119;
      for (const s of fleet) spawn(s, SLOTS[s.slot].u0);
    };

    const layout = () => {
      const r = el.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      lay = el.offsetWidth > 0 ? el.offsetWidth / W : 1;
      phone = el.offsetWidth < 760;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.max(2, Math.round(W * dpr));
      cv.height = Math.max(2, Math.round(H * dpr));
      rect = phone ? cover(W, H, 0.52, 0.42, 1.08) : cover(W, H, 0.5, 0.405, 1.06);
      sizeF = Math.max(0.55, Math.min(1, (W / rect.w) * 1.06));
      const im = imgRef.current;
      if (im) Object.assign(im.style, { left: `${rect.l * lay}px`, top: `${rect.t * lay}px`, width: `${rect.w * lay}px`, height: `${rect.h * lay}px`, objectFit: "fill" });
      reseed();
    };

    /* --- WebGL --- */
    const g = (cv.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "high-performance" }) as WebGLRenderingContext | null) ?? null;
    let prog: WebGLProgram | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const tex: WebGLTexture[] = [];
    let ready = false;
    const fa = new Float32Array(MAXS * 4);
    const fb = new Float32Array(MAXS * 4);
    const fc = new Float32Array(MAXS * 4);
    const fe = new Float32Array(MAXS * 4);
    if (g) {
      const sh = (type: number, src: string) => {
        const s = g.createShader(type)!;
        g.shaderSource(s, src);
        g.compileShader(s);
        return s;
      };
      prog = g.createProgram()!;
      g.attachShader(prog, sh(g.VERTEX_SHADER, VERT));
      g.attachShader(prog, sh(g.FRAGMENT_SHADER, FRAG));
      g.linkProgram(prog);
      if (!g.getProgramParameter(prog, g.LINK_STATUS)) prog = null;
      if (prog) {
        g.useProgram(prog);
        const buf = g.createBuffer();
        g.bindBuffer(g.ARRAY_BUFFER, buf);
        g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
        const loc = g.getAttribLocation(prog, "aPos");
        g.enableVertexAttribArray(loc);
        g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
        for (const n of ["uPlate", "uMaps", "uShips", "uRes", "uRect", "uOff", "uT", "uSun", "uTrail", "uSunP", "uGrain", "uA", "uB", "uC", "uE"]) U[n] = g.getUniformLocation(prog, n);
        g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL, g.NONE);
        const mk = (unit: number, src: TexImageSource, premul: boolean) => {
          const t = g.createTexture()!;
          g.activeTexture(g.TEXTURE0 + unit);
          g.bindTexture(g.TEXTURE_2D, t);
          g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premul);
          g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, src);
          g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
          g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
          g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
          g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
          tex.push(t);
        };
        Promise.all([loadImg(plate), loadImg(maps), loadImg(ships)])
          .then(([a, b, c]) => {
            if (dead || !prog) return;
            g.useProgram(prog);
            mk(0, a, false);
            mk(1, b, false);
            mk(2, c, true);
            g.uniform1i(U.uPlate, 0);
            g.uniform1i(U.uMaps, 1);
            g.uniform1i(U.uShips, 2);
            ready = true;
            draw();
            setGl(true);
          })
          .catch(() => {});
      }
    }

    /* Move the craft on by dt seconds. */
    const fly = (dt: number) => {
      const n = Math.max(3, Math.min(MAXS, Math.round(live.current.traffic)));
      for (const s of fleet) {
        if (s.slot >= n) continue;
        if (s.wait > 0) {
          s.wait -= dt;
          continue;
        }
        const sc = scaleAt(s, s.x);
        const vx = s.sp * sc;
        s.x += s.dir * vx * dt;
        if (s.dir > 0 ? s.x > s.x1 : s.x < s.x1) {
          spawn(s);
          continue;
        }
        // a craft near the pointer leans toward it, gently
        const X = rect.l + s.x * rect.w + off.x * (s.z - PIVOT);
        const Y = rect.t + (yAt(s, s.x) + s.oy) * rect.w + off.y * (s.z - PIVOT);
        const dx = ptr.px - X;
        const dy = ptr.py - Y;
        const R = 0.2 * rect.w;
        const pull = ptr.on * Math.exp(-(dx * dx + dy * dy) / (R * R));
        const want = (Math.max(-0.05, Math.min(0.05, dy / rect.w)) * pull * 0.7);
        const was = s.oy;
        s.oy += (want - s.oy) * Math.min(1, dt * 1.8);
        const slope = (yAt(s, s.x + 0.002) - yAt(s, s.x - 0.002)) / 0.004;
        const vy = slope * s.dir * vx + ((s.oy - was) / Math.max(dt, 1e-3)) * 1.4;
        const pitch = Math.atan2(vy, vx);
        s.pitch += (pitch - s.pitch) * Math.min(1, dt * 5);
      }
    };

    const draw = () => {
      if (!ready || !g || !prog) return;
      const t = still ? 0 : clock;
      const n = Math.max(3, Math.min(MAXS, Math.round(live.current.traffic)));
      let i = 0;
      for (const s of order) {
        const k = i * 4;
        i += 1;
        if (s.slot >= n || s.wait > 0) {
          fa[k + 2] = 0;
          continue;
        }
        const sc = scaleAt(s, s.x);
        const hl = (s.len * sc * rect.w * dpr) / 2;
        const lvl = hl * 2 > 300 ? 0 : hl * 2 > 140 ? 1 : 2;
        const a = ATLAS[lvl][s.spr];
        const hh = (hl * a[3]) / a[2];
        fa[k] = (rect.l + s.x * rect.w + off.x * (s.z - PIVOT)) * dpr;
        fa[k + 1] = (rect.t + (yAt(s, s.x) + s.oy) * rect.w + off.y * (s.z - PIVOT)) * dpr;
        fa[k + 2] = hl;
        fa[k + 3] = s.z;
        fb[k] = s.dir * Math.cos(s.pitch);
        fb[k + 1] = Math.sin(s.pitch);
        fb[k + 2] = hh;
        fb[k + 3] = s.clear;
        fc[k] = (a[0] + 0.5) / 1024;
        fc[k + 1] = (a[1] + 0.5) / 512;
        fc[k + 2] = (a[2] - 1) / 1024;
        fc[k + 3] = (a[3] - 1) / 512;
        fe[k] = s.tl * sc * rect.w * dpr;
        fe[k + 1] = s.dir;
        fe[k + 2] = s.cls === 0 ? 0.7 : 1;
        fe[k + 3] = s.cls === 0 ? 0.9 : 1;
      }
      const sun = still ? 1 : 1 + 0.2 * Math.sin((t * 2 * Math.PI) / 8.5) + 0.07 * Math.sin((t * 2 * Math.PI) / 3.7 + 2);
      const tc = rgb(live.current.trail);
      g.viewport(0, 0, cv.width, cv.height);
      g.uniform2f(U.uRes, cv.width, cv.height);
      g.uniform4f(U.uRect, rect.l * dpr, rect.t * dpr, rect.w * dpr, rect.h * dpr);
      g.uniform2f(U.uOff, off.x * dpr, off.y * dpr);
      g.uniform1f(U.uT, t);
      g.uniform1f(U.uSun, sun);
      g.uniform3f(U.uTrail, tc[0], tc[1], tc[2]);
      g.uniform2f(U.uSunP, SUN[0], SUN[1]);
      g.uniform1f(U.uGrain, dpr > 1.5 ? 1.5 : 1);
      g.uniform4fv(U.uA, fa);
      g.uniform4fv(U.uB, fb);
      g.uniform4fv(U.uC, fc);
      g.uniform4fv(U.uE, fe);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    };

    const camera = () => {
      // a very slow orbit around the city, plus the pointer
      const t = clock;
      const A = live.current.drift * (W / 1440) * (phone ? 2.2 : 1);
      const ax = still ? 0 : 20 * Math.sin((t * 2 * Math.PI) / 21 + 0.6) + 5 * Math.sin((t * 2 * Math.PI) / 8.7 + 0.8);
      const ay = still ? 0 : 5 * Math.sin((t * 2 * Math.PI) / 15 + 1.3);
      off.x = (ax - ptr.x * 44) * A;
      off.y = (ay - ptr.y * 16) * A;
      const c = copyRef.current;
      const h = chatRef.current;
      if (c) c.style.transform = `translate3d(${(-off.x * 0.2 * lay).toFixed(2)}px,${(-off.y * 0.2 * lay).toFixed(2)}px,0)`;
      if (h) h.style.transform = `translate3d(${(-off.x * 0.3 * lay).toFixed(2)}px,${(-off.y * 0.3 * lay).toFixed(2)}px,0)`;
    };

    layout();
    const ro = new ResizeObserver(() => {
      layout();
      camera();
      draw();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
      seen.current = visible;
    });
    io.observe(el);

    let last = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;
      clock += dt;
      const e = Math.min(1, dt * 2.4);
      ptr.x += (ptr.tx - ptr.x) * e;
      ptr.y += (ptr.ty - ptr.y) * e;
      camera();
      fly(dt);
      draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ptr.tx = (e.clientX - r.left) / r.width - 0.5;
      ptr.ty = (e.clientY - r.top) / r.height - 0.5;
      ptr.px = e.clientX - r.left;
      ptr.py = e.clientY - r.top;
      ptr.on = e.pointerType === "touch" ? 0 : 1;
    };
    const onLeave = () => {
      ptr.tx = 0;
      ptr.ty = 0;
      ptr.on = 0;
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);

    camera();
    if (!still) raf = requestAnimationFrame(loop);

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      if (g) {
        for (const t of tex) g.deleteTexture(t);
        if (prog) g.deleteProgram(prog);
      }
    };
  }, [plate, maps, ships]);

  const typing = chat.n < chat.bot.length;
  const vars = { "--hlc-trail": trail } as CSSProperties;

  return (
    <div ref={root} className={`hlc-root${gl ? " is-gl" : ""}`} style={vars}>
      <style>{css}</style>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} className="hlc-img" src={plate} alt="A garden city of ivory towers and glass domes on a great viaduct above a sea of clouds at sunrise, a ringed planet in the sky." />
      <canvas ref={glRef} className="hlc-gl" aria-hidden="true" />
      <div className="hlc-shade" aria-hidden="true" />

      <nav className="hlc-nav">
        <span className="hlc-logo">
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <ellipse cx="14" cy="14" rx="12" ry="5.2" transform="rotate(-24 14 14)" />
            <circle className="hlc-logo-c" cx="14" cy="14" r="4.1" />
            <circle className="hlc-logo-s" cx="24.2" cy="8.4" r="1.9" />
          </svg>
          {brand}
        </span>
        <span className="hlc-links">
          <a href="#home" aria-current="page">
            Home
          </a>
          <a href="#city">City</a>
          <a href="#routes">Routes</a>
          <a href="#stories">Stories</a>
          <a href="#contact">Contact</a>
        </span>
        <button type="button" className="hlc-pill is-line is-nav" onClick={() => { onCta?.(); ask("Boarding pass ready. Dock 4, window seat."); }}>
          {cta}
        </button>
      </nav>

      <div className="hlc-copy" ref={copyRef}>
        <h1 className="hlc-h1">
          The city that
          <br />
          never lands
        </h1>
        <p className="hlc-p">Halcyon circles the planet every ninety minutes. Step aboard and Juno, your guide, shows you round.</p>
        <div className="hlc-ctas">
          <button type="button" className="hlc-pill is-main" onClick={() => { onCta?.(); ask("Boarding pass ready. Dock 4, window seat."); }}>
            {cta}
          </button>
          <button type="button" className="hlc-pill is-line" onClick={() => ask("Three routes today: Sunward, Garden Ring, Night Side.")}>
            See the routes
          </button>
        </div>
      </div>

      <div className="hlc-chat" ref={chatRef}>
        <span className="hlc-who">
          <i aria-hidden="true" />
          Juno · your guide
        </span>
        <div className="hlc-bubs" aria-live="polite">
          <button type="button" className={`hlc-bub${chat.seq > 0 ? " is-old" : ""}`} key={`t${chat.seq}`} onClick={() => ask()} aria-label={`Juno said: ${chat.top} Press for the next line.`}>
            {chat.top}
          </button>
          <button type="button" className={`hlc-bub${typing ? " is-typing" : ""}`} key={`b${chat.seq}`} onClick={() => ask()} aria-label={`Juno says: ${chat.bot} Press for the next line.`}>
            <span aria-hidden="true">{chat.bot.slice(0, chat.n) || "​"}</span>
            <i className="hlc-caret" aria-hidden="true" />
          </button>
        </div>
        <button type="button" className="hlc-ask" onClick={() => ask()} aria-label="Ask Juno">
          <svg viewBox="0 0 28 28" aria-hidden="true">
            <path d="M6.2 5.5h15.6a3 3 0 0 1 3 3v8.8a3 3 0 0 1-3 3h-7.3l-5 3.7v-3.7H6.2a3 3 0 0 1-3-3V8.5a3 3 0 0 1 3-3Z" />
            <path className="hlc-spark" d="M14 8.6c.35 2.3 1.25 3.2 3.55 3.55-2.3.35-3.2 1.25-3.55 3.55-.35-2.3-1.25-3.2-3.55-3.55 2.3-.35 3.2-1.25 3.55-3.55Z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Unbounded:wght@300;400;500&family=Manrope:wght@500;600;700&display=swap");
.hlc-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;
  background:#2c4f7c;color:#fff;font-family:"Manrope",ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased}
.hlc-img{position:absolute;left:-3%;top:-1%;width:106%;height:126%;object-fit:cover;object-position:50% 0;display:block;user-select:none;pointer-events:none}
.hlc-gl{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;opacity:0;transition:opacity .5s ease}
.hlc-root.is-gl .hlc-gl{opacity:1}
.hlc-shade{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(8,28,58,.34) 0%,rgba(8,28,58,0) 20%),
    radial-gradient(90% 70% at 0% 100%,rgba(13,16,48,.62) 0%,rgba(13,16,48,.3) 45%,rgba(13,16,48,0) 75%),
    linear-gradient(0deg,rgba(13,16,48,.5) 0%,rgba(13,16,48,.16) 26%,rgba(13,16,48,0) 46%)}

.hlc-nav{position:absolute;left:44px;right:44px;top:26px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;z-index:5}
.hlc-nav>.is-nav{justify-self:end}
.hlc-logo{display:flex;align-items:center;gap:10px;font-family:"Unbounded",ui-sans-serif,sans-serif;font-weight:500;font-size:16px;letter-spacing:.01em}
.hlc-logo svg{width:28px;height:28px;display:block;fill:none;stroke:#fff;stroke-width:1.5}
.hlc-logo .hlc-logo-c{fill:#fff;stroke:none}
.hlc-logo .hlc-logo-s{fill:var(--hlc-trail);stroke:none}
.hlc-links{display:flex;gap:34px;font-size:14px;font-weight:500}
.hlc-links a{color:rgba(255,255,255,.72);text-decoration:none;transition:color .2s ease}
.hlc-links a:hover,.hlc-links a[aria-current]{color:#fff}
.hlc-links a[aria-current]{font-weight:700}

.hlc-pill{appearance:none;border:0;font:inherit;cursor:pointer;border-radius:999px;font-size:14px;font-weight:600;padding:13px 24px;white-space:nowrap;
  transition:transform .18s ease,background .2s ease,border-color .2s ease,filter .2s ease}
.hlc-pill.is-main{background:#fff6ea;color:#131b3a;box-shadow:0 10px 30px rgba(8,12,40,.28)}
.hlc-pill.is-main:hover{filter:brightness(1.04)}
.hlc-pill.is-line{background:rgba(18,28,64,.26);color:#fff;box-shadow:inset 0 0 0 1px rgba(255,255,255,.46);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.hlc-pill.is-line:hover{background:rgba(255,255,255,.16)}
.hlc-pill.is-nav{padding:10px 20px;font-size:13.5px}
.hlc-pill:active{transform:scale(.97)}
.hlc-pill:focus-visible,.hlc-bub:focus-visible,.hlc-ask:focus-visible,.hlc-links a:focus-visible{outline:2px solid #fff;outline-offset:3px}

.hlc-copy{position:absolute;left:56px;bottom:54px;z-index:4;will-change:transform;max-width:min(640px,60cqi)}
.hlc-h1{margin:0;font-family:"Unbounded",ui-sans-serif,sans-serif;font-weight:400;text-transform:uppercase;font-size:clamp(30px,3.34cqi,56px);line-height:1.14;letter-spacing:.012em;
  color:#fff8ee;text-shadow:0 2px 30px rgba(10,14,50,.35)}
.hlc-p{margin:16px 0 0;font-size:15px;line-height:1.55;font-weight:500;max-width:410px;color:rgba(255,255,255,.86);text-shadow:0 1px 14px rgba(10,14,50,.4)}
.hlc-ctas{margin-top:26px;display:flex;gap:12px}

.hlc-chat{position:absolute;right:44px;bottom:50px;z-index:4;display:flex;flex-direction:column;align-items:flex-end;gap:10px;will-change:transform}
.hlc-who{display:flex;align-items:center;gap:7px;font-size:11.5px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.92);margin-right:6px;text-shadow:0 1px 10px rgba(10,14,50,.55)}
.hlc-who i{width:7px;height:7px;border-radius:50%;background:#7df0b4;box-shadow:0 0 0 3px rgba(125,240,180,.22);display:block}
.hlc-bubs{display:flex;flex-direction:column;align-items:flex-end;gap:10px}
.hlc-bub{appearance:none;border:0;font:inherit;cursor:pointer;color:#fff;font-size:14px;font-weight:500;line-height:1.2;padding:11px 18px;border-radius:999px;white-space:nowrap;min-height:39px;
  background:rgba(18,28,64,.34);box-shadow:inset 0 0 0 1px rgba(255,255,255,.4),0 8px 26px rgba(8,12,40,.18);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  display:inline-flex;align-items:center;transition:background .2s ease,transform .18s ease}
.hlc-bub:hover{background:rgba(255,255,255,.18)}
.hlc-bub:active{transform:scale(.98)}
.hlc-bub.is-old{animation:hlc-up .5s cubic-bezier(.2,.8,.25,1) both}
.hlc-caret{display:none;width:1.5px;height:1.05em;margin-left:2px;background:#fff;border-radius:1px;animation:hlc-blink .7s steps(2,start) infinite}
.hlc-bub.is-typing .hlc-caret{display:block}
@keyframes hlc-up{from{transform:translateY(var(--hlc-step,49px))}to{transform:none}}
@keyframes hlc-blink{to{visibility:hidden}}
.hlc-ask{appearance:none;border:0;cursor:pointer;width:58px;height:58px;border-radius:50%;margin-top:4px;position:relative;color:#fff;
  background:rgba(18,28,64,.4);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5),0 10px 30px rgba(8,12,40,.25);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);
  display:grid;place-items:center;transition:background .2s ease,transform .18s ease}
.hlc-ask:hover{background:rgba(255,255,255,.2)}
.hlc-ask:active{transform:scale(.95)}
.hlc-ask svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round}
.hlc-ask .hlc-spark{fill:var(--hlc-trail);stroke:none}
.hlc-ask::after{content:"";position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 1px rgba(255,255,255,.55);animation:hlc-ring 3.2s cubic-bezier(.2,.7,.3,1) infinite;pointer-events:none}
@keyframes hlc-ring{0%{transform:scale(1);opacity:.7}70%,100%{transform:scale(1.45);opacity:0}}

@container (max-width:1000px){
  .hlc-links{gap:22px}
  .hlc-who{display:none}
}
@container (max-width:759px){
  .hlc-nav{left:18px;right:18px;top:18px;grid-template-columns:1fr auto}
  .hlc-links{display:none}
  .hlc-shade{background:linear-gradient(180deg,rgba(8,28,58,.36) 0%,rgba(8,28,58,0) 16%),linear-gradient(0deg,rgba(13,16,48,.86) 0%,rgba(13,16,48,.7) 30%,rgba(13,16,48,.28) 50%,rgba(13,16,48,0) 64%)}
  .hlc-copy{left:20px;right:20px;bottom:196px;max-width:none}
  .hlc-h1{font-size:29px;line-height:1.16}
  .hlc-p{font-size:14.5px;margin-top:12px;max-width:330px}
  .hlc-ctas{margin-top:18px;gap:10px}
  .hlc-pill{padding:12px 20px}
  .hlc-chat{right:18px;bottom:22px;gap:8px}
  .hlc-bubs{gap:8px}
  .hlc-bub{font-size:13.5px;padding:10px 16px;min-height:37px}
  .hlc-bubs{--hlc-step:45px}
  .hlc-ask{width:52px;height:52px;margin-top:2px}
}
@media (prefers-reduced-motion: reduce){
  .hlc-bub.is-old,.hlc-ask::after,.hlc-caret{animation:none}
  .hlc-gl,.hlc-pill,.hlc-bub,.hlc-ask{transition:none}
}
`;
