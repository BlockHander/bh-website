"use client";
// Construct Design · date-range. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=date-range

/**
 * DATE RANGE
 *
 * A range you stretch like a rubber band. Press a day and drag: one solid
 * band follows your finger across the month, wrapping from week to week,
 * and each end springs a little past the day before it settles. The dates
 * and the count above roll as it grows. Or click a day, then another: the
 * band follows the pointer in between. No card, no presets, just the month.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DateRange start="2026-11-11" end="2026-11-17" onChange={(from, to) => …} />
 *
 * Props
 *   month      the month shown first, "YYYY-MM"                 "2026-11"
 *   start      first day of the range, "YYYY-MM-DD"             "2026-11-11"
 *   end        last day of the range                            "2026-11-17"
 *   weekStart  1 = Monday, 0 = Sunday                           1
 *   tone       the band                                         "#17181a"
 *   autoplay   stretches itself while idle                      true
 *   sound      a tick per day the band crosses, rising          true
 *   onChange   called with ("YYYY-MM-DD", "YYYY-MM-DD") when a range is set
 *
 * Idle: while nobody is touching it (and it is on screen) the band stretches
 * and shrinks by itself, silently, and stops the moment the pointer arrives.
 * `autoplay={false}` turns that off.
 *
 * Keyboard: every day is a real button. Arrows move by a day or a week,
 * Enter or Space sets the first day, then the last; Escape gives up.
 * Reduced motion: the band jumps, nothing rolls or plays by itself.
 */

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

type Props = {
  month?: string;
  start?: string;
  end?: string;
  weekStart?: 0 | 1;
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (from: string, to: string) => void;
};

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DOW = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const DAY = 864e5;

// Days are plain numbers (days since 1970, UTC), so nothing depends on the clock or the time zone.
const serial = (y: number, m: number, d: number) => Math.round(Date.UTC(y, m, d) / DAY);
const parse = (iso: string, fallback: number) => {
  const m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(iso);
  return m ? serial(+(m[1] ?? 0), +(m[2] ?? 1) - 1, +(m[3] ?? 1)) : fallback;
};
const parts = (s: number) => {
  const d = new Date(s * DAY);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() };
};
const iso = (s: number) => new Date(s * DAY).toISOString().slice(0, 10);

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized tick, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
let audio: AudioContext | null = null;
function tick(f: number, gain = 0.028) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    if (!audio) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    const ac = audio;
    if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + 0.004;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, gain), t + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.026);
    o.connect(env);
    o.start(t);
    o.stop(t + 0.05);
  } catch {
    /* sound is a nicety; never let it break the picker */
  }
}

/* ── Idle ──────────────────────────────────────────────────────────────
   True while the component is on screen and nobody is pointing at it or
   has keyboard focus in it. The self-play runs only then. */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    let over = false;
    let focus = false;
    let t: ReturnType<typeof setTimeout> | undefined;
    const sync = (delay: number) => {
      clearTimeout(t);
      if (seen && !over && !focus) t = setTimeout(() => setIdle(true), delay);
      else setIdle(false);
    };
    const io = new IntersectionObserver(
      (entries) => {
        seen = entries.some((e) => e.isIntersecting);
        sync(900);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const enter = () => {
      if (over) return;
      over = true;
      sync(0);
    };
    const leave = () => {
      over = false;
      sync(2400);
    };
    const fin = (e: FocusEvent) => {
      if (!(e.target instanceof Element) || !e.target.matches(":focus-visible")) return;
      focus = true;
      sync(0);
    };
    const fout = () => {
      focus = false;
      sync(2400);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    return () => {
      clearTimeout(t);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

const ROWS = 6;

export default function DateRange({
  month = "2026-11",
  start = "2026-11-11",
  end = "2026-11-17",
  weekStart = 1,
  tone = "#17181a",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  const first0 = parse(month, serial(2026, 10, 1));
  const [view, setView] = useState(() => {
    const p = parts(first0);
    return { y: p.y, m: p.m, dir: 0 };
  });
  const [range, setRange] = useState<[number, number]>(() => {
    const a = parse(start, first0 + 10);
    const b = parse(end, a + 6);
    return [Math.min(a, b), Math.max(a, b)];
  });
  const [anchor, setAnchor] = useState<number | null>(null); // set while a range is being made
  const [hover, setHover] = useState<number | null>(null);
  const live = useRef({ anchor: null as number | null, dragging: false, moved: false, last: -1 });
  live.current.anchor = anchor;

  // The month on screen.
  const cal = useMemo(() => {
    const first = serial(view.y, view.m, 1);
    const dim = serial(view.y, view.m + 1, 1) - first;
    const offset = (new Date(first * DAY).getUTCDay() - weekStart + 7) % 7;
    return { first, dim, offset };
  }, [view.y, view.m, weekStart]);

  const [a, b] = range;
  const stretch = (to: number, byUser: boolean) => {
    const from = live.current.anchor;
    if (from == null || to === live.current.last) return;
    live.current.last = to;
    setRange([Math.min(from, to), Math.max(from, to)]);
    if (byUser && sound) tick(820 + Math.min(14, Math.abs(to - from)) * 46);
  };
  const begin = (day: number, byUser: boolean) => {
    live.current.anchor = day;
    live.current.last = day;
    setAnchor(day);
    setRange([day, day]);
    if (byUser && sound) tick(820);
  };
  const commit = (to: number, byUser: boolean) => {
    const from = live.current.anchor ?? to;
    const lo = Math.min(from, to);
    const hi = Math.max(from, to);
    live.current.anchor = null;
    setAnchor(null);
    setRange([lo, hi]);
    if (byUser) {
      if (sound) tick(1320, 0.034);
      onChange?.(iso(lo), iso(hi));
    }
  };

  /* ── Pointer: the grid works out which day is under the finger ── */
  const dayAt = (e: { clientX: number; clientY: number }, clamp: boolean): number | null => {
    const r = grid.current?.getBoundingClientRect();
    if (!r || !r.width) return null;
    let col = Math.floor(((e.clientX - r.left) / r.width) * 7);
    let row = Math.floor(((e.clientY - r.top) / r.height) * ROWS);
    if (!clamp && (col < 0 || col > 6 || row < 0 || row >= ROWS)) return null;
    col = Math.max(0, Math.min(6, col));
    row = Math.max(0, Math.min(ROWS - 1, row));
    const n = row * 7 + col - cal.offset + 1;
    if (!clamp && (n < 1 || n > cal.dim)) return null;
    return cal.first + Math.max(1, Math.min(cal.dim, n)) - 1;
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const day = dayAt(e, false);
    if (day == null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (live.current.anchor != null) {
      commit(day, true); // second click of click-then-click
      return;
    }
    live.current.dragging = true;
    live.current.moved = false;
    begin(day, true);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const l = live.current;
    const day = dayAt(e, l.dragging);
    setHover(l.dragging ? null : day);
    if (day == null || l.anchor == null) return;
    if (day !== l.anchor) l.moved = true;
    stretch(day, true);
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const l = live.current;
    if (!l.dragging) return;
    l.dragging = false;
    const day = dayAt(e, true);
    if (l.moved && day != null) commit(day, true); // a drag: done. A plain click waits for the second day.
  };

  /* ── Keyboard ── */
  const focusDay = (day: number) => {
    const p = parts(day);
    if (p.y !== view.y || p.m !== view.m) setView({ y: p.y, m: p.m, dir: day < cal.first ? -1 : 1 });
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>(`[data-day="${day}"]`)?.focus());
  };
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    const day = Number(t.dataset?.day);
    if (!day) return;
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key as "ArrowLeft"];
    if (step) {
      e.preventDefault();
      focusDay(day + step);
      if (live.current.anchor != null) stretch(day + step, true);
    } else if (e.key === "Escape" && live.current.anchor != null) {
      commit(live.current.anchor, false);
    }
  };
  const onPick = (day: number) => {
    if (live.current.anchor != null) commit(day, true);
    else begin(day, true);
  };

  /* SELF-PLAY: while idle, the band stretches and shrinks by itself,
     silently. Delete this effect (and `useIdle`) to keep it still. */
  const idle = useIdle(root, autoplay);
  const fns = useRef({ begin, stretch, commit });
  fns.current = { begin, stretch, commit };
  useEffect(() => {
    if (!idle) return;
    const from = cal.first + Math.min(10, cal.dim - 1);
    const stops = [6, 14, 2, 9].map((n) => Math.min(cal.first + cal.dim - 1, from + n));
    let at = from;
    let k = 0;
    let t: ReturnType<typeof setTimeout>;
    fns.current.begin(from, false);
    const run = () => {
      const goal = stops[k % stops.length] ?? from;
      if (at === goal) {
        k++;
        t = setTimeout(run, 1100);
        return;
      }
      at += at < goal ? 1 : -1;
      fns.current.stretch(at, false);
      t = setTimeout(run, 105);
    };
    t = setTimeout(run, 500);
    return () => {
      clearTimeout(t);
      fns.current.commit(at, false); // leave a finished range behind
    };
  }, [idle, cal.first, cal.dim]);

  /* ── What to draw ── */
  const bands = Array.from({ length: ROWS }, (_, r) => {
    const rowLo = cal.first + Math.max(1, r * 7 - cal.offset + 1) - 1;
    const rowHi = cal.first + Math.min(cal.dim, r * 7 - cal.offset + 7) - 1;
    const lo = Math.max(rowLo, a);
    const hi = Math.min(rowHi, b);
    if (rowHi < rowLo || lo > hi) return rowLo > b || rowHi < rowLo ? { c0: 0, c1: -1, on: false, l: false, r: false } : { c0: 7, c1: 6, on: false, l: false, r: false };
    return { c0: (lo - cal.first + cal.offset) % 7, c1: (hi - cal.first + cal.offset) % 7, on: true, l: lo === a, r: hi === b };
  });
  const pa = parts(a);
  const pb = parts(b);
  const mon = (m: number) => (MONTHS[m] ?? "").slice(0, 3);
  const count = b - a + 1;
  const nav = (d: number) => {
    const s = serial(view.y, view.m + d, 1);
    const p = parts(s);
    setView({ y: p.y, m: p.m, dir: d });
    if (sound) tick(d > 0 ? 700 : 600, 0.02);
  };

  return (
    <div ref={root} className="drg" style={{ "--drg-tone": tone } as CSSProperties}>
      <style>{css}</style>
      <div className="drg-box">
        <div className="drg-top">
          <div className="drg-read" aria-live="polite">
            <span className="drg-roll" key={`a${a}`}>
              {pa.d}
              {pa.m !== pb.m || a === b ? ` ${mon(pa.m)}` : ""}
            </span>
            {a !== b && (
              <>
                <i className="drg-dash" aria-hidden="true" />
                <span className="drg-roll" key={`b${b}`}>
                  {pb.d} {mon(pb.m)}
                </span>
              </>
            )}
            <span className="drg-count">
              <span className="drg-roll" key={count}>
                {count}
              </span>{" "}
              {count === 1 ? "day" : "days"}
            </span>
          </div>
          <div className="drg-nav">
            <button type="button" className="drg-arrow" aria-label="Previous month" onClick={() => nav(-1)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M9.5 3.5 5 8l4.5 4.5" />
              </svg>
            </button>
            <span className="drg-month" key={`${view.y}-${view.m}`}>
              {mon(view.m)} {view.y}
            </span>
            <button type="button" className="drg-arrow" aria-label="Next month" onClick={() => nav(1)}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M6.5 3.5 11 8l-4.5 4.5" />
              </svg>
            </button>
          </div>
        </div>
        <div className="drg-dow" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i}>{DOW[(i + weekStart) % 7]}</span>
          ))}
        </div>
        <div
          ref={grid}
          className="drg-grid"
          role="group"
          aria-label={`${MONTHS[view.m] ?? ""} ${view.y}`}
          data-picking={anchor != null ? "" : undefined}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => setHover(null)}
          onKeyDown={onKey}
        >
          {bands.map((band, r) => (
            <i
              key={r}
              className="drg-band"
              data-on={band.on ? "" : undefined}
              data-l={band.l ? "" : undefined}
              data-r={band.r ? "" : undefined}
              style={{ "--drg-row": r, "--drg-c0": band.c0, "--drg-c1": band.c1 } as CSSProperties}
            />
          ))}
          <div className="drg-days" key={`${view.y}-${view.m}`} data-dir={view.dir}>
            {Array.from({ length: cal.dim }, (_, i) => {
              const day = cal.first + i;
              const cell = i + cal.offset;
              const inside = day >= a && day <= b;
              return (
                <button
                  key={day}
                  type="button"
                  className="drg-day"
                  data-day={day}
                  data-in={inside ? "" : undefined}
                  data-hover={hover === day && !inside ? "" : undefined}
                  aria-pressed={inside}
                  aria-label={`${i + 1} ${MONTHS[view.m] ?? ""} ${view.y}`}
                  style={{ gridColumn: (cell % 7) + 1, gridRow: Math.floor(cell / 7) + 1 }}
                  onClick={(e) => {
                    if (e.detail === 0) onPick(day); // keyboard only: the pointer is handled by the grid
                  }}
                  onFocus={() => {
                    if (live.current.anchor != null && !live.current.dragging) stretch(day, false);
                  }}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const css = `
.drg { width: 100%; display: grid; place-items: center; container-type: inline-size; font-family: inherit; color: #17181a; }
.drg-box { width: clamp(292px, 76cqi, 470px); container-type: inline-size; --drg-ch: clamp(31px, 9.7cqi, 44px); }
.drg-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 1.2cqi 3.4cqi; }
.drg-read { margin: 0; display: flex; align-items: baseline; white-space: nowrap; font-size: clamp(17px, 5.6cqi, 25px); font-weight: 500; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; }
.drg-dash { width: 0.5em; height: 1.5px; margin: 0 0.32em; background: currentColor; opacity: 0.4; align-self: center; border-radius: 2px; transform: translateY(0.08em); }
.drg-count { margin-left: 0.7em; font-size: 0.58em; font-weight: 400; letter-spacing: 0; color: #8a8a88; }
.drg-roll { display: inline-block; animation: drg-roll 0.34s cubic-bezier(0.3, 1.6, 0.5, 1) both; }
@keyframes drg-roll { from { transform: translateY(0.3em); } to { transform: none; } }
.drg-nav { display: flex; align-items: center; gap: 1px; color: #5d5d5b; }
.drg-month { min-width: 4.9em; text-align: center; font-size: clamp(12px, 3.6cqi, 14.5px); font-weight: 500; font-variant-numeric: tabular-nums; animation: drg-roll 0.3s cubic-bezier(0.3, 1.5, 0.5, 1) both; }
.drg-arrow { all: unset; box-sizing: border-box; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; cursor: pointer; transition: background 0.15s ease, transform 0.2s cubic-bezier(0.3, 1.6, 0.5, 1); -webkit-tap-highlight-color: transparent; }
.drg-arrow:hover { background: rgba(23, 24, 26, 0.07); color: #17181a; }
.drg-arrow:active { transform: scale(0.88); }
.drg-arrow:focus-visible { outline: 2px solid #17181a; outline-offset: 1px; }
.drg-arrow svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.drg-dow { display: grid; grid-template-columns: repeat(7, 1fr); padding-bottom: 1.4cqi; font-size: clamp(10.5px, 3.1cqi, 12.5px); color: #a4a4a2; text-align: center; }
.drg-grid { position: relative; height: calc(${ROWS} * var(--drg-ch)); touch-action: none; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.drg-band {
  position: absolute; top: calc(var(--drg-row) * var(--drg-ch) + 2.5px); height: calc(var(--drg-ch) - 5px);
  left: calc(var(--drg-c0) / 7 * 100%); right: calc((6 - var(--drg-c1)) / 7 * 100%);
  background: var(--drg-tone); border-radius: 9px; opacity: 0;
  transition: left 0.46s cubic-bezier(0.3, 1.75, 0.45, 1), right 0.46s cubic-bezier(0.3, 1.75, 0.45, 1), border-radius 0.25s ease, opacity 0.12s ease 0.12s;
}
.drg-band[data-on] { opacity: 1; transition-delay: 0s; }
.drg-band[data-l] { border-top-left-radius: 999px; border-bottom-left-radius: 999px; }
.drg-band[data-r] { border-top-right-radius: 999px; border-bottom-right-radius: 999px; }
.drg-days { position: absolute; inset: 0; display: grid; grid-template-columns: repeat(7, 1fr); grid-auto-rows: var(--drg-ch); }
.drg-days[data-dir="1"] { animation: drg-next 0.36s cubic-bezier(0.3, 1.35, 0.5, 1) both; }
.drg-days[data-dir="-1"] { animation: drg-prev 0.36s cubic-bezier(0.3, 1.35, 0.5, 1) both; }
@keyframes drg-next { from { opacity: 0; transform: translateX(7%); } to { opacity: 1; transform: none; } }
@keyframes drg-prev { from { opacity: 0; transform: translateX(-7%); } to { opacity: 1; transform: none; } }
.drg-day {
  all: unset; box-sizing: border-box; pointer-events: none; display: grid; place-items: center; margin: 2.5px 3px; border-radius: 999px;
  font-size: clamp(13px, 4.1cqi, 17px); font-weight: 400; font-variant-numeric: tabular-nums; color: #17181a;
  transition: color 0.14s ease, background 0.14s ease;
}
.drg-day[data-in] { color: #fff; font-weight: 500; }
.drg-day[data-hover] { background: rgba(23, 24, 26, 0.08); }
.drg-day:focus-visible { box-shadow: 0 0 0 2px #f1f1f1, 0 0 0 4px #17181a; }
@media (prefers-reduced-motion: reduce) {
  .drg-band { transition: opacity 0.1s ease; }
  .drg-roll, .drg-month, .drg-days[data-dir] { animation: none; }
}
`;
