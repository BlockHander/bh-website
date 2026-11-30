"use client";
// Construct Design · card-pocket. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=card-pocket

/**
 * CARD POCKET
 *
 * A stitched leather pocket with three cards standing in it and the balance
 * kept out of sight. The cards breathe, one after another. Point at one (or
 * Tab to it) and it rises out of the pocket while the others sink a little.
 * Press the eye and the six asterisks roll open into the amount, one figure
 * after another, and the eye opens; press again and it is hidden. Left
 * alone, a card rises now and then and the balance shows itself for a moment.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CardPocket balance={4826} leather="#202e1a" />
 *
 * Props
 *   leather    the colour of the pocket                             "#202e1a"
 *   balance    the amount behind the asterisks (whole units)        4826
 *   currency   the sign in front                                    "€"
 *   label      the line under the amount                            "Total balance"
 *   cards      three cards, back to front: a name, the last four    Northbank, Fold, Lumen Pay
 *   onReveal   called with true/false when the balance shows or hides
 *   onPick     called with the index of the card that rose (-1: none)
 *   sound      a soft tick as a card rises, ticks as figures open   true
 *   autoplay   raises a card and shows the balance by itself while
 *              nobody is on it; set false in your app               true
 *
 * Keyboard: Tab through the cards (the one in focus rises) and on to the eye;
 * Enter or Space on the eye shows or hides the balance.
 * Reduced motion: nothing breathes or plays by itself; cards and figures
 * change place at once.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Card = { name: string; last4: string };
type Props = {
  leather?: string;
  balance?: number;
  currency?: string;
  label?: string;
  cards?: Card[];
  onReveal?: (shown: boolean) => void;
  onPick?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const CARDS: Card[] = [
  { name: "Northbank", last4: "8790" },
  { name: "Fold", last4: "6503" },
  { name: "Lumen Pay", last4: "4417" },
];

/* The pocket's front, 252 by 230: a lip that stands a little higher in the middle
   than at its shoulders, and big round corners at the bottom. The stitch is the
   same line, seven pixels in. */
const FRONT = "M0 96 C18 96 22 82 42 82 L210 82 C230 82 234 96 252 96 L252 172 A58 58 0 0 1 194 230 L58 230 A58 58 0 0 1 0 172 Z";
const LIP = "M0 96 C18 96 22 82 42 82 L210 82 C230 82 234 96 252 96";
const STITCH = "M7.5 103.5 C22 102 27 89.5 44 89.5 L208 89.5 C225 89.5 230 102 244.5 103.5 L244.5 172 A50.5 50.5 0 0 1 194 222.5 L58 222.5 A50.5 50.5 0 0 1 7.5 172 Z";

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

/* The marks of the three cards, drawn here: a north arrow, a folded sheet, a small sun. */
const MARKS = [
  <svg key="n" viewBox="0 0 16 16" width="15" height="15" aria-hidden>
    <circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    <path d="M8 3.6l3 7.6-3-1.9-3 1.9z" fill="currentColor" />
  </svg>,
  <svg key="f" viewBox="0 0 16 16" width="15" height="15" aria-hidden>
    <path d="M2.2 2.2h7.2l4.4 4.4v7.2H2.2z" fill="currentColor" />
    <path d="M9.4 2.2v4.4h4.4" fill="none" stroke="#a9e59b" strokeWidth="1.3" />
  </svg>,
  <svg key="l" viewBox="0 0 16 16" width="15" height="15" aria-hidden>
    <circle cx="8" cy="8" r="3.4" fill="#ff5a1f" />
    <path d="M8 .9v2.2M8 12.9v2.2M.9 8h2.2M12.9 8h2.2M3 3l1.5 1.5M11.5 11.5L13 13M13 3l-1.5 1.5M4.5 11.5L3 13" stroke="#ff5a1f" strokeWidth="1.4" strokeLinecap="round" fill="none" />
  </svg>,
];

export default function CardPocket({
  leather = "#202e1a",
  balance = 4826,
  currency = "€",
  label = "Total balance",
  cards = CARDS,
  onReveal,
  onPick,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const blip = useBlip(sound);
  const three = [cards[0] ?? CARDS[0], cards[1] ?? CARDS[1], cards[2] ?? CARDS[2]];
  const [up, setUp] = useState(-1); // the card that is out of the pocket
  const [shown, setShown] = useState(false);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const touched = useRef(-1e9);
  const finger = useRef(false); // the last press on a card came from a finger or a pen: a tap raises and lowers it
  const text = currency + Math.round(balance).toLocaleString("en-US");
  const figures = text.split("");
  const count = figures.length;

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

  const pick = useCallback(
    (i: number, quiet = false) => {
      setUp((was) => {
        if (was !== i && !quiet) {
          onPick?.(i);
          if (i >= 0) blip([{ f: 560 + i * 90, to: 820 + i * 90, d: 0.03, g: 0.03 }]);
        }
        return i;
      });
    },
    [blip, onPick],
  );

  const peek = useCallback(
    (next: boolean, quiet = false) => {
      setShown(next);
      if (quiet) return;
      onReveal?.(next);
      blip(next ? Array.from({ length: count }, (_, i) => ({ f: 1400 + i * 110, d: 0.018, g: 0.024, at: i * 0.06 })) : [{ f: 700, to: 420, d: 0.05, g: 0.03 }]);
    },
    [blip, count, onReveal],
  );

  /* a new sign is shown at once: the balance shows for a moment and hides again
     (silent, no onReveal: nobody pressed); left as it is if it is already showing */
  const shownCurrency = useRef(currency);
  const shownNow = useRef(shown);
  shownNow.current = shown;
  const hideAgain = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => {
    if (shownCurrency.current === currency) return;
    shownCurrency.current = currency;
    if ((shownNow.current && !hideAgain.current) || calm) return;
    peek(true, true);
    clearTimeout(hideAgain.current);
    hideAgain.current = setTimeout(() => {
      hideAgain.current = undefined;
      if (performance.now() - touched.current >= 6000) peek(false, true);
    }, 2300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);
  useEffect(() => () => clearTimeout(hideAgain.current), []);

  // Left alone: a card rises and goes back, and every third time the balance shows instead.
  // Silent, and it waits six seconds after any touch.
  const beat = useRef(0);
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const mine: ReturnType<typeof setTimeout>[] = [];
    const free = () => performance.now() - touched.current >= 6000;
    const play = () => {
      if (!free()) return;
      const k = beat.current++;
      if (k % 3 === 2) {
        peek(true, true);
        mine.push(setTimeout(() => free() && peek(false, true), 2300));
      } else {
        const i = [2, 0, 1, 2, 1, 0][k % 6];
        pick(i, true);
        mine.push(setTimeout(() => free() && pick(-1, true), 1500));
      }
    };
    mine.push(setTimeout(play, 1400));
    const id = setInterval(play, 3600);
    return () => {
      clearInterval(id);
      mine.forEach(clearTimeout);
    };
  }, [autoplay, live, calm, peek, pick]);

  return (
    <div
      ref={root}
      className="cpk-root"
      data-live={live}
      data-up={up >= 0}
      style={{ "--cpk-leather": leather } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onPointerMoveCapture={(e) => e.pointerType === "mouse" && (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div className="cpk-pocket">
        <span className="cpk-shadow" aria-hidden />
        <span className="cpk-back" aria-hidden />
        {three.map((c, i) => (
          <button
            key={i}
            type="button"
            className={`cpk-card cpk-card-${i}`}
            data-up={up === i}
            aria-label={`${c.name} card ending ${c.last4}`}
            onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
            onPointerLeave={(e) => e.pointerType === "mouse" && pick(-1)}
            onFocus={(e) => e.currentTarget.matches(":focus-visible") && pick(i)}
            onBlur={() => pick(-1)}
            onPointerDown={(e) => (finger.current = e.pointerType !== "mouse")}
            onClick={(e) => e.detail > 0 && finger.current && pick(up === i ? -1 : i)}
          >
            <span className="cpk-face">
              <span className="cpk-name">
                {MARKS[i]}
                <span>{c.name}</span>
              </span>
              <span className="cpk-last">•••• {c.last4}</span>
              <span className="cpk-kind">Debit</span>
              <span className="cpk-exp">09/29</span>
            </span>
          </button>
        ))}
        <svg className="cpk-front" viewBox="0 0 252 230" width="252" height="230" aria-hidden>
          <defs>
            <linearGradient id={`${uid}g`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff" stopOpacity=".09" />
              <stop offset=".34" stopColor="#fff" stopOpacity="0" />
              <stop offset=".34" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity=".2" />
            </linearGradient>
            <filter id={`${uid}n`} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves="2" seed="7" />
              <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1.4 -.62" />
            </filter>
            <clipPath id={`${uid}c`}>
              <path d={FRONT} />
            </clipPath>
          </defs>
          <path className="cpk-hide" d={FRONT} />
          <path d={FRONT} fill={`url(#${uid}g)`} />
          <rect width="252" height="230" filter={`url(#${uid}n)`} clipPath={`url(#${uid}c)`} opacity=".5" pointerEvents="none" />
          <path className="cpk-lip" d={LIP} />
          <path className="cpk-stitch" d={STITCH} />
        </svg>
        <p className="cpk-amount" aria-live="polite" aria-label={shown ? text : "Balance hidden"}>
          {figures.map((ch, i) => (
            <span key={i} className="cpk-slot" data-shown={shown} data-thin={ch === "," || ch === "." || undefined} aria-hidden>
              <span className="cpk-strip" data-shown={shown} style={{ transitionDelay: `${(shown ? i : figures.length - 1 - i) * 55}ms` }}>
                <span>
                  <svg viewBox="0 0 16 16" width="15" height="15">
                    <path d="M8 2.2v11.6M2.98 5.1l10.04 5.8M13.02 5.1L2.98 10.9" />
                  </svg>
                </span>
                <span>{ch}</span>
              </span>
            </span>
          ))}
        </p>
        <p className="cpk-label">{label}</p>
        <button type="button" className="cpk-eye" aria-pressed={shown} aria-label={shown ? "Hide the balance" : "Show the balance"} onClick={() => peek(!shown)}>
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
            <path d="M2.6 12S6 5.8 12 5.8 21.4 12 21.4 12 18 18.2 12 18.2 2.6 12 2.6 12z" />
            <circle cx="12" cy="12" r="2.9" />
            <path className="cpk-slash" d="M4.6 4.6l14.8 14.8" />
          </svg>
        </button>
      </div>
    </div>
  );
}

const css = `
.cpk-root {
  --cpk-leather: #202e1a;
  --cpk-inside: color-mix(in srgb, var(--cpk-leather) 86%, #fff);
  --cpk-thread: color-mix(in srgb, var(--cpk-leather) 66%, #fff);
  --cpk-ink: color-mix(in srgb, var(--cpk-leather) 42%, #fff);
  --cpk-spring: cubic-bezier(.3,1.4,.5,1); --cpk-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 300px; height: 298px; color: #17181a; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.cpk-root p { margin: 0; padding: 0; }
.cpk-root[data-live="false"] * { animation-play-state: paused !important; }
.cpk-root button { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.cpk-pocket { position: absolute; left: 24px; top: 36px; width: 252px; height: 230px; }

/* the shadow it stands on, and the inside of the pocket */
.cpk-shadow { position: absolute; left: -4px; right: -4px; bottom: -30px; height: 96px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--cpk-leather) 55%, rgba(0,0,0,.6)), transparent); opacity: .42; filter: blur(12px); }
.cpk-back { position: absolute; inset: 0; border-radius: 16px 16px 58px 58px; background: var(--cpk-inside);
  box-shadow: inset 0 14px 22px -6px rgba(0,0,0,.42), inset 0 0 0 1px rgba(255,255,255,.04), 0 18px 26px -14px rgba(0,0,0,.34); }

/* the cards: each one a button that stands at its own height; the one that is up rises, the others sink */
.cpk-root .cpk-card { position: absolute; left: 20px; width: 212px; height: 132px; display: block; border-radius: 15px; text-align: left;
  transition: transform 520ms var(--cpk-spring); will-change: transform; }
.cpk-card-0 { top: 6px; --cpk-rise: -35px; --cpk-bg: #aaa6f7; --cpk-fg: #fff; --cpk-wait: 0s; }
.cpk-card-1 { top: 28px; --cpk-rise: -45px; --cpk-bg: #a9e59b; --cpk-fg: #163d19; --cpk-wait: .55s; }
.cpk-card-2 { top: 50px; --cpk-rise: -55px; --cpk-bg: #ececed; --cpk-fg: #17181a; --cpk-wait: 1.1s; }
.cpk-root[data-up="true"] .cpk-card { transform: translate3d(0, 8px, 0); transition-timing-function: var(--cpk-out); }
.cpk-root .cpk-card[data-up="true"] { transform: translate3d(0, var(--cpk-rise), 0); transition-timing-function: var(--cpk-spring); }
.cpk-face { position: absolute; inset: 0; display: block; border-radius: inherit; background: var(--cpk-bg); color: var(--cpk-fg);
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.62), inset 0 0 0 1px rgba(255,255,255,.14), 0 -3px 8px rgba(0,0,0,.2);
  animation: cpk-breathe 5.6s ease-in-out var(--cpk-wait) infinite; }
@keyframes cpk-breathe { 0%, 26%, 100% { transform: none; } 12% { transform: translate3d(0, -5px, 0); } }
.cpk-root[data-up="true"] .cpk-face { animation: none; }
.cpk-card:focus-visible { outline: none; }
.cpk-card:focus-visible .cpk-face { outline: 2px solid #17181a; outline-offset: 2px; }
.cpk-name { position: absolute; left: 14px; top: 5px; display: flex; align-items: center; gap: 7px; font-size: 14.5px; line-height: 18px; font-weight: 700; letter-spacing: -.012em; }
.cpk-last { position: absolute; right: 14px; top: 6px; font-size: 12px; line-height: 16px; font-weight: 600; letter-spacing: .04em; font-variant-numeric: tabular-nums; opacity: .7; }
.cpk-kind, .cpk-exp { position: absolute; top: 34px; font-size: 12px; line-height: 16px; font-weight: 500; opacity: .62; font-variant-numeric: tabular-nums; }
.cpk-kind { left: 14px; }
.cpk-exp { right: 14px; }

/* the front of the pocket: leather, a lit lip, grain, and the stitch */
/* (an svg in a page takes the pointer over its whole box: only the leather itself may, so the cards above the lip stay reachable) */
.cpk-front { position: absolute; left: 0; top: 0; display: block; overflow: visible; pointer-events: none; filter: drop-shadow(0 -4px 6px rgba(0,0,0,.3)); }
.cpk-hide { fill: var(--cpk-leather); pointer-events: auto; }
.cpk-lip { fill: none; stroke: color-mix(in srgb, var(--cpk-leather) 74%, #fff); stroke-width: 1.2; }
.cpk-stitch { fill: none; stroke: var(--cpk-thread); stroke-width: 1.15; stroke-dasharray: 4.6 3.6; stroke-linecap: round; }

/* the balance: every figure is a strip of two (an asterisk, then the figure) seen through a one-line window */
.cpk-amount { position: absolute; left: 0; right: 0; top: 116px; display: flex; justify-content: center; gap: 1px; height: 30px; color: var(--cpk-ink); font-size: 25px; font-weight: 500; line-height: 30px; font-variant-numeric: tabular-nums; pointer-events: none; }
/* hidden, every slot is as wide as an asterisk; shown, as wide as its figure (a comma takes less) */
.cpk-slot { position: relative; display: block; width: 21px; height: 30px; overflow: hidden; transition: width 460ms var(--cpk-out); }
.cpk-slot[data-shown="true"] { width: 16.5px; }
.cpk-slot[data-shown="true"][data-thin] { width: 8px; }
.cpk-strip { position: absolute; left: 50%; top: 0; width: 22px; margin-left: -11px; display: block; transition: transform 520ms var(--cpk-spring); }
.cpk-strip[data-shown="true"] { transform: translate3d(0, -30px, 0); }
.cpk-strip > span { display: grid; place-items: center; height: 30px; }
.cpk-strip svg { fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; }
.cpk-strip[data-shown="true"] > span:last-child { color: color-mix(in srgb, var(--cpk-leather) 12%, #fff); }
.cpk-label { position: absolute; left: 0; right: 0; top: 153px; text-align: center; font-size: 14.5px; line-height: 18px; color: var(--cpk-ink); opacity: .82; pointer-events: none; }
.cpk-root .cpk-eye { position: absolute; left: 50%; top: 174px; width: 44px; height: 44px; margin-left: -22px; display: grid; place-items: center; border-radius: 50%; color: var(--cpk-thread);
  transition: color 200ms, transform 380ms var(--cpk-spring), background-color 200ms; }
.cpk-eye svg { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.cpk-eye circle { transform-origin: 12px 12px; transform: scale(.55); transition: transform 420ms var(--cpk-spring); }
.cpk-slash { stroke-dasharray: 21; stroke-dashoffset: 0; transition: stroke-dashoffset 320ms var(--cpk-out); }
.cpk-eye[aria-pressed="true"] { color: var(--cpk-ink); }
.cpk-eye[aria-pressed="true"] circle { transform: none; }
.cpk-eye[aria-pressed="true"] .cpk-slash { stroke-dashoffset: 21; }
.cpk-root .cpk-eye:hover { color: var(--cpk-ink); background: rgba(255,255,255,.06); }
.cpk-eye:active { transform: scale(.88); transition-duration: 90ms; }
.cpk-eye:focus-visible { outline: 2px solid var(--cpk-ink); outline-offset: 0; }

@media (prefers-reduced-motion: reduce) {
  .cpk-face { animation: none !important; }
  .cpk-root .cpk-card, .cpk-strip, .cpk-slot, .cpk-eye, .cpk-eye circle, .cpk-slash { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
