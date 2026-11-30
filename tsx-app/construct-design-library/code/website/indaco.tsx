"use client";
// Construct Design · indaco. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=indaco

/**
 * INDACO · a portfolio website that scrolls
 *
 * The site of an independent art director, in indigo. The hero: a woman seen
 * from behind in a blue haze, a long ponytail in a steel cuff, wire glasses
 * with a blue lens. A light headline with one italic word on the left, a
 * framed "just released" card on the right, partner wordmarks, and the name
 * INDACO huge and pale behind her at the foot.
 *
 * The signature: she turns her head, as if someone called her, from looking
 * away toward the camera, to a three-quarter profile. She is ONE photograph (a transparent cut-out) and a
 * depth map, drawn in a small WebGL shader that pulls every pixel sideways by
 * its depth times the angle, so the head turns like a solid thing while the
 * coat stays pinned. The ponytail hangs from the cuff and swings after the
 * head on a spring. As the lens passes the red light a hot glint blooms and
 * slides along its rim, a cool rim light runs down her profile, and the
 * letters of the wordmark catch the light one after another. She holds the
 * turn, then turns back. About 9 s, and the pointer steers it.
 *
 * Then a short scroll: a black section with a turning award seal, a two-tone
 * statement and a pill button; three role cards that open one at a time; a
 * band of capitals between spinning bursts; a pale blue panel with rounded
 * shoulders that holds three services, the closing line and the footer.
 *
 * IN A BOX OR AS A PAGE. By default the site scrolls inside its own box (its
 * height is var(--design-h, 100svh)) and shows itself: with no touch it plays
 * the hero, glides to each section, and returns to the top (`tour`). Any
 * wheel, touch, press or key stops the tour for 8 s. For a real page pass
 * `flow`: the box opens (height auto, the document scrolls), the hero is one
 * screen tall, the tour is off and the reveals watch the viewport.
 *
 * One file, React only, a little WebGL (no library). Typefaces from Google
 * Fonts (loaded in the CSS): Inter Tight, Instrument Serif (the italic word),
 * Archivo expanded (the wordmark), Outfit (roles, pills), Geist Mono (years).
 *
 *   <Indaco />
 *   <Indaco flow onCta={(which) => router.push("/" + which)} />
 *
 * Props
 *   brand      the name: nav, wordmark, seal                     "Indaco"
 *   kicker     the small line over the headline                  "Art direction since 2014"
 *   headline   line one, line two, and its italic last word      ["Work that makes", "people", "turn."]
 *   line       the sentence under it
 *   cta        the dark button                                   "See the work"
 *   second     the pale button                                   "Book a call"
 *   releases   the card top right: title, kind, year, picture    three releases
 *   partners   invented wordmarks, set in type                   seven names
 *   statement  the two-tone statement: bright part, dim part
 *   roles      the three role cards: years, role, where, tags
 *   words      the capitals in the band
 *   services   the lines in the pale panel: name, line
 *   closing    the last line and its italic end                  ["Have something worth", "turning for?"]
 *   figure     the photograph, a transparent cut-out             "/design/websites/indaco/figure.webp"
 *   depth      its map: R depth (mid grey = the axis of the turn), G the ponytail, B the head
 *   plate      the same picture with the ponytail painted out (what shows where it was)
 *   haze       the colour of the light in the room               "#5f82aa"
 *   glint      the colour of the small light on the lens         "#ff2a1c"
 *   pace       how fast the hero plays, 1 = one turn in 9 s      1
 *   autoplay   the turn plays by itself                          true
 *   tour       the page scrolls itself when nobody touches it    true
 *   flow       a real page instead of a box (see above)          false
 *   sound      a tick on the role cards and the buttons          true
 *   onCta      called with "work", "call", "about" or "contact"
 *
 * Responsive by container query: on a phone every section is one column, the
 * figure stands in the lower half of the hero and the card sits on her coat.
 * Everything pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame (turned toward you, lit), no tour, no marquee.
 * Without WebGL the photograph itself is shown.
 * Keyboard: every control is a real button; the role cards take the arrows.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Release = { title: string; kind: string; year: string; src: string };
type Role = { years: string; role: string; where: string; tags: string[] };
type Service = { name: string; line: string };
type Cta = "work" | "call" | "about" | "contact";
type Props = {
  brand?: string;
  kicker?: string;
  headline?: [string, string, string];
  line?: string;
  cta?: string;
  second?: string;
  releases?: Release[];
  partners?: string[];
  statement?: [string, string];
  roles?: Role[];
  words?: string[];
  services?: Service[];
  closing?: [string, string];
  figure?: string;
  depth?: string;
  plate?: string;
  haze?: string;
  glint?: string;
  pace?: number;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (which: Cta) => void;
};

const RELEASES: Release[] = [
  { title: "Ferro eyewear", kind: "Campaign", year: "2026", src: "/design/websites/indaco/release-a.webp" },
  { title: "Otto chair", kind: "Launch film", year: "2026", src: "/design/websites/indaco/release-b.webp" },
  { title: "Nebbia coats", kind: "Identity", year: "2025", src: "/design/websites/indaco/release-c.webp" },
];
const PARTNERS = ["norda", "Halvar", "meridia", "Otto&Co", "kasa", "Vento", "lumo"];
const ROLES: Role[] = [
  { years: "2021 – Now", role: "Art director", where: "Independent, in Milan and wherever the shoot is", tags: ["Identity", "Film"] },
  { years: "2018 – 2021", role: "Design lead, Norda", where: "Copenhagen", tags: ["Product", "Systems"] },
  { years: "2014 – 2018", role: "Designer, Halvar", where: "Oslo", tags: ["Editorial", "Type"] },
];
const WORDS = ["Identity", "Art direction", "Film & motion", "Packaging", "Type design"];
const SERVICES: Service[] = [
  { name: "Identity", line: "Name, mark, voice, and the rules that keep them yours." },
  { name: "Art direction", line: "Campaigns, shoots and film, directed on set." },
  { name: "Digital", line: "Sites and products, designed to the last state." },
];

/* the photograph's own geometry, as fractions of figure.webp (1024 × 1536) */
const PIC = {
  w: 1024,
  h: 1536,
  /** how far the nearest point of the skull travels at full angle, as a fraction of the width */
  k: 0.07,
  /** the relief of the nape just above the cuff: the ponytail and its cuff travel with it */
  cuff: 0.41,
  /** the foot of the cuff (the tail swings from here) and where the neck pivots */
  tailY: 0.423,
  pivot: [0.5, 0.43],
  /** the rim of the lens, top to bottom: the glint slides along it */
  lensA: [0.8, 0.256],
  lensB: [0.774, 0.302],
} as const;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* F = the photograph (premultiplied). D: R = depth (0.5 is the axis of the turn), G = the ponytail and its cuff,
   B = the head. P = the plate: the same picture with the ponytail painted out of the coat.
   Each pixel is pulled sideways by its depth × the angle. The ponytail is its own layer: it is lifted off the
   picture (the plate shows where it was), shifted as one piece from the cuff, more toward its end, and laid back
   on top, so the coat beside it never stretches. Slopes are lit as they turn; the far edge takes a cool rim; a
   glint sits on the lens. */
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D,P;
uniform float ang,k,tTop,tEnd,tY,gl,gp,rim,rimY,asp;uniform vec3 gc;uniform vec2 ga,gb,pv;
void main(){
  float w=texture2D(D,uv).b;
  float ro=ang*.02*w,cs=cos(ro),sn=sin(ro);
  vec2 r=(uv-pv)*vec2(asp,1.);
  vec2 q0=pv+vec2(r.x*cs-r.y*sn,r.x*sn+r.y*cs)/vec2(asp,1.);
  float d0=texture2D(D,q0).r-.5;
  float d1=texture2D(D,q0+vec2(d0*ang*k,0.)).r-.5;
  vec2 q=q0+vec2(mix(d0,d1,.6)*ang*k,0.);
  vec4 c=texture2D(F,q);
  float was=max(max(texture2D(D,q+vec2(.01,0.)).g,texture2D(D,q-vec2(.01,0.)).g),max(texture2D(D,q+vec2(0.,.007)).g,texture2D(D,q).g));
  c=mix(c,vec4(texture2D(P,q).rgb*c.a,c.a),smoothstep(.02,.3,was));
  float dl=texture2D(D,q-vec2(.012,0.)).r,dr=texture2D(D,q+vec2(.012,0.)).r;
  float lit=1.+(dr-dl)*ang*1.9;
  float e=max(c.a-texture2D(F,q+vec2(.009,0.)).a,0.)*.55+max(c.a-texture2D(F,q+vec2(.004,0.)).a,0.)*.7;
  float band=exp(-pow((uv.y-rimY)/.085,2.));
  float face=smoothstep(.6,.7,uv.x)*smoothstep(.45,.38,uv.y)*smoothstep(.17,.23,uv.y);
  vec3 rgb=c.rgb*lit+vec3(.46,.68,1.)*c.a*e*rim*face*(.12+.62*band);
  float g=smoothstep(tY,1.,uv.y);
  vec2 qt=uv+vec2(mix(tTop,tEnd,g*g*(3.-2.*g)*.5+g*.5),0.);
  float mt=texture2D(D,qt).g;
  vec4 tl=texture2D(F,qt);
  rgb=mix(rgb,tl.rgb,mt);
  float al=mix(c.a,tl.a,mt);
  vec2 dv=(q-mix(ga,gb,gp))*vec2(asp,1.);
  float dd=dot(dv,dv);
  float core=exp(-dd/.000022),bloom=exp(-dd/.0011),streak=exp(-dv.y*dv.y/.00001)*exp(-dv.x*dv.x/.0085);
  rgb+=gl*(gc*(bloom*.55+streak*.42)+vec3(1.,.92,.88)*core*1.25);
  gl_FragColor=vec4(rgb,al);
}`;

const hex3 = (h: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(h.trim());
  if (!m) return [1, 0.16, 0.11];
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const sstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* The turn, by itself: seconds into a 9 s loop → the angle, -1 (looking away) to 1 (turned toward the camera). */
const CYCLE = 9;
function autoAngle(t: number) {
  const s = ((t % CYCLE) + CYCLE) % CYCLE;
  if (s < 0.8) return -1;
  if (s < 3.5) return -1 + 2 * inOut((s - 0.8) / 2.7);
  if (s < 6.0) return 1 - 0.035 * (1 - Math.cos(((s - 3.5) / 2.5) * Math.PI * 2));
  if (s < 8.5) return 1 - 2 * inOut((s - 6.0) / 2.5);
  return -1;
}

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick. Silent when `sound` is false, when the page is
   muted (html[data-cd-mute="1"]) and until the visitor has touched the page. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 1500) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.04);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        o.connect(g).connect(a.destination);
        o.start(t);
        o.stop(t + 0.05);
      } catch {
        /* no sound, no harm */
      }
    },
    [on],
  );
}

const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
function Burst({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      {RAYS.map((a) => (
        <path key={a} d="M20 3.2 21.7 12.4h-3.4Z" transform={`rotate(${a} 20 20)`} fill="currentColor" />
      ))}
    </svg>
  );
}
const Arrow = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3.2 8.8 8.8 3.2M4.4 3.2h4.4v4.4" />
  </svg>
);
const Chevron = () => (
  <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4.4 2.4 8 6l-3.6 3.6" />
  </svg>
);

export default function Indaco({
  brand = "Indaco",
  kicker = "Art direction since 2014",
  headline = ["Work that makes", "people", "turn."],
  line = "Identity, art direction and film for brands that would rather be remembered than noticed.",
  cta = "See the work",
  second = "Book a call",
  releases = RELEASES,
  partners = PARTNERS,
  statement = ["I give young brands the calm of old ones.", "One designer and one line of thought, from the first sketch to the last frame."],
  roles = ROLES,
  words = WORDS,
  services = SERVICES,
  closing = ["Have something worth", "turning for?"],
  figure = "/design/websites/indaco/figure.webp",
  depth = "/design/websites/indaco/depth.webp",
  plate = "/design/websites/indaco/plate.webp",
  haze = "#5f82aa",
  glint = "#ff2a1c",
  pace = 1,
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [rel, setRel] = useState(0);
  const [open, setOpen] = useState(0);
  const tick = useTick(sound);
  const NR = Math.max(1, releases.length), NO = Math.max(1, roles.length);
  const live = useRef({ pace, autoplay, tour, flow, glint, NR, NO });
  live.current = { pace, autoplay, tour, flow, glint, NR, NO };
  /** the last time a visitor chose a role card: they stop taking turns for a while */
  const roleTouch = useRef(-1e9);
  const letters = Array.from(brand.toUpperCase());

  useEffect(() => {
    const el = root.current, sc = scroller.current, canvas = cv.current;
    if (!el || !sc || !canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    const q = <T extends Element>(s: string) => el.querySelector<T>(s);
    const hero = q<HTMLElement>(".idc-hero")!;
    const letterEls = Array.from(el.querySelectorAll<HTMLElement>(".idc-word i"));
    const track = q<HTMLElement>(".idc-track");
    const rolesEl = q<HTMLElement>(".idc-roles");
    const nowEl = q<HTMLElement>(".idc-now");

    /* ---- reveals: only what is below the fold waits, and only if something will wake it ---- */
    const waiting = Array.from(el.querySelectorAll<HTMLElement>(".idc-rv"));
    let io: IntersectionObserver | null = null;
    if (!reduced.matches && typeof IntersectionObserver !== "undefined") {
      const fold = flow ? window.innerHeight : sc.clientHeight;
      const top0 = flow ? 0 : sc.getBoundingClientRect().top;
      io = new IntersectionObserver(
        (es) => {
          for (const e of es) if (e.isIntersecting) { e.target.classList.remove("idc-wait"); io?.unobserve(e.target); }
        },
        { root: flow ? null : sc, rootMargin: "0px 0px -8% 0px" },
      );
      const scale = sc.offsetHeight ? sc.getBoundingClientRect().height / sc.offsetHeight : 1;
      for (const w of waiting) {
        if ((w.getBoundingClientRect().top - top0) / (scale || 1) > fold * 0.96) { w.classList.add("idc-wait"); io.observe(w); }
      }
    }

    /* ---- the photograph in WebGL ---- */
    let ctx: WebGLRenderingContext | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(figure), load(depth), load(plate)]).then(([f, d, pl]) => {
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
      [f, d, pl].forEach((im, unit) => {
        g.activeTexture(g.TEXTURE0 + unit); g.bindTexture(g.TEXTURE_2D, g.createTexture());
        g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, unit === 0 ? 1 : 0);
        g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, im);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.LINEAR);
        g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      });
      g.uniform1i(g.getUniformLocation(pr, "F"), 0); g.uniform1i(g.getUniformLocation(pr, "D"), 1); g.uniform1i(g.getUniformLocation(pr, "P"), 2);
      for (const n of ["ang", "k", "tTop", "tEnd", "tY", "gl", "gp", "rim", "rimY", "asp", "gc", "ga", "gb", "pv"]) U[n] = g.getUniformLocation(pr, n);
      g.uniform1f(U.k, PIC.k); g.uniform1f(U.tY, PIC.tailY); g.uniform1f(U.asp, PIC.w / PIC.h);
      g.uniform2f(U.ga, PIC.lensA[0], PIC.lensA[1]); g.uniform2f(U.gb, PIC.lensB[0], PIC.lensB[1]); g.uniform2f(U.pv, PIC.pivot[0], PIC.pivot[1]);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      frame(0, performance.now());
      setGl(true);
      kick();
    }).catch(() => {});

    /* ---- state of the loop ---- */
    const ptr = { x: 0, on: false, at: -1e9 };
    let T = 0;             // the hero's own clock, seconds
    let ang = -1;          // what is drawn
    let tailEnd = -PIC.cuff * PIC.k, tailV = 0; // where the end of the ponytail is, and its speed
    let lightF = 0;        // the light on the wordmark follows the turn
    let cardT = 0, cardI = 0;
    let roleT = 0;
    let mx = 0, mv = 1;    // the band: offset and speed
    let bandHover = false;
    let pausedUntil = 0, wasPaused = false;
    const trip = { i: 0, moving: false, t: 0, from: 0, to: 0, dur: 0, next: 0 };

    const stops = () => {
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight), view = sc.clientHeight;
      const list = [0];
      el.querySelectorAll<HTMLElement>("[data-stop]").forEach((s) => {
        const y = Math.min(max, Math.max(0, Math.round(s.offsetTop - view * Number(s.dataset.stop || 0))));
        if (y - list[list.length - 1] > view * 0.22) list.push(y);
      });
      if (max - list[list.length - 1] > view * 0.22) list.push(max);
      else list[list.length - 1] = Math.max(list[list.length - 1], list.length > 1 ? max : 0);
      return list;
    };

    const frame = (dt: number, now: number) => {
      const still = reduced.matches, L = live.current;
      const s = (dt / 1000) * Math.max(0.25, L.pace);
      const view = L.flow ? window.innerHeight : sc.clientHeight;
      const top = L.flow ? 0 : sc.scrollTop;
      const heroOn = L.flow ? hero.getBoundingClientRect().bottom > 0 : top < hero.offsetHeight;

      /* the tour */
      if (L.tour && !L.flow && !still) {
        if (now < pausedUntil) wasPaused = true;
        else {
          const st = stops();
          if (wasPaused) {
            // go on from where the visitor left the page
            wasPaused = false; trip.moving = false; trip.t = 0;
            let i = 0;
            for (let j = 0; j < st.length; j++) if (st[j] <= top + 8) i = j;
            trip.i = i;
            trip.next = 1400;
          }
          if (!trip.moving) {
            trip.t += dt;
            const hold = trip.next || (trip.i === 0 ? 6400 : trip.i === st.length - 1 ? 3600 : 3400);
            if (trip.t >= hold && st.length > 1) {
              const last = trip.i >= st.length - 1;
              trip.from = top; trip.i = last ? 0 : trip.i + 1; trip.to = st[trip.i];
              trip.dur = last ? 1700 : 1350; trip.t = 0; trip.moving = true; trip.next = 0;
            }
          } else {
            trip.t += dt;
            const k = Math.min(1, trip.t / trip.dur);
            sc.scrollTop = trip.from + (trip.to - trip.from) * inOut(k);
            if (k >= 1) {
              trip.moving = false; trip.t = 0;
              if (trip.i === 0) T = 0.25; // back at the top: the turn starts over
            }
          }
        }
      }

      /* the hero */
      if (heroOn) {
        if (!still && L.autoplay) T += s;
        const idle = now - ptr.at > 6000;
        const target = still ? 1 : ptr.on && !idle ? Math.max(-1, Math.min(1, ptr.x * 1.25)) : L.autoplay ? autoAngle(T) : -1;
        // the head follows its target like something with weight
        ang = still ? 1 : ang + (target - ang) * (1 - Math.exp(-dt / (ptr.on && !idle ? 190 : 70)));
        // the ponytail: hangs from the cuff, its end follows on a soft spring
        const tTop = PIC.cuff * PIC.k * ang;
        if (still) { tailEnd = tTop; tailV = 0; }
        else {
          const h = Math.min(0.033, dt / 1000);
          tailV += ((tTop - tailEnd) * 34 - tailV * 4.2) * h;
          tailEnd += tailV * h;
        }
        const gI = Math.exp(-Math.pow((ang - 0.42) / 0.4, 2));
        const gP = Math.min(1, Math.max(0, (ang + 0.25) / 1.25));
        const rim = sstep(0.05, 0.95, ang);
        const rimY = 0.16 + 0.22 * sstep(0.2, 1, ang);
        lightF = still ? 1 : lightF + (sstep(-0.15, 0.9, ang) - lightF) * (1 - Math.exp(-dt / 420));
        if (ctx) {
          const c = hex3(L.glint);
          ctx.viewport(0, 0, canvas.width, canvas.height);
          ctx.uniform1f(U.ang, ang); ctx.uniform1f(U.tTop, tTop); ctx.uniform1f(U.tEnd, tailEnd);
          ctx.uniform1f(U.gl, gI); ctx.uniform1f(U.gp, gP); ctx.uniform1f(U.rim, rim); ctx.uniform1f(U.rimY, rimY);
          ctx.uniform3f(U.gc, c[0], c[1], c[2]);
          ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
        }
        hero.style.setProperty("--ang", ang.toFixed(4));
        hero.style.setProperty("--gl", gI.toFixed(3));
        hero.style.setProperty("--rim", rim.toFixed(3));
        hero.style.setProperty("--sc", L.flow ? "0" : Math.min(1, top / Math.max(1, hero.offsetHeight)).toFixed(4));
        // the letters catch the light one after another, left to right
        const n = letterEls.length;
        for (let i = 0; i < n; i++) {
          const x = lightF * (n + 1.6) - i;
          const on = Math.min(1, Math.max(0, x));
          const peak = Math.exp(-Math.pow((x - 0.9) / 0.7, 2));
          letterEls[i].style.setProperty("--b", Math.min(1, on * 0.72 + peak * 0.5).toFixed(3));
        }
        // the card: one release every 5 s
        if (!still) {
          cardT += s;
          if (cardT >= 5) { cardT = 0; cardI = (cardI + 1) % L.NR; setRel(cardI); }
          nowEl?.style.setProperty("--np", (cardT / 5).toFixed(4));
        }
      }

      /* the role cards take turns while they are on screen and nobody has chosen */
      if (rolesEl && !still) {
        const y = L.flow ? rolesEl.getBoundingClientRect().top : rolesEl.offsetTop - top;
        if (y < view * 0.9 && y + rolesEl.offsetHeight > view * 0.1 && now - roleTouch.current > 6000) {
          roleT += dt;
          if (roleT >= 2600) { roleT = 0; setOpen((o) => (o + 1) % L.NO); }
        } else roleT = 0;
        rolesEl.style.setProperty("--rp", Math.min(1, roleT / 2600).toFixed(4));
      }

      /* the band of capitals: it runs, and slows under the pointer */
      if (track && !still) {
        const half = track.scrollWidth / 2;
        mv += ((bandHover ? 0.16 : 1) - mv) * (1 - Math.exp(-dt / 320));
        mx = (mx + (dt / 1000) * mv * el.offsetWidth * 0.062) % Math.max(1, half);
        track.style.transform = `translate3d(${(-mx).toFixed(2)}px,0,0)`;
      }
    };

    let raf = 0, prev = 0, seen = true;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt, now);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => { if (!raf && seen && !document.hidden) raf = requestAnimationFrame(loop); };

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = hero.getBoundingClientRect();
      if (e.clientY > r.bottom) { ptr.on = false; return; }
      ptr.x = ((e.clientX - r.left) / r.width) * 2 - 1; ptr.on = true; ptr.at = performance.now();
    };
    const leave = () => { ptr.on = false; };
    const hold = () => { pausedUntil = performance.now() + 8000; };
    const band = q<HTMLElement>(".idc-band");
    const bIn = () => { bandHover = true; }, bOut = () => { bandHover = false; };
    el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave);
    el.addEventListener("wheel", hold, { passive: true }); el.addEventListener("touchstart", hold, { passive: true });
    el.addEventListener("pointerdown", hold); el.addEventListener("keydown", hold);
    band?.addEventListener("pointerenter", bIn); band?.addEventListener("pointerleave", bOut);
    const vis = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) kick(); });
    vis.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io?.disconnect(); vis.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave);
      el.removeEventListener("wheel", hold); el.removeEventListener("touchstart", hold);
      el.removeEventListener("pointerdown", hold); el.removeEventListener("keydown", hold);
      band?.removeEventListener("pointerenter", bIn); band?.removeEventListener("pointerleave", bOut);
      for (const w of waiting) w.classList.remove("idc-wait");
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [figure, depth, plate, flow]);

  const pick = (i: number, quiet = false) => {
    roleTouch.current = typeof performance !== "undefined" ? performance.now() : 0;
    setOpen(i);
    if (!quiet) tick(1300 + i * 160);
  };
  const onRoleKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (open + d + NO) % NO;
    pick(n);
    e.currentTarget.querySelectorAll<HTMLButtonElement>(".idc-role")[n]?.focus();
  };
  const go = (which: Cta) => { tick(1700); onCta?.(which); };
  const at = ((rel % NR) + NR) % NR;
  const release = releases[at];
  const seal = `${brand.toUpperCase()} · ART DIRECTION · SINCE 2014 · `;

  return (
    <div ref={root} className={`idc-root${flow ? " idc-flow" : ""}`} style={{ "--idc-haze": haze, "--idc-glint": glint } as CSSProperties}>
      <style>{css}</style>
      <div ref={scroller} className="idc-scroll" data-design-scroll="">
        {/* ------------------------------------------------ the hero */}
        <section className="idc-hero" aria-label={`${brand}: art direction`}>
          <div className="idc-sky" aria-hidden="true" />
          <div className="idc-red" aria-hidden="true" />
          <div className="idc-word" aria-hidden="true">
            {letters.map((c, i) => (
              <i key={i} style={{ "--i": i, "--base": Math.max(0.16, 0.92 - i * 0.2).toFixed(2) } as CSSProperties}>{c}</i>
            ))}
          </div>
          <div className="idc-fig" aria-hidden="true">
            <span className="idc-halo" />
            <img className={`idc-photo${gl ? " idc-off" : ""}`} src={figure} alt="" draggable={false} />
            <canvas ref={cv} className="idc-canvas" />
            <span className="idc-flare" />
          </div>
          <div className="idc-grain" aria-hidden="true" />

          <header className="idc-nav">
            <span className="idc-logo" aria-label={brand}><i /><i /><b>{brand}</b></span>
            <nav className="idc-links" aria-label="Sections">
              <button type="button" className="idc-on" onClick={() => go("work")}>Work</button>
              <button type="button" onClick={() => go("about")}>About</button>
              <button type="button" onClick={() => go("work")}>Films</button>
              <button type="button" onClick={() => go("about")}>Journal</button>
            </nav>
            <button type="button" className="idc-hello" onClick={() => go("contact")}><i />Say hello<span><Arrow /></span></button>
          </header>

          <div className="idc-copy">
            <p className="idc-kicker">{kicker}</p>
            <h1 className="idc-h">
              <span>{headline[0]}</span>
              <span>{headline[1]} <em>{headline[2]}</em></span>
            </h1>
            <p className="idc-line">{line}</p>
            <div className="idc-cta">
              <button type="button" className="idc-btn idc-btn-a" onClick={() => go("work")}>{cta}</button>
              <button type="button" className="idc-btn idc-btn-b" onClick={() => go("call")}><i />{second}<span><Arrow /></span></button>
            </div>
          </div>

          <aside className="idc-now" aria-label="Just released">
            <div className="idc-now-head">
              <p><small>Just released</small><b key={at}>{release?.title}</b></p>
              <span className="idc-year">{release?.year}</span>
            </div>
            <button type="button" className="idc-frame" onClick={() => go("work")} aria-label={`Open ${release?.title ?? "the release"}`}>
              {releases.map((r, i) => (
                <img key={r.src} src={r.src} alt="" draggable={false} className={i === at ? "idc-on" : ""} />
              ))}
              <span className="idc-round"><Arrow /></span>
              <span className="idc-kind" key={at}>{release?.kind}</span>
              <span className="idc-bar"><i /></span>
            </button>
          </aside>

          <div className="idc-partners" aria-label="Partners">
            <small>Partners</small>
            <p>
              {partners.map((p, i) => (
                <span key={p} className={i === 0 ? "idc-first" : ""}><i className={`idc-pm idc-pm-${i % 4}`} />{p}</span>
              ))}
            </p>
          </div>
        </section>

        {/* ------------------------------------------------ about */}
        <section className="idc-about" data-stop="0" aria-label="About">
          <div className="idc-info">
            <span>• 11 years in practice</span>
            <span className="idc-globe">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true"><circle cx="12" cy="12" r="9.2" /><path d="M2.8 12h18.4M12 2.8c3 2.6 3 15.8 0 18.4M12 2.8c-3 2.6-3 15.8 0 18.4M4.6 7.2h14.8M4.6 16.8h14.8" /></svg>
              <em>Working with teams<br />in nine time zones</em>
            </span>
            <span>• Scroll</span>
          </div>
          <div className="idc-about-grid">
            <div className="idc-rec idc-rv">
              <small>Recognition</small>
              <div className="idc-seal" aria-hidden="true">
                <svg className="idc-seal-text" viewBox="0 0 200 200">
                  <defs><path id="idc-seal-path" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
                  <circle cx="100" cy="100" r="98.5" fill="none" stroke="currentColor" strokeOpacity=".55" strokeWidth=".8" />
                  <text><textPath href="#idc-seal-path" textLength="484" lengthAdjust="spacing">{seal}</textPath></text>
                </svg>
                <svg className="idc-seal-rings" viewBox="0 0 80 80">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <g key={i} transform={`rotate(${-24 + i * 3} 40 40)`}>
                      <ellipse cx={40 + (i - 2) * 3.4} cy="40" rx="11.5" ry="21" fill="none" stroke="currentColor" strokeWidth=".9" vectorEffect="non-scaling-stroke" style={{ animationDelay: `${(-i * 0.5).toFixed(1)}s` }} />
                    </g>
                  ))}
                </svg>
              </div>
            </div>
            <div className="idc-say">
              <p className="idc-state idc-rv">{statement[0]} <span>{statement[1]}</span></p>
              <button type="button" className="idc-pill idc-rv" onClick={() => go("about")}>Read the long version<span><Chevron /></span></button>
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ roles */}
        <section className="idc-roles" data-stop="0.2" aria-label="Experience">
          <div className="idc-role-row idc-rv" role="group" aria-label="Roles" onKeyDown={onRoleKey}>
            {roles.map((r, i) => (
              <button
                key={r.role}
                type="button"
                className={`idc-role${i === open ? " idc-open" : ""}`}
                aria-pressed={i === open}
                onClick={() => pick(i)}
                onPointerEnter={(e) => { if (e.pointerType === "mouse" && i !== open) pick(i, true); }}
              >
                <span className="idc-years">{r.years}</span>
                <span className="idc-role-name">{r.role}</span>
                <span className="idc-where">{r.where}</span>
                <span className="idc-tags">{r.tags.map((t) => <i key={t}>{t}</i>)}</span>
                <Burst className="idc-role-burst" />
                <span className="idc-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="idc-under"><i /></span>
              </button>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ the band */}
        <div className="idc-band" aria-label={words.join(", ")}>
          <div className="idc-track" aria-hidden="true">
            {[0, 1, 2, 3].map((k) => words.map((w) => (
              <span key={`${k}-${w}`}>{w}<Burst className="idc-burst" /></span>
            )))}
          </div>
        </div>

        {/* ------------------------------------------------ services, closing, footer */}
        <section className="idc-serv" data-stop="0.07" aria-label="Services">
          <div className="idc-panel idc-rv">
            <div className="idc-serv-top">
              <small>Services</small>
              <p>I take on six projects a year, so each one gets all of me: the thinking, the making and the last pixel.</p>
            </div>
            <ul className="idc-list">
              {services.map((s, i) => (
                <li key={s.name}>
                  <button type="button" onClick={() => go("work")}>
                    <span className="idc-sn">{String(i + 1).padStart(2, "0")}</span>
                    <b>{s.name}</b>
                    <em>{s.line}</em>
                    <span className="idc-sa"><Arrow /></span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="idc-close">
              <h2>{closing[0]} <em>{closing[1]}</em></h2>
              <button type="button" className="idc-btn idc-btn-a" onClick={() => go("call")}>{second}<span><Arrow /></span></button>
            </div>
            <footer className="idc-foot">
              <span>© 2026 {brand}</span>
              <span>Milan · 45.46° N, 9.19° E</span>
              <span className="idc-foot-links"><button type="button" onClick={() => go("contact")}>Email</button><button type="button" onClick={() => go("contact")}>Instagram</button><button type="button" onClick={() => go("contact")}>Vimeo</button></span>
            </footer>
          </div>
        </section>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800&family=Geist+Mono:wght@400&family=Instrument+Serif:ital@1&family=Inter+Tight:wght@300;400;500;600&family=Outfit:wght@300;400&display=swap");
.idc-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);min-height:640px;
  --ink:#04070a;--pale:#b6c8da;--night:#0b1630;--haze:var(--idc-haze,#5f82aa);
  background:var(--ink);color:#fff;font-family:"Inter Tight",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.idc-root,.idc-root *,.idc-root *::before,.idc-root *::after{box-sizing:border-box}
.idc-root{line-height:1.21;letter-spacing:normal;text-align:left}
/* its own reset, at zero specificity (:where), so every class below wins and the page's reset, or the lack of one, changes nothing */
:where(.idc-root) :where(button){font:inherit;line-height:inherit;letter-spacing:inherit;text-transform:none;color:inherit;border:0;border-radius:0;background:none;margin:0;padding:0;cursor:pointer;text-align:inherit;appearance:none;-webkit-appearance:none}
:where(.idc-root) :where(p,h1,h2,ul,li,header,footer,aside,nav,section){margin:0;padding:0}
:where(.idc-root) :where(img,canvas,svg){max-width:none}
:where(.idc-root) :where(b){font-weight:inherit}
.idc-root li{list-style:none}
.idc-root i,.idc-root em{font-style:normal}
.idc-root small{font-size:inherit}
.idc-root button:focus-visible{outline:2px solid #9cc3ff;outline-offset:3px}
.idc-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.idc-scroll::-webkit-scrollbar{display:none}
.idc-scroll>.idc-hero{height:100%;min-height:640px}
/* a real page: the box opens and the document scrolls */
.idc-flow{height:auto;overflow:visible}
.idc-flow>.idc-scroll{position:static;overflow:visible}
.idc-flow>.idc-scroll>.idc-hero{height:100svh}

/* what waits below the fold rises into place */
.idc-rv{transition:opacity .9s cubic-bezier(.2,.7,.2,1),transform 1.1s cubic-bezier(.2,.8,.2,1)}
.idc-rv.idc-wait{opacity:0;transform:translate3d(0,3cqi,0)}

/* ---------------------------------------------------------------- hero */
.idc-hero{position:relative;overflow:hidden;--ang:1;--gl:.12;--rim:1;--sc:0;background:#02040a}
.idc-sky{position:absolute;inset:0;
  background:
    radial-gradient(58% 60% at 74% 62%,color-mix(in srgb,var(--haze) 78%,#fff) 0%,color-mix(in srgb,var(--haze) 60%,transparent) 44%,transparent 78%),
    radial-gradient(60% 46% at 22% 100%,color-mix(in srgb,var(--haze) 66%,#dfe9f4) 0%,transparent 72%),
    linear-gradient(180deg,#02040a 0%,#050c1a 20%,color-mix(in srgb,var(--haze) 34%,#040a16) 46%,color-mix(in srgb,var(--haze) 78%,#0a1322) 74%,color-mix(in srgb,var(--haze) 52%,#c9d8e8) 100%);
  opacity:calc(1 - var(--sc)*.5)}
/* the room answers the turn: the haze behind her opens a little as the light arrives */
.idc-sky::after{content:"";position:absolute;inset:0;background:radial-gradient(34% 44% at 66% 44%,rgba(214,232,255,.34),rgba(214,232,255,0) 72%);opacity:calc(var(--rim)*.9);will-change:opacity}
.idc-red{position:absolute;right:-6cqi;top:26%;width:38cqi;aspect-ratio:1;border-radius:50%;pointer-events:none;
  background:radial-gradient(closest-side,color-mix(in srgb,var(--idc-glint,#ff2a1c) 46%,transparent),color-mix(in srgb,var(--idc-glint,#ff2a1c) 12%,transparent) 46%,transparent 76%);
  opacity:calc(.3 + var(--gl)*.5);mix-blend-mode:screen;will-change:opacity}
.idc-grain{position:absolute;inset:0;pointer-events:none;opacity:.2;mix-blend-mode:overlay;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .6 0 0 0 0 .6 0 0 0 0 .6 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}

/* the name, huge, behind her: each letter has its own light */
.idc-word{position:absolute;left:0;right:0;bottom:-4.6cqi;display:flex;justify-content:center;font-family:"Archivo","Inter Tight",sans-serif;font-stretch:125%;font-weight:800;font-size:19.6cqi;line-height:.8;letter-spacing:-.03em;white-space:nowrap;user-select:none;
  transform:translate3d(0,calc(var(--sc)*-7cqi),0);will-change:transform}
.idc-word i{--b:0;display:block;color:transparent;background:linear-gradient(180deg,#f6f9fd 8%,#c3d3e4 52%,rgba(160,184,210,.55) 100%);-webkit-background-clip:text;background-clip:text;
  opacity:calc(var(--base) + (1 - var(--base))*var(--b));filter:drop-shadow(0 0 1.6cqi rgba(206,228,255,calc(var(--b)*.5)));will-change:opacity,filter}

/* the figure */
.idc-fig{position:absolute;left:53.4%;top:4.5%;height:calc(100% + 13cqi);aspect-ratio:1024/1536;translate:-50% 0;pointer-events:none;
  transform:translate3d(0,calc(var(--sc)*9cqi),0);will-change:transform}
.idc-fig img,.idc-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
.idc-photo.idc-off{opacity:0}
.idc-halo{position:absolute;left:36%;top:6%;width:76%;aspect-ratio:1;border-radius:50%;
  background:radial-gradient(closest-side,rgba(196,222,255,.5),rgba(150,190,240,.16) 52%,rgba(150,190,240,0) 76%);opacity:calc(.2 + var(--rim)*.5);will-change:opacity}
/* the glint spills past her outline */
.idc-flare{position:absolute;left:77%;top:29.5%;width:44%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;mix-blend-mode:screen;
  background:radial-gradient(closest-side,color-mix(in srgb,var(--idc-glint,#ff2a1c) 70%,#fff 8%),color-mix(in srgb,var(--idc-glint,#ff2a1c) 22%,transparent) 34%,transparent 70%);
  opacity:calc(var(--gl)*.6);transform:scale(calc(.5 + var(--gl)*.6));will-change:transform,opacity}

/* nav */
.idc-nav{position:absolute;left:0;right:0;top:0;z-index:6;display:flex;align-items:center;padding:2.3cqi 1.9cqi 0;font-size:.98cqi}
.idc-logo{display:flex;align-items:center;gap:.28cqi;width:11.6cqi}
.idc-logo i{width:.56cqi;height:1.3cqi;background:#fff;transform:skewX(-22deg)}
.idc-logo i+i{opacity:.55}
.idc-logo b{margin-left:.55cqi;font-weight:500;font-size:1.22cqi;letter-spacing:-.03em}
.idc-links{display:flex;gap:2.1cqi}
.idc-links button{color:rgba(255,255,255,.74);letter-spacing:-.01em;transition:color .2s}
.idc-links button:hover,.idc-links .idc-on{color:#fff}
.idc-hello{margin-left:auto;display:flex;align-items:center;gap:.7cqi;height:3.05cqi;padding:0 .42cqi 0 1cqi !important;background:var(--pale) !important;color:#0a1220 !important;font-size:.92cqi;letter-spacing:-.01em;border-radius:.12cqi;transition:background .2s}
.idc-hello:hover{background:#cfdded !important}
.idc-hello>i,.idc-btn-b>i{width:.42cqi;height:.42cqi;border-radius:50%;background:#0a1220}
.idc-hello span,.idc-btn span{display:grid;place-items:center;width:2.2cqi;height:2.2cqi;background:var(--night);color:#fff;margin-left:1.2cqi;border-radius:.1cqi;transition:transform .3s cubic-bezier(.3,1.4,.5,1)}
.idc-hello svg,.idc-btn svg{width:.82cqi;height:.82cqi}
.idc-hello:hover span,.idc-btn:hover span{transform:rotate(45deg)}

/* copy */
.idc-copy{position:absolute;left:1.9cqi;top:20.6%;z-index:5;width:46cqi}
.idc-kicker{font-size:.86cqi;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.72)}
.idc-kicker::before{content:"- "}
.idc-h{margin-top:2.1cqi !important;font-weight:300;font-size:5.7cqi;line-height:.97;letter-spacing:-.058em}
.idc-h span{display:block;white-space:nowrap}
.idc-h span:first-child{background:linear-gradient(90deg,#fff 0%,#fff 62%,rgba(255,255,255,.8) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.idc-h em{font-family:"Instrument Serif","Times New Roman",serif;font-style:italic;font-weight:400;font-size:1.13em;letter-spacing:-.035em;margin-left:-.04em}
.idc-line{margin-top:1.9cqi !important;max-width:27cqi;font-size:1.22cqi;line-height:1.42;letter-spacing:-.022em;color:rgba(255,255,255,.62)}
.idc-cta{margin-top:2.4cqi;display:flex;gap:.7cqi}
.idc-btn{display:inline-flex;align-items:center;gap:.8cqi;height:4.1cqi;padding:0 2.4cqi !important;font-size:1.12cqi;font-weight:500;letter-spacing:-.015em;border-radius:.12cqi;transition:transform .18s cubic-bezier(.3,1.4,.5,1),background .2s}
.idc-btn:active{transform:scale(.97)}
.idc-btn-a{background:var(--night) !important;color:#fff !important;box-shadow:0 0 0 1px rgba(255,255,255,.06) inset}
.idc-btn-a:hover{background:#13224a !important}
.idc-btn-b{background:var(--pale) !important;color:#0a1220 !important;padding:0 .6cqi 0 1.2cqi !important}
.idc-btn-b:hover{background:#cfdded !important}
.idc-btn span{width:2.9cqi;height:2.9cqi;margin-left:1.4cqi}

/* the card, top right */
.idc-now{position:absolute;right:1.8cqi;top:21.4%;z-index:5;width:27.4cqi}
.idc-now-head{display:flex;align-items:flex-end;justify-content:space-between;padding:0 .1cqi}
.idc-now-head small{display:block;font-size:.9cqi;color:rgba(255,255,255,.66);letter-spacing:-.01em}
.idc-now-head b{display:block;margin-top:.5cqi;font-weight:400;font-size:1.46cqi;letter-spacing:-.035em;animation:idc-rise .6s cubic-bezier(.2,.8,.2,1)}
.idc-year{height:1.75cqi;padding:0 .8cqi;border-radius:1cqi;background:rgba(223,233,244,.82);color:#0a1220;font-size:.72cqi;display:grid;place-items:center;font-variant-numeric:tabular-nums}
.idc-frame{position:relative;display:block;width:100%;margin-top:1.1cqi;aspect-ratio:1.8;border-radius:1.15cqi;overflow:hidden;background:#0a1322 !important;
  box-shadow:0 0 0 .14cqi rgba(198,216,236,.62),0 0 0 .2cqi rgba(255,255,255,.08),0 2.4cqi 4cqi -2cqi rgba(2,6,14,.7);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.idc-frame:hover{transform:scale(1.012)}
.idc-frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transform:scale(1.07);transition:opacity .9s ease,transform 6s cubic-bezier(.2,.6,.3,1)}
.idc-frame img.idc-on{opacity:1;transform:scale(1)}
.idc-round{position:absolute;right:28%;top:38%;width:4.1cqi;height:4.1cqi;border-radius:50%;display:grid;place-items:center;background:rgba(9,16,30,.72);box-shadow:0 0 0 1px rgba(255,255,255,.22) inset;color:#fff;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.idc-round svg{width:1.1cqi;height:1.1cqi}
.idc-frame:hover .idc-round{transform:scale(1.1) rotate(45deg)}
.idc-kind{position:absolute;left:1.2cqi;top:1.05cqi;font-size:.76cqi;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.8);animation:idc-rise .6s cubic-bezier(.2,.8,.2,1)}
.idc-bar{position:absolute;left:9.5%;right:9.5%;bottom:1.9cqi;height:.14cqi;min-height:1.5px;background:rgba(255,255,255,.26);border-radius:1cqi;overflow:hidden}
.idc-bar i{display:block;width:100%;height:100%;background:#fff;transform-origin:0 50%;transform:scaleX(var(--np,.3))}
@keyframes idc-rise{from{opacity:0;transform:translateY(.5cqi)}to{opacity:1;transform:none}}

/* partners */
.idc-partners{position:absolute;right:1.8cqi;top:60%;z-index:5;width:28cqi;text-align:right}
.idc-partners small{font-size:.9cqi;color:rgba(255,255,255,.8);letter-spacing:-.01em}
.idc-partners p{margin-top:1.4cqi !important;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:1.5cqi 2.1cqi;font-size:1.02cqi;font-weight:500;letter-spacing:-.03em;color:rgba(232,240,250,.44)}
.idc-partners span{display:inline-flex;align-items:center;gap:.4cqi}
.idc-partners .idc-first{font-size:1.4cqi;font-weight:600;color:#fff}
.idc-pm{width:.86em;height:.86em;background:currentColor;flex:none}
.idc-pm-0{clip-path:polygon(0 0,100% 0,60% 50%,100% 100%,0 100%,40% 50%)}
.idc-pm-1{border-radius:50% 50% 50% 0}
.idc-pm-2{clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}
.idc-pm-3{border-radius:50%;box-shadow:0 0 0 .14em var(--ink) inset,0 0 0 .3em currentColor inset;background:none}

/* ---------------------------------------------------------------- about */
.idc-about{position:relative;background:var(--ink);padding:0 1.9cqi 9cqi}
.idc-info{display:flex;align-items:center;justify-content:space-between;height:9.6cqi;font-size:.86cqi;letter-spacing:-.02em;color:rgba(255,255,255,.9)}
.idc-globe{display:flex;align-items:center;gap:.8cqi}
.idc-globe svg{width:1.8cqi;height:1.8cqi}
.idc-globe em{padding-left:.8cqi;border-left:1px solid rgba(255,255,255,.4);font-size:.62cqi;line-height:1.35;color:rgba(255,255,255,.78)}
.idc-about-grid{display:grid;grid-template-columns:47.4cqi 1fr;padding:10cqi 4.3cqi 0}
.idc-rec small{display:block;font-size:.62cqi;letter-spacing:.06em;text-transform:uppercase;color:rgba(255,255,255,.42)}
.idc-seal{position:relative;width:14.6cqi;aspect-ratio:1;margin-top:3.2cqi;color:#eef3f9}
.idc-seal-text{position:absolute;inset:0;width:100%;height:100%;animation:idc-spin 26s linear infinite}
.idc-seal-text text{font-family:"Outfit","Inter Tight",sans-serif;font-size:10.4px;font-weight:400;letter-spacing:.2em;fill:currentColor}
.idc-seal-rings{position:absolute;inset:27%;width:46%;height:46%;animation:idc-spin 18s linear infinite reverse}
.idc-seal-rings ellipse{transform-box:fill-box;transform-origin:center;animation:idc-coil 3.4s ease-in-out infinite}
@keyframes idc-spin{to{transform:rotate(360deg)}}
@keyframes idc-coil{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.36)}}
.idc-say{padding-top:1.1cqi}
.idc-state{font-weight:300;font-size:2.86cqi;line-height:1.19;letter-spacing:-.05em;text-indent:5.6cqi;max-width:38.5cqi}
.idc-state span{color:rgba(255,255,255,.4)}
.idc-pill{margin-top:3.3cqi;display:inline-flex;align-items:center;gap:2.1cqi;height:4.25cqi;padding:0 .46cqi 0 2.1cqi !important;border-radius:3cqi;box-shadow:0 0 0 1px rgba(255,255,255,.32) inset;font-family:"Outfit","Inter Tight",sans-serif;font-weight:300;font-size:1.36cqi;letter-spacing:-.01em;transition:background .25s,transition-delay 0s}
.idc-pill.idc-rv{transition-delay:.12s}
.idc-pill span{display:grid;place-items:center;width:3.3cqi;height:3.3cqi;border-radius:50%;background:#5b5e63;transition:transform .35s cubic-bezier(.3,1.4,.5,1),background .25s}
.idc-pill svg{width:1.3cqi;height:1.3cqi}
.idc-pill:hover{background:rgba(255,255,255,.06) !important}
.idc-pill:hover span{transform:translateX(.3cqi);background:#8a9db2}

/* ---------------------------------------------------------------- roles */
.idc-roles{background:var(--ink);padding:0 6.2cqi 2.2cqi}
.idc-role-row{display:flex;gap:.7cqi}
.idc-role{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;flex:1 1 0;min-width:0;height:15.4cqi;padding:1.9cqi 2.05cqi !important;border-radius:.7cqi;background:#0f1113 !important;overflow:visible;
  transition:flex-grow .7s cubic-bezier(.3,.9,.2,1),background .4s}
.idc-role.idc-open{flex-grow:2.05;background:#131518 !important}
.idc-years{display:block;flex:none;font-family:"Geist Mono",ui-monospace,"SF Mono",Menlo,monospace;font-size:.84cqi;color:rgba(255,255,255,.46);letter-spacing:-.01em;white-space:nowrap}
.idc-role-name{display:block;flex:none;max-width:100%;margin-top:.55cqi;font-family:"Outfit","Inter Tight",sans-serif;font-weight:400;font-size:1.86cqi;letter-spacing:-.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.idc-where{display:block;flex:none;margin-top:.5cqi;font-size:.9cqi;color:rgba(255,255,255,.42);letter-spacing:-.01em;white-space:nowrap;opacity:0;transform:translateY(.4cqi);transition:opacity .3s,transform .5s cubic-bezier(.2,.8,.2,1)}
.idc-tags{position:absolute;left:2.05cqi;bottom:1.9cqi;display:flex;gap:.5cqi;opacity:0;transform:translateY(.5cqi);transition:opacity .25s,transform .5s cubic-bezier(.2,.8,.2,1)}
.idc-tags i{display:grid;place-items:center;height:2.3cqi;padding:0 1.25cqi;border-radius:2cqi;box-shadow:0 0 0 1px rgba(255,255,255,.42) inset;font-family:"Outfit","Inter Tight",sans-serif;font-size:.96cqi}
.idc-role-burst{position:absolute;right:1.9cqi;top:1.8cqi;width:2.5cqi;height:2.5cqi;color:rgba(255,255,255,.42);opacity:0;transform:scale(.4);transition:opacity .3s,transform .6s cubic-bezier(.3,1.4,.5,1);animation:idc-spin 7s linear infinite;animation-play-state:paused}
.idc-num{position:absolute;right:2.05cqi;bottom:1.9cqi;font-family:"Geist Mono",ui-monospace,monospace;font-size:.86cqi;color:rgba(255,255,255,.4);transition:opacity .3s}
.idc-open .idc-where,.idc-open .idc-tags{opacity:1;transform:none;transition-delay:.18s}
.idc-open .idc-role-burst{opacity:1;animation-play-state:running}
.idc-open .idc-role-burst{transform:none}
.idc-open .idc-num{opacity:0}
.idc-under{position:absolute;left:0;right:0;bottom:-1.7cqi;height:1px;background:rgba(255,255,255,.1);overflow:hidden}
.idc-under i{display:block;width:100%;height:100%;background:var(--pale);transform-origin:0 50%;transform:scaleX(0)}
.idc-open .idc-under i{transform:scaleX(var(--rp,0))}

/* ---------------------------------------------------------------- the band */
.idc-band{margin-top:13cqi;background:linear-gradient(180deg,#080b19,#0a0d1e);overflow:hidden;height:9.4cqi;display:flex;align-items:center;position:relative}
.idc-band::before,.idc-band::after{content:"";position:absolute;top:0;bottom:0;width:7cqi;z-index:1;pointer-events:none}
.idc-band::before{left:0;background:linear-gradient(90deg,#090c1b,rgba(9,12,27,0))}
.idc-band::after{right:0;background:linear-gradient(270deg,#090c1b,rgba(9,12,27,0))}
.idc-track{display:flex;flex:none;will-change:transform}
.idc-track span{display:flex;align-items:center;flex:none;font-weight:500;font-size:2.72cqi;letter-spacing:-.045em;text-transform:uppercase;white-space:nowrap}
.idc-burst{width:3.1cqi;height:3.1cqi;margin:0 4.2cqi;color:var(--pale);animation:idc-spin 6s linear infinite}

/* ---------------------------------------------------------------- services */
.idc-serv{background:var(--ink);padding:7.4cqi 3.1cqi 0;overflow:hidden}
.idc-panel{background:var(--pale);color:#0a1220;border-radius:6.2cqi 6.2cqi 0 0;padding:6.4cqi 4.4cqi 0}
.idc-serv-top{display:flex;justify-content:space-between;align-items:flex-start}
.idc-serv-top small{font-size:.74cqi;letter-spacing:.06em;text-transform:uppercase;color:rgba(10,18,32,.5)}
.idc-serv-top p{width:27cqi;margin-right:1cqi !important;font-size:1.5cqi;line-height:1.24;letter-spacing:-.04em;text-indent:1.6cqi}
.idc-list{margin-top:5cqi !important;border-top:1px solid rgba(10,18,32,.2)}
.idc-list li{border-bottom:1px solid rgba(10,18,32,.2)}
.idc-list button{position:relative;display:grid;grid-template-columns:8cqi 34cqi 1fr auto;align-items:center;width:100%;height:8.2cqi;padding:0 1.6cqi 0 .4cqi !important;isolation:isolate}
.idc-list button::before{content:"";position:absolute;inset:0 -1.6cqi;background:var(--night);border-radius:1.2cqi;z-index:-1;opacity:0;transform:scaleY(.6);transition:opacity .25s,transform .45s cubic-bezier(.2,.8,.2,1)}
.idc-list button:hover::before,.idc-list button:focus-visible::before{opacity:1;transform:none}
.idc-list button:hover,.idc-list button:focus-visible{color:#fff}
.idc-list button>*{transition:color .25s,transform .45s cubic-bezier(.2,.8,.2,1)}
.idc-sn{font-family:"Geist Mono",ui-monospace,monospace;font-size:.86cqi;opacity:.56}
.idc-list b{font-weight:400;font-size:3.5cqi;letter-spacing:-.055em}
.idc-list em{font-size:1.14cqi;letter-spacing:-.02em;opacity:.7;max-width:24cqi}
.idc-sa{display:grid;place-items:center;width:3.2cqi;height:3.2cqi;border-radius:50%;box-shadow:0 0 0 1px currentColor inset}
.idc-sa svg{width:1.05cqi;height:1.05cqi}
.idc-list button:hover b,.idc-list button:focus-visible b{transform:translateX(1.1cqi)}
.idc-list button:hover .idc-sa{transform:rotate(45deg)}
.idc-close{display:flex;align-items:flex-end;justify-content:space-between;padding:8.4cqi 0 6cqi}
.idc-close h2{font-weight:300;font-size:5.5cqi;line-height:.98;letter-spacing:-.058em;max-width:52cqi}
.idc-close em{font-family:"Instrument Serif","Times New Roman",serif;font-style:italic;font-size:1.12em;letter-spacing:-.035em;white-space:nowrap}
.idc-close .idc-btn{padding:0 .6cqi 0 2cqi !important;margin-bottom:.6cqi}
.idc-foot{display:flex;justify-content:space-between;align-items:center;height:5.6cqi;border-top:1px solid rgba(10,18,32,.2);font-size:.9cqi;letter-spacing:-.01em;color:rgba(10,18,32,.66)}
.idc-foot-links{display:flex;gap:1.8cqi}
.idc-foot-links button:hover{color:#0a1220;text-decoration:underline;text-underline-offset:.3cqi}

/* ---------------------------------------------------------------- phone */
@container (max-width:640px){
  .idc-nav{padding:5cqi 4.6cqi 0;font-size:3.5cqi}
  .idc-logo{width:auto;gap:.9cqi}
  .idc-logo i{width:1.7cqi;height:4cqi}
  .idc-logo b{font-size:4.4cqi;margin-left:1.6cqi}
  .idc-links{display:none}
  .idc-hello{height:9cqi;padding:0 1.2cqi 0 3.2cqi !important;font-size:3.3cqi;gap:2cqi;border-radius:.4cqi}
  .idc-hello>i,.idc-btn-b>i{width:1.3cqi;height:1.3cqi}
  .idc-hello span{width:6.6cqi;height:6.6cqi;margin-left:1.6cqi}
  .idc-hello svg,.idc-btn svg{width:2.6cqi;height:2.6cqi}
  .idc-copy{left:4.6cqi;top:21cqi;width:91cqi}
  .idc-kicker{font-size:2.6cqi}
  .idc-h{font-size:12.4cqi;margin-top:4cqi !important}
  .idc-line{font-size:3.7cqi;max-width:76cqi;margin-top:4.4cqi !important}
  .idc-cta{margin-top:5.6cqi;gap:2cqi}
  .idc-btn{height:11.6cqi;padding:0 5.4cqi !important;font-size:3.6cqi;gap:2.2cqi;border-radius:.4cqi}
  .idc-btn-b{padding:0 1.6cqi 0 3.6cqi !important}
  .idc-btn span{width:8.4cqi;height:8.4cqi;margin-left:2.6cqi}
  .idc-fig{left:60%;top:auto;bottom:-34cqi;height:auto;width:112cqi}
  .idc-word{display:none}
  .idc-red{width:90cqi;top:46%;right:-30cqi}
  .idc-now{right:auto;left:4.6cqi;top:auto;bottom:5.4cqi;width:50cqi}
  .idc-now-head small{font-size:2.5cqi}
  .idc-now-head b{font-size:3.9cqi;margin-top:.8cqi}
  .idc-year{height:4.6cqi;padding:0 2cqi;font-size:2.2cqi;border-radius:3cqi}
  .idc-frame{margin-top:2.4cqi;border-radius:2.8cqi;box-shadow:0 0 0 .4cqi rgba(198,216,236,.62),0 6cqi 9cqi -4cqi rgba(2,6,14,.8)}
  .idc-round{width:9cqi;height:9cqi;right:8%;top:30%}
  .idc-round svg{width:2.6cqi;height:2.6cqi}
  .idc-kind{left:2.8cqi;top:2.4cqi;font-size:2cqi}
  .idc-bar{bottom:3.4cqi;height:.4cqi}
  .idc-partners{display:none}
  .idc-rv.idc-wait{transform:translate3d(0,8cqi,0)}

  .idc-about{padding:0 4.6cqi 16cqi}
  .idc-info{height:22cqi;font-size:2.9cqi}
  .idc-globe{gap:1.8cqi}
  .idc-globe svg{width:5cqi;height:5cqi}
  .idc-globe em{font-size:2.2cqi;padding-left:1.8cqi}
  .idc-about-grid{display:block;padding:9cqi 0 0}
  .idc-rec{display:flex;flex-direction:column}
  .idc-rec small{font-size:2.4cqi}
  .idc-seal{width:40cqi;margin-top:6cqi}
  .idc-say{padding-top:13cqi}
  .idc-state{font-size:7.5cqi;line-height:1.14;text-indent:13cqi;max-width:none}
  .idc-pill{margin-top:8cqi;height:13.4cqi;padding:0 1.5cqi 0 6cqi !important;gap:5cqi;border-radius:8cqi;font-size:4.2cqi}
  .idc-pill span{width:10.4cqi;height:10.4cqi}
  .idc-pill svg{width:3.6cqi;height:3.6cqi}

  .idc-roles{padding:0 4.6cqi 4cqi}
  .idc-role-row{flex-direction:column;gap:2cqi}
  .idc-role{flex:none;height:22.6cqi;padding:4.6cqi 5cqi !important;border-radius:2.4cqi;transition:height .7s cubic-bezier(.3,.9,.2,1),background .4s}
  .idc-role.idc-open{height:44cqi}
  .idc-years{font-size:2.8cqi}
  .idc-role-name{font-size:5.6cqi;margin-top:1.2cqi}
  .idc-where{font-size:3.1cqi;margin-top:1.4cqi}
  .idc-tags{left:5cqi;bottom:4.6cqi;gap:1.6cqi}
  .idc-tags i{height:7.4cqi;padding:0 3.8cqi;border-radius:5cqi;font-size:3.1cqi}
  .idc-role-burst{right:4.6cqi;top:4.4cqi;width:7cqi;height:7cqi}
  .idc-num{right:5cqi;bottom:auto;top:4.9cqi;font-size:2.8cqi}
  .idc-under{display:none}

  .idc-band{margin-top:16cqi;height:21cqi}
  .idc-band::before,.idc-band::after{width:10cqi}
  .idc-track span{font-size:7cqi}
  .idc-burst{width:7.6cqi;height:7.6cqi;margin:0 7cqi}

  .idc-serv{padding:14cqi 2.4cqi 0}
  .idc-panel{border-radius:10cqi 10cqi 0 0;padding:11cqi 5.6cqi 0}
  .idc-serv-top{display:block}
  .idc-serv-top small{font-size:2.5cqi}
  .idc-serv-top p{width:auto;margin:5cqi 0 0 !important;font-size:5.3cqi;line-height:1.2;text-indent:8cqi}
  .idc-list{margin-top:9cqi !important}
  .idc-list button{grid-template-columns:1fr auto;grid-template-areas:"n a" "b a" "e a";height:auto;padding:4.4cqi 0 4.8cqi !important;row-gap:1cqi}
  .idc-list button::before{inset:0 -2.6cqi;border-radius:3cqi}
  .idc-sn{grid-area:n;font-size:2.6cqi}
  .idc-list b{grid-area:b;font-size:9.6cqi}
  .idc-list em{grid-area:e;font-size:3.5cqi;max-width:60cqi;line-height:1.3}
  .idc-sa{grid-area:a;width:9.6cqi;height:9.6cqi}
  .idc-sa svg{width:3cqi;height:3cqi}
  .idc-list button:hover b,.idc-list button:focus-visible b{transform:none}
  .idc-close{display:block;padding:15cqi 0 11cqi}
  .idc-close h2{font-size:12cqi;max-width:none}
  .idc-close .idc-btn{margin-top:8cqi;padding:0 1.6cqi 0 5cqi !important}
  .idc-foot{flex-wrap:wrap;height:auto;padding:5cqi 0 7cqi;gap:2.4cqi 5cqi;font-size:3cqi}
  .idc-foot-links{gap:5cqi;width:100%}
}

@media (prefers-reduced-motion:reduce){
  .idc-seal-text,.idc-seal-rings,.idc-seal-rings ellipse,.idc-burst,.idc-role-burst,.idc-now-head b,.idc-kind{animation:none}
  .idc-rv,.idc-role,.idc-frame img,.idc-where,.idc-tags{transition:none}
  .idc-bar i{transform:scaleX(.34)}
  .idc-open .idc-under i{transform:scaleX(1)}
}
`;
