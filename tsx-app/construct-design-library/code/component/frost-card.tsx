"use client";
// Construct Design · frost-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=frost-card

/**
 * FROSTED CARD
 *
 * A panel of hot, grainy light and a glass payment card floating over its
 * corner. The glow is five soft lobes drifting on a flat colour; the card
 * frosts it (it carries a blurred copy of the glow, lined up with the real
 * one, so there is no backdrop-filter to misbehave). Bring the pointer in: the card leans
 * toward it, a sheen crosses the glass, and the glow slides the other way.
 * Click the card (or press Enter) and the hidden digits roll open, one after
 * another; again, and they roll shut. Left alone, it drifts and shows its
 * number now and then.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FrostCard brand="Ember" number="5300 2291 8046 4417" balance={8214.6} />
 *
 * Props
 *   tone       the colour of the glow                          "#ff7a14"
 *   blur       how thick the glass is, in px of blur           22
 *   brand      the word on the glass card                      "Ember"
 *   number     the card number (the last four always show)     "5300 2291 8046 4417"
 *   label      the small line over the amount                  "Available"
 *   balance    the amount in the dark corner                   8214.6
 *   currency   its sign                                        "€"
 *   title      the card's name, on the pale corner             "Ember card"
 *   text       the line under it ("\n" breaks it)              "Spend what you earn\nthe day it lands."
 *   onReveal   called with true/false when the number opens or closes
 *   sound      ticks as the digits open, a drop as they close  true
 *   autoplay   opens and closes the number by itself, silently,
 *              while nobody is on it; set false in your app    true
 *
 * Keyboard: Tab to the card, Enter or Space shows or hides the number.
 * Reduced motion: the glow and the card hold still, the digits change
 * without rolling, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  blur?: number;
  brand?: string;
  number?: string;
  label?: string;
  balance?: number;
  currency?: string;
  title?: string;
  text?: string;
  onReveal?: (shown: boolean) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const GLYPHS = ["•", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const cents = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ----------------------------------------------------------------- digits
   Every digit is a strip (a dot, then 0 to 9) seen through a one-line window;
   changing it slides the strip. `masked` digits from the left show the dot.
   A cell is as wide as the digit it shows (a hidden copy sizes it), so the
   number is set like type; `fixed` gives every digit the same width instead. */
function Roll({ text, masked = 0, step = 0, fixed = false }: { text: string; masked?: number; step?: number; fixed?: boolean }) {
  const chars = text.split("");
  const nth = chars.map((c, i) => chars.slice(0, i).filter((x) => x >= "0" && x <= "9").length);
  return (
    <span className={fixed ? "fc-roll fc-fixed" : "fc-roll"} aria-hidden>
      {chars.map((c, i) => {
        if (c < "0" || c > "9")
          return (
            <span key={i} className={c === " " ? "fc-cell fc-gap" : "fc-cell"}>
              {c}
            </span>
          );
        const at = nth[i] < masked ? 0 : +c + 1;
        return (
          <span key={i} className="fc-cell fc-num">
            <span className="fc-size">{GLYPHS[at]}</span>
            <span className="fc-strip" style={{ transform: `translateY(${(-at * 100) / GLYPHS.length}%)`, transitionDelay: `${nth[i] * step}ms` }}>
              {GLYPHS.map((g) => (
                <span key={g}>{g}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

export default function FrostCard({
  tone = "#ff7a14",
  blur = 22,
  brand = "Ember",
  number = "5300 2291 8046 4417",
  label = "Available",
  balance = 8214.6,
  currency = "€",
  title = "Ember card",
  text = "Spend what you earn\nthe day it lands.",
  onReveal,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [shown, setShown] = useState(false);
  const touched = useRef(-1e9);
  const digits = number.replace(/\D/g, "").length;
  const hidden = Math.max(0, digits - 4);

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

  const peek = useCallback(
    (next: boolean, quiet = false) => {
      setShown(next);
      if (quiet) return;
      onReveal?.(next);
      blip(next ? [0, 1, 2, 3, 4, 5].map((i) => ({ f: 1500 + i * 90, d: 0.018, g: 0.022, at: i * 0.05 })) : [{ f: 700, to: 420, d: 0.05, g: 0.03 }]);
    },
    [blip, onReveal],
  );

  // Left alone: the number opens for a moment, then closes. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let shut: ReturnType<typeof setTimeout> | undefined;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      peek(true, true);
      shut = setTimeout(() => performance.now() - touched.current >= 2400 && peek(false, true), 2400);
    };
    const first = setTimeout(play, 1600);
    const id = setInterval(play, 5600);
    return () => {
      clearTimeout(first);
      clearTimeout(shut);
      clearInterval(id);
    };
  }, [autoplay, live, calm, peek]);

  // The card leans to the pointer; the glow slides the other way.
  const lean = (e: RPointerEvent<HTMLDivElement>) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse" || calm) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--fc-tx", Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)).toFixed(3));
    el.style.setProperty("--fc-ty", Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)).toFixed(3));
    el.dataset.held = "true";
  };
  const rest = () => {
    const el = root.current;
    if (!el) return;
    el.style.setProperty("--fc-tx", "0");
    el.style.setProperty("--fc-ty", "0");
    el.dataset.held = "false";
  };

  const [whole, part] = cents(balance).split(".");
  const lines = text.split("\n");

  return (
    <div
      ref={root}
      className="fc-root"
      data-live={live}
      style={{ "--fc-tone": tone, "--fc-blur": `${blur}px` } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={rest}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div className="fc-hero">
        <div className="fc-panel">
          <div className="fc-mesh" aria-hidden>
            <i className="fc-lobe fc-deep" />
            <i className="fc-lobe fc-pale" />
            <i className="fc-lobe fc-hot" />
            <i className="fc-lobe fc-cream" />
            <i className="fc-lobe fc-smoke" />
          </div>
          <div className="fc-grain" aria-hidden />
          <p className="fc-avail">
            <span>{label}</span>
            <span className="fc-amount" aria-label={`${currency}${whole}.${part}`}>
              <span className="fc-cur" aria-hidden>
                {currency}
              </span>
              <Roll text={whole} step={24} />
              <span className="fc-part">
                <Roll text={`.${part}`} />
              </span>
            </span>
          </p>
          <p className="fc-about">
            <strong>{title}</strong>
            <span>
              {lines.map((l, i) => (
                <span key={i}>{l}</span>
              ))}
            </span>
          </p>
        </div>
        <div className="fc-float">
          <button type="button" className="fc-glass" aria-pressed={shown} aria-label={shown ? "Hide the card number" : "Show the card number"} onClick={() => peek(!shown)}>
            {/* the frost: a blurred copy of the panel, lined up with the real one behind the glass */}
            <span className="fc-frost" aria-hidden>
              <span className="fc-mesh">
                <i className="fc-lobe fc-deep" />
                <i className="fc-lobe fc-pale" />
                <i className="fc-lobe fc-hot" />
                <i className="fc-lobe fc-cream" />
                <i className="fc-lobe fc-smoke" />
              </span>
            </span>
            <span className="fc-sheen" aria-hidden />
            <span className="fc-brand">{brand}</span>
            <svg className="fc-chip" viewBox="0 0 30 24" width="30" height="24" aria-hidden>
              <rect x="1" y="1" width="28" height="22" rx="6" />
              <path d="M1 9h8.5M1 15h8.5M20.5 9H29M20.5 15H29M9.5 1v22M20.5 1v22" />
            </svg>
            <span className="fc-pan">
              <Roll text={number} masked={shown ? 0 : hidden} step={shown ? 34 : 14} fixed />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

const css = `
.fc-root {
  --fc-tone: #ff7a14; --fc-blur: 22px; --fc-tx: 0; --fc-ty: 0;
  --fc-spring: cubic-bezier(.3,1.4,.5,1); --fc-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 369px; height: 266px; color: #fff; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.fc-root p { margin: 0; padding: 0; }
.fc-root[data-live="false"] * { animation-play-state: paused !important; }

/* digits */
.fc-roll { display: inline-flex; }
.fc-cell { position: relative; display: block; height: 1.2em; line-height: 1.2; white-space: pre; }
.fc-num { clip-path: inset(0 -.5em); }
.fc-size { display: block; visibility: hidden; }
.fc-fixed .fc-num { width: .62em; }
.fc-fixed .fc-size { display: none; }
.fc-strip { position: absolute; left: -.5em; right: -.5em; top: 0; display: block; text-align: center; transition: transform 620ms var(--fc-spring); will-change: transform; }
.fc-strip > span { display: block; height: 1.2em; }

/* the panel: a flat colour and five soft lobes that drift over it */
.fc-hero { position: absolute; left: 0; top: 26px; width: 361px; height: 240px; }
.fc-panel { position: absolute; inset: 0; border-radius: 46px; overflow: hidden; background: var(--fc-tone); isolation: isolate; }
.fc-panel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); pointer-events: none; }
.fc-mesh { position: absolute; inset: 0; transform: translate3d(calc(var(--fc-tx) * -14px), calc(var(--fc-ty) * -10px), 0); transition: transform 500ms var(--fc-out); }
.fc-lobe { position: absolute; border-radius: 50%; will-change: transform; }
.fc-deep { left: 196px; top: 96px; width: 300px; height: 300px; background: radial-gradient(closest-side, color-mix(in srgb, var(--fc-tone) 62%, #300a00) 0 30%, transparent 100%); animation: fc-drift-a 9s ease-in-out infinite alternate; }
.fc-pale { left: 150px; top: -130px; width: 260px; height: 260px; background: radial-gradient(closest-side, color-mix(in srgb, var(--fc-tone) 45%, #fff3d6) 0 25%, transparent 100%); animation: fc-drift-b 10.5s ease-in-out infinite alternate; }
.fc-hot { left: 196px; top: 10px; width: 210px; height: 210px; background: radial-gradient(closest-side, color-mix(in srgb, var(--fc-tone) 80%, #ffd884) 0 16%, transparent 100%); animation: fc-drift-e 7.5s ease-in-out infinite alternate; }
.fc-cream { left: -150px; top: 44px; width: 400px; height: 400px; background: radial-gradient(closest-side, #fff8ef 0 46%, color-mix(in srgb, var(--fc-tone) 18%, #fff3e4) 62%, transparent 100%); animation: fc-drift-c 12s ease-in-out infinite alternate; }
.fc-smoke { left: -260px; top: -250px; width: 560px; height: 420px; background: radial-gradient(closest-side, #050403 0 54%, rgba(5,4,3,.62) 74%, transparent 100%); animation: fc-drift-d 15s ease-in-out infinite alternate; }
@keyframes fc-drift-a { from { transform: translate3d(-6px, 10px, 0) scale(1); } to { transform: translate3d(-78px, -42px, 0) scale(1.2); } }
@keyframes fc-drift-b { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(50px, 46px, 0) scale(1.26); } }
@keyframes fc-drift-e { from { transform: translate3d(-34px, 30px, 0) scale(.9); } to { transform: translate3d(52px, 96px, 0) scale(1.25); } }
@keyframes fc-drift-c { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(26px, -16px, 0) scale(1.06); } }
@keyframes fc-drift-d { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(22px, 18px, 0) scale(1.08); } }
.fc-grain { position: absolute; inset: 0; opacity: .5; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }
.fc-avail { position: absolute; left: 28px; top: 26px; display: grid; gap: 2px; z-index: 1; }
.fc-avail > span:first-child { font-size: 13px; color: rgba(255,255,255,.62); letter-spacing: .01em; }
.fc-amount { display: flex; align-items: flex-end; font-size: 31px; font-weight: 600; letter-spacing: -.01em; line-height: 1.2; }
.fc-cur { font-weight: 500; margin-right: 1px; }
.fc-part { font-size: 17px; font-weight: 600; opacity: .62; padding-bottom: 3.5px; }
.fc-about { position: absolute; left: 28px; bottom: 26px; display: grid; gap: 5px; color: #17110b; z-index: 1; }
.fc-about strong { font-size: 23px; font-weight: 700; letter-spacing: -.012em; line-height: 1.1; }
.fc-about > span { display: grid; font-size: 14.5px; line-height: 1.28; color: rgba(23,17,11,.6); }

/* the glass card: a blurred copy of the panel sits inside it, at the panel's own place, and it leans by two variables */
.fc-float { position: absolute; right: -8px; top: -26px; width: 206px; height: 130px; z-index: 2; animation: fc-float 7s ease-in-out infinite alternate; }
.fc-root[data-held="true"] .fc-float { animation-play-state: paused; }
@keyframes fc-float { from { transform: translate3d(0, 0, 0) rotate(-.6deg); } to { transform: translate3d(-3px, 6px, 0) rotate(1.1deg); } }
.fc-glass { position: relative; display: block; width: 100%; height: 100%; margin: 0; padding: 0; border: 0; border-radius: 24px; overflow: hidden; color: #fff; font: inherit; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent;
  background: #0b0a09;
  box-shadow: 0 22px 44px -22px rgba(0,0,0,.6);
  transform: perspective(640px) rotateX(calc(var(--fc-ty) * -9deg)) rotateY(calc(var(--fc-tx) * 11deg)) translate3d(calc(var(--fc-tx) * 7px), calc(var(--fc-ty) * 5px), 0);
  transition: transform 420ms var(--fc-out); }
.fc-glass:active { transition-duration: 110ms; transform: perspective(640px) rotateX(calc(var(--fc-ty) * -9deg)) rotateY(calc(var(--fc-tx) * 11deg)) scale(.975); }
.fc-glass:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.fc-glass::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.24), inset 0 1px 0 rgba(255,255,255,.34); pointer-events: none; }
.fc-frost { position: absolute; left: -163px; top: 26px; width: 361px; height: 240px; display: block; border-radius: 46px; overflow: hidden; background: var(--fc-tone); filter: blur(var(--fc-blur)) brightness(.9); transform: scale(1.05); transform-origin: 266px 39px; pointer-events: none; }
.fc-frost .fc-mesh { display: block; }
.fc-sheen { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(112deg, transparent 32%, rgba(255,255,255,.2) 48%, transparent 63%) no-repeat, linear-gradient(140deg, rgba(255,255,255,.27), rgba(255,255,255,.1) 55%, rgba(255,255,255,.17));
  background-size: 240% 100%, 100% 100%; background-position: calc(50% + var(--fc-tx) * 42%) 0, 0 0; transition: background-position 420ms var(--fc-out); }
.fc-brand { position: absolute; right: 20px; top: 17px; font-size: 13.5px; font-weight: 600; letter-spacing: .01em; text-shadow: 0 1px 8px rgba(0,0,0,.22); }
.fc-chip { position: absolute; left: 20px; top: 46px; fill: rgba(255,255,255,.1); stroke: rgba(255,255,255,.92); stroke-width: 1.3; }
.fc-pan { position: absolute; left: 20px; bottom: 16px; font-size: 13.5px; font-weight: 600; letter-spacing: .09em; text-shadow: 0 1px 8px rgba(0,0,0,.22); }
.fc-pan .fc-gap { width: .62em; }
.fc-pan .fc-strip > span:first-child { transform: scale(1.5); }

@media (prefers-reduced-motion: reduce) {
  .fc-lobe, .fc-float { animation: none !important; }
  .fc-strip { transition-duration: 1ms; transition-delay: 0ms !important; }
  .fc-glass, .fc-mesh { transition-duration: 1ms; }
}
`;
