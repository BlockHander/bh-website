"use client";
// Construct Design · glass-month. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glass-month

/**
 * GLASS TITLE CARD
 *
 * A landscape photograph with one word set huge at its bottom edge, cut off by
 * the card like a title on a poster, in frosted glass: through the letters you
 * see a blurred, brightened copy of the same photo in its own colours, with a lit edge
 * on their top left. Bring the pointer in and the card leans toward it while
 * a band of light slides across the letters the other way. Click it (or press
 * Enter) and the light sweeps across once with a soft glassy tone. Left
 * alone, it sways a little and the light crosses now and then.
 *
 * One file, React only. The word is set in Archivo (Google Fonts, loaded by
 * the file); it falls back to Helvetica or Arial and still fits.
 *
 *   <GlassMonth word="March" count="14 walks" src="/photos/cliffs.webp" />
 *
 * Props
 *   word      the big glass word (fitted to the card's width:
 *             long words get narrower letters, never smaller)   "March"
 *   count     the glass pill top left ("" hides it)            "14 walks"
 *   src       the photograph                                   "/design/components/glass-month/cliffs.webp"
 *   frost     how frosted the letters are, px of blur          9
 *   tilt      how far it leans toward the pointer, degrees     6
 *   onSelect  called when the card is clicked
 *   sound     a soft glass tone on click                       true
 *   autoplay  sways and sweeps light by itself, silently,
 *             while nobody is on it; set false in your app     true
 *
 * Keyboard: Tab to the card, Enter or Space selects it.
 * Reduced motion: no lean, no sway, no sweep; the letters keep their light.
 */

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  word?: string;
  count?: string;
  src?: string;
  frost?: number;
  tilt?: number;
  onSelect?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

const W = 352; // card
const H = 220;
const SIZE = 112; // the word's font size
const MAX = 330; // the widest the word may set
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;
const r3 = (n: number) => Math.round(n * 1000) / 1000;

/* ------------------------------------------------------------------ sound
   A soft glassy tone, made in the browser. Silent when `sound` is false, when
   the page sets <html data-cd-mute="1">, and until the visitor has touched
   the page. The AudioContext is created on the first sound. */
function useBlip(on: boolean) {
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
      [
        { f: 1568, to: 1480, d: 0.06, g: 0.03, at: 0 },
        { f: 2350, to: 2200, d: 0.05, g: 0.014, at: 0.012 },
      ].forEach((b) => {
        const t = a.currentTime + b.at;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(b.g, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + b.d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(b.f, t);
        o.frequency.exponentialRampToValueAtTime(b.to, t + b.d);
        o.connect(amp);
        o.start(t);
        o.stop(t + b.d + 0.01);
      });
    } catch {
      /* sound is a nicety */
    }
  }, [on]);
}

export default function GlassMonth({
  word = "March",
  count = "14 walks",
  src = "/design/components/glass-month/cliffs.webp",
  frost = 9,
  tilt = 6,
  onSelect,
  sound = true,
  autoplay = true,
}: Props) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const root = useRef<HTMLDivElement>(null);
  const probe = useRef<SVGTextElement>(null);
  const blip = useBlip(sound);
  const [fit, setFit] = useState({ stretch: 100, size: SIZE });
  const [sweep, setSweep] = useState(0);
  const [calm, setCalm] = useState(false);
  const [live, setLive] = useState(true);
  const touched = useRef(-1e9);
  const over = useRef(false);

  /* fit the word: measure it wide and narrow, then pick the width axis value
     (Archivo goes from 62% to 125%) that makes it as wide as the card allows.
     If the font has no width axis (it failed to load), shrink it instead. */
  useIsoLayout(() => {
    let gone = false;
    const run = () => {
      const t = probe.current;
      if (!t || gone) return;
      const at = (st: number) => {
        t.style.fontStretch = `${st}%`;
        t.style.fontSize = `${SIZE}px`;
        return t.getComputedTextLength();
      };
      const wide = at(100);
      const narrow = at(70);
      t.style.fontStretch = "";
      t.style.fontSize = "";
      let next = { stretch: 100, size: SIZE };
      if (wide > MAX) {
        if (wide - narrow > 4) {
          const st = Math.max(62, 70 + (30 * (MAX - narrow)) / (wide - narrow));
          const w = narrow + ((wide - narrow) * (st - 70)) / 30;
          next = { stretch: Math.round(st), size: Math.round(SIZE * Math.min(1, MAX / w)) };
        } else next = { stretch: 100, size: Math.round((SIZE * MAX) / wide) };
      }
      setFit((f) => (f.stretch === next.stretch && f.size === next.size ? f : next));
    };
    run();
    if (typeof document !== "undefined" && document.fonts) void document.fonts.ready.then(run);
    return () => {
      gone = true;
    };
  }, [word]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  /* the lean: two numbers from -1 to 1 written as CSS variables, eased toward
     the pointer (or toward a slow sway when nobody is there) every frame */
  useEffect(() => {
    const el = root.current;
    if (!el || !live || calm) return;
    let raf = 0;
    const cur = { x: 0, y: 0 };
    const t0 = performance.now();
    const tick = (now: number) => {
      const idle = !over.current && autoplay && now - touched.current > 6000;
      const tx = over.current ? +(el.dataset.px ?? 0) : idle ? Math.sin((now - t0) / 2300) * 0.55 : 0;
      const ty = over.current ? +(el.dataset.py ?? 0) : idle ? Math.sin((now - t0) / 3100 + 1) * 0.35 : 0;
      cur.x += (tx - cur.x) * 0.08;
      cur.y += (ty - cur.y) * 0.08;
      el.style.setProperty("--gmo-x", String(r3(cur.x)));
      el.style.setProperty("--gmo-y", String(r3(cur.y)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, autoplay]);

  /* left alone, the light crosses the letters every few seconds */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const iv = setInterval(() => {
      if (performance.now() - touched.current > 6000 && !over.current) setSweep((n) => n + 1);
    }, 4600);
    return () => clearInterval(iv);
  }, [autoplay, live, calm]);

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    over.current = true;
    el.dataset.px = String(r3(Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1))));
    el.dataset.py = String(r3(Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1))));
  };
  const leave = () => {
    over.current = false;
    touched.current = performance.now();
  };
  const select = () => {
    touched.current = performance.now();
    setSweep((n) => n + 1);
    blip();
    onSelect?.();
  };

  const text = (extra?: Record<string, string | number>) => (
    <text x="50%" y="100%" dy="0.035em" textAnchor="middle" className="gmo-type" style={{ fontStretch: `${fit.stretch}%`, fontSize: fit.size }} {...extra}>
      {word}
    </text>
  );

  return (
    <div
      ref={root}
      className="gmo-root"
      data-live={live}
      style={{ "--gmo-tilt": `${tilt}deg` } as CSSProperties}
      onPointerMove={move}
      onPointerLeave={leave}
      onPointerDown={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <button type="button" className="gmo-card" aria-label={count ? `${word}, ${count}` : word} onClick={select}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="gmo-photo" src={src} alt="" draggable={false} decoding="async" />
        <span className="gmo-glare" aria-hidden />

        {/* the glass word: still layers, drawn once */}
        <svg className="gmo-word" width="100%" height="100%" aria-hidden>
          <defs>
            <clipPath id={`${id}c`}>{text()}</clipPath>
            <filter id={`${id}f`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation={frost} />
              {/* brighten it, keep its colour: lift the darks a fifth */}
              <feColorMatrix type="matrix" values=".78 .04 .04 0 .2  .04 .78 .04 0 .2  .04 .04 .78 0 .21  0 0 0 1 0" />
            </filter>
            <filter id={`${id}e`} x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur stdDeviation=".6" />
            </filter>
            <filter id={`${id}s`} x="-20%" y="-40%" width="140%" height="180%">
              <feGaussianBlur stdDeviation="5" />
            </filter>
            <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0.4" stopColor="#fff" stopOpacity=".36" />
              <stop offset="0.75" stopColor="#fff" stopOpacity=".26" />
              <stop offset="1" stopColor="#fff" stopOpacity=".22" />
            </linearGradient>
          </defs>
          <g filter={`url(#${id}s)`} opacity=".3" transform="translate(0 3)">
            {text({ fill: "#000" })}
          </g>
          <g clipPath={`url(#${id}c)`}>
            <image href={src} x="-6%" y="-10%" width="112%" height="120%" preserveAspectRatio="xMidYMid slice" filter={`url(#${id}f)`} />
            <rect width="100%" height="100%" fill={`url(#${id}w)`} />
            {text({ fill: "none", stroke: "#fff", strokeOpacity: 0.55, strokeWidth: 1.6, transform: "translate(.5 .9)", filter: `url(#${id}e)` })}
            {text({ fill: "none", stroke: "#fff", strokeOpacity: 0.3, strokeWidth: 1.2 })}
          </g>
        </svg>

        {/* the moving light: its own small layer, so only this repaints */}
        <svg className="gmo-word gmo-shine" width="100%" height="100%" aria-hidden>
          <defs>
            <clipPath id={`${id}k`}>{text()}</clipPath>
            <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0.3">
              <stop offset="0.38" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity=".55" />
              <stop offset="0.62" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* an invisible copy, measured to fit the word */}
          <text ref={probe} x="0" y="100%" className="gmo-type" fill="none" opacity="0">
            {word}
          </text>
          <g clipPath={`url(#${id}k)`}>
            <rect className="gmo-band" x="-100%" width="300%" height="100%" fill={`url(#${id}b)`} />
            <rect key={sweep} className={sweep ? "gmo-band gmo-sweep" : "gmo-band gmo-rest"} x="-100%" width="300%" height="100%" fill={`url(#${id}b)`} />
          </g>
        </svg>

        {count ? <span className="gmo-pill">{count}</span> : null}
      </button>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,800&display=swap');

.gmo-root { --gmo-x: 0; --gmo-y: 0; --gmo-tilt: 6deg; position: relative; width: ${W}px; max-width: 100%; aspect-ratio: ${W} / ${H}; perspective: 900px; font-family: inherit; }
.gmo-root[data-live="false"] * { animation-play-state: paused !important; }
.gmo-card { all: unset; box-sizing: border-box; position: absolute; inset: 0; display: block; cursor: pointer; border-radius: 26px; overflow: hidden; isolation: isolate; background: #1a1b1d; color: #fff;
  -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none;
  box-shadow: 0 30px 50px -28px rgba(0,0,0,.85), 0 8px 18px -10px rgba(0,0,0,.5);
  transform: rotateX(calc(var(--gmo-y) * var(--gmo-tilt) * -1)) rotateY(calc(var(--gmo-x) * var(--gmo-tilt))) scale(1);
  transition: scale 380ms cubic-bezier(.3,1.4,.5,1); }
.gmo-card:active { scale: .975; transition-duration: 100ms; }
.gmo-card:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
.gmo-card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.08); pointer-events: none; z-index: 5; }
.gmo-photo { position: absolute; inset: -4%; width: 108%; height: 108%; object-fit: cover; display: block;
  transform: translate3d(calc(var(--gmo-x) * -6px), calc(var(--gmo-y) * -4px), 0); }
.gmo-glare { position: absolute; inset: 0; pointer-events: none; z-index: 1;
  background: radial-gradient(60% 70% at calc(50% + var(--gmo-x) * 40%) calc(30% + var(--gmo-y) * 30%), rgba(255,255,255,.16), transparent 70%),
    linear-gradient(to bottom, rgba(0,0,0,.14), transparent 30%, transparent 62%, rgba(0,0,0,.16)); }
.gmo-word { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; overflow: visible; display: block; z-index: 2; }
.gmo-type { font-family: "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 800; font-size: ${SIZE}px; letter-spacing: -.035em; }
.gmo-shine { mix-blend-mode: plus-lighter; opacity: .85; }
.gmo-band { transform: translateX(calc(var(--gmo-x) * -170px)); }
.gmo-rest { opacity: 0; }
.gmo-sweep { animation: gmo-sweep 1300ms cubic-bezier(.45,.05,.25,1) both; }
@keyframes gmo-sweep { from { transform: translateX(-360px); opacity: 1; } to { transform: translateX(360px); opacity: 1; } }
.gmo-pill { position: absolute; left: 16px; top: 16px; z-index: 3; height: 30px; padding: 0 14px; border-radius: 15px; display: flex; align-items: center; font-size: 15px; font-weight: 500; letter-spacing: -.005em; white-space: nowrap;
  background: linear-gradient(160deg, rgba(255,255,255,.2), rgba(255,255,255,.06)); -webkit-backdrop-filter: blur(12px) saturate(1.4); backdrop-filter: blur(12px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.5), inset 0 1px 0 rgba(255,255,255,.55), 0 4px 14px -6px rgba(0,0,0,.35); text-shadow: 0 1px 6px rgba(0,0,0,.18); font-variant-numeric: tabular-nums; }

@media (prefers-reduced-motion: reduce) {
  .gmo-card { transform: none; transition: none; }
  .gmo-photo, .gmo-band { transform: none; }
  .gmo-sweep { animation: none; opacity: 0; }
}
`;
