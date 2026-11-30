"use client";
// Construct Design · refract. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=refract

/**
 * REFRACT · website (a hero and four sections)
 *
 * A landing page for Refract, a colour-grading and finishing house, on pale grey and deep night. It loads
 * two Google Fonts: Schibsted Grotesk and IBM Plex Mono. The brand and the word "Colour" stand huge over a
 * dark hero panel where a ribbon of light, split into its spectrum like light through a prism, bends across
 * the frame. It is one WebGL shader; it leans toward the pointer and drifts by itself. Four tabs (Grade,
 * Finish, Restore, HDR) each give the light its own character, with a running timecode and a technical
 * readout ("ACES 1.3 · Resolve · Suite 2"). A statement, a "Scroll to reveal" ticker and a round contact
 * pill with the colourist's portrait sit on the panel.
 *
 * Then: a marquee of partner word marks; a grid of four graded works whose stills are drawn by the same
 * shader; a before and after of one frame with a drag line (flat log on one side, the grade on the other)
 * and the five grading steps listed beside it; and a closing panel, "Bring us the flat file.", with the
 * button, the email and a huge signature. Without WebGL a still gradient shows instead.
 *
 * The tabs and the slider play by themselves and pause after you touch them. With tour on, the page scrolls
 * itself from section to section and back to the top inside its own frame, and stops when you scroll.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The portrait is your own image URL.
 *
 *   <Refract />
 *   <Refract flow tour={false} hue="#ff7a3d" onCta={(what) => (what === "book" ? book() : contact())} />
 *
 * Props
 *   brand      the name in the nav, the hero, the footer and the signature   "Refract"
 *   word       the second huge word in the hero                              "Colour"
 *   tag        the small line beside the brand                               "Colour & finishing"
 *   statement  the hero statement, one line per entry                        ["We find the light", "that was always",
 *                                                                            "in the shot."]
 *   kicker     the small line above the statement                            "We are Refract®"
 *   modes      the hero tabs, each { label, readout };                       Grade, Finish, Restore, HDR
 *              the first four change the light
 *   partners   the marquee, each { name, line }                              eight studios and streamers
 *   works      the graded works, each { title, kind, client, spec,           four works ("The Long Field", ...)
 *              look (0 to 3), tint, seed, px, py }; four shown
 *   contact    { name, role, action, email } for the pill and the close      Jonah Vale, "Book a session",
 *                                                                            "grade@refract.studio"
 *   lead       the portrait on the contact pill                              "/design/websites/refract/lead.webp"
 *   hue        the light's dominant colour                                   "#2fd4d0"
 *   grain      film grain on the light, 0 to 1                               0.5
 *   autoplay   the tabs and the before and after slider play by themselves   true
 *   tour       the page scrolls itself through                               true
 *              its sections inside its frame
 *   flow       the page flows in your document                               false
 *              instead of its own scroll box
 *   sound      a soft tick on clicks (only after a first click)              true
 *   onCta      called with "contact" from the pill, "book" from the close    none
 *
 * Keys: Left and Right move between the hero tabs; the before and after line is a slider (the arrow keys
 * move it, Shift for bigger steps, Home and End jump to the ends). Reduced motion: the light is drawn once
 * and holds still, nothing plays or scrolls by itself, and nothing animates in.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent, ReactElement } from "react";

type Mode = { label: string; readout: string };
type Look = { w: number; s: number; g: number; c: number; m: number; k: number; n: number; sp: number };
type Partner = { name: string; line: string };
type Work = { title: string; kind: string; client: string; spec: string; look: number; tint: string; seed: number; px: number; py: number };
type Contact = { name: string; role: string; action: string; email: string };
type Shot = { look: Look; t: number; px: number; py: number; bend: number; tint: string; flat: number };

export type RefractProps = {
  brand?: string;
  word?: string;
  tag?: string;
  statement?: string[];
  kicker?: string;
  modes?: Mode[];
  partners?: Partner[];
  works?: Work[];
  contact?: Contact;
  lead?: string;
  hue?: string;
  grain?: number;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (what: string) => void;
};

/* the four characters of the light, one per tab: width, spread, gain, white core, warmth, curve, grain, speed */
const LOOKS: Look[] = [
  { w: 0.1, s: 1, g: 1.35, c: 0.22, m: 0, k: 0, n: 1, sp: 1 },
  { w: 0.06, s: 0.75, g: 1.5, c: 0.85, m: -0.2, k: 0.3, n: 0.55, sp: 0.7 },
  { w: 0.12, s: 1.25, g: 1.05, c: 0.12, m: 0.85, k: 0.75, n: 2.2, sp: 0.45 },
  { w: 0.1, s: 1.2, g: 2.7, c: 0.85, m: -0.35, k: 1, n: 0.7, sp: 1.35 },
];
const MODES: Mode[] = [
  { label: "Grade", readout: "ACES 1.3 · Resolve · Suite 2" },
  { label: "Finish", readout: "Conform · Online · 4K DCP" },
  { label: "Restore", readout: "35 mm scan · Dust · Deflicker" },
  { label: "HDR", readout: "Dolby Vision · 1000 nits · PQ" },
];
const PARTNERS: Partner[] = [
  { name: "Northgate Pictures", line: "Features, since 2019" },
  { name: "Kestrel", line: "Streaming originals" },
  { name: "Oxbow Films", line: "Spots and music videos" },
  { name: "Paper Moon", line: "Restorations, 40 titles" },
  { name: "Silt", line: "Documentary" },
  { name: "Margo & Wren", line: "Fashion films" },
  { name: "Ten Fifty", line: "Late-night series" },
  { name: "Fieldhouse", line: "Live sport in HDR" },
];
const WORKS: Work[] = [
  { title: "The Long Field", kind: "Feature", client: "Northgate Pictures", spec: "2.39:1 · Dolby Vision", look: 0, tint: "#2fd4d0", seed: 2.4, px: 0.32, py: 0.64, },
  { title: "Saltwater", kind: "Series, 8 × 50′", client: "Kestrel", spec: "HDR10 · 1000 nits", look: 3, tint: "#7d6bff", seed: 9.1, px: 0.72, py: 0.52 },
  { title: "Night Run", kind: "Commercial, 60″", client: "Oxbow for Arlo Air", spec: "Rec.709 · 4K", look: 1, tint: "#ff4f6d", seed: 5.7, px: 0.5, py: 0.28 },
  { title: "Ashes, 1974", kind: "Restoration", client: "Paper Moon Archive", spec: "35 mm scan · 4K", look: 2, tint: "#ffb347", seed: 14.2, px: 0.42, py: 0.72 },
];
const NODES = [
  ["01", "Balance", "5600 K → 4300 K"],
  ["02", "Contrast", "Soft S, toe +0.04"],
  ["03", "Hue vs hue", "Teal 192°, skin 24°"],
  ["04", "Roll-off", "1000 nits, soft knee"],
  ["05", "Grain", "35 mm, 0.4"],
];
const BARS = [2, 1, 1, 3, 1, 2, 1, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 1, 1, 2, 1, 3, 1, 1];

const VS = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FS = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;
uniform vec2 R,P;
uniform vec3 D;
uniform float T,Z,B,W,S,G,C,M,K,N,F;
float g2(float x,float c,float s){float z=(x-c)/s;return exp(-z*z);}
float hs(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
vec3 sp(float x){return vec3(g2(x,.88,.22)+.4*g2(x,0.,.1),.85*g2(x,.55,.17),1.05*g2(x,.16,.2));}
float arc(float u){
  float o=max(0.,1.-u*1.08);
  float a=-.12+.74*(1.-o*o);
  float b=.04+.52*sin(u*2.5+.25);
  return mix(a,b,K)+.035*sin(u*4.-T*.35)+.018*sin(u*9.+T*.55);
}
float arcP(float u){return arc(u)+B*(P.y-arc(P.x))*.55*g2(u,P.x,.2);}
void main(){
  float a=R.x/R.y;
  vec2 q=vec2(v.x*a,v.y);
  float u=v.x;
  float y=arcP(u);
  float dy=(arcP(u+.002)-arcP(u-.002))/(.004*a);
  float d=(q.y-y)/sqrt(1.+dy*dy);
  float w=W*(.5+1.2*u*u);
  float al=smoothstep(-.04,.32,u)*(.55+.45*sin(u*4.6-T*.6+1.2));
  vec3 dom=mix(D,vec3(1.,.55,.2),max(M,0.));
  vec3 tint=mix(vec3(1.),dom*1.5+.2,.42);
  float spread=w*S*(.9+2.7*u);
  vec3 col=vec3(0.);
  vec3 halo=vec3(0.);
  for(int i=0;i<7;i++){
    float f=float(i)/6.;
    float tt=(d-(f-.5)*spread)/w;
    col+=sp(f)*exp(-tt*tt*(tt<0.?2.4:1.));
    halo+=sp(f)*exp(-abs(tt)*(tt<0.?1.2:.45));
  }
  col=(col+halo*.09)*tint*al*.72;
  col+=vec3(1.,.97,.92)*C*g2(d/w,.05,.35)*al*.7;
  col+=dom*exp(-abs(d)/(.2+w))*.18*al;
  float yy=q.y;
  float ph=yy*6.+T*.5;
  float xw=a*(.54+.05*sin(ph)-.1*yy+B*(P.x-.54)*.35*g2(yy,P.y,.25));
  float dx=a*(.3*cos(ph)-.1);
  float d2=(q.x-xw)/sqrt(1.+dx*dx);
  float w2=.032*(.5+yy);
  float m2=smoothstep(y-.02,y+.2,yy)*smoothstep(.98,.5,yy);
  vec3 c2=vec3(0.);
  for(int i=0;i<5;i++){
    float f=float(i)/4.;
    float tt=(d2-(f-.5)*w2*S*2.4)/w2;
    c2+=sp(f)*(exp(-tt*tt)+exp(-abs(tt)*.5)*.15);
  }
  col+=c2*tint*m2*.42;
  vec3 bg=vec3(.012,.013,.02)+D*.075*smoothstep(.15,1.,q.y)*(1.-abs(u-.6))+vec3(.05,.03,.11)*g2(u,.62,.32)*smoothstep(.3,1.1,q.y);
  bg*=mix(.35,1.,smoothstep(-.14,.03,d));
  col=1.-exp(-(col+bg)*G);
  float l=dot(col,vec3(.2126,.7152,.0722));
  col=max(mix(vec3(l),col,1.28),0.);
  vec3 fl=(vec3(.17)+l*.5+(col-l)*.3)*vec3(.97,1.02,1.);
  col=mix(col,fl,F);
  vec2 e=(v-.5)*vec2(1.,1.25);
  col*=1.-.38*dot(e,e)*2.;
  float n=hs(gl_FragCoord.xy+floor(Z*24.)*vec2(37.,17.))-.5;
  col+=n*N*(.03+.05*(1.-l));
  gl_FragColor=vec4(col,1.);
}`;

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const rgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.padEnd(6, "0");
  const n = parseInt(f.slice(0, 6), 16);
  return Number.isFinite(n) ? [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] : [0.18, 0.83, 0.82];
};
const pad = (n: number) => String(n).padStart(2, "0");

const Arrow = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 8h11M9.5 4l4 4-4 4" />
  </svg>
);

/* invented word marks, one per partner, drawn in a 160x48 box */
function Mark({ i }: { i: number }) {
  const sans = "Arial, Helvetica, sans-serif";
  const serif = "Georgia, 'Times New Roman', serif";
  const mono = "ui-monospace, Menlo, Consolas, monospace";
  switch (i % 8) {
    case 0:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <path d="M14 33 24 15l10 18H14Z" fill="currentColor" />
          <text x="42" y="30" fontFamily={sans} fontWeight="700" fontSize="14" letterSpacing="3.2" fill="currentColor">NORTHGATE</text>
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <text x="76" y="33" textAnchor="middle" fontFamily={sans} fontWeight="900" fontSize="27" letterSpacing="-1.6" fill="currentColor">kestrel</text>
          <circle cx="133" cy="30" r="3.6" fill="currentColor" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <text x="70" y="31" textAnchor="middle" fontFamily={serif} fontStyle="italic" fontSize="25" fill="currentColor">Oxbow</text>
          <text x="128" y="30" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="8" letterSpacing="2" fill="currentColor">FILMS</text>
        </svg>
      );
    case 3:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <path fill="currentColor" d="M30 12a12 12 0 1 0 9.5 19.3A10 10 0 0 1 30 12Z" />
          <text x="50" y="23" fontFamily={sans} fontWeight="700" fontSize="11" letterSpacing="2.4" fill="currentColor">PAPER</text>
          <text x="50" y="36" fontFamily={sans} fontWeight="400" fontSize="11" letterSpacing="2.4" fill="currentColor">MOON</text>
        </svg>
      );
    case 4:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <rect x="52" y="8" width="56" height="32" rx="2" fill="currentColor" />
          <text x="80" y="32" textAnchor="middle" fontFamily={sans} fontWeight="900" fontSize="20" letterSpacing="3" fill="#fff">SILT</text>
        </svg>
      );
    case 5:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <text x="80" y="31" textAnchor="middle" fontFamily={serif} fontSize="19" letterSpacing="-.3" fill="currentColor">
            Margo <tspan fontStyle="italic">&amp;</tspan> Wren
          </text>
        </svg>
      );
    case 6:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <text x="80" y="27" textAnchor="middle" fontFamily={mono} fontWeight="700" fontSize="20" fill="currentColor">10:50</text>
          <text x="80" y="40" textAnchor="middle" fontFamily={sans} fontWeight="700" fontSize="7" letterSpacing="3" fill="currentColor">TEN FIFTY</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 48" aria-hidden="true">
          <rect x="34" y="12" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" />
          <path d="M34 24h24" stroke="currentColor" strokeWidth="3" />
          <text x="66" y="22" fontFamily={sans} fontWeight="800" fontSize="11" letterSpacing="1.5" fill="currentColor">FIELD</text>
          <text x="66" y="35" fontFamily={sans} fontWeight="800" fontSize="11" letterSpacing="1.5" fill="currentColor">HOUSE</text>
        </svg>
      );
  }
}

export default function Refract({
  brand = "Refract",
  word = "Colour",
  tag = "Colour & finishing",
  statement = ["We find the light", "that was always", "in the shot."],
  kicker = "We are Refract®",
  modes = MODES,
  partners = PARTNERS,
  works = WORKS,
  contact = { name: "Jonah Vale", role: "Lead colourist at Refract®", action: "Book a session", email: "grade@refract.studio" },
  lead = "/design/websites/refract/lead.webp",
  hue = "#2fd4d0",
  grain = 0.5,
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: RefractProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const glRef = useRef<HTMLCanvasElement>(null);
  const tcRef = useRef<HTMLSpanElement>(null);
  const cmpRef = useRef<HTMLDivElement>(null);
  const stillRefs = useRef<(HTMLCanvasElement | null)[]>([]);
  const audioRef = useRef<AudioContext | null>(null);
  const wakeRef = useRef<() => void>(() => {});
  const [tab, setTab] = useState(0);
  const [armed, setArmed] = useState(false);
  const [ready, setReady] = useState(false);
  const nModes = Math.max(1, modes.length);
  const cur = ((tab % nModes) + nModes) % nModes;

  const live = useRef({ hue, grain, autoplay, tour, sound, tab: cur, works, stillsV: 0, lastInput: -1e9, tabAt: 0 });
  live.current.hue = hue;
  live.current.grain = grain;
  live.current.autoplay = autoplay;
  live.current.tour = tour;
  live.current.sound = sound;
  live.current.tab = cur;
  live.current.works = works;

  const tick = useCallback((f = 1500) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const W = window as Window & { webkitAudioContext?: typeof AudioContext };
      const AC = window.AudioContext ?? W.webkitAudioContext;
      if (!AC) return;
      const ctx = audioRef.current ?? (audioRef.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* no sound, no problem */
    }
  }, []);

  useEffect(() => () => void audioRef.current?.close(), []);

  /* new colour or grain: the stills are drawn again */
  useEffect(() => {
    live.current.stillsV++;
    wakeRef.current();
  }, [hue, grain, works]);
  useEffect(() => wakeRef.current(), [cur, autoplay, tour]);

  /* ---------------------------------------------------------------- one loop: light, stills, slider, tour */
  useEffect(() => {
    const root = rootRef.current;
    const scroller = scrollRef.current;
    const panel = panelRef.current;
    const canvas = glRef.current;
    if (!root || !scroller || !panel || !canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false, powerPreference: "low-power" });
    } catch {
      gl = null;
    }
    const U: Record<string, WebGLUniformLocation | null> = {};
    let ok = false;
    if (gl) {
      const mk = (type: number, src: string) => {
        const s = gl!.createShader(type);
        if (!s) return null;
        gl!.shaderSource(s, src);
        gl!.compileShader(s);
        return gl!.getShaderParameter(s, gl!.COMPILE_STATUS) ? s : null;
      };
      const vs = mk(gl.VERTEX_SHADER, VS);
      const fs = mk(gl.FRAGMENT_SHADER, FS);
      const pr = gl.createProgram();
      if (vs && fs && pr) {
        gl.attachShader(pr, vs);
        gl.attachShader(pr, fs);
        gl.linkProgram(pr);
        if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
          gl.useProgram(pr);
          gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
          gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
          const loc = gl.getAttribLocation(pr, "p");
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
          for (const k of ["R", "P", "D", "T", "Z", "B", "W", "S", "G", "C", "M", "K", "N", "F"]) U[k] = gl.getUniformLocation(pr, k);
          ok = true;
        }
      }
    }

    const dpr = () => Math.min(1.5, window.devicePixelRatio || 1);
    const draw = (w: number, h: number, s: Shot, z: number) => {
      if (!gl) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      const [r, g, b] = rgb(s.tint);
      const L = s.look;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(U.R, w, h);
      gl.uniform2f(U.P, s.px, s.py);
      gl.uniform3f(U.D, r, g, b);
      gl.uniform1f(U.T, s.t);
      gl.uniform1f(U.Z, z);
      gl.uniform1f(U.B, s.bend);
      gl.uniform1f(U.W, L.w);
      gl.uniform1f(U.S, L.s);
      gl.uniform1f(U.G, L.g);
      gl.uniform1f(U.C, L.c);
      gl.uniform1f(U.M, L.m);
      gl.uniform1f(U.K, L.k);
      gl.uniform1f(U.N, L.n * live.current.grain * 1.8);
      gl.uniform1f(U.F, s.flat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    };

    /* hero size: dpr capped at 1.5 and at ~2 million pixels */
    let hw = 1;
    let hh = 1;
    const size = () => {
      const w = panel.clientWidth;
      const h = panel.clientHeight;
      let d = dpr();
      if (w * h * d * d > 2.1e6) d = Math.sqrt(2.1e6 / Math.max(1, w * h));
      hw = Math.max(2, Math.round(w * d));
      hh = Math.max(2, Math.round(h * d));
      once = true;
      wake();
    };

    /* the stills: the same shader with other settings, drawn once each and copied */
    let stillsDone = -1;
    let queue: number[] = [];
    const shotFor = (i: number): Shot => {
      const ws = live.current.works;
      const L = LOOKS;
      if (i < ws.length && i < 4) {
        const w = ws[i];
        return { look: L[clamp(w.look, 0, 3)], t: w.seed, px: w.px, py: w.py, bend: 0.8, tint: w.tint, flat: 0 };
      }
      if (i === 4) return { look: L[0], t: 6.3, px: 0.62, py: 0.6, bend: 0.7, tint: live.current.hue, flat: 1 };
      if (i === 5) return { look: L[0], t: 6.3, px: 0.62, py: 0.6, bend: 0.7, tint: live.current.hue, flat: 0 };
      return { look: L[3], t: 17.5, px: 0.78, py: 0.66, bend: 0.9, tint: live.current.hue, flat: 0 };
    };
    const drawStill = (i: number) => {
      const el = stillRefs.current[i];
      if (!el || !gl) return;
      const d = dpr();
      const w = Math.round(clamp(el.clientWidth * d, 64, 1400));
      const h = Math.round(clamp(el.clientHeight * d, 40, 900));
      draw(w, h, shotFor(i), 0.37 + i);
      const ctx = el.getContext("2d");
      if (!ctx) return;
      el.width = w;
      el.height = h;
      ctx.drawImage(canvas, 0, 0);
      el.classList.add("rfr-on");
    };

    /* state of the light */
    const look: Look = { ...LOOKS[0] };
    const ptr = { x: 0.5, y: 0.5, at: -1e9 };
    const st = { hero: true, cmp: false, root: true };
    let phase = 0;
    let px = 0.6;
    let py = 0.55;
    let bend = 0;
    let once = true;
    let shown = false;
    let lastTc = -1;
    let sx = 50;

    /* tour */
    let stops: number[] = [0];
    const measure = () => {
      if (flow) return;
      const max = Math.max(0, scroller.scrollHeight - scroller.clientHeight);
      const vh = scroller.clientHeight;
      const top = scroller.getBoundingClientRect().top - scroller.scrollTop;
      const raw = Array.from(scroller.querySelectorAll<HTMLElement>("[data-stop]")).map((el) => el.getBoundingClientRect().top - top - Number(el.dataset.stop || 0) * vh);
      const s = [0];
      for (const y of raw) {
        const v = Math.min(max, Math.max(0, Math.round(y)));
        if (v - s[s.length - 1] > vh * 0.5) s.push(v);
      }
      if (max - s[s.length - 1] > vh * 0.25) s.push(max);
      else s[s.length - 1] = max;
      stops = s;
    };
    const restFor = (i: number, n: number) => (i === 0 ? 6400 : i === n - 1 ? 3800 : 4400);
    const tr = { mode: "rest" as "rest" | "move", at: performance.now(), from: 0, to: 0, dur: 0, rest: restFor(0, 2), hold: 0 };
    const tourOn = () => live.current.tour && !flow && !reduce.matches && st.root;
    const stepTour = (now: number) => {
      if (!tourOn() || now < tr.hold) return;
      if (tr.mode === "move") {
        const k = clamp((now - tr.at) / tr.dur);
        scroller.scrollTop = tr.from + (tr.to - tr.from) * ease(k);
        if (k >= 1) {
          tr.mode = "rest";
          tr.at = now;
          const i = stops.indexOf(tr.to);
          tr.rest = restFor(i < 0 ? 1 : i, stops.length);
        }
      } else if (now - tr.at >= tr.rest) {
        const y = scroller.scrollTop;
        const next = stops.find((s) => s > y + 8);
        tr.from = y;
        tr.to = next ?? 0;
        tr.dur = next === undefined ? 1700 : clamp(900 + Math.abs(tr.to - y) * 0.45, 1100, 1600);
        tr.mode = "move";
        tr.at = now;
      }
    };
    const pauseTour = () => {
      const now = performance.now();
      tr.hold = now + 8000;
      tr.mode = "rest";
      tr.at = tr.hold;
      tr.rest = 900;
    };

    let raf = 0;
    let last = 0;
    const heroWants = () => ok && st.hero && (!reduce.matches || once);
    const wants = () =>
      !document.hidden && (heroWants() || (ok && (queue.length > 0 || stillsDone !== live.current.stillsV)) || (st.cmp && live.current.autoplay && !reduce.matches) || tourOn());
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(50, last ? now - last : 16);
      last = now;
      const L = live.current;
      /* stills, one per frame */
      if (ok) {
        if (stillsDone !== L.stillsV) {
          stillsDone = L.stillsV;
          queue = [0, 1, 2, 3, 4, 5, 6];
        }
        const i = queue.shift();
        if (i !== undefined) {
          drawStill(i);
          once = true;
        }
      }
      /* the hero */
      if (ok && st.hero && (!reduce.matches || once)) {
        const still = reduce.matches;
        const target = LOOKS[clamp(L.tab, 0, 3)];
        const k = still ? 1 : 1 - Math.exp(-dt / 420);
        (Object.keys(look) as (keyof Look)[]).forEach((key) => {
          look[key] += (target[key] - look[key]) * k;
        });
        phase = still ? 4.2 : phase + (dt / 1000) * look.sp;
        const manual = now - ptr.at < 2600;
        const tx = manual ? ptr.x : 0.55 + 0.3 * Math.sin(now * 0.00029);
        const ty = manual ? ptr.y : 0.48 + 0.22 * Math.sin(now * 0.00043 + 1);
        const tb = manual ? 1 : L.autoplay && !still ? 0.6 : 0.35;
        const kp = still ? 1 : 1 - Math.exp(-dt / (manual ? 180 : 600));
        px += (tx - px) * kp;
        py += (ty - py) * kp;
        bend += (tb - bend) * kp;
        draw(hw, hh, { look, t: phase, px, py, bend, tint: L.hue, flat: 0 }, now / 1000);
        if (!shown) {
          shown = true;
          setReady(true);
        }
        once = false;
        /* the tabs play themselves */
        if (!still && L.autoplay && now - L.lastInput > 6000 && now - L.tabAt > 3400) {
          L.tabAt = now;
          setTab((t) => t + 1);
        }
      }
      /* a timecode at 24 fps */
      if (st.hero && tcRef.current) {
        const f = Math.floor(now / (1000 / 24));
        if (f !== lastTc) {
          lastTc = f;
          const s = Math.floor(f / 24);
          tcRef.current.textContent = `01:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}:${pad(f % 24)}`;
        }
      }
      /* the slider sweeps by itself until someone takes it */
      const cmp = cmpRef.current;
      if (cmp && st.cmp && L.autoplay && !reduce.matches && now - cmpTouch > 6000) {
        const target = 50 + 24 * Math.sin(now * 0.00052);
        sx += (target - sx) * (1 - Math.exp(-dt / 300));
        setX(sx, false);
      }
      stepTour(now);
      if (wants()) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const wake = () => {
      if (!raf && wants()) raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    /* compare slider */
    let cmpTouch = -1e9;
    const setX = (x: number, user: boolean) => {
      const cmp = cmpRef.current;
      if (!cmp) return;
      sx = clamp(x, 2, 98);
      cmp.style.setProperty("--x", sx.toFixed(2));
      const knob = cmp.querySelector<HTMLElement>("[role=slider]");
      knob?.setAttribute("aria-valuenow", String(Math.round(sx)));
      if (user) cmpTouch = performance.now();
    };
    const cmp = cmpRef.current;
    let drag = false;
    const cmpAt = (e: PointerEvent) => {
      if (!cmp) return;
      const r = cmp.getBoundingClientRect();
      if (r.width) setX(((e.clientX - r.left) / r.width) * 100, true);
    };
    const onDown = (e: PointerEvent) => {
      drag = true;
      cmp?.setPointerCapture?.(e.pointerId);
      cmpAt(e);
      tick(1250);
    };
    const onMove = (e: PointerEvent) => {
      if (drag) cmpAt(e);
    };
    const onUp = () => {
      drag = false;
    };
    const onKey = (e: KeyboardEvent) => {
      const step = e.shiftKey ? 10 : 4;
      if (e.key === "ArrowLeft" || e.key === "ArrowDown") setX(sx - step, true);
      else if (e.key === "ArrowRight" || e.key === "ArrowUp") setX(sx + step, true);
      else if (e.key === "Home") setX(2, true);
      else if (e.key === "End") setX(98, true);
      else return;
      e.preventDefault();
    };
    cmp?.addEventListener("pointerdown", onDown);
    cmp?.addEventListener("pointermove", onMove);
    cmp?.addEventListener("pointerup", onUp);
    cmp?.addEventListener("pointercancel", onUp);
    cmp?.addEventListener("keydown", onKey);
    setX(50, false);

    /* the light leans to the pointer */
    const onPanel = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = panel.getBoundingClientRect();
      if (!r.width || !r.height) return;
      ptr.x = clamp((e.clientX - r.left) / r.width);
      ptr.y = clamp(1 - (e.clientY - r.top) / r.height);
      ptr.at = performance.now();
      wake();
    };
    panel.addEventListener("pointermove", onPanel);

    const stopEvents = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    stopEvents.forEach((ev) => root.addEventListener(ev, pauseTour, { passive: true }));

    const ioRoot = flow ? null : scroller;
    const ioHero = new IntersectionObserver(([e]) => {
      st.hero = e.isIntersecting;
      if (st.hero) once = true;
      wake();
    }, { root: ioRoot });
    ioHero.observe(panel);
    const ioCmp = new IntersectionObserver(([e]) => {
      st.cmp = e.isIntersecting;
      wake();
    }, { root: ioRoot });
    if (cmp) ioCmp.observe(cmp);
    const ioRootVis = new IntersectionObserver(([e]) => {
      st.root = e.isIntersecting;
      if (st.root) tr.at = performance.now();
      wake();
    });
    ioRootVis.observe(root);

    const ro = new ResizeObserver(() => {
      size();
      measure();
      live.current.stillsV++;
      wake();
    });
    ro.observe(panel);
    ro.observe(scroller);
    document.fonts?.ready.then(measure).catch(() => {});
    const onVis = () => {
      tr.at = performance.now();
      wake();
    };
    document.addEventListener("visibilitychange", onVis);
    reduce.addEventListener?.("change", onVis);
    size();
    measure();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      wakeRef.current = () => {};
      ro.disconnect();
      ioHero.disconnect();
      ioCmp.disconnect();
      ioRootVis.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      reduce.removeEventListener?.("change", onVis);
      panel.removeEventListener("pointermove", onPanel);
      stopEvents.forEach((ev) => root.removeEventListener(ev, pauseTour));
      cmp?.removeEventListener("pointerdown", onDown);
      cmp?.removeEventListener("pointermove", onMove);
      cmp?.removeEventListener("pointerup", onUp);
      cmp?.removeEventListener("pointercancel", onUp);
      cmp?.removeEventListener("keydown", onKey);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flow]);

  /* reveals and the marquee, read against the box that scrolls */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const sc = flow ? null : scrollRef.current;
    const live2 = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("rfr-live", e.isIntersecting)), { root: sc });
    root.querySelectorAll(".rfr-marq,.rfr-tick").forEach((el) => live2.observe(el));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => live2.disconnect();
    const els = Array.from(root.querySelectorAll<HTMLElement>(".rfr-rv"));
    const box = sc ? sc.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < box.bottom && r.bottom > box.top) el.classList.add("rfr-in");
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es)
          if (e.isIntersecting) {
            e.target.classList.add("rfr-in");
            io.unobserve(e.target);
          }
      },
      { root: sc, threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      live2.disconnect();
    };
  }, [flow]);

  const pick = (i: number) => {
    live.current.lastInput = performance.now();
    live.current.tabAt = performance.now();
    setTab(i);
    tick(1300 + i * 140);
  };
  const onTabs = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const n = (cur + (e.key === "ArrowRight" ? 1 : -1) + nModes) % nModes;
      pick(n);
      const b = e.currentTarget.querySelectorAll<HTMLButtonElement>("button")[n];
      b?.focus();
    }
  };
  const go = (what: string) => {
    tick(1500);
    onCta?.(what);
  };
  const onPill = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse") tick(1700);
  };

  const rootCls = `rfr-root${flow ? " rfr-flow" : ""}${armed ? " rfr-armed" : ""}${ready ? " rfr-gl" : ""}`;
  const style = { "--rfr-hue": hue, "--i": cur, "--n": nModes } as CSSProperties;
  const p2 = [...partners, ...partners];

  return (
    <div ref={rootRef} className={rootCls} style={style}>
      <style>{CSS}</style>
      <div ref={scrollRef} className="rfr-scroll" data-design-scroll="">
        {/* ------------------------------------------------ hero */}
        <section className="rfr-hero" aria-label={`${brand}: ${tag}`}>
          <header className="rfr-nav">
            <div className="rfr-brand">
              <b>
                {brand}
                <sup>®</sup>
              </b>
              <svg className="rfr-bars" viewBox="0 0 48 16" aria-hidden="true">
                {BARS.reduce<{ x: number; el: ReactElement[] }>(
                  (acc, w, i) => {
                    if (i % 2 === 0) acc.el.push(<rect key={i} x={acc.x} y="0" width={w * 0.9} height="16" fill="currentColor" />);
                    acc.x += w;
                    return acc;
                  },
                  { x: 0, el: [] },
                ).el}
              </svg>
              <span className="rfr-tag">{tag}</span>
            </div>
            <nav className="rfr-links" aria-label="Sections">
              {["Studio", "Work", "Suites", "Journal", "Contact"].map((l) => (
                <button key={l} type="button">
                  {l}
                  {l === "Work" && <i className="rfr-badge">{works.length}</i>}
                </button>
              ))}
              <button type="button" className="rfr-menu" aria-label="Menu">
                <i />
                <i />
              </button>
            </nav>
          </header>
          <h1 className="rfr-words">
            <span className="rfr-w1">
              {brand}
              <sup>®</sup>
            </span>
            <span className="rfr-w2">{word}</span>
          </h1>

          <div ref={panelRef} className="rfr-panel">
            <div className="rfr-fb" aria-hidden="true" />
            <canvas ref={glRef} className="rfr-gl-c" aria-hidden="true" />
            <div className="rfr-grainfb" aria-hidden="true" />
            <div className="rfr-scrim" aria-hidden="true" />
            <div className="rfr-tabs" role="tablist" aria-label="What we do" onKeyDown={onTabs}>
              {modes.map((m, i) => (
                <button key={m.label} type="button" role="tab" aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} className={i === cur ? "rfr-on" : undefined} onClick={() => pick(i)}>
                  {m.label}
                </button>
              ))}
              <span className="rfr-ind" aria-hidden="true" />
            </div>
            <div className="rfr-read" aria-hidden="true">
              <span className="rfr-tc">
                <i />
                TC <span ref={tcRef}>01:00:00:00</span>
              </span>
              <span className="rfr-stack">
                {modes.map((m, i) => (
                  <span key={m.label} className={i === cur ? "rfr-s-on" : i === (cur - 1 + nModes) % nModes ? "rfr-s-out" : "rfr-s-wait"}>
                    {m.readout}
                  </span>
                ))}
              </span>
            </div>
            <div className="rfr-say">
              <p className="rfr-kick">{kicker}</p>
              <p className="rfr-state">
                {statement.map((l, i) => (
                  <span key={i}>{l}</span>
                ))}
              </p>
            </div>
            <div className="rfr-tick" aria-hidden="true">
              <div>
                {Array.from({ length: 6 }, (_, i) => (
                  <span key={i}>- Scroll to reveal -</span>
                ))}
              </div>
            </div>
            <button type="button" className="rfr-pill" onClick={() => go("contact")} onPointerEnter={onPill} aria-label={`${contact.name}, ${contact.role}: ${contact.action}`}>
              <span className="rfr-face">
                <img src={lead} width={800} height={800} alt="" draggable={false} decoding="async" />
              </span>
              <span className="rfr-card">
                <b>Contact {contact.name.split(" ")[0]}</b>
                <span className="rfr-swap">
                  <span>{contact.role}</span>
                  <span>
                    {contact.action}
                    <Arrow />
                  </span>
                </span>
                <i className="rfr-dot" />
              </span>
            </button>
          </div>
        </section>

        {/* ------------------------------------------------ partners */}
        <section className="rfr-partners" data-stop="0.06" aria-label="Partners">
          <div className="rfr-head">
            <p className="rfr-label rfr-rv">Partners</p>
            <h2 className="rfr-h2 rfr-rv">
              We grade for the studios, streamers and agencies <span>who care how the last frame looks.</span>
            </h2>
          </div>
          <div className="rfr-marq rfr-rv">
            <ul className="rfr-track">
              {p2.map((p, i) => (
                <li key={i} aria-hidden={i >= partners.length}>
                  <span className="rfr-tile">
                    <Mark i={i % partners.length} />
                  </span>
                  <b>{p.name}</b>
                  <small>{p.line}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ------------------------------------------------ work */}
        <section className="rfr-work" data-stop="0" aria-label="Selected work">
          <div className="rfr-work-h">
            <h2 className="rfr-big rfr-rv">
              Graded<i className="rfr-badge">{pad(works.length)}</i>
            </h2>
            <div className="rfr-work-s rfr-rv">
              <p>Features, series and spots we graded and finished in our Soho suites this year. Every frame below is light, nothing else.</p>
              <span>2026 · 41 titles · 4 suites</span>
            </div>
          </div>
          <div className="rfr-grid">
            {works.slice(0, 4).map((w, i) => (
              <article key={w.title} className={`rfr-shot rfr-rv rfr-shot-${i}`} style={{ "--t": w.tint } as CSSProperties} tabIndex={0} aria-label={`${w.title}, ${w.kind}, ${w.client}`}>
                <div className="rfr-frame">
                  <canvas
                    ref={(el) => {
                      stillRefs.current[i] = el;
                    }}
                    aria-hidden="true"
                  />
                </div>
                <span className="rfr-r">R0{i + 1} · {w.kind}</span>
                <span className="rfr-look">Look: {modes[clamp(w.look, 0, nModes - 1)]?.label ?? ""} · {w.spec}</span>
                <div className="rfr-cap">
                  <b>{w.title}</b>
                  <span>{w.client}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ before / after */}
        <section className="rfr-cmp" data-stop="0.02" aria-label="Before and after the grade">
          <div className="rfr-cmp-h">
            <p className="rfr-label rfr-rv">The grade</p>
            <h2 className="rfr-h2 rfr-rv">
              Same frame. <span>Ninety minutes in the suite.</span>
            </h2>
            <ol className="rfr-nodes rfr-rv">
              {NODES.map(([n, a, b]) => (
                <li key={n}>
                  <i>{n}</i>
                  <b>{a}</b>
                  <span>{b}</span>
                </li>
              ))}
            </ol>
          </div>
          <div ref={cmpRef} className="rfr-ba rfr-rv">
            <div className="rfr-after">
              <canvas
                ref={(el) => {
                  stillRefs.current[5] = el;
                }}
                aria-hidden="true"
              />
            </div>
            <div className="rfr-before" aria-hidden="true">
              <div>
                <canvas
                  ref={(el) => {
                    stillRefs.current[4] = el;
                  }}
                />
              </div>
            </div>
            <span className="rfr-chip rfr-chip-l">LogC4 · as shot</span>
            <span className="rfr-chip rfr-chip-r">Refract grade</span>
            <div className="rfr-knob">
              <span role="slider" tabIndex={0} aria-label="Before and after" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}>
                <svg viewBox="0 0 20 12" aria-hidden="true">
                  <path d="M6 2 2 6l4 4M14 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
          <p className="rfr-hint rfr-rv">Drag the line, or use the arrow keys</p>
        </section>

        {/* ------------------------------------------------ closing */}
        <section className="rfr-end" data-stop="0" aria-label="Book a suite">
          <div className="rfr-end-p rfr-rv">
            <div className="rfr-end-bg">
              <canvas
                ref={(el) => {
                  stillRefs.current[6] = el;
                }}
                aria-hidden="true"
              />
            </div>
            <p className="rfr-kick">Book a suite</p>
            <h2 className="rfr-end-h">
              Bring us the <span>flat file.</span>
            </h2>
            <div className="rfr-end-c">
              <button type="button" className="rfr-btn" onClick={() => go("book")}>
                {contact.action}
                <i>
                  <Arrow />
                </i>
              </button>
              <a className="rfr-mail" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>
            <div className="rfr-end-i">
              <span>Suites 1 to 4 · 14 Dean Street, Soho, London W1</span>
              <span>Mon to Sat, 08:00 to 22:00</span>
            </div>
          </div>
          <footer className="rfr-foot rfr-rv">
            <span>© 2026 {brand}® Colour Ltd</span>
            <span className="rfr-foot-l">
              <button type="button">Vimeo</button>
              <button type="button">Instagram</button>
              <button type="button">Careers</button>
            </span>
          </footer>
          <div className="rfr-sign" aria-hidden="true">
            {brand}
            <sup>®</sup>
          </div>
        </section>
      </div>
    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400..700&family=IBM+Plex+Mono:wght@400;500&display=swap");
.rfr-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);
  --g:#eceeea;--ink:#0d0e10;--ink2:#7c8079;--rule:rgba(13,14,16,.1);--red:#f0381e;--night:#07080a;
  box-sizing:border-box;font-size:16px;line-height:1.25;background:var(--g);color:var(--ink);
  font-family:"Schibsted Grotesk",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.rfr-root *,.rfr-root *::before,.rfr-root *::after{box-sizing:border-box}
.rfr-root :where(button){font:inherit;letter-spacing:inherit;text-transform:none;color:inherit;border:0;border-radius:0;background:none;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none}
.rfr-root :where(p,h1,h2,ul,ol,li){margin:0;padding:0;list-style:none;font-size:inherit;font-weight:inherit}
.rfr-root :where(svg,img,canvas){display:block;max-width:none}
.rfr-root :where(a){color:inherit;text-decoration:none}
.rfr-root :focus-visible{outline:2px solid var(--red);outline-offset:3px}
.rfr-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.rfr-scroll::-webkit-scrollbar{display:none}
.rfr-root.rfr-flow{height:auto;overflow:visible}
.rfr-flow .rfr-scroll{position:static;overflow:visible}
.rfr-mono,.rfr-kick,.rfr-label,.rfr-read,.rfr-tick,.rfr-r,.rfr-look,.rfr-chip,.rfr-hint,.rfr-work-s span,.rfr-nodes i,.rfr-end-i,.rfr-tag{font-family:"IBM Plex Mono",ui-monospace,Menlo,Consolas,monospace}

/* ------------------------------------------------ hero */
.rfr-hero{position:relative;height:var(--design-h,100svh);min-height:600px}
.rfr-flow .rfr-hero{height:100svh}
.rfr-nav{position:absolute;left:2.8cqi;right:2.8cqi;top:0;height:4.4cqi;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid var(--rule)}
.rfr-brand{display:flex;align-items:center;gap:1.2cqi}
.rfr-brand b{font-size:1.25cqi;font-weight:700;letter-spacing:-.04em}
.rfr-brand sup,.rfr-words sup,.rfr-sign sup{font-size:.36em;vertical-align:top;position:relative;top:.2em;margin-left:.06em;font-weight:600;letter-spacing:0}
.rfr-bars{width:2.6cqi;height:1.05cqi}
.rfr-tag{font-size:.62cqi;font-weight:500;letter-spacing:.06em;text-transform:uppercase;line-height:1.1;max-width:7cqi}
.rfr-links{display:flex;align-items:center;gap:2.3cqi;font-size:.9cqi;font-weight:500;letter-spacing:-.01em}
.rfr-links button{position:relative;display:inline-flex;align-items:flex-start;gap:.2cqi}
.rfr-badge{display:inline-grid;place-items:center;min-width:1.05cqi;height:1.05cqi;padding:0 .25cqi;border-radius:1cqi;background:var(--red);color:#fff;font-style:normal;font-size:.62cqi;font-weight:600;line-height:1;letter-spacing:0;transform:translateY(-.35cqi);font-variant-numeric:tabular-nums}
.rfr-menu{display:grid !important;gap:.32cqi;width:2cqi;padding:.4cqi 0 !important}
.rfr-menu i{display:block;height:1.5px;background:currentColor;border-radius:2px}
.rfr-words{position:absolute;left:2.6cqi;right:2.6cqi;top:5.1cqi;display:flex;justify-content:space-between;align-items:baseline;font-size:10.8cqi;font-weight:600;letter-spacing:-.06em;line-height:.86;white-space:nowrap;pointer-events:none}
.rfr-words span{display:block;padding:0 .02em .05em}
.rfr-panel{position:absolute;left:1.4cqi;right:1.4cqi;top:15.6cqi;bottom:1.4cqi;border-radius:2.1cqi;overflow:hidden;background:var(--night);color:#fff;isolation:isolate;
  box-shadow:0 2.4cqi 4cqi -2.6cqi rgba(10,12,14,.55)}
.rfr-panel::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.07),inset 0 1px 0 rgba(255,255,255,.1);pointer-events:none;z-index:5}
.rfr-gl-c{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .9s ease}
.rfr-gl .rfr-gl-c{opacity:1}
/* the still that stands until (or instead of) the shader */
.rfr-fb,.rfr-frame,.rfr-after,.rfr-before>div,.rfr-end-bg{
  background:
   radial-gradient(130% 95% at 88% 118%,transparent 47%,rgba(110,80,255,.34) 52.5%,rgba(40,130,255,.48) 56%,color-mix(in srgb,var(--t,var(--rfr-hue)) 62%,transparent) 59%,rgba(235,240,255,.42) 61.2%,rgba(255,214,90,.46) 63.6%,rgba(255,84,46,.5) 66.8%,rgba(255,60,40,.12) 72.5%,transparent 81%),
   radial-gradient(42% 60% at 56% 30%,rgba(120,110,255,.22),transparent 70%),
   radial-gradient(70% 55% at 60% 0%,color-mix(in srgb,var(--t,var(--rfr-hue)) 16%,transparent),transparent 72%),
   #050608}
.rfr-fb{position:absolute;inset:0;transition:opacity 1.2s ease}
.rfr-gl .rfr-fb{opacity:0}
.rfr-grainfb{position:absolute;inset:0;opacity:.16;mix-blend-mode:overlay;pointer-events:none;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E")}
.rfr-gl .rfr-grainfb{display:none}
.rfr-tabs{position:absolute;left:1.2cqi;right:1.2cqi;top:0;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:1.1cqi;z-index:2}
.rfr-tabs button{height:3.4cqi;font-size:.92cqi;font-weight:500;letter-spacing:-.01em;color:rgba(255,255,255,.62);border-bottom:1px solid rgba(255,255,255,.16) !important;transition:color .25s ease}
.rfr-tabs button:hover,.rfr-tabs button.rfr-on{color:#fff}
.rfr-ind{position:absolute;left:0;bottom:0;height:2px;width:calc((100% - (var(--n) - 1)*1.1cqi)/var(--n));pointer-events:none;
  background:linear-gradient(90deg,#7b5cff,#3a8bff,var(--rfr-hue),#b6ff7a,#ffd35a,#ff5a32);
  transform:translateX(calc(var(--i)*(100% + 1.1cqi)));transition:transform .6s cubic-bezier(.3,1.2,.4,1)}
.rfr-read{position:absolute;left:2.2cqi;right:2.2cqi;top:4.6cqi;display:flex;justify-content:space-between;font-size:.68cqi;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.56);z-index:2;font-variant-numeric:tabular-nums}
.rfr-tc{display:inline-flex;align-items:center;gap:.5cqi}
.rfr-tc i{width:.42cqi;height:.42cqi;border-radius:50%;background:var(--red);animation:rfr-blink 1s steps(2,end) infinite}
.rfr-stack{display:inline-grid;text-align:right}
.rfr-stack>span{grid-area:1/1;transition:transform .55s cubic-bezier(.3,1.25,.4,1),opacity .3s ease}
.rfr-stack>.rfr-s-out{opacity:0;transform:translateY(-90%)}
.rfr-stack>.rfr-s-wait{opacity:0;transform:translateY(90%);transition:none}
.rfr-say{position:absolute;left:2.2cqi;bottom:2.1cqi;z-index:2}
.rfr-panel>.rfr-scrim{position:absolute;left:0;bottom:0;width:46%;height:52%;z-index:1;pointer-events:none;background:radial-gradient(80% 85% at 0% 100%,rgba(4,5,7,.62),rgba(4,5,7,.28) 48%,transparent 75%)}
.rfr-kick{font-size:.68cqi;letter-spacing:.08em;text-transform:uppercase;opacity:.72}
.rfr-state{margin-top:.8cqi !important;font-size:2.75cqi;font-weight:500;letter-spacing:-.045em;line-height:1.02}
.rfr-state span{display:block}
.rfr-tick{position:absolute;left:50%;bottom:2.3cqi;width:17cqi;margin-left:-8.5cqi;overflow:hidden;z-index:2;font-size:.68cqi;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.62);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent);mask-image:linear-gradient(90deg,transparent,#000 22%,#000 78%,transparent)}
.rfr-tick div{display:flex;width:max-content;animation:rfr-tick 14s linear infinite;animation-play-state:paused}
.rfr-tick.rfr-live div{animation-play-state:running}
.rfr-tick span{padding-right:1.2cqi;white-space:nowrap}
.rfr-pill{position:absolute;right:1.3cqi;bottom:1.3cqi;z-index:3;display:flex;align-items:flex-end;gap:.5cqi;text-align:left;color:#fff}
.rfr-face{position:relative;width:4.6cqi;height:4.6cqi;border-radius:.9cqi;overflow:hidden;transform-origin:100% 100%;transition:transform .6s cubic-bezier(.2,.9,.25,1.12);box-shadow:0 0 0 1px rgba(255,255,255,.16);background:#15171a}
.rfr-face img{width:100%;height:100%;object-fit:cover;object-position:56% 34%;transform:scale(1.55);transform-origin:56% 40%;transition:transform .6s cubic-bezier(.2,.9,.25,1.12)}
.rfr-pill:hover .rfr-face,.rfr-pill:focus-visible .rfr-face{transform:scale(2.05)}
.rfr-pill:hover .rfr-face img,.rfr-pill:focus-visible .rfr-face img{transform:scale(1.15)}
.rfr-card{position:relative;height:4.6cqi;min-width:14cqi;padding:.85cqi 2.2cqi .8cqi 1.05cqi;border-radius:.9cqi;display:flex;flex-direction:column;justify-content:space-between;
  background:linear-gradient(135deg,rgba(255,255,255,.16),rgba(255,255,255,.07));box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 1px 0 rgba(255,255,255,.18);
  -webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
.rfr-card b{font-size:.95cqi;font-weight:600;letter-spacing:-.02em}
.rfr-swap{display:grid;font-size:.72cqi;color:rgba(255,255,255,.62);overflow:hidden}
.rfr-swap>span{grid-area:1/1;display:inline-flex;align-items:center;gap:.35cqi;white-space:nowrap;transition:transform .45s cubic-bezier(.3,1.2,.4,1),opacity .3s ease}
.rfr-swap>span:last-child{color:#fff;font-weight:500;transform:translateY(110%);opacity:0}
.rfr-swap svg{width:.8cqi;height:.8cqi}
.rfr-pill:hover .rfr-swap>span:first-child,.rfr-pill:focus-visible .rfr-swap>span:first-child{transform:translateY(-110%);opacity:0}
.rfr-pill:hover .rfr-swap>span:last-child,.rfr-pill:focus-visible .rfr-swap>span:last-child{transform:none;opacity:1}
.rfr-dot{position:absolute;right:.9cqi;top:.9cqi;width:.48cqi;height:.48cqi;border-radius:50%;background:var(--red)}
.rfr-dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--red);animation:rfr-ping 2s cubic-bezier(.2,.8,.2,1) infinite}

/* ------------------------------------------------ partners */
.rfr-partners{padding:8.4cqi 0 6.4cqi}
.rfr-head{display:grid;grid-template-columns:28.6cqi 1fr;padding:0 2.8cqi}
.rfr-label{display:inline-flex;align-items:center;gap:.6cqi;font-size:.72cqi;font-weight:500;letter-spacing:.08em;text-transform:uppercase;align-self:start;padding-top:.6cqi}
.rfr-label::before{content:"";width:.38cqi;height:.38cqi;border-radius:50%;background:var(--red)}
.rfr-h2{font-size:2.75cqi;font-weight:500;letter-spacing:-.045em;line-height:1.06;max-width:44cqi;text-wrap:balance}
.rfr-h2 span{color:var(--ink2)}
.rfr-marq{margin-top:5.2cqi;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
.rfr-track{display:flex;width:max-content;gap:1.1cqi;padding:0 .55cqi;animation:rfr-marq 56s linear infinite;animation-play-state:paused}
.rfr-marq.rfr-live .rfr-track{animation-play-state:running}
.rfr-marq:hover .rfr-track{animation-play-state:paused}
.rfr-track li{width:13.6cqi;text-align:center}
.rfr-tile{display:grid;place-items:center;height:13cqi;border-radius:1.2cqi;background:#fff;color:#16171a;box-shadow:0 .1cqi .3cqi rgba(13,14,16,.04)}
.rfr-tile svg{width:9cqi;height:2.7cqi}
.rfr-track b{display:block;margin-top:1.2cqi;font-size:.9cqi;font-weight:600;letter-spacing:-.02em}
.rfr-track small{display:block;margin-top:.35cqi;font-size:.76cqi;color:var(--ink2)}

/* ------------------------------------------------ work */
.rfr-work{position:relative;background:var(--night);color:#fff;border-radius:2.6cqi 2.6cqi 0 0;padding:4.6cqi 2.8cqi 5.6cqi}
.rfr-work-h{display:flex;justify-content:space-between;align-items:flex-end;gap:4cqi}
.rfr-big{position:relative;font-size:10.8cqi;font-weight:600;letter-spacing:-.06em;line-height:.86}
.rfr-big .rfr-badge{position:absolute;top:1cqi;right:-2.6cqi;min-width:2.4cqi;height:2.4cqi;padding:0 .45cqi;font-size:.95cqi;border-radius:2cqi;transform:none}
.rfr-work-s{max-width:28cqi;padding-bottom:.8cqi}
.rfr-work-s p{font-size:1.15cqi;line-height:1.4;color:rgba(255,255,255,.66);text-wrap:pretty}
.rfr-work-s span{display:block;margin-top:1.4cqi;font-size:.68cqi;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.5)}
.rfr-grid{margin-top:4.2cqi;display:grid;grid-template-columns:repeat(12,1fr);gap:1.1cqi}
.rfr-shot{position:relative;height:25cqi;border-radius:1.4cqi;overflow:hidden;outline-offset:3px;cursor:default}
.rfr-shot-0,.rfr-shot-3{grid-column:span 7}
.rfr-shot-1,.rfr-shot-2{grid-column:span 5}
.rfr-frame{position:absolute;inset:0;transition:transform .9s cubic-bezier(.2,.8,.2,1)}
.rfr-frame canvas,.rfr-after canvas,.rfr-before canvas,.rfr-end-bg canvas{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .8s ease}
.rfr-root canvas.rfr-on{opacity:1}
.rfr-shot:hover .rfr-frame,.rfr-shot:focus-visible .rfr-frame{transform:scale(1.035)}
.rfr-shot::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35),transparent 24%,transparent 62%,rgba(0,0,0,.55));pointer-events:none}
.rfr-r,.rfr-look{position:absolute;top:1.2cqi;z-index:1;font-size:.66cqi;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.75)}
.rfr-r{left:1.3cqi}
.rfr-look{right:1.3cqi;opacity:0;transform:translateY(-.4cqi);transition:opacity .3s ease,transform .4s cubic-bezier(.2,.8,.2,1)}
.rfr-shot:hover .rfr-look,.rfr-shot:focus-visible .rfr-look{opacity:1;transform:none}
.rfr-cap{position:absolute;left:1.3cqi;right:1.3cqi;bottom:1.2cqi;z-index:1;display:flex;justify-content:space-between;align-items:baseline}
.rfr-cap b{font-size:1.6cqi;font-weight:500;letter-spacing:-.04em}
.rfr-cap span{font-size:.82cqi;color:rgba(255,255,255,.66)}

/* ------------------------------------------------ before / after */
.rfr-cmp{padding:7.6cqi 2.8cqi 5cqi}
.rfr-cmp-h{display:grid;grid-template-columns:28.6cqi 1fr auto;align-items:start}
.rfr-cmp-h .rfr-h2{max-width:34cqi}
.rfr-nodes{display:grid;gap:.5cqi;font-size:.8cqi;min-width:24cqi;padding-top:.4cqi}
.rfr-nodes li{display:grid;grid-template-columns:2cqi 7.4cqi 1fr;align-items:baseline;padding-bottom:.5cqi;border-bottom:1px solid var(--rule)}
.rfr-nodes i{font-style:normal;font-size:.66cqi;color:var(--red)}
.rfr-nodes b{font-weight:600;letter-spacing:-.01em}
.rfr-nodes span{color:var(--ink2);text-align:right}
.rfr-ba{position:relative;margin-top:4cqi;height:38cqi;border-radius:1.8cqi;overflow:hidden;cursor:ew-resize;touch-action:pan-y;user-select:none;-webkit-user-select:none;--x:50;background:#050608}
.rfr-after,.rfr-before{position:absolute;inset:0}
.rfr-before{overflow:hidden;transform:translateX(calc(var(--x)*1% - 100%))}
.rfr-before>div{position:absolute;inset:0;transform:translateX(calc(100% - var(--x)*1%));filter:none}
.rfr-before>div{background-blend-mode:normal}
.rfr-before>div::after{content:"";position:absolute;inset:0;background:rgba(120,124,118,.55);mix-blend-mode:color}
.rfr-gl .rfr-before>div::after{display:none}
.rfr-chip{position:absolute;top:1.3cqi;z-index:2;height:2cqi;padding:0 .8cqi;border-radius:1cqi;display:inline-flex;align-items:center;font-size:.66cqi;letter-spacing:.08em;text-transform:uppercase;color:#fff;background:rgba(10,11,13,.42);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14)}
.rfr-chip-l{left:1.3cqi}
.rfr-chip-r{right:1.3cqi}
.rfr-knob{position:absolute;inset:0;z-index:3;pointer-events:none;transform:translateX(calc(var(--x)*1%))}
.rfr-knob::before{content:"";position:absolute;top:0;bottom:0;left:-1px;width:2px;background:#fff;box-shadow:0 0 .6cqi rgba(0,0,0,.3)}
.rfr-knob span{position:absolute;top:50%;left:0;width:3.6cqi;height:3.6cqi;margin:-1.8cqi 0 0 -1.8cqi;border-radius:50%;background:#fff;color:var(--ink);display:grid;place-items:center;box-shadow:0 .6cqi 1.4cqi -.4cqi rgba(0,0,0,.45);transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.rfr-knob span svg{width:1.3cqi;height:.8cqi}
.rfr-ba:active .rfr-knob span{transform:scale(.92)}
.rfr-knob span:focus-visible{outline:none;box-shadow:0 0 0 2px var(--red),0 .6cqi 1.4cqi -.4cqi rgba(0,0,0,.45)}
.rfr-hint{margin-top:1.2cqi;font-size:.68cqi;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2);text-align:center}

/* ------------------------------------------------ closing */
.rfr-end{position:relative;padding:0 1.4cqi;overflow:hidden}
.rfr-end-p{position:relative;height:42cqi;border-radius:2.1cqi;overflow:hidden;color:#fff;padding:3cqi 3cqi;display:flex;flex-direction:column;background:var(--night)}
.rfr-end-bg{position:absolute;inset:-4%;animation:rfr-breathe 16s ease-in-out infinite alternate}
.rfr-end-p>*:not(.rfr-end-bg){position:relative}
.rfr-end-h{margin-top:auto !important;font-size:7.2cqi;font-weight:600;letter-spacing:-.06em;line-height:.9;max-width:60cqi}
.rfr-end-h span{color:rgba(255,255,255,.55)}
.rfr-end-c{margin-top:2.6cqi;display:flex;align-items:center;gap:2cqi}
.rfr-btn{height:3.4cqi;padding:0 .4cqi 0 1.4cqi !important;border-radius:1.7cqi;display:inline-flex;align-items:center;gap:1.1cqi;background:#fff !important;color:var(--ink) !important;font-size:.98cqi;font-weight:600;letter-spacing:-.01em;transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.rfr-btn i{width:2.6cqi;height:2.6cqi;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.rfr-btn:hover i{transform:translateX(.25cqi)}
.rfr-btn:active{transform:scale(.97)}
.rfr-btn svg{width:1cqi;height:1cqi}
.rfr-mail{font-size:.98cqi;font-weight:500;border-bottom:1px solid rgba(255,255,255,.4);padding-bottom:.1cqi}
.rfr-end-i{position:absolute !important;right:3cqi;bottom:3cqi;display:grid;gap:.4cqi;text-align:right;font-size:.66cqi;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.62)}
.rfr-foot{display:flex;justify-content:space-between;align-items:center;padding:2cqi 1.4cqi 0;font-size:.82cqi;color:var(--ink2)}
.rfr-foot-l{display:flex;gap:2cqi}
.rfr-foot-l button{color:var(--ink);font-weight:500}
.rfr-sign{margin-top:1.6cqi;height:12.4cqi;overflow:hidden;font-size:18.6cqi;font-weight:600;letter-spacing:-.065em;line-height:.86;text-align:center;color:var(--ink);white-space:nowrap}

/* reveals: armed only after mount, so the first frame is already finished */
.rfr-rv{transition:opacity .8s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
.rfr-armed .rfr-rv:not(.rfr-in){opacity:0;transform:translateY(2.2cqi)}
.rfr-shot.rfr-rv:nth-child(2){transition-delay:.08s}
.rfr-shot.rfr-rv:nth-child(3){transition-delay:.04s}
.rfr-shot.rfr-rv:nth-child(4){transition-delay:.12s}

@keyframes rfr-tick{to{transform:translateX(-50%)}}
@keyframes rfr-marq{to{transform:translateX(-50%)}}
@keyframes rfr-blink{50%{opacity:.2}}
@keyframes rfr-ping{0%{transform:scale(1);opacity:.7}80%,100%{transform:scale(3);opacity:0}}
@keyframes rfr-breathe{from{transform:scale(1) translateX(0)}to{transform:scale(1.07) translateX(-1.5%)}}

/* ------------------------------------------------ phone: recomposed, not stacked */
@container (max-width:700px){
  .rfr-nav{left:5cqi;right:5cqi;height:15cqi}
  .rfr-brand{gap:3cqi}
  .rfr-brand b{font-size:4.6cqi}
  .rfr-bars{width:9cqi;height:3.6cqi}
  .rfr-tag{font-size:2.3cqi;max-width:22cqi}
  .rfr-links{gap:0;font-size:3.6cqi}
  .rfr-links button:not(.rfr-menu){display:none}
  .rfr-menu{width:7cqi;gap:1.4cqi;padding:2cqi 0 !important}
  .rfr-badge{min-width:4cqi;height:4cqi;font-size:2.4cqi;border-radius:4cqi;padding:0 1cqi}
  .rfr-words{left:4.4cqi;right:4.4cqi;top:19cqi;display:grid;justify-content:stretch;font-size:20.5cqi;line-height:.88}
  .rfr-w2{justify-self:end}
  .rfr-panel{left:2.6cqi;right:2.6cqi;top:61cqi;bottom:2.6cqi;border-radius:6cqi}
  .rfr-tabs{left:3.6cqi;right:3.6cqi;gap:2.4cqi}
  .rfr-ind{width:calc((100% - (var(--n) - 1)*2.4cqi)/var(--n));transform:translateX(calc(var(--i)*(100% + 2.4cqi)))}
  .rfr-tabs button{height:11.5cqi;font-size:3.4cqi}
  .rfr-read{left:5cqi;right:5cqi;top:15.5cqi;font-size:2.4cqi}
  .rfr-stack{display:none}
  .rfr-say{left:5.4cqi;right:5.4cqi;bottom:27cqi}
  .rfr-panel>.rfr-scrim{width:100%;height:50%;background:radial-gradient(120% 90% at 20% 100%,rgba(4,5,7,.72),rgba(4,5,7,.36) 52%,transparent 80%)}
  .rfr-kick{font-size:2.5cqi}
  .rfr-state{margin-top:2.4cqi !important;font-size:8.4cqi}
  .rfr-tick{display:none}
  .rfr-pill{left:4cqi;right:auto;bottom:4cqi;gap:2cqi}
  .rfr-face{width:17cqi;height:17cqi;border-radius:3.6cqi;transform-origin:0 100%}
  .rfr-pill:hover .rfr-face,.rfr-pill:focus-visible .rfr-face{transform:none}
  .rfr-card{height:17cqi;min-width:56cqi;padding:3cqi 7cqi 3cqi 4cqi;border-radius:3.6cqi}
  .rfr-card b{font-size:3.7cqi}
  .rfr-swap{font-size:2.9cqi}
  .rfr-swap svg{width:3cqi;height:3cqi}
  .rfr-dot{right:3.4cqi;top:3.4cqi;width:1.8cqi;height:1.8cqi}
  .rfr-partners{padding:22cqi 0 16cqi}
  .rfr-head{grid-template-columns:1fr;gap:5cqi;padding:0 5cqi}
  .rfr-label{font-size:2.6cqi;gap:2cqi;padding-top:0}
  .rfr-label::before{width:1.5cqi;height:1.5cqi}
  .rfr-h2{font-size:7.6cqi;max-width:none}
  .rfr-marq{margin-top:10cqi}
  .rfr-track{gap:3cqi}
  .rfr-track li{width:44cqi}
  .rfr-tile{height:40cqi;border-radius:4cqi}
  .rfr-tile svg{width:30cqi;height:9cqi}
  .rfr-track b{font-size:3.5cqi;margin-top:3.4cqi}
  .rfr-track small{font-size:3cqi;margin-top:1cqi}
  .rfr-work{border-radius:7cqi 7cqi 0 0;padding:14cqi 5cqi 16cqi}
  .rfr-work-h{display:block}
  .rfr-big{font-size:24cqi;display:inline-block}
  .rfr-big .rfr-badge{top:1cqi;right:-7cqi;min-width:6cqi;height:6cqi;font-size:3cqi;border-radius:6cqi}
  .rfr-work-s{max-width:none;margin-top:7cqi}
  .rfr-work-s p{font-size:4cqi}
  .rfr-work-s span{font-size:2.6cqi;margin-top:4cqi}
  .rfr-grid{margin-top:9cqi;grid-template-columns:1fr;gap:3.4cqi}
  .rfr-shot{grid-column:auto !important;height:56cqi;border-radius:4.5cqi}
  .rfr-r,.rfr-look{top:4cqi;font-size:2.4cqi}
  .rfr-r{left:4.4cqi}
  .rfr-look{display:none}
  .rfr-cap{left:4.4cqi;right:4.4cqi;bottom:4cqi;display:grid;gap:1cqi}
  .rfr-cap b{font-size:6cqi}
  .rfr-cap span{font-size:3.1cqi}
  .rfr-cmp{padding:20cqi 5cqi 12cqi}
  .rfr-cmp-h{grid-template-columns:1fr;gap:5cqi}
  .rfr-cmp-h .rfr-h2{max-width:none}
  .rfr-nodes{font-size:3.3cqi;gap:2cqi;min-width:0}
  .rfr-nodes li{grid-template-columns:7cqi 28cqi 1fr;padding-bottom:2cqi}
  .rfr-nodes i{font-size:2.6cqi}
  .rfr-ba{height:112cqi;margin-top:9cqi;border-radius:5cqi}
  .rfr-chip{top:4cqi;height:7cqi;padding:0 3cqi;border-radius:4cqi;font-size:2.3cqi}
  .rfr-chip-l{left:4cqi}
  .rfr-chip-r{right:4cqi}
  .rfr-knob span{width:12cqi;height:12cqi;margin:-6cqi 0 0 -6cqi}
  .rfr-knob span svg{width:4.4cqi;height:2.8cqi}
  .rfr-hint{font-size:2.5cqi;margin-top:4cqi}
  .rfr-end{padding:0 2.6cqi}
  .rfr-end-p{height:150cqi;border-radius:6cqi;padding:8cqi 6cqi}
  .rfr-end-h{font-size:15cqi}
  .rfr-end-c{flex-direction:column;align-items:flex-start;gap:5cqi;margin-top:8cqi}
  .rfr-btn{height:13cqi;border-radius:7cqi;font-size:3.9cqi;padding:0 1.6cqi 0 5.4cqi !important;gap:4cqi}
  .rfr-btn i{width:10cqi;height:10cqi}
  .rfr-btn svg{width:4cqi;height:4cqi}
  .rfr-mail{font-size:3.9cqi}
  .rfr-end-i{position:relative !important;right:auto;bottom:auto;text-align:left;margin-top:8cqi;font-size:2.4cqi;gap:1.4cqi}
  .rfr-foot{flex-direction:column;gap:3cqi;align-items:flex-start;font-size:3.2cqi;padding:6cqi 3cqi 0}
  .rfr-foot-l{gap:6cqi}
  .rfr-sign{font-size:24cqi;height:17cqi;margin-top:6cqi}
}

@media (prefers-reduced-motion:reduce){
  .rfr-rv,.rfr-frame,.rfr-ind,.rfr-stack>span,.rfr-swap>span,.rfr-face,.rfr-face img,.rfr-gl-c,.rfr-fb{transition:none}
  .rfr-track,.rfr-tick div,.rfr-end-bg,.rfr-dot::after,.rfr-tc i{animation:none}
}
`;
