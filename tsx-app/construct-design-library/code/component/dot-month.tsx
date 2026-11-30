"use client";
// Construct Design · dot-month. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-month

/**
 * DOT MONTH
 *
 * A month you read at a glance: the day huge and heavy, and the month as big
 * round dots. Black is a day that has something in it, the accent is today
 * (it breathes), grey is to come, a ring is a day of another month. Pick a
 * dot: the dots ripple out from it and the figure rolls to that day. It is a
 * real calendar: give it any year and month.
 *
 *   <DotMonth />
 *   <DotMonth year={2027} month={2} today={9} marked={[1, 2, 5, 8]} onPick={(day) => open(day)} />
 *
 * Props
 *   year       the year                                          2026
 *   month      1 to 12                                           9
 *   today      the day shown in the accent                       17
 *   marked     the days that have something (black)              most days before today
 *   weekStart  "mon" | "sun"                                     "mon"
 *   accent     today's colour                                    "#ff6417"
 *   selfPlay   picks a day now and then while nobody touches it  true
 *   sound      a soft tick on a pick                             true
 *   onPick     (day) => void, the day picked (today when a pick is undone)
 *
 * Keyboard: Tab to the days, arrow keys walk them (left and right by a day,
 * up and down by a week), Enter or Space picks; picking the picked day goes
 * back to today. Reduced motion: no ripple, no roll, no breathing, nothing
 * plays by itself.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  year?: number;
  month?: number;
  today?: number;
  marked?: number[];
  weekStart?: "mon" | "sun";
  accent?: string;
  selfPlay?: boolean;
  sound?: boolean;
  onPick?: (day: number) => void;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS_MON = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAYS_SUN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DEFAULT_MARKED = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 14, 15, 16];

/** A tiny synthesized tick. Silent before a gesture and under <html data-cd-mute="1">. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.04, t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.7, t + 0.045);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/** One figure of the day. When it changes, the old one leaves upward and the new one rises into its place. */
function Roll({ v }: { v: number }) {
  const [pair, setPair] = useState({ cur: v, prev: v, k: 0 });
  if (pair.cur !== v) setPair({ cur: v, prev: pair.cur, k: pair.k + 1 });
  // The box keeps a width of its own: a "1" is narrower than a "0", and a box that followed the new figure at once
  // dragged the next figure over the one still leaving. A wider figure gets its room at once; a narrower one gives
  // it up only when the old figure has left.
  const box = useRef<HTMLSpanElement>(null);
  const now = useRef<HTMLElement>(null);
  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el || !now.current) return;
      const w = now.current.offsetWidth;
      el.style.transition = w >= el.offsetWidth ? "none" : "width .3s cubic-bezier(.3, .86, .3, 1) .28s";
      el.style.width = `${w}px`;
    };
    fit();
    let live = true;
    document.fonts?.ready.then(() => live && fit());
    return () => {
      live = false;
    };
  }, [pair.cur]);
  return (
    <span ref={box} className="dmo-dg">
      {pair.k ? (
        <b key={`o${pair.k}`} className="dmo-out">
          {pair.prev}
        </b>
      ) : null}
      <b ref={now} key={`i${pair.k}`} className={pair.k ? "dmo-inn" : undefined}>
        {pair.cur}
      </b>
    </span>
  );
}

export default function DotMonth({ year = 2026, month = 9, today = 17, marked = DEFAULT_MARKED, weekStart = "mon", accent = "#ff6417", selfPlay = true, sound = true, onPick }: Props) {
  const tick = useTick(sound);
  const root = useRef<HTMLDivElement>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [rip, setRip] = useState({ k: 0, from: 0 });
  const [live, setLive] = useState(false);
  const [held, setHeld] = useState(false);
  const holdTimer = useRef(0);

  // The month's shape: how many rings lead it, how many days, how many cells.
  const cal = useMemo(() => {
    const m = Math.max(1, Math.min(12, Math.round(month)));
    const first = new Date(year, m - 1, 1).getDay(); // 0 = Sunday
    const lead = weekStart === "mon" ? (first + 6) % 7 : first;
    const days = new Date(year, m, 0).getDate();
    return { m, lead, days, cells: Math.ceil((lead + days) / 7) * 7 };
  }, [year, month, weekStart]);
  const names = weekStart === "mon" ? DAYS_MON : DAYS_SUN;
  const now = Math.max(1, Math.min(cal.days, Math.round(today)));
  const has = useMemo(() => new Set(marked), [marked]);
  const shown = sel ?? now;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(holdTimer.current);
    };
  }, []);

  const pick = useCallback(
    (day: number | null, origin: number) => {
      setSel(day);
      setRip((r) => ({ k: r.k + 1, from: origin + cal.lead - 1 }));
    },
    [cal.lead],
  );

  // Left alone, it picks a day now and then, and goes back to today.
  useEffect(() => {
    if (!selfPlay || !live || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tour = [...marked].filter((d) => d !== now && d >= 1 && d <= cal.days);
    if (!tour.length) return;
    let i = 0;
    let back = false;
    const t = window.setInterval(() => {
      if (back) pick(null, now);
      else {
        i = (i + 5) % tour.length;
        pick(tour[i], tour[i]);
      }
      back = !back;
    }, 2100);
    return () => window.clearInterval(t);
  }, [selfPlay, live, held, marked, now, cal.days, pick]);

  const touched = () => {
    setHeld(true);
    window.clearTimeout(holdTimer.current);
    holdTimer.current = window.setTimeout(() => setHeld(false), 6000);
  };
  const press = (day: number) => {
    const next = sel === day || day === now ? null : day;
    tick(day === now ? 760 : 600);
    pick(next, day);
    onPick?.(next ?? now);
  };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? 7 : e.key === "ArrowUp" ? -7 : 0;
    if (!step) return;
    const from = Number((e.target as HTMLElement).dataset.day);
    if (!from) return;
    e.preventDefault();
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-day="${Math.max(1, Math.min(cal.days, from + step))}"]`)?.focus();
  };
  const col = (shown + cal.lead - 1) % 7;

  return (
    <div ref={root} className={`dmo-root${live ? "" : " dmo-off"}`} style={{ "--dmo-accent": accent } as CSSProperties} onPointerDownCapture={(e) => e.isTrusted && touched()} onKeyDownCapture={(e) => e.isTrusted && touched()}>
      <style>{css}</style>
      <div className="dmo-date">
        <p className="dmo-num" aria-live="polite" aria-label={`${names[col]} ${shown} ${MONTHS[cal.m - 1]} ${year}`}>
          <Roll v={Math.floor(shown / 10)} />
          <Roll v={shown % 10} />
        </p>
        <p className="dmo-when" aria-hidden>
          <b>{MONTHS[cal.m - 1].toUpperCase()}</b>
          <span>{year}</span>
          <em key={names[col]} className={rip.k ? "dmo-word" : undefined}>
            {names[col]}
          </em>
        </p>
      </div>
      <div className="dmo-cal">
        <div className="dmo-wk" aria-hidden>
          {names.map((n, i) => (
            <span key={n} className={i === col ? "dmo-on" : undefined}>
              {n[0]}
            </span>
          ))}
        </div>
        <div className={`dmo-grid${rip.k ? ` dmo-rip${rip.k % 2}` : ""}`} role="group" aria-label={`${MONTHS[cal.m - 1]} ${year}`} onKeyDown={onKey}>
          {Array.from({ length: cal.cells }, (_, i) => {
            const day = i - cal.lead + 1;
            const dist = Math.hypot((i % 7) - (rip.from % 7), Math.floor(i / 7) - Math.floor(rip.from / 7));
            const style = { "--d": `${Math.round(dist * 46)}ms` } as CSSProperties;
            if (day < 1 || day > cal.days) return <span key={i} className="dmo-dot dmo-ring" style={style} aria-hidden />;
            const kind = day === now ? "dmo-today" : has.has(day) && day < now ? "dmo-ink" : "dmo-grey";
            return (
              <button
                key={i}
                type="button"
                data-day={day}
                className={`dmo-dot ${kind}${sel === day ? " dmo-sel" : ""}`}
                style={style}
                aria-label={`${names[i % 7]} ${day}${day === now ? ", today" : has.has(day) && day < now ? ", marked" : ""}`}
                aria-pressed={sel === day}
                onClick={() => press(day)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

const css = `
.dmo-root { --dmo-ink: currentColor; position: relative; display: flex; align-items: flex-end; gap: 26px; font-family: inherit; font-size: 16px; line-height: 1.2; letter-spacing: normal; text-align: left; user-select: none; -webkit-user-select: none; }
/* its own reset, so it is the same with or without a page reset under it; inside :where(), so it weighs nothing */
:where(.dmo-root, .dmo-root *, .dmo-root *::before, .dmo-root *::after) { box-sizing: border-box; margin: 0; padding: 0; }
:where(.dmo-root) button { font: inherit; color: inherit; appearance: none; -webkit-appearance: none; }
:where(.dmo-root) :is(b, em) { font-style: normal; }
/* off the screen, nothing runs */
.dmo-off *, .dmo-off *::before { animation-play-state: paused !important; }
.dmo-date { width: 128px; flex: none; }
.dmo-num { display: flex; font-size: 112px; font-weight: 900; letter-spacing: -.035em; line-height: .78em; height: .78em; overflow: hidden; margin-left: -4px; }
.dmo-dg { position: relative; display: block; height: .78em; }
.dmo-dg b { display: block; width: max-content; height: .78em; font-weight: 900; }
/* one roll: the old figure and the new one travel together, a full line apart, on the same curve, so they never share the line */
.dmo-dg .dmo-out { position: absolute; left: 0; top: 0; animation: dmo-out .56s cubic-bezier(.3, .86, .3, 1) both; }
.dmo-dg .dmo-inn { animation: dmo-inn .56s cubic-bezier(.3, .86, .3, 1) both; }
@keyframes dmo-out { to { transform: translateY(-104%); } }
@keyframes dmo-inn { from { transform: translateY(104%); } }
.dmo-when { margin-top: 14px; font-size: 17px; line-height: 1.08; letter-spacing: -.02em; }
.dmo-when b { display: block; font-weight: 800; }
.dmo-when span { display: block; font-weight: 400; opacity: .5; }
.dmo-when em { display: block; margin-top: 10px; font: 500 10px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .14em; text-transform: uppercase; font-style: normal; color: var(--dmo-accent); }
.dmo-word { animation: dmo-word .45s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes dmo-word { from { opacity: 0; transform: translateY(6px); } }
.dmo-cal { flex: none; }
.dmo-wk, .dmo-grid { display: grid; grid-template-columns: repeat(7, 28px); gap: 4px; }
.dmo-wk { margin-bottom: 8px; font: 500 8.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .08em; text-align: center; }
.dmo-wk span { opacity: .42; transition: opacity .3s, color .3s; }
.dmo-wk .dmo-on { opacity: 1; color: var(--dmo-accent); }
.dmo-dot { position: relative; display: block; width: 28px; height: 28px; border: 0; background: none; border-radius: 50%; cursor: pointer; -webkit-tap-highlight-color: transparent; }
span.dmo-dot { cursor: default; }
.dmo-dot::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: color-mix(in srgb, currentColor 20%, transparent); transition: background-color .45s ease, transform .3s cubic-bezier(.3, 1.4, .5, 1), box-shadow .3s; }
.dmo-ink::before { background: currentColor; }
.dmo-today::before { background: var(--dmo-accent); animation: dmo-breathe 2.6s ease-in-out infinite; }
.dmo-ring::before { background: color-mix(in srgb, currentColor 3%, transparent); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, currentColor 9%, transparent); }
.dmo-dot:active::before { transform: scale(.84); }
.dmo-sel::before { outline: 1.5px solid currentColor; outline-offset: 2px; }
.dmo-dot:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@media (hover: hover) { button.dmo-dot:hover::before { transform: scale(1.1); } }
@keyframes dmo-breathe { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--dmo-accent) 36%, transparent); } 50% { box-shadow: 0 0 0 5px color-mix(in srgb, var(--dmo-accent) 0%, transparent); } }
/* the ripple from a pick: two identical animations, swapped, so it starts again each time */
.dmo-rip0 .dmo-dot { animation: dmo-rip-a .62s cubic-bezier(.3, 1.3, .5, 1) var(--d) both; }
.dmo-rip1 .dmo-dot { animation: dmo-rip-b .62s cubic-bezier(.3, 1.3, .5, 1) var(--d) both; }
@keyframes dmo-rip-a { 0% { transform: scale(1); } 34% { transform: scale(.7); } 100% { transform: scale(1); } }
@keyframes dmo-rip-b { 0% { transform: scale(1); } 34% { transform: scale(.7); } 100% { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) {
  .dmo-dg .dmo-out { display: none; }
  .dmo-dg { transition: none !important; }
  .dmo-dg .dmo-inn, .dmo-word, .dmo-dot, .dmo-dot::before { animation: none; }
}
`;
