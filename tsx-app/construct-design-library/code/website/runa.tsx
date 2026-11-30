"use client";
// Construct Design · runa. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=runa

/**
 * RŪNA · website hero
 *
 * The first screen of a daily functional shot: one white vial a day for a
 * clear head. A full-bleed photograph of a person seen through thick coloured
 * fog fills the screen, soft and out of focus, and the white vial floats in
 * front of them, tilted, with RŪNA printed in red down its side. Along the
 * very top runs a thin barcode of ticks; the nav sits under it (a globe and the
 * small brand left, the heavy wide wordmark centred with a mono caption, a
 * square white JOIN WAITLIST box right). Small mono notes float left and right,
 * the four pillars sit in glass pills, and a heavy two-line title with 01/04
 * and one sentence names the pillar you are on.
 *
 * Signature motion: the four pillars cycle by themselves every 4 s and the
 * whole atmosphere changes colour with them (orange, sage, dusk blue, rose:
 * four photographs crossfading), the title swaps with a quick letter scramble,
 * the tick barcode fills as the clock for the next change, and the vial bobs,
 * leans and turns about its own axis (the print slides round the cylinder; on
 * every change it makes one full turn). The pointer moves the vial and the
 * fog in parallax. Click a pill to jump to it (with a glass tick); the cycle
 * waits 6 s after any touch. The JOIN WAITLIST box opens into an email field
 * in place, checks the address and confirms with your place in the queue.
 *
 * One file, React only. The typefaces come from Google Fonts (loaded in the CSS).
 *
 *   <Runa />
 *   <Runa every={6} start={2} onJoin={(email) => save(email)} />
 *
 * Props
 *   brand     the wordmark                                    "RŪNA"
 *   caption   the mono line under the wordmark               "The daily shot"
 *   start     the pillar shown first (0–3)                    0
 *   every     seconds between automatic changes               4
 *   autoplay  cycles the pillars on its own                   true
 *   ink       the colour of the print on the vial             "#e1251b"
 *   vial      the vial, a transparent cut-out                 "/design/websites/runa/vial.webp"
 *   hazes     four fog photographs, one per pillar            ["/design/websites/runa/haze-orange.webp", …]
 *   place     the queue number a new sign-up gets             2418
 *   sound     tiny synthesized ticks on interaction            true
 *   onJoin    called with the email when the waitlist form is sent
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the pills shorten to one
 * word, the vial stands smaller under them and the title, number and sentence
 * stack at the foot.
 * The loop pauses off screen and in a hidden tab.
 * Reduced motion: no cycling, no scramble, no bob or turn; the colours change
 * at once when a pill is chosen.
 * Keyboard: the pills are a tablist (← → Home End); the waitlist box opens
 * with Enter, Escape closes it.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 * The confirmation resets itself after 2 s so the next visitor can try it
 * (remove the timeout in `join` to keep it).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  brand?: string;
  caption?: string;
  start?: number;
  every?: number;
  autoplay?: boolean;
  ink?: string;
  vial?: string;
  hazes?: string[];
  place?: number;
  sound?: boolean;
  onJoin?: (email: string) => void;
};

type Pillar = { tab: string; short: string; a: string; b: string; line: string; tone: string; deep: string };
const PILLARS: Pillar[] = [
  { tab: "Mental focus", short: "Focus", a: "MENTAL", b: "FOCUS", line: "A vial of quiet. Lion's mane and L-theanine for a clear head that lasts well past lunch.", tone: "#ff8a3d", deep: "#b8270c" },
  { tab: "Stamina strength", short: "Stamina", a: "STAMINA", b: "STRENGTH", line: "Rhodiola for the long days, so you keep going without the coffee shake at four.", tone: "#a9c3a2", deep: "#3f5446" },
  { tab: "Inner balance", short: "Balance", a: "INNER", b: "BALANCE", line: "Magnesium and ashwagandha take the edge off: calm enough to think, awake enough to act.", tone: "#8fa6f0", deep: "#1f2f72" },
  { tab: "Immune boost", short: "Immune", a: "IMMUNE", b: "BOOST", line: "Zinc, vitamin D3 and elderberry in every shot, for the months when everyone else is sneezing.", tone: "#ff9aa8", deep: "#9c1c3c" },
];
const HAZES = ["orange", "sage", "dusk", "rose"].map((c) => `/design/websites/runa/haze-${c}.webp`);
const HOLD = 6000; // ms the cycle waits after any touch
const GLYPHS = "ABCDEFGHKMNRSTUVXYZ0123456789#/";
const r3 = (n: number) => Math.round(n * 1000) / 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/* Sound: a tiny synthesized tick, made in the browser. Silent when `sound` is
   false, when <html data-cd-mute="1">, and until the visitor has interacted. */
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
        const d = Math.min(b.d ?? 0.04, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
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

/* A word that scrambles into place: every letter runs through random glyphs
   and lands, left to right, in ~560 ms. React renders the first text only;
   later texts are written straight into the node. */
function Scramble({ text, className, still }: { text: string; className: string; still: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [first] = useState(text);
  const mounted = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!mounted.current) {
      mounted.current = true;
      if (el.textContent !== text) el.textContent = text;
      return;
    }
    if (still) {
      el.textContent = text;
      return;
    }
    let raf = 0;
    let swap = 0;
    const t0 = performance.now();
    const D = 560;
    const n = Math.max(1, text.length - 1);
    const step = (now: number) => {
      const k = (now - t0) / D;
      if (k >= 1) {
        el.textContent = text;
        return;
      }
      if (now - swap > 42) {
        swap = now;
        let s = "";
        for (let i = 0; i < text.length; i++) s += k >= 0.18 + (0.72 * i) / n ? text[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        el.textContent = s;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, still]);
  return (
    <span ref={ref} className={className} aria-hidden="true">
      {first}
    </span>
  );
}

const Arrow = () => (
  <svg className="rna-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M1.5 6h8.2M6.6 2.6 10 6 6.6 9.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
  </svg>
);

const Globe = () => (
  <svg className="rna-globe" viewBox="0 0 32 32" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.2">
      <circle cx="16" cy="16" r="14.4" />
      <ellipse cx="16" cy="16" rx="6.4" ry="14.4" />
      <ellipse cx="16" cy="16" rx="11.2" ry="14.4" />
      <path d="M16 1.6v28.8M1.6 16h28.8M3.6 9h24.8M3.6 23h24.8" />
    </g>
  </svg>
);

export default function Runa({
  brand = "RŪNA",
  caption = "The daily shot",
  start = 0,
  every = 4,
  autoplay = true,
  ink = "#e1251b",
  vial = "/design/websites/runa/vial.webp",
  hazes = HAZES,
  place = 2418,
  sound = true,
  onJoin,
}: Props) {
  const startAt = ((Math.round(start) % 4) + 4) % 4;
  const [idx, setIdx] = useState(startAt);
  const [still, setStill] = useState(false);
  const [join, setJoin] = useState<"idle" | "open" | "bad" | "done">("idle");
  const [email, setEmail] = useState("");
  const [count, setCount] = useState(place);
  const blip = useBlip(sound);

  const rootRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);
  const vialRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const idxRef = useRef(startAt);
  const holdUntil = useRef(0);
  const cycle = useRef(0);
  const spinAt = useRef(-10);
  const pointer = useRef({ x: 0, y: 0, on: false, at: -1e9 });
  const resetT = useRef<number | undefined>(undefined);

  const go = useCallback((i: number, user: boolean) => {
    const n = ((i % 4) + 4) % 4;
    if (user) holdUntil.current = performance.now() + HOLD;
    cycle.current = 0;
    if (n === idxRef.current) return;
    idxRef.current = n;
    spinAt.current = performance.now() / 1000;
    setIdx(n);
  }, []);

  /* a new `start` after it opened: that pillar comes in now and stays its full turn (no sound) */
  const shownStart = useRef(startAt);
  useEffect(() => {
    if (shownStart.current === startAt) return;
    shownStart.current = startAt;
    go(startAt, false);
  }, [startAt, go]);

  const choose = (i: number) => {
    go(i, true);
    blip({ f: 1650, to: 1180, d: 0.04, g: 0.028 });
  };

  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    let n = -1;
    if (k === "ArrowRight") n = idxRef.current + 1;
    else if (k === "ArrowLeft") n = idxRef.current - 1;
    else if (k === "Home") n = 0;
    else if (k === "End") n = 3;
    if (n < 0) return;
    e.preventDefault();
    const m = ((n % 4) + 4) % 4;
    choose(m);
    tabsRef.current[m]?.focus();
  };

  /* The loop: parallax, the vial's bob, lean and turn, the barcode clock, the cycle. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    let raf = 0;
    let last = performance.now();
    let t = 0;
    let onScreen = true;
    let shown = !document.hidden;
    const s = { x: 0, y: 0 };

    const paint = () => {
      const p = pointer.current;
      const now = performance.now();
      const idle = !p.on && now - p.at > 1200;
      // Nobody here: a slow drift stands in for the pointer.
      const tx = idle ? Math.sin(t * 0.23) * 0.38 : p.x;
      const ty = idle ? Math.cos(t * 0.17) * 0.26 : p.y;
      s.x += (tx - s.x) * 0.06;
      s.y += (ty - s.y) * 0.06;
      const h = hazeRef.current;
      if (h) h.style.transform = `translate3d(${r3(-s.x * 1.6)}%, ${r3(-s.y * 1.4)}%, 0)`;
      const v = vialRef.current;
      const sec = now / 1000;
      const sp = Math.min(1, Math.max(0, (sec - spinAt.current) / 1.25));
      const spin = sp >= 1 ? 0 : (sp < 0.5 ? 4 * sp * sp * sp : 1 - Math.pow(-2 * sp + 2, 3) / 2) * Math.PI * 2;
      const turn = Math.sin(t * 0.37) * 0.62 + s.x * 0.35 + spin;
      if (v) {
        const bob = Math.sin(t * 0.9) * 1.6;
        const lean = 14 + Math.sin(t * 0.5) * 3.2 + s.x * 6;
        v.style.transform = `translate3d(${r3(s.x * 26)}px, ${r3(bob * 6 + s.y * 18)}px, 0) rotate(${r3(lean)}deg)`;
      }
      const print = (el: HTMLDivElement | null, a: number) => {
        if (!el) return;
        const c = Math.cos(a);
        el.style.transform = `translateX(${r3(Math.sin(a) * 44)}cqw) scaleX(${r3(Math.max(0.02, c))})`;
        el.style.opacity = String(r3(Math.min(1, Math.max(0, c * 2.4 - 0.15))));
      };
      print(frontRef.current, turn);
      print(backRef.current, turn + Math.PI);
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      if (autoplay && now > holdUntil.current) {
        cycle.current += dt;
        if (cycle.current >= Math.max(1.5, every)) go(idxRef.current + 1, false);
      } else cycle.current = 0;
      const f = fillRef.current;
      if (f) f.style.transform = `scaleX(${r3(autoplay ? Math.min(1, cycle.current / Math.max(1.5, every)) : 0)})`;
      paint();
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (reduce || !onScreen || !shown) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    if (reduce) {
      const f = fillRef.current;
      if (f) f.style.transform = "scaleX(0)";
      print0();
    }
    function print0() {
      const v = vialRef.current;
      if (v) v.style.transform = "rotate(14deg)";
      if (frontRef.current) frontRef.current.style.opacity = "1";
      if (backRef.current) backRef.current.style.opacity = "0";
    }
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      run();
    });
    io.observe(root);
    const vis = () => {
      shown = !document.hidden;
      run();
    };
    document.addEventListener("visibilitychange", vis);
    run();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", vis);
    };
  }, [autoplay, every, go]);

  useEffect(() => () => window.clearTimeout(resetT.current), []);
  useEffect(() => {
    if (join === "open") inputRef.current?.focus();
  }, [join]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1, on: true, at: performance.now() };
  };
  const onLeave = () => {
    pointer.current = { ...pointer.current, x: 0, y: 0, on: false, at: performance.now() };
  };

  const openJoin = () => {
    holdUntil.current = performance.now() + HOLD;
    setJoin("open");
    blip({ f: 900, to: 1300, d: 0.035, g: 0.025 });
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    holdUntil.current = performance.now() + HOLD;
    const v = email.trim();
    if (!EMAIL.test(v)) {
      setJoin("bad");
      blip({ f: 220, to: 170, d: 0.06, g: 0.03, type: "triangle" });
      inputRef.current?.focus();
      return;
    }
    onJoin?.(v);
    setJoin("done");
    blip({ f: 880, d: 0.05, g: 0.03 });
    blip({ f: 1320, d: 0.06, g: 0.028, at: 0.07 });
    window.clearTimeout(resetT.current);
    resetT.current = window.setTimeout(() => {
      setJoin("idle");
      setEmail("");
      setCount((c) => c + 1);
    }, 2000);
  };
  const joinKey = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Escape") {
      setJoin("idle");
      setEmail("");
    }
  };

  const p = PILLARS[idx];
  const vars = { "--rna-tone": p.tone, "--rna-deep": p.deep, "--rna-ink": ink } as CSSProperties;
  const open = join === "open" || join === "bad";

  return (
    <div ref={rootRef} className="rna-root" style={vars} onPointerMove={onMove} onPointerLeave={onLeave} data-still={still || undefined}>
      <style>{css}</style>

      <div className="rna-hazes" ref={hazeRef} aria-hidden="true">
        {PILLARS.map((q, i) => (
          <img key={q.tab} className="rna-haze" data-on={i === idx || undefined} src={hazes[i] ?? HAZES[i]} alt="" draggable={false} decoding="async" />
        ))}
      </div>
      <div className="rna-shade" aria-hidden="true" />
      <div className="rna-grain" aria-hidden="true" />

      <div className="rna-ticks" aria-hidden="true">
        <span className="rna-ticks-fill" ref={fillRef} />
      </div>

      <header className="rna-nav">
        <a className="rna-small" href="#" onClick={(e) => e.preventDefault()} aria-label={`${brand} home`}>
          <Globe />
          <span className="rna-smallname">
            {brand}
            <sup>®</sup>
          </span>
        </a>
        <div className="rna-mark">
          <span className="rna-word">{brand}</span>
          <span className="rna-down" aria-hidden="true">↓</span>
          <span className="rna-cap">{caption}</span>
        </div>
        <form className="rna-join" data-state={join} onSubmit={send} onKeyDown={joinKey} noValidate>
          {open ? (
            <>
              <label className="rna-sr" htmlFor="rna-email">
                Email
              </label>
              <input
                ref={inputRef}
                id="rna-email"
                className="rna-input"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="YOUR EMAIL"
                value={email}
                aria-invalid={join === "bad" || undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (join === "bad") setJoin("open");
                }}
              />
              <button className="rna-send" type="submit" aria-label="Join the waitlist">
                <Arrow />
              </button>
            </>
          ) : join === "done" ? (
            <span className="rna-done" role="status">
              YOU&apos;RE IN · Nº {count.toLocaleString("en-US")}
            </span>
          ) : (
            <button className="rna-open" type="button" onClick={openJoin}>
              <span className="rna-long">JOIN WAITLIST</span>
              <span className="rna-short">WAITLIST</span> <Arrow />
            </button>
          )}
          {join === "bad" && (
            <span className="rna-err" role="alert">
              CHECK THE ADDRESS
            </span>
          )}
        </form>
      </header>

      <div className="rna-tabs" role="tablist" aria-label="What it does" onKeyDown={onTabKey}>
        {PILLARS.map((q, i) => (
          <button
            key={q.tab}
            ref={(el) => {
              tabsRef.current[i] = el;
            }}
            className="rna-tab"
            role="tab"
            type="button"
            id={`rna-tab-${i}`}
            aria-selected={i === idx}
            aria-controls="rna-panel"
            tabIndex={i === idx ? 0 : -1}
            data-on={i === idx || undefined}
            onClick={() => choose(i)}
          >
            <span className="rna-long">{q.tab}</span>
            <span className="rna-short">{q.short}</span>
          </button>
        ))}
      </div>

      <p className="rna-note rna-note-l">
        A vial a day for a<br />
        clear head. 25 ml,<br />
        no sugar, no crash
      </p>
      <p className="rna-note rna-note-r">
        Lion&apos;s mane, rhodiola<br />
        and L-theanine, cold<br />
        pressed in small batches
      </p>

      <div className="rna-stage" aria-hidden="true">
        <div className="rna-glow" />
        <div className="rna-vial" ref={vialRef}>
          <img className="rna-vialimg" src={vial} alt="" draggable={false} decoding="async" />
          <div className="rna-label">
            <div className="rna-print" ref={frontRef}>
              <div className="rna-pin">
                <span className="rna-pname">{brand}</span>
                <span className="rna-psub">Daily shot · 25 ml</span>
              </div>
            </div>
            <div className="rna-print rna-print-back" ref={backRef}>
              <div className="rna-pin rna-pin-back">
                <span className="rna-psub">Lion&apos;s mane 500 mg</span>
                <span className="rna-psub">Rhodiola 200 mg</span>
                <span className="rna-psub">L-theanine 100 mg</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="rna-panel" id="rna-panel" role="tabpanel" aria-labelledby={`rna-tab-${idx}`}>
        <h1 className="rna-title">
          <span className="rna-sr">
            {p.a} {p.b}
          </span>
          <Scramble className="rna-t1" text={p.a} still={still} />
          <Scramble className="rna-t2" text={p.b} still={still} />
        </h1>
        <div className="rna-side">
          <span className="rna-count">
            0{idx + 1}/04
          </span>
          <p key={idx} className="rna-line">
            {p.line}
          </p>
        </div>
      </section>

      <a className="rna-edge rna-edge-l" href="#" onClick={(e) => e.preventDefault()}>
        Journal
      </a>
      <a className="rna-edge rna-edge-r" href="#" onClick={(e) => e.preventDefault()}>
        Stockists
      </a>
      <p className="rna-foot">
        <span>First 2,500 on the list get the starter box</span>
        <span className="rna-ship">Shipping March 2027</span>
      </p>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;
const TICKS = `repeating-linear-gradient(90deg, currentColor 0 1px, transparent 1px 4px, currentColor 4px 5px, transparent 5px 7px, currentColor 7px 9px, transparent 9px 12px, currentColor 12px 13px, transparent 13px 15px)`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=Space+Mono:wght@400;700&display=swap');
.rna-root {
  --rna-tone: #ff8a3d;
  --rna-deep: #b8270c;
  --rna-ink: #e1251b;
  --rna-mono: "Space Mono", ui-monospace, "SF Mono", Menlo, monospace;
  container-type: inline-size;
  container-name: rna;
  position: relative;
  width: 100%;
  height: var(--design-h, 100svh);
  min-height: 640px;
  overflow: hidden;
  isolation: isolate;
  background: var(--rna-deep);
  color: #fff;
  font-family: "Archivo", "Helvetica Neue", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  transition: background-color 1.4s ease;
  user-select: none;
  -webkit-user-select: none;
}
.rna-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }

/* the fog: four photographs, one per pillar, crossfading */
.rna-hazes { position: absolute; inset: -4%; z-index: 0; will-change: transform; }
.rna-haze {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 56%;
  opacity: 0; transform: scale(1.1);
  transition: opacity 1.5s cubic-bezier(.4,0,.2,1), transform 5s cubic-bezier(.2,.7,.2,1);
}
.rna-haze[data-on] { opacity: 1; transform: scale(1.03); }
.rna-shade {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    radial-gradient(70% 55% at 18% 78%, color-mix(in srgb, var(--rna-deep) 34%, transparent), transparent 70%),
    linear-gradient(180deg, rgba(0,0,0,.08), transparent 18%, transparent 70%, rgba(0,0,0,.14));
  transition: background 1.4s ease;
}
.rna-grain { position: absolute; inset: 0; z-index: 1; pointer-events: none; background-image: ${GRAIN}; background-size: 180px; opacity: .16; mix-blend-mode: overlay; }

/* the barcode along the top: it fills as the clock for the next pillar */
.rna-ticks {
  position: absolute; left: 0; right: 0; top: 0; height: 13px; z-index: 4; pointer-events: none;
  color: rgba(255,255,255,.42); background: ${TICKS};
}
.rna-ticks-fill {
  position: absolute; inset: 0; color: #fff; background: ${TICKS};
  transform-origin: 0 50%; transform: scaleX(0);
}

/* nav */
.rna-nav { position: absolute; left: 0; right: 0; top: 22px; z-index: 5; display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; padding: 0 22px; }
.rna-small { justify-self: start; display: inline-flex; align-items: center; gap: 9px; color: #fff; text-decoration: none; font-weight: 450; font-size: 21px; letter-spacing: -.01em; font-variation-settings: "wdth" 100; padding: 4px 0; }
.rna-small sup { font-size: 9px; margin-left: 1px; vertical-align: 9px; }
.rna-globe { width: 34px; height: 34px; }
.rna-small:focus-visible, .rna-edge:focus-visible { outline: 1.5px solid #fff; outline-offset: 4px; }
.rna-mark { display: flex; flex-direction: column; align-items: center; gap: 2px; }
.rna-word { font-size: 31px; line-height: .9; font-weight: 900; font-variation-settings: "wdth" 125; letter-spacing: -.035em; padding-top: 6px; }
.rna-down { font-family: var(--rna-mono); font-size: 10px; line-height: 1; margin-top: 6px; opacity: .9; }
.rna-cap { font-family: var(--rna-mono); font-size: 10px; letter-spacing: .02em; text-transform: uppercase; margin-top: 3px; }

/* the waitlist box: a white square that opens into an email field in place */
.rna-join {
  justify-self: end; position: relative; display: flex; align-items: center;
  height: 40px; width: 158px; background: #fff; color: #111; border-radius: 2px;
  font-family: var(--rna-mono); font-size: 10.5px; letter-spacing: .02em;
  box-shadow: 0 1px 0 rgba(0,0,0,.06), 0 10px 30px -14px rgba(0,0,0,.35);
  transition: width .42s cubic-bezier(.3,1.25,.5,1), background-color .3s;
}
.rna-join[data-state="open"], .rna-join[data-state="bad"] { width: 300px; }
.rna-join[data-state="done"] { width: 212px; }
.rna-join[data-state="bad"] { animation: rna-shake .34s cubic-bezier(.36,.07,.19,.97); }
.rna-open, .rna-send {
  appearance: none; border: 0; background: none; color: inherit; font: inherit; letter-spacing: inherit; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; height: 100%;
}
.rna-open { width: 100%; padding: 0 14px; white-space: nowrap; }
.rna-open:active, .rna-send:active { transform: scale(.97); }
.rna-arrow { width: 11px; height: 11px; flex: none; }
.rna-open:hover .rna-arrow { transform: translateX(2px); }
.rna-arrow { transition: transform .2s ease; }
.rna-input {
  flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: transparent; color: #111;
  font: inherit; letter-spacing: inherit; padding: 0 0 0 14px; text-transform: none;
  animation: rna-in .3s ease both .08s;
}
.rna-input::placeholder { color: #8a8a8a; text-transform: uppercase; }
.rna-input[aria-invalid] { color: #c4161c; }
.rna-send { width: 40px; flex: none; border-left: 1px solid rgba(0,0,0,.1); animation: rna-in .3s ease both .12s; }
.rna-done { width: 100%; text-align: center; white-space: nowrap; padding: 0 12px; animation: rna-in .32s ease both; }
.rna-err { position: absolute; right: 0; top: calc(100% + 7px); font-size: 9.5px; color: #fff; white-space: nowrap; animation: rna-in .25s ease both; }
.rna-join:focus-within { outline: 1.5px solid #fff; outline-offset: 3px; }
.rna-open:focus-visible, .rna-send:focus-visible { outline: none; background: rgba(0,0,0,.06); }

/* the pillars: glass pills */
.rna-tabs {
  position: absolute; left: 50%; top: 17.5%; z-index: 5; transform: translateX(-50%);
  display: flex; gap: 4px; padding: 3px; border-radius: 999px;
}
.rna-tab {
  appearance: none; cursor: pointer; border-radius: 999px; white-space: nowrap;
  font-family: var(--rna-mono); font-size: 11px; letter-spacing: .02em; text-transform: uppercase;
  color: rgba(255,255,255,.72); padding: 10px 15px 9px;
  background: rgba(255,255,255,.07);
  border: 1px solid rgba(255,255,255,.2);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.16);
  backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2);
  transition: background-color .45s ease, color .3s ease, border-color .45s ease, box-shadow .45s ease, transform .18s ease;
}
.rna-tab:hover { color: #fff; background: rgba(255,255,255,.12); }
.rna-tab:active { transform: scale(.97); }
.rna-tab[data-on] {
  color: #fff; background: rgba(255,255,255,.24); border-color: rgba(255,255,255,.5);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 0 8px 24px -12px rgba(0,0,0,.35);
}
.rna-tab:focus-visible { outline: 1.5px solid #fff; outline-offset: 3px; }
.rna-short { display: none; }

/* floating mono notes */
.rna-note, .rna-foot {
  position: absolute; z-index: 3; margin: 0;
  font-family: var(--rna-mono); font-size: 10px; line-height: 1.32; letter-spacing: .02em; text-transform: uppercase; color: rgba(255,255,255,.92);
}
.rna-note-l { left: 23%; top: 34%; }
.rna-note-r { right: 22%; top: 46%; text-align: right; }
.rna-foot { left: 50%; bottom: 30px; transform: translateX(-50%); text-align: center; white-space: nowrap; display: flex; flex-direction: column; align-items: center; }
.rna-edge {
  position: absolute; top: 50%; z-index: 5; color: #fff; text-decoration: underline; text-underline-offset: 3px; text-decoration-thickness: 1px;
  font-family: var(--rna-mono); font-size: 10px; letter-spacing: .02em; text-transform: uppercase;
}
.rna-edge-l { left: 20px; }
.rna-edge-r { right: 20px; }

/* the vial */
.rna-stage { position: absolute; left: 50%; top: 24.5%; height: 60%; aspect-ratio: 205 / 1100; transform: translateX(-50%); z-index: 2; pointer-events: none; }
.rna-glow {
  position: absolute; left: 50%; top: 52%; width: 520%; height: 92%; transform: translate(-50%, -50%);
  background: radial-gradient(closest-side, rgba(255,255,255,.34), color-mix(in srgb, var(--rna-tone) 30%, transparent) 45%, transparent 72%);
  filter: blur(18px); transition: background 1.4s ease;
}
.rna-vial { position: absolute; inset: 0; transform: rotate(14deg); will-change: transform; }
.rna-vialimg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; object-fit: fill; filter: drop-shadow(0 26px 34px rgba(0,0,0,.28)); }
.rna-label {
  position: absolute; left: 6%; right: 6%; top: 26%; bottom: 5%;
  container-type: size; overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
}
.rna-print { position: absolute; inset: 0; display: grid; place-items: center; color: var(--rna-ink); will-change: transform, opacity; }
.rna-pin { writing-mode: vertical-rl; transform: rotate(180deg); display: flex; flex-direction: column; align-items: flex-start; gap: 3cqw; }
.rna-pin-back { gap: 1.5cqw; align-items: center; }
.rna-pname { font-size: 50cqw; line-height: .8; font-weight: 900; font-variation-settings: "wdth" 125; letter-spacing: -.03em; white-space: nowrap; }
.rna-psub { font-family: var(--rna-mono); font-size: 8.4cqw; line-height: 1.1; letter-spacing: .02em; text-transform: uppercase; white-space: nowrap; }
.rna-print-back { opacity: 0; }

/* the pillar: heavy two-line title left, number and sentence right */
.rna-panel { position: absolute; inset: 0; z-index: 4; pointer-events: none; }
.rna-title {
  position: absolute; left: 7%; top: 61%; margin: 0; display: flex; flex-direction: column;
  font-weight: 900; font-size: 4.5cqi; line-height: .84; letter-spacing: -.035em; color: #fff;
  text-shadow: 0 2px 30px color-mix(in srgb, var(--rna-deep) 35%, transparent);
}
.rna-t1 { font-variation-settings: "wdth" 66; font-weight: 800; letter-spacing: -.01em; white-space: pre; }
.rna-t2 { font-variation-settings: "wdth" 125; white-space: pre; }
.rna-side { position: absolute; left: 62%; top: 61.5%; width: min(24%, 340px); }
.rna-count { display: block; font-family: var(--rna-mono); font-size: 11px; letter-spacing: .04em; font-variant-numeric: tabular-nums; margin-bottom: 4px; }
.rna-line { margin: 0; font-size: 16.5px; line-height: 1.32; font-weight: 400; font-variation-settings: "wdth" 100; letter-spacing: -.005em; text-wrap: pretty; animation: rna-line .7s cubic-bezier(.2,.7,.2,1) both; }

@keyframes rna-line { from { opacity: 0; transform: translateY(6px); filter: blur(4px); } }
@keyframes rna-in { from { opacity: 0; } }
@keyframes rna-shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-5px); } 45% { transform: translateX(4px); } 70% { transform: translateX(-2px); } }

/* laptop */
@container rna (max-width: 1180px) {
  .rna-note-l { left: 14%; }
  .rna-note-r { right: 13%; }
  .rna-title { left: 5%; font-size: 4.6cqi; }
  .rna-side { left: 61%; width: 30%; }
}
@container rna (max-width: 880px) {
  .rna-tab { padding: 9px 11px 8px; font-size: 10px; }
  .rna-note { display: none; }
  .rna-title { font-size: 6cqi; top: 64%; }
  .rna-side { top: 64%; }
}

/* phone: recomposed */
@container rna (max-width: 640px) {
  .rna-nav { top: 20px; padding: 0 16px; grid-template-columns: 1fr auto 1fr; }
  .rna-smallname { display: none; }
  .rna-globe { width: 28px; height: 28px; }
  .rna-small { padding: 2px 0; }
  .rna-word { font-size: 23px; padding-top: 4px; }
  .rna-down { font-size: 9px; margin-top: 4px; }
  .rna-cap { font-size: 8.5px; }
  .rna-join { height: 34px; width: 98px; font-size: 9px; }
  .rna-open { padding: 0 10px; gap: 6px; }
  .rna-join[data-state="open"], .rna-join[data-state="bad"] { width: min(250px, 64cqi); }
  .rna-join[data-state="done"] { width: 158px; }
  .rna-mark { transition: opacity .25s ease; }
  .rna-nav:has(.rna-join:not([data-state="idle"])) .rna-mark { opacity: 0; }
  .rna-done { font-size: 8.5px; padding: 0 8px; }
  .rna-input { padding-left: 10px; }
  .rna-send { width: 34px; }
  .rna-arrow { width: 10px; height: 10px; }
  .rna-tabs { top: 15%; gap: 4px; }
  .rna-tab { font-size: 9.5px; padding: 9px 12px 8px; }
  .rna-long { display: none; }
  .rna-short { display: inline; }
  .rna-stage { top: 21%; height: 46%; }
  .rna-haze { object-position: 50% 60%; }
  .rna-title { left: 16px; top: auto; bottom: 168px; font-size: 12.2cqi; }
  .rna-side { left: 16px; right: 16px; top: auto; bottom: 86px; width: auto; display: grid; grid-template-columns: auto 1fr; gap: 14px; align-items: start; }
  .rna-count { font-size: 10px; margin: 2px 0 0; }
  .rna-line { font-size: 14px; line-height: 1.32; }
  .rna-edge { top: auto; bottom: 22px; font-size: 9px; }
  .rna-edge-l { left: 16px; }
  .rna-edge-r { right: 16px; }
  .rna-foot { bottom: 20px; font-size: 8.5px; }
  .rna-ship { display: none; }
  .rna-foot { white-space: normal; width: 50%; }
  .rna-note { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .rna-haze, .rna-shade, .rna-glow, .rna-root, .rna-join, .rna-tab { transition: none; }
  .rna-line, .rna-input, .rna-send, .rna-done, .rna-err, .rna-join[data-state="bad"] { animation: none; }
}
`;
