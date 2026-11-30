"use client";
// Construct Design · dot-amount. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-amount

/**
 * DOT AMOUNT
 *
 * A balance set in dots, like the display on a card reader. The board is a
 * grid of dim dots; the lit ones spell the amount, five dots wide and seven
 * tall per figure. Press it and the next account comes up: the dots do not
 * blink, they travel. Each lit dot slides to the nearest place the new amount
 * needs, the spare ones drop off the board and missing ones fall in from
 * above, column after column. Left alone, it steps through the accounts.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DotAmount accounts={[{ label: "Everyday", value: 2430 }, { label: "Savings", value: 18906 }]} />
 *
 * Props
 *   accounts   the amounts it steps through, each with a name      four accounts
 *   tone       the colour of the lit dots                          "#f4f4f2"
 *   currency   the sign in front                                   "€"  ("€" | "$" | "£")
 *   caption    the small line under the board                      "Total balance"
 *   interval   ms between amounts when it plays by itself          3400
 *   onChange   called with the index of the account now showing
 *   sound      a few quiet ticks as the dots settle                true
 *   autoplay   steps through the accounts while nobody is on it;
 *              set false in your app                               true
 *
 * Keyboard: Tab to the board, Enter or Space for the next account, the left
 * and right arrows step back and forth.
 * Reduced motion: the dots change places at once and nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Account = { label: string; value: number };
type Props = {
  accounts?: Account[];
  tone?: string;
  currency?: "€" | "$" | "£";
  caption?: string;
  interval?: number;
  onChange?: (index: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const ACCOUNTS: Account[] = [
  { label: "Everyday", value: 2430 },
  { label: "Savings", value: 18906 },
  { label: "Travel pot", value: 764 },
  { label: "Joint account", value: 5120 },
];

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
function useDots(text: string, shift: number) {
  const seq = useRef(0);
  const [dots, setDots] = useState<Dot[]>(() => layout(text).pts.map(([c, r]) => ({ id: seq.current++, c: c + shift, r, d: 0 })));
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setDots((prev) => settle(prev, layout(text).pts.map(([c, r]) => [c + shift, r] as [number, number]), seq));
    const t = setTimeout(() => setDots((prev) => prev.filter((d) => !d.out)), 700);
    return () => clearTimeout(t);
  }, [text, shift]);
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

export default function DotAmount({
  accounts = ACCOUNTS,
  tone = "#f4f4f2",
  currency = "€",
  caption = "Total balance",
  interval = 3400,
  onChange,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const list = accounts.length ? accounts : ACCOUNTS;
  const [at, setAt] = useState(0);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const touched = useRef(-1e9);
  const now = list[at % list.length];
  const text = money(now.value, currency);

  // The board is as wide as the longest amount needs (41 columns at least), and the amount sits in its middle, on the grid.
  const widest = Math.max(...list.map((a) => layout(money(a.value, currency)).cols));
  const board = Math.max(41, widest + 2);
  const pitch = Math.min(9, 369 / board);
  const shift = Math.floor((board - layout(text).cols) / 2);
  const dots = useDots(text, shift);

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

  const go = useCallback(
    (step: number, quiet = false) => {
      setAt((i) => {
        const n = (((i + step) % list.length) + list.length) % list.length;
        if (!quiet) onChange?.(n);
        return n;
      });
      if (!quiet) blip([0, 1, 2, 3, 4, 5].map((i) => ({ f: 1900 - i * 130, d: 0.014, g: 0.02, at: i * 0.045 })));
    },
    [blip, list.length, onChange],
  );

  // Left alone: the next account, every few seconds. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm || list.length < 2) return;
    const id = setInterval(() => performance.now() - touched.current >= 6000 && go(1, true), Math.max(1600, interval));
    return () => clearInterval(id);
  }, [autoplay, live, calm, interval, list.length, go]);

  const keys = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <div
      ref={root}
      className="dam-root"
      data-live={live}
      style={{ "--dam-tone": tone, "--dam-p": `${pitch}px`, "--dam-cols": board } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <div className="dam-head">
        <span className="dam-name" key={at}>
          {now.label}
        </span>
        <span className="dam-pips" aria-hidden>
          {list.map((a, i) => (
            <i key={a.label + i} data-on={i === at % list.length} />
          ))}
        </span>
      </div>
      <button type="button" className="dam-board" onClick={() => go(1)} onKeyDown={keys} aria-label={`${caption}, ${now.label}: ${text}. Next account`}>
        <span className="dam-lit" aria-hidden>
          {dots.map((d) => (
            <i key={d.id} className="dam-dot" data-out={d.out || undefined} style={{ "--c": d.c, "--r": d.r, "--d": `${d.d}ms` } as CSSProperties}>
              <b data-fresh={d.fresh || undefined} />
            </i>
          ))}
        </span>
      </button>
      <div className="dam-foot">
        <span>{caption}</span>
        <span className="dam-of">
          {(at % list.length) + 1} of {list.length}
        </span>
      </div>
    </div>
  );
}

const css = `
.dam-root {
  --dam-tone: #f4f4f2; --dam-p: 9px; --dam-cols: 41;
  --dam-spring: cubic-bezier(.3,1.35,.5,1); --dam-out: cubic-bezier(.2,.8,.2,1);
  position: relative; display: grid; gap: 14px; width: calc(var(--dam-p) * var(--dam-cols)); color: #f4f4f2; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.dam-root[data-live="false"] * { animation-play-state: paused !important; }
.dam-head, .dam-foot { display: flex; align-items: center; justify-content: space-between; padding: 0 calc(var(--dam-p) * .2); font-size: 13.5px; line-height: 1.2; }
.dam-name { color: rgba(244,244,242,.92); animation: dam-name 420ms var(--dam-out) both; }
@keyframes dam-name { from { opacity: 0; transform: translate3d(0, 5px, 0); } to { opacity: 1; transform: none; } }
.dam-pips { display: flex; gap: 5px; }
.dam-pips i { display: block; width: 5px; height: 5px; border-radius: 50%; background: rgba(244,244,242,.2); transition: background-color 300ms, transform 420ms var(--dam-spring); }
.dam-pips i[data-on="true"] { background: var(--dam-tone); transform: scale(1.3); }
.dam-foot { color: rgba(244,244,242,.46); }
.dam-of { font-variant-numeric: tabular-nums; }

/* the board: eleven rows of dim dots (a repeating gradient), the amount on the seven in the middle */
.dam-board { position: relative; display: block; width: 100%; height: calc(var(--dam-p) * 11); margin: 0; padding: 0; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent;
  background-image: radial-gradient(circle at 50% 50%, rgba(244,244,242,.115) 0 calc(var(--dam-p) * .3), transparent calc(var(--dam-p) * .36));
  background-size: var(--dam-p) var(--dam-p);
  transition: transform 260ms var(--dam-spring); }
.dam-board:active { transform: scale(.985); transition-duration: 90ms; }
.dam-board:focus-visible { outline: 2px solid var(--dam-tone); outline-offset: 8px; }
.dam-lit { position: absolute; left: 0; top: calc(var(--dam-p) * 2); display: block; }

/* a lit dot is moved by two numbers, its column and its row; changing them is the travel */
.dam-dot { position: absolute; left: 0; top: 0; display: block; width: var(--dam-p); height: var(--dam-p);
  transform: translate3d(calc(var(--c) * var(--dam-p)), calc(var(--r) * var(--dam-p)), 0);
  transition: transform 560ms var(--dam-spring) var(--d, 0ms), opacity 300ms linear var(--d, 0ms); }
.dam-dot b { position: absolute; inset: 0; margin: auto; width: calc(var(--dam-p) * .74); height: calc(var(--dam-p) * .74); border-radius: 50%; background: var(--dam-tone);
  box-shadow: 0 0 calc(var(--dam-p) * .9) color-mix(in srgb, var(--dam-tone) 42%, transparent); }
.dam-dot b[data-fresh] { animation: dam-in 520ms var(--dam-spring) var(--d, 0ms) both; }
@keyframes dam-in { from { opacity: 0; transform: translate3d(0, calc(var(--dam-p) * -3), 0) scale(.3); } to { opacity: 1; transform: none; } }
.dam-dot[data-out] { opacity: 0; transform: translate3d(calc(var(--c) * var(--dam-p)), calc((var(--r) + 4) * var(--dam-p)), 0); transition: transform 460ms cubic-bezier(.5,0,.9,.4) var(--d, 0ms), opacity 360ms linear calc(var(--d, 0ms) + 100ms); }

@media (prefers-reduced-motion: reduce) {
  .dam-dot, .dam-dot[data-out] { transition: none; }
  .dam-dot b[data-fresh], .dam-name { animation: none; }
  .dam-board, .dam-pips i { transition: none; }
}
`;
