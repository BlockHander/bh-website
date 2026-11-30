"use client";
// Construct Design · verso. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=verso

/**
 * VERSO · website (a hero and a short scroll)
 *
 * A design studio's site in red-orange light. The hero: one editorial
 * portrait, cut out, standing in front of the studio's name set as wide as
 * the page. She turns her face: away, then slowly round to the camera and a
 * little past it, and as she comes round a warm key light crosses her cheek
 * and hair, a glare blooms at the edge of the frame and a streak of light
 * runs over the giant name behind her. The pointer steers her gaze.
 *
 * Under the hero, a short scroll: four chamfered stat cards whose figures
 * count up, a loose grid of black-and-white motion-blur photographs that
 * come sharp as you reach them, the services as mono rows that open one at
 * a time, a wide photograph with a line of type running over it, one
 * red-orange price card with a switch, and a red-orange closing form.
 *
 * The portrait is ONE photograph (a transparent cut-out) and a depth map,
 * drawn in a small WebGL shader: every pixel is pulled sideways by its
 * depth times the angle of the turn, the slopes are lit by a light that
 * travels with the turn. No second photo, no cross-dissolve.
 *
 * One file, React only, a little WebGL (no library). Typefaces from Google
 * Fonts (loaded in the CSS): Inter Tight for headings, JetBrains Mono for
 * the small labels.
 *
 *   <Verso />
 *   <Verso flow />                       as the real page of a site: it scrolls with the document
 *   <Verso tour={false} accent="#c22030" turn={7} />
 *
 * Props
 *   brand     the name: the nav, the giant word              "Verso"
 *   portrait  the photograph, a transparent cut-out          "/design/websites/verso/portrait.webp"
 *   depth     its depth map: red = nearness (0.5 is the axis of the turn),
 *             green = what may move (1 the head, 0 the shoulders)   "/design/websites/verso/depth.webp"
 *   avatar    the small face beside the buttons              "/design/websites/verso/avatar.webp"
 *   photos    the four project photographs and the wide one  wheel, cyclist, dancer, train, studio
 *   accent    the red-orange                                 "#d83a16"
 *   turn      how far she turns, in degrees each way         12
 *   pace      how fast everything runs                       1
 *   tour      with no touch, the page shows itself: the hero plays, then it
 *             glides down section by section and returns     true
 *   flow      false: it scrolls inside its own box (height var(--design-h, 100svh)).
 *             true: it is the page: natural height, the document scrolls, no tour   false
 *   sound     a tiny tick on the rows, the switch and the buttons   true
 *   onCta     called with "call", "projects", "start", "plan" or "send"
 *
 * Scrolling: the inner box carries data-design-scroll and
 * overflow-y: var(--design-scroll, auto), so a host can close it
 * (--design-scroll: hidden) and leave only the tour to move it.
 * Any wheel, touch, press or key stops the tour for 8 s.
 * Responsive by container query: under 700px wide every section is a single
 * column and the portrait stands larger under the name.
 * Everything pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame (she faces the camera, lit), every
 * section in its final state, no tour. Without WebGL the photograph stands still.
 * Keyboard: nav items, rows, the switch, the field and the buttons are real controls.
 */

import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";

type Props = {
  brand?: string;
  portrait?: string;
  depth?: string;
  avatar?: string;
  photos?: { wheel?: string; cyclist?: string; dancer?: string; train?: string; studio?: string };
  accent?: string;
  turn?: number;
  pace?: number;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (which: "call" | "projects" | "start" | "plan" | "send") => void;
};

const DIR = "/design/websites/verso/";
const STATS = [
  { label: "Clients who return", to: 94, pre: "", suf: "%", note: ["For a second project,", "then a third"], icon: 0 },
  { label: "Years", to: 11, pre: "", suf: "", note: ["One studio,", "no account managers"], icon: 1 },
  { label: "Shipped", to: 163, pre: "", suf: "+", note: ["Brands, sites", "and products"], icon: 2 },
  { label: "Median lift", to: 38, pre: "+", suf: "%", note: ["In sign-ups after", "a relaunch"], icon: 3 },
] as const;
const SERVICES = [
  { title: "Brand identity", line: "A name, a mark, a typeface and the rules that hold them together.", tags: ["Naming", "Logo", "Guidelines"] },
  { title: "Websites that sell", line: "Marketing sites written to be read on a phone and built to convert.", tags: ["Design", "Build", "CMS"] },
  { title: "Product design", line: "Flows, screens and a system your own team can extend.", tags: ["UX", "UI", "System"] },
  { title: "Art direction", line: "Shoots and films, and the one look that ties a launch together.", tags: ["Photo", "Film", "Casting"] },
  { title: "Motion", line: "Logos that move, product films, the loop on your launch page.", tags: ["Idents", "Product film"] },
] as const;
const PLANS = [
  { chip: "Per project", price: "$18,500", note: ["Half up front, half on launch.", "No surprises in between."], list: ["A strategy sprint", "Home and four inner pages", "A design system", "Build and launch"], time: "5 to 7 weeks" },
  { chip: "Monthly", price: "$6,200", note: ["One seat, one request at a time.", "Pause or cancel any month."], list: ["Unlimited requests, in a queue", "48 hour turnarounds", "Design and build", "A shared board"], time: "48 hours a request" },
] as const;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* F = the photograph (premultiplied). D.r = nearness around 0.5 (the axis of the turn), D.g = 1 on the head, 0 on the
   shoulders. The head tilts a little about the base of the neck, every pixel is pulled sideways by its depth times the
   angle (two passes, so the pull uses the depth of where it lands), and the slopes are lit by a light that travels. */
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform float ang,pit,key,lx;
const float A=.7665;
void main(){
  float pin=texture2D(D,uv).g;
  vec2 pv=vec2(.5,.7);
  float ro=-ang*.022*pin;
  vec2 r=(uv-pv)*vec2(A,1.);
  r=vec2(r.x*cos(ro)-r.y*sin(ro),r.x*sin(ro)+r.y*cos(ro));
  vec2 p=pv+r/vec2(A,1.);
  float d0=texture2D(D,p).r-.5;
  vec2 q=p+vec2(d0*ang*.076,d0*pit*.03);
  float d1=texture2D(D,q).r-.5;
  float dm=mix(d0,d1,.6);
  q=p+vec2(dm*ang*.076,dm*pit*.03);
  vec4 c=texture2D(F,q);
  float e=.012;
  float dl=texture2D(D,q-vec2(e,0.)).r,dr=texture2D(D,q+vec2(e,0.)).r;
  float du=texture2D(D,q-vec2(0.,e)).r,dd=texture2D(D,q+vec2(0.,e)).r;
  vec3 n=normalize(vec3((dl-dr)*7.,(du-dd)*5.4,1.));
  float dif=max(dot(n,normalize(vec3(lx,-.45,.75))),0.);
  float lit=1.+(dr-dl)*ang*1.5;
  float hi=pow(dif,6.)*key;
  float band=exp(-pow((q.x+dm*.12-(.5+lx*.42))/.12,2.))*key;
  float rim=c.a*(1.-texture2D(F,q+vec2(sign(lx)*.004,-.001)).a);
  vec3 warm=vec3(1.,.74,.46);
  vec3 rgb=c.rgb*lit*(.84+.16*key)+c.rgb*warm*(hi*.8+band*.2)+c.a*warm*rim*key*.22;
  gl_FragColor=vec4(rgb,c.a);
}`;

const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
/** Where her face is, t seconds into the loop: 1 = to the camera, -1 = turned away. One loop is 6.4 s. */
const LOOP = 6.4;
function pose(t: number) {
  const x = ((t % LOOP) + LOOP) % LOOP;
  if (x < 1.1) return 1;
  if (x < 2.7) return 1 - 2 * easeIO((x - 1.1) / 1.6);
  if (x < 3.0) return -1;
  if (x < 5.7) return -1 + 2.08 * easeIO((x - 3.0) / 2.7);
  return 1.08 - 0.08 * easeIO((x - 5.7) / 0.7);
}
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* the small marks beside the labels and on the stat cards */
const Mark = ({ k }: { k: number }) => (
  <svg className="vrs-mark" viewBox="0 0 12 12" aria-hidden>
    {k % 4 === 0 ? <path d="M1 1h10v10H1z M4 4v4h4V4z" fillRule="evenodd" /> : k % 4 === 1 ? <path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" /> : k % 4 === 2 ? <path d="M4.5 0h3v4.5H12v3H7.5V12h-3V7.5H0v-3h4.5z" /> : <path d="M6 1l5 9H1z M6 5l-1.7 3h3.4z" fillRule="evenodd" />}
  </svg>
);
const Plus = () => (
  <span className="vrs-plus" aria-hidden>
    <svg viewBox="0 0 12 12"><path d="M6 2v8M2 6h8" /></svg>
  </span>
);
const Glyph = ({ k }: { k: number }) => (
  <svg className="vrs-glyph" viewBox="0 0 28 28" aria-hidden>
    {k === 0 ? <path d="M3 5l22 3-13 15-2-9z M10 14l15-6" /> : k === 1 ? <path d="M14 2v24M2 14h24M5.5 5.5l17 17M22.5 5.5l-17 17" /> : k === 2 ? <path d="M14 3l3 6 6-2-2 6 5 4-6 2 1 6-6-3-4 5-2-6-6 0 3-5-5-4 6-2-1-6 6 2z" /> : <path d="M3 10h6V4h10v6h6v8h-6v6H9v-6H3z" />}
  </svg>
);

export default function Verso({
  brand = "Verso",
  portrait = DIR + "portrait.webp",
  depth = DIR + "depth.webp",
  avatar = DIR + "avatar.webp",
  photos,
  accent = "#d83a16",
  turn = 12,
  pace = 1,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: Props) {
  const pics = { wheel: DIR + "wheel.webp", cyclist: DIR + "cyclist.webp", dancer: DIR + "dancer.webp", train: DIR + "train.webp", studio: DIR + "studio.webp", ...photos };
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [gl, setGl] = useState(false);
  const [open, setOpen] = useState(0);
  const [plan, setPlan] = useState(0);
  const [sent, setSent] = useState(false);
  const live = useRef({ turn, pace, tour, flow, sound });
  live.current = { turn, pace, tour, flow, sound };
  /* the last real touch, so the things that play by themselves wait their turn */
  const touched = useRef(-1e9);
  const audio = useRef<AudioContext | null>(null);

  const tick = (f = 1900) => {
    if (!live.current.sound || typeof document === "undefined" || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      if (ac.state === "suspended") void ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.04);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.045, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.06);
    } catch { /* no sound is fine */ }
  };
  const press = (which: "call" | "projects" | "start" | "plan" | "send") => { tick(1500); onCta?.(which); };
  const goTo = (name: string) => {
    const sc = scroller.current, el = root.current?.querySelector<HTMLElement>(`[data-sec="${name}"]`);
    if (!sc || !el) return;
    tick(1700);
    touched.current = performance.now();
    if (live.current.flow) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else sc.scrollTo({ top: el.offsetTop, behavior: "smooth" });
  };

  /* ---- the loop: her turn, the light, the tour, the things that play by themselves ---- */
  useEffect(() => {
    const el = root.current, sc = scroller.current, canvas = cv.current;
    if (!el || !sc || !canvas) return;
    const hero = el.querySelector<HTMLElement>(".vrs-hero")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;

    /* the photograph in WebGL */
    let ctx: WebGLRenderingContext | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(portrait), load(depth)]).then(([f, d]) => {
      if (dead) return;
      const k = Math.min(1, 1100 / f.naturalWidth);
      canvas.width = Math.round(f.naturalWidth * k); canvas.height = Math.round(f.naturalHeight * k);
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
      for (const n of ["ang", "pit", "key", "lx"]) U[n] = g.getUniformLocation(pr, n);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      draw();
      setGl(true);
      kick();
    }).catch(() => {});

    /* where the page is */
    const top = () => (live.current.flow ? Math.max(0, -el.getBoundingClientRect().top) : sc.scrollTop);
    const view = () => (live.current.flow ? window.innerHeight : sc.clientHeight);
    const phone = () => el.clientWidth < 700;

    /* her turn */
    const ptr = { x: 0, y: 0, on: false, at: -1e9 };
    let T = 0, ang = 0.2, pit = 0, steer = 0, key = 1, lxv = 0.5, was = 0.2, round = 0;
    const draw = () => {
      const still = reduced.matches;
      const a = still ? 1 : ang;
      key = still ? 1 : 0.16 + 0.84 * smooth(-0.4, 0.95, a);
      lxv = -0.85 + 1.4 * smooth(-1, 1, a);
      if (ctx) {
        ctx.viewport(0, 0, canvas.width, canvas.height);
        ctx.uniform1f(U.ang, a * (live.current.turn / 9)); ctx.uniform1f(U.pit, still ? 0 : pit); ctx.uniform1f(U.key, key); ctx.uniform1f(U.lx, lxv);
        ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
      }
      hero.style.setProperty("--key", key.toFixed(3));
      /* the streak on the name runs once, as she comes round */
      round += ((a > was + 0.0004 ? 1 : a < was - 0.0004 ? 0 : round) - round) * 0.12; was = a;
      hero.style.setProperty("--sw", smooth(-0.75, 1.02, a).toFixed(3));
      hero.style.setProperty("--so", still ? "0" : round.toFixed(3));
    };

    /* the tour: rests at the marked places, glides between them, returns */
    let stops: number[] = [0];
    const measure = () => {
      const u = el.clientWidth / (phone() ? 390 : 1440);
      const max = Math.max(0, (live.current.flow ? el.scrollHeight : sc.scrollHeight) - view());
      stops = Array.from(el.querySelectorAll<HTMLElement>("[data-rest]")).map((s) => {
        let y = 0;
        for (let n: HTMLElement | null = s; n && n !== sc && n !== el; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
        /* data-rest="phone": a rest only on the phone, where the section is too long for one screen */
        if (s.dataset.rest === "phone" && !phone()) return -1;
        const lift = Number((phone() ? s.dataset.restM : undefined) ?? s.dataset.rest ?? 0) * u;
        return Math.round(Math.min(max, Math.max(0, y + (lift || 0))));
      }).filter((y, i, a) => i === 0 || (y >= 0 && y > Math.max(...a.slice(0, i)) + 40));
      if (stops[stops.length - 1] < max - 40) stops.push(max);
    };
    const RESTS = [LOOP - 0.4, 3.0, 3.3, 3.8, 3.0, 3.6, 3.2];
    let at = 0, moving = false, clock = 0, from = 0, to = 0, dur = 1;
    const tourStep = (s: number, now: number) => {
      const L = live.current;
      if (!L.tour || L.flow || reduced.matches || stops.length < 2) return;
      if (now - touched.current < 8000) { moving = false; clock = 0; at = -1; return; }
      if (at === -1) {
        /* go on from where the visitor left the page */
        const y = sc.scrollTop, next = stops.findIndex((v) => v > y + 8);
        at = next === -1 ? stops.length - 1 : Math.max(0, next - 1);
        clock = 1e3;
      }
      clock += s;
      if (moving) {
        const t = Math.min(1, clock / dur);
        sc.scrollTop = from + (to - from) * easeIO(t);
        if (t >= 1) { moving = false; clock = 0; if (at === 0) T = 0; }
        return;
      }
      if (clock < (RESTS[at] ?? 3.2) / Math.max(0.5, L.pace)) return;
      at = at >= stops.length - 1 ? 0 : at + 1;
      from = sc.scrollTop; to = stops[at];
      dur = at === 0 ? 1.7 : Math.min(1.6, Math.max(1.1, Math.abs(to - from) / (view() * 0.75)));
      moving = true; clock = 0;
    };

    /* what plays by itself in the sections, only while they are on screen */
    const on = { services: false, plan: false };
    let svc = 0, pl = 0;
    const selfPlay = (s: number, now: number) => {
      if (now - touched.current < 6000) return;
      if (on.services) { svc += s; if (svc > 1.5) { svc = 0; setOpen((i) => (i + 1) % SERVICES.length); } } else svc = 0.9;
      if (on.plan) { pl += s; if (pl > 1.7) { pl = 0; setPlan((i) => 1 - i); } } else pl = 0.3;
    };

    let raf = 0, prev = 0, seen = true;
    const frame = (dt: number, now: number) => {
      const L = live.current, s = (dt / 1000) * Math.max(0.25, L.pace);
      const y = top(), h = hero.offsetHeight || 1;
      const heroSeen = y < h;
      if (heroSeen) {
        T += s;
        const want = now - ptr.at < 6000 && ptr.on ? 1 : 0;
        steer += (want - steer) * Math.min(1, s * 3.2);
        const auto = pose(T) + Math.sin(T * 1.3) * 0.03;
        const target = auto + (Math.max(-1.05, Math.min(1.05, -ptr.x * 1.25)) - auto) * steer;
        ang += (target - ang) * Math.min(1, s * 5.5);
        pit += ((Math.sin(T * 0.8) * 0.35 + ptr.y * steer * 0.9) - pit) * Math.min(1, s * 4);
        draw();
        hero.style.setProperty("--sc", Math.min(1, y / h).toFixed(3));
      }
      tourStep(s, now);
      selfPlay(s, now);
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop); else if (reduced.matches) draw(); };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.y = ((e.clientY - r.top) / r.height) * 2 - 1; ptr.on = true; ptr.at = performance.now();
    };
    const leave = () => { ptr.on = false; };
    const touch = () => { touched.current = performance.now(); };
    hero.addEventListener("pointermove", move); hero.addEventListener("pointerleave", leave);
    const TOUCH = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    TOUCH.forEach((n) => el.addEventListener(n, touch, { passive: true }));

    /* reveals, and what is live, read the scroller (or the window when it is the page) */
    const ioRoot = live.current.flow ? null : sc;
    const count = (card: HTMLElement) => {
      const out = card.querySelector<HTMLElement>("[data-to]");
      if (!out || reduced.matches) return;
      const to = Number(out.dataset.to), pre = out.dataset.pre ?? "", suf = out.dataset.suf ?? "", t0 = performance.now();
      const run = (now: number) => {
        if (dead) return;
        const t = Math.min(1, Math.max(0, (now - t0) / 1300)); // a frame's own time can be a little before t0: no figure below zero
        out.textContent = pre + Math.round(to * (1 - Math.pow(1 - t, 3))) + suf;
        if (t < 1) requestAnimationFrame(run);
      };
      requestAnimationFrame(run);
    };
    const sharpen = (fig: HTMLElement) => {
      const blur = fig.querySelector<SVGFEGaussianBlurElement>("feGaussianBlur"), img = fig.querySelector<HTMLElement>("img");
      if (!blur || !img || reduced.matches) return;
      const t0 = performance.now(), dir = Number(fig.dataset.dir ?? 1);
      img.style.filter = `url(#${fig.dataset.f})`; img.style.transition = "none";
      const run = (now: number) => {
        if (dead) return;
        const t = Math.min(1, Math.max(0, (now - t0) / 1100)), k = Math.pow(1 - t, 3);
        blur.setAttribute("stdDeviation", `${(k * 26).toFixed(2)} 0`);
        img.style.transform = `translate3d(${(-dir * k * 7).toFixed(3)}%,0,0) scale(1.1)`;
        if (t < 1) requestAnimationFrame(run);
        else { img.style.filter = ""; img.style.transform = ""; img.style.transition = ""; }
      };
      requestAnimationFrame(run);
    };
    let rv: IntersectionObserver | null = null, lv: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      if (!reduced.matches) {
        el.setAttribute("data-arm", "");
        rv = new IntersectionObserver((es) => {
          for (const e of es) {
            if (!e.isIntersecting) continue;
            const t = e.target as HTMLElement;
            t.setAttribute("data-in", "");
            if (t.hasAttribute("data-count")) count(t);
            if (t.hasAttribute("data-f")) sharpen(t);
            rv?.unobserve(t);
          }
        }, { root: ioRoot, threshold: 0.18 });
        el.querySelectorAll("[data-rv]").forEach((n) => rv!.observe(n));
      }
      lv = new IntersectionObserver((es) => {
        for (const e of es) {
          const t = e.target as HTMLElement, name = t.dataset.live as "services" | "plan" | "run";
          if (name === "run") t.toggleAttribute("data-on", e.isIntersecting);
          else on[name] = e.isIntersecting;
        }
      }, { root: ioRoot, threshold: 0.45 });
      el.querySelectorAll("[data-live]").forEach((n) => lv!.observe(n));
    }

    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.querySelectorAll("section").forEach((s) => ro.observe(s));
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect(); rv?.disconnect(); lv?.disconnect(); ro.disconnect();
      el.removeAttribute("data-arm");
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave);
      TOUCH.forEach((n) => el.removeEventListener(n, touch));
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [portrait, depth, flow]);

  /* a project photograph under the pointer: it slides along its own motion */
  const slide = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (sent) return;
    press("send");
    setSent(true);
    /* demo: the form comes back after a moment, so the next visitor can try it. Remove in a real site. */
    window.setTimeout(() => setSent(false), 2400);
  };

  const P = PLANS[plan];
  const word = brand.toUpperCase();
  const projects = [
    { name: "KILN", kind: "identity", src: pics.wheel, cls: "vrs-p1", dir: 1, alt: "Hands shaping clay on a spinning wheel" },
    { name: "LAPWING", kind: "campaign", src: pics.cyclist, cls: "vrs-p2", dir: 1, alt: "A track cyclist panned at speed, the boards streaked" },
    { name: "ORBITAL", kind: "brand film", src: pics.dancer, cls: "vrs-p3", dir: -1, alt: "A dancer spinning, her skirt a blurred disc" },
    { name: "NIGHTLINE", kind: "launch site", src: pics.train, cls: "vrs-p4", dir: -1, alt: "A train rushing through a station as streaks of light, one figure standing still" },
  ];

  return (
    <div ref={root} className={`vrs-root${flow ? " vrs-flow" : ""}`} style={{ "--vrs-red": accent } as CSSProperties}>
      <style>{css}</style>
      <div ref={scroller} className="vrs-scroll" data-design-scroll>
        {/* ---------------------------------------------------------------- hero */}
        <section className="vrs-hero" data-rest="0" aria-label={`${brand}, a design studio`}>
          <div className="vrs-bg" aria-hidden />
          <div className="vrs-leak" aria-hidden />
          <div className="vrs-word" aria-hidden>{word}</div>
          <div className="vrs-rules" aria-hidden><i /><i /><i /><i /><i /></div>
          <div className="vrs-fig">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={portrait} alt="A woman in red-orange light, turning her face to the camera" className="vrs-still" data-gone={gl ? "" : undefined} />
            <canvas ref={cv} className="vrs-cv" data-on={gl ? "" : undefined} aria-hidden />
          </div>
          <div className="vrs-glare" aria-hidden />
          <div className="vrs-shade" aria-hidden />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <svg key={i} className={`vrs-spark vrs-spark${i}`} viewBox="0 0 12 12" aria-hidden><path d="M6 0l1.1 4.9L12 6 7.1 7.1 6 12 4.9 7.1 0 6l4.9-1.1z" /></svg>
          ))}
          <header className="vrs-nav">
            <span className="vrs-logo">{word}<sup>®</sup></span>
            <nav aria-label="Sections">
              <button type="button" onClick={() => goTo("why")}>About</button>
              <button type="button" onClick={() => goTo("work")}>Projects</button>
              <button type="button" onClick={() => goTo("start")}>Contact</button>
            </nav>
            <button type="button" className="vrs-burger" aria-label="Menu" onClick={() => goTo("services")}><i /><i /></button>
          </header>
          <div className="vrs-copy">
            <p className="vrs-shout">Fewer things. Better made.</p>
            <p className="vrs-mono">{brand} is an independent studio for brands, websites and products that have to be noticed first and trusted after.</p>
            <div className="vrs-cta">
              <button type="button" className="vrs-pill" onClick={() => press("call")}>Book a call<Plus /></button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="vrs-ava" src={avatar} alt="" />
            </div>
          </div>
          <button type="button" className="vrs-tile" onClick={() => { press("projects"); goTo("work"); }}>
            <svg className="vrs-arrow" viewBox="0 0 14 14" aria-hidden><path d="M3 11L11 3M5 3h6v6" /></svg>
            <span className="vrs-chip">163+</span>
            <span className="vrs-tilel">All projects</span>
          </button>
          <div className="vrs-stripes" aria-hidden />
        </section>

        {/* ---------------------------------------------------------------- why */}
        <section className="vrs-sec vrs-pale vrs-why" data-sec="why" data-rest="0">
          <div className="vrs-rules" aria-hidden><i /><i /><i /><i /><i /></div>
          <div className="vrs-grid">
            <span className="vrs-tag" data-rv><b />01<em>Why {brand}</em></span>
            <h2 className="vrs-h vrs-why-h" data-rv>
              <span>Work that</span><span>turns heads.</span><span className="vrs-dim">Then earns</span><span className="vrs-dim">its keep.</span>
            </h2>
            <p className="vrs-lede vrs-why-p" data-rv><svg className="vrs-star" viewBox="0 0 12 12" aria-hidden><path d="M6 0l1.1 4.9L12 6 7.1 7.1 6 12 4.9 7.1 0 6l4.9-1.1z" /></svg>Strategy, design and build under one roof, so what you launch is seen first and trusted after.</p>
            <div className="vrs-stats">
              {STATS.map((s, i) => (
                <article key={s.label} className="vrs-stat" data-rv data-count style={{ "--i": i } as CSSProperties}>
                  <p className="vrs-stat-l"><Mark k={0} />{s.label}</p>
                  <p className="vrs-stat-n" data-to={s.to} data-pre={s.pre} data-suf={s.suf}>{s.pre}{s.to}{s.suf}</p>
                  <div className="vrs-stat-f"><p>{s.note[0]}<br />{s.note[1]}</p><Glyph k={s.icon} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- projects */}
        <section className="vrs-sec vrs-pale vrs-work" data-sec="work" data-rest="0" data-rest-m="0">
          <div className="vrs-rules" aria-hidden><i /><i /><i /><i /><i /></div>
          <div className="vrs-grid">
            <span className="vrs-tag" data-rv><b />02<em>Selected work</em></span>
            <h2 className="vrs-h vrs-work-h" data-rv><span>Recent</span><span className="vrs-dim">projects.</span></h2>
            <div className="vrs-work-side" data-rv>
              <p className="vrs-years">Four of 163</p>
              <p className="vrs-lede">A few we can show. Each one started with a question the client could not answer alone.</p>
              <button type="button" className="vrs-bar" onClick={() => press("projects")}>All projects<Plus /></button>
            </div>
            {projects.map((p, i) => (
              <figure key={p.name} className={`vrs-proj ${p.cls}`} data-rv data-f={`${uid}f${i}`} data-dir={p.dir} onPointerMove={slide} onPointerLeave={(e) => e.currentTarget.style.setProperty("--px", "0")} data-rest={i === 2 ? "phone" : undefined} data-rest-m={i === 2 ? "-120" : undefined}>
                <figcaption><Mark k={i + 2} /><b>{p.name}</b><span>/ {p.kind}</span></figcaption>
                <div className="vrs-proj-pic">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </div>
                <svg width="0" height="0" aria-hidden className="vrs-defs"><filter id={`${uid}f${i}`} x="-20%" y="0" width="140%" height="100%"><feGaussianBlur stdDeviation="0 0" /></filter></svg>
              </figure>
            ))}
            <p className="vrs-more" data-rv><span>159 more<br /> in the archive</span><svg className="vrs-arrow" viewBox="0 0 14 14" aria-hidden><path d="M3 11L11 3M5 3h6v6" /></svg></p>
          </div>
        </section>

        {/* ---------------------------------------------------------------- services */}
        <section className="vrs-sec vrs-dark vrs-svc" data-sec="services" data-rest="0">
          <div className="vrs-band" aria-hidden />
          <div className="vrs-rules" aria-hidden><i /><i /><i /><i /><i /></div>
          <div className="vrs-grid">
            <span className="vrs-tag" data-rv><b />03<em>What we do</em></span>
            <h2 className="vrs-h vrs-svc-h" data-rv><span>Five things</span><span>we do well.</span><span className="vrs-dim">Nothing else.</span></h2>
            <p className="vrs-lede vrs-svc-p" data-rv><svg className="vrs-star" viewBox="0 0 12 12" aria-hidden><path d="M6 0l1.1 4.9L12 6 7.1 7.1 6 12 4.9 7.1 0 6l4.9-1.1z" /></svg>Small on purpose. One team from the first call to the last pixel.</p>
            <ul className="vrs-rows" data-live="services">
              {SERVICES.map((s, i) => (
                <li key={s.title} className="vrs-row" data-open={open === i ? "" : undefined} data-rv style={{ "--i": i } as CSSProperties}>
                  <button type="button" aria-expanded={open === i} onClick={() => { tick(open === i ? 1300 : 2100); setOpen(i); }}>
                    <span className="vrs-no"><Mark k={i} />00{i + 1}</span>
                    <span className="vrs-dots" aria-hidden />
                    <span className="vrs-row-t">{s.title}</span>
                    <span className="vrs-x" aria-hidden><svg viewBox="0 0 12 12"><path d="M6 2v8M2 6h8" /></svg></span>
                  </button>
                  <div className="vrs-row-b"><div><p>{s.line}</p><span>{s.tags.map((t) => <i key={t}>{t}</i>)}</span></div></div>
                </li>
              ))}
            </ul>
            <div className="vrs-wide" data-rv data-live="run" data-rest="-240" data-rest-m="-150">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={pics.studio} alt="The studio at night, people moving through it as blurs" loading="lazy" />
              <div className="vrs-run" aria-hidden>
                <div>{[0, 1].map((k) => <span key={k}>Seen first. Trusted after. <i>✦</i> Fewer things. Better made. <i>✦</i> </span>)}</div>
              </div>
              <button type="button" className="vrs-pill" onClick={() => { press("start"); goTo("start"); }}>Start a project<Plus /></button>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- plan */}
        <section className="vrs-sec vrs-pale vrs-plan" data-sec="plan" data-rest="-70" data-rest-m="0">
          <div className="vrs-band" aria-hidden />
          <div className="vrs-rules" aria-hidden><i /><i /><i /><i /><i /></div>
          <div className="vrs-grid">
            <span className="vrs-tag" data-rv><b />04<em>Price</em></span>
            <h2 className="vrs-h vrs-plan-h" data-rv><span>One</span><span className="vrs-dim">plan.</span></h2>
            <div className="vrs-plan-side" data-rv>
              <p className="vrs-lede">One price for a whole project, or a monthly seat when the work never stops. Change or pause any time.</p>
              <div className="vrs-switch" role="group" aria-label="Billing" data-m={plan ? "" : undefined}>
                <i aria-hidden />
                <button type="button" aria-pressed={plan === 0} onClick={() => { tick(1700); setPlan(0); }}>per project</button>
                <button type="button" aria-pressed={plan === 1} onClick={() => { tick(2000); setPlan(1); }}>monthly</button>
              </div>
            </div>
            <div className="vrs-price" data-rv data-live="plan">
              <span className="vrs-dash">{P.chip}</span>
              <p className="vrs-amt" key={plan}><b>{P.price}</b>{plan ? <small>/ month</small> : null}</p>
              <p className="vrs-price-n">{P.note[0]}<br />{P.note[1]}</p>
              <button type="button" className="vrs-pill" onClick={() => press("plan")}>Get in touch<Plus /></button>
            </div>
            <div className="vrs-incl" data-rv style={{ "--i": 1 } as CSSProperties}>
              <p className="vrs-incl-t">What is included</p>
              <ul key={plan}>{P.list.map((l, i) => <li key={l} style={{ "--i": i } as CSSProperties}>{l}</li>)}</ul>
              <p className="vrs-incl-f"><span>Delivery time</span><b key={plan}>{P.time}</b></p>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------------------- closing */}
        <section className="vrs-sec vrs-end" data-sec="start">
          <div className="vrs-band" aria-hidden />
          <div className="vrs-rules" aria-hidden><i /><i /><i /><i /><i /></div>
          <div className="vrs-grid">
            <span className="vrs-tag" data-rv><b />05<em>Start</em></span>
            <h2 className="vrs-h vrs-end-h" data-rv><span>Ready to</span><span>turn some</span><span className="vrs-dim">heads?</span></h2>
            <p className="vrs-mono vrs-end-p" data-rv>Tell us what you are making. A real person answers within one working day.</p>
            <form className="vrs-form" onSubmit={submit} data-rv data-sent={sent ? "" : undefined}>
              <label htmlFor={`${uid}mail`}>Your email</label>
              <div className="vrs-field">
                <input id={`${uid}mail`} type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" />
                <button type="submit" className="vrs-pill">{sent ? "Sent" : "Send it"}<Plus /></button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="vrs-ava" src={avatar} alt="" loading="lazy" />
              </div>
              <p className="vrs-form-n" role="status">{sent ? "Thanks. We will write back within a day." : "No decks, no forms to fill. Just a reply."}</p>
            </form>
            <footer className="vrs-foot">
              <span>© 2026 {brand} Studio</span><span>Lisbon and remote</span>
              <span className="vrs-foot-l"><button type="button" onClick={() => goTo("work")}>Index</button><button type="button" onClick={() => goTo("services")}>Services</button><button type="button" onClick={() => goTo("plan")}>Price</button></span>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}

/* Every length is written in "u": one pixel of the 1440-wide design (and, under 700px, one pixel of a 390-wide
   phone), so the whole page scales with its container. `12u` below becomes calc(12*var(--u)). */
const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap");
.vrs-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;background:var(--vrs-red);color:#fff;font-family:"Inter Tight","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;
  --vrs-ink:#0b0c10;--vrs-pale:#efefee;--vrs-mono:"JetBrains Mono",ui-monospace,"SF Mono",Menlo,monospace}
.vrs-root,.vrs-root *,.vrs-root *::before,.vrs-root *::after{box-sizing:border-box}
:where(.vrs-root) button{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;margin:0;text-align:center;text-transform:none;appearance:none;-webkit-appearance:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
:where(.vrs-root) input{font:inherit;letter-spacing:inherit;color:inherit;background:none;border:0;border-radius:0;padding:0;margin:0;appearance:none;-webkit-appearance:none}
:where(.vrs-root) :is(img,canvas,svg){display:block;max-width:none}
:where(.vrs-root) :is(sup,sub){position:static;top:auto;bottom:auto;line-height:0}
:where(.vrs-root) :is(b,strong){font-weight:700}
.vrs-root button:focus-visible,.vrs-root input:focus-visible{outline:2u solid currentColor;outline-offset:3u}
:where(.vrs-root) :is(p,h2,ul,li,figure,figcaption,form,label,footer,header,nav,section,article){margin:0;padding:0;list-style:none}
:where(.vrs-root) h2{font-size:inherit;font-weight:inherit}
.vrs-scroll{--u:.06944cqi;font-size:15u;line-height:1.21;position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.vrs-scroll::-webkit-scrollbar{display:none}
.vrs-scroll>.vrs-hero{height:100%;min-height:640px}
.vrs-flow.vrs-root{height:auto;overflow:visible}
.vrs-flow .vrs-scroll{position:static;overflow:visible}
.vrs-flow .vrs-scroll>.vrs-hero{height:100svh}

/* ---------- hero ---------- */
.vrs-hero{position:relative;overflow:hidden;background:var(--vrs-red);--key:1;--sw:1;--so:0;--sc:0}
.vrs-bg{position:absolute;inset:0;background:
  linear-gradient(90deg,rgba(90,10,0,.34) 0%,transparent 16%,transparent 78%,rgba(110,14,0,.3) 90%,rgba(60,6,0,.18) 100%),
  radial-gradient(120% 95% at 50% 34%,color-mix(in srgb,var(--vrs-red) 78%,#ffb26b) 0%,var(--vrs-red) 46%,color-mix(in srgb,var(--vrs-red) 72%,#3a0500) 100%)}
.vrs-bg::after{content:"";position:absolute;inset:0;opacity:.5;mix-blend-mode:overlay;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.vrs-leak{position:absolute;inset:-10% -10% -10% -10%;opacity:calc(.25 + var(--key)*.75);transform:translate3d(calc((var(--key) - .6)*40u),0,0);
  background:linear-gradient(118deg,transparent 0 8%,rgba(255,196,128,.2) 14%,transparent 21%,transparent 25%,rgba(255,170,96,.13) 30%,transparent 37%),linear-gradient(64deg,transparent 0 70%,rgba(255,150,80,.14) 78%,transparent 86%);filter:blur(14u)}
.vrs-word{position:absolute;left:0;right:0;top:22u;text-align:center;font-weight:800;font-size:366u;line-height:.8;letter-spacing:-.035em;text-indent:-.035em;white-space:nowrap;color:transparent;
  background:linear-gradient(100deg,rgba(255,226,180,0) 0 34%,rgba(255,232,196,calc(var(--so)*.85)) 50%,rgba(255,226,180,0) 66% 100%) no-repeat,linear-gradient(rgba(255,160,96,.42),rgba(255,160,96,.42));background-size:60% 100%,100% 100%;background-position:calc(-80% + var(--sw)*260%) 0,0 0;
  -webkit-background-clip:text;background-clip:text;transform:translate3d(0,calc(var(--sc)*-70u),0);user-select:none}
.vrs-rules{position:absolute;inset:0;pointer-events:none}
.vrs-rules i{position:absolute;top:0;bottom:0;width:1px;background:rgba(255,255,255,.1)}
.vrs-rules i:nth-child(1){left:140u}.vrs-rules i:nth-child(2){left:430u}.vrs-rules i:nth-child(3){left:720u}.vrs-rules i:nth-child(4){left:1010u}.vrs-rules i:nth-child(5){left:1300u}
.vrs-fig{position:absolute;left:51%;bottom:0;height:93%;aspect-ratio:1024/1336;transform:translate3d(-50%,calc(var(--sc)*9%),0);-webkit-mask-image:linear-gradient(90deg,transparent 1%,#000 17%,#000 83%,transparent 99%);mask-image:linear-gradient(90deg,transparent 1%,#000 17%,#000 83%,transparent 99%)}
.vrs-still,.vrs-cv{position:absolute;inset:0;width:100%;height:100%;display:block}
.vrs-cv{opacity:0;transition:opacity .35s ease}
.vrs-cv[data-on]{opacity:1}
.vrs-still[data-gone]{opacity:0;transition:opacity .2s ease .35s}
.vrs-glare{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:calc(.12 + var(--key)*.88);
  background:radial-gradient(46% 62% at -4% 16%,rgba(255,232,196,.9) 0%,rgba(255,170,90,.42) 30%,rgba(255,120,40,0) 70%),radial-gradient(30% 36% at 33% 30%,rgba(255,190,130,.22),rgba(255,160,90,0) 70%)}
.vrs-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(40,4,0,0) 62%,rgba(60,6,0,.34) 100%),rgba(20,2,0,calc(var(--sc)*.4))}
.vrs-spark{position:absolute;width:10u;height:10u;fill:#ffb37a;margin:-5u 0 0 -5u;animation:vrs-twinkle 3.6s ease-in-out infinite}
.vrs-spark0{left:140u;top:27%}.vrs-spark1{left:430u;top:14.5%;animation-delay:-1.1s}.vrs-spark2{left:1010u;top:14.5%;animation-delay:-2.3s}
.vrs-spark3{left:1300u;top:27%;animation-delay:-.6s}.vrs-spark4{left:140u;top:47%;animation-delay:-2.9s}.vrs-spark5{left:1010u;top:47%;animation-delay:-1.7s}
@keyframes vrs-twinkle{0%,100%{transform:scale(.55) rotate(0deg);opacity:.45}50%{transform:scale(1.25) rotate(45deg);opacity:1}}
.vrs-nav{position:absolute;left:0;right:0;top:0;height:50u;z-index:3}
.vrs-logo{position:absolute;left:140u;top:13u;font-weight:800;font-size:21u;letter-spacing:-.04em;line-height:1}
.vrs-logo sup{font-size:.42em;vertical-align:.9em;margin-left:1u;font-weight:600}
.vrs-nav nav button{position:absolute;top:16u;font-family:var(--vrs-mono);font-size:11.5u;letter-spacing:.04em;text-transform:uppercase;line-height:1.4;opacity:.92;transition:opacity .2s}
.vrs-nav nav button:hover{opacity:1;text-decoration:underline;text-underline-offset:4u}
.vrs-nav nav button:nth-child(1){left:430u}.vrs-nav nav button:nth-child(2){left:720u}.vrs-nav nav button:nth-child(3){left:1010u}
.vrs-burger{position:absolute;right:140u;top:13u;width:34u;height:24u}
.vrs-burger i{position:absolute;left:0;right:0;height:1.5u;background:#fff;top:8u;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.vrs-burger i+i{top:15u}
.vrs-burger:hover i{transform:translateX(-4u)}.vrs-burger:hover i+i{transform:translateX(4u)}
.vrs-copy{position:absolute;left:140u;width:290u;top:47.2%;z-index:2}
.vrs-shout{font-weight:700;font-size:13.5u;letter-spacing:-.01em;text-transform:uppercase;text-align:right}
.vrs-mono{font-family:var(--vrs-mono);font-size:11.5u;line-height:1.52;letter-spacing:-.01em}
.vrs-copy .vrs-mono{margin-top:16u;text-align:justify;text-wrap:pretty}
.vrs-cta{position:relative;margin-top:62u;height:56u;display:flex;align-items:center}
.vrs-pill{position:relative;display:inline-flex;align-items:center;justify-content:center;gap:14u;height:56u;padding:0 30u 0 34u;border-radius:99u;background:#fff;color:var(--vrs-ink);font-weight:700;font-size:13u;letter-spacing:-.005em;text-transform:uppercase;white-space:nowrap;transition:transform .22s cubic-bezier(.3,1.4,.5,1)}
.vrs-pill:hover{transform:scale(1.025)}.vrs-pill:active{transform:scale(.97)}
.vrs-plus{display:grid;place-items:center;width:22u;height:22u;border-radius:50%;background:var(--vrs-ink);transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.vrs-plus svg{width:10u;height:10u;stroke:#fff;stroke-width:1.6;fill:none;stroke-linecap:round}
.vrs-pill:hover .vrs-plus,.vrs-bar:hover .vrs-plus{transform:rotate(90deg)}
.vrs-cta .vrs-pill{width:250u}
.vrs-ava{width:56u;height:56u;border-radius:50%;object-fit:cover;margin-left:-10u;border:2u solid var(--vrs-red);position:relative;display:block}
.vrs-tile{position:absolute;left:1010u;width:290u;top:47.2%;height:205u;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);z-index:2;text-align:right;transition:background-color .25s}
.vrs-tile:hover{background:rgba(255,255,255,.13)}
.vrs-tile .vrs-arrow{position:absolute;right:14u;top:14u;width:13u;height:13u;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.vrs-tile:hover .vrs-arrow{transform:translate(2u,-2u)}
.vrs-arrow{stroke:currentColor;stroke-width:1.4;fill:none}
.vrs-chip{position:absolute;right:10u;bottom:38u;font-family:var(--vrs-mono);font-size:11u;font-weight:500;background:var(--vrs-ink);padding:5u 8u;border-radius:5u}
.vrs-tilel{position:absolute;right:10u;bottom:12u;font-weight:600;font-size:11.5u;text-transform:uppercase}
.vrs-stripes{position:absolute;left:0;right:0;bottom:0;height:62u;z-index:2;background:linear-gradient(180deg,var(--vrs-pale) 0 2u,var(--vrs-red) 2u 12u,var(--vrs-pale) 12u 16u,var(--vrs-red) 16u 25u,var(--vrs-pale) 25u 31u,var(--vrs-red) 31u 39u,var(--vrs-pale) 39u 47u,var(--vrs-red) 47u 53u,var(--vrs-pale) 53u 62u)}

/* ---------- sections ---------- */
.vrs-sec{position:relative;overflow:hidden}
.vrs-pale{background:var(--vrs-pale);color:var(--vrs-ink)}
.vrs-dark{background:var(--vrs-ink);color:#fff}
.vrs-end{background:var(--vrs-red);color:#fff}
.vrs-pale .vrs-rules i{background:rgba(11,12,16,.07)}
.vrs-dark .vrs-rules i{background:rgba(255,255,255,.06)}
.vrs-grid{position:relative;display:grid;grid-template-columns:repeat(4,290u);margin:0 140u;align-items:start}
.vrs-band{height:62u;background:linear-gradient(180deg,var(--b2) 0 10u,var(--b1) 10u 18u,var(--b2) 18u 26u,var(--b1) 26u 34u,var(--b2) 34u 40u,var(--b1) 40u 49u,var(--b2) 49u 53u,var(--b1) 53u 60u,var(--b2) 60u 62u)}
.vrs-svc .vrs-band{--b1:var(--vrs-ink);--b2:var(--vrs-pale)}
.vrs-plan .vrs-band{--b1:var(--vrs-pale);--b2:var(--vrs-ink)}
.vrs-end .vrs-band{--b1:var(--vrs-red);--b2:var(--vrs-pale)}
.vrs-tag{grid-column:1;justify-self:start;display:inline-flex;align-items:center;gap:7u;height:24u;padding:0 9u 0 8u;border-radius:5u;background:rgba(11,12,16,.06);font-family:var(--vrs-mono);font-size:10.5u;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap}
.vrs-tag b{width:6u;height:6u;border-radius:50%;background:var(--vrs-red)}
.vrs-tag em{font-style:normal;margin-left:5u}
.vrs-dark .vrs-tag{background:rgba(255,255,255,.08)}
.vrs-end .vrs-tag{background:rgba(60,6,0,.22)}.vrs-end .vrs-tag b{background:#fff}
.vrs-h{font-weight:700;font-size:84u;line-height:.9;letter-spacing:-.048em;text-transform:uppercase}
.vrs-h span{display:block;white-space:nowrap}
.vrs-dim{color:#5e5e5e}
.vrs-dark .vrs-dim{color:#8c8c8c}
.vrs-end .vrs-dim{color:rgba(255,255,255,.58)}
.vrs-lede{font-size:15u;line-height:1.42;color:#5b5b5b;letter-spacing:-.005em;text-wrap:pretty;position:relative}
.vrs-dark .vrs-lede{color:#9c9c9c}
.vrs-star{position:absolute;left:-180u;top:26u;width:10u;height:10u;fill:#b9b9b9;overflow:visible}
.vrs-lede:has(.vrs-star)::before{content:"";position:absolute;left:-168u;width:150u;top:31u;height:1px;background:currentColor;opacity:.3}
.vrs-mark{width:10u;height:10u;fill:var(--vrs-red);flex:none}
.vrs-tag,.vrs-chip,.vrs-stat-l,.vrs-years,.vrs-proj figcaption,.vrs-no,.vrs-row-t,.vrs-row-b i,.vrs-dash,.vrs-amt small,.vrs-incl-t,.vrs-form label,.vrs-form-n,.vrs-foot,.vrs-foot button{line-height:1.32}

/* why */
.vrs-why{padding:104u 0 44u}
.vrs-why .vrs-tag{margin-top:8u}
.vrs-why-h{grid-column:2/5;grid-row:1}
.vrs-why-p{grid-column:3;grid-row:2;margin-top:26u;width:270u}
.vrs-stats{grid-column:1/5;grid-row:3;display:grid;grid-template-columns:repeat(4,290u);margin-top:56u;height:300u}
.vrs-stat{position:relative;width:278u;height:226u;background:#fff;padding:14u 16u 16u;display:flex;flex-direction:column;--cut:15u;
  clip-path:polygon(var(--cut) 0,calc(100% - var(--cut)) 0,100% var(--cut),100% calc(60% - 6u),calc(100% - 6u) 60%,100% calc(60% + 6u),100% 100%,0 100%,0 calc(60% + 6u),6u 60%,0 calc(60% - 6u),0 var(--cut))}
.vrs-stat:nth-child(even){margin-top:74u}
.vrs-stat-l{display:flex;align-items:center;gap:9u;font-family:var(--vrs-mono);font-size:10.5u;letter-spacing:.03em;text-transform:uppercase;color:#3c3c3c;padding-left:12u}
.vrs-stat-n{margin-top:auto;font-weight:700;font-size:46u;letter-spacing:-.045em;line-height:1;font-variant-numeric:tabular-nums}
.vrs-stat-f{margin-top:22u;padding-top:14u;border-top:1px solid rgba(11,12,16,.12);display:flex;justify-content:space-between;align-items:flex-end;font-family:var(--vrs-mono);font-size:10u;line-height:1.45;color:#6a6a6a}
.vrs-glyph{width:26u;height:26u;fill:none;stroke:#cfcfcf;stroke-width:1.6;stroke-linejoin:round}

/* projects */
.vrs-work{padding:26u 0 60u}
.vrs-work .vrs-tag{grid-row:1}
.vrs-work-h{grid-column:1/3;grid-row:2;margin-top:14u}
.vrs-work-side{grid-column:3/5;grid-row:1/3;display:grid;gap:14u}
.vrs-years{font-family:var(--vrs-mono);font-size:10.5u;font-weight:700;margin-top:6u}
.vrs-work-side .vrs-lede{width:470u;margin-top:16u}
.vrs-bar{display:flex;align-items:center;justify-content:center;gap:14u;width:100%;height:54u;border-radius:99u;background:var(--vrs-ink);color:#fff;font-weight:700;font-size:13u;text-transform:uppercase;transition:transform .22s cubic-bezier(.3,1.4,.5,1)}
.vrs-bar:hover{transform:scale(1.012)}.vrs-bar:active{transform:scale(.985)}
.vrs-bar .vrs-plus{background:#fff}.vrs-bar .vrs-plus svg{stroke:var(--vrs-ink)}
.vrs-proj{position:relative;--px:0}
.vrs-proj figcaption{display:flex;align-items:center;gap:9u;height:25u;padding:0 8u;background:rgba(11,12,16,.05);font-family:var(--vrs-mono);font-size:10.5u;letter-spacing:.02em;white-space:nowrap}
.vrs-proj figcaption b{font-weight:500}
.vrs-proj figcaption span{margin-left:auto;color:#4f4f4f}
.vrs-proj-pic{position:relative;overflow:hidden;background:#dcdcdb}
.vrs-proj-pic img{display:block;width:100%;height:100%;object-fit:cover;transform:translate3d(calc(var(--px)*-1.6%),0,0) scale(1.1);transition:transform .9s cubic-bezier(.2,.8,.2,1);will-change:transform}
.vrs-defs{position:absolute}
.vrs-p1{grid-column:1;grid-row:3;margin-top:44u}.vrs-p1 .vrs-proj-pic{height:290u}.vrs-p1 img{object-position:50% 50%}
.vrs-p2{grid-column:3/5;grid-row:3/5;margin-top:44u}.vrs-p2 .vrs-proj-pic{height:318u}
.vrs-p3{grid-column:2;grid-row:3/6;margin-top:150u}.vrs-p3 .vrs-proj-pic{height:372u}
.vrs-p4{grid-column:3/5;grid-row:5;margin-top:26u;align-self:end}.vrs-p4 .vrs-proj-pic{height:218u}.vrs-p4 img{object-position:50% 55%}
.vrs-more{grid-column:1;grid-row:4/6;align-self:end;font-family:var(--vrs-mono);font-size:11u;line-height:1.5;text-transform:uppercase;color:#4a4a4a;display:flex;align-items:flex-end;gap:10u;padding-bottom:4u}
.vrs-more .vrs-arrow{width:12u;height:12u;margin-bottom:3u}

/* services */
.vrs-svc{padding:0 0 72u}
.vrs-svc .vrs-grid{padding-top:66u}
.vrs-svc .vrs-tag{margin-top:8u}
.vrs-svc-h{grid-column:2/5;grid-row:1}
.vrs-svc-p{grid-column:3;grid-row:2;margin-top:24u;width:270u}
.vrs-rows{grid-column:1/5;grid-row:3;margin-top:44u;display:grid;gap:7u}
.vrs-row{background:#12141a;clip-path:polygon(0 0,calc(8.6% - 0u) 0,calc(8.6% + 8u) 6u,100% 6u,100% 100%,2.6% 100%,calc(2.6% - 8u) calc(100% - 6u),0 calc(100% - 6u));transition:background-color .3s}
.vrs-row[data-open]{background:#181b23}
.vrs-row>button{display:flex;align-items:center;width:100%;height:54u;padding:4u 14u 0 14u;text-align:left}
.vrs-no{display:inline-flex;align-items:center;gap:8u;height:24u;padding:0 9u;border:1px solid rgba(255,255,255,.16);border-radius:7u;font-family:var(--vrs-mono);font-size:10u;color:#cfcfcf}
.vrs-dots{flex:none;width:186u;margin:0 22u 0 6u;border-top:1px dotted rgba(255,255,255,.28)}
.vrs-row-t{font-family:var(--vrs-mono);font-size:16.5u;letter-spacing:-.01em}
.vrs-x{margin-left:auto;display:grid;place-items:center;width:28u;height:28u;border-radius:50%;border:1px solid rgba(255,255,255,.28);transition:transform .45s cubic-bezier(.3,1.4,.5,1),background-color .3s,border-color .3s}
.vrs-x svg{width:10u;height:10u;stroke:#fff;stroke-width:1.3;fill:none;stroke-linecap:round}
.vrs-row[data-open] .vrs-x{transform:rotate(135deg);background:var(--vrs-red);border-color:var(--vrs-red)}
.vrs-row-b{display:grid;grid-template-rows:0fr;transition:grid-template-rows .55s cubic-bezier(.3,1,.3,1)}
.vrs-row[data-open] .vrs-row-b{grid-template-rows:1fr}
.vrs-row-b>div{overflow:hidden;display:flex;align-items:center;justify-content:space-between;gap:20u;padding:0 14u 0 293u;opacity:0;transition:opacity .3s}
.vrs-row[data-open] .vrs-row-b>div{opacity:1;transition:opacity .45s .12s}
.vrs-row-b p{font-family:var(--vrs-mono);font-size:11.5u;line-height:1.5;color:#9a9da6;padding:2u 0 20u;max-width:520u}
.vrs-row-b span{display:flex;gap:6u;padding-bottom:18u}
.vrs-row-b i{font-style:normal;font-family:var(--vrs-mono);font-size:10u;text-transform:uppercase;letter-spacing:.03em;padding:5u 8u;border-radius:5u;background:rgba(255,255,255,.07);color:#d6d6d6;white-space:nowrap}
.vrs-wide{grid-column:1/5;grid-row:4;position:relative;margin-top:76u;height:420u;overflow:hidden;background:#17181c;
  clip-path:polygon(0 4%,1.4% 0,14% 0,15.4% 3.2%,98.6% 3.2%,100% 7%,100% 96%,98.6% 100%,5% 100%,3.6% 96.8%,0 96.8%)}
.vrs-wide>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:brightness(.8) contrast(1.05);transform:scale(1.06)}
.vrs-wide::after{content:"";position:absolute;inset:0;background:radial-gradient(70% 80% at 50% 50%,rgba(11,12,16,.1),rgba(11,12,16,.55))}
.vrs-run{position:absolute;left:0;right:0;top:36%;overflow:hidden;z-index:1;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent);mask-image:linear-gradient(90deg,transparent,#000 14%,#000 86%,transparent)}
.vrs-run>div{display:flex;width:max-content;animation:vrs-run 22s linear infinite;animation-play-state:paused}
.vrs-wide[data-on] .vrs-run>div{animation-play-state:running}
.vrs-run span{font-weight:700;font-size:68u;line-height:1.05;letter-spacing:-.045em;text-transform:uppercase;white-space:pre}
.vrs-run i{font-style:normal;color:var(--vrs-red);font-size:.6em;vertical-align:.18em;margin:0 .12em}
@keyframes vrs-run{to{transform:translate3d(-50%,0,0)}}
.vrs-wide .vrs-pill{position:absolute;left:50%;top:60%;margin-left:-124u;width:248u;z-index:1}

/* plan */
.vrs-plan{padding:0 0 78u}
.vrs-plan .vrs-grid{padding-top:54u}
.vrs-plan .vrs-tag{grid-row:1}
.vrs-plan-h{grid-column:1/3;grid-row:2;margin-top:14u}
.vrs-plan-side{grid-column:3/5;grid-row:1/3;padding-top:42u}
.vrs-plan-side .vrs-lede{width:480u}
.vrs-switch{position:relative;display:grid;grid-template-columns:1fr 1fr;width:290u;height:40u;margin-top:18u;border-radius:99u;background:#dadad9}
.vrs-switch i{position:absolute;left:0;top:0;width:50%;height:100%;border-radius:99u;background:var(--vrs-ink);transition:transform .5s cubic-bezier(.3,1.3,.4,1)}
.vrs-switch[data-m] i{transform:translateX(100%)}
.vrs-switch button{position:relative;font-weight:600;font-size:13u;color:var(--vrs-ink);transition:color .3s}
.vrs-switch button[aria-pressed="true"]{color:#fff}
.vrs-price{grid-column:1/3;grid-row:3;margin-top:54u;position:relative;height:300u;background:var(--vrs-red);color:#fff;padding:20u 20u 20u;display:flex;flex-direction:column;
  clip-path:polygon(0 12u,12u 0,calc(100% - 46u) 0,calc(100% - 38u) 12u,calc(100% - 8u) 12u,100% 20u,100% calc(100% - 14u),calc(100% - 14u) 100%,0 100%)}
.vrs-dash{align-self:flex-start;font-family:var(--vrs-mono);font-size:11u;padding:6u 12u;border:1px dashed rgba(255,255,255,.7);border-radius:99u}
.vrs-amt{margin-top:auto;display:flex;align-items:baseline;gap:10u;animation:vrs-up .5s cubic-bezier(.2,.9,.3,1) both}
.vrs-amt b{font-weight:700;font-size:50u;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}
.vrs-amt small{font-family:var(--vrs-mono);font-size:12u;opacity:.85}
.vrs-price-n{font-size:13.5u;line-height:1.35;margin:12u 0 20u;opacity:.95}
.vrs-price .vrs-pill{width:100%;height:52u}
.vrs-incl{grid-column:3/5;grid-row:3;margin-top:54u;height:300u;background:#fff;padding:22u 20u 18u;display:flex;flex-direction:column}
.vrs-incl-t{font-family:var(--vrs-mono);font-size:18.5u;letter-spacing:-.02em}
.vrs-incl ul{margin-top:16u;display:grid;gap:9u}
.vrs-incl li{position:relative;padding-left:20u;font-size:14u;color:#555;animation:vrs-up .5s cubic-bezier(.2,.9,.3,1) both;animation-delay:calc(var(--i)*60ms)}
.vrs-incl li::before{content:"";position:absolute;left:0;top:.62em;width:9u;height:1.5u;background:var(--vrs-red)}
.vrs-incl-f{margin-top:auto;padding-top:14u;border-top:1px dotted rgba(11,12,16,.3);display:flex;justify-content:space-between;font-size:13.5u}
.vrs-incl-f span{text-transform:uppercase;color:#555;font-weight:500}
.vrs-incl-f b{font-weight:500;animation:vrs-up .5s cubic-bezier(.2,.9,.3,1) both}
@keyframes vrs-up{from{opacity:0;transform:translate3d(0,10u,0)}to{opacity:1;transform:none}}

/* closing */
.vrs-end{padding:0 0 26u}
.vrs-end .vrs-rules i{background:rgba(255,255,255,.09)}
.vrs-end .vrs-grid{padding-top:58u}
.vrs-end .vrs-tag{margin-top:8u}
.vrs-end-h{grid-column:2/5;grid-row:1}
.vrs-end-p{grid-column:1;grid-row:2;margin-top:54u;width:250u}
.vrs-form{grid-column:3/5;grid-row:2;margin-top:48u}
.vrs-form label{display:block;font-family:var(--vrs-mono);font-size:11u;text-transform:uppercase;letter-spacing:.03em;opacity:.9}
.vrs-field{position:relative;display:flex;align-items:center;margin-top:10u;border-bottom:1px solid rgba(255,255,255,.55);padding-bottom:12u}
.vrs-field input{flex:1;min-width:0;height:56u;background:none;border:0;color:#fff;font:inherit;font-size:26u;font-weight:500;letter-spacing:-.03em;outline-offset:6u}
.vrs-field input::placeholder{color:rgba(255,255,255,.5);opacity:1}
.vrs-field .vrs-pill{width:170u;flex:none}
.vrs-form[data-sent] .vrs-plus{transform:rotate(225deg)}
.vrs-form-n{font-family:var(--vrs-mono);font-size:11u;margin-top:12u;opacity:.9}
.vrs-foot{grid-column:1/5;grid-row:3;margin-top:58u;padding-top:16u;border-top:1px solid rgba(255,255,255,.3);display:grid;grid-template-columns:repeat(4,290u);font-family:var(--vrs-mono);font-size:10.5u;text-transform:uppercase;letter-spacing:.03em}
.vrs-foot-l{grid-column:3/5;display:flex;gap:26u;justify-content:flex-end}
.vrs-foot-l button{text-transform:uppercase}
.vrs-foot-l button:hover{text-decoration:underline;text-underline-offset:4u}

/* ---------- reveals: the final state is the default; armed only once the observers run ---------- */
.vrs-root[data-arm] [data-rv]{transition:opacity .8s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.9,.25,1);transition-delay:calc(var(--i,0)*90ms)}
.vrs-root[data-arm] [data-rv]:not([data-in]){opacity:0;transform:translate3d(0,26u,0)}
.vrs-root[data-arm] .vrs-h[data-rv]:not([data-in]){opacity:1;transform:none}
.vrs-root[data-arm] .vrs-h[data-rv] span{transition:clip-path .9s cubic-bezier(.2,.8,.2,1),transform .9s cubic-bezier(.2,.9,.25,1);clip-path:inset(-10% 0 -10% 0)}
.vrs-root[data-arm] .vrs-h[data-rv] span:nth-child(2){transition-delay:80ms}.vrs-root[data-arm] .vrs-h[data-rv] span:nth-child(3){transition-delay:160ms}.vrs-root[data-arm] .vrs-h[data-rv] span:nth-child(4){transition-delay:240ms}
.vrs-root[data-arm] .vrs-h[data-rv]:not([data-in]) span{clip-path:inset(-10% 0 100% 0);transform:translate3d(0,40%,0)}
.vrs-root[data-arm] .vrs-proj[data-rv]:not([data-in]){transform:none}

/* ---------- the phone: one column, the portrait larger under the name ---------- */
@container (max-width:700px){
  .vrs-scroll{--u:.2564cqi}
  .vrs-rules i:nth-child(1){left:20u}.vrs-rules i:nth-child(2){left:136.6u}.vrs-rules i:nth-child(3){left:195u}.vrs-rules i:nth-child(4){left:253.3u}.vrs-rules i:nth-child(5){left:370u}
  .vrs-word{font-size:112u;top:94u}
  .vrs-fig{left:55%;height:81%}
  .vrs-logo{left:20u;top:18u;font-size:20u}
  .vrs-nav nav{display:none}
  .vrs-burger{right:20u;top:16u}
  .vrs-shade{background:linear-gradient(180deg,rgba(60,6,0,0) 50%,rgba(70,8,0,.72) 84%,rgba(70,8,0,.82) 100%),rgba(20,2,0,calc(var(--sc)*.4))}
  .vrs-copy{left:20u;right:20u;width:auto;top:auto;bottom:86u}
  .vrs-shout{text-align:left;font-size:14u}
  .vrs-copy .vrs-mono{margin-top:10u;font-size:12u;text-align:left}
  .vrs-cta{margin-top:22u}
  .vrs-cta .vrs-pill{width:auto;flex:1}
  .vrs-tile{display:none!important}
  .vrs-spark0{left:20u;top:13%}.vrs-spark1{left:136.6u;top:13%}.vrs-spark2{left:253.3u;top:13%}.vrs-spark3{left:370u;top:13%}.vrs-spark4{left:20u;top:31%}.vrs-spark5{left:370u;top:31%}
  .vrs-grid{grid-template-columns:1fr;margin:0 20u}
  .vrs-grid>*{grid-column:1!important;grid-row:auto!important}
  .vrs-h{font-size:51u}
  .vrs-lede{font-size:15.5u;width:auto!important}
  .vrs-star,.vrs-lede:has(.vrs-star)::before{display:none}
  .vrs-why{padding:56u 0 54u}
  .vrs-why-h,.vrs-svc-h,.vrs-end-h,.vrs-work-h,.vrs-plan-h{margin-top:22u}
  .vrs-why-p,.vrs-svc-p{margin-top:20u}
  .vrs-stats{grid-template-columns:1fr 1fr;gap:8u;height:auto;margin-top:34u}
  .vrs-stat{width:auto;height:178u;padding:12u 12u 12u}
  .vrs-stat:nth-child(even){margin-top:34u}
  .vrs-stat:nth-child(odd):not(:first-child){margin-top:-34u}
  .vrs-stat-l{font-size:9.5u;padding-left:10u;gap:7u}
  .vrs-stat-n{font-size:40u}
  .vrs-stat-f{margin-top:14u;padding-top:10u;font-size:9u}
  .vrs-glyph{width:20u;height:20u}
  .vrs-work{padding:20u 0 56u}
  .vrs-work-side{padding-top:0;margin-top:20u;gap:16u}
  .vrs-years{display:none}
  .vrs-work-side .vrs-lede{margin-top:0}
  .vrs-proj{margin-top:26u!important}
  .vrs-p1 .vrs-proj-pic{height:250u}.vrs-p2 .vrs-proj-pic{height:236u}.vrs-p3 .vrs-proj-pic{height:400u}.vrs-p4 .vrs-proj-pic{height:200u}
  .vrs-p3{width:78%}
  .vrs-more{margin-top:26u;justify-content:space-between}
  .vrs-more br{display:none}
  .vrs-svc{padding-bottom:58u}
  .vrs-svc .vrs-grid,.vrs-plan .vrs-grid,.vrs-end .vrs-grid{padding-top:44u}
  .vrs-rows{margin-top:30u!important}
  .vrs-row{clip-path:polygon(0 0,24% 0,calc(24% + 8u) 6u,100% 6u,100% 100%,7% 100%,calc(7% - 8u) calc(100% - 6u),0 calc(100% - 6u))}
  .vrs-row>button{padding:4u 12u 0 10u!important}
  .vrs-dots{width:14u;margin:0 10u 0 6u}
  .vrs-row-t{font-size:15u}
  .vrs-row-b>div{padding:0 12u 0 12u;flex-direction:column;align-items:flex-start;gap:0}
  .vrs-row-b p{padding:2u 0 12u!important}
  .vrs-wide{margin-top:44u;height:420u}
  .vrs-run{top:33%}
  .vrs-run span{font-size:46u}
  .vrs-wide .vrs-pill{top:58%}
  .vrs-plan{padding-bottom:54u}
  .vrs-plan-side{padding-top:0;margin-top:20u}
  .vrs-switch{width:100%;height:44u}
  .vrs-price,.vrs-incl{margin-top:26u;height:280u}
  .vrs-incl{margin-top:8u;height:250u}
  .vrs-end-p{margin-top:26u!important;width:auto;font-size:12.5u}
  .vrs-form{margin-top:36u}
  .vrs-field{flex-wrap:wrap;border-bottom:0;padding-bottom:0}
  .vrs-field input{flex:1 0 100%;border-bottom:1px solid rgba(255,255,255,.55);height:52u;font-size:24u;margin-bottom:16u}
  .vrs-field .vrs-pill{flex:1}
  .vrs-foot{margin-top:50u;grid-template-columns:1fr 1fr;gap:10u 0;font-size:10u}
  .vrs-foot>span:nth-child(2){text-align:right}
  .vrs-foot-l{grid-column:1/3;justify-content:flex-start;gap:22u}
}
@media (prefers-reduced-motion:reduce){
  .vrs-spark,.vrs-run>div,.vrs-amt,.vrs-incl li,.vrs-incl-f b{animation:none!important}
  .vrs-root *{transition-duration:.01ms!important}
}
`.replace(/(-?\d*\.?\d+)u\b/g, "calc($1*var(--u))");
