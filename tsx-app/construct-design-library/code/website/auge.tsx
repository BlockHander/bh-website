"use client";
// Construct Design · auge. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=auge

/**
 * AUGE · a website that scrolls
 *
 * The site of a small product and brand studio. The first screen is in low
 * light: a cool grey ground, a man facing us as a black silhouette in an
 * amber visor that glows like an ember, a tight headline running behind his
 * head, the studio's name as a faint ghost behind his shoulders.
 *
 * The signature: he raises his head, slowly, and the whole screen lights up
 * with him. The visor flares (a bloom and one thin streak), light pours down
 * from the top, runs along his brow, his cheekbones and his shoulders, the
 * ground rises to near white, the name behind him goes from ghost to solid
 * and the headline to full ink. He holds, lowers his head, and the light
 * eases back. One loop is about nine seconds, on one eased curve. Move the
 * pointer up and he looks up with it.
 *
 * He is ONE photograph (a transparent cut-out) and a depth map, drawn in a
 * small WebGL shader: the head pitches about the base of the skull, so the
 * visor, the nose and the chin come up and forward, the visor's curve opens,
 * the neck lengthens under the jaw and the crown tips back and down, while
 * the shoulders stay. The light is top light: brow, the bridge of the nose,
 * cheekbones and shoulders catch it first; under the jaw stays dark. No
 * second photograph, no cross-fade.
 *
 * Then a short scroll: a white sheet slides over the hero (a globe drawn in
 * vertical hatching that turns, and what the studio does in two tones), a
 * row of four big pills whose words change, the work on one black card that
 * changes project by itself, and a closing line over the name.
 *
 * One file, React only, a little WebGL and two small canvases (no library).
 * Typeface from Google Fonts (loaded in the CSS): Inter Tight.
 *
 *   <Auge />
 *   <Auge flow onCta={(which) => router.push("/" + which)} />
 *
 * Props
 *   brand      the name (the nav and the giant word)            "Auge"
 *   kicker     the small line over the headline                 "Product & brand studio"
 *   headline   three lines                                      ["We begin with", "nothing, and ship", "only what counts."]
 *   proof      the line beside the stars                        "214 products shipped"
 *   cta        the black button                                 "Start a project"
 *   second     the glass button                                 "See the work"
 *   slides     the lines of the glass card                      three
 *   partners   the names under "Trusted by"                     seven
 *   facts      the three notes on the glass bar                 ["Est. 2015", "Lisbon, 38.7° N", "The work is below"]
 *   statement  what the studio does: the ink part, the grey part
 *   words      the pills: sets of three words                   four sets
 *   works      the projects on the black card                   three
 *   closing    the last line, two parts                         ["Bring nothing.", "Leave with the part that matters."]
 *   figure     the photograph, a transparent cut-out            "/design/websites/auge/figure.webp"
 *   depth      its map: R = how far each pixel rises (signed,   "/design/websites/auge/depth.webp"
 *              0.5 = stays), G = the top light, B = the lens
 *   pace       how fast the hero runs, 1 = nine seconds a loop   1
 *   lift       how far he looks up, 1 = about 24 degrees         1
 *   autoplay   he looks up by himself, the cards change          true
 *   tour       left alone, the page scrolls itself through its
 *              sections and comes back (never under reduced
 *              motion; any wheel, touch, press or key stops it
 *              for 8 s)                                          true
 *   flow       for a real page: the site is as tall as its
 *              content and the PAGE scrolls it (the hero is
 *              100svh, no inner scroller, no tour)               false
 *   sound      a tick when you change the pills or the project  true
 *   onCta      called with "start" or "work"
 *
 * In a box (the default) it fills its container's width, its height is
 * var(--design-h, 100svh), never under 640px, and it scrolls inside itself:
 * the scroller is [data-design-scroll], and `--design-scroll: hidden` on any
 * parent closes it to the wheel (the tour still moves it).
 * Responsive by container query: under 640px every section is recomposed in
 * one column (the headline over the figure, the pills two by two).
 * Everything pauses off screen and in a hidden tab.
 * Reduced motion: the lit hero, still; every section finished; no tour.
 * Without WebGL the photograph itself is lit and lifted a little.
 * Keyboard: every control is a real button; on the pills and on the work
 * card the arrow keys change the words and the project.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Work = { name: string; line: string; figure: string; note: string; tags: string[] };
type Props = {
  brand?: string;
  kicker?: string;
  headline?: [string, string, string];
  proof?: string;
  cta?: string;
  second?: string;
  slides?: string[];
  partners?: string[];
  facts?: [string, string, string];
  statement?: [string, string];
  words?: [string, string, string][];
  works?: Work[];
  closing?: [string, string];
  figure?: string;
  depth?: string;
  pace?: number;
  lift?: number;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (which: "start" | "work") => void;
};

const SLIDES = ["Built to be used.", "Cut until it is clear.", "Made to be kept."];
const PARTNERS = ["Nordlys", "Halde", "Pavo Air", "Kiln", "Tessa", "Oro & Co", "Mirel"];
const WORDS: [string, string, string][] = [
  ["We", "Cut", "Noise"],
  ["We", "Find", "The point"],
  ["We", "Ship", "Sooner"],
  ["You", "Own", "It all"],
];
const WORKS: Work[] = [
  { name: "Halde Bank", line: "A bank you can read in one glance. Name, identity, app and launch site in fourteen weeks.", figure: "14", note: "weeks, from the name to the launch", tags: ["Identity", "Product design", "iOS"] },
  { name: "Pavo Air", line: "Booking rebuilt around three taps. Completed bookings up 31% in the first quarter.", figure: "+31%", note: "completed bookings, first quarter", tags: ["Research", "Web", "Design system"] },
  { name: "Kiln", line: "The tool ceramic studios run on, from the first sketch to 4,000 paying studios.", figure: "4,000", note: "studios paying for it", tags: ["Strategy", "Brand", "Build"] },
];

/* the picture's own geometry, as fractions of figure.webp (1536 × 1024) */
const PIC = { w: 1536, h: 1024, lensY: 0.335, rise: 0.078 } as const;

const VERT = "attribute vec2 p;varying vec2 uv;void main(){uv=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
/* F = the photograph (premultiplied). D: r = how far each pixel rises when the head is fully up, as a share of the
   picture's height (0.5 + 4 × rise; signed: a pitch about the base of the skull, so the visor, nose and chin come up,
   the crown drops a little, and everything from the collar down is 0), g = the top light (0.5 = none), b = the lens.
   The pull is solved backwards in ten damped steps (the neck stretches to more than twice its length: a plain
   two-pass lookup would double the chin). The top of the head also narrows 5% as it tips away. */
const FRAG = `precision mediump float;
varying vec2 uv;uniform sampler2D F,D;uniform float pitch,yaw,lit,flare,ember;
void main(){
  vec2 s=uv;
  for(int i=0;i<10;i++){
    float d=(texture2D(D,s).r-.5)*.25;
    s+=.45*(uv+vec2(d*yaw*.16,d*pitch)-s);
  }
  float tw=smoothstep(.47,.03,s.y)*smoothstep(.27,.19,abs(s.x-.5));
  s.x=.5+(s.x-.5)*(1.+pitch*.05*tw);
  vec4 c=texture2D(F,s);
  vec3 m=texture2D(D,s).rgb;
  float L=(m.g-.5)*2.,hi=max(L,0.),lo=max(-L,0.);
  vec3 un=c.a>.02?c.rgb/c.a:vec3(0.);
  vec3 col=un*(mix(.4,.62,lit*lit)+lit*hi*1.3)*(1.-lit*lo*.5);
  col+=vec3(.92,.95,1.)*lit*hi*hi*.16;
  vec3 lens=un*(.62+.25*ember+.85*lit+.6*flare)+vec3(1.,.5,.07)*(.03+.05*ember+.1*lit+.26*flare);
  col=mix(col,lens,m.b);
  gl_FragColor=vec4(col*c.a,c.a);
}`;

/* ------------------------------------------------------------ the map
   Land on a 180 × 90 grid (2° cells, north to south, from 180° W), one row per "." and run-length encoded: each
   character is a run of sea, then of land, then sea… as 0–63 in the alphabet below. Made from Natural Earth's
   1:110m land (public domain); Antarctica is left off. */
const AL = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_";
const MASK = "_0_0S._0_0S._0_0S.N8ba_0D.H11b2pS1G.B243154og5B4C.u2a1254rh1G2B.y3311116bjC2ddd312f.s3113131121412ahB2cl12q.01a2f1274228ad11n2d15319j1a21a1.876192321211312348dm9c3121L15.35F455aoe111c1R.0223D11367694d524111_07.8B921174p52_0g.771s84b3o62_0421144.948m8421z63X51319.b1bm77s251123W948.81go2ap3515Wa39.po2bn2122_0761b.qAq21_0611i.r11r1132q_0811i.su51p_0721i.ss12u71821152Gm.sru73225642F32i.sqw44122141a2C51j.sox581121c2w4161j.tnz243116b2y2232k.umz871311G3124k.vjAacG52n.whAe141Kt.y871zt1At.x11681xo172xu.y115Go27115ru.B472wq1b5n21t.B44241ts196928A.C42281rr28765611z.E6Ar26a46761t.I4xt14c39561t.K2yt11e39651t.L144qu22c2912281r.M11118nwd1118121B.Panvf1l1r.Pdl2114lo11252v.Peuiq11143v.Ofuhr24411t.Ohrht23462n.Okpfv22312311113j.Nnoew18174h.Onnex3d541b.PloeC1317211619.Pkqd_07.Qjpe41E331i.Qjpe41B632a16.Sgqd33A822h.Tfqc43Ach.Tfrb42yh717.Tdtb42xif.Tbva51yje.Tbw8Fkd.Sbx8Fkd.Sby6Hjd.Saz5I459e.S7_0o1a6b13.R9_0z5c12.R6_0T21.R411_0E2c22.S4_0G1b23.R4_0S24.R4_0Y.Q4_051T.Q3_0-.R3_0Z.S2_0Z._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S._0_0S";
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

/** The same map four times finer (0.5° cells), its coasts rounded: each fine cell asks its four coarse neighbours. */
let FINE: Uint8Array | null = null;
function fine() {
  if (FINE) return FINE;
  const g = grid(), f = new Uint8Array(720 * 360);
  for (let j = 0; j < 360; j++) {
    const y = (j + 0.5) / 4 - 0.5, y0 = Math.max(0, Math.min(89, Math.floor(y))), y1 = Math.min(89, y0 + 1), ty = Math.min(1, Math.max(0, y - y0));
    for (let i = 0; i < 720; i++) {
      const x = (i + 0.5) / 4 - 0.5, xf = Math.floor(x), tx = x - xf, x0 = (xf + 180) % 180, x1 = (xf + 181) % 180;
      const v = (g[y0 * 180 + x0] * (1 - tx) + g[y0 * 180 + x1] * tx) * (1 - ty) + (g[y1 * 180 + x0] * (1 - tx) + g[y1 * 180 + x1] * tx) * ty;
      f[j * 720 + i] = v > 0.5 ? 1 : 0;
    }
  }
  return (FINE = f);
}

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const smoother = (t: number) => { const u = clamp(t); return u * u * u * (u * (u * 6 - 15) + 10); };
const inOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** How far the head is up, 0 to 1, t seconds into the nine-second loop. */
const LOOP = 9;
function headAt(t: number) {
  if (t < 1.3) return 0;
  if (t < 3.9) return smoother((t - 1.3) / 2.6);
  if (t < 6.2) return 1;
  if (t < 8.6) return 1 - smoother((t - 6.2) / 2.4);
  return 0;
}

/* the studio's mark: a disc with a visor cut out of it */
const Mark = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
    <path fill="currentColor" fillRule="evenodd" d="M12 1.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21ZM5 8.9h14a1.9 1.9 0 0 1 0 3.8h-3.7l-1.3 1.7h-4l-1.3-1.7H5a1.9 1.9 0 0 1 0-3.8Z" />
  </svg>
);
const Arrow = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2.5 8h11M9.5 4l4 4-4 4" />
  </svg>
);
const Star = () => (
  <svg viewBox="0 0 12 12" aria-hidden="true">
    <path fill="currentColor" d="M6 .7l1.6 3.4 3.7.5-2.7 2.6.7 3.7L6 9.1l-3.3 1.8.7-3.7L.7 4.6l3.7-.5L6 .7Z" />
  </svg>
);
/* small drawn glyphs for the partners' names (invented marks) */
const GLYPHS = [
  <path key="0" d="M2 12 8 3l6 9H2Z" />,
  <path key="1" d="M8 2a6 6 0 1 0 0 12V2Z" />,
  <path key="2" d="M2 3h5v5H2zM9 8h5v5H9z" />,
  <path key="3" d="M3 13V8a5 5 0 0 1 10 0v5h-3V8a2 2 0 0 0-4 0v5H3Z" />,
  <path key="4" d="M8 2 14 8 8 14 2 8 8 2Z" />,
  <path key="5" d="M2 8a3 3 0 1 1 6 0 3 3 0 1 1 6 0 3 3 0 1 1-6 0 3 3 0 1 1-6 0Z" />,
  <path key="6" d="M2 13V3l6 6 6-6v10h-3V9l-3 3-3-3v4H2Z" />,
];
/* the marks of the three projects (invented) */
const WORK_MARKS = [
  <g key="0"><path d="M8 52V30L30 8h22v14H36L22 36v16H8Z" /><circle cx="46" cy="44" r="8" /></g>,
  <g key="1"><path d="M30 54C12 44 8 26 14 10c10 6 15 16 16 28 1-12 6-22 16-28 6 16 2 34-16 44Z" /></g>,
  <g key="2"><path fillRule="evenodd" d="M8 54V30a22 22 0 0 1 44 0v24H8Zm14 0h16V32a8 8 0 0 0-16 0v22Z" /></g>,
];

/** Lines of text in one place: the one that is on, the one that just left (it goes up), the rest wait below. */
function Stack({ items, at, className }: { items: string[]; at: number; className?: string }) {
  const n = Math.max(1, items.length);
  const on = ((at % n) + n) % n;
  const out = (on - 1 + n) % n;
  return (
    <span className={`aug-stack${className ? ` ${className}` : ""}`}>
      {items.map((s, i) => (
        <span key={i} className={i === on ? "aug-on" : i === out && n > 1 ? "aug-out" : "aug-wait"} aria-hidden={i !== on}>
          {s}
        </span>
      ))}
    </span>
  );
}

export default function Auge({
  brand = "Auge",
  kicker = "Product & brand studio",
  headline = ["We begin with", "nothing, and ship", "only what counts."],
  proof = "214 products shipped",
  cta = "Start a project",
  second = "See the work",
  slides = SLIDES,
  partners = PARTNERS,
  facts = ["Est. 2015", "Lisbon, 38.7° N", "The work is below"],
  statement = ["Most products try to do nine things. We find the one yours is really for,", "then design, build and test only that."],
  words = WORDS,
  works = WORKS,
  closing = ["Bring nothing.", "Leave with the part that matters."],
  figure = "/design/websites/auge/figure.webp",
  depth = "/design/websites/auge/depth.webp",
  pace = 1,
  lift = 1,
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const globe = useRef<HTMLCanvasElement>(null);
  const [gl, setGl] = useState(false);
  const [armed, setArmed] = useState(false);
  const [slide, setSlide] = useState(0);
  const [set, setSet] = useState(0);
  const [work, setWork] = useState(0);
  const live = useRef({ pace, lift, autoplay, sound });
  live.current = { pace, lift, autoplay, sound };
  /* what is on screen, and when a hand last touched each part (the self-play waits 6 s after it) */
  const seen = useRef({ hero: true, about: false, pills: false, works: false });
  const held = useRef({ slide: -1e9, pills: -1e9, works: -1e9 });
  const resetHero = useRef<() => void>(() => {});

  /* ---- sound: one small tick, made in the browser; silent before a gesture and when the page is muted ---- */
  const audio = useRef<AudioContext | null>(null);
  const tick = useCallback((freq = 1500) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = (audio.current ??= new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.06);
    } catch {
      /* sound is a nicety; never let it break the page */
    }
  }, []);
  useEffect(() => () => { void audio.current?.close(); }, []);

  /* ---- the hero: the head, the light ---- */
  useEffect(() => {
    const el = hero.current, canvas = cv.current, box = root.current;
    if (!el || !canvas || !box) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false;
    let ctx: WebGLRenderingContext | null = null;
    const U: Record<string, WebGLUniformLocation | null> = {};
    const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => { const im = new Image(); im.crossOrigin = "anonymous"; im.onload = () => res(im); im.onerror = rej; im.src = src; });
    Promise.all([load(figure), load(depth)]).then(([f, d]) => {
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
      for (const n of ["pitch", "yaw", "lit", "flare", "ember"]) U[n] = g.getUniformLocation(pr, n);
      g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
      ctx = g;
      frame(0);
      setGl(true);
      kick();
    }).catch(() => {});

    /* the pointer steers while it moves; three seconds after it rests, he goes on by himself */
    const ptr = { x: 0, y: 0, at: -1e9 };
    let T = 0, k = 0, lit = 0, yaw = 0, burst = 0, w = 0;
    resetHero.current = () => { T = 0; };
    const frame = (dt: number) => {
      const still = reduced.matches, L = live.current;
      const s = (dt / 1000) * Math.max(0.25, L.pace);
      if (!still && L.autoplay) T = (T + s) % LOOP;
      const now = performance.now();
      const steer = now - ptr.at < 3000 ? 1 : 0;
      w += (steer - w) * (1 - Math.exp(-dt / 420));
      const auto = L.autoplay ? headAt(T) : 0;
      const want = still ? 1 : auto * (1 - w) + ptr.y * w;
      const follow = 1 - Math.exp(-dt / (90 + 240 * w));
      k = still ? 1 : k + (want - k) * follow;
      const wantLit = smooth(0.28, 0.98, k);
      const before = lit;
      lit = still ? 1 : lit + (wantLit - lit) * (1 - Math.exp(-dt / 260));
      /* the flare: the light that is there, and a little more while it is arriving */
      const rate = dt > 0 ? Math.max(0, (lit - before) / (dt / 1000)) : 0;
      burst = still ? 0 : burst + (Math.min(1, rate * 0.9) - burst) * (1 - Math.exp(-dt / 220));
      const flare = clamp(lit * 0.72 + burst * 0.5);
      const wantYaw = still ? 0 : Math.sin(T * ((Math.PI * 2) / LOOP)) * 0.22 * (1 - w) + ptr.x * 0.9 * w;
      yaw += (wantYaw - yaw) * (1 - Math.exp(-dt / 380));
      const ember = still ? 0.6 : 0.5 + 0.5 * Math.sin(T * ((Math.PI * 2) / LOOP) * 4);
      const pitch = k * clamp(L.lift, 0, 1.3);
      if (ctx) {
        ctx.viewport(0, 0, canvas.width, canvas.height);
        ctx.uniform1f(U.pitch, pitch); ctx.uniform1f(U.yaw, yaw); ctx.uniform1f(U.lit, lit); ctx.uniform1f(U.flare, flare); ctx.uniform1f(U.ember, ember);
        ctx.clearColor(0, 0, 0, 0); ctx.clear(ctx.COLOR_BUFFER_BIT); ctx.drawArrays(ctx.TRIANGLE_STRIP, 0, 4);
      }
      el.style.setProperty("--k", pitch.toFixed(4));
      el.style.setProperty("--lit", lit.toFixed(4));
      el.style.setProperty("--fl", flare.toFixed(4));
      el.style.setProperty("--yw", yaw.toFixed(4));
      el.style.setProperty("--em", ember.toFixed(3));
    };

    let raf = 0, prev = 0, onScreen = true, covered = false;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt);
      if (onScreen && !covered && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      if (reduced.matches) { frame(0); return; }
      if (!raf && onScreen && !covered && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      ptr.x = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      /* the top third of the screen is "up"; the bottom third is "level" */
      ptr.y = clamp(1.25 - ((e.clientY - r.top) / r.height) * 1.9);
      ptr.at = performance.now();
    };
    el.addEventListener("pointermove", move);
    /* the scroll: the sheet comes over the hero; under it the figure sinks a little and the loop rests */
    const sc = scroller.current;
    let sraf = 0;
    const onScroll = () => {
      if (sraf) return;
      sraf = requestAnimationFrame(() => {
        sraf = 0;
        const h = el.offsetHeight || 1;
        const y = flow ? -box.getBoundingClientRect().top : (sc?.scrollTop ?? 0);
        const p = clamp(y / h);
        el.style.setProperty("--sc", p.toFixed(4));
        const was = covered;
        covered = p > 0.985;
        /* Once the sheet has covered it, the hero is not drawn at all: a pinned hero still drawn under the page
           showed through as a flash of light wherever the browser had not painted the sheet yet in a fast scroll */
        if (covered !== was) el.style.visibility = covered ? "hidden" : "";
        if (was && !covered) kick();
      });
    };
    const target: EventTarget | null = flow ? window : sc;
    target?.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; seen.current.hero = onScreen; if (onScreen) kick(); });
    io.observe(box);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf); cancelAnimationFrame(sraf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      el.removeEventListener("pointermove", move);
      target?.removeEventListener("scroll", onScroll);
      ctx?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [figure, depth, flow]);

  /* ---- what has come into view: sections reveal once, and their own loops run only while they are seen ---- */
  useEffect(() => {
    const box = root.current;
    if (!box || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const base = flow ? null : scroller.current;
    const rv = Array.from(box.querySelectorAll<HTMLElement>(".aug-rv"));
    /* only what is below the fold waits; what is already there stays */
    const view = base ? base.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    for (const n of rv) { const r = n.getBoundingClientRect(); if (r.top < view.bottom && r.bottom > view.top) n.classList.add("aug-in"); }
    setArmed(true);
    const io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { e.target.classList.add("aug-in"); io.unobserve(e.target); } }, { root: base, threshold: 0.12 });
    rv.forEach((n) => io.observe(n));
    const parts: [string, "about" | "pills" | "works"][] = [[".aug-about", "about"], [".aug-pills", "pills"], [".aug-works", "works"]];
    const io2 = new IntersectionObserver((es) => {
      for (const e of es) { const p = parts.find(([s]) => e.target.matches(s)); if (p) seen.current[p[1]] = e.isIntersecting; }
    }, { root: base, threshold: 0.3 });
    parts.forEach(([s]) => { const n = box.querySelector(s); if (n) io2.observe(n); });
    return () => { io.disconnect(); io2.disconnect(); };
  }, [flow]);

  /* ---- the small loops: the glass card, the pills, the work ---- */
  useEffect(() => {
    if (!autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      n++;
      const now = performance.now(), S = seen.current, H = held.current;
      if (n % 17 === 0 && S.hero && now - H.slide > 6000) setSlide((v) => v + 1);
      if (n % 12 === 0 && S.pills && now - H.pills > 6000) setSet((v) => v + 1);
      if (n % 19 === 0 && S.works && now - H.works > 6000) setWork((v) => v + 1);
    }, 200);
    return () => window.clearInterval(id);
  }, [autoplay]);

  /* ---- the globe: land as vertical hatching, turning ---- */
  useEffect(() => {
    const canvas = globe.current, box = root.current;
    if (!canvas || !box) return;
    const g2 = canvas.getContext("2d");
    if (!g2) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const N = 720, R = N * 0.485, STEP = 6, TILT = (-20 * Math.PI) / 180;
    canvas.width = N; canvas.height = N;
    /* for each column, the points of the sphere it crosses: their row of the map, their longitude before the turn, how much they face us */
    const cols: { x: number; y0: number; n: number; row: Uint16Array; lon: Float32Array; z: Float32Array }[] = [];
    const ct = Math.cos(TILT), st = Math.sin(TILT);
    for (let x = STEP / 2; x < N; x += STEP) {
      const nx = (x - N / 2) / R;
      if (Math.abs(nx) >= 1) continue;
      const half = Math.sqrt(1 - nx * nx) * R;
      const y0 = Math.ceil(N / 2 - half), y1 = Math.floor(N / 2 + half);
      const n = Math.max(0, Math.floor((y1 - y0) / 2) + 1);
      const row = new Uint16Array(n), lon = new Float32Array(n), z = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const ny = (N / 2 - (y0 + i * 2)) / R;
        const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
        const Y = ny * ct - nz * st, Z = ny * st + nz * ct;
        row[i] = Math.min(359, Math.max(0, Math.floor((90 - (Math.asin(clamp(Y, -1, 1)) * 180) / Math.PI) * 2)));
        lon[i] = (Math.atan2(nx, Z) * 180) / Math.PI;
        z[i] = nz;
      }
      cols.push({ x, y0, n, row, lon, z });
    }
    const map = fine();
    let turn = 12;
    const draw = () => {
      g2.clearRect(0, 0, N, N);
      g2.lineWidth = 1.25;
      g2.lineCap = "butt";
      for (const c of cols) {
        let start = -1, zsum = 0, zn = 0;
        for (let i = 0; i <= c.n; i++) {
          let land = false;
          if (i < c.n) {
            const lo = (((c.lon[i] + turn + 180) % 360) + 360) % 360;
            land = map[c.row[i] * 720 + Math.min(719, Math.floor(lo * 2))] === 1;
          }
          if (land) { if (start < 0) { start = i; zsum = 0; zn = 0; } zsum += c.z[i]; zn++; }
          else if (start >= 0) {
            const a = Math.pow(zsum / zn, 0.8);
            g2.strokeStyle = `rgba(22,22,26,${(0.05 + 0.34 * a).toFixed(3)})`;
            g2.beginPath(); g2.moveTo(c.x, c.y0 + start * 2 - 1); g2.lineTo(c.x, c.y0 + (i - 1) * 2 + 1); g2.stroke();
            start = -1;
          }
        }
      }
    };
    let raf = 0, prev = 0;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      turn = (turn - (dt / 1000) * 7 * Math.max(0.25, live.current.pace) + 360) % 360; // eastwards, like the real one
      draw();
      if (seen.current.about && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    draw();
    /* it turns only while the sheet it lives on is seen */
    const id = window.setInterval(() => { if (!raf && seen.current.about && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop); }, 300);
    return () => { cancelAnimationFrame(raf); window.clearInterval(id); };
  }, []);

  /* ---- the tour: left alone, the page shows itself ---- */
  useEffect(() => {
    const box = root.current, sc = scroller.current;
    if (!tour || flow || !box || !sc) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    let stops: number[] = [0];
    const measure = () => {
      const sheet = box.querySelector<HTMLElement>(".aug-sheet");
      if (!sheet) return;
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight), view = sc.clientHeight;
      const tops = Array.from(sheet.querySelectorAll<HTMLElement>("[data-stop]")).map((n) => sheet.offsetTop + n.offsetTop - Number(n.dataset.stop || 0) * view);
      const out = [0];
      for (const t of tops) { const y = Math.min(max, Math.max(0, Math.round(t))); if (y - out[out.length - 1] > view * 0.5) out.push(y); }
      if (max - out[out.length - 1] > view * 0.25) out.push(max); else out[out.length - 1] = max;
      stops = out;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sc);
    const sheetEl = box.querySelector(".aug-sheet");
    if (sheetEl) ro.observe(sheetEl);
    document.fonts?.ready.then(measure).catch(() => {});
    /* how long it rests at each stop: the hero plays its whole rise first */
    const rest = (i: number, n: number) => (i === 0 ? 6400 : i === n - 1 ? 3600 : 4400) / Math.max(0.5, live.current.pace);
    let raf = 0, onScreen = false, pausedUntil = 0;
    let phase: "rest" | "move" = "rest", t0 = performance.now(), from = 0, to = 0, dur = 0, wait = rest(0, 2);
    const step = (now: number) => {
      raf = 0;
      if (!onScreen || document.hidden) return;
      if (now < pausedUntil) { raf = requestAnimationFrame(step); return; }
      if (phase === "move") {
        const u = clamp((now - t0) / dur);
        sc.scrollTop = from + (to - from) * inOut(u);
        if (u >= 1) {
          phase = "rest"; t0 = now;
          const i = stops.indexOf(to);
          wait = rest(i < 0 ? 1 : i, stops.length);
          if (to === 0) resetHero.current();
        }
      } else if (now - t0 >= wait) {
        const y = sc.scrollTop;
        const next = stops.find((s) => s > y + 8);
        from = y; to = next ?? 0;
        dur = next === undefined ? 1700 : clamp(900 + Math.abs(to - from) * 0.45, 1100, 1600);
        phase = "move"; t0 = now;
      }
      raf = requestAnimationFrame(step);
    };
    const kick = () => { if (!raf && onScreen && !document.hidden) { t0 = performance.now(); raf = requestAnimationFrame(step); } };
    /* a hand on the page: the tour waits 8 s, then goes on from where the page was left */
    const pause = () => { pausedUntil = performance.now() + 8000; phase = "rest"; t0 = pausedUntil; wait = 900; };
    const evs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    evs.forEach((e) => box.addEventListener(e, pause, { passive: true }));
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) kick(); });
    io.observe(box);
    document.addEventListener("visibilitychange", kick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      evs.forEach((e) => box.removeEventListener(e, pause));
    };
  }, [tour, flow]);

  const nextSet = (d: number) => { held.current.pills = performance.now(); setSet((v) => v + d + words.length * 8); tick(1500); };
  const nextWork = (d: number) => { held.current.works = performance.now(); setWork((v) => v + d + works.length * 8); tick(1150); };
  const nextSlide = (d: number) => { held.current.slide = performance.now(); setSlide((v) => v + d + slides.length * 8); tick(1700); };
  const keys = (fn: (d: number) => void) => (e: RKeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); fn(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); fn(-1); }
  };

  const NW = Math.max(1, words.length), NK = Math.max(1, works.length), NS = Math.max(1, slides.length);
  const wAt = ((work % NK) + NK) % NK, sAt = ((slide % NS) + NS) % NS;
  const col = (i: number) => words.map((s) => s[i]);

  return (
    <div ref={root} className={`aug-root${flow ? " aug-flow" : ""}${armed ? " aug-armed" : ""}`}>
      <style>{css}</style>
      <div ref={scroller} className="aug-scroll" data-design-scroll="">
        {/* ------------------------------------------------ the hero */}
        <section ref={hero} className="aug-hero" aria-label={`${brand}: ${kicker}`}>
          <div className="aug-ground" aria-hidden="true" />
          <div className="aug-beam" aria-hidden="true" />
          <div className="aug-word" aria-hidden="true"><span>{brand.toUpperCase()}</span></div>

          <div className="aug-left">
            <p className="aug-kicker">{kicker}</p>
            <h1 className="aug-h">
              {headline.map((l, i) => <span key={i}>{l}</span>)}
            </h1>
            <p className="aug-proof">
              <span className="aug-stars" aria-label="Five stars">{[0, 1, 2, 3, 4].map((i) => <Star key={i} />)}</span>
              {proof}
            </p>
            <div className="aug-cta">
              <button type="button" className="aug-btn aug-btn-a" onClick={() => onCta?.("start")}>
                {cta}<i><Arrow /></i>
              </button>
              <button type="button" className="aug-btn aug-btn-b" onClick={() => onCta?.("work")}>{second}</button>
            </div>
          </div>

          <div className="aug-fig" aria-hidden="true">
            <img className={`aug-photo${gl ? " aug-off" : ""}`} src={figure} alt="" draggable={false} />
            <canvas ref={cv} className="aug-canvas" />
            <span className="aug-bloom" />
            <span className="aug-streak" />
          </div>

          <header className="aug-nav">
            <div className="aug-brand"><Mark className="aug-mark" /><b>{brand}</b></div>
            <nav className="aug-links" aria-label="Sections">
              {["Home", "Work", "Studio", "Method", "Journal", "Contact"].map((n, i) => (
                <button key={n} type="button" className={i === 0 ? "aug-on" : undefined}>{n}</button>
              ))}
            </nav>
            <div className="aug-meta">
              <span className="aug-zone"><small>Lisbon</small>14:05 · 24 Nov</span>
              <button type="button" className="aug-menu"><span aria-hidden="true"><i /><i /></span>Menu</button>
            </div>
          </header>

          <div className="aug-right">
            <div className="aug-card" role="group" aria-label="What we believe" onKeyDown={keys(nextSlide)}>
              <span className="aug-tile"><Mark /></span>
              <div className="aug-card-t">
                <span className="aug-card-n">0{sAt + 1}</span>
                <Stack items={slides} at={slide} className="aug-card-h" />
                <div className="aug-card-f">
                  <span className="aug-bar" style={{ "--p": ((sAt + 1) / NS).toFixed(3) } as CSSProperties}><i /></span>
                  <button type="button" aria-label="Previous" onClick={() => nextSlide(-1)}><Arrow className="aug-flip" /></button>
                  <button type="button" aria-label="Next" onClick={() => nextSlide(1)}><Arrow /></button>
                </div>
              </div>
            </div>
            <div className="aug-partners">
              <p>Trusted by</p>
              <ul>
                {partners.map((n, i) => (
                  <li key={n} className={i === 0 ? "aug-first" : undefined}>
                    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">{GLYPHS[i % GLYPHS.length]}</svg>{n}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="aug-foot">
            <span>{facts[0]}</span><span>{facts[1]}</span><span>{facts[2]}</span>
          </div>
          <div className="aug-veil" aria-hidden="true" />
        </section>

        {/* ------------------------------------------------ the sheet */}
        <div className="aug-sheet">
          <section className="aug-about" data-stop="0" aria-label="The studio">
            <div className="aug-globe" aria-hidden="true"><span><canvas ref={globe} /></span></div>
            <span className="aug-tag aug-tag-a aug-rv">Studio</span>
            <p className="aug-hub aug-rv">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
              <span>Clients in 19 countries,<br />one team in one room</span>
            </p>
            <div className="aug-say">
              <p className="aug-state aug-rv"><b>{statement[0]}</b> <span>{statement[1]}</span></p>
              <p className="aug-find aug-rv">Find us</p>
              <div className="aug-social aug-rv">
                <button type="button" className="aug-hot" aria-label="Newsletter"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 4.5h11v7h-11zM2.5 5l5.5 4 5.5-4" /></svg></button>
                <button type="button" aria-label="Journal"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M4 4.5h8M4 8h8M4 11.5h5" /></svg></button>
                <button type="button" aria-label="Showreel"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M6 4.3v7.4L12 8 6 4.3Z" /></svg></button>
                <button type="button" className="aug-more">Meet the studio<Arrow /></button>
              </div>
            </div>
          </section>

          <section className="aug-pills aug-rv" data-stop="0.5" aria-label="What we do, in three words" onKeyDown={keys(nextSet)}>
            <button type="button" className="aug-pill aug-pill-1" onClick={() => nextSet(1)}><Stack items={col(0)} at={set} /></button>
            <button type="button" className="aug-pill aug-pill-2" onClick={() => nextSet(1)}><Stack items={col(1)} at={set} /></button>
            <button type="button" className="aug-pill aug-pill-3" aria-label="Next words" onClick={() => nextSet(1)}>
              <span key={set % NW} className="aug-long"><svg viewBox="0 0 96 36" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18h88M76 4l15 14-15 14" /></svg></span>
            </button>
            <button type="button" className="aug-pill aug-pill-4" onClick={() => nextSet(1)}><Stack items={col(2)} at={set} /></button>
          </section>

          <section className="aug-works" data-stop="0.02" aria-label="Selected work">
            <span className="aug-tag aug-rv">Work</span>
            <h2 className="aug-h2 aug-rv">Selected work</h2>
            <div className="aug-case aug-rv" role="group" aria-label={`Project ${wAt + 1} of ${NK}: ${works[wAt]?.name ?? ""}`} onKeyDown={keys(nextWork)}>
              <span className="aug-case-n">0{wAt + 1} / 0{NK}</span>
              <span className="aug-case-p" aria-hidden="true">{works.map((_, i) => <i key={i} className={i === wAt ? "aug-on" : undefined} />)}</span>
              <div className="aug-case-f">
                <Stack items={works.map((x) => x.figure)} at={work} className="aug-case-fig" />
                <Stack items={works.map((x) => x.note)} at={work} className="aug-case-note" />
              </div>
              <div className="aug-case-m" aria-hidden="true">
                {works.map((_, i) => (
                  <svg key={i} viewBox="0 0 60 60" fill="currentColor" className={i === wAt ? "aug-on" : i === (wAt - 1 + NK) % NK && NK > 1 ? "aug-out" : "aug-wait"}>{WORK_MARKS[i % WORK_MARKS.length]}</svg>
                ))}
              </div>
              <button type="button" className="aug-case-go" aria-label="Next project" onClick={() => nextWork(1)}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4.5 11.5 11.5 4.500M6 4.5h5.5V10" /></svg>
              </button>
              <div className="aug-case-b">
                <div>
                  <Stack items={works.map((x) => x.name)} at={work} className="aug-case-h" />
                  <Stack items={works.map((x) => x.line)} at={work} className="aug-case-l" />
                </div>
                <ul key={wAt} className="aug-case-t">{(works[wAt]?.tags ?? []).map((t, i) => <li key={t} style={{ "--i": i } as CSSProperties}>{t}</li>)}</ul>
              </div>
            </div>
          </section>

          <section className="aug-end" data-stop="0" aria-label="Start a project">
            <h2 className="aug-end-h aug-rv"><span>{closing[0]}</span> <b>{closing[1]}</b></h2>
            <div className="aug-end-c aug-rv">
              <button type="button" className="aug-btn aug-btn-a" onClick={() => onCta?.("start")}>
                {cta}<i><Arrow /></i>
              </button>
              <span>hello@auge.studio</span>
            </div>
            <footer className="aug-footer aug-rv">
              <span>© 2026 {brand} Studio, Lda.</span>
              <span>Rua da Boavista 54, Lisbon</span>
              <span className="aug-footer-l"><button type="button">Work</button><button type="button">Studio</button><button type="button">Journal</button></span>
            </footer>
            <div className="aug-end-w aug-rv" aria-hidden="true"><span>{brand.toUpperCase()}</span></div>
          </section>
        </div>
      </div>
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400..700&display=swap");
.aug-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);min-height:640px;
  --ink:#131316;--mut:#8e9299;--amber:#ff8a1e;--bronze:#b5561f;--pale:#e9ebee;
  box-sizing:border-box;font-size:16px;line-height:1.21;
  background:#989ca4;color:var(--ink);font-family:"Inter Tight",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
/* its own reset, so it looks the same inside any site's base styles and with none */
.aug-root *,.aug-root *::before,.aug-root *::after{box-sizing:border-box}
.aug-root :where(button){font:inherit;letter-spacing:inherit;text-transform:none;color:inherit;border:0;border-radius:0;background:none;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none}
.aug-root :where(p,h1,h2,ul,li){margin:0;padding:0;list-style:none}
.aug-root :where(h1,h2){font-size:inherit;font-weight:inherit}
.aug-root :where(svg,img,canvas){display:block;max-width:none}
.aug-root button:focus-visible{outline:2px solid var(--amber);outline-offset:2px}
.aug-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.aug-scroll::-webkit-scrollbar{display:none}
.aug-root.aug-flow{height:auto;min-height:0;overflow:visible}
.aug-flow .aug-scroll{position:static;overflow:visible}

/* ------------------------------------------------ the hero */
.aug-hero{position:sticky;top:0;height:100%;min-height:640px;overflow:hidden;z-index:0;--k:0;--lit:0;--fl:0;--yw:0;--em:.6;--sc:0}
.aug-flow .aug-hero{height:100svh}
/* the ground in low light, and the same ground lit from above */
.aug-ground{position:absolute;inset:0;background:linear-gradient(180deg,#aaaeb5 0%,#999da5 52%,#868a93 100%)}
.aug-ground::before{content:"";position:absolute;inset:0;background:radial-gradient(95% 78% at 50% 6%,#ffffff 0%,#f3f4f6 38%,#e3e6ea 78%,#d8dce1 100%);opacity:var(--lit)}
.aug-ground::after{content:"";position:absolute;inset:0;opacity:.1;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .1 0 0 0 0 .12 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
/* the light that pours down */
.aug-beam{position:absolute;left:50%;top:-14%;width:78cqi;height:126%;translate:-50% 0;pointer-events:none;transform-origin:50% 0;
  background:radial-gradient(50% 62% at 50% 0%,rgba(255,255,255,.98),rgba(255,255,255,.42) 38%,rgba(255,255,255,0) 72%);
  opacity:calc(.13 + var(--lit)*.8);transform:scale(calc(.82 + var(--lit)*.18),calc(.55 + var(--lit)*.45));will-change:transform,opacity}

/* the name, behind his shoulders: a ghost, then solid */
.aug-word{position:absolute;left:0;right:0;bottom:-5.6cqi;display:flex;justify-content:center;pointer-events:none;
  opacity:calc(.16 + var(--lit)*.84);transform:translate3d(calc(var(--yw)*-.5cqi),calc(var(--sc)*-5cqi + (1 - var(--lit))*.8cqi),0);will-change:transform,opacity}
.aug-word span{font-weight:600;font-size:31cqi;line-height:.8;letter-spacing:-.005em;white-space:nowrap;
  background:linear-gradient(180deg,#fff 0%,#fff 22%,#9a9da3 56%,#16161a 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}

/* left: what it is */
.aug-left{position:absolute;left:2.5cqi;top:21.5%;z-index:1;display:flex;flex-direction:column;align-items:flex-start}
.aug-kicker{font-size:1.02cqi;font-weight:500;letter-spacing:-.01em;padding-left:.75cqi;border-left:1.5px solid currentColor;line-height:1;opacity:.8}
.aug-h{margin-top:2.1cqi !important;font-weight:500;font-size:6.5cqi;line-height:.9;letter-spacing:-.066em;opacity:calc(.6 + var(--lit)*.4)}
.aug-h span{display:block;white-space:nowrap;padding-bottom:.14em;margin-bottom:-.14em;
  background:linear-gradient(90deg,#131316 0%,#131316 44%,#4d5056 62%,#8b8f96 100%);background-size:46cqi 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.aug-proof{margin-top:2.5cqi !important;display:flex;align-items:center;gap:1cqi;font-size:1.02cqi;font-weight:500;letter-spacing:-.01em}
.aug-stars{display:inline-flex;gap:.24cqi;color:var(--bronze)}
.aug-stars svg{width:1.02cqi;height:1.02cqi}
.aug-cta{margin-top:4.2cqi;display:flex;gap:.45cqi}
.aug-btn{height:3.5cqi;border-radius:1.75cqi;font-size:1.02cqi;font-weight:600;letter-spacing:-.01em;display:inline-flex;align-items:center;transition:transform .2s cubic-bezier(.3,1.4,.5,1)}
.aug-btn:active{transform:scale(.97)}
.aug-btn-a{background:var(--ink) !important;color:#fff !important;padding:0 .38cqi 0 1.35cqi !important;gap:1.1cqi;box-shadow:0 1.2cqi 2cqi -1.1cqi rgba(10,10,14,.7)}
.aug-btn-a i{width:2.74cqi;height:2.74cqi;border-radius:50%;background:#fff;color:var(--ink);display:grid;place-items:center;transition:transform .35s cubic-bezier(.3,1.4,.5,1)}
.aug-btn-a:hover i{transform:translateX(.25cqi)}
.aug-btn-a svg{width:1.05cqi;height:1.05cqi}
.aug-btn-b{padding:0 1.5cqi !important;color:#fff !important;background:rgba(74,78,86,.36) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),inset 0 1px 0 rgba(255,255,255,.3)}

/* the man */
.aug-fig{position:absolute;left:50%;bottom:0;height:84%;aspect-ratio:3/2;translate:-50% 0;z-index:2;pointer-events:none;
  transform:translate3d(0,calc(var(--sc)*7%),0);will-change:transform}
.aug-fig img,.aug-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;user-select:none;-webkit-user-drag:none}
.aug-photo{filter:brightness(calc(.4 + var(--lit)*.9));transform:translateY(calc(var(--k)*-3%))}
.aug-photo.aug-off{opacity:0}
/* the flare on the visor: a bloom with depth and one thin streak; they ride up with the lens */
.aug-bloom,.aug-streak{position:absolute;left:50%;top:calc(${(PIC.lensY * 100).toFixed(1)}% - var(--k)*${(PIC.rise * 100).toFixed(1)}%);translate:-50% -50%;pointer-events:none;mix-blend-mode:screen;will-change:transform,opacity}
.aug-bloom{width:44%;aspect-ratio:3.4;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,206,140,.95),rgba(255,150,50,.5) 34%,rgba(255,120,20,.14) 62%,rgba(255,120,20,0) 100%);
  opacity:calc(.1 + var(--em)*.05 + var(--fl)*.6);transform:translateX(calc(var(--yw)*.6cqi)) scale(calc(.62 + var(--fl)*.5))}
.aug-streak{width:92%;height:.52cqi;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,236,210,1),rgba(255,170,80,.7) 26%,rgba(255,140,40,0) 100%);filter:blur(.08cqi);
  opacity:calc(var(--fl)*var(--fl)*.8);transform:translateX(calc(var(--yw)*1.2cqi)) scaleX(calc(.3 + var(--fl)*.7))}

/* nav */
.aug-nav{position:absolute;left:0;right:0;top:0;z-index:4;display:flex;align-items:center;justify-content:space-between;padding:1.9cqi 2.5cqi 0}
.aug-brand{display:flex;align-items:center;gap:.55cqi}
.aug-brand b{font-weight:500;font-size:1.72cqi;letter-spacing:-.05em}
.aug-mark{width:1.75cqi;height:1.75cqi}
.aug-links{position:absolute;left:50%;translate:-50% 0;display:flex;gap:2.2cqi;font-size:.94cqi;font-weight:500;letter-spacing:-.01em}
.aug-links button{position:relative;opacity:.74;padding:.4cqi 0 !important}
.aug-links button.aug-on{opacity:1}
.aug-links button.aug-on::after{content:"";position:absolute;left:50%;bottom:-.5cqi;width:.34cqi;height:.34cqi;margin-left:-.17cqi;border-radius:50%;border:1.5px solid currentColor}
.aug-meta{display:flex;align-items:center;gap:2.6cqi}
.aug-zone{font-size:.8cqi;font-weight:500;letter-spacing:-.01em;padding-left:.6cqi;border-left:1px solid rgba(19,19,22,.4);line-height:1.25;font-variant-numeric:tabular-nums}
.aug-zone small{display:block;font-size:.62cqi;opacity:.6}
.aug-menu{height:2.3cqi;padding:0 .95cqi !important;border-radius:.5cqi;display:inline-flex;gap:.55cqi;align-items:center;font-size:.68cqi;font-weight:600;letter-spacing:.06em;text-transform:uppercase;line-height:1;
  background:rgba(255,255,255,.34) !important;box-shadow:inset 0 0 0 1px rgba(255,255,255,.5)}
.aug-menu span{display:grid;gap:.26cqi}
.aug-menu i{display:block;width:.95cqi;height:1.5px;background:currentColor;border-radius:2px}

/* right: a glass card, and who trusts them */
.aug-right{position:absolute;right:2.5cqi;top:22%;bottom:16%;width:23.4cqi;z-index:3;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end}
.aug-card{position:relative;width:100%;height:10.8cqi;border-radius:1.9cqi;padding:.62cqi;display:flex;gap:1.1cqi;overflow:hidden;
  background:linear-gradient(135deg,rgba(66,70,78,.46),rgba(66,70,78,.3));box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),inset 0 1px 0 rgba(255,255,255,.34),0 1.6cqi 3cqi -2cqi rgba(20,22,28,.5)}
.aug-card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.5) 48%,rgba(255,255,255,0) 64%);
  transform:translateX(calc(-80% + var(--lit)*150%));opacity:calc(var(--lit)*(1 - var(--lit))*3.2)}
.aug-tile{flex:none;height:100%;aspect-ratio:1/1.07;border-radius:1.4cqi;background:#050506;color:#fff;display:grid;place-items:center;box-shadow:0 .8cqi 1.6cqi -.8cqi rgba(0,0,0,.6)}
.aug-tile svg{width:2.5cqi;height:2.5cqi}
.aug-card-t{flex:1;min-width:0;display:flex;flex-direction:column;padding:.55cqi .5cqi .35cqi 0;color:#fff}
.aug-card-n{font-size:.62cqi;font-weight:500;opacity:.7;font-variant-numeric:tabular-nums}
.aug-card-h{margin-top:.75cqi;font-size:1.72cqi;font-weight:500;line-height:1.02;letter-spacing:-.045em;max-width:9.5cqi}
.aug-card-f{margin-top:auto;display:flex;align-items:center;gap:.38cqi}
.aug-bar{flex:1;height:1.5px;margin-right:1.4cqi;background:rgba(255,255,255,.3);border-radius:2px;overflow:hidden}
.aug-bar i{display:block;height:100%;width:100%;background:#fff;transform-origin:0 50%;transform:scaleX(var(--p));transition:transform .7s cubic-bezier(.3,1.2,.4,1)}
.aug-card-f button{width:1.72cqi;height:1.72cqi;border-radius:50%;background:rgba(40,42,48,.42) !important;color:#fff !important;display:grid;place-items:center;transition:transform .2s cubic-bezier(.3,1.4,.5,1),background-color .2s}
.aug-card-f button:hover{background:rgba(20,20,24,.7) !important}
.aug-card-f button:active{transform:scale(.9)}
.aug-card-f svg{width:.8cqi;height:.8cqi}
.aug-flip{transform:scaleX(-1)}
.aug-partners{text-align:right;margin-bottom:2cqi}
.aug-partners p{font-size:.94cqi;font-weight:500;letter-spacing:-.01em}
.aug-partners ul{margin-top:1.3cqi !important;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:1.1cqi 1.6cqi;width:21cqi;margin-left:auto !important}
.aug-partners li{display:inline-flex;align-items:center;gap:.35cqi;font-size:.84cqi;font-weight:600;letter-spacing:-.02em;color:rgba(19,19,22,.42)}
.aug-partners li.aug-first{font-size:1.1cqi;color:var(--ink)}
.aug-partners svg{width:.84cqi;height:.84cqi}
.aug-partners li.aug-first svg{width:1cqi;height:1cqi}

/* the glass bar at the foot, across his chest */
.aug-foot{position:absolute;left:3.2cqi;right:3.2cqi;bottom:2.6cqi;height:3.5cqi;border-radius:1.75cqi;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 2cqi;
  color:#fff;font-size:.88cqi;font-weight:500;letter-spacing:-.01em;
  --aug-end:color-mix(in srgb,rgba(255,255,255,.4) calc(var(--lit)*100%),rgba(30,31,36,.34));
  background:linear-gradient(90deg,var(--aug-end) 0%,rgba(30,31,36,.3) 17%,rgba(12,12,15,.34) 50%,rgba(30,31,36,.3) 83%,var(--aug-end) 100%);
  -webkit-backdrop-filter:blur(.7cqi) saturate(1.2);backdrop-filter:blur(.7cqi) saturate(1.2);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.16),inset 0 1px 0 rgba(255,255,255,calc(.22 + var(--lit)*.4)),0 1cqi 2cqi -1.4cqi rgba(0,0,0,.6)}
.aug-foot span{display:inline-flex;align-items:center;gap:.5cqi}
.aug-foot span::before{content:"";width:.26cqi;height:.26cqi;border-radius:50%;background:currentColor}
/* the two end notes sit on the ground, not on him: white in low light, ink once the ground is lit */
.aug-foot span:nth-child(odd){color:color-mix(in srgb,#131316 calc(clamp(0,(var(--lit) - .3)*3.4,1)*100%),#fff)}
.aug-foot span:nth-child(2){justify-self:center}
.aug-foot span:nth-child(3){justify-self:end}
/* the sheet is coming: the hero dims under it */
.aug-veil{position:absolute;inset:0;z-index:5;pointer-events:none;background:#0b0b0e;opacity:calc(var(--sc)*.42)}

/* lines that change in place */
.aug-stack{display:inline-grid;vertical-align:top}
.aug-stack>span{grid-area:1/1;transition:transform .62s cubic-bezier(.3,1.25,.4,1),opacity .36s ease}
.aug-stack>.aug-out{opacity:0;transform:translateY(-55%)}
.aug-stack>.aug-wait{opacity:0;transform:translateY(55%);transition:none}

/* ------------------------------------------------ the sheet */
.aug-sheet{position:relative;z-index:1;background:#fff;border-radius:2.6cqi 2.6cqi 0 0;box-shadow:0 -2.4cqi 5cqi -1cqi rgba(8,8,12,.28);overflow:hidden}
.aug-rv{transition:opacity .8s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
.aug-armed .aug-rv:not(.aug-in){opacity:0;transform:translateY(2.4cqi)}
.aug-tag{display:inline-flex;align-items:center;gap:.55cqi;height:1.9cqi;padding:0 .8cqi 0 .7cqi;border-radius:.5cqi;background:#f3f3f4;font-size:.86cqi;font-weight:500;letter-spacing:-.01em}
.aug-tag::before{content:"";width:.36cqi;height:.36cqi;border-radius:50%;background:var(--ink)}

.aug-about{position:relative;height:30cqi}
/* two masks: the globe fades to its own edge, and fades out downwards before the section ends (it is taller than the section) */
.aug-globe{position:absolute;left:-13cqi;top:-1.5cqi;width:44cqi;aspect-ratio:1;pointer-events:none;
  -webkit-mask-image:linear-gradient(180deg,#000 0%,#000 44%,transparent 66%);mask-image:linear-gradient(180deg,#000 0%,#000 44%,transparent 66%)}
.aug-globe span{position:absolute;inset:0;display:block;
  -webkit-mask-image:radial-gradient(closest-side at 46% 44%,#000 52%,rgba(0,0,0,.5) 78%,transparent 100%);mask-image:radial-gradient(closest-side at 46% 44%,#000 52%,rgba(0,0,0,.5) 78%,transparent 100%)}
.aug-globe canvas{width:100%;height:100%;display:block}
.aug-tag-a{position:absolute;left:5.4cqi;top:9.2cqi;background:rgba(255,255,255,.86);box-shadow:0 0 0 1px rgba(19,19,22,.06)}
.aug-hub{position:absolute;left:5.4cqi;top:20cqi;display:flex;align-items:center;gap:.85cqi;font-size:.8cqi;font-weight:500;line-height:1.3;letter-spacing:-.015em}
.aug-hub svg{width:1.9cqi;height:1.9cqi;flex:none}
.aug-hub span{padding-left:.8cqi;border-left:1px solid var(--ink)}
.aug-say{position:absolute;left:49.5%;right:5.6cqi;top:6.4cqi}
.aug-state{font-size:2.7cqi;line-height:1.16;letter-spacing:-.05em;font-weight:450;text-indent:6.4cqi}
.aug-state b{font-weight:450}
.aug-state span{color:#a6a8ad}
.aug-find{margin-top:3.4cqi !important;padding-bottom:1.3cqi;border-bottom:1px solid rgba(19,19,22,.12);font-size:.86cqi;color:#6f7278;font-weight:500}
.aug-social{margin-top:1.5cqi;display:flex;align-items:center;gap:.9cqi}
.aug-social button{width:2.7cqi;height:2.7cqi;border-radius:50%;background:#f1f1f2 !important;display:grid;place-items:center;transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.aug-social button:hover{transform:translateY(-.2cqi)}
.aug-social button.aug-hot{background:linear-gradient(140deg,#d6893f,#7f3a1c) !important;color:#fff !important}
.aug-social svg{width:1.05cqi;height:1.05cqi}
.aug-social .aug-more{width:auto;margin-left:auto;height:3.1cqi;padding:0 1.3cqi !important;border-radius:1.55cqi;background:#fff !important;box-shadow:inset 0 0 0 1px rgba(19,19,22,.14);display:inline-flex;gap:1.1cqi;font-size:.96cqi;font-weight:500}

/* the four pills */
.aug-pills{display:flex;padding:1.4cqi 5.8cqi 0;height:12.6cqi}
.aug-pill{position:relative;flex:1 1 0;min-width:0;height:11.2cqi;border-radius:5.6cqi;display:grid;place-items:center;overflow:hidden;font-size:2.72cqi;font-weight:500;letter-spacing:-.05em;line-height:1.15;
  transition:flex-grow .6s cubic-bezier(.3,1.3,.4,1),transform .2s ease}
.aug-pill:hover{flex-grow:1.34}
.aug-pill:active{transform:scale(.985)}
.aug-pill-1{background:#f2f2f3 !important;box-shadow:inset 0 -1cqi 2cqi -1cqi rgba(19,19,22,.06)}
.aug-pill-2{background:linear-gradient(100deg,#d98d42 0%,#b3622b 48%,#7c381b 100%) !important;color:#ffb56a !important}
.aug-pill-3{background:#050506 !important;color:#fff !important}
.aug-pill-4{background:#dde1e6 !important;color:#b3bac3 !important}
.aug-pill .aug-stack>span{white-space:nowrap;text-align:center}
.aug-long{display:block;width:6.4cqi;animation:aug-arrow .8s cubic-bezier(.3,1.2,.4,1) both}
.aug-long svg{display:block;width:100%;height:auto;overflow:visible}
.aug-pill-3:hover .aug-long svg{animation:aug-nudge .9s cubic-bezier(.4,0,.2,1) infinite}
@keyframes aug-arrow{0%{transform:translateX(-14cqi);opacity:0}100%{transform:none;opacity:1}}
@keyframes aug-nudge{50%{transform:translateX(.9cqi)}}

/* the work */
.aug-works{padding:7.4cqi 5.8cqi 5cqi;display:flex;flex-direction:column;align-items:center}
.aug-h2{margin-top:1.3cqi !important;font-size:3.75cqi;font-weight:450;letter-spacing:-.06em;line-height:1.1}
.aug-case{position:relative;margin-top:3.3cqi;width:100%;height:40cqi;border-radius:3cqi;overflow:hidden;color:#fff;
  background:radial-gradient(60% 50% at 50% 42%,#17171a 0%,#0a0a0c 55%,#040405 100%)}
.aug-case-n{position:absolute;left:3.1cqi;top:2.6cqi;font-size:.84cqi;font-weight:500;opacity:.55;font-variant-numeric:tabular-nums;letter-spacing:.02em}
.aug-case-p{position:absolute;right:3.1cqi;top:2.9cqi;display:flex;gap:.36cqi}
.aug-case-p i{width:1.5cqi;height:2px;border-radius:2px;background:rgba(255,255,255,.22);transition:background-color .4s,width .5s cubic-bezier(.3,1.3,.4,1)}
.aug-case-p i.aug-on{width:3cqi;background:#fff}
/* one soft light crossing the black, so the card is never a dead field */
.aug-case::before{content:"";position:absolute;left:-34%;top:-45%;width:64%;height:190%;pointer-events:none;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,255,255,.1),rgba(255,255,255,.035) 55%,rgba(255,255,255,0));animation:aug-sweep 9s ease-in-out infinite alternate;will-change:transform}
@keyframes aug-sweep{0%{transform:translateX(0)}100%{transform:translateX(170%)}}
/* the project's one number, large */
.aug-case-f{position:absolute;left:4.6cqi;top:6.6cqi}
.aug-case-fig{display:grid;font-size:10.4cqi;font-weight:500;letter-spacing:-.075em;line-height:.92;font-variant-numeric:tabular-nums}
.aug-case-fig>span{padding-right:.08em;background:linear-gradient(180deg,#fff 12%,rgba(255,255,255,.3) 96%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.aug-case-note{display:grid;margin-top:1cqi;padding-left:.5cqi;font-size:.92cqi;letter-spacing:-.01em;color:rgba(255,255,255,.62)}
.aug-case-m{position:absolute;left:54%;top:39%;width:10.4cqi;height:10.4cqi;translate:-50% -50%;filter:drop-shadow(0 0 2.4cqi rgba(255,255,255,.34))}
.aug-case-m::before{content:"";position:absolute;inset:-90%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.1),rgba(255,255,255,0))}
.aug-case-m svg{position:absolute;inset:0;width:100%;height:100%;transition:transform .8s cubic-bezier(.3,1.2,.4,1),opacity .45s ease,filter .5s ease}
.aug-case-m .aug-out{opacity:0;transform:scale(.72) rotate(-14deg);filter:blur(.4cqi)}
.aug-case-m .aug-wait{opacity:0;transform:scale(1.3) rotate(10deg);transition:none}
.aug-case-go{position:absolute;left:78%;top:39%;width:6cqi;height:6cqi;translate:-50% -50%;border-radius:50%;background:#2b2b2e !important;color:#fff !important;display:grid;place-items:center;
  transition:transform .35s cubic-bezier(.3,1.5,.5,1),background-color .25s}
.aug-case-go:hover{transform:scale(1.08);background:#3a3a3e !important}
.aug-case-go:active{transform:scale(.94)}
.aug-case-go svg{width:1.5cqi;height:1.5cqi}
.aug-case-b{position:absolute;left:4.6cqi;right:6cqi;bottom:3.3cqi;display:flex;align-items:flex-end;justify-content:space-between;gap:3cqi}
.aug-case-h{display:grid;font-size:2.72cqi;font-weight:500;letter-spacing:-.05em;line-height:1.1}
.aug-case-l{display:grid;margin-top:1.5cqi;max-width:22cqi;font-size:.92cqi;line-height:1.5;letter-spacing:-.015em;color:rgba(255,255,255,.72)}
.aug-case-t{display:flex;gap:.7cqi;flex:none}
.aug-case-t li{height:2.5cqi;padding:0 1.3cqi;border-radius:1.25cqi;display:inline-flex;align-items:center;font-size:.86cqi;font-weight:500;box-shadow:inset 0 0 0 1px rgba(255,255,255,.26);animation:aug-tag .6s cubic-bezier(.3,1.3,.4,1) both;animation-delay:calc(var(--i)*70ms + 120ms)}
@keyframes aug-tag{0%{opacity:0;transform:translateY(.8cqi)}100%{opacity:1;transform:none}}

/* the end */
.aug-end{position:relative;overflow:hidden;padding:6cqi 5.8cqi 0;height:46cqi;text-align:center;
  background:radial-gradient(90% 80% at 50% 0%,#fff 0%,#f0f1f3 50%,#dfe2e6 100%)}
.aug-end-h{font-size:4.9cqi;font-weight:500;letter-spacing:-.066em;line-height:.96}
.aug-end-h span{display:block;color:#a6a8ad}
.aug-end-h b{font-weight:500;display:block}
.aug-end-c{margin-top:2.6cqi;display:inline-flex;align-items:center;gap:1.6cqi;font-size:1.02cqi;font-weight:500;letter-spacing:-.01em}
.aug-footer{position:absolute;left:5.8cqi;right:5.8cqi;top:23.6cqi;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding-top:1.3cqi;border-top:1px solid rgba(19,19,22,.12);font-size:.86cqi;font-weight:500;color:#6f7278;text-align:left;z-index:1}
.aug-footer-l{justify-self:end;display:flex;gap:1.8cqi;color:var(--ink)}
.aug-end-w{position:absolute;left:0;right:0;bottom:-8.6cqi;display:flex;justify-content:center;pointer-events:none}
.aug-end-w span{position:relative;font-weight:600;font-size:31cqi;line-height:.8;letter-spacing:-.005em;white-space:nowrap;
  background:linear-gradient(100deg,#131316 0%,#131316 40%,#ffb56a 48%,#ff8a1e 50%,#b5561f 53%,#131316 60%,#131316 100%) no-repeat;background-size:320% 100%;background-position:100% 0;
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent}
.aug-end-w.aug-in span{animation:aug-glint 5.2s cubic-bezier(.4,0,.2,1) 0.5s infinite}
@keyframes aug-glint{0%{background-position:100% 0}55%,100%{background-position:0% 0}}

/* ------------------------------------------------ phone */
@container (max-width:640px){
  .aug-nav{padding:5cqi 5cqi 0}
  .aug-brand{gap:1.6cqi}
  .aug-brand b{font-size:5.6cqi}
  .aug-mark{width:5.6cqi;height:5.6cqi}
  .aug-links,.aug-zone,.aug-right{display:none}
  .aug-menu{height:8cqi;padding:0 3.2cqi !important;border-radius:1.8cqi;gap:1.8cqi;font-size:2.5cqi}
  .aug-menu span{gap:.9cqi}
  .aug-menu i{width:3.4cqi}
  .aug-left{left:5cqi;right:5cqi;top:19cqi}
  .aug-kicker{font-size:3.5cqi;padding-left:2.2cqi}
  .aug-h{margin-top:5cqi !important;font-size:13.2cqi;line-height:.9}
  .aug-h span{background-size:92cqi 100%}
  .aug-proof{margin-top:5.5cqi !important;gap:2.6cqi;font-size:3.5cqi}
  .aug-stars{gap:.7cqi}
  .aug-stars svg{width:3.4cqi;height:3.4cqi}
  .aug-cta{margin-top:5.5cqi;gap:1.6cqi}
  .aug-btn{height:11.5cqi;border-radius:5.75cqi;font-size:3.6cqi}
  .aug-btn-a{padding:0 1.25cqi 0 4.4cqi !important;gap:3cqi}
  .aug-btn-a i{width:9cqi;height:9cqi}
  .aug-btn-a svg{width:3.5cqi;height:3.5cqi}
  .aug-btn-b{padding:0 4.6cqi !important}
  .aug-fig{height:auto;width:168cqi;max-height:60%}
  .aug-streak{height:1.5cqi}
  .aug-word{display:none}
  .aug-foot{left:4cqi;right:4cqi;bottom:4cqi;height:11cqi;border-radius:5.5cqi;padding:0 5cqi;font-size:3.2cqi;grid-template-columns:1fr auto}
  .aug-foot{--aug-end:rgba(30,31,36,.34)}
  .aug-foot span{gap:1.6cqi}
  .aug-foot span:nth-child(odd){color:#fff}
  .aug-foot span::before{width:.9cqi;height:.9cqi}
  .aug-foot span:nth-child(2){justify-self:end}
  .aug-foot span:nth-child(3){display:none}

  .aug-sheet{border-radius:7cqi 7cqi 0 0}
  .aug-armed .aug-rv:not(.aug-in){transform:translateY(6cqi)}
  .aug-tag{height:7cqi;padding:0 3cqi 0 2.6cqi;border-radius:1.8cqi;font-size:3.3cqi;gap:1.8cqi}
  .aug-tag::before{width:1.3cqi;height:1.3cqi}
  .aug-about{height:auto;padding:0 6cqi 10cqi}
  .aug-globe{left:auto;right:-34cqi;top:-6cqi;width:104cqi}
  .aug-tag-a{position:relative;left:auto;top:auto;margin-top:12cqi}
  .aug-hub{position:relative;left:auto;top:auto;margin-top:30cqi !important;gap:3cqi;font-size:3.2cqi}
  .aug-hub svg{width:7cqi;height:7cqi}
  .aug-hub span{padding-left:3cqi}
  .aug-say{position:relative;left:auto;right:auto;top:auto;margin-top:12cqi}
  .aug-state{font-size:7.4cqi;line-height:1.14;text-indent:0}
  .aug-find{margin-top:10cqi !important;padding-bottom:4cqi;font-size:3.3cqi}
  .aug-social{margin-top:4.5cqi;gap:2.6cqi}
  .aug-social button{width:10.5cqi;height:10.5cqi}
  .aug-social svg{width:4cqi;height:4cqi}
  .aug-social .aug-more{height:11cqi;padding:0 4.6cqi !important;border-radius:5.5cqi;gap:3cqi;font-size:3.5cqi}
  .aug-more svg{width:3.6cqi !important;height:3.6cqi !important}
  .aug-pills{flex-wrap:wrap;height:auto;padding:2cqi 5cqi 0}
  .aug-pill{flex:0 0 50%;height:27cqi;border-radius:13.5cqi;font-size:8.4cqi}
  .aug-pill:hover{flex-grow:0}
  .aug-long{width:18cqi}
  .aug-works{padding:20cqi 5cqi 12cqi;align-items:flex-start}
  .aug-h2{margin-top:4cqi !important;font-size:11.5cqi}
  .aug-case{margin-top:8cqi;height:138cqi;border-radius:8cqi}
  .aug-case-f{left:7cqi;top:17cqi}
  .aug-case-fig{font-size:25cqi}
  .aug-case-note{margin-top:2.6cqi;padding-left:1.2cqi;font-size:3.4cqi}
  .aug-case-n{left:7cqi;top:7cqi;font-size:3.1cqi}
  .aug-case-p{right:7cqi;top:8cqi;gap:1.2cqi}
  .aug-case-p i{width:4.5cqi}
  .aug-case-p i.aug-on{width:9cqi}
  .aug-case-m{left:auto;right:9cqi;top:48%;translate:0 -50%;width:24cqi;height:24cqi}
  .aug-case-go{left:auto;right:7cqi;top:auto;bottom:7cqi;translate:none;width:15cqi;height:15cqi}
  .aug-case-go svg{width:4.4cqi;height:4.4cqi}
  .aug-case-b{left:7cqi;right:7cqi;bottom:7cqi;flex-direction:column;align-items:flex-start;gap:6cqi;padding-right:18cqi}
  .aug-case-h{font-size:9cqi}
  .aug-case-l{margin-top:3.6cqi;max-width:none;font-size:3.5cqi}
  .aug-case-t{flex-wrap:wrap;gap:1.8cqi}
  .aug-case-t li{height:8cqi;padding:0 3.4cqi;border-radius:4cqi;font-size:3.1cqi}
  .aug-end{padding:20cqi 6cqi 0;height:150cqi;text-align:left}
  .aug-end-h{font-size:12.4cqi}
  .aug-end-c{margin-top:9cqi;flex-direction:column;align-items:flex-start;gap:5cqi;font-size:3.6cqi}
  .aug-footer{left:6cqi;right:6cqi;top:98cqi;grid-template-columns:1fr;gap:2cqi;padding-top:4cqi;font-size:3.2cqi}
  .aug-footer-l{justify-self:start;gap:5cqi;margin-top:1cqi}
  .aug-end-w{bottom:-5cqi}
  .aug-end-w span{font-size:38cqi}
}

@media (prefers-reduced-motion:reduce){
  .aug-hero{--k:1;--lit:1;--fl:.72}
  .aug-rv,.aug-stack>span,.aug-pill,.aug-case-m svg,.aug-bar i,.aug-btn,.aug-btn-a i{transition:none}
  .aug-long,.aug-case-t li,.aug-end-w.aug-in span,.aug-pill-3:hover .aug-long svg,.aug-case::before{animation:none}
}
`;
