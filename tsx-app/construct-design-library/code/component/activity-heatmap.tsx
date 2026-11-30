"use client";
// Construct Design · activity-heatmap. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=activity-heatmap

/**
 * ACTIVITY HEATMAP
 *
 * A year of contributions, one square a day. On first view the year draws
 * itself in, a wave rolling left to right. Point at a day (or drag a finger
 * across) and it lifts with a ring, its neighbours lean in a little, and a
 * label says how many on which day. Press a month's name to filter: the
 * other months fall back, that month pops forward, and the headline rolls to
 * its total and its best day. Press it again (or Escape) to see the year.
 *
 * Left alone it plays by itself: a pointer you cannot see wanders the year, and now and then a month is pulled forward.
 * It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ActivityHeatmap counts={countsByIsoDate} year={2026} today="2026-11-17" />
 *
 * Props
 *   counts    { "2026-03-12": 14, … }, days not listed count as 0   a believable year
 *   year      which calendar year                                  2026
 *   today     days after it are drawn empty (ISO date)             "2026-11-17"
 *   tone      the colour of the busiest days (lighter steps mix to grey)   "#17181a"
 *   noun      what is being counted                                "contributions"
 *   sound     a soft tick as you move across days                  true
 *
 * Keyboard: Tab to the grid, arrows move a day (↑/↓ a weekday, ←/→ a week),
 * Home/End jump to the first/last day; Tab to a month to filter, Escape
 * clears it. Reduced motion: no draw-in, no lift; filters and labels still
 * work.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";

type Props = {
  counts?: Record<string, number>;
  year?: number;
  today?: string;
  tone?: string;
  noun?: string;
  sound?: boolean;
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const DAY = 864e5;

const iso = (t: number) => new Date(t).toISOString().slice(0, 10);

// A year of a developer's work: quiet weekends, a March launch crunch, a
// summer holiday, the odd big day. Seeded, so server and browser agree.
function sampleCounts(year: number): Record<string, number> {
  const out: Record<string, number> = {};
  const start = Date.UTC(year, 0, 1);
  for (let i = 0; i < 366; i++) {
    const t = start + i * DAY;
    const d = new Date(t);
    if (d.getUTCFullYear() !== year) break;
    const dow = d.getUTCDay();
    const m = d.getUTCMonth();
    const date = d.getUTCDate();
    const r = (Math.sin(i * 12.9898 + year) * 43758.5453) % 1;
    const n = Math.abs(r);
    let v = dow === 0 || dow === 6 ? (n > 0.72 ? Math.round(n * 6) : 0) : Math.round(2 + n * 9);
    if (m === 2 && date > 8 && date < 28 && dow > 0 && dow < 6) v += 7 + Math.round(n * 9); // launch crunch
    if (m === 7 && date >= 8 && date <= 23) v = 0; // holiday
    if (m === 11 && date > 20) v = Math.round(v * 0.3);
    if (n > 0.965) v += 14; // the odd big day
    if (n < 0.08 && dow > 0 && dow < 6) v = 0; // a day off
    if (v > 0) out[iso(t)] = v;
  }
  return out;
}

type Cell = { i: number; date: string; t: number; col: number; row: number; month: number; count: number; future: boolean };

export default function ActivityHeatmap({ counts, year = 2026, today = "2026-11-17", tone = "#17181a", noun = "contributions", sound = true }: Props) {
  const reduced = useReducedMotion();
  const sing = useSound(sound);
  const quiet = useRef(false); // true while the idle loop plays: it makes no sound
  const play = useCallback(
    (...a: Parameters<typeof sing>) => {
      if (!quiet.current) sing(...a);
    },
    [sing],
  );
  const data = useMemo(() => counts ?? sampleCounts(year), [counts, year]);
  const [active, setActive] = useState<number | null>(null);
  const [month, setMonth] = useState<number | null>(null);
  const activeRef = useRef<number | null>(null);
  const grid = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  const { cells, cols, monthCols } = useMemo(() => {
    const start = Date.UTC(year, 0, 1);
    const off = new Date(start).getUTCDay();
    const todayT = Date.parse(`${today}T00:00:00Z`);
    const list: Cell[] = [];
    const firstCol: number[] = [];
    for (let i = 0; ; i++) {
      const t = start + i * DAY;
      const d = new Date(t);
      if (d.getUTCFullYear() !== year) break;
      const key = iso(t);
      const col = Math.floor((i + off) / 7);
      const m = d.getUTCMonth();
      if (d.getUTCDate() === 1) firstCol[m] = col;
      const count = t > todayT ? 0 : data[key] ?? 0;
      list.push({ i, date: key, t, col, row: d.getUTCDay(), month: m, count, future: t > todayT });
    }
    return { cells: list, cols: list[list.length - 1].col + 1, monthCols: firstCol };
  }, [data, year, today]);

  // Five steps against a busy-but-ordinary day (the 90th percentile), so one
  // record day doesn't wash the whole year out to the palest step.
  const busy = useMemo(() => {
    const v = cells.filter((c) => c.count > 0).map((c) => c.count).sort((x, y) => x - y);
    return v.length ? v[Math.floor(v.length * 0.9)] : 1;
  }, [cells]);
  const level = (c: number) => (c <= 0 ? 0 : c >= busy ? 4 : c >= busy * 0.62 ? 3 : c >= busy * 0.35 ? 2 : 1);

  const inView = (c: Cell) => !c.future && (month === null || c.month === month);
  const total = cells.reduce((s, c) => s + (inView(c) ? c.count : 0), 0);
  const best = cells.reduce<Cell | null>((b, c) => (inView(c) && (!b || c.count > b.count) ? c : b), null);
  const streak = useMemo(() => {
    let run = 0;
    let top = 0;
    for (const c of cells) {
      if (c.future) break;
      run = c.count > 0 ? run + 1 : 0;
      top = Math.max(top, run);
    }
    return top;
  }, [cells]);

  const pick = useCallback(
    (i: number | null) => {
      if (activeRef.current === i) return;
      activeRef.current = i;
      setActive(i);
      if (i !== null) {
        const c = cells[i];
        if (c && !c.future) play(480 + level(c.count) * 150, { dur: 0.022, type: "triangle", gain: 0.022 });
      }
    },
    [cells, play, busy], // eslint-disable-line react-hooks/exhaustive-deps -- level() reads busy
  );

  const chooseMonth = (m: number) => {
    const next = month === m ? null : m;
    setMonth(next);
    play(next === null ? 520 : 760, { to: next === null ? 380 : 1040, dur: 0.05, type: "sine", gain: 0.04 });
  };

  // Nobody touching it: a pointer you cannot see wanders the year, and now
  // and then a month is pulled forward and let go again.
  useIdle(
    card,
    (t) => {
      const k = t % 26;
      if (k === 20) return chooseMonth((Math.floor(t / 26) * 5 + 2) % 11);
      if (k === 25) return month !== null ? chooseMonth(month) : undefined;
      if (k > 20) return;
      const days = cells.filter((c) => !c.future && c.count > 0 && (month === null || c.month === month));
      if (!days.length) return;
      // a slow drift along the weeks with a wobble across the weekdays
      const col = Math.round(4 + ((t * 2.6) % 40));
      const row = 1 + Math.round(2 + 2 * Math.sin(t * 1.3));
      const hit = days.find((c) => c.col === col && c.row === row) ?? days[(t * 17) % days.length];
      pick(hit.i);
    },
    430,
    quiet,
  );

  const fromPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const el = (e.target as Element).ownerDocument.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
    const v = el?.dataset?.ahmI;
    if (v !== undefined && grid.current?.contains(el)) pick(Number(v));
  };

  const onGridKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const last = cells.length - 1;
    const cur = active ?? (month !== null ? cells.findIndex((c) => c.month === month) : Math.min(last, cells.findIndex((c) => c.future) - 1 >= 0 ? cells.findIndex((c) => c.future) - 1 : last));
    let n: number | null = null;
    if (e.key === "ArrowRight") n = cur + 7;
    else if (e.key === "ArrowLeft") n = cur - 7;
    else if (e.key === "ArrowDown") n = cur + 1;
    else if (e.key === "ArrowUp") n = cur - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = last;
    else if (e.key === "Escape") {
      if (month !== null) setMonth(null);
      pick(null);
      return;
    }
    if (n === null) return;
    e.preventDefault();
    pick(active === null ? cur : Math.max(0, Math.min(last, n)));
  };

  const a = active === null ? null : cells[active];
  const fmt = (c: Cell) => {
    const d = new Date(c.t);
    return `${WEEKDAYS[d.getUTCDay()]}, ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
  };
  const say = (n: number) => `${n.toLocaleString("en-US")} ${n === 1 ? noun.replace(/s$/, "") : noun}`;

  // where the tip sits, as a share of the grid; kept inside the card
  const tipX = a ? ((a.col + 0.5) / cols) * 100 : 50;
  const flip = !!a && a.row < 2; // top rows: the label hangs below the day instead
  const tipY = a ? ((flip ? a.row + 1 : a.row) / 7) * 100 : 0;

  return (
    <>
      <style>{css}</style>
      <div
        ref={card}
        className="ahm"
        data-filter={month !== null}
        data-reduced={reduced}
        style={{ "--ahm-tone": tone, "--ahm-cols": cols } as CSSProperties}
      >
        <div className="ahm-head">
          <div className="ahm-total" aria-live="polite">
            <b>
              <Roll value={total.toLocaleString("en-US")} />
            </b>
            <span>
              {noun} in {month === null ? year : LONG_MONTHS[month]}
            </span>
          </div>
          <div className="ahm-key" aria-hidden>
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((l) => (
              <i key={l} data-l={l} />
            ))}
            <span>More</span>
          </div>
        </div>

        <div className="ahm-body">
          <div className="ahm-days" aria-hidden>
            <span style={{ top: `${(1.5 / 7) * 100}%` }}>Mon</span>
            <span style={{ top: `${(3.5 / 7) * 100}%` }}>Wed</span>
            <span style={{ top: `${(5.5 / 7) * 100}%` }}>Fri</span>
          </div>
          <div className="ahm-main">
            <div className="ahm-months">
              {MONTHS.map((m, k) => (
                <button
                  key={m}
                  type="button"
                  className="ahm-month"
                  aria-pressed={month === k}
                  aria-label={`Show ${LONG_MONTHS[k]} only`}
                  data-dim={month !== null && month !== k}
                  style={{ left: `${((monthCols[k] ?? 0) / cols) * 100}%` }}
                  onClick={() => chooseMonth(k)}
                >
                  {m}
                </button>
              ))}
            </div>
            <div
              ref={grid}
              className="ahm-grid"
              tabIndex={0}
              role="group"
              aria-roledescription="activity calendar"
              aria-label={`${say(total)} in ${month === null ? year : LONG_MONTHS[month]}. Use the arrow keys to read each day.`}
              onPointerMove={fromPointer}
              onPointerDown={fromPointer}
              onPointerLeave={() => pick(null)}
              onBlur={() => pick(null)}
              onKeyDown={onGridKey}
            >
              {cells.map((c) => {
                const near = a && !reduced ? Math.max(Math.abs(c.col - a.col), Math.abs(c.row - a.row)) : 99;
                const out = month !== null && c.month !== month;
                return (
                  <span
                    key={c.date}
                    data-ahm-i={c.i}
                    className="ahm-cell"
                    data-l={c.future ? "f" : level(c.count)}
                    data-on={active === c.i}
                    data-near={near === 1 ? "1" : near === 2 ? "2" : undefined}
                    data-out={out}
                    data-in={month !== null && !out}
                    style={
                      {
                        gridColumn: c.col + 1,
                        gridRow: c.row + 1,
                        "--ahm-d": `${c.col * 13 + c.row * 22}ms`,
                        "--ahm-p": `${month !== null && !out ? (c.col - (monthCols[month] ?? 0)) * 40 + c.row * 18 : 0}ms`,
                      } as CSSProperties
                    }
                  />
                );
              })}
              <span
                className="ahm-tip"
                data-show={!!a}
                data-flip={flip}
                aria-hidden
                style={{ left: `clamp(56px, ${tipX}%, calc(100% - 56px))`, top: `${tipY}%` } as CSSProperties}
              >
                {a && (a.future ? <>Not yet · {fmt(a)}</> : <><b>{say(a.count)}</b> · {fmt(a)}</>)}
              </span>
            </div>
          </div>
        </div>

        <div className="ahm-foot">
          {month === null ? (
            <>
              <span>Longest streak <b>{streak} days</b></span>
              {best && (
                <span>
                  Best day <b>{best.count}</b> on {fmt(best)}
                </span>
              )}
            </>
          ) : (
            <>
              <span>{best && best.count > 0 ? <>Busiest <b>{fmt(best)}</b> · {best.count}</> : <>Nothing yet</>}</span>
              <button type="button" className="ahm-clear" onClick={() => chooseMonth(month)}>
                Show the year
              </button>
            </>
          )}
        </div>
        <span className="ahm-sr" aria-live="polite">
          {a ? (a.future ? `${fmt(a)}, not yet` : `${say(a.count)} on ${fmt(a)}`) : ""}
        </span>
      </div>
    </>
  );
}

/* A number that rolls: every digit is a strip of 0–9 slid into place, keyed
   from the right so the columns line up as the number changes length. */
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="ahm-roll">
      <span className="ahm-sr">{value}</span>
      {chars.map((ch, i) => {
        const k = chars.length - i;
        if (!/\d/.test(ch))
          return (
            <span key={`s${k}${ch}`} aria-hidden>
              {ch}
            </span>
          );
        return (
          <span key={k} className="ahm-roll-col" aria-hidden>
            <span className="ahm-roll-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)`, transitionDelay: `${(k - 1) * 40}ms` }}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/* ------------------------------------------------------------------ hooks */

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return r;
}

type Tone = { to?: number; dur?: number; type?: OscillatorType; gain?: number; delay?: number };

/* A tiny synthesized tick. Silent before the page has had a user gesture,
   when the gallery's mute is on, or with sound={false}. The AudioContext is
   made on the first sound, never at load. */
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      ctx.current?.close().catch(() => undefined);
      ctx.current = null;
    },
    [],
  );
  return useCallback(
    (freq: number, o: Tone = {}) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const act = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (act && !act.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try {
        const c = ctx.current ?? (ctx.current = new AC());
        if (c.state === "suspended") void c.resume();
        const t = c.currentTime + (o.delay ?? 0);
        const dur = Math.min(0.06, o.dur ?? 0.04);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, o.gain ?? 0.04), t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        const osc = c.createOscillator();
        osc.type = o.type ?? "sine";
        osc.frequency.setValueAtTime(freq, t);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}

/* -------------------------------------------------------------------- css */

/* ------------------------------------------------------------------- idle
   When nobody is touching the block it plays itself: `tick(n)` runs every
   `every` ms. It stops the moment a pointer or the keyboard arrives, starts
   again `rest` ms after they leave, pauses off screen and never runs under
   reduced motion. `quiet` is true while it plays, so the demo makes no sound.
   Delete the hook and its call to make the block wait for a hand. */
function useIdle(
  ref: { current: HTMLElement | null },
  tick: (n: number) => void,
  every = 1800,
  quiet?: { current: boolean },
  rest = 2600,
) {
  const fn = useRef(tick);
  useEffect(() => {
    fn.current = tick;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let timer = 0;
    let wait = 0;
    let seen = false;
    let held = false;
    const stop = () => {
      clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      if (seen && !held)
        timer = window.setInterval(() => {
          if (quiet) quiet.current = true;
          fn.current(n++);
        }, every);
    };
    const take = () => {
      held = true;
      if (quiet) quiet.current = false;
      clearTimeout(wait);
      stop();
    };
    const leave = () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        held = false;
        start();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) start();
      else stop();
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("focusin", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      stop();
      clearTimeout(wait);
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("focusin", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
    };
  }, [ref, every, rest, quiet]);
}

const css = `
.ahm {
  --ahm-ink: #17181a;
  --ahm-mute: #737270;
  --ahm-l0: #e2e2e0;
  --ahm-l1: color-mix(in srgb, var(--ahm-tone) 24%, #e2e2e0);
  --ahm-l2: color-mix(in srgb, var(--ahm-tone) 46%, #e2e2e0);
  --ahm-l3: color-mix(in srgb, var(--ahm-tone) 70%, #e2e2e0);
  --ahm-l4: var(--ahm-tone);
  width: min(600px, calc(100% - 36px));
  box-sizing: border-box;
  color: var(--ahm-ink);
  font-family: inherit;
  font-size: 13px;
  -webkit-tap-highlight-color: transparent;
}
.ahm-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin-bottom: 12px; }
.ahm-total { display: flex; align-items: baseline; gap: 6px; flex-wrap: wrap; }
.ahm-total b { font-size: 30px; font-weight: 500; letter-spacing: -.035em; font-variant-numeric: tabular-nums; }
.ahm-total > span { color: var(--ahm-mute); }
.ahm-key { display: inline-flex; align-items: center; gap: 3px; font-size: 11px; color: #a3a29e; flex: none; }
.ahm-key span:first-child { margin-right: 3px; }
.ahm-key span:last-child { margin-left: 3px; }
.ahm-key i { width: 9px; height: 9px; border-radius: 2.5px; background: var(--ahm-l0); }
.ahm-key i[data-l="1"] { background: var(--ahm-l1); }
.ahm-key i[data-l="2"] { background: var(--ahm-l2); }
.ahm-key i[data-l="3"] { background: var(--ahm-l3); }
.ahm-key i[data-l="4"] { background: var(--ahm-l4); }

.ahm-body { display: grid; grid-template-columns: 24px minmax(0, 1fr); grid-template-rows: 20px auto; column-gap: 6px; }
.ahm-days { grid-column: 1; grid-row: 2; position: relative; font-size: 10px; line-height: 1; color: #a3a29e; }
.ahm-days span { position: absolute; left: 0; transform: translateY(-50%); }
.ahm-main { display: contents; }
.ahm-months { grid-column: 2; grid-row: 1; }
.ahm-grid { grid-column: 2; grid-row: 2; }
.ahm-months { position: relative; height: 20px; }
.ahm-month {
  all: unset; position: absolute; top: 0; cursor: pointer;
  font-size: 10.5px; font-weight: 500; color: #8a8985;
  padding: 1px 4px; margin-left: -4px; border-radius: 5px;
  transition: color .2s, background-color .2s, opacity .25s;
}
.ahm-month:hover { color: var(--ahm-ink); background: rgba(0,0,0,.05); }
.ahm-month[aria-pressed="true"] { color: #fff; background: var(--ahm-ink); }
.ahm-month[data-dim="true"] { opacity: .45; }
.ahm-month:focus-visible { outline: 2px solid var(--ahm-ink); outline-offset: 1px; }

.ahm-grid {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--ahm-cols), minmax(0, 1fr));
  grid-template-rows: repeat(7, auto);
  gap: 2px;
  touch-action: pan-y;
  outline: none;
  border-radius: 4px;
}
.ahm-grid:focus-visible { box-shadow: 0 0 0 3px #fff, 0 0 0 5px var(--ahm-ink); }
.ahm-cell {
  aspect-ratio: 1;
  border-radius: 22%;
  background: var(--ahm-l0);
  transform-origin: center;
  animation: ahm-in .5s cubic-bezier(.3,1.5,.5,1) var(--ahm-d) backwards;
  transition: transform .3s cubic-bezier(.3,1.6,.5,1), opacity .3s, background-color .3s, box-shadow .2s;
}
@keyframes ahm-in { from { transform: scale(0); opacity: 0; } }
.ahm-cell[data-l="1"] { background: var(--ahm-l1); }
.ahm-cell[data-l="2"] { background: var(--ahm-l2); }
.ahm-cell[data-l="3"] { background: var(--ahm-l3); }
.ahm-cell[data-l="4"] { background: var(--ahm-l4); }
.ahm-cell[data-l="f"] { background: transparent; box-shadow: inset 0 0 0 1px rgba(0,0,0,.07); }
.ahm-cell[data-near="2"] { transform: scale(1.08); }
.ahm-cell[data-near="1"] { transform: scale(1.18); }
.ahm-cell[data-on="true"] { transform: scale(1.7); box-shadow: 0 0 0 1.5px #fff, 0 0 0 2.5px var(--ahm-ink); z-index: 1; border-radius: 26%; }
/* filtering: the month comes forward in a ripple from its first week */
.ahm-cell[data-out="true"] { opacity: .16; transform: scale(.72); }
.ahm-cell[data-in="true"] { animation: ahm-pop .5s cubic-bezier(.3,1.6,.5,1) var(--ahm-p) both; }
@keyframes ahm-pop { 0% { transform: scale(1); } 40% { transform: scale(1.3); } 100% { transform: scale(1); } }
.ahm-cell[data-in="true"][data-on="true"] { animation: none; }

.ahm-tip {
  position: absolute; z-index: 3;
  transform: translate(-50%, calc(-100% - 10px)) scale(.92);
  padding: 5px 8px; border-radius: 8px;
  background: var(--ahm-ink); color: rgba(255,255,255,.7);
  font-size: 11.5px; white-space: nowrap;
  box-shadow: 0 8px 20px -8px rgba(0,0,0,.45);
  opacity: 0; pointer-events: none;
  transition: opacity .15s, transform .25s cubic-bezier(.3,1.5,.5,1), left .22s cubic-bezier(.3,1.2,.5,1), top .22s cubic-bezier(.3,1.2,.5,1);
}
.ahm-tip b { color: #fff; font-weight: 500; }
.ahm-tip[data-show="true"] { opacity: 1; transform: translate(-50%, calc(-100% - 10px)); }
.ahm-tip[data-flip="true"] { transform: translate(-50%, 8px) scale(.92); }
.ahm-tip[data-flip="true"][data-show="true"] { transform: translate(-50%, 10px); }

.ahm-foot {
  display: flex; align-items: center; justify-content: space-between; gap: 10px;
  margin-top: 12px; padding-top: 10px; border-top: 1px solid rgba(0,0,0,.06);
  font-size: 12px; color: var(--ahm-mute); min-height: 22px;
}
.ahm-foot b { color: var(--ahm-ink); font-weight: 500; font-variant-numeric: tabular-nums; }
.ahm-clear {
  all: unset; cursor: pointer; font-size: 12px; font-weight: 500; color: var(--ahm-ink);
  padding: 3px 8px; border-radius: 6px; background: #f1f1f1;
  transition: background-color .15s;
}
.ahm-clear:hover { background: #e7e7e6; }
.ahm-clear:focus-visible { outline: 2px solid var(--ahm-ink); outline-offset: 1px; }

.ahm-roll { display: inline-flex; height: 1.2em; line-height: 1.2em; overflow: hidden; position: relative; vertical-align: bottom; }
.ahm-roll-col { display: inline-block; height: 1.2em; overflow: hidden; }
.ahm-roll-strip { display: flex; flex-direction: column; transition: transform .6s cubic-bezier(.25,1.3,.45,1); }
.ahm-roll-strip > span { display: block; height: 1.2em; }
.ahm-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .ahm *, .ahm *::before { transition-duration: .01ms !important; animation: none !important; }
  .ahm-cell[data-out="true"], .ahm-cell[data-on="true"] { transform: none; }
}
`;
