"use client";
// Construct Design · aloft. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=aloft

/**
 * ALOFT · website hero
 *
 * The first screen of a money app that shows everything you own from above
 * and answers questions about it. A real sky in depth: a far plate, two
 * layers of cloud in front of it that drift at their own speeds, a light
 * serif headline, and a glass question bar that types a question, sends it
 * and is answered.
 *
 * The signature: every 8 seconds the sun, just out of frame at the top
 * right, breaks through. A warm bloom grows, soft rays turn a few degrees,
 * two faint lens ghosts slide along the diagonal, the clouds light up, the
 * headline glows and a highlight crosses the glass bar as the question is
 * sent. One number (the light, 0.2 to 1) drives every layer, so nothing
 * drifts out of step. The pointer leans the layers by their depth.
 *
 * One file, React only. Typefaces from Google Fonts (loaded in the CSS):
 * Newsreader (headlines), Geist (text), Geist Mono (labels).
 *
 *   <Aloft />
 *   <Aloft pace={1.2} warmth={0.8} onCta={(where) => router.push("/start?from=" + where)} />
 *
 * Props
 *   brand     the name in the nav                            "Aloft"
 *   offer     the small chip over the headline               "First 90 days free"
 *   headline  [the italic word, the rest]                    ["See", "it all from above"]
 *   lead      the bold line under it                         "Aloft is the view over all your money."
 *   line      the sentence after it                          "Every account, …"
 *   cta       the white button                               "Get started"
 *   asks      the questions the bar types, with their answers four of them
 *   sky       the far plate                                  "/design/websites/aloft/sky.webp"
 *   cloudFar  transparent clouds, middle distance            "/design/websites/aloft/cloud-far.webp"
 *   cloudNear transparent clouds, close, along the bottom    "/design/websites/aloft/cloud-near.webp"
 *   warmth    how warm the sunlight is, 0 (white) to 1 (gold) 0.6
 *   pace      how fast the loop runs                         1
 *   autoplay  the loop plays by itself (otherwise it rests lit and answered, and plays once per send)  true
 *   sound     a small tick when a question is sent by hand   true
 *   onCta     called with "nav" or "hero"
 *   onAsk     called with the question that was just sent
 *
 * Every prop can change on a mounted hero: `warmth` and `pace` take effect on
 * the next frame, the loop keeps its place.
 *
 * Fills its container's width; height is var(--design-h, 100svh), never
 * under 640px. One screen, it does not scroll. Responsive by container
 * query: under 640px it is recomposed for a phone (the nav keeps the mark
 * and the button, the headline breaks in two, one laurel, wider clouds).
 * Everything pauses off screen.
 * Reduced motion: no loop; the hero is shown lit, with a question answered.
 * Keyboard: nav items and buttons are real buttons; the send button asks the
 * next question.
 * Sound: silent until a question is sent by hand, when `sound` is false, and
 * when <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Ask = { q: string; a: string };
type Props = {
  brand?: string;
  offer?: string;
  headline?: [string, string];
  lead?: string;
  line?: string;
  cta?: string;
  asks?: Ask[];
  sky?: string;
  cloudFar?: string;
  cloudNear?: string;
  warmth?: number;
  pace?: number;
  autoplay?: boolean;
  sound?: boolean;
  onCta?: (where: "nav" | "hero") => void;
  onAsk?: (question: string) => void;
};

const ASKS: Ask[] = [
  { q: "Can I stop working at 58?", a: "Yes. At 57 and 4 months, on today's plan." },
  { q: "What did the summer really cost us?", a: "€6,840 in all, 12% over last year." },
  { q: "Is the flat in Lisbon within reach?", a: "Yes. In six years, the spring you turn 40." },
  { q: "Where does my pay go by Friday?", a: "62% is gone: rent, the loan, two cards." },
];

const r1 = (n: number) => Math.round(n * 10) / 10;

/* ------------------------------------------------------------------ laurel */
const LEAF = (len: number) => `M0 0C${r1(len * 0.22)} ${r1(-len * 0.34)} ${r1(len * 0.74)} ${r1(-len * 0.3)} ${len} 0C${r1(len * 0.74)} ${r1(len * 0.3)} ${r1(len * 0.22)} ${r1(len * 0.34)} 0 0Z`;
const LEAVES = Array.from({ length: 7 }, (_, i) => {
  const deg = 252 - i * 22;
  const th = (deg * Math.PI) / 180;
  const tan = (Math.atan2(Math.cos(th), Math.sin(th)) * 180) / Math.PI;
  return { x: r1(29 + 21 * Math.cos(th)), y: r1(25 - 21 * Math.sin(th)), out: r1(tan - 38), inn: r1(tan + 42), last: i === 6 };
});

function Laurel({ a, b }: { a: string; b: string }) {
  const branch = (flip: boolean) => (
    <svg viewBox="0 0 30 50" className="alf-lsvg" style={flip ? { transform: "scaleX(-1)" } : undefined} aria-hidden>
      {LEAVES.map((l, i) => (
        <g key={i} transform={`translate(${l.x} ${l.y})`} fill="currentColor">
          <path d={LEAF(9.5)} transform={`rotate(${l.out})`} />
          {l.last ? null : <path d={LEAF(7)} transform={`rotate(${l.inn})`} />}
        </g>
      ))}
    </svg>
  );
  return (
    <div className="alf-laurel">
      {branch(false)}
      <span>
        <b>{a}</b>
        <i>{b}</i>
      </span>
      {branch(true)}
    </div>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 24 24" className="alf-mark" aria-hidden>
      <path d="M4.5 17.5h15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M7 12.2 12 7l5 5.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  );
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" className="alf-arrow" aria-hidden>
    <path d="M3 8h9.5M8.5 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);
/** One loop of the light and the question bar, in ms at pace 1. */
const T = 8400;

export default function Aloft({
  brand = "Aloft",
  offer = "First 90 days free",
  headline = ["See", "it all from above"],
  lead = "Aloft is the view over all your money.",
  line = "Every account, every holding and every bill on one calm page, and a straight answer when you ask.",
  cta = "Get started",
  asks = ASKS,
  sky = "/design/websites/aloft/sky.webp",
  cloudFar = "/design/websites/aloft/cloud-far.webp",
  cloudNear = "/design/websites/aloft/cloud-near.webp",
  warmth = 0.6,
  pace = 1,
  autoplay = true,
  sound = true,
  onCta,
  onAsk,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const list = asks.length ? asks : ASKS;
  // The loop reads these through a ref: a new pace, autoplay, list or onAsk reaches it on the next frame, and it
  // never restarts.
  const fresh = useRef({ list, onAsk, pace, autoplay });
  useEffect(() => {
    fresh.current = { list, onAsk, pace, autoplay };
  });
  // A new warmth is shown at once: the sun stays broken through for a moment, so the change reads (it only shows
  // while the light is up, and the library's Sunlight slider looked dead between two breaks).
  const warmAt = useRef(-1e9);
  const firstWarmth = useRef(warmth);
  useEffect(() => {
    if (firstWarmth.current === warmth) return;
    firstWarmth.current = warmth;
    warmAt.current = performance.now();
  }, [warmth]);

  // The question bar: which question, how many letters, sent, answered. The first frame is answered and lit.
  const [bar, setBar] = useState({ qi: 0, typed: list[0].q.length, sent: true, ans: true });
  const jump = useRef(false);
  const audio = useRef<AudioContext | null>(null);

  const tick = useCallback(
    (f = 880) => {
      if (!sound || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const ac = (audio.current ??= new AC());
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f, ac.currentTime);
        o.frequency.exponentialRampToValueAtTime(f * 0.6, ac.currentTime + 0.05);
        g.gain.setValueAtTime(0.05, ac.currentTime);
        g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.055);
        o.connect(g).connect(ac.destination);
        o.start();
        o.stop(ac.currentTime + 0.06);
      } catch {}
    },
    [sound],
  );

  /* ---- the loop: the light, the question bar, the pointer ---- */
  useEffect(() => {
    const el = root.current, he = hero.current;
    if (!el || !he) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0, on = true, dead = false, prev = 0;
    let px = 0, py = 0, tx = 0, ty = 0;
    // Time inside the loop, advanced by each frame times the pace, so a new pace changes the speed, not the place.
    let lt = fresh.current.autoplay ? 3900 : T, qi = 0;
    let last = { qi: -1, typed: -1, sent: false, ans: false };
    const ss = (a: number, b: number, x: number) => {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const frame = (now: number) => {
      raf = 0;
      if (dead) return;
      const F = fresh.current;
      const dt = prev ? Math.min(64, now - prev) : 0;
      prev = now;
      px += (tx - px) * 0.06;
      py += (ty - py) * 0.06;
      if (jump.current) {
        jump.current = false;
        qi = (qi + 1) % F.list.length;
        lt = 400;
      } else {
        lt += dt * Math.max(0, F.pace);
        if (lt >= T) {
          if (F.autoplay) {
            lt -= T;
            qi = (qi + 1) % F.list.length;
          } else lt = T;
        }
      }
      // Left alone without autoplay, it rests lit and answered.
      const at = !F.autoplay && lt >= T ? 4600 : lt;
      const q = F.list[qi % F.list.length].q;
      const per = Math.min(46, 1700 / q.length);
      const typed = at < 400 ? 0 : at >= 8000 ? 0 : Math.min(q.length, Math.floor((at - 400) / per));
      const sent = at >= 2500 && at < 8000;
      const ans = at >= 2900 && at < 7700;
      if (typed !== last.typed || sent !== last.sent || ans !== last.ans || qi !== last.qi) {
        if (sent && !last.sent && last.typed >= 0) F.onAsk?.(q);
        last = { qi, typed, sent, ans };
        setBar(last);
      }
      const shown = Math.max(0, 1 - Math.max(0, performance.now() - warmAt.current - 1400) / 900);
      const g = Math.max(0.2 + 0.8 * ss(1900, 3700, at) * (1 - ss(5300, 7900, at)), 0.2 + 0.8 * shown);
      he.style.setProperty("--g", g.toFixed(3));
      he.style.setProperty("--gs", ss(2300, 3600, at).toFixed(3));
      he.style.setProperty("--px", px.toFixed(3));
      he.style.setProperty("--py", py.toFixed(3));
      if (on) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf && on && !dead) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      el.classList.toggle("alf-paused", !on);
      if (on) {
        prev = 0;
        kick();
      }
    });
    io.observe(el);
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      tx = Math.min(1, Math.max(-1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.min(1, Math.max(-1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const leave = () => {
      tx = 0;
      ty = 0;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    kick();
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const send = () => {
    jump.current = true;
    tick(920);
  };

  const q = list[bar.qi % list.length];
  const vars = { "--warm": warmth } as CSSProperties;

  return (
    <div ref={root} className="alf-root" style={vars}>
      <style>{css}</style>
      <div ref={hero} className="alf-hero">
        <div className="alf-sky" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={sky} alt="" />
        </div>
        <div className="alf-far" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cloudFar} alt="" />
        </div>
        <div className="alf-glare" aria-hidden>
          <i className="alf-wash" />
          <i className="alf-rays" />
          <i className="alf-sun" />
          <i className="alf-ghost alf-g1" />
          <i className="alf-ghost alf-g3" />
        </div>
        <div className="alf-near" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cloudNear} alt="" />
        </div>
        <i className="alf-fade" aria-hidden />

        <nav className="alf-nav" aria-label={brand}>
          <span className="alf-brand">
            <Mark />
            {brand}
          </span>
          <span className="alf-links">
            <button type="button">Product +</button>
            <button type="button">For couples</button>
            <button type="button">Journal</button>
          </span>
          <span className="alf-right">
            <button type="button" className="alf-login">
              Log in
            </button>
            <button type="button" className="alf-btn" onClick={() => onCta?.("nav")}>
              {cta} <Arrow />
            </button>
          </span>
        </nav>

        <div className="alf-copy">
          <span className="alf-chip">{offer}</span>
          <h1 className="alf-h1">
            <em>{headline[0]}</em> {headline[1]}
          </h1>
          <p className="alf-lead">
            <b>{lead}</b>
            {line}
          </p>
          <button type="button" className="alf-btn alf-big" onClick={() => onCta?.("hero")}>
            {cta} <Arrow />
          </button>
          <div className="alf-ask">
            <div className="alf-bar" data-sent={bar.sent ? "1" : "0"}>
              <span className="alf-q" aria-live="off">
                {bar.typed ? q.q.slice(0, bar.typed) : <span className="alf-ph">Ask about your money</span>}
                <i className="alf-caret" data-on={bar.sent ? "0" : "1"} />
              </span>
              <button type="button" className="alf-send" aria-label="Ask the next question" onClick={send}>
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="M8 13V3.5M4 7.2l4-4 4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>
            <div className="alf-slot">
              <span className="alf-tag" data-on={bar.ans ? "0" : "1"}>
                One view. Any question.
              </span>
              <span className="alf-ans" data-on={bar.ans ? "1" : "0"}>
                <Mark />
                {q.a}
              </span>
            </div>
          </div>
          <div className="alf-laurels">
            <Laurel a="Ledger Review" b="Best money app 2026" />
            <Laurel a="Northern Design Annual" b="Finalist, finance 2026" />
          </div>
        </div>
      </div>
    </div>
  );
}

const U = (n: number) => `calc(${n} * var(--u))`;

const css = `
@import url("https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;0,6..72,400;1,6..72,300;1,6..72,400&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap");
.alf-root{container-type:inline-size;width:100%;height:var(--design-h,100svh);min-height:640px;position:relative;overflow:hidden;isolation:isolate;background:#0f1113;color:#fff;font-family:"Geist",ui-sans-serif,system-ui,-apple-system,"Helvetica Neue",sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;box-sizing:border-box;line-height:normal;text-align:left}
.alf-root *,.alf-root *::before,.alf-root *::after{box-sizing:border-box}
.alf-root button{font:inherit;letter-spacing:inherit;text-transform:none;color:inherit;background:none;border:0;border-radius:0;padding:0;margin:0;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.alf-root button:focus-visible{outline:2px solid #bfe6ff;outline-offset:3px}
.alf-root h1,.alf-root p{margin:0}
.alf-root img{display:block;max-width:none;border:0}
.alf-root em{font-style:italic}
.alf-root svg{display:block;max-width:none}
.alf-paused *,.alf-paused *::before,.alf-paused *::after{animation-play-state:paused!important}

/* ---------------------------------------------------------------- hero */
.alf-hero{--u:calc(100cqi / 1440);--g:.86;--gs:1;--px:0;--py:0;position:absolute;inset:0;overflow:hidden;background:#1c4f96}
.alf-sky,.alf-far,.alf-near,.alf-glare{position:absolute;inset:0;pointer-events:none}
.alf-sky{inset:-3%;transform:translate3d(calc(var(--px) * -0.4%),calc(var(--py) * -0.3%),0)}
.alf-sky img{width:100%;height:100%;object-fit:cover;filter:saturate(1.08) brightness(calc(.94 + var(--g) * .1))}
.alf-far{transform:translate3d(calc(var(--px) * -1.1%),calc(var(--py) * -0.8%),0)}
.alf-far img{position:absolute;left:-4%;top:-3%;width:130%;height:106%;object-fit:cover;filter:brightness(calc(.9 + var(--g) * .2));animation:alf-dr1 110s ease-in-out -30s infinite alternate;will-change:transform}
.alf-near{transform:translate3d(calc(var(--px) * -2.6%),calc(var(--py) * -1.6%),0)}
.alf-near img{position:absolute;left:-22%;bottom:-20%;width:144%;height:98%;object-fit:cover;object-position:50% 100%;opacity:.9;-webkit-mask-image:linear-gradient(180deg,transparent 4%,#000 34%);mask-image:linear-gradient(180deg,transparent 4%,#000 34%);filter:brightness(calc(.84 + var(--g) * .26));animation:alf-dr2 80s ease-in-out -22s infinite alternate;will-change:transform}
@keyframes alf-dr1{from{transform:translate3d(0,0,0)}to{transform:translate3d(-17%,0,0)}}
@keyframes alf-dr1m{from{transform:translate3d(2%,0,0)}to{transform:translate3d(-7%,0,0)}}
@keyframes alf-dr2{from{transform:translate3d(-7%,0,0)}to{transform:translate3d(7%,0,0)}}
.alf-glare i{position:absolute;display:block;mix-blend-mode:screen}
.alf-wash{inset:0;background:linear-gradient(218deg,rgba(255,calc(240 - var(--warm) * 40),calc(232 - var(--warm) * 150),calc(.3 + var(--warm) * .16)),rgba(255,236,200,.06) 46%,transparent 62%);opacity:var(--g)}
.alf-rays{inset:-20%;background:conic-gradient(from 196deg at 86% 12%,transparent 0deg,rgba(255,244,222,.3) 9deg,transparent 17deg,rgba(255,244,222,.16) 25deg,transparent 31deg,rgba(255,244,222,.34) 40deg,transparent 52deg,rgba(255,244,222,.18) 60deg,transparent 68deg,rgba(255,244,222,.26) 76deg,transparent 88deg);-webkit-mask-image:radial-gradient(circle at 86% 12%,#000 0,rgba(0,0,0,.55) 30%,transparent 62%);mask-image:radial-gradient(circle at 86% 12%,#000 0,rgba(0,0,0,.55) 30%,transparent 62%);opacity:calc((var(--g) - .2) * 1.25);transform-origin:86% 12%;transform:rotate(calc(var(--g) * -5deg + var(--px) * 1.2deg));filter:blur(${U(7)})}
.alf-sun{right:-22%;top:-60%;width:72%;aspect-ratio:1;border-radius:50%;background:radial-gradient(closest-side,rgba(255,252,244,1),rgba(255,calc(246 - var(--warm) * 36),calc(236 - var(--warm) * 140),.62) 20%,rgba(255,calc(236 - var(--warm) * 40),calc(220 - var(--warm) * 130),.24) 46%,transparent 72%);opacity:calc(.3 + var(--g) * .7);transform:translate3d(calc(var(--px) * -1.5%),calc(var(--py) * -1.5%),0) scale(calc(.8 + var(--g) * .34))}
.alf-ghost{border-radius:50%;opacity:calc((var(--g) - .2) * .7)}
.alf-g1{left:71%;top:42%;width:${U(74)};height:${U(74)};background:radial-gradient(closest-side,transparent 44%,rgba(170,225,255,.17) 72%,transparent 98%);transform:translate3d(calc(var(--px) * ${U(-34)} + var(--g) * ${U(-18)}),calc(var(--py) * ${U(-22)} + var(--g) * ${U(13)}),0)}
.alf-g3{left:47%;top:84%;width:${U(38)};height:${U(38)};background:radial-gradient(closest-side,rgba(190,255,236,.5),transparent 78%);transform:translate3d(calc(var(--px) * ${U(-96)} + var(--g) * ${U(-52)}),calc(var(--py) * ${U(-60)} + var(--g) * ${U(40)}),0)}
.alf-fade{position:absolute;left:0;right:0;bottom:0;height:34%;background:linear-gradient(180deg,rgba(15,17,19,0),rgba(15,17,19,.5) 46%,#0f1113 96%);pointer-events:none}

.alf-nav{position:absolute;z-index:3;left:${U(24)};right:${U(24)};top:${U(18)};height:${U(58)};border-radius:${U(12)};display:flex;align-items:center;justify-content:space-between;padding:0 ${U(8)} 0 ${U(20)};background:linear-gradient(rgba(14,44,96,.34),rgba(14,44,96,.34)),rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);-webkit-backdrop-filter:blur(16px) saturate(1.2);backdrop-filter:blur(16px) saturate(1.2)}
.alf-brand{display:flex;align-items:center;gap:${U(8)};font-family:"Newsreader",Georgia,serif;font-size:${U(23)};letter-spacing:-.02em}
.alf-mark{width:${U(22)};height:${U(22)}}
.alf-links{position:absolute;left:50%;transform:translateX(-50%);display:flex;gap:${U(6)}}
.alf-links button,.alf-root .alf-login{font-family:"Geist Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em;font-size:${U(11.5)};font-weight:500;height:${U(36)};padding:0 ${U(13)};border-radius:${U(7)};transition:background-color .2s}
.alf-links button{background:rgba(255,255,255,.07)}
.alf-links button:hover,.alf-root .alf-login:hover{background:rgba(255,255,255,.16)}
.alf-right{display:flex;align-items:center;gap:${U(6)}}
.alf-root .alf-btn{display:inline-flex;align-items:center;gap:${U(8)};height:${U(42)};padding:0 ${U(17)};border-radius:${U(8)};background:#fff;color:#0f1113;font-family:"Geist Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.1em;font-size:${U(11.5)};font-weight:500;transition:transform .18s cubic-bezier(.3,1.4,.5,1),background-color .2s;box-shadow:0 ${U(10)} ${U(30)} ${U(-12)} rgba(4,20,50,.5)}
.alf-root .alf-btn:hover{background:#eaf5ff}
.alf-root .alf-btn:active{transform:scale(.97)}
.alf-arrow{width:${U(14)};height:${U(14)};transition:transform .25s}
.alf-btn:hover .alf-arrow{transform:translateX(${U(2)})}
.alf-root .alf-big{height:${U(48)};padding:0 ${U(20)}}

.alf-copy{position:absolute;z-index:2;inset:${U(76)} 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding-bottom:${U(18)};transform:translate3d(calc(var(--px) * ${U(5)}),calc(var(--py) * ${U(3)}),0)}
.alf-chip{font-family:"Geist Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;font-size:${U(11)};font-weight:500;color:#0d3a5c;background:rgba(206,238,255,.94);padding:${U(6)} ${U(11)};border-radius:${U(6)}}
.alf-h1{font-family:"Newsreader",Georgia,"Times New Roman",serif;font-optical-sizing:auto;font-weight:300;font-size:${U(96)};line-height:1;letter-spacing:-.038em;margin-top:${U(20)}!important;text-shadow:0 0 calc(var(--g,.5) * ${U(52)}) rgba(255,238,206,calc(var(--g,.5) * .55)),0 ${U(2)} ${U(30)} rgba(6,30,70,.25)}
.alf-h1 em{font-weight:300;letter-spacing:-.045em;padding-right:.04em}
.alf-lead{margin-top:${U(20)}!important;max-width:${U(470)};font-size:${U(17)};line-height:1.45;color:rgba(255,255,255,.8);text-wrap:balance}
.alf-lead b{display:block;font-weight:500;color:#fff}
.alf-copy>.alf-btn{margin-top:${U(26)}}
.alf-ask{margin-top:${U(34)};width:${U(600)};max-width:88%}
.alf-bar{position:relative;height:${U(78)};border-radius:${U(39)};display:flex;align-items:center;padding:0 ${U(14)} 0 ${U(32)};background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.26);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 ${U(-12)} ${U(24)} rgba(255,255,255,.05),0 ${U(24)} ${U(60)} ${U(-24)} rgba(4,22,60,.6);-webkit-backdrop-filter:blur(18px) saturate(1.35);backdrop-filter:blur(18px) saturate(1.35);overflow:hidden}
.alf-bar::after{content:"";position:absolute;inset:0;background:linear-gradient(102deg,transparent 34%,rgba(255,250,236,.5) 50%,transparent 66%);transform:translateX(calc(-110% + var(--gs) * 220%));pointer-events:none}
.alf-q{flex:1;text-align:left;font-size:${U(21)};letter-spacing:-.01em;white-space:nowrap;overflow:hidden}
.alf-ph{opacity:.55}
.alf-caret{display:inline-block;width:${U(1.5)};height:${U(24)};margin-left:${U(2)};vertical-align:${U(-4)};background:#fff;opacity:0}
.alf-caret[data-on="1"]{animation:alf-blink 1s steps(1) infinite}
@keyframes alf-blink{0%,55%{opacity:1}56%,100%{opacity:0}}
.alf-root .alf-send{position:relative;z-index:1;flex:none;width:${U(50)};height:${U(50)};border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.3);border:1px solid rgba(255,255,255,.3);transition:transform .2s cubic-bezier(.3,1.4,.5,1),background-color .3s}
.alf-send svg{width:${U(20)};height:${U(20)}}
.alf-bar[data-sent="1"] .alf-send{background:#fff;color:#12406e;animation:alf-press .5s cubic-bezier(.3,1.4,.5,1)}
.alf-root .alf-send:active{transform:scale(.92)}
@keyframes alf-press{0%{transform:scale(1)}35%{transform:scale(.86)}100%{transform:scale(1)}}
.alf-slot{position:relative;height:${U(64)};display:grid;place-items:center}
.alf-tag,.alf-ans{position:absolute;transition:opacity .5s,transform .7s cubic-bezier(.2,.9,.2,1)}
.alf-tag{transition:opacity .45s ease .5s,transform .6s cubic-bezier(.2,.9,.2,1) .5s}
.alf-ans[data-on="1"]{transition-delay:.16s}
.alf-tag{font-size:${U(15)};color:rgba(255,255,255,.72)}
.alf-tag[data-on="0"]{opacity:0;transform:translateY(${U(6)});transition:opacity .14s ease,transform .14s ease}
.alf-ans{display:flex;align-items:center;gap:${U(9)};height:${U(40)};padding:0 ${U(16)} 0 ${U(11)};border-radius:${U(20)};font-size:${U(15)};font-weight:500;background:rgba(10,30,60,.42);border:1px solid rgba(255,255,255,.2);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);white-space:nowrap}
.alf-ans .alf-mark{width:${U(18)};height:${U(18)};color:#bfe6ff}
.alf-ans[data-on="0"]{opacity:0;transform:translateY(${U(-12)}) scale(.96)}
.alf-laurels{display:flex;gap:${U(34)};margin-top:${U(4)}}
.alf-laurel{display:flex;align-items:center;gap:${U(6)};color:#fff}
.alf-lsvg{width:${U(30)};height:${U(50)};opacity:.95;overflow:visible}
.alf-laurel span{display:flex;flex-direction:column;align-items:center;gap:${U(3)}}
.alf-laurel b{font-family:"Newsreader",Georgia,serif;font-weight:400;font-size:${U(15)};letter-spacing:-.01em}
.alf-laurel i{font-style:normal;font-family:"Geist Mono",ui-monospace,monospace;text-transform:uppercase;letter-spacing:.14em;font-size:${U(9)};opacity:.85}

/* ----------------------------------------------------------- the phone */
@container (max-width: 640px){
  .alf-hero{--u:calc(100cqi / 390)}
  .alf-nav{left:${U(12)};right:${U(12)};top:${U(12)};height:${U(52)};padding:0 ${U(6)} 0 ${U(14)}}
  .alf-links,.alf-login{display:none}
  .alf-root .alf-nav .alf-btn{height:${U(38)}}
  .alf-copy{inset:${U(64)} 0 0;padding:0 ${U(20)} ${U(40)}}
  .alf-h1{font-size:${U(62)};line-height:.98;text-wrap:balance}
  .alf-lead{font-size:${U(15.5)};max-width:${U(320)}}
  .alf-ask{width:100%;max-width:none;margin-top:${U(28)}}
  .alf-bar{height:${U(62)};border-radius:${U(31)};padding:0 ${U(8)} 0 ${U(22)}}
  .alf-q{font-size:${U(16)}}
  .alf-caret{height:${U(19)}}
  .alf-root .alf-send{width:${U(44)};height:${U(44)}}
  .alf-ans{font-size:${U(13)};padding:0 ${U(13)} 0 ${U(9)};height:${U(36)}}
  .alf-slot{height:${U(56)}}
  .alf-laurels .alf-laurel:nth-child(2){display:none}
  .alf-far img{left:-24%;top:-9%;width:330%;height:92%;animation-name:alf-dr1m}
  .alf-near img{left:-150%;width:330%;height:64%;bottom:-9%}
  .alf-sun{right:-70%;top:-34%;width:170%}
  .alf-g1{left:78%;top:20%}
}
@media (prefers-reduced-motion:reduce){
  .alf-root *,.alf-root *::before,.alf-root *::after{animation:none!important;transition:none!important}
}
`;
