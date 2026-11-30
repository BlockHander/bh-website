"use client";
// Construct Design · wallet-widget. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=wallet-widget

/**
 * WALLET WIDGET
 *
 * A wallet as a square of dark glass. Two cards stand behind a black sheet
 * that carries the balance, set in dots. Drag the sheet down (or press its
 * grabber) and the cards rise and fan out, with their names and numbers; let
 * go past halfway and it stays open, otherwise it springs back. Tap the card
 * behind and it climbs over the other one to the front. The round plus tops
 * the wallet up: the dots of the balance travel to the new amount. Left
 * alone, the sheet dips now and then to show the cards.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <WalletWidget balance={2430} cards={[{ name: "Everyday", last4: "8790" }, { name: "Travel", last4: "6503" }]} />
 *
 * Props
 *   balance    the amount on the sheet                             2430
 *   currency   the sign in front                                   "€"  ("€" | "$" | "£")
 *   title      the line over the amount                            "Your wallet"
 *   caption    the small line under it                             "Total balance"
 *   cards      two cards: a name and the last four digits          Everyday 8790, Travel 6503
 *   topUp      what the plus adds                                  50
 *   onOpen     called with true/false when the sheet opens or closes
 *   onFront    called with the index of the card that came to the front
 *   sound      a soft knock as the sheet lands, ticks for the rest true
 *   autoplay   dips and opens by itself while nobody is on it;
 *              set false in your app                               true
 *
 * Keyboard: Tab to the grabber, Enter or Space opens and closes, the down and
 * up arrows do the same. Tab on to the cards (Enter brings one to the front)
 * and to the plus.
 * Reduced motion: everything changes place at once, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Card = { name: string; last4: string };
type Props = {
  balance?: number;
  currency?: "€" | "$" | "£";
  title?: string;
  caption?: string;
  cards?: Card[];
  topUp?: number;
  onOpen?: (open: boolean) => void;
  onFront?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const CARDS: Card[] = [
  { name: "Everyday", last4: "8790" },
  { name: "Travel", last4: "6503" },
];
const TRAVEL = 88; // px the sheet moves between closed and open

/* ------------------------------------------------------------------- font
   Seven rows per glyph, "1" is a lit dot. Figures are five dots wide, the
   comma two, the point one. Add a glyph by adding seven rows. */
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["01110", "10001", "00001", "00110", "00001", "10001", "01110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  "€": ["00111", "01000", "11110", "01000", "11110", "01000", "00111"],
  $: ["00100", "01111", "10100", "01110", "00101", "11110", "00100"],
  "£": ["00110", "01001", "01000", "11110", "01000", "01000", "11111"],
  ",": ["00", "00", "00", "00", "00", "01", "10"],
  ".": ["0", "0", "0", "0", "0", "0", "1"],
  " ": ["00", "00", "00", "00", "00", "00", "00"],
};

type Dot = { id: number; c: number; r: number; d: number; fresh?: boolean; out?: boolean };

/** Where the lit dots of a text sit, in grid steps, and how many columns it takes. */
function layout(text: string) {
  const pts: [number, number][] = [];
  let x = 0;
  for (const ch of text) {
    const g = FONT[ch] ?? FONT[" "];
    const w = g[0].length;
    for (let r = 0; r < 7; r++) for (let c = 0; c < w; c++) if (g[r][c] === "1") pts.push([x + c, r]);
    x += w + 1;
  }
  return { pts, cols: Math.max(0, x - 1) };
}

/** Move the dots that are lit now to the places the new text needs: the ones already in place stay,
    the rest go to the nearest free place; what is left over drops out, what is missing falls in. */
function settle(prev: Dot[], pts: [number, number][], seq: { current: number }): Dot[] {
  const free = prev.filter((d) => !d.out);
  const used = free.map(() => false);
  const want = pts.map(() => -1);
  pts.forEach(([c, r], k) => {
    const i = free.findIndex((d, j) => !used[j] && d.c === c && d.r === r);
    if (i >= 0) {
      used[i] = true;
      want[k] = i;
    }
  });
  const next: Dot[] = [];
  pts.forEach(([c, r], k) => {
    let i = want[k];
    if (i < 0) {
      let best = 1e9;
      free.forEach((d, j) => {
        if (used[j]) return;
        const far = (d.c - c) * (d.c - c) + (d.r - r) * (d.r - r);
        if (far < best) {
          best = far;
          i = j;
        }
      });
      if (i >= 0) used[i] = true;
    }
    const d = c * 9 + r * 5;
    next.push(i >= 0 ? { id: free[i].id, c, r, d: free[i].c === c && free[i].r === r ? 0 : d } : { id: seq.current++, c, r, d, fresh: true });
  });
  free.forEach((d, j) => !used[j] && next.push({ ...d, d: d.c * 5, out: true }));
  prev.forEach((d) => d.out && next.push(d));
  return next;
}

/** The lit dots of `text`, kept as the same elements from one text to the next so that they can travel. */
function useDots(text: string) {
  const seq = useRef(0);
  const [dots, setDots] = useState<Dot[]>(() => layout(text).pts.map(([c, r]) => ({ id: seq.current++, c, r, d: 0 })));
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setDots((prev) => settle(prev, layout(text).pts, seq));
    const t = setTimeout(() => setDots((prev) => prev.filter((d) => !d.out)), 700);
    return () => clearTimeout(t);
  }, [text]);
  return dots;
}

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

const money = (n: number, currency: string) => currency + Math.round(n).toLocaleString("en-US");

export default function WalletWidget({
  balance = 2430,
  currency = "€",
  title = "Your wallet",
  caption = "Total balance",
  cards = CARDS,
  topUp = 50,
  onOpen,
  onFront,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const pair = [cards[0] ?? CARDS[0], cards[1] ?? CARDS[1]];
  const [open, setOpen] = useState(false);
  const [dip, setDip] = useState(0); // how far the sheet is dipped by itself, 0 to 1
  const [front, setFront] = useState(1); // which card stands in front
  const [lift, setLift] = useState(-1); // the card climbing over the other one
  const [added, setAdded] = useState(0);
  const [note, setNote] = useState(false);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const touched = useRef(-1e9);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const drag = useRef<{ y: number; from: number; t: number; v: number; moved: boolean; grab: boolean } | null>(null);
  const text = money(balance + added, currency);
  const dots = useDots(text);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const pending = timers.current;
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      pending.forEach(clearTimeout);
    };
  }, []);
  const later = (fn: () => void, ms: number) => void timers.current.push(setTimeout(fn, ms));

  const turn = useCallback(
    (next: boolean, quiet = false) => {
      setDip(0);
      setOpen(next);
      if (quiet) return;
      onOpen?.(next);
      blip(next ? [{ f: 190, to: 120, d: 0.05, g: 0.05 }] : [{ f: 150, to: 210, d: 0.045, g: 0.045 }]);
    },
    [blip, onOpen],
  );

  // The card behind climbs up first, then comes down in front of the other one.
  const bring = useCallback(
    (i: number, quiet = false) => {
      if (i === front || lift >= 0) return;
      setLift(i);
      later(
        () => {
          setFront(i);
          setLift(-1);
        },
        calm ? 0 : 230,
      );
      if (quiet) return;
      onFront?.(i);
      blip([
        { f: 880, d: 0.02, g: 0.03 },
        { f: 1320, d: 0.025, g: 0.03, at: 0.21 },
      ]);
    },
    [blip, calm, front, lift, onFront],
  );

  // The plus tops the wallet up. It goes back to the first amount after a few quiet seconds,
  // so the next visitor starts from the same place: delete the second timer in your app.
  const resetAt = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const add = useCallback(
    (quiet = false) => {
      setAdded((a) => a + topUp);
      setNote(true);
      clearTimeout(resetAt.current);
      resetAt.current = setTimeout(() => setNote(false), 1700);
      later(() => performance.now() - touched.current > 5800 && setAdded(0), 6000);
      if (!quiet) blip([0, 1, 2, 3].map((i) => ({ f: 1300 + i * 190, d: 0.016, g: 0.024, at: i * 0.045 })));
    },
    [blip, topUp],
  );
  useEffect(() => () => clearTimeout(resetAt.current), []);

  // Left alone: a dip, then a full look at the cards with a swap, then a top-up. Silent; waits six seconds after any touch.
  const beat = useRef(0);
  const selfOpen = useRef(false); // the sheet is open because the self-play opened it
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const mine: ReturnType<typeof setTimeout>[] = [];
    const free = () => performance.now() - touched.current >= 6000 && !drag.current;
    const play = () => {
      if (!free()) return;
      const k = beat.current++ % 3;
      if (k === 0) {
        setDip(0.34);
        mine.push(setTimeout(() => setDip(0), 1150));
      } else if (k === 1) {
        turn(true, true);
        selfOpen.current = true;
        mine.push(setTimeout(() => free() && setLift((l) => (l < 0 ? -2 : l)), 1000)); // -2: ask for a swap (see the effect below)
        mine.push(setTimeout(() => {
          if (!free()) return;
          turn(false, true);
          selfOpen.current = false;
        }, 2700));
      } else add(true);
    };
    mine.push(setTimeout(play, 1500));
    const id = setInterval(play, 4400);
    return () => {
      clearInterval(id);
      mine.forEach(clearTimeout);
    };
  }, [autoplay, live, calm, turn, add]);
  // Switched off mid-play: what the self-play opened or dipped goes back to rest.
  useEffect(() => {
    if (autoplay) return;
    setDip(0);
    if (!selfOpen.current) return;
    selfOpen.current = false;
    turn(false, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  /* a new sign or top-up is shown at once: the sheet comes down over the balance (silently) and the
     self-play waits a moment; a new top-up also adds itself once, so the dots travel by it */
  const reveal = (topped: boolean) => {
    if (open) turn(false, true);
    selfOpen.current = false;
    setDip(0);
    touched.current = performance.now() - 3400;
    if (topped && !calm) add(true);
  };
  const shown = useRef({ currency, topUp });
  useEffect(() => {
    if (shown.current.currency === currency) return;
    shown.current.currency = currency;
    reveal(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);
  useEffect(() => {
    if (shown.current.topUp === topUp) return;
    shown.current.topUp = topUp;
    reveal(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topUp]);

  useEffect(() => {
    if (lift !== -2) return;
    setLift(-1);
    bring(front === 0 ? 1 : 0, true);
  }, [lift, front, bring]);

  /* ---- the drag: the sheet follows the finger through one number, 0 closed to 1 open */
  const setP = (p: number | null) => {
    const el = root.current;
    if (!el) return;
    if (p === null) el.style.removeProperty("--wwg-drag");
    else el.style.setProperty("--wwg-drag", p.toFixed(4));
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const on = e.target as HTMLElement;
    if (on.closest(".wwg-plus")) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, from: open ? 1 : dip, t: performance.now(), v: 0, moved: false, grab: !!on.closest(".wwg-grab") };
    setDip(0);
    setP(drag.current.from);
    root.current?.setAttribute("data-drag", "true");
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const raw = d.from + (e.clientY - d.y) / TRAVEL;
    const p = raw < 0 ? raw * 0.25 : raw > 1 ? 1 + (raw - 1) * 0.25 : raw; // a rubber band past both ends
    const now = performance.now();
    const el = root.current;
    const was = el ? parseFloat(el.style.getPropertyValue("--wwg-drag") || "0") : 0;
    d.v = (p - was) / Math.max(1, now - d.t);
    d.t = now;
    if (Math.abs(e.clientY - d.y) > 3) d.moved = true;
    setP(p);
  };
  const up = () => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = root.current;
    const p = el ? parseFloat(el.style.getPropertyValue("--wwg-drag") || "0") : 0;
    el?.removeAttribute("data-drag");
    setP(null);
    if (!d.moved) {
      if (d.grab) turn(!open); // a tap on the grabber
      return;
    }
    const v = performance.now() - d.t > 90 ? 0 : d.v; // a hand that stopped before letting go is not a flick
    const next = v > 0.0012 ? true : v < -0.0012 ? false : p > 0.5;
    if (next !== open) turn(next);
    else setOpen(next);
  };

  const keys = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) turn(true);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (open) turn(false);
    }
  };

  return (
    <div
      ref={root}
      className="wwg-root"
      data-live={live}
      data-open={open}
      style={{ "--wwg-p": open ? 1 : dip } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <span className="wwg-smoke" aria-hidden />
      <div className="wwg-case">
        <div className="wwg-face">
          {pair.map((c, i) => (
            <button
              key={i}
              type="button"
              className={`wwg-card wwg-mesh-${i}`}
              data-slot={i === front ? "front" : "back"}
              data-lift={lift === i || undefined}
              aria-label={i === front ? `${c.name} card ending ${c.last4}, in front` : `${c.name} card ending ${c.last4}. Bring to the front`}
              onClick={() => bring(i)}
            >
              <span className="wwg-grain" aria-hidden />
              <span className="wwg-pan">
                <svg viewBox="0 0 20 14" width="18" height="13" aria-hidden>
                  <rect x=".75" y=".75" width="18.5" height="12.5" rx="3.2" />
                  <path d="M3.6 9.6h4.2M.75 5h18.5" />
                </svg>
                <span>···· {c.last4}</span>
              </span>
              <span className="wwg-more" aria-hidden>
                <span>{c.name}</span>
                <span>09/29</span>
              </span>
            </button>
          ))}
          <div className="wwg-sheet" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <span className="wwg-pull" aria-hidden />
            <button type="button" className="wwg-grab" aria-expanded={open} aria-label={open ? "Hide the cards" : "Show the cards"} onClick={(e) => e.detail === 0 && turn(!open)} onKeyDown={keys}>
              <i />
            </button>
            <button type="button" className="wwg-plus" aria-label={`Top up ${currency}${topUp}`} onClick={() => add()}>
              <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden>
                <path d="M8 2.5v11M2.5 8h11" />
              </svg>
            </button>
            <p className="wwg-title">
              <svg viewBox="0 0 20 18" width="19" height="17" aria-hidden>
                <path d="M3.4 3.2h10.9a2.2 2.2 0 0 1 2.2 2.2v.3M3.4 3.2A2.4 2.4 0 0 0 1 5.6v8.2a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8.7a3 3 0 0 0-3-3H3.4A2.4 2.4 0 0 1 1 5.6" />
                <circle cx="14.4" cy="11.2" r="1.25" />
              </svg>
              <span>{title}</span>
            </p>
            <p className="wwg-amount" aria-label={text}>
              <span className="wwg-dots" aria-hidden>
                {dots.map((d) => (
                  <i key={d.id} className="wwg-dot" data-out={d.out || undefined} style={{ "--c": d.c, "--r": d.r, "--d": `${d.d}ms` } as CSSProperties}>
                    <b data-fresh={d.fresh || undefined} />
                  </i>
                ))}
              </span>
            </p>
            <p className="wwg-caption" aria-live="polite">
              <span data-on={!note}>{caption}</span>
              <span data-on={note}>
                Topped up {currency}
                {topUp}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const css = `
.wwg-root {
  --wwg-p: 0; --wwg-pp: var(--wwg-drag, var(--wwg-p)); --wwg-dot: 3.7px;
  --wwg-spring: cubic-bezier(.3,1.4,.5,1); --wwg-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 276px; height: 276px; color: #fff; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.wwg-root p { margin: 0; padding: 0; }
.wwg-root[data-live="false"] * { animation-play-state: paused !important; }
.wwg-root button { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }

/* the smoke the widget stands in, and the dark glass case */
.wwg-smoke { position: absolute; left: -34px; right: -34px; top: 6px; bottom: -44px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, rgba(16,18,22,.72), rgba(16,18,22,.36) 55%, transparent); filter: blur(18px); }
.wwg-case { position: absolute; inset: 0; padding: 13px; border-radius: 54px;
  background: linear-gradient(155deg, #45484e 0%, #25272b 30%, #16171a 62%, #1d1f23 100%);
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.26), inset 0 0 0 1px rgba(255,255,255,.07), inset 0 -1px 0 rgba(0,0,0,.5), 0 34px 50px -26px rgba(0,0,0,.6), 0 2px 5px rgba(0,0,0,.3); }
.wwg-face { position: relative; width: 250px; height: 250px; border-radius: 41px; overflow: hidden; background: #08090a; isolation: isolate; clip-path: inset(0 round 41px);
  box-shadow: 0 0 0 1px rgba(0,0,0,.6); }

/* the two cards: one drawing, two places. Opening the sheet (--wwg-pp) lifts and fans them. */
.wwg-card { position: absolute; left: 9px; top: 0; width: 232px; height: 146px; border-radius: 28px; overflow: hidden; display: block; text-align: left;
  transform-origin: 50% 0; transition: transform 560ms var(--wwg-spring), filter 400ms; will-change: transform; }
.wwg-root .wwg-card { cursor: pointer; }
.wwg-card[data-slot="back"] { z-index: 1; filter: brightness(.94);
  transform: translate3d(calc(var(--wwg-pp) * -9px), calc(9px - var(--wwg-pp) * 2px), 0) rotate(calc(var(--wwg-pp) * -5deg)) scale(.885); }
.wwg-card[data-slot="front"] { z-index: 2;
  transform: translate3d(calc(var(--wwg-pp) * 7px), calc(44px - var(--wwg-pp) * 12px), 0) rotate(calc(var(--wwg-pp) * 3.5deg)); }
.wwg-card[data-lift] { transition-duration: 230ms; transition-timing-function: var(--wwg-out);
  transform: translate3d(0, -64px, 0) rotate(-2deg) scale(.93); }
.wwg-root[data-drag] .wwg-card, .wwg-root[data-drag] .wwg-sheet, .wwg-root[data-drag] .wwg-title, .wwg-root[data-drag] .wwg-more { transition-duration: 0ms; }
.wwg-card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1.5px 0 rgba(255,255,255,.4); pointer-events: none; }
.wwg-card:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
.wwg-root .wwg-mesh-0 { background:
  radial-gradient(90% 120% at 12% 18%, #ffd3bd 0%, rgba(255,211,189,0) 58%),
  radial-gradient(70% 110% at 46% 8%, #f58fbb 0%, rgba(245,143,187,0) 62%),
  radial-gradient(80% 130% at 92% 30%, #2f6dff 0%, rgba(47,109,255,0) 64%),
  linear-gradient(120deg, #f6b7a8, #b48ae0 48%, #4f8bff); }
.wwg-root .wwg-mesh-1 { background:
  radial-gradient(70% 120% at 8% 30%, #16231f 0%, rgba(22,35,31,0) 62%),
  radial-gradient(70% 100% at 46% 20%, #9db3a4 0%, rgba(157,179,164,0) 64%),
  radial-gradient(80% 130% at 96% 20%, #ffd9b3 0%, rgba(255,217,179,0) 62%),
  linear-gradient(110deg, #33473f, #a9b5a3 50%, #f3cfae); }
.wwg-grain { position: absolute; inset: 0; opacity: .32; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }
.wwg-pan { position: absolute; left: 0; right: 0; top: 13px; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13.5px; font-weight: 600; letter-spacing: .02em; font-variant-numeric: tabular-nums; text-shadow: 0 1px 8px rgba(0,0,0,.25); }
.wwg-pan svg { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }
.wwg-more { position: absolute; left: 20px; right: 20px; top: 92px; display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; text-shadow: 0 1px 8px rgba(0,0,0,.25);
  opacity: var(--wwg-pp); transition: opacity 300ms; }

/* the sheet: moved by the same number */
.wwg-sheet { position: absolute; left: 0; top: 92px; width: 250px; height: 260px; z-index: 3; border-radius: 36px 36px 0 0; touch-action: pan-y; cursor: grab;
  background: linear-gradient(180deg, #1b1c1f 0%, #111214 34%, #0b0c0d 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.1), 0 -14px 30px rgba(0,0,0,.42);
  transform: translate3d(0, calc(var(--wwg-pp) * ${TRAVEL}px), 0); transition: transform 560ms var(--wwg-spring); will-change: transform; }
.wwg-root[data-drag] .wwg-sheet { cursor: grabbing; }
/* a finger pulls the sheet by its top strip; lower down it scrolls the page as usual (a mouse drags it anywhere) */
.wwg-pull { position: absolute; left: 0; right: 66px; top: 0; height: 58px; touch-action: none; }
/* (the button reset above is .wwg-root button, so these carry the root too) */
.wwg-root .wwg-grab { position: absolute; left: 50%; top: 0; width: 120px; height: 26px; margin-left: -60px; display: grid; place-items: start center; border-radius: 12px; touch-action: none; cursor: inherit; }
.wwg-grab i { display: block; width: 40px; height: 4px; margin-top: 9px; border-radius: 2px; background: rgba(255,255,255,.24); transition: background-color 200ms, width 300ms var(--wwg-spring); }
.wwg-grab:hover i, .wwg-root[data-drag] .wwg-grab i { background: rgba(255,255,255,.5); width: 48px; }
.wwg-grab:focus-visible { outline: 2px solid #fff; outline-offset: -3px; }
.wwg-root .wwg-plus { position: absolute; right: 13px; top: 13px; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%;
  background: rgba(255,255,255,.075); box-shadow: inset 0 0 0 1px rgba(255,255,255,.05), inset 0 1px 0 rgba(255,255,255,.1);
  transition: transform 380ms var(--wwg-spring), background-color 200ms; }
.wwg-plus svg { fill: none; stroke: #fff; stroke-width: 1.5; stroke-linecap: round; transition: transform 420ms var(--wwg-spring); }
.wwg-root .wwg-plus:hover { background: rgba(255,255,255,.12); }
.wwg-plus:active { transform: scale(.9); transition-duration: 90ms; }
.wwg-plus:active svg { transform: rotate(90deg); }
.wwg-plus:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.wwg-title { position: absolute; left: 26px; top: 60px; display: flex; align-items: center; gap: 10px; font-size: 16px; line-height: 20px; letter-spacing: -.005em; pointer-events: none;
  transform: translate3d(0, calc(var(--wwg-pp) * -33px), 0); transition: transform 560ms var(--wwg-spring); }
.wwg-title svg { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.wwg-title circle { fill: currentColor; stroke: none; }
.wwg-amount { position: absolute; left: 26px; top: 92px; pointer-events: none; }
.wwg-caption { position: absolute; left: 26px; top: 127px; height: 16px; font-size: 12.5px; line-height: 16px; color: #8b8d92; pointer-events: none; }
.wwg-caption span { position: absolute; left: 0; top: 0; white-space: nowrap; opacity: 0; transform: translate3d(0, 5px, 0); transition: opacity 260ms, transform 420ms var(--wwg-out); }
.wwg-caption span[data-on="true"] { opacity: 1; transform: none; }
.wwg-caption span:last-child { color: #c9f5a3; }

/* the amount in dots: a lit dot is moved by its column and its row; changing them is the travel */
.wwg-dots { position: relative; display: block; width: calc(var(--wwg-dot) * 60); height: calc(var(--wwg-dot) * 7); }
.wwg-dot { position: absolute; left: 0; top: 0; display: block; width: var(--wwg-dot); height: var(--wwg-dot);
  transform: translate3d(calc(var(--c) * var(--wwg-dot)), calc(var(--r) * var(--wwg-dot)), 0);
  transition: transform 560ms var(--wwg-spring) var(--d, 0ms), opacity 300ms linear var(--d, 0ms); }
.wwg-dot b { position: absolute; inset: 0; margin: auto; width: calc(var(--wwg-dot) * .78); height: calc(var(--wwg-dot) * .78); border-radius: 50%; background: #fff; }
.wwg-dot b[data-fresh] { animation: wwg-in 520ms var(--wwg-spring) var(--d, 0ms) both; }
@keyframes wwg-in { from { opacity: 0; transform: translate3d(0, calc(var(--wwg-dot) * -3), 0) scale(.3); } to { opacity: 1; transform: none; } }
.wwg-dot[data-out] { opacity: 0; transform: translate3d(calc(var(--c) * var(--wwg-dot)), calc((var(--r) + 4) * var(--wwg-dot)), 0); transition: transform 460ms cubic-bezier(.5,0,.9,.4) var(--d, 0ms), opacity 360ms linear calc(var(--d, 0ms) + 100ms); }

@media (prefers-reduced-motion: reduce) {
  .wwg-card, .wwg-sheet, .wwg-title, .wwg-more, .wwg-plus, .wwg-plus svg, .wwg-caption span, .wwg-grab i { transition-duration: 1ms !important; }
  .wwg-dot, .wwg-dot[data-out] { transition: none; }
  .wwg-dot b[data-fresh] { animation: none; }
}
`;
