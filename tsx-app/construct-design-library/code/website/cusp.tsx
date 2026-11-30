"use client";
// Construct Design · cusp. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=cusp

/**
 * CUSP · website (a hero and a short scroll)
 *
 * A brand and product studio, in red light. The first screen is a rounded
 * red field with a hot glow high in the middle; one hand reaches down from
 * the upper left, another up from the lower right. They come toward each
 * other, hold a finger's width apart, and touch. At that instant a glare is
 * born at the fingertips: a white core, a bloom, a thin lens streak, light
 * running up the fingers, into the serif headline and over the whole field.
 * It settles, the hands part, and it begins again (about 8 s).
 *
 * Each hand is ONE photograph (a transparent cut-out) and a depth map, drawn
 * in a small WebGL shader: every pixel is pulled by its depth, so the hand
 * leans toward the pointer like a real one, and the slopes that face the
 * spark take its light. Without WebGL the photographs themselves move.
 *
 * Under the hero, five short sections on near black: a statement that comes
 * in line by line over a row of client names, a red dune in a rounded frame
 * and three tilted cards ("which one is you?"), four services with a
 * photograph each, three figures that count up, and a closing red scene
 * with a marble head and the last button.
 *
 * One file, React only, a little WebGL (no library). Typefaces from Google
 * Fonts (loaded in the CSS): Newsreader for the display lines, Inter for the
 * rest.
 *
 *   <Cusp />
 *   <Cusp flow tour={false} onCta={(which) => router.push("/" + which)} />
 *
 * Props
 *   brand      the name in the nav                               "Cusp"
 *   links      the three nav links                               ["Practice", "Work", "Notes"]
 *   cta        the light button (nav and closing)                "Start a project"
 *   headline   two lines                                         ["Every good idea is", "one touch from real"]
 *   sub        the small line under it                           "That last inch is our work."
 *   since      bottom left of the hero                           "Since 2017"
 *   place      bottom right of the hero                          "Lisbon, PT"
 *   tally      the count beside the client names (figure, two lines)   ["40+", "founding teams", "started with us"]
 *   thumbs     one photograph per service row                    four
 *   statement  the lines of section two                          four lines
 *   partners   the names in the row under it                     six names
 *   stages     the three cards: title (two lines) and a line     three
 *   services   the rows: a name and its short list               four
 *   figures    value, suffix, label, line                        three
 *   closing    the small line and the big one (the middle word
 *              of the big one is set in italic)                  ["Enough about us.", "What are you", "making?", ""]
 *   handA, depthA, handB, depthB   the two cut-outs and their depth maps
 *   dune, statue                   the two section photographs
 *   spark      the colour of the light                           "#fff1dc"
 *   pace       how fast the hero runs, 1 = one touch every 8 s   1
 *   tour       shows itself: scrolls down section by section and
 *              returns when nobody touches it                    true
 *   flow       for a real page: the document scrolls, not the box (see below)   false
 *   sound      a tiny tick when YOU make the hands touch         true
 *   onCta      called with "start" or "explore"
 *
 * Sizes and scrolling. By default it is a box: width 100%, height
 * var(--design-h, 100svh), never under 640px, and it scrolls INSIDE itself
 * (the element with data-design-scroll; a parent may close that with
 * --design-scroll: hidden, as a gallery card does). With `flow` it is a
 * normal page instead: the root grows to its content, the hero is 100svh,
 * the document scrolls, the tour is off and the reveals watch the viewport.
 * Responsive by container query: under 640px every section is recomposed as
 * one column (the hands come from the top and the bottom).
 *
 * The tour stops for 8 s on any wheel, touch, press or key, then goes on from
 * where you left the page. Everything pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame (the hands touching, the light on), no
 * tour, every section shown. Keyboard: the nav, the buttons, the fingertips
 * (a real button: Enter or Space makes them touch), the cards and the service
 * rows are all reachable.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Stage = { title: [string, string]; line: string };
type Service = { name: string; items: string[] };
type Figure = { value: number; suffix?: string; pad?: number; label: string; line: string };
type Props = {
  brand?: string;
  links?: [string, string, string];
  cta?: string;
  headline?: [string, string];
  sub?: string;
  since?: string;
  place?: string;
  tally?: [string, string, string];
  thumbs?: string[];
  statement?: string[];
  partners?: string[];
  stages?: [Stage, Stage, Stage];
  services?: Service[];
  figures?: Figure[];
  closing?: [string, string, string, string];
  handA?: string;
  depthA?: string;
  handB?: string;
  depthB?: string;
  dune?: string;
  statue?: string;
  spark?: string;
  pace?: number;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (which: "start" | "explore") => void;
};

const STATEMENT = ["We name it, draw it and build it,", "until the thing in your head", "and the thing in people’s hands", "are the same thing."];
const PARTNERS = ["Halvar", "okto", "Maison Perle", "FJELD", "brightwater", "Sundial"];
const STAGES: [Stage, Stage, Stage] = [
  { title: ["Just an idea,", "not yet a thing"], line: "A hunch, a deck, maybe a name. We give it a face and a first version people can touch." },
  { title: ["It works,", "now it grows"], line: "People are buying. Now it has to look like the company you are becoming." },
  { title: ["One sharp", "problem"], line: "You know exactly what is broken. You need a team that can step in on Monday." },
];
const SERVICES: Service[] = [
  { name: "Identity", items: ["Naming", "Marks and logos", "Guidelines", "Packaging"] },
  { name: "Websites", items: ["Design and build", "Web apps", "Conversion work", "Care plans"] },
  { name: "Product", items: ["Research", "Interface design", "Prototypes", "Design systems"] },
  { name: "Motion", items: ["Launch films", "Explainers", "Interface motion"] },
];
const THUMBS = ["identity", "web", "product", "motion"].map((n) => `/design/websites/cusp/svc-${n}.webp`);
const FIGURES: Figure[] = [
  { value: 9, pad: 2, suffix: "+", label: "Years at the table", line: "Long enough to have made every mistake once, and to know which shortcuts are real." },
  { value: 140, suffix: "+", label: "Things shipped", line: "Brands, sites, apps and films, from a first version to the platform a company runs on." },
  { value: 23, label: "Different trades", line: "Finance, food, health, music, freight. What we learn in one we carry into the next." },
];

/* the pictures' own geometry (fractions of each 3:2 cut-out): where the leading fingertip is, and which way the arm leaves */
const TIP_A = [0.878, 0.668], TIP_B = [0.098, 0.056];
const ARM_A = [-0.945, -0.326], ARM_B = [0.861, 0.508];
const LOOP = 8, TOUCH = 0.545, START = 0.36;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* F = the photograph (premultiplied), D = its depth (0.5 is the axis). Each pixel is pulled by its depth times the
   lean; then the slopes that face the spark (sp, in this picture's own coordinates) take its light. */
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform vec2 ang,sp;uniform float flare,pre;uniform vec3 tint;
void main(){
  float d0=texture2D(D,uv).r-.5;
  vec2 k=vec2(.055,.082);
  vec2 q=uv+d0*ang*k;
  float d1=texture2D(D,q).r-.5;
  q=uv+mix(d0,d1,.6)*ang*k;
  vec4 c=texture2D(F,q);
  float e=.011;
  float gx=texture2D(D,q+vec2(e,0.)).r-texture2D(D,q-vec2(e,0.)).r;
  float gy=texture2D(D,q+vec2(0.,e*1.5)).r-texture2D(D,q-vec2(0.,e*1.5)).r;
  vec2 L=(sp-q)*vec2(1.5,1.);float dist=length(L);vec2 l=L/max(dist,.0001);
  float facing=clamp(.5-dot(vec2(gx,gy),l)*11.,0.,1.7);
  float near=exp(-dist*dist/.035),far=exp(-dist*dist/.34);
  vec3 un=c.a>.02?c.rgb/c.a:vec3(0.);
  float skin=.25+un.r*1.35;
  vec3 rgb=c.rgb*(1.+gx*ang.x*2.2+gy*ang.y*1.4);
  vec3 warm=mix(vec3(1.,.4,.2),tint,near*near*.7);
  rgb+=c.a*skin*(warm*(near*.8*facing+far*.36*facing+near*.06)*flare+vec3(1.,.36,.2)*near*(.16+.5*facing)*pre);
  gl_FragColor=vec4(rgb,c.a);
}`;

const eio = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const eo = (x: number) => 1 - Math.pow(1 - x, 3);
const quint = (x: number) => (x < 0.5 ? 16 * x * x * x * x * x : 1 - Math.pow(-2 * x + 2, 5) / 2);
/* how close the fingertips are at each moment of the loop: 0 apart, 1 touching */
function closeness(u: number) {
  if (u < 0.46) return 0.9 * eio(u / 0.46);
  if (u < 0.52) return 0.9 + 0.025 * ((u - 0.46) / 0.06);
  if (u < TOUCH) return 0.925 + 0.075 * eo((u - 0.52) / (TOUCH - 0.52));
  if (u < 0.72) return 1;
  return 1 - eio((u - 0.72) / 0.28);
}
const hex = (h: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(h.trim());
  const n = m ? parseInt(m[1], 16) : 0xfff1dc;
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const pad = (n: number, w = 0) => String(n).padStart(w, "0");

type Hand = { draw: (ax: number, ay: number, sx: number, sy: number, flare: number, pre: number, tint: [number, number, number]) => void; lose: () => void };
function makeHand(canvas: HTMLCanvasElement, photo: HTMLImageElement, depth: HTMLImageElement): Hand | null {
  canvas.width = 1024;
  canvas.height = 683;
  const g = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!g) return null;
  const sh = (type: number, src: string) => {
    const s = g.createShader(type)!;
    g.shaderSource(s, src);
    g.compileShader(s);
    return s;
  };
  const pr = g.createProgram()!;
  g.attachShader(pr, sh(g.VERTEX_SHADER, VERT));
  g.attachShader(pr, sh(g.FRAGMENT_SHADER, FRAG));
  g.linkProgram(pr);
  if (!g.getProgramParameter(pr, g.LINK_STATUS)) return null;
  g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);
  const loc = g.getAttribLocation(pr, "p");
  g.enableVertexAttribArray(loc);
  g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);
  [photo, depth].forEach((im, unit) => {
    g.activeTexture(g.TEXTURE0 + unit);
    g.bindTexture(g.TEXTURE_2D, g.createTexture());
    g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 0 ? 1 : 0);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
  });
  g.uniform1i(g.getUniformLocation(pr, "F"), 0);
  g.uniform1i(g.getUniformLocation(pr, "D"), 1);
  const uAng = g.getUniformLocation(pr, "ang"), uSp = g.getUniformLocation(pr, "sp"), uFl = g.getUniformLocation(pr, "flare"), uPre = g.getUniformLocation(pr, "pre"), uTint = g.getUniformLocation(pr, "tint");
  g.enable(g.BLEND);
  g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  return {
    draw(ax, ay, sx, sy, flare, pre, tint) {
      g.viewport(0, 0, canvas.width, canvas.height);
      g.uniform2f(uAng, ax, ay);
      g.uniform2f(uSp, sx, sy);
      g.uniform1f(uFl, flare);
      g.uniform1f(uPre, pre);
      g.uniform3f(uTint, tint[0], tint[1], tint[2]);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    },
    lose() {
      g.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

/** Where an element sits inside the scroller, in layout pixels (not changed by a scaled parent). */
function topIn(el: HTMLElement, within: HTMLElement) {
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== within) {
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return y;
}

const STAGE_ICONS = [
  <path key="0" d="M3 15.5 8.2 10l3.2 3.2L18 6.4M13.6 6.4H18v4.4" />,
  <path key="1" d="M10.5 3.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2ZM5.6 11.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2ZM15.4 11.6a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2Z" />,
  <path key="2" d="M4 17 13.4 7.6M15.6 2.8v3M14.1 4.3h3M17.6 9.4v2.4M16.4 10.6h2.4M9.6 3.4v2M8.6 4.4h2" />,
];

export default function Cusp({
  brand = "Cusp",
  links = ["Practice", "Work", "Notes"],
  cta = "Start a project",
  headline = ["Every good idea is", "one touch from real"],
  sub = "That last inch is our work.",
  since = "Since 2017",
  place = "Lisbon, PT",
  tally = ["40+", "founding teams", "started with us"],
  thumbs = THUMBS,
  statement = STATEMENT,
  partners = PARTNERS,
  stages = STAGES,
  services = SERVICES,
  figures = FIGURES,
  closing = ["Enough about us.", "What are you", "making?", ""],
  handA = "/design/websites/cusp/hand-a.webp",
  depthA = "/design/websites/cusp/depth-a.webp",
  handB = "/design/websites/cusp/hand-b.webp",
  depthB = "/design/websites/cusp/depth-b.webp",
  dune = "/design/websites/cusp/dune.webp",
  statue = "/design/websites/cusp/statue.webp",
  spark = "#fff1dc",
  pace = 1,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const cvA = useRef<HTMLCanvasElement>(null);
  const cvB = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [stage, setStage] = useState(-1);
  const [row, setRow] = useState(0);
  const live = useRef({ pace, tour, flow, sound, spark });
  live.current = { pace, tour, flow, sound, spark };
  /* what the loop and the handlers share */
  const bus = useRef({ poke: () => {}, show: () => {}, glide: (_to: number, _ms?: number) => {}, hold: { stage: 0, row: 0 } });
  /* a new light is shown at once: the hands go to the touch in it (no tick, nobody pressed) */
  const shownSpark = useRef(spark);
  useEffect(() => {
    if (shownSpark.current === spark) return;
    shownSpark.current = spark;
    bus.current.show();
  }, [spark]);

  useEffect(() => {
    const el = root.current, sc = scroller.current, ca = cvA.current, cb = cvB.current;
    if (!el || !sc || !ca || !cb) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const q = <T extends Element>(s: string) => el.querySelector<T>(s);
    const hero = q<HTMLElement>(".csp-hero")!, scene = q<HTMLElement>(".csp-panel")!;
    const ha = q<HTMLElement>(".csp-ha")!, hb = q<HTMLElement>(".csp-hb")!;
    let dead = false;

    /* ---- the two hands ---- */
    let A: Hand | null = null, B: Hand | null = null;
    const load = (src: string) =>
      new Promise<HTMLImageElement>((res, rej) => {
        const im = new Image();
        im.crossOrigin = "anonymous";
        im.onload = () => res(im);
        im.onerror = rej;
        im.src = src;
      });
    Promise.all([load(handA), load(depthA), load(handB), load(depthB)])
      .then(([fa, da, fb, db]) => {
        if (dead) return;
        A = makeHand(ca, fa, da);
        B = makeHand(cb, fb, db);
        if (!A || !B) {
          A?.lose();
          B?.lose();
          A = B = null;
          return;
        }
        frame(0);
        setGl(true);
        kick();
      })
      .catch(() => {});

    /* ---- geometry that depends on the layout ---- */
    const geo = { ra: 16, rb: 8, ga: 7, gb: 8, wa: 46, wb: 54, max: 0, view: 1 };
    let stops: { y: number; dwell: number; name: string }[] = [];
    const measure = () => {
      const cs = getComputedStyle(hero);
      const num = (n: string, d: number) => parseFloat(cs.getPropertyValue(n)) || d;
      geo.ra = num("--csp-ra", 16);
      geo.rb = num("--csp-rb", 8);
      geo.ga = num("--csp-ga", 7);
      geo.gb = num("--csp-gb", 8);
      const w = el.offsetWidth || 1;
      geo.wa = (ha.offsetWidth / w) * 100;
      geo.wb = (hb.offsetWidth / w) * 100;
      geo.view = sc.clientHeight || 1;
      geo.max = Math.max(0, sc.scrollHeight - sc.clientHeight);
      const list: typeof stops = [];
      el.querySelectorAll<HTMLElement>("[data-csp-stop]").forEach((s) => {
        const top = topIn(s, sc), h = s.offsetHeight;
        const y = Math.round(Math.max(0, Math.min(geo.max, h > geo.view * 0.9 ? top : top + h / 2 - geo.view / 2)));
        if (!list.length || y - list[list.length - 1].y > geo.view * 0.18) list.push({ y, dwell: +(s.dataset.cspDwell || 2800), name: s.dataset.cspStop || "" });
      });
      stops = list;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(sc.firstElementChild || sc);
    document.fonts?.ready.then(measure).catch(() => {});
    el.querySelectorAll("img").forEach((im) => im.addEventListener("load", measure, { once: true }));

    /* ---- what is in view (the scroller is the root; with flow, the window) ---- */
    const inView: Record<string, boolean> = { hero: true };
    const since: Record<string, number> = {};
    let seen = true;
    const canObserve = typeof IntersectionObserver !== "undefined";
    if (canObserve && !reduced.matches) el.classList.add("csp-anim");
    const ioRoot = live.current.flow ? null : sc;
    const io = canObserve
      ? new IntersectionObserver(
          (es) => {
            for (const e of es) {
              const t = e.target as HTMLElement, name = t.dataset.cspRv || "";
              /* once in, a section stays in: taking it out again as it left made every section blink out and
                 back in on the way up and down (Tobia, 2026-11-25: "when I scroll, everything flickers") */
              if (e.isIntersecting) t.classList.add("csp-in");
              if (e.isIntersecting && !inView[name]) since[name] = performance.now();
              inView[name] = e.isIntersecting;
            }
            kick();
          },
          { root: ioRoot, threshold: 0.22 },
        )
      : null;
    el.querySelectorAll("[data-csp-rv]").forEach((s) => io?.observe(s));
    const ioHero = canObserve
      ? new IntersectionObserver(
          ([e]) => {
            inView.hero = e.isIntersecting;
            kick();
          },
          { root: ioRoot, threshold: 0.05 },
        )
      : null;
    ioHero?.observe(hero);
    const ioSeen = canObserve
      ? new IntersectionObserver(([e]) => {
          seen = e.isIntersecting;
          kick();
        })
      : null;
    ioSeen?.observe(el);

    /* ---- the hero answers the scroll ---- */
    const onScroll = () => {
      const k = Math.max(0, Math.min(1, sc.scrollTop / (hero.offsetHeight || 1)));
      scene.style.setProperty("--sc", k.toFixed(4));
    };
    sc.addEventListener("scroll", onScroll, { passive: true });

    /* ---- sound: a tiny tick, only after a real gesture ---- */
    let gesture = false;
    let ac: AudioContext | null = null;
    const tick = () => {
      if (!live.current.sound || !gesture || document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ac = ac || new AC();
        const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(1320, t);
        o.frequency.exponentialRampToValueAtTime(880, t + 0.05);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 0.07);
      } catch {
        /* no sound is fine */
      }
    };

    /* ---- the loop ---- */
    const ptr = { x: 0, y: 0, on: false }, cam = { x: 0, y: 0 };
    let T = START * LOOP, prevU = START, p = closeness(START), touchT = -99, asked = false, lastTouchReal = -1e9;
    const figs = el.querySelectorAll<HTMLElement>(".csp-fig-n");
    let figAt = -1;
    /* the tour */
    const tr = { i: 0, state: "rest" as "rest" | "move", t0: 0, from: 0, to: 0, ms: 1300, arrived: 0, paused: 0, heroTouch: false };
    let cycleStage = 0, cycleRow = 0;

    const frame = (dt: number, now = 0) => {
      const still = reduced.matches, L = live.current;
      const s = (dt / 1000) * Math.max(0.25, L.pace);
      if (!still && inView.hero) T += s;
      const u = (T / LOOP) % 1;
      if (!still && ((prevU < TOUCH && u >= TOUCH) || (prevU > u && u >= TOUCH))) {
        touchT = T;
        lastTouchReal = now;
        tr.heroTouch = true;
        if (asked) tick();
        asked = false;
      }
      prevU = u;
      const target = still ? 1 : closeness(u);
      p += (target - p) * (still ? 1 : 1 - Math.exp(-dt / 70));
      const st = T - touchT;
      const flare0 = still ? 0.5 : st >= 0 ? Math.min(1, st / 0.09) * (0.58 * Math.exp(-Math.max(0, st - 0.09) / 0.36) + 0.42 * Math.exp(-Math.max(0, st - 0.09) / 1.7)) : 0;
      /* the light goes with the hands: it is gone by the time they are a third of the way apart */
      const near = Math.max(0, Math.min(1, (p - 0.62) / 0.3));
      const flare = flare0 * near * near * (3 - 2 * near);
      const pre = still ? 0 : Math.max(0, Math.min(1, (p - 0.72) / 0.28)) * (1 - Math.min(1, flare0 * 1.6));
      const kc = 1 - Math.exp(-dt / 260);
      cam.x += ((ptr.on ? ptr.x : 0) - cam.x) * kc;
      cam.y += ((ptr.on ? ptr.y : 0) - cam.y) * kc;
      const open = 1 - p, loose = Math.sqrt(Math.max(0, open));
      const drift = still ? 0 : 1;
      /* each hand: pulled back along its own arm while they are apart, loose at the wrist, still at the touch */
      const place = (arm: number[], rot: number, gap: number, ph: number, dir: number) => {
        const r = (rot * Math.PI) / 180, c = Math.cos(r), sn = Math.sin(r);
        const bx = arm[0] * c - arm[1] * sn, by = arm[0] * sn + arm[1] * c;
        const wob = drift * loose * Math.sin(T * 0.9 + ph) * 0.35;
        const x = bx * gap * open - by * wob, y = by * gap * open + bx * wob;
        const turn = dir * open * 3.4 + drift * (loose * Math.sin(T * 0.7 + ph * 1.7) * 0.9 + Math.sin(T * 1.3 + ph) * 0.25);
        return { x, y, turn, r: r + (turn * Math.PI) / 180 };
      };
      const a = place(ARM_A, geo.ra, geo.ga, 0.4, -1), b = place(ARM_B, geo.rb, geo.gb, 2.1, 1);
      const set = (k: string, v: number, d = 3) => scene.style.setProperty(k, v.toFixed(d));
      const heroOn = inView.hero || still || !now;
      if (heroOn) {
      set("--ax", a.x); set("--ay", a.y); set("--ar", a.turn);
      set("--bx", b.x); set("--by", b.y); set("--br", b.turn);
      set("--fl", flare, 4); set("--pre", pre, 4); set("--p", p, 4);
      set("--cx", cam.x, 4); set("--cy", cam.y, 4);
      set("--tw", still ? 0.5 : 0.5 + 0.5 * Math.sin(T * 9.1) * Math.sin(T * 5.3), 3);
      }
      if (A && B && heroOn) {
        const tint = hex(L.spark);
        /* the spark, seen from each picture: the fingertip plus how far that hand is pulled back, turned into its own frame */
        const local = (h: { x: number; y: number; r: number }, tip: number[], w: number) => {
          const c = Math.cos(-h.r), sn = Math.sin(-h.r);
          const lx = -h.x * c + h.y * sn, ly = -h.x * sn - h.y * c;
          return [tip[0] + lx / w, tip[1] + ly / (w / 1.5)];
        };
        const sa = local(a, TIP_A, geo.wa), sb = local(b, TIP_B, geo.wb);
        const lean = still ? 0 : Math.sin(T * 0.55) * 0.35;
        A.draw(-cam.x * 1.1 + lean, -cam.y * 0.9, sa[0], sa[1], flare, pre, tint);
        B.draw(-cam.x * 1.1 - lean, -cam.y * 0.9, sb[0], sb[1], flare, pre, tint);
      }

      /* the figures count up when they come into view */
      if (inView.figures && figAt < 0) figAt = now;
      if (!inView.figures) figAt = -1;
      if (figs.length) {
        const k = still || figAt < 0 ? 1 : eo(Math.min(1, (now - figAt - 150) / 1500));
        figs.forEach((f) => {
          const v = Math.round(+(f.dataset.v || 0) * Math.max(0, k)), txt = pad(v, +(f.dataset.pad || 0));
          if (f.textContent !== txt) f.textContent = txt;
        });
      }
      /* the cards and the rows take turns by themselves while nobody points at them */
      if (!still) {
        if (inView.stages && now > bus.current.hold.stage) {
          const i = Math.floor((now - (since.stages || 0) - 500) / 1150);
          const next = i < 0 ? -1 : i % 4 === 3 ? -1 : i % 4;
          if (next !== cycleStage) { cycleStage = next; setStage(next); }
        }
        if (inView.services && now > bus.current.hold.row) {
          const next = Math.max(0, Math.floor((now - (since.services || 0)) / 1100)) % Math.max(1, el.querySelectorAll(".csp-svc").length);
          if (next !== cycleRow) { cycleRow = next; setRow(next); }
        }
      }

      /* the tour */
      if (!still && L.tour && !L.flow && stops.length > 1 && now) {
        if (now < tr.paused) {
          tr.state = "rest";
          tr.arrived = 0;
        } else if (tr.state === "move") {
          const k = Math.min(1, (now - tr.t0) / tr.ms);
          sc.scrollTop = tr.from + (tr.to - tr.from) * quint(k);
          if (k >= 1) { tr.state = "rest"; tr.arrived = now; tr.heroTouch = false; if (tr.i === 0) { T = 0.3 * LOOP; prevU = 0.3; } }
        } else {
          if (!tr.arrived) {
            /* back from a pause: go on from where the page was left */
            tr.arrived = now;
            const y = sc.scrollTop;
            let near = 0;
            stops.forEach((sp, i) => { if (Math.abs(sp.y - y) < Math.abs(stops[near].y - y)) near = i; });
            tr.i = near;
            tr.heroTouch = false;
            if (Math.abs(stops[near].y - y) > 6) { tr.state = "move"; tr.t0 = now; tr.from = y; tr.to = stops[near].y; tr.ms = 900; }
          } else {
            const stop = stops[tr.i];
            const done = stop.name === "hero" ? (tr.heroTouch && now - lastTouchReal > 2100) || now - tr.arrived > 11000 : now - tr.arrived > stop.dwell;
            if (done) {
              const last = tr.i >= stops.length - 1;
              tr.i = last ? 0 : tr.i + 1;
              tr.state = "move"; tr.t0 = now; tr.from = sc.scrollTop; tr.to = stops[tr.i].y; tr.ms = last ? 1700 : 1300;
            }
          }
        }
      }
    };

    let raf = 0, prev = 0;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      if (reduced.matches) { frame(0); return; }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop);
    };

    /* ---- touch it yourself ---- */
    bus.current.poke = () => {
      gesture = true;
      if (reduced.matches) return;
      const u = (T / LOOP) % 1;
      asked = true;
      if (u < 0.5 || u >= 0.72) { T = 0.505 * LOOP; prevU = 0.505; }
    };
    bus.current.show = () => {
      if (reduced.matches) return;
      const u = (T / LOOP) % 1;
      if (u < 0.5 || u >= 0.72) { T = 0.505 * LOOP; prevU = 0.505; }
      kick();
    };
    bus.current.glide = (to: number, ms = 1200) => {
      if (live.current.flow) return;
      tr.paused = performance.now() + 8000;
      const from = sc.scrollTop, t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, Math.max(0, (now - t0) / ms));
        sc.scrollTop = from + (to - from) * quint(k);
        if (k < 1 && !dead) requestAnimationFrame(step);
      };
      if (reduced.matches) sc.scrollTop = to;
      else requestAnimationFrame(step);
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      ptr.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ptr.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      ptr.on = true;
    };
    const leave = () => { ptr.on = false; };
    const stop = () => { tr.paused = performance.now() + 8000; gesture = true; };
    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    el.addEventListener("wheel", stop, { passive: true });
    el.addEventListener("touchstart", stop, { passive: true });
    el.addEventListener("pointerdown", stop);
    el.addEventListener("keydown", stop);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    onScroll();
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      ioHero?.disconnect();
      ioSeen?.disconnect();
      sc.removeEventListener("scroll", onScroll);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      el.removeEventListener("wheel", stop);
      el.removeEventListener("touchstart", stop);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("keydown", stop);
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.classList.remove("csp-anim");
      A?.lose();
      B?.lose();
      ac?.close().catch(() => {});
    };
  }, [handA, depthA, handB, depthB, flow]);

  const holdStage = (i: number) => {
    bus.current.hold.stage = performance.now() + 6000;
    setStage(i);
  };
  const holdRow = (i: number) => {
    bus.current.hold.row = performance.now() + 6000;
    setRow(i);
  };
  const explore = () => {
    onCta?.("explore");
    const sc = scroller.current, next = root.current?.querySelector<HTMLElement>(".csp-say");
    if (!sc || !next) return;
    if (flow) next.scrollIntoView({ behavior: "smooth", block: "start" });
    else bus.current.glide(topIn(next, sc));
  };

  return (
    <div ref={root} className={`csp-root${flow ? " csp-flow" : ""}`} style={{ "--csp-spark": spark } as CSSProperties}>
      <style>{css}</style>
      <div ref={scroller} className="csp-scroll" data-design-scroll="">
        {/* ------------------------------------------------ 1 · the hero */}
        <section className="csp-hero" data-csp-stop="hero" aria-label={`${brand}: ${headline.join(" ")}`}>
          <div className="csp-panel">
            <div className="csp-field" aria-hidden="true" />
            <div className="csp-lift" aria-hidden="true" />
            <div className="csp-plane">
              <i className="csp-g csp-g-wide" aria-hidden="true" />
              <div className="csp-hand csp-ha" aria-hidden="true">
                <img className={gl ? "csp-off" : ""} src={handA} alt="" draggable={false} />
                <canvas ref={cvA} />
              </div>
              <div className="csp-hand csp-hb" aria-hidden="true">
                <img className={gl ? "csp-off" : ""} src={handB} alt="" draggable={false} />
                <canvas ref={cvB} />
              </div>
              <div className="csp-glare" aria-hidden="true">
                <i className="csp-g csp-g-bloom" />
                <i className="csp-g csp-g-streak" />
                <i className="csp-g csp-g-streak2" />
                <i className="csp-g csp-g-ghost" />
                <i className="csp-g csp-g-core" />
              </div>
              <button type="button" className="csp-touch" aria-label="Let the hands touch" onClick={() => bus.current.poke()} />
            </div>

            <header className="csp-nav">
              <b className="csp-brand">
                {brand}
                <i>.</i>
              </b>
              <nav className="csp-links" aria-label="Sections">
                {links.map((l) => (
                  <button type="button" key={l}>
                    {l}
                  </button>
                ))}
              </nav>
              <button type="button" className="csp-btn csp-btn-s" onClick={() => onCta?.("start")}>
                {cta}
              </button>
            </header>

            <div className="csp-copy">
              <h1 className="csp-h">
                <span className="csp-h-ink">
                  <span>{headline[0]}</span>
                  <span>{headline[1]}</span>
                </span>
                <span className="csp-h-glow" aria-hidden="true">
                  <span>{headline[0]}</span>
                  <span>{headline[1]}</span>
                </span>
              </h1>
              <p className="csp-sub">{sub}</p>
            </div>

            <div className="csp-foot">
              <span>{since}</span>
              <button type="button" className="csp-explore" onClick={explore}>
                Keep scrolling
              </button>
              <span>{place}</span>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 2 · the statement */}
        <section className="csp-sec csp-say" data-csp-rv="say" data-csp-stop="say" data-csp-dwell="2600">
          <p className="csp-statement">
            {statement.map((l, i) => (
              <span key={i} className="csp-r" style={{ "--i": i } as CSSProperties}>
                {l}{" "}
              </span>
            ))}
          </p>
          <div className="csp-partners csp-r" style={{ "--i": statement.length + 1 } as CSSProperties}>
            <p className="csp-count">
              <b>{tally[0]}</b>
              <span>
                {tally[1]}
                <br />
                {tally[2]}
              </span>
            </p>
            <div className="csp-marks">
              <div className="csp-marks-run">
                {[0, 1].map((k) => (
                  <span key={k} className="csp-marks-set" aria-hidden={k === 1}>
                    {partners.map((n, i) => (
                      <span key={i} className={`csp-mark csp-mark-${i % 6}`}>
                        {n}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ 3 · the dune, and the three cards */}
        <section className="csp-sec csp-land" data-csp-rv="land" data-csp-stop="land" data-csp-dwell="2200">
          <div className="csp-frame">
            <img src={dune} alt="A red dune, sand blowing off its crest" loading="lazy" draggable={false} />
            <i aria-hidden="true" />
          </div>
        </section>
        <section className="csp-sec csp-stages" data-csp-rv="stages" data-csp-stop="stages" data-csp-dwell="5200">
          <h2 className="csp-t csp-r">
            Which one is <em>you</em>?
          </h2>
          <div className="csp-deck" role="group" aria-label="Which one is you">
            {stages.map((s, i) => (
              <button
                type="button"
                key={i}
                className={`csp-card csp-card-${i}${stage === i ? " csp-on" : stage >= 0 ? " csp-dim" : ""}`}
                aria-pressed={stage === i}
                onPointerEnter={(e) => e.pointerType === "mouse" && holdStage(i)}
                onPointerLeave={(e) => e.pointerType === "mouse" && holdStage(-1)}
                onFocus={() => holdStage(i)}
                onClick={() => holdStage(i)}
              >
                <svg className="csp-card-ic" viewBox="0 0 21 21" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {STAGE_ICONS[i]}
                </svg>
                <span className="csp-card-t">
                  {s.title[0]}
                  <br />
                  {s.title[1]}
                </span>
                <span className="csp-card-l">{s.line}</span>
                <span className="csp-card-go">
                  Start here
                  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.500 6h7M6.500 3l3 3-3 3" />
                  </svg>
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ 4 · the services */}
        <section className="csp-sec csp-work" data-csp-rv="services" data-csp-stop="services" data-csp-dwell="4600">
          <h2 className="csp-t csp-r">
            <em>What</em> we do
          </h2>
          <p className="csp-t-sub csp-r" style={{ "--i": 1 } as CSSProperties}>
            Four crafts at one table, so nothing is lost between them.
          </p>
          <ul className="csp-svcs">
            {services.map((s, i) => (
              <li key={i} className={`csp-svc csp-r${row === i ? " csp-on" : ""}`} style={{ "--i": i + 2 } as CSSProperties} onPointerEnter={(e) => e.pointerType === "mouse" && holdRow(i)}>
                <button type="button" className="csp-svc-name" onFocus={() => holdRow(i)} onClick={() => holdRow(i)} aria-pressed={row === i}>
                  <small>No. {pad(i + 1, 2)}</small>
                  {s.name}
                </button>
                <ul className="csp-svc-items">
                  {s.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
                <div className="csp-thumb" aria-hidden="true">
                  <img src={thumbs[i % Math.max(1, thumbs.length)]} alt="" loading="lazy" draggable={false} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* ------------------------------------------------ 5 · the figures */}
        <section className="csp-sec csp-figs" data-csp-rv="figures" data-csp-stop="figures" data-csp-dwell="2800">
          {figures.map((f, i) => (
            <div key={i} className="csp-fig csp-r" style={{ "--i": i } as CSSProperties}>
              <p className="csp-fig-v">
                <span className="csp-fig-n" data-v={f.value} data-pad={f.pad || 0}>
                  {pad(f.value, f.pad || 0)}
                </span>
                {f.suffix ? <i>{f.suffix}</i> : null}
              </p>
              <div>
                <h3>{f.label}</h3>
                <p>{f.line}</p>
              </div>
            </div>
          ))}
        </section>

        {/* ------------------------------------------------ 6 · the closing scene */}
        <section className="csp-sec csp-end" data-csp-rv="end" data-csp-stop="end" data-csp-dwell="3400">
          <div className="csp-end-panel">
            <img src={statue} alt="A marble head and shoulder in red light" loading="lazy" draggable={false} />
            <i className="csp-end-veil" aria-hidden="true" />
            <i className="csp-end-light" aria-hidden="true" />
            <div className="csp-end-copy">
              <p className="csp-r">{closing[0]}</p>
              <h2 className="csp-r" style={{ "--i": 1 } as CSSProperties}>
                {closing[1]} <em>{closing[2]}</em> {closing[3]}
              </h2>
              <button type="button" className="csp-btn csp-r" style={{ "--i": 2 } as CSSProperties} onClick={() => onCta?.("start")}>
                {cta}
              </button>
            </div>
            <footer className="csp-end-foot">
              <span>© 2026 {brand} Studio</span>
              <span>hello@cusp.studio</span>
              <span className="csp-end-links">
                {links.map((l) => (
                  <button type="button" key={l}>
                    {l}
                  </button>
                ))}
              </span>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .55 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")`;

const css = `
@import url("https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300;1,6..72,400&family=Inter:wght@400;500;600&display=swap");
.csp-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);min-height:640px;
  --ink:#f6e9e4;--mute:rgba(246,233,228,.56);--faint:rgba(246,233,228,.1);--red:#d81e16;--deep:#070505;
  background:var(--deep);color:var(--ink);font-family:"Inter",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:16px;line-height:1.21;font-weight:400;text-align:left;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.csp-root,.csp-root *,.csp-root *::before,.csp-root *::after{box-sizing:border-box}
.csp-root :where(button){font:inherit;color:inherit;border:0;border-radius:0;background:none;padding:0;margin:0;cursor:pointer;text-align:inherit;letter-spacing:inherit;line-height:inherit;appearance:none;-webkit-appearance:none}
.csp-root :where(p,h1,h2,h3,ul,li){margin:0;padding:0;list-style:none;font-weight:inherit;font-size:inherit}
.csp-root em{font-style:italic}
.csp-root img,.csp-root canvas,.csp-root svg{display:block;max-width:none;user-select:none;-webkit-user-drag:none}
.csp-root :where(b){font-weight:inherit}
.csp-root :where(small){font-size:inherit}
.csp-root :where(i){font-style:normal}
.csp-root button:focus-visible{outline:2px solid var(--csp-spark,#fff1dc);outline-offset:3px;border-radius:.4cqi}
.csp-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.csp-scroll::-webkit-scrollbar{display:none}
.csp-scroll>.csp-hero{height:100%;min-height:640px}
/* a real page: the document scrolls */
.csp-flow{height:auto;overflow:visible}
.csp-flow .csp-scroll{position:static;overflow:visible}
.csp-flow .csp-scroll>.csp-hero{height:100svh}

/* ---------- 1 · hero ---------- */
.csp-hero{position:relative;--csp-cx:51.500%;--csp-cy:30.500%;--csp-wa:45cqi;--csp-wb:52cqi;--csp-ra:14;--csp-rb:2;--csp-ga:7;--csp-gb:8.500}
.csp-panel{position:absolute;inset:1.1cqi 1.1cqi .55cqi;border-radius:1.15cqi;overflow:hidden;isolation:isolate;background:#5d0707;
  --ax:0;--ay:0;--ar:0;--bx:0;--by:0;--br:0;--fl:0;--pre:0;--p:1;--cx:0;--cy:0;--sc:0;--tw:.5}
.csp-field{position:absolute;inset:-4%;
  background:
    radial-gradient(58% 62% at 50% 4%,#ff6a2c 0%,#f2331c 16%,rgba(226,30,22,.88) 34%,rgba(170,14,12,0) 70%),
    radial-gradient(90% 80% at 50% 40%,#c41410 0%,#9c0d0c 44%,#5b0707 78%,#2a0303 100%);
  transform:translate3d(calc(var(--cx)*-.35cqi),calc(var(--cy)*-.25cqi + var(--sc)*4cqi),0)}
.csp-field::before{content:"";position:absolute;inset:0;background:radial-gradient(52% 60% at 0% 100%,rgba(20,2,2,.72),rgba(20,2,2,0) 70%),radial-gradient(52% 64% at 100% 100%,rgba(20,2,2,.8),rgba(20,2,2,0) 72%),radial-gradient(40% 46% at 0% 0%,rgba(30,2,2,.5),rgba(30,2,2,0) 70%),radial-gradient(40% 46% at 100% 0%,rgba(30,2,2,.42),rgba(30,2,2,0) 70%)}
.csp-field::after{content:"";position:absolute;inset:0;opacity:.2;mix-blend-mode:overlay;background-image:${GRAIN}}
/* the whole field lifts with the spark (its glow takes the chosen light, so a new light reads at a glance) */
.csp-lift{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:calc(var(--fl)*.95 + var(--pre)*.12);will-change:opacity;
  background:radial-gradient(60cqi 46cqi at var(--csp-cx) var(--csp-cy),rgba(255,176,120,.62),rgba(255,84,40,.3) 32%,rgba(255,40,20,.1) 58%,rgba(255,40,20,0) 78%)}
.csp-plane{position:absolute;inset:0;transform:translate3d(calc(var(--cx)*.7cqi),calc(var(--cy)*.45cqi + var(--sc)*9cqi),0);opacity:calc(1 - var(--sc)*.5);will-change:transform}
.csp-hand{position:absolute;left:var(--csp-cx);top:var(--csp-cy);aspect-ratio:3/2;will-change:transform;pointer-events:none}
.csp-hand img,.csp-hand canvas{position:absolute;inset:0;width:100%;height:100%}
.csp-hand img.csp-off{opacity:0}
.csp-ha{width:var(--csp-wa);translate:-87.800% -66.800%;transform-origin:87.800% 66.800%;
  transform:translate3d(calc(var(--ax)*1cqi),calc(var(--ay)*1cqi),0) rotate(calc((var(--csp-ra) + var(--ar))*1deg))}
.csp-hb{width:var(--csp-wb);translate:-9.800% -5.600%;transform-origin:9.800% 5.600%;
  transform:translate3d(calc(var(--bx)*1cqi),calc(var(--by)*1cqi),0) rotate(calc((var(--csp-rb) + var(--br))*1deg))}
/* the glare: a wide bloom behind the hands, then a bloom, two streaks, a ghost and the core in front */
.csp-g{position:absolute;left:var(--csp-cx);top:var(--csp-cy);translate:-50% -50%;border-radius:50%;pointer-events:none;will-change:transform,opacity}
.csp-glare{position:absolute;inset:0;pointer-events:none;mix-blend-mode:plus-lighter}
.csp-g-wide{width:74cqi;height:58cqi;mix-blend-mode:screen;opacity:calc(var(--fl)*.9 + var(--pre)*.22);transform:scale(calc(.7 + var(--fl)*.3));
  background:radial-gradient(closest-side,rgba(255,150,96,.75),rgba(255,70,34,.36) 34%,rgba(255,40,20,.1) 62%,rgba(255,40,20,0) 100%)}
.csp-g-bloom{width:20cqi;height:20cqi;opacity:calc(var(--fl)*1.15 + var(--pre)*.34);transform:scale(calc(.34 + var(--fl)*.82 + var(--pre)*.12 + var(--tw)*var(--pre)*.03));
  background:radial-gradient(closest-side,var(--csp-spark,#fff1dc) 0%,color-mix(in srgb,var(--csp-spark,#fff1dc) 75%,rgba(255,206,160,.82)) 12%,color-mix(in srgb,var(--csp-spark,#fff1dc) 55%,rgba(255,120,62,.42)) 34%,color-mix(in srgb,var(--csp-spark,#fff1dc) 35%,rgba(255,60,30,.12)) 62%,rgba(255,60,30,0) 100%)}
.csp-g-streak{width:64cqi;height:.3cqi;border-radius:0;opacity:calc(var(--fl)*1.1);transform:scaleX(calc(.1 + var(--fl)*.95)) scaleY(calc(.6 + var(--fl)*.8));
  background:linear-gradient(90deg,rgba(255,140,90,0),color-mix(in srgb,var(--csp-spark,#fff1dc) 65%,rgba(255,170,120,.5)) 30%,var(--csp-spark,#fff1dc) 50%,color-mix(in srgb,var(--csp-spark,#fff1dc) 65%,rgba(255,170,120,.5)) 70%,rgba(255,140,90,0));filter:blur(.05cqi)}
.csp-g-streak2{width:26cqi;height:1.5cqi;opacity:calc(var(--fl)*.5);transform:scaleX(calc(.2 + var(--fl)*.9));
  background:radial-gradient(closest-side,rgba(255,210,170,.6),rgba(255,120,70,.18) 55%,rgba(255,120,70,0))}
.csp-g-ghost{width:5cqi;height:5cqi;translate:calc(-50% + 13cqi) calc(-50% + 7.500cqi);opacity:calc(var(--fl)*.3);transform:scale(calc(.6 + var(--fl)*.5));
  background:radial-gradient(closest-side,rgba(255,200,150,0) 58%,rgba(255,190,140,.55) 74%,rgba(255,150,100,.1) 88%,rgba(255,150,100,0) 100%)}
.csp-g-core{width:2.4cqi;height:2.4cqi;opacity:calc(var(--fl)*1.5 + var(--pre)*.5);transform:scale(calc(.3 + var(--fl)*.9 + var(--pre)*.25));
  background:radial-gradient(closest-side,#fff 0%,var(--csp-spark,#fff1dc) 34%,color-mix(in srgb,var(--csp-spark,#fff1dc) 70%,rgba(255,214,170,.5)) 60%,rgba(255,180,120,0) 100%)}
.csp-touch{position:absolute !important;left:var(--csp-cx);top:var(--csp-cy);width:8cqi;height:8cqi;translate:-50% -50%;border-radius:50% !important;z-index:2}

.csp-nav{position:absolute;left:1.7cqi;right:1.7cqi;top:1.25cqi;height:3.2cqi;z-index:6;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 .55cqi 0 1.25cqi;border-radius:.62cqi;
  background:linear-gradient(180deg,rgba(70,4,4,.36),rgba(70,4,4,.2));box-shadow:0 0 0 1px rgba(255,190,170,.07) inset;backdrop-filter:blur(.7cqi);-webkit-backdrop-filter:blur(.7cqi)}
.csp-brand{font-family:"Newsreader",Georgia,serif;font-style:italic;font-weight:400;font-size:1.42cqi;letter-spacing:-.02em;font-variation-settings:"opsz" 30}
.csp-brand i{font-style:normal}
.csp-links{display:flex;gap:2.5cqi;font-size:.82cqi;color:rgba(255,232,224,.84)}
.csp-links button{transition:color .2s ease}
.csp-links button:hover{color:#fff}
.csp-btn{justify-self:end;display:inline-flex;align-items:center;height:2.25cqi;padding:0 1.05cqi !important;border-radius:.42cqi !important;background:linear-gradient(180deg,#fffaf6,#eaded8) !important;color:#2a0705 !important;font-size:.8cqi;font-weight:600;letter-spacing:-.005em;
  box-shadow:0 0 0 1px rgba(255,255,255,.7) inset,0 .5cqi 1.2cqi -.5cqi rgba(40,0,0,.7);transition:transform .2s cubic-bezier(.3,1.4,.5,1),box-shadow .2s ease}
.csp-btn:hover{transform:translateY(-.08cqi);box-shadow:0 0 0 1px rgba(255,255,255,.7) inset,0 .8cqi 1.6cqi -.5cqi rgba(40,0,0,.8),0 0 1.6cqi rgba(255,200,170,.25)}
.csp-btn:active{transform:scale(.97)}

.csp-copy{position:absolute;left:0;right:0;top:77%;z-index:4;translate:0 -50%;text-align:center;pointer-events:none;transform:translate3d(calc(var(--cx)*-.22cqi),calc(var(--cy)*-.14cqi + var(--sc)*-3cqi),0);opacity:calc(1 - var(--sc)*1.2)}
.csp-h{position:relative;font-family:"Newsreader",Georgia,serif;font-weight:300;font-size:4.3cqi;line-height:.98;letter-spacing:-.036em;font-variation-settings:"opsz" 72}
.csp-h span span{display:block;white-space:nowrap}
.csp-h-ink{display:block;color:#ffe6dc;text-shadow:0 0 1.1cqi rgba(255,128,96,.6),0 0 .25cqi rgba(255,196,170,.35)}
.csp-h-glow{position:absolute;inset:0;display:block;color:#fff;opacity:calc(var(--fl)*.95);text-shadow:0 0 .5cqi rgba(255,226,200,.95),0 0 1.8cqi rgba(255,150,100,.9),0 0 4cqi rgba(255,90,50,.6);will-change:opacity}
.csp-sub{margin-top:.95cqi !important;font-size:1.12cqi;color:rgba(255,226,216,.82);letter-spacing:-.005em;text-shadow:0 0 .9cqi rgba(255,120,90,.45)}
.csp-foot{position:absolute;left:1.9cqi;right:1.9cqi;bottom:1.5cqi;z-index:5;display:grid;grid-template-columns:1fr auto 1fr;align-items:end;font-size:.74cqi;letter-spacing:.02em;color:rgba(255,214,202,.62);font-variant-numeric:tabular-nums;opacity:calc(1 - var(--sc)*2)}
.csp-foot span:last-child{text-align:right}
.csp-explore{font-size:.8cqi;color:rgba(255,226,216,.86);letter-spacing:0}
.csp-explore::after{content:"";display:block;width:1px;height:1.1cqi;margin:.45cqi auto 0;background:linear-gradient(180deg,rgba(255,226,216,.8),rgba(255,226,216,0));animation:csp-drop 2.2s cubic-bezier(.6,0,.3,1) infinite;transform-origin:50% 0}
@keyframes csp-drop{0%{transform:scaleY(0);opacity:1}55%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}

/* ---------- the sections ---------- */
.csp-sec{position:relative;padding:0 14cqi}
.csp-sec::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.5;background-image:radial-gradient(rgba(255,235,228,.2) .06cqi,transparent .075cqi);background-size:2.1cqi 2.1cqi;mask-image:radial-gradient(70% 60% at 50% 50%,#000,transparent);-webkit-mask-image:radial-gradient(70% 60% at 50% 50%,#000,transparent)}
.csp-r{transition:opacity .9s ease,transform 1.1s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i,0)*95ms)}
.csp-anim [data-csp-rv]:not(.csp-in) .csp-r{opacity:0;transform:translate3d(0,1.5cqi,0);transition-delay:0s}
.csp-t{font-family:"Newsreader",Georgia,serif;font-weight:300;font-size:3.05cqi;line-height:1;letter-spacing:-.034em;text-align:center;text-wrap:balance;font-variation-settings:"opsz" 72;color:#fbeee9;text-shadow:0 0 1.2cqi rgba(255,170,150,.34)}
.csp-t em{white-space:nowrap}
.csp-t-sub{margin-top:.85cqi !important;text-align:center;font-size:.98cqi;line-height:1.4;color:var(--mute)}

/* 2 · statement */
.csp-say{padding-top:11.5cqi;padding-bottom:6.5cqi}
.csp-statement{font-family:"Newsreader",Georgia,serif;font-weight:300;font-size:3.95cqi;line-height:1.04;letter-spacing:-.036em;text-align:center;font-variation-settings:"opsz" 72;color:#fbeee9}
.csp-statement span{display:block}
.csp-statement span:last-child{color:#fff;text-shadow:0 0 1.4cqi rgba(255,120,96,.55)}
.csp-partners{margin-top:8.5cqi;display:flex;align-items:center;gap:3.4cqi}
.csp-count{flex:none;display:flex;align-items:center;gap:.9cqi}
.csp-count b{font-family:"Newsreader",Georgia,serif;font-style:italic;font-weight:300;font-size:2.9cqi;line-height:1;letter-spacing:-.04em;font-variation-settings:"opsz" 72;color:#fbeee9}
.csp-count span{font-size:.8cqi;line-height:1.3;color:rgba(246,233,228,.72)}
.csp-marks{flex:1;min-width:0;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 9%,#000 84%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 84%,transparent)}
.csp-marks-run{display:flex;width:max-content;animation:csp-run 38s linear infinite}
.csp-marks-set{display:flex;align-items:center;gap:4.6cqi;padding-right:4.6cqi}
@keyframes csp-run{to{transform:translate3d(-50%,0,0)}}
.csp-mark{font-size:1.5cqi;color:rgba(246,233,228,.74);white-space:nowrap;line-height:1}
.csp-mark-0{font-weight:600;letter-spacing:-.04em}
.csp-mark-1{font-weight:600;font-size:1.72cqi;letter-spacing:-.06em}
.csp-mark-1::before{content:"";display:inline-block;width:.9cqi;height:.9cqi;margin-right:.35cqi;border:.2cqi solid currentColor;border-radius:50%}
.csp-mark-2{font-family:"Newsreader",Georgia,serif;font-style:italic;font-size:1.75cqi;letter-spacing:-.02em}
.csp-mark-3{font-weight:500;font-size:1.12cqi;letter-spacing:.42em}
.csp-mark-4{font-weight:400;letter-spacing:-.03em}
.csp-mark-5{font-weight:600;letter-spacing:-.03em}
.csp-mark-5::after{content:"";display:inline-block;width:.42cqi;height:.42cqi;margin-left:.2cqi;border-radius:50%;background:currentColor;vertical-align:.9cqi}

/* 3 · the dune */
.csp-land{padding-top:2cqi;padding-bottom:2cqi}
.csp-frame{position:relative;aspect-ratio:2.16;border-radius:.95cqi;overflow:hidden;background:#7c0a09;transition:clip-path 1.3s cubic-bezier(.2,.7,.2,1),transform 1.3s cubic-bezier(.2,.7,.2,1);box-shadow:0 3cqi 7cqi -3cqi rgba(216,30,22,.45)}
.csp-anim .csp-land:not(.csp-in) .csp-frame{clip-path:inset(7% 5% round .95cqi);transform:translate3d(0,1.6cqi,0)}
.csp-frame{clip-path:inset(0 round .95cqi)}
.csp-frame img{position:absolute;left:-6%;top:-10%;width:112%;height:120%;object-fit:cover;object-position:50% 64%;animation:csp-pan 16s ease-in-out infinite alternate;will-change:transform}
@keyframes csp-pan{from{transform:translate3d(-2.4%,1.6%,0) scale(1.01)}to{transform:translate3d(2.4%,-2.2%,0) scale(1.07)}}
.csp-frame i{position:absolute;inset:0;background:radial-gradient(60% 70% at 62% 30%,rgba(255,120,60,.2),rgba(255,120,60,0) 70%),linear-gradient(180deg,rgba(0,0,0,0) 60%,rgba(30,0,0,.36));mix-blend-mode:screen;animation:csp-haze 7s ease-in-out infinite alternate}
@keyframes csp-haze{from{opacity:.5}to{opacity:1}}

/* the three cards */
.csp-stages{padding-top:6cqi;padding-bottom:8cqi}
.csp-deck{position:relative;margin:3.2cqi auto 0;width:62cqi;height:27cqi}
.csp-card{position:absolute !important;top:1.6cqi;width:18.600cqi;height:24.4cqi;padding:1.75cqi 1.7cqi 1.6cqi !important;border-radius:.62cqi !important;display:flex !important;flex-direction:column;text-align:left !important;
  transform:translate3d(var(--x),var(--y),0) rotate(var(--rot));transition:transform .7s cubic-bezier(.22,1.15,.36,1),filter .5s ease,box-shadow .5s ease,opacity .8s ease;transition-delay:calc(var(--n)*80ms);will-change:transform}
.csp-card-0{left:1.5cqi;--x:0cqi;--y:1.2cqi;--rot:-9deg;--n:0;z-index:1;background:linear-gradient(160deg,#fff6ea,#f6dccb 62%,#e6bda8) !important;color:#3a0a08 !important;box-shadow:0 2.4cqi 4cqi -2cqi rgba(0,0,0,.9),0 0 3cqi -1cqi rgba(255,200,170,.35),0 0 0 1px rgba(255,255,255,.6) inset}
.csp-card-1{left:21.700cqi;--x:0cqi;--y:0cqi;--rot:0deg;--n:1;z-index:2;background:linear-gradient(180deg,#e0261b 0%,#b8130f 42%,#6e0908 100%) !important;color:#ffeee8 !important;box-shadow:0 2.4cqi 4.6cqi -2cqi rgba(216,30,22,.55),0 0 0 1px rgba(255,170,150,.26) inset}
.csp-card-2{left:41.900cqi;--x:0cqi;--y:.9cqi;--rot:7deg;--n:2;z-index:1;background:radial-gradient(120% 70% at 100% 0%,rgba(216,30,22,.34),rgba(216,30,22,0) 62%),linear-gradient(170deg,#3d0a0d,#1c0406 72%) !important;color:#f3ddd6 !important;box-shadow:0 2.4cqi 4cqi -2cqi rgba(0,0,0,.9),0 0 0 1px rgba(255,150,130,.16) inset}
.csp-anim .csp-stages:not(.csp-in) .csp-card{opacity:0;transform:translate3d(calc((1 - var(--n))*7cqi),6cqi,0) rotate(calc(var(--rot)*2.2))}
.csp-card.csp-on{transform:translate3d(var(--x),calc(var(--y) - 2.2cqi),0) rotate(0deg) scale(1.045);z-index:3;transition-delay:0s}
.csp-card.csp-dim{filter:brightness(.62) saturate(.8);transition-delay:0s}
.csp-card-ic{width:1.5cqi;height:1.5cqi;opacity:.75}
.csp-card-t{margin-top:auto;font-size:1.62cqi;line-height:1.14;letter-spacing:-.03em;font-weight:400}
.csp-card-l{margin-top:5.6cqi;font-size:.78cqi;line-height:1.42;opacity:.72;transition:opacity .4s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.csp-card-go{position:absolute;left:1.7cqi;bottom:8.1cqi;display:inline-flex;align-items:center;gap:.4cqi;font-size:.8cqi;font-weight:500;opacity:0;transform:translate3d(-.5cqi,0,0);transition:opacity .35s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.csp-card-go svg{width:.8cqi;height:.8cqi}
.csp-card.csp-on .csp-card-go{opacity:1;transform:none;transition-delay:.12s}
.csp-card.csp-on .csp-card-l{opacity:.95}

/* 4 · services */
.csp-work{padding-top:1cqi;padding-bottom:5.5cqi}
.csp-svcs{margin-top:3cqi}
.csp-svc{position:relative;display:grid;grid-template-columns:23.5cqi 1fr 18.6cqi;align-items:start;padding:1.3cqi 0 1.3cqi;border-top:1px solid var(--faint)}
.csp-svc:last-child{border-bottom:1px solid var(--faint)}
.csp-svc::before{content:"";position:absolute;left:0;top:-1px;height:1px;width:100%;background:linear-gradient(90deg,rgba(255,96,70,0),rgba(255,120,90,.95) 30%,rgba(255,220,200,.9) 50%,rgba(255,120,90,.95) 70%,rgba(255,96,70,0));transform:scaleX(0);opacity:0;transition:transform .7s cubic-bezier(.2,.7,.2,1),opacity .5s ease}
.csp-svc.csp-on::before{transform:scaleX(1);opacity:1}
.csp-svc-name{display:block;font-size:1.72cqi;line-height:1.2;letter-spacing:-.03em;color:rgba(246,233,228,.82);transition:color .4s ease,text-shadow .4s ease,transform .5s cubic-bezier(.2,.7,.2,1)}
.csp-svc-name small{display:block;margin-bottom:.35cqi;font-size:.72cqi;letter-spacing:.02em;color:rgba(246,233,228,.62);font-variant-numeric:tabular-nums}
.csp-svc.csp-on .csp-svc-name{color:#fff;text-shadow:0 0 1cqi rgba(255,150,130,.6);transform:translate3d(.5cqi,0,0)}
.csp-svc-items{padding-top:.2cqi !important;font-size:.82cqi;line-height:1.55;color:rgba(246,233,228,.66);transition:color .4s ease}
.csp-svc.csp-on .csp-svc-items{color:rgba(246,233,228,.96)}
.csp-thumb{position:relative;height:8.8cqi;border-radius:.42cqi;overflow:hidden;background:#3a0606;filter:saturate(.75) brightness(.66);transform:scale(.97);transition:filter .5s ease,transform .7s cubic-bezier(.22,1.1,.36,1),box-shadow .5s ease}
.csp-svc.csp-on .csp-thumb{filter:none;transform:scale(1);box-shadow:0 1.6cqi 3cqi -1.4cqi rgba(216,30,22,.55)}
.csp-thumb img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.1);transition:transform 1.6s cubic-bezier(.2,.7,.2,1)}
.csp-svc.csp-on .csp-thumb img{transform:scale(1)}

/* 5 · figures */
.csp-figs{padding-top:.5cqi;padding-bottom:6cqi}
.csp-fig{display:grid;grid-template-columns:27cqi 1fr;column-gap:2.6cqi;align-items:center;padding:2cqi 0;border-top:1px solid var(--faint)}
.csp-fig:first-child{border-top:0}
.csp-fig-v{justify-self:end;font-family:"Newsreader",Georgia,serif;font-weight:300;font-size:5.3cqi;line-height:.9;letter-spacing:-.045em;font-variation-settings:"opsz" 72;font-variant-numeric:tabular-nums lining-nums;color:#fbeee9;text-shadow:0 0 1.4cqi rgba(255,150,130,.3)}
.csp-fig:nth-child(2) .csp-fig-v{font-style:italic}
.csp-fig-v i{font-style:normal;font-weight:300;margin-left:.06em;color:rgba(255,120,96,.95)}
.csp-fig h3{font-size:1.02cqi;font-weight:500;letter-spacing:-.01em;color:#fbeee9}
.csp-fig div p{margin-top:.5cqi !important;max-width:25cqi;font-size:.84cqi;line-height:1.48;color:rgba(246,233,228,.6)}

/* 6 · closing */
.csp-end{padding:0 1.1cqi 1.1cqi}
.csp-end::before{display:none}
.csp-end-panel{position:relative;height:37cqi;border-radius:1.15cqi;overflow:hidden;isolation:isolate;background:#6d0808}
.csp-end-panel>img{position:absolute;right:-2%;top:-8%;width:74%;height:116%;object-fit:cover;object-position:78% 20%;transform:scale(1.04);transition:transform 2.6s cubic-bezier(.2,.7,.2,1)}
.csp-anim .csp-end:not(.csp-in) .csp-end-panel>img{transform:scale(1.14) translate3d(2%,0,0)}
.csp-end-veil{position:absolute;inset:0;background:linear-gradient(90deg,#7c0a09 0%,#8f0c0b 26%,rgba(150,14,12,.82) 40%,rgba(150,14,12,.2) 66%,rgba(60,4,4,.1) 100%),linear-gradient(180deg,rgba(40,2,2,0) 55%,rgba(40,2,2,.62) 100%)}
.csp-end-veil::after{content:"";position:absolute;inset:0;opacity:.2;mix-blend-mode:overlay;background-image:${GRAIN}}
.csp-end-light{position:absolute;left:-10%;top:-50%;width:80%;height:130%;border-radius:50%;mix-blend-mode:screen;background:radial-gradient(closest-side,rgba(255,140,90,.34),rgba(255,70,40,.12) 50%,rgba(255,70,40,0));animation:csp-breathe 6.5s ease-in-out infinite alternate}
@keyframes csp-breathe{from{opacity:.45;transform:scale(.94)}to{opacity:1;transform:scale(1.05)}}
.csp-end-copy{position:absolute;left:0;width:64%;top:46%;translate:0 -50%;text-align:center;display:grid;justify-items:center}
.csp-end-copy p{font-size:1.5cqi;font-weight:400;letter-spacing:-.02em;color:rgba(255,226,216,.8)}
.csp-end-copy h2{margin-top:.2cqi !important;font-family:"Newsreader",Georgia,serif;font-weight:300;font-size:4.2cqi;line-height:1;letter-spacing:-.036em;font-variation-settings:"opsz" 72;color:#ffe9e0;text-shadow:0 0 1.2cqi rgba(255,140,110,.65)}
.csp-end-copy .csp-btn{margin-top:1.9cqi;justify-self:center}
.csp-end-foot{position:absolute;left:1.9cqi;right:1.9cqi;bottom:0;height:3.6cqi;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;border-top:1px solid rgba(255,200,180,.14);font-size:.8cqi;color:rgba(255,220,208,.66)}
.csp-end-links{display:flex;gap:1.8cqi;justify-content:flex-end}
.csp-end-links button:hover{color:#fff}

/* ---------- phone ---------- */
@container (max-width:640px){
  .csp-hero{--csp-cx:50%;--csp-cy:30%;--csp-wa:104cqi;--csp-wb:112cqi;--csp-ra:40;--csp-rb:26;--csp-ga:15;--csp-gb:17}
  .csp-panel{inset:2.6cqi 2.6cqi 1.3cqi;border-radius:4.4cqi}
  .csp-field{background:radial-gradient(120% 46% at 50% 2%,#ff6a2c 0%,#f2331c 18%,rgba(226,30,22,.88) 40%,rgba(170,14,12,0) 78%),radial-gradient(150% 80% at 50% 40%,#c41410 0%,#9c0d0c 44%,#5b0707 78%,#2a0303 100%)}
  .csp-lift{background:radial-gradient(130cqi 110cqi at var(--csp-cx) var(--csp-cy),rgba(255,176,120,.62),rgba(255,84,40,.3) 32%,rgba(255,40,20,.1) 58%,rgba(255,40,20,0) 78%)}
  .csp-g-wide{width:170cqi;height:150cqi}
  .csp-g-bloom{width:50cqi;height:50cqi}
  .csp-g-streak{width:150cqi;height:.7cqi}
  .csp-g-streak2{width:64cqi;height:3.6cqi}
  .csp-g-ghost{width:12cqi;height:12cqi;translate:calc(-50% + 22cqi) calc(-50% + 30cqi)}
  .csp-g-core{width:6cqi;height:6cqi}
  .csp-touch{width:20cqi;height:20cqi}
  .csp-nav{left:3.6cqi;right:3.6cqi;top:3.4cqi;height:11.4cqi;grid-template-columns:1fr auto;padding:0 1.7cqi 0 3.6cqi;border-radius:2.6cqi}
  .csp-brand{font-size:5.6cqi}
  .csp-links{display:none}
  .csp-btn{height:8.2cqi;padding:0 3.6cqi !important;border-radius:1.7cqi !important;font-size:3.2cqi}
  .csp-copy{top:71.500%;padding:0 5cqi}
  .csp-h{font-size:10.300cqi;line-height:.98}
  .csp-h-ink{text-shadow:0 0 3cqi rgba(255,128,96,.6),0 0 .7cqi rgba(255,196,170,.35)}
  .csp-h-glow{text-shadow:0 0 1.4cqi rgba(255,226,200,.95),0 0 5cqi rgba(255,150,100,.9),0 0 11cqi rgba(255,90,50,.6)}
  .csp-sub{margin-top:3.4cqi !important;font-size:4cqi}
  .csp-foot{left:5cqi;right:5cqi;bottom:4.4cqi;font-size:2.9cqi}
  .csp-explore{font-size:3.1cqi}
  .csp-explore::after{height:4cqi;margin-top:1.4cqi}

  .csp-sec{padding:0 6cqi}
  .csp-sec::before{background-size:6cqi 6cqi;background-image:radial-gradient(rgba(255,235,228,.2) .18cqi,transparent .22cqi)}
  .csp-anim [data-csp-rv]:not(.csp-in) .csp-r{transform:translate3d(0,4cqi,0)}
  .csp-t{font-size:9cqi}
  .csp-t-sub{margin-top:2.6cqi !important;font-size:3.7cqi;padding:0 4cqi}
  .csp-say{padding-top:24cqi;padding-bottom:18cqi}
  .csp-statement{font-size:9.3cqi;line-height:1.05;text-wrap:balance}
  .csp-statement span{display:inline}
  .csp-partners{margin-top:18cqi;display:block}
  .csp-count{justify-content:center;gap:2.6cqi}
  .csp-count b{font-size:9.6cqi}
  .csp-count span{font-size:3.1cqi}
  .csp-marks{margin-top:8cqi}
  .csp-marks-set{gap:11cqi;padding-right:11cqi}
  .csp-mark{font-size:4.9cqi}
  .csp-mark-1{font-size:5.6cqi}
  .csp-mark-1::before{width:3cqi;height:3cqi;border-width:.65cqi;margin-right:1cqi}
  .csp-mark-2{font-size:5.7cqi}
  .csp-mark-3{font-size:3.6cqi}
  .csp-mark-5::after{width:1.4cqi;height:1.4cqi;vertical-align:3cqi}
  .csp-land{padding-top:4cqi;padding-bottom:8cqi}
  .csp-frame{aspect-ratio:1.02;border-radius:3.6cqi;clip-path:inset(0 round 3.6cqi)}
  .csp-anim .csp-land:not(.csp-in) .csp-frame{clip-path:inset(6% 5% round 3.6cqi);transform:translate3d(0,4cqi,0)}
  .csp-frame img{object-position:62% 60%}
  .csp-stages{padding-top:16cqi;padding-bottom:20cqi}
  .csp-deck{margin-top:9cqi;width:88cqi;height:204cqi}
  .csp-card{top:0;left:50% !important;width:62cqi;height:66cqi;margin-left:-31cqi;padding:5.6cqi 5.4cqi 5cqi !important;border-radius:2.2cqi !important}
  .csp-card-0{--x:-6cqi;--y:2cqi;--rot:-5deg}
  .csp-card-1{--x:6cqi;--y:68cqi;--rot:4deg}
  .csp-card-2{--x:-4cqi;--y:134cqi;--rot:-3deg}
  .csp-card.csp-on{transform:translate3d(0,calc(var(--y) - 1cqi),0) rotate(0deg) scale(1.03)}
  .csp-anim .csp-stages:not(.csp-in) .csp-card{transform:translate3d(0,calc(var(--y) + 14cqi),0) rotate(calc(var(--rot)*2.2))}
  .csp-card-ic{width:5cqi;height:5cqi}
  .csp-card-t{font-size:5.6cqi}
  .csp-card-l{margin-top:9cqi;font-size:2.9cqi}
  .csp-card-go{left:5.4cqi;bottom:19.200cqi;font-size:3cqi;gap:1.2cqi}
  .csp-card-go svg{width:2.8cqi;height:2.8cqi}
  .csp-work{padding-top:4cqi;padding-bottom:16cqi}
  .csp-svcs{margin-top:9cqi !important}
  .csp-svc{grid-template-columns:1fr 1fr;row-gap:4.4cqi;padding:5.4cqi 0}
  .csp-svc-name{font-size:6.2cqi}
  .csp-svc-name small{font-size:2.8cqi;margin-bottom:1.2cqi}
  .csp-svc.csp-on .csp-svc-name{transform:translate3d(1.4cqi,0,0)}
  .csp-svc-items{padding-top:4.3cqi !important;font-size:3.2cqi}
  .csp-thumb{grid-column:1/-1;height:44cqi;border-radius:1.8cqi}
  .csp-figs{padding-top:2cqi;padding-bottom:18cqi}
  .csp-fig{grid-template-columns:34cqi 1fr;column-gap:5cqi;padding:7cqi 0}
  .csp-fig-v{font-size:16.5cqi}
  .csp-fig h3{font-size:3.9cqi}
  .csp-fig div p{margin-top:1.6cqi !important;max-width:none;font-size:3.1cqi}
  .csp-end{padding:0 2.6cqi 2.6cqi}
  .csp-end-panel{height:150cqi;border-radius:4.4cqi}
  .csp-end-panel>img{right:-30%;top:auto;bottom:0;width:150%;height:66%;object-position:70% 18%}
  .csp-end-veil{background:linear-gradient(180deg,#7c0a09 0%,#8f0c0b 30%,rgba(150,14,12,.7) 46%,rgba(150,14,12,.12) 72%,rgba(40,2,2,.6) 100%)}
  .csp-end-light{left:-30%;top:-20%;width:160%;height:70%}
  .csp-end-copy{width:100%;top:24%;padding:0 5cqi}
  .csp-end-copy p{font-size:4.2cqi}
  .csp-end-copy h2{margin-top:.8cqi !important;font-size:11.4cqi}
  .csp-end-copy .csp-btn{margin-top:5.6cqi}
  .csp-end-foot{left:5cqi;right:5cqi;height:11cqi;grid-template-columns:1fr auto;font-size:2.9cqi;border-top-color:rgba(255,200,180,.2)}
  .csp-end-links{display:none}
}

@media (prefers-reduced-motion:reduce){
  .csp-r,.csp-card,.csp-frame,.csp-thumb,.csp-end-panel>img,.csp-svc::before,.csp-svc-name{transition:none}
  .csp-explore::after,.csp-marks-run,.csp-frame img,.csp-frame i,.csp-end-light{animation:none}
}
`;
