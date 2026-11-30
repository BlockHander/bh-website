"use client";
// Construct Design · week-bars. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=week-bars

/**
 * WEEK BARS
 *
 * A week of card spending as a square of glass over a hot, drifting glow.
 * The total sits on top in dots, the seven days stand below as bars in dim
 * tracks. Tap a day (or walk with the arrow keys): its bar stays bright, the
 * others step back, and the dots of the amount travel to that day's spend.
 * Tap it again for the whole week. The round arrow starts the week over: its
 * arrow flies off and the bars grow back one after another. Left alone, the
 * choice walks through the week.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <WeekBars available={8317.45} days={[{ label: "M", name: "Monday", spend: 182.4, payments: 4 }, …]} />
 *
 * Props
 *   days       seven days: a letter, a name, the spend, the payments   a week that adds up to 1,547.88
 *   available  the amount in the small line                            8317.45
 *   currency   the sign in front                                       "€"  ("€" | "$" | "£")
 *   title      the line at the top                                     "Cards balance"
 *   tone       the colour of the glow                                  "#ff4a1c"
 *   onSelect   called with the index of the day, or -1 for the week
 *   sound      a tick per day, a soft sweep for the arrow              true
 *   autoplay   walks through the week while nobody is on it;
 *              set false in your app                                   true
 *
 * Keyboard: Tab to a bar, the left and right arrows walk the days, Enter or
 * Space chooses, Escape goes back to the week. Tab on to the round arrow.
 * Reduced motion: the glow holds still, bars and dots change at once,
 * nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Day = { label: string; name: string; spend: number; payments: number };
type Props = {
  days?: Day[];
  available?: number;
  currency?: "€" | "$" | "£";
  title?: string;
  tone?: string;
  onSelect?: (day: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const DAYS: Day[] = [
  { label: "M", name: "Monday", spend: 182.4, payments: 4 },
  { label: "T", name: "Tuesday", spend: 236.15, payments: 6 },
  { label: "W", name: "Wednesday", spend: 148.9, payments: 3 },
  { label: "T", name: "Thursday", spend: 251.33, payments: 5 },
  { label: "F", name: "Friday", spend: 247.6, payments: 7 },
  { label: "S", name: "Saturday", spend: 368.5, payments: 9 },
  { label: "S", name: "Sunday", spend: 113, payments: 2 },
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

const money = (n: number, currency: string) => currency + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function WeekBars({ days = DAYS, available = 8317.45, currency = "€", title = "Cards balance", tone = "#ff4a1c", onSelect, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const week = days.length ? days : DAYS;
  const [day, setDay] = useState(-1); // -1 is the whole week
  const [grow, setGrow] = useState(0); // counts the times the bars grew back
  const [fly, setFly] = useState(false);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const touched = useRef(-1e9);
  const total = week.reduce((s, d) => s + d.spend, 0);
  const top = Math.max(...week.map((d) => d.spend), 1);
  const now = day >= 0 ? week[day] : null;
  const text = money(now ? now.spend : total, currency);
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
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  const pick = useCallback(
    (i: number, quiet = false) => {
      setDay(i);
      if (quiet) return;
      onSelect?.(i);
      blip(i < 0 ? [{ f: 520, to: 380, d: 0.04, g: 0.03 }] : [{ f: 900 + i * 70, d: 0.022, g: 0.032 }]);
    },
    [blip, onSelect],
  );

  // The round arrow: back to the whole week, and the bars grow again.
  const flyOff = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const again = useCallback(() => {
    setDay(-1);
    setGrow((g) => g + 1);
    setFly(true);
    clearTimeout(flyOff.current);
    flyOff.current = setTimeout(() => setFly(false), 520);
    onSelect?.(-1);
    blip([{ f: 420, to: 1100, d: 0.06, g: 0.03 }]);
  }, [blip, onSelect]);
  useEffect(() => () => clearTimeout(flyOff.current), []);

  // Left alone: Monday to Sunday, then the whole week for a moment. Silent; waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let rest = 0;
    const id = setInterval(() => {
      if (performance.now() - touched.current < 6000) return;
      setDay((d) => {
        if (d < 0 && rest < 1) {
          rest++;
          return d;
        }
        rest = 0;
        return d + 1 >= week.length ? -1 : d + 1;
      });
    }, 1500);
    return () => clearInterval(id);
  }, [autoplay, live, calm, week.length]);

  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (step) {
      e.preventDefault();
      const n = day < 0 ? (step > 0 ? 0 : week.length - 1) : (day + step + week.length) % week.length;
      pick(n);
      (e.currentTarget.children[n] as HTMLElement | undefined)?.focus();
    } else if (e.key === "Escape" && day >= 0) pick(-1);
  };

  return (
    <div
      ref={root}
      className="wkb-root"
      data-live={live}
      style={{ "--wkb-tone": tone } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <span className="wkb-smoke" aria-hidden />
      <div className="wkb-case">
        <div className="wkb-face">
          <div className="wkb-mesh" aria-hidden>
            <i className="wkb-lobe wkb-hot" />
            <i className="wkb-lobe wkb-pale" />
            <i className="wkb-lobe wkb-grey" />
            <i className="wkb-lobe wkb-deep" />
            <i className="wkb-lobe wkb-coal" />
          </div>
          <div className="wkb-grain" aria-hidden />
          <p className="wkb-title">
            <svg viewBox="0 0 20 14" width="19" height="13.5" aria-hidden>
              <rect x=".75" y=".75" width="18.5" height="12.5" rx="3.2" />
              <path d="M3.6 9.6h4.2M.75 5h18.5" />
            </svg>
            <span>{title}</span>
          </p>
          <button type="button" className="wkb-go" data-fly={fly} aria-label="Show the whole week again" onClick={again}>
            <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
              <path d="M4.2 11.8l7.6-7.6M5.6 4.2h6.2v6.2" />
            </svg>
          </button>
          <p className="wkb-amount" aria-live="polite" aria-label={now ? `${now.name}: ${text}` : `This week: ${text}`}>
            <span className="wkb-dots" aria-hidden>
              {dots.map((d) => (
                <i key={d.id} className="wkb-dot" data-out={d.out || undefined} style={{ "--c": d.c, "--r": d.r, "--d": `${d.d}ms` } as CSSProperties}>
                  <b data-fresh={d.fresh || undefined} />
                </i>
              ))}
            </span>
          </p>
          <p className="wkb-caption">
            <span data-on={!now}>{money(available, currency)} available</span>
            <span data-on={!!now}>{now ? `${now.name} · ${now.payments} payment${now.payments === 1 ? "" : "s"}` : "\u00a0"}</span>
          </p>
          <div className="wkb-bars" data-day={day >= 0} role="group" aria-label="Spending by day" onKeyDown={keys}>
            {week.map((d, i) => (
              <button key={i} type="button" className="wkb-bar" aria-pressed={i === day} aria-label={`${d.name}, ${money(d.spend, currency)}`} tabIndex={day < 0 ? (i === 0 ? 0 : -1) : i === day ? 0 : -1} onClick={() => pick(i === day ? -1 : i)}>
                <span className="wkb-track">
                  <i key={grow} style={{ height: `${Math.max(6, (d.spend / top) * 92)}%`, animationDelay: `${i * 55}ms` }} />
                </span>
                <span className="wkb-day">{d.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const css = `
.wkb-root {
  --wkb-tone: #ff4a1c; --wkb-dot: 3.7px;
  --wkb-spring: cubic-bezier(.3,1.4,.5,1); --wkb-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 276px; height: 276px; color: #fff; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.wkb-root p { margin: 0; padding: 0; }
.wkb-root[data-live="false"] * { animation-play-state: paused !important; }
.wkb-root button { margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; }

/* the smoke the widget stands in, and the dark glass case */
.wkb-smoke { position: absolute; left: -34px; right: -34px; top: 6px; bottom: -44px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, rgba(16,18,22,.72), rgba(16,18,22,.36) 55%, transparent); filter: blur(18px); }
.wkb-case { position: absolute; inset: 0; padding: 13px; border-radius: 54px;
  background: linear-gradient(155deg, #45484e 0%, #25272b 30%, #16171a 62%, #1d1f23 100%);
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.26), inset 0 0 0 1px rgba(255,255,255,.07), inset 0 -1px 0 rgba(0,0,0,.5), 0 34px 50px -26px rgba(0,0,0,.6), 0 2px 5px rgba(0,0,0,.3); }
.wkb-face { position: relative; width: 250px; height: 250px; border-radius: 41px; overflow: hidden; background: #8a7a70; isolation: isolate; clip-path: inset(0 round 41px);
  box-shadow: 0 0 0 1px rgba(0,0,0,.6); }
.wkb-face::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1.5px 0 rgba(255,255,255,.2); pointer-events: none; }

/* the hot ground: a warm grey and five soft lobes, each drifting on its own clock */
.wkb-mesh { position: absolute; inset: 0; filter: blur(6px); }
.wkb-lobe { position: absolute; border-radius: 50%; will-change: transform; }
.wkb-hot { left: -150px; top: -10px; width: 330px; height: 330px; background: radial-gradient(closest-side, var(--wkb-tone) 0 34%, transparent 100%); animation: wkb-a 9s ease-in-out infinite alternate; }
.wkb-pale { left: -120px; top: 120px; width: 240px; height: 240px; background: radial-gradient(closest-side, color-mix(in srgb, var(--wkb-tone) 70%, #ffc27a) 0 20%, transparent 100%); animation: wkb-b 11s ease-in-out infinite alternate; }
.wkb-grey { left: 110px; top: -70px; width: 260px; height: 260px; background: radial-gradient(closest-side, #a59a90 0 30%, transparent 100%); animation: wkb-c 12.5s ease-in-out infinite alternate; }
.wkb-deep { left: -90px; top: -150px; width: 290px; height: 250px; background: radial-gradient(closest-side, color-mix(in srgb, var(--wkb-tone) 52%, #3a0a05) 0 30%, transparent 100%); animation: wkb-d 10s ease-in-out infinite alternate; }
.wkb-coal { left: 60px; top: 110px; width: 300px; height: 280px; background: radial-gradient(closest-side, rgba(20,13,11,.9) 0 34%, transparent 100%); animation: wkb-e 13.5s ease-in-out infinite alternate; }
@keyframes wkb-a { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(34px, 26px, 0) scale(1.14); } }
@keyframes wkb-b { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(46px, -34px, 0) scale(1.2); } }
@keyframes wkb-c { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(-44px, 30px, 0) scale(1.12); } }
@keyframes wkb-d { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(40px, 24px, 0) scale(1.1); } }
@keyframes wkb-e { from { transform: translate3d(0, 0, 0) scale(1); } to { transform: translate3d(-38px, -22px, 0) scale(1.16); } }
.wkb-grain { position: absolute; inset: 0; opacity: .38; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

.wkb-title { position: absolute; left: 24px; top: 27px; display: flex; align-items: center; gap: 10px; font-size: 16px; line-height: 20px; letter-spacing: -.005em; text-shadow: 0 1px 10px rgba(60,10,0,.25); }
.wkb-title svg { fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; }
.wkb-root .wkb-go { position: absolute; right: 13px; top: 13px; width: 48px; height: 48px; display: grid; place-items: center; border-radius: 50%; overflow: hidden;
  background: rgba(255,255,255,.17); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.28);
  transition: transform 380ms var(--wkb-spring), background-color 200ms; }
.wkb-go svg { fill: none; stroke: #fff; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.wkb-root .wkb-go:hover { background: rgba(255,255,255,.26); }
.wkb-go:active { transform: scale(.9); transition-duration: 90ms; }
.wkb-go:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.wkb-go[data-fly="true"] svg { animation: wkb-fly 520ms var(--wkb-out); }
@keyframes wkb-fly { 0% { transform: none; } 45% { transform: translate3d(26px, -26px, 0); } 46% { transform: translate3d(-26px, 26px, 0); } 100% { transform: none; } }
.wkb-amount { position: absolute; left: 24px; top: 64px; }
.wkb-caption { position: absolute; left: 24px; top: 98px; height: 16px; font-size: 12.5px; line-height: 16px; color: rgba(255,255,255,.62); }
.wkb-caption span { position: absolute; left: 0; top: 0; white-space: nowrap; opacity: 0; transform: translate3d(0, 5px, 0); transition: opacity 260ms, transform 420ms var(--wkb-out); }
.wkb-caption span[data-on="true"] { opacity: 1; transform: none; }

/* the week: seven tracks, a bar in each. With a day chosen, the others step back. */
.wkb-bars { position: absolute; left: 24px; right: 24px; top: 130px; height: 100px; display: flex; justify-content: space-between; }
.wkb-root .wkb-bar { position: relative; width: 19px; height: 100px; display: block; border-radius: 6px; }
.wkb-bar::before { content: ""; position: absolute; inset: -4px -6px; } /* a wider place to tap */
.wkb-track { position: absolute; left: 0; right: 0; top: 0; height: 78px; display: block; border-radius: 6px; background: rgba(255,255,255,.15); overflow: hidden; transition: background-color 300ms; }
.wkb-track i { position: absolute; left: 0; right: 0; bottom: 0; display: block; border-radius: 5px; background: #fff; transform-origin: 50% 100%;
  animation: wkb-grow 620ms var(--wkb-spring) both; transition: opacity 320ms, transform 420ms var(--wkb-spring); }
@keyframes wkb-grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
.wkb-day { position: absolute; left: -6px; right: -6px; bottom: 0; display: block; text-align: center; font-size: 11.5px; line-height: 14px; font-weight: 500; color: rgba(255,255,255,.62); transition: color 300ms; }
.wkb-bars[data-day="true"] .wkb-bar[aria-pressed="false"] .wkb-track i { opacity: .4; transform: scaleY(.965); }
.wkb-bars[data-day="true"] .wkb-bar[aria-pressed="false"] .wkb-day { color: rgba(255,255,255,.4); }
.wkb-bar[aria-pressed="true"] .wkb-track { background: rgba(255,255,255,.24); }
.wkb-bar[aria-pressed="true"] .wkb-track i { transform: scaleY(1.035); }
.wkb-bar[aria-pressed="true"] .wkb-day { color: #fff; }
.wkb-bar:hover .wkb-track { background: rgba(255,255,255,.24); }
.wkb-bar:focus-visible { outline: none; }
.wkb-bar:focus-visible .wkb-track { outline: 2px solid #fff; outline-offset: 2px; }

/* the amount in dots: a lit dot is moved by its column and its row; changing them is the travel */
.wkb-dots { position: relative; display: block; width: calc(var(--wkb-dot) * 50); height: calc(var(--wkb-dot) * 7); filter: drop-shadow(0 1px 6px rgba(60,10,0,.22)); }
.wkb-dot { position: absolute; left: 0; top: 0; display: block; width: var(--wkb-dot); height: var(--wkb-dot);
  transform: translate3d(calc(var(--c) * var(--wkb-dot)), calc(var(--r) * var(--wkb-dot)), 0);
  transition: transform 560ms var(--wkb-spring) var(--d, 0ms), opacity 300ms linear var(--d, 0ms); }
.wkb-dot b { position: absolute; inset: 0; margin: auto; width: calc(var(--wkb-dot) * .78); height: calc(var(--wkb-dot) * .78); border-radius: 50%; background: #fff; }
.wkb-dot b[data-fresh] { animation: wkb-in 520ms var(--wkb-spring) var(--d, 0ms) both; }
@keyframes wkb-in { from { opacity: 0; transform: translate3d(0, calc(var(--wkb-dot) * -3), 0) scale(.3); } to { opacity: 1; transform: none; } }
.wkb-dot[data-out] { opacity: 0; transform: translate3d(calc(var(--c) * var(--wkb-dot)), calc((var(--r) + 4) * var(--wkb-dot)), 0); transition: transform 460ms cubic-bezier(.5,0,.9,.4) var(--d, 0ms), opacity 360ms linear calc(var(--d, 0ms) + 100ms); }

@media (prefers-reduced-motion: reduce) {
  .wkb-lobe, .wkb-track i, .wkb-go[data-fly="true"] svg { animation: none !important; }
  .wkb-track i, .wkb-go, .wkb-caption span { transition-duration: 1ms !important; }
  .wkb-dot, .wkb-dot[data-out] { transition: none; }
  .wkb-dot b[data-fresh] { animation: none; }
}
`;
