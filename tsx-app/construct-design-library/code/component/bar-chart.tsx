"use client";
// Construct Design · bar-chart. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=bar-chart

/**
 * BAR CHART
 *
 * Daily revenue as bars, with Week and Month. Switching range is a zoom, not
 * a swap: from Month, the last seven days widen into the week while the rest
 * fold away to the left; back to Month, they slide back in, one after
 * another. The total above rolls to the new range. Point at a bar and a
 * level line runs from its top across the chart: every bar under the line
 * steps back, so you see at once which days beat it. A small label glides
 * along with the day and the amount, and the bar itself stretches up a
 * touch, like it is standing on its toes.
 *
 * Left alone it plays by itself: a pointer you cannot see walks the days,
 * then flips the range. It stops the moment a real one arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BarChart title="Revenue" days={last60Days} />
 *
 * Props
 *   title     the heading                                       "Revenue"
 *   days      { date: "2026-11-16", value: 742 }[], oldest first,
 *             at least 60 (the range and the one before it)    60 days of a shop
 *   currency  prefix for money                                  "€"
 *   tone      bar colour                                        "#17181a"
 *   range     "week" | "month" to start on                       "month"
 *   sound     a soft tick per bar and a sweep on range change   true
 *
 * Keyboard: Tab to the range switch (←/→ to change), Tab to the chart and
 * ←/→ to step through the days, Home/End to jump, Escape to let go.
 * Touch: drag across the chart. Reduced motion: no grow-in or zoom, the
 * line and label jump instead of gliding.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";

type Day = { date: string; value: number };
type Range = "week" | "month";

type Props = {
  title?: string;
  days?: Day[];
  currency?: string;
  tone?: string;
  range?: Range;
  sound?: boolean;
};

// Sixty days of a small online shop: busier at weekends, a slow climb,
// a payday bump and a quiet Monday after a sale. Fixed numbers, so the
// server and the browser draw the same chart.
const END = Date.UTC(2026, 10, 16); // Sun 16 Nov 2026
const DEFAULT_DAYS: Day[] = Array.from({ length: 60 }, (_, i) => {
  const t = END - (59 - i) * 864e5;
  const d = new Date(t);
  const dow = d.getUTCDay();
  const weekend = dow === 0 || dow === 6 ? 210 : dow === 5 ? 120 : dow === 1 ? -60 : 0;
  const wave = Math.sin(i * 1.7) * 70 + Math.sin(i * 0.53 + 1) * 55;
  const payday = d.getUTCDate() >= 25 && d.getUTCDate() <= 28 ? 140 : 0;
  const value = Math.round(380 + i * 4.2 + weekend + wave + payday);
  return { date: d.toISOString().slice(0, 10), value };
});

const WEEKDAY = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTH = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = (iso: string) => {
  const d = new Date(`${iso}T00:00:00Z`);
  return `${WEEKDAY[d.getUTCDay()]} ${d.getUTCDate()} ${MONTH[d.getUTCMonth()]}`;
};

const SPAN: Record<Range, number> = { week: 7, month: 30 };

export default function BarChart({ title = "Revenue", days = DEFAULT_DAYS, currency = "€", tone = "#17181a", range: initial = "month", sound = true }: Props) {
  const reduced = useReducedMotion();
  const sing = useSound(sound);
  const quiet = useRef(false); // the idle loop never makes a sound
  const play = useCallback(
    (...a: Parameters<typeof sing>) => {
      if (!quiet.current) sing(...a);
    },
    [sing],
  );
  const rootRef = useRef<HTMLDivElement>(null);
  const [range, setRange] = useState<Range>(initial);
  const [hover, setHover] = useState<number | null>(null);
  const [grown, setGrown] = useState(false);
  const hoverRef = useRef<number | null>(null);
  const plot = useRef<HTMLDivElement>(null);

  useEffect(() => setRange(initial), [initial]);
  // Grow in on the first frame after mount (the bars start at zero height).
  useEffect(() => {
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setGrown(true)));
    return () => cancelAnimationFrame(r);
  }, []);

  const month = days.slice(-30);
  const n = SPAN[range];
  const shown = month.slice(-n);
  const prev = days.slice(-n * 2, -n);
  const total = shown.reduce((s, d) => s + d.value, 0);
  const prevTotal = prev.reduce((s, d) => s + d.value, 0);
  const delta = prevTotal ? ((total - prevTotal) / prevTotal) * 100 : 0;

  // A round ceiling for the axis, from the range on screen.
  const max = useMemo(() => {
    const m = Math.max(...shown.map((d) => d.value), 1);
    const step = m > 4000 ? 1000 : m > 1500 ? 400 : m > 400 ? 200 : 50;
    return Math.ceil((m * 1.04) / step) * step;
  }, [shown]);

  const money = (v: number) => `${currency}${Math.round(v).toLocaleString("en-US")}`;
  const short = (v: number) => (v >= 1000 ? `${currency}${+(v / 1000).toFixed(1)}k` : `${currency}${v}`);

  const pick = useCallback(
    (i: number | null) => {
      if (hoverRef.current === i) return;
      hoverRef.current = i;
      setHover(i);
      if (i !== null) play(380 + Math.min(1, month[30 - n + i]?.value / max) * 520, { dur: 0.03, type: "triangle", gain: 0.03 });
    },
    [play, month, n, max],
  );

  const switchTo = (r: Range) => {
    if (r === range) return;
    setRange(r);
    pick(null);
    play(r === "week" ? 420 : 760, { to: r === "week" ? 820 : 380, dur: 0.06, type: "sine", gain: 0.035 });
  };

  const fromPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = plot.current?.getBoundingClientRect();
    if (!r || !r.width) return;
    const f = (e.clientX - r.left) / r.width;
    if (f < 0 || f > 1) return pick(null);
    pick(Math.min(n - 1, Math.max(0, Math.floor(f * n))));
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    let i: number | null = null;
    const cur = hover ?? n;
    if (e.key === "ArrowRight") i = Math.min(n - 1, hover === null ? n - 1 : cur + 1);
    else if (e.key === "ArrowLeft") i = Math.max(0, hover === null ? n - 1 : cur - 1);
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    else if (e.key === "Escape") {
      pick(null);
      return;
    }
    if (i === null) return;
    e.preventDefault();
    pick(i);
  };

  // Nobody touching it: walk the days, let go, flip the range, again.
  useIdle(
    rootRef,
    (t) => {
      quiet.current = true;
      const k = t % 14;
      if (k < 10) pick(Math.round((n - 1) * (0.5 - 0.5 * Math.cos((k / 9) * Math.PI))));
      else if (k === 10) pick(null);
      else if (k === 11) switchTo(range === "week" ? "month" : "week");
    },
    560,
  );

  const hv = hover === null ? null : shown[hover];
  const level = hv ? hv.value / max : 0;
  const slot = 100 / n;

  return (
    <>
      <style>{css}</style>
      <div
        ref={rootRef}
        className="brc"
        style={{ "--brc-tone": tone } as CSSProperties}
        data-hover={hover !== null}
        data-range={range}
        onPointerEnter={() => {
          quiet.current = false;
        }}
        onFocus={() => {
          quiet.current = false;
        }}
      >
        <div className="brc-head">
          <div>
            <div className="brc-title">{title}</div>
            <div className="brc-total">
              <Roll value={money(total)} />
              <span className="brc-delta" data-down={delta < 0}>
                {delta >= 0 ? "+" : "−"}
                {Math.abs(delta).toFixed(1)}%
              </span>
            </div>
            <div className="brc-vs">vs previous {range === "week" ? "7" : "30"} days</div>
          </div>
          <div className="brc-seg" role="radiogroup" aria-label="Range" data-range={range}>
            <span className="brc-seg-thumb" aria-hidden />
            {(["week", "month"] as Range[]).map((r) => (
              <button
                key={r}
                type="button"
                role="radio"
                aria-checked={range === r}
                tabIndex={range === r ? 0 : -1}
                className="brc-seg-btn"
                onClick={() => switchTo(r)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    e.preventDefault();
                    const next = range === "week" ? "month" : "week";
                    switchTo(next);
                    (e.currentTarget.parentElement?.querySelector(`[data-r="${next}"]`) as HTMLElement | null)?.focus();
                  }
                }}
                data-r={r}
              >
                {r === "week" ? "Week" : "Month"}
              </button>
            ))}
          </div>
        </div>

        <div className="brc-chart">
          <div className="brc-grid" aria-hidden>
            {[1, 0.5, 0].map((g) => (
              <div key={g} className="brc-gl" style={{ bottom: `${g * 100}%` }}>
                <span>{short(max * g)}</span>
              </div>
            ))}
          </div>
          <div
            ref={plot}
            className="brc-plot"
            tabIndex={0}
            role="group"
            aria-label={`${title}, last ${n} days. Use the arrow keys to read each day.`}
            onPointerMove={fromPointer}
            onPointerDown={fromPointer}
            onPointerLeave={() => pick(null)}
            onKeyDown={onKey}
            onBlur={() => pick(null)}
          >
            {/* All thirty bars stay mounted. In Week, the first 23 fold to
                nothing at the left edge and the last seven take the width:
                the same elements, so switching is one continuous zoom. */}
            {month.map((d, j) => {
              const k = j - (30 - n); // index inside the range, < 0 = off
              const on = k >= 0;
              const w = slot * (n === 7 ? 0.52 : 0.62);
              const left = on ? k * slot + (slot - w) / 2 : 0;
              const h = grown ? (d.value / max) * 100 : 0;
              const under = hv !== null && on && d.value < hv.value - 0.5;
              const delay = reduced ? 0 : grown && on ? (range === "week" ? k * 22 : j * 9) : 0;
              return (
                <span
                  key={d.date}
                  className="brc-bar"
                  data-on={on}
                  data-hot={on && k === hover}
                  data-under={under}
                  style={{
                    left: `${left}%`,
                    width: on ? `${w}%` : "0%",
                    height: `${on ? h : 0}%`,
                    transitionDelay: `${delay}ms, ${delay}ms, ${delay}ms, 0ms, 0ms`,
                  }}
                />
              );
            })}
            <span className="brc-level" aria-hidden style={{ bottom: `${level * 100}%` }} />
            <span className="brc-ychip" aria-hidden style={{ bottom: `${level * 100}%` }}>
              {hv ? money(hv.value) : ""}
            </span>
          </div>
          {/* A crosshair read out on the axes, like a trading chart: the value
              rides the right edge at the line's height, the day rides the
              bottom under the bar. */}
          <div className="brc-x" aria-hidden>
            <span className="brc-x-ends">
              <span>{label(shown[0].date).slice(4)}</span>
              <span>{label(shown[shown.length - 1].date).slice(4)}</span>
            </span>
            <span className="brc-xchip" style={{ left: `${hover === null ? 50 : Math.min(86, Math.max(14, (hover + 0.5) * slot))}%` }}>
              {hv ? label(hv.date) : ""}
            </span>
          </div>
          <span className="brc-sr" aria-live="polite">
            {hv ? `${label(hv.date)}: ${money(hv.value)}` : ""}
          </span>
        </div>
      </div>
    </>
  );
}

/* A number that rolls: every digit is a strip of 0–9 slid into place, keyed
   from the right so the columns line up as the number changes length. */
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="brc-roll">
      <span className="brc-sr">{value}</span>
      {chars.map((ch, i) => {
        const k = chars.length - i;
        if (!/\d/.test(ch))
          return (
            <span key={`s${k}${ch}`} aria-hidden>
              {ch}
            </span>
          );
        return (
          <span key={k} className="brc-roll-col" aria-hidden>
            <span className="brc-roll-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)`, transitionDelay: `${(k - 1) * 35}ms` }}>
              {DIGITS.map((dg) => (
                <span key={dg}>{dg}</span>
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

/* ------------------------------------------------------------------- idle */
// When nobody is touching the block it plays itself: `tick(n)` runs every
// `every` ms. It stops the moment a pointer or the keyboard arrives, starts
// again `rest` ms after they leave, pauses off screen and never runs under
// reduced motion. Delete the hook and its call to make it wait for a hand.
function useIdle(ref: { current: HTMLElement | null }, tick: (n: number) => void, every = 1800, rest = 2600) {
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
      if (seen && !held) timer = window.setInterval(() => fn.current(n++), every);
    };
    const take = () => {
      held = true;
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
  }, [ref, every, rest]);
}

/* -------------------------------------------------------------------- css */

const css = `
.brc {
  --brc-ink: #17181a;
  --brc-mute: #737270;
  --brc-line: rgba(0, 0, 0, .07);
  width: 340px;
  max-width: 100%;
  box-sizing: border-box;
  color: var(--brc-ink);
  font-family: inherit;
  font-size: 13px;
  -webkit-tap-highlight-color: transparent;
}
.brc-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; margin-bottom: 18px; }
.brc-title { color: var(--brc-mute); font-weight: 500; }
.brc-total { display: flex; align-items: center; gap: 8px; margin-top: 3px; font-size: 34px; font-weight: 500; letter-spacing: -.035em; font-variant-numeric: tabular-nums; }
.brc-delta {
  font-size: 12px; font-weight: 500; letter-spacing: 0;
  padding: 2px 6px; border-radius: 6px;
  color: #12804a; background: #dff3e7;
}
.brc-delta[data-down="true"] { color: #c4363b; background: #fdeced; }
.brc-vs { color: var(--brc-mute); font-size: 12px; margin-top: 2px; }

.brc-seg { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 3px; border-radius: 10px; background: rgba(0,0,0,.06); }
.brc-seg-thumb {
  position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px);
  border-radius: 7.5px; background: #fff;
  box-shadow: 0 0 0 .5px rgba(0,0,0,.06), 0 1px 3px rgba(0,0,0,.1);
  transition: transform .42s cubic-bezier(.3,1.35,.5,1);
}
.brc-seg[data-range="month"] .brc-seg-thumb { transform: translateX(100%); }
.brc-seg-btn {
  all: unset; position: relative; cursor: pointer;
  padding: 5px 11px; border-radius: 7.5px;
  font-size: 12.5px; font-weight: 500; color: var(--brc-mute); text-align: center;
  transition: color .2s;
}
.brc-seg-btn[aria-checked="true"] { color: var(--brc-ink); }
.brc-seg-btn:focus-visible { outline: 2px solid var(--brc-ink); outline-offset: 1px; }

.brc-chart { position: relative; padding-right: 40px; }
.brc-grid { position: absolute; top: 0; left: 0; right: 0; height: 150px; pointer-events: none; }
.brc-gl { position: absolute; left: 0; right: 0; height: 0; border-top: 1px dashed rgba(0,0,0,.08); }
.brc-gl:last-child { border-top: 1px solid rgba(0,0,0,.1); }
.brc-gl span { position: absolute; right: 0; top: -7px; font-size: 10.5px; color: #a3a29e; font-variant-numeric: tabular-nums; }

.brc-plot { position: relative; height: 150px; touch-action: pan-y; cursor: crosshair; outline: none; border-radius: 4px; }
.brc-plot:focus-visible { box-shadow: 0 0 0 2px #f1f1f1, 0 0 0 4px var(--brc-ink); }
.brc-bar {
  position: absolute; bottom: 0;
  border-radius: 4px 4px 1.5px 1.5px;
  background: var(--brc-tone);
  transition:
    left .62s cubic-bezier(.3,1.12,.4,1),
    width .62s cubic-bezier(.3,1.12,.4,1),
    height .7s cubic-bezier(.3,1.25,.45,1),
    background-color .22s,
    opacity .22s,
    transform .5s cubic-bezier(.3,1.9,.5,1);
  transform-origin: 50% 100%;
}
.brc[data-range="month"] .brc-bar { border-radius: 2.5px 2.5px 1px 1px; }
.brc-bar[data-on="false"] { opacity: 0; }
.brc-bar[data-under="true"] { opacity: .16; }
/* the day you point at stands on its toes (and lands back with a bounce) */
.brc-bar[data-hot="true"] { transform: scaleY(1.07) scaleX(1.18); }

.brc-level {
  position: absolute; left: -4px; right: -4px; height: 0;
  border-top: 1.5px solid var(--brc-tone);
  opacity: 0;
  transition: bottom .38s cubic-bezier(.3,1.3,.5,1), opacity .18s;
  pointer-events: none;
}
.brc[data-hover="true"] .brc-level { opacity: .9; }
.brc-ychip {
  position: absolute; right: -40px;
  transform: translateY(50%) scale(.9);
  min-width: 36px; box-sizing: border-box;
  padding: 3px 6px; border-radius: 6px;
  background: var(--brc-tone); color: #fff;
  font-size: 11px; font-weight: 500; text-align: center; white-space: nowrap;
  font-variant-numeric: tabular-nums;
  opacity: 0;
  transition: bottom .38s cubic-bezier(.3,1.3,.5,1), opacity .15s, transform .3s cubic-bezier(.3,1.6,.5,1);
  pointer-events: none;
  z-index: 2;
}
.brc[data-hover="true"] .brc-ychip { opacity: 1; transform: translateY(50%); }
.brc-x { position: relative; height: 20px; margin-top: 6px; font-size: 11px; color: #a3a29e; }
.brc-x-ends { display: flex; justify-content: space-between; line-height: 20px; transition: opacity .15s; }
.brc[data-hover="true"] .brc-x-ends { opacity: 0; }
.brc-xchip {
  position: absolute; top: 0;
  transform: translateX(-50%) scale(.9);
  padding: 2px 7px; border-radius: 6px; line-height: 16px;
  background: var(--brc-tone); color: #fff; font-weight: 500; white-space: nowrap;
  opacity: 0;
  transition: left .38s cubic-bezier(.3,1.3,.5,1), opacity .15s, transform .3s cubic-bezier(.3,1.6,.5,1);
}
.brc[data-hover="true"] .brc-xchip { opacity: 1; transform: translateX(-50%); }

.brc-roll { display: inline-flex; height: 1.2em; line-height: 1.2em; overflow: hidden; position: relative; }
.brc-roll-col { display: inline-block; height: 1.2em; overflow: hidden; }
.brc-roll-strip { display: flex; flex-direction: column; transition: transform .6s cubic-bezier(.25,1.3,.45,1); }
.brc-roll-strip > span { display: block; height: 1.2em; }
.brc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .brc *, .brc *::before { transition-duration: .01ms !important; transition-delay: 0ms !important; }
}
`;
