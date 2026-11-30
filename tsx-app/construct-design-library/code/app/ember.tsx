"use client";
// Construct Design · ember. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ember

/**
 * EMBER · iPhone app screen (Finance)
 *
 * The home screen of a payout wallet for freelancers. Black, with one point
 * of light: a big panel filled with a hot, grainy glow that never sits
 * still, and a frosted glass card floating over its corner.
 *
 *   the panel      a mesh of soft light drawn in CSS (five soft lobes on a
 *                  flat ground, drifting), the balance in its dark corner and
 *                  the card's name on its pale one
 *   the glass card carries a blurred copy of the glow behind it, so it frosts
 *                  the same in every browser. It leans toward the pointer
 *                  and the glow slides the other way. Tap it and the hidden
 *                  digits roll open, one after another; tap again to hide
 *   the two tiles  Request and Withdraw. Press one: it dips, its arrow shoots
 *                  off along its own direction and a new one comes in from
 *                  the opposite corner. Withdraw takes the money off the
 *                  balance, digit by digit
 *   the avatar     a spectral ring means something new came in. Press it: the
 *                  ring breaks into dashes and spins, then closes grey
 *   the rate       ticks by itself; tap it to turn the pair around
 *
 * Left alone, the screen plays itself (silently), and stops for six seconds
 * whenever someone touches it.
 *
 * One file, React only; Urbanist from Google Fonts; one picture (the face).
 *
 *   <Ember />
 *   <Ember tone="#2f6bff" name="Imani" />
 *
 * Props
 *   tone      the colour of the glow                         "#ff7a14"
 *   portrait  the face in the ring                           "/design/apps/ember/portrait.webp"
 *   blur      how thick the glass is, in px of blur          22
 *   sound     a tap on the tiles, ticks on the digits        true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab through the rate, the avatar, the card, the tiles and the
 * rows; Enter or Space presses each. Reduced motion: the glow and the card
 * hold still, digits change without rolling far, nothing plays by itself.
 * DEMO: a tile's confirmation and the withdrawn amount reset after two
 * seconds, and the ring lights again, so the next visitor can try. Remove
 * those timers in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  portrait?: string;
  blur?: number;
  sound?: boolean;
};

type Tile = "request" | "withdraw";
type Ring = "new" | "loading" | "seen";

const BALANCE = 8214.6;
const WITHDRAW = 1200;
const REQUEST = 640;
const NUMBER = "5300 2291 8046 4417";
const HIDDEN = 12; // digits kept behind dots until the card is tapped
const GLYPHS = ["•", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const SPECTRUM = "#ff3b30, #ff9500, #ffd60a, #30d158, #0a84ff, #5e5ce6, #ff3b30";

const cents = (n: number) => n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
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
        /* sound is a nicety; never let it break the screen */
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
    <span className={fixed ? "em-roll em-fixed" : "em-roll"} aria-hidden>
      {chars.map((c, i) => {
        if (c < "0" || c > "9")
          return (
            <span key={i} className={c === " " ? "em-cell em-gap" : "em-cell"}>
              {c}
            </span>
          );
        const at = nth[i] < masked ? 0 : +c + 1;
        return (
          <span key={i} className="em-cell em-num">
            <span className="em-size">{GLYPHS[at]}</span>
            <span className="em-strip" style={{ transform: `translateY(${(-at * 100) / GLYPHS.length}%)`, transitionDelay: `${nth[i] * step}ms` }}>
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

const ARROW: Record<Tile, string> = { request: "M7 7l10 10M17 9v8H9", withdraw: "M7 17 17 7M9 7h8v8" };
const ROWS: { label: string; note: string; d: string; turn?: boolean }[] = [
  { label: "Convert currency", note: "0.4%", d: "M4.5 11a7.5 7.5 0 0 1 13.2-4.6L19.5 8M19.5 4v4h-4M19.5 13a7.5 7.5 0 0 1-13.2 4.6L4.5 16M4.5 20v-4h4", turn: true },
  { label: "Pay another Ember", note: "Free", d: "M4 9h13M13.5 5.5 17 9l-3.5 3.5M20 15H7M10.5 11.5 7 15l3.5 3.5" },
  { label: "To a bank account", note: "1 day", d: "M4 10 12 5l8 5M6 10.5v6M10 10.5v6M14 10.5v6M18 10.5v6M4 19.5h16" },
  { label: "Send an invoice", note: "2 unpaid", d: "M7 4h10v16l-2.5-1.7L12 20l-2.5-1.7L7 20ZM10 9h4M10 12.5h4" },
];

export default function Ember({ tone = "#ff7a14", portrait = "/design/apps/ember/portrait.webp", blur = 22, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [shown, setShown] = useState(false); // the card number
  const [fly, setFly] = useState<Record<Tile, number>>({ request: 0, withdraw: 0 });
  const [done, setDone] = useState<Tile | null>(null);
  const [dip, setDip] = useState<Tile | null>(null);
  const [ring, setRing] = useState<Ring>("new");
  const [rate, setRate] = useState(1.0842);
  const [turned, setTurned] = useState(false); // USD / EUR instead of EUR / USD
  const touched = useRef(-1e9);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const later = useCallback((name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(fn, ms);
  }, []);
  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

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

  /* ---------------------------------------------------------- the things you can do */
  const press = useCallback(
    (which: Tile, quiet = false) => {
      setFly((f) => ({ ...f, [which]: f[which] + 1 }));
      setDone(which);
      if (quiet) {
        setDip(which);
        later("dip", 170, () => setDip(null));
      } else
        blip([
          { f: 180, to: 120, d: 0.03, g: 0.05, type: "triangle" },
          { f: which === "withdraw" ? 520 : 940, to: which === "withdraw" ? 1180 : 460, d: 0.06, g: 0.03, at: 0.03 },
        ]);
      later("done", 2100, () => setDone(null)); // DEMO: goes back by itself
    },
    [blip, later],
  );
  const peek = useCallback(
    (next: boolean, quiet = false) => {
      setShown(next);
      if (!quiet) blip(next ? [0, 1, 2, 3, 4, 5].map((i) => ({ f: 1500 + i * 90, d: 0.018, g: 0.022, at: i * 0.05 })) : [{ f: 700, to: 420, d: 0.05, g: 0.03 }]);
    },
    [blip],
  );
  const ringNow = useRef<Ring>("new");
  const see = useCallback(
    (quiet = false) => {
      if (ringNow.current !== "new") return;
      const to = (r: Ring) => setRing((ringNow.current = r));
      to("loading");
      if (!quiet) blip([{ f: 880, d: 0.03, g: 0.035 }]);
      later("ring", 1350, () => {
        to("seen");
        if (!quiet) blip([{ f: 1320, d: 0.05, g: 0.03 }, { f: 1760, d: 0.05, g: 0.025, at: 0.06 }]);
        later("ring", 2600, () => to("new")); // DEMO: something new comes in again
      });
    },
    [blip, later],
  );

  /* ---------------------------------------------------------- alive when nobody is there */
  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => setRate((r) => Math.max(1.0795, Math.min(1.0889, r + (Math.random() - 0.5) * 0.0011))), 2400);
    return () => clearInterval(id);
  }, [live]);
  useEffect(() => {
    if (!live || calm) return;
    let n = 0;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      const s = n++ % 4;
      if (s === 0) press("withdraw", true);
      else if (s === 1) {
        peek(true, true);
        later("peek", 2300, () => peek(false, true));
      } else if (s === 2) press("request", true);
      else see(true);
    };
    const first = setTimeout(play, 1500);
    const id = setInterval(play, 3600);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [live, calm, press, peek, see, later]);

  /* ---------------------------------------------------------- the card leans to the pointer */
  const lean = (e: RPointerEvent<HTMLDivElement>) => {
    const el = hero.current;
    if (!el || e.pointerType !== "mouse" || calm) return;
    const r = el.getBoundingClientRect();
    const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
    const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    el.style.setProperty("--em-tx", x.toFixed(3));
    el.style.setProperty("--em-ty", y.toFixed(3));
    el.dataset.held = "true";
  };
  const rest = () => {
    const el = hero.current;
    if (!el) return;
    el.style.setProperty("--em-tx", "0");
    el.style.setProperty("--em-ty", "0");
    el.dataset.held = "false";
  };

  const balance = cents(BALANCE - (done === "withdraw" ? WITHDRAW : 0));
  const [whole, part] = balance.split(".");
  const shownRate = (turned ? 1 / rate : rate).toFixed(4);

  return (
    <div
      ref={root}
      className="em-root"
      data-live={live}
      style={{ "--em-tone": tone, "--em-blur": `${blur}px` } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="em-head">
        <button
          type="button"
          className="em-rate"
          aria-label={`${turned ? "US dollar to euro" : "Euro to US dollar"} rate ${shownRate}. Turn the pair around`}
          onClick={() => {
            setTurned((t) => !t);
            blip([{ f: 620, to: 880, d: 0.04, g: 0.03 }]);
          }}
        >
          <span className="em-well em-coin" data-turned={turned}>
            <span>€</span>
            <span>$</span>
          </span>
          <span className="em-rate-text">
            <span className="em-rate-label">{turned ? "USD / EUR" : "EUR / USD"}</span>
            <span className="em-rate-fig">
              <Roll text={shownRate} />
            </span>
          </span>
        </button>

        {/* ---- the ring avatar (ring-avatar in the library) ---- */}
        <button
          type="button"
          className="em-ring"
          data-state={ring}
          aria-label={ring === "new" ? "Imani Okafor, 3 new payouts. Open" : ring === "loading" ? "Opening" : "Imani Okafor, all caught up"}
          onClick={() => see()}
        >
          <span className="em-ring-band" aria-hidden>
            <span className="em-ring-turn">
              <span className="em-ring-hue" />
            </span>
            <span className="em-ring-grey" />
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="em-ring-face" src={portrait} alt="" width={52} height={52} draggable={false} />
        </button>
      </header>

      {/* ---- the panel and its glass card (frost-card in the library) ---- */}
      <div ref={hero} className="em-hero" onPointerMove={lean} onPointerLeave={rest}>
        <div className="em-panel">
          <div className="em-mesh" aria-hidden>
            <i className="em-lobe em-deep" />
            <i className="em-lobe em-pale" />
            <i className="em-lobe em-hot" />
            <i className="em-lobe em-cream" />
            <i className="em-lobe em-smoke" />
          </div>
          <div className="em-grain" aria-hidden />
          <p className="em-avail">
            <span>Available</span>
            <span className="em-amount" aria-label={`${balance} euros`}>
              <span className="em-cur" aria-hidden>
                €
              </span>
              <Roll text={whole} step={24} />
              <span className="em-part">
                <Roll text={`.${part}`} />
              </span>
            </span>
          </p>
          <p className="em-about">
            <strong>Ember card</strong>
            <span>
              <span>Spend what you earn</span>
              <span>the day it lands.</span>
            </span>
          </p>
        </div>
        <div className="em-float">
          <button type="button" className="em-glass" aria-pressed={shown} aria-label={shown ? "Hide the card number" : "Show the card number"} onClick={() => peek(!shown)}>
            {/* the frost: a blurred copy of the panel, lined up with the real one behind the glass */}
            <span className="em-frost" aria-hidden>
              <span className="em-mesh">
                <i className="em-lobe em-deep" />
                <i className="em-lobe em-pale" />
                <i className="em-lobe em-hot" />
                <i className="em-lobe em-cream" />
                <i className="em-lobe em-smoke" />
              </span>
            </span>
            <span className="em-sheen" aria-hidden />
            <span className="em-brand">Ember</span>
            <svg className="em-chip" viewBox="0 0 30 24" width="30" height="24" aria-hidden>
              <rect x="1" y="1" width="28" height="22" rx="6" />
              <path d="M1 9h8.5M1 15h8.5M20.5 9H29M20.5 15H29M9.5 1v22M20.5 1v22" />
            </svg>
            <span className="em-pan">
              <Roll text={NUMBER} masked={shown ? 0 : HIDDEN} step={shown ? 34 : 14} fixed />
            </span>
          </button>
        </div>
      </div>

      {/* ---- the two tiles (action-tiles in the library) ---- */}
      <div className="em-tiles">
        {(["request", "withdraw"] as const).map((t) => (
          <button key={t} type="button" className="em-tile" data-done={done === t} data-dip={dip === t} onClick={() => press(t)}>
            <span className="em-tile-in">
              <span className="em-arrow" aria-hidden>
                <svg key={fly[t]} className={fly[t] ? "em-fly" : undefined} data-way={t} viewBox="0 0 24 24" width="30" height="30">
                  <path d={ARROW[t]} />
                </svg>
              </span>
              <span className="em-tile-label">{t === "request" ? "Request" : "Withdraw"}</span>
              <span className="em-tile-note" role="status">
                <span>
                  <b>€{t === "request" ? REQUEST : WITHDRAW.toLocaleString("en-US")}</b> {t === "request" ? "link copied" : "on its way"}
                </span>
              </span>
            </span>
          </button>
        ))}
      </div>

      <ul className="em-rows">
        {ROWS.map((r) => (
          <li key={r.label}>
            <button type="button" className="em-row" data-turn={r.turn ? "true" : undefined} onClick={() => blip([{ f: 420, to: 300, d: 0.03, g: 0.03, type: "triangle" }])}>
              <span className="em-well">
                <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
                  <path d={r.d} />
                </svg>
              </span>
              <span className="em-row-label">{r.label}</span>
              <span className="em-row-note">{r.note}</span>
            </button>
          </li>
        ))}
      </ul>

      <span className="em-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="em-status" aria-hidden>
      <span className="em-clock">9:41</span>
      <span className="em-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.400.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.900 3.2 6.100 2.3 8.5 2.3Z" />
          <path d="M8.5 5.900c1.400 0 2.700.5 3.700 1.400l1.200-1.200C12.100 4.800 10.400 4.100 8.5 4.100s-3.600.7-4.900 2l1.200 1.200c1-.9 2.300-1.400 3.700-1.400Z" />
          <path d="M8.5 9.400c.5 0 1 .2 1.300.5L8.5 11.300 7.200 9.900c.3-.3.8-.5 1.300-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.800" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.400" />
          <path d="M26 4.500v4c.8-.3 1.400-1.100 1.400-2s-.6-1.700-1.400-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Urbanist:wght@400;500;600;700&display=swap');

.em-root {
  --em-tone: #ff7a14; --em-blur: 22px;
  --em-ground: #000; --em-tile: #141414; --em-well: #171717; --em-dim: #8a8a8a;
  --em-spring: cubic-bezier(.3,1.4,.5,1); --em-out: cubic-bezier(.2,.8,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; background: var(--em-ground); color: #fff;
  font-family: "Urbanist", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.em-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.em-root button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.em-root p, .em-root ul { margin: 0; padding: 0; list-style: none; }
.em-root[data-live="false"] * { animation-play-state: paused !important; }

.em-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.em-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.em-sys { display: flex; gap: 6px; align-items: center; }
.em-sys svg { fill: currentColor; display: block; }
.em-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

/* digits */
.em-roll { display: inline-flex; }
.em-cell { position: relative; display: block; height: 1.2em; line-height: 1.2; white-space: pre; }
.em-num { clip-path: inset(0 -.5em); }
.em-size { display: block; visibility: hidden; }
.em-fixed .em-num { width: .62em; }
.em-fixed .em-size { display: none; }
.em-strip { position: absolute; left: -.5em; right: -.5em; top: 0; display: block; text-align: center; transition: transform 620ms var(--em-spring); will-change: transform; }
.em-strip > span { display: block; height: 1.2em; }

/* header */
.em-head { position: absolute; left: 16px; right: 16px; top: 62px; height: 52px; display: flex; align-items: center; justify-content: space-between; z-index: 3; }
.em-rate { display: flex; align-items: center; gap: 12px; border-radius: 18px; transition: transform 200ms var(--em-out); }
.em-rate:active { transform: scale(.97); }
.em-well { flex: none; display: grid; place-items: center; width: 48px; height: 48px; border-radius: 17px; background: var(--em-well); }
.em-well svg { fill: none; stroke: #fff; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; display: block; }
.em-coin { position: relative; overflow: hidden; font-size: 19px; font-weight: 500; }
.em-coin span { grid-area: 1 / 1; transition: transform 460ms var(--em-spring), opacity 200ms; }
.em-coin span:last-child { transform: translateY(130%) rotate(40deg); opacity: 0; }
.em-coin[data-turned="true"] span:first-child { transform: translateY(-130%) rotate(-40deg); opacity: 0; }
.em-coin[data-turned="true"] span:last-child { transform: none; opacity: 1; }
.em-rate-text { display: grid; gap: 1px; }
.em-rate-label { font-size: 12.5px; color: var(--em-dim); letter-spacing: .01em; }
.em-rate-fig { font-size: 17px; font-weight: 600; letter-spacing: .01em; }

/* ring avatar */
.em-ring { --em-ring: 52px; --em-band: 2.5px; position: relative; flex: none; width: var(--em-ring); height: var(--em-ring); border-radius: 36%; transition: transform 380ms var(--em-spring); }
.em-ring:active { transform: scale(.93); transition-duration: 90ms; }
.em-ring-band { position: absolute; inset: 0; border-radius: inherit; padding: var(--em-band); overflow: hidden;
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.em-ring-turn, .em-ring-hue, .em-ring-grey { position: absolute; inset: -30%; border-radius: 50%; }
.em-ring-turn { animation: em-turn 9s linear infinite; }
.em-ring-hue { inset: 0; background: conic-gradient(${SPECTRUM}); }
.em-ring[data-state="loading"] .em-ring-hue, .em-ring[data-state="seen"] .em-ring-hue {
  animation: em-turn .95s linear infinite;
  -webkit-mask: repeating-conic-gradient(#000 0 15deg, transparent 15deg 30deg); mask: repeating-conic-gradient(#000 0 15deg, transparent 15deg 30deg); }
.em-ring-grey { background: #3a3a3c; opacity: 0; transition: opacity 420ms ease; }
.em-ring[data-state="seen"] .em-ring-grey { opacity: 1; transition-duration: 260ms; }
.em-ring-face { position: absolute; inset: calc(var(--em-band) * 2.2); width: calc(100% - var(--em-band) * 4.4); height: calc(100% - var(--em-band) * 4.4); border-radius: 33%; object-fit: cover; display: block; background: #222; transition: filter 400ms ease, transform 380ms var(--em-spring); }
.em-ring[data-state="loading"] .em-ring-face { transform: scale(.94); }
.em-ring[data-state="seen"] .em-ring-face { filter: saturate(.7) brightness(.86); }
@keyframes em-turn { to { transform: rotate(360deg); } }

/* the panel */
.em-hero { --em-tx: 0; --em-ty: 0; position: absolute; left: 16px; top: 152px; width: 361px; height: 240px; z-index: 2; }
.em-panel { position: absolute; inset: 0; border-radius: 46px; overflow: hidden; background: var(--em-tone); isolation: isolate; }
.em-panel::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); pointer-events: none; }
.em-mesh { position: absolute; inset: 0; transform: translate3d(calc(var(--em-tx) * -14px), calc(var(--em-ty) * -10px), 0); transition: transform 500ms var(--em-out); }
.em-lobe { position: absolute; border-radius: 50%; will-change: transform; }
.em-deep { left: 196px; top: 96px; width: 300px; height: 300px; background: radial-gradient(closest-side, color-mix(in srgb, var(--em-tone) 62%, #300a00) 0 30%, transparent 100%); animation: em-drift-a 9s ease-in-out infinite alternate; }
.em-pale { left: 150px; top: -130px; width: 260px; height: 260px; background: radial-gradient(closest-side, color-mix(in srgb, var(--em-tone) 45%, #fff3d6) 0 25%, transparent 100%); animation: em-drift-b 10.5s ease-in-out infinite alternate; }
.em-hot { left: 196px; top: 10px; width: 210px; height: 210px; background: radial-gradient(closest-side, color-mix(in srgb, var(--em-tone) 80%, #ffd884) 0 16%, transparent 100%); animation: em-drift-e 7.5s ease-in-out infinite alternate; }
.em-cream { left: -150px; top: 44px; width: 400px; height: 400px; background: radial-gradient(closest-side, #fff8ef 0 46%, color-mix(in srgb, var(--em-tone) 18%, #fff3e4) 62%, transparent 100%); animation: em-drift-c 12s ease-in-out infinite alternate; }
.em-smoke { left: -260px; top: -250px; width: 560px; height: 420px; background: radial-gradient(closest-side, #050403 0 54%, rgba(5,4,3,.62) 74%, transparent 100%); animation: em-drift-d 15s ease-in-out infinite alternate; }
@keyframes em-drift-a { from { transform: translate3d(-6px, 10px, 0) scale(1); } to { transform: translate3d(-78px, -42px, 0) scale(1.2); } }
@keyframes em-drift-b { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(50px, 46px, 0) scale(1.26); } }
@keyframes em-drift-e { from { transform: translate3d(-34px, 30px, 0) scale(.9); } to { transform: translate3d(52px, 96px, 0) scale(1.25); } }
@keyframes em-drift-c { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(26px, -16px, 0) scale(1.06); } }
@keyframes em-drift-d { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(22px, 18px, 0) scale(1.08); } }
.em-grain { position: absolute; inset: 0; opacity: .5; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }
.em-avail { position: absolute; left: 28px; top: 26px; display: grid; gap: 2px; z-index: 1; }
.em-avail > span:first-child { font-size: 13px; color: rgba(255,255,255,.62); letter-spacing: .01em; }
.em-amount { display: flex; align-items: flex-end; font-size: 31px; font-weight: 600; letter-spacing: -.01em; line-height: 1.2; }
.em-cur { font-weight: 500; margin-right: 1px; }
.em-part { font-size: 17px; font-weight: 600; opacity: .62; padding-bottom: 3.5px; }
.em-about { position: absolute; left: 28px; bottom: 26px; display: grid; gap: 5px; color: #17110b; z-index: 1; }
.em-about strong { font-size: 23px; font-weight: 700; letter-spacing: -.012em; line-height: 1.1; }
.em-about > span { display: grid; font-size: 14.5px; line-height: 1.28; color: rgba(23,17,11,.6); }

/* the glass card */
.em-float { position: absolute; right: -8px; top: -26px; width: 206px; height: 130px; z-index: 2; animation: em-float 7s ease-in-out infinite alternate; }
.em-hero[data-held="true"] .em-float { animation-play-state: paused; }
@keyframes em-float { from { transform: translate3d(0, 0, 0) rotate(-.6deg); } to { transform: translate3d(-3px, 6px, 0) rotate(1.1deg); } }
.em-glass { position: relative; display: block; width: 100%; height: 100%; border-radius: 24px; overflow: hidden; color: #fff;
  background: #0b0a09;
  box-shadow: 0 22px 44px -22px rgba(0,0,0,.6);
  transform: perspective(640px) rotateX(calc(var(--em-ty) * -9deg)) rotateY(calc(var(--em-tx) * 11deg)) translate3d(calc(var(--em-tx) * 7px), calc(var(--em-ty) * 5px), 0);
  transition: transform 420ms var(--em-out); }
:where(.em-root) .em-glass:active { transition-duration: 110ms; transform: perspective(640px) rotateX(calc(var(--em-ty) * -9deg)) rotateY(calc(var(--em-tx) * 11deg)) scale(.975); }
.em-glass::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.24), inset 0 1px 0 rgba(255,255,255,.34); pointer-events: none; }
.em-frost { position: absolute; left: -163px; top: 26px; width: 361px; height: 240px; display: block; border-radius: 46px; overflow: hidden; background: var(--em-tone); filter: blur(var(--em-blur)) brightness(.9); transform: scale(1.05); transform-origin: 266px 39px; pointer-events: none; }
.em-frost .em-mesh { display: block; }
.em-sheen { position: absolute; inset: 0; pointer-events: none;
  background: linear-gradient(112deg, transparent 32%, rgba(255,255,255,.2) 48%, transparent 63%) no-repeat, linear-gradient(140deg, rgba(255,255,255,.27), rgba(255,255,255,.1) 55%, rgba(255,255,255,.17));
  background-size: 240% 100%, 100% 100%; background-position: calc(50% + var(--em-tx) * 42%) 0, 0 0; transition: background-position 420ms var(--em-out); }
.em-brand { position: absolute; right: 20px; top: 17px; font-size: 13.5px; font-weight: 600; letter-spacing: .01em; text-shadow: 0 1px 8px rgba(0,0,0,.22); }
.em-chip { position: absolute; left: 20px; top: 46px; fill: rgba(255,255,255,.1); stroke: rgba(255,255,255,.92); stroke-width: 1.3; }
.em-pan { position: absolute; left: 20px; bottom: 16px; font-size: 13.5px; font-weight: 600; letter-spacing: .09em; text-shadow: 0 1px 8px rgba(0,0,0,.22); }
.em-pan .em-gap { width: .62em; }
.em-pan .em-strip > span:first-child { transform: scale(1.5); }

/* the two tiles */
.em-tiles { position: absolute; left: 16px; right: 16px; top: 402px; display: grid; grid-template-columns: 1fr 1fr; gap: 9px; z-index: 1; }
.em-tile { position: relative; height: 136px; border-radius: 42px; background: var(--em-tile); transition: transform 420ms var(--em-spring), background-color 300ms; }
.em-tile:active, .em-tile[data-dip="true"] { transform: scale(.955); transition-duration: 100ms; background: #1b1b1b; }
.em-tile-in { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
.em-arrow { display: grid; place-items: center; width: 44px; height: 44px; overflow: hidden; border-radius: 50%; margin-bottom: 2px; }
.em-arrow svg { fill: none; stroke: #fff; stroke-width: 1.45; stroke-linecap: round; stroke-linejoin: round; display: block; }
.em-fly[data-way="withdraw"] { animation: em-fly-up 620ms both; }
.em-fly[data-way="request"] { animation: em-fly-down 620ms both; }
@keyframes em-fly-up {
  0% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.5,0,.9,.4); }
  38% { transform: translate(34px, -34px); }
  38.1% { transform: translate(-34px, 34px); animation-timing-function: cubic-bezier(.2,1.5,.4,1); }
  100% { transform: translate(0, 0); }
}
@keyframes em-fly-down {
  0% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.5,0,.9,.4); }
  38% { transform: translate(34px, 34px); }
  38.1% { transform: translate(-34px, -34px); animation-timing-function: cubic-bezier(.2,1.5,.4,1); }
  100% { transform: translate(0, 0); }
}
.em-tile-label { font-size: 20px; font-weight: 600; letter-spacing: -.005em; line-height: 1.2; }
.em-tile-note { display: grid; grid-template-rows: 0fr; opacity: 0; font-size: 13px; color: var(--em-dim); white-space: nowrap; transition: grid-template-rows 420ms var(--em-spring), opacity 220ms ease; }
.em-tile-note > span { overflow: hidden; min-height: 0; padding-top: 0; }
.em-tile-note b { font-weight: 600; color: var(--em-tone); }
.em-tile[data-done="true"] .em-tile-note { grid-template-rows: 1fr; opacity: 1; }
.em-tile[data-done="true"] .em-tile-note > span { padding-top: 3px; }

/* rows */
.em-rows { position: absolute; left: 16px; right: 16px; top: 554px; display: grid; z-index: 1; }
.em-row { display: flex; align-items: center; gap: 16px; width: 100%; height: 62px; border-radius: 20px; }
.em-row .em-well { transition: transform 380ms var(--em-spring), background-color 200ms; }
.em-row .em-well svg { transition: transform 520ms var(--em-spring); }
.em-row:active .em-well { transform: scale(.92); background: #222; transition-duration: 90ms; }
.em-row[data-turn="true"]:active .em-well svg { transform: rotate(180deg); }
.em-row-label { flex: 1; font-size: 18px; font-weight: 500; letter-spacing: -.003em; }
.em-row-note { font-size: 14.5px; color: #6f6f6f; padding-right: 6px; font-variant-numeric: tabular-nums; }

@media (prefers-reduced-motion: reduce) {
  .em-lobe, .em-float, .em-ring-turn { animation: none !important; }
  .em-strip { transition-duration: 1ms; transition-delay: 0ms !important; }
  .em-fly { animation-duration: 1ms !important; }
  .em-glass, .em-mesh, .em-tile, .em-ring { transition-duration: 1ms; }
}
`;
