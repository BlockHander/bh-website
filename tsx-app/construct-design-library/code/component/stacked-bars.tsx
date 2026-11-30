"use client";
// Construct Design · stacked-bars. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stacked-bars

/**
 * STACKED BARS
 *
 * A week of traffic as a widget: the week's total huge, then seven tall bars
 * on grey tracks, each a quiet grey stack of its three sources and today's in
 * full tone (Organic in the tone, Paid and Referral in lighter steps of it). Point
 * at a day and its bar lights up in full, split by a hairline, while the big
 * number becomes that day's and the legend reads its split. Point at a source in the legend and
 * the chart isolates it: the other sources fold away and the scale re-fits,
 * so you can actually read it. Left alone on screen, it walks slowly across
 * the days and now and then isolates a source.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. Swap DAYS,
 * SERIES and LAST_WEEK for your own numbers; the scale works itself out.
 *
 *   <StackedBars label="Traffic" />
 *
 * Props
 *   label     what is being counted                          "Traffic"
 *   tone      the sources' colour (Organic full, the others lighter steps)  "#17181a"
 *   today     which day is today, 0 = Monday                 6
 *   autoplay  walks the days while nobody's there            true
 *   sound     a tick as you move from day to day, a click on a source
 *             (never for the autoplay; silent under <html data-cd-mute="1">)  true
 *
 * Autoplay: only while it's on screen, nobody's pointing at it and nothing in
 * it has focus. It stops the moment a pointer comes in or it gets focus (and
 * leaves the chart as it was), and starts again 1.5s after they leave.
 * Remove it with autoplay={false}.
 *
 * Keyboard: Tab to the chart, Left/Right walk the days, Escape lets go.
 * Tab on to the legend to isolate a source. A screen reader hears each
 * day's numbers as you move.
 * Reduced motion: no autoplay; the bars appear and re-fit without growing.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent } from "react";

type Props = {
  label?: string;
  tone?: string;
  today?: number;
  autoplay?: boolean;
  sound?: boolean;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}


const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const SERIES = [
  { name: "Organic", values: [470, 540, 500, 590, 620, 430, 640] },
  { name: "Paid", values: [230, 280, 260, 300, 330, 200, 360] },
  { name: "Referral", values: [120, 140, 140, 150, 170, 130, 180] },
];
const LAST_WEEK = 6050;
// The other two sources are lighter steps of `tone`.
const PAID = "color-mix(in srgb, var(--tone) 52%, #fff)";
const REFERRAL = "color-mix(in srgb, var(--tone) 24%, #fff)";

// A fine film grain for the card: fractal noise as a tiny SVG, a few percent dark.
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 -.45'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='.06'/%3E%3C/svg%3E")`;

// The autoplay walk: each day in turn, a breath, then each source on its own.
type Step = { day: number | null; solo: number | null };
const WALK: Step[] = [
  ...DAYS.map((_, d) => ({ day: d, solo: null })),
  { day: null, solo: null },
  { day: null, solo: 0 },
  { day: null, solo: 1 },
  { day: null, solo: 2 },
  { day: null, solo: null },
];

const fmt = (n: number) => n.toLocaleString("en-US");
const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);

export default function StackedBars({ label = "Traffic", tone = "#17181a", today: todayProp = 6, autoplay = true, sound = true }: Props) {
  const blip = useBlip(sound);
  const today = Math.min(DAYS.length - 1, Math.max(0, Math.round(todayProp)));
  const root = useRef<HTMLDivElement>(null);
  const [grown, setGrown] = useState(false); // false until mounted, so the bars grow in
  const [intro, setIntro] = useState(true); // the first grow is staggered wider
  const [active, setActive] = useState<number | null>(null); // the day under the pointer / keys
  const [solo, setSolo] = useState<number | null>(null); // the isolated series

  useEffect(() => {
    const r = requestAnimationFrame(() => setGrown(true));
    const t = setTimeout(() => setIntro(false), 1100);
    return () => {
      cancelAnimationFrame(r);
      clearTimeout(t);
    };
  }, []);

  const totals = useMemo(() => DAYS.map((_, d) => SERIES.reduce((a, s) => a + s.values[d], 0)), []);
  const weekTotal = sum(totals);
  const change = Math.round(((weekTotal - LAST_WEEK) / LAST_WEEK) * 100);
  // The scale: the tallest bar fills ~88% of its track; isolating re-fits it.
  const top = (solo === null ? Math.max(...totals) : Math.max(...SERIES[solo].values)) / 0.88;

  const big =
    active === null
      ? solo === null
        ? weekTotal
        : sum(SERIES[solo].values)
      : solo === null
        ? totals[active]
        : SERIES[solo].values[active];

  const dayName = active === null ? "" : `${DAYS[active]}${active === today ? " · today" : ""}`;
  const sub =
    active === null
      ? solo === null
        ? (
            <>
              this week ·{" "}
              <em className="skb-change" data-up={change >= 0}>
                {change >= 0 ? "+" : "−"}
                {Math.abs(change)}%
              </em>
            </>
          )
        : `${SERIES[solo].name} · this week`
      : solo === null
        ? dayName
        : `${SERIES[solo].name} · ${DAYS[active].slice(0, 3)}`;

  // AUTOPLAY. `idle` is true while it's on screen, nobody's pointing at it and
  // nothing in it has focus (and motion is welcome).
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1500);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [autoplay]);

  // The demo: one step of the walk every 1.7s, picking up where it left off.
  const walk = useRef(0);
  useEffect(() => {
    if (!idle) return;
    const go = () => {
      const s = WALK[walk.current % WALK.length];
      walk.current++;
      setActive(s.day);
      setSolo(s.solo);
    };
    const first = window.setTimeout(go, 900);
    const every = window.setInterval(go, 1700);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [idle]);

  const pick = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const d = Math.min(DAYS.length - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * DAYS.length)));
    if (d !== active) blip({ f: 2600 + d * 160, d: 0.014, g: 0.024, noise: true });
    setActive(d);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const last = DAYS.length - 1;
    let next: number | null = active;
    if (e.key === "ArrowRight") next = active === null ? 0 : Math.min(last, active + 1);
    else if (e.key === "ArrowLeft") next = active === null ? last : Math.max(0, active - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else if (e.key === "Escape") next = null;
    else return;
    e.preventDefault();
    if (next !== null && next !== active) blip({ f: 2600 + next * 160, d: 0.014, g: 0.024, noise: true });
    setActive(next);
  };

  const spoken =
    active === null
      ? ""
      : `${DAYS[active]}: ${SERIES.map((s) => `${s.name} ${fmt(s.values[active])}`).join(", ")}. Total ${fmt(totals[active])}.`;

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="skb" data-intro={intro} data-active={active !== null} data-solo={solo !== null} style={{ "--tone": tone, "--k1": PAID, "--k2": REFERRAL, "--grain": GRAIN } as CSSProperties}>
        <div className="skb-top">
          <span className="skb-label">
            <i aria-hidden />
            {label}
          </span>
          <span className="skb-aside" aria-hidden>
            Sessions
          </span>
        </div>

        <div className="skb-head">
          <div className="skb-read">
            <span key={big} className="skb-big">
              {fmt(big)}
            </span>
            <span className="skb-sub">{sub}</span>
          </div>

          <div className="skb-legend" onPointerLeave={() => setSolo(null)}>
            {SERIES.map((s, k) => (
              <button
                key={s.name}
                type="button"
                className="skb-key"
                data-k={k}
                data-off={solo !== null && solo !== k}
                aria-pressed={solo === k}
                onPointerEnter={() => setSolo(k)}
                onFocus={() => setSolo(k)}
                onBlur={() => setSolo(null)}
                onClick={() => {
                  blip({ f: 1500, to: 1000, d: 0.026, g: 0.03, type: "triangle" });
                  setSolo((v) => (v === k ? null : k));
                }}
              >
                <i aria-hidden />
                <span>{s.name}</span>
                <b>{fmt(active === null ? sum(s.values) : s.values[active])}</b>
              </button>
            ))}
          </div>
        </div>

        <div
          className="skb-bars"
          role="group"
          aria-roledescription="chart"
          aria-label={`${label} per day this week, by source. Use the arrow keys to read each day.`}
          tabIndex={0}
          onPointerMove={pick}
          onPointerDown={pick}
          onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
          onKeyDown={onKey}
          onBlur={() => setActive(null)}
        >
          {DAYS.map((day, d) => {
            const shown = solo === null ? totals[d] : SERIES[solo].values[d];
            return (
              <div key={day} className="skb-col" data-on={active === d} data-today={d === today} style={{ "--i": d } as CSSProperties}>
                <div className="skb-track">
                  <div className="skb-fill" style={{ height: grown ? `${((shown / top) * 100).toFixed(2)}%` : "0%" }}>
                    {SERIES.map((s, k) => (
                      <span
                        key={s.name}
                        className="skb-seg"
                        data-k={k}
                        style={{ flexGrow: solo === null || solo === k ? s.values[d] : 0 }}
                      />
                    ))}
                  </div>
                </div>
                <span className="skb-day" aria-hidden>
                  {day.slice(0, 1)}
                </span>
              </div>
            );
          })}
        </div>

        <span className="skb-sr" aria-live="polite">
          {spoken}
        </span>
      </div>
    </>
  );
}

const css = `
.skb {
  --tone: #17181a;
  --card: #fff;
  --rest: #f1f1f1;
  --spring: cubic-bezier(.3, 1.25, .5, 1);
  position: relative;
  box-sizing: border-box;
  width: 300px;
  padding: 18px 20px 18px;
  border-radius: 22px;
  background: var(--card);
  color: #17181a;
  font-family: inherit;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .04),
    0 1px 2px rgb(0 0 0 / .04),
    0 10px 30px -14px rgb(0 0 0 / .14);
  user-select: none;
  -webkit-user-select: none;
}
.skb-top { display: flex; align-items: center; justify-content: space-between; height: 18px; }
.skb-label { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; line-height: 1; color: #737270; }
.skb-label i { width: 6px; height: 6px; border-radius: 99px; background: var(--tone); flex: none; }
.skb-aside { font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace; color: #8a8a8a; }

.skb-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; margin-top: 16px; }
.skb-read { display: grid; min-width: 0; }
.skb-big {
  font-size: 52px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
  animation: skb-in 260ms cubic-bezier(.2, .8, .2, 1);
}
@keyframes skb-in { from { opacity: .35; transform: translateY(3px); } }
.skb-change { font-style: normal; color: #2f9e5f; }
.skb-change[data-up="false"] { color: #e5484d; }
.skb-sub {
  margin-top: 6px;
  font-size: 13px;
  line-height: 16px;
  color: #8a8a8a;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.skb-legend { display: grid; gap: 1px; margin: 0 -6px 0 0; flex: none; }
.skb-key {
  display: grid;
  grid-template-columns: 8px auto 38px;
  align-items: center;
  gap: 7px;
  height: 18px;
  padding: 0 6px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: #8a8a8a;
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
  transition: opacity 180ms ease, background-color 160ms ease;
}
.skb-key:hover, .skb-key[aria-pressed="true"] { background: #f1f1f1; color: #17181a; }
.skb-key:focus-visible { outline: 2px solid var(--tone); outline-offset: 0; }
.skb-key[data-off="true"] { opacity: .4; }
.skb-key i { width: 8px; height: 8px; border-radius: 3px; background: var(--kc); }
.skb-key[data-k="0"] { --kc: var(--tone); }
.skb-key[data-k="1"] { --kc: var(--k1); }
.skb-key[data-k="2"] { --kc: var(--k2); }
.skb-key b {
  font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  text-align: right;
  color: #8a8a8a;
}

.skb-bars {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin: 18px -4px 0;
  border-radius: 10px;
  outline: none;
  touch-action: pan-y;
  cursor: default;
}
.skb-bars:focus-visible { box-shadow: 0 0 0 2px var(--tone); }
.skb-col { display: grid; justify-items: center; gap: 9px; }
.skb-track {
  position: relative;
  width: 24px;
  height: 104px;
  border-radius: 7px;
  background: var(--rest);
  overflow: hidden;
  transition: box-shadow 300ms ease;
}

.skb-fill {
  /* resting bars: a quiet grey stack; only today and the day you point at carry the tone */
  --c0: #cfcfce;
  --c1: #dcdcdb;
  --c2: #e6e6e5;
  position: absolute; left: 0; right: 0; bottom: 0;
  display: flex;
  flex-direction: column-reverse;
  border-radius: 7px;
  overflow: hidden;
  transition: height 560ms var(--spring) calc(var(--i) * 22ms), opacity 200ms ease;
}
.skb[data-intro="true"] .skb-fill { transition: height 760ms var(--spring) calc(80ms + var(--i) * 60ms); }
/* today, and the day you point at: the sources in full colour */
.skb-col[data-today="true"] .skb-fill,
.skb-col[data-on="true"] .skb-fill { --c0: var(--tone); --c1: var(--k1); --c2: var(--k2); }
/* pointing at a day: the rest step back to their soft tints */
.skb[data-active="true"] .skb-col[data-on="false"] .skb-fill {
  --c0: #cfcfce;
  --c1: #dcdcdb;
  --c2: #e6e6e5;
  opacity: .7;
}
.skb-seg {
  flex: 0 1 0px;
  min-height: 0;
  box-sizing: border-box;
  border-top: 0 solid var(--card);
  background-clip: padding-box;
  transition: flex-grow 560ms var(--spring), background-color 220ms ease, border-top-width 220ms ease;
}
.skb-seg[data-k="0"] { background-color: var(--c0); }
.skb-seg[data-k="1"] { background-color: var(--c1); }
.skb-seg[data-k="2"] { background-color: var(--c2); }
.skb[data-solo="false"] .skb-col[data-on="true"] .skb-seg:not(:last-child),
.skb[data-solo="false"][data-active="false"] .skb-col[data-today="true"] .skb-seg:not(:last-child) { border-top-width: 2px; }
.skb-day {
  font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  color: #a3a3a0;
  transition: color 160ms ease;
}
.skb-col[data-today="true"] .skb-day, .skb-col[data-on="true"] .skb-day { color: #17181a; }

.skb-sr {
  position: absolute; width: 1px; height: 1px; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .skb-big { animation: none; }
  .skb-fill, .skb[data-intro="true"] .skb-fill, .skb-seg, .skb-track { transition: opacity 120ms ease; }
}
`;
