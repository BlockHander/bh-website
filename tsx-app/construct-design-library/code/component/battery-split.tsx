"use client";
// Construct Design · battery-split. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=battery-split

/**
 * BATTERY SPLIT
 *
 * An energy card on a dark wine-red glass panel. Two columns face each other: on the left what charged you
 * (breaks, walks) in mint, on the right what drained you (meetings) in coral, each with a big serif figure,
 * a thin bar that fills from the outside in and a short note. Under them a strip of small bars rises above
 * and drops below a centre line, one per hour or day, and the footer shows a little battery, the level the
 * period ends at and the net score.
 *
 * A Day, Week, Month switch sits top right. Every change counts the figures up from zero, refills the bars
 * and grows the strip again, with a soft tick. Once it is seen it counts in, then walks Day, Week, Month by
 * itself every few seconds until someone touches it. Up to 404px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BatterySplit title="Energy" period="week" units="time" onPeriodChange={(p) => console.log(p)} />
 *
 * Props
 *   title           the card's name, beside the lightning icon               "Energy"
 *   subtitle        one line under the header                                "Charged by breaks, drained by meetings"
 *   period          which period shows first: "day", "week" or "month"       "day"
 *   units           "score" shows +90 / −95, "time" shows hours and minutes  "score"
 *   accent          colour of everything that charges                        "#86f0b8"
 *   data            your own figures per period, { day, week, month },       three sample periods
 *                   each { charged, drained, ends, endsLabel, strip,
 *                   axis }; a side is { score, minutes, note }; strip
 *                   values are positive charged, negative drained
 *   autoplay        walks Day, Week, Month by                                true
 *                   itself while nobody touches it
 *   sound           a soft tick on each switch (only after a first click)    true
 *   onPeriodChange  called with the period someone picks                     none
 *
 * Keys: the switch is a radio group; the arrow keys move between Day, Week and Month. Reduced motion: no
 * counting, no filling or sweeping bars and no autoplay; the figures show at once.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Period = "day" | "week" | "month";
type Units = "score" | "time";

export type BatterySide = {
  /** points gained or lost */
  score: number;
  /** minutes behind it (break time for charged, meeting time for drained) */
  minutes: number;
  /** one short line under the bar */
  note: string;
};
export type BatteryPeriod = {
  charged: BatterySide;
  drained: BatterySide;
  /** level at the end, 0 to 100 */
  ends: number;
  endsLabel: string;
  /** one value per slot (hour, day...): positive charged, negative drained */
  strip: number[];
  axis: string[];
};

export type BatterySplitProps = {
  title?: string;
  subtitle?: string;
  period?: Period;
  units?: Units;
  /** colour of everything that charges */
  accent?: string;
  data?: Partial<Record<Period, BatteryPeriod>>;
  autoplay?: boolean;
  sound?: boolean;
  onPeriodChange?: (period: Period) => void;
};

const DATA: Record<Period, BatteryPeriod> = {
  day: {
    charged: { score: 90, minutes: 95, note: "3 breaks and a 25m walk" },
    drained: { score: 95, minutes: 340, note: "7 meetings, 2 back to back" },
    ends: 41,
    endsLabel: "Ends the day at",
    strip: [18, 12, -8, -16, -20, 14, 22, -12, -18, -22, -9, 12, -6, 4, 8, 6],
    axis: ["7A", "11A", "3P", "7P", "10P"],
  },
  week: {
    charged: { score: 78, minutes: 76, note: "Best on Friday, +96" },
    drained: { score: 84, minutes: 292, note: "Heaviest on Tuesday, −121" },
    ends: 46,
    endsLabel: "Averages at 6 pm",
    strip: [16, -34, -22, 12, 28, 24, 18],
    axis: ["MON", "WED", "FRI", "SUN"],
  },
  month: {
    charged: { score: 71, minutes: 64, note: "Walked on 19 of 28 days" },
    drained: { score: 80, minutes: 306, note: "112 meetings in November" },
    ends: 43,
    endsLabel: "Averages at 6 pm",
    strip: [6, -14, -22, -6, 4, 18, 14, 8, -10, -18, -12, 2, 20, 16, -4, -30, -34, -26, -8, 10, 12, 4, -6, -10, 2, 22, 26, 18],
    axis: ["NOV 1", "NOV 10", "NOV 19", "NOV 28"],
  },
};
const PERIODS: Period[] = ["day", "week", "month"];
const LABEL: Record<Period, string> = { day: "Day", week: "Week", month: "Month" };

function Num({ side, units, value }: { side: "c" | "d"; units: Units; value: BatterySide }) {
  if (units === "time") {
    const h = Math.floor(value.minutes / 60);
    const m = value.minutes % 60;
    return (
      <span className="bsp-num">
        <b data-to={h}>{h}</b>
        <small>h</small> <b data-to={m} data-pad="">{String(m).padStart(2, "0")}</b>
        <small>m</small>
      </span>
    );
  }
  return (
    <span className="bsp-num">
      <small className="bsp-sign">{side === "c" ? "+" : "−"}</small>
      <b data-to={value.score}>{value.score}</b>
    </span>
  );
}

export default function BatterySplit({
  title = "Energy",
  subtitle = "Charged by breaks, drained by meetings",
  period: periodProp = "day",
  units = "score",
  accent = "#86f0b8",
  data,
  autoplay = true,
  sound = true,
  onPeriodChange,
}: BatterySplitProps) {
  const [period, setPeriod] = useState<Period>(periodProp);
  const [run, setRun] = useState(0);
  useEffect(() => setPeriod(periodProp), [periodProp]);
  const d = data?.[period] ?? DATA[period];
  const max = Math.max(1, ...d.strip.map(Math.abs));
  const lvC = Math.min(1, d.charged.score / 100);
  const lvD = Math.min(1, d.drained.score / 100);
  const net = d.charged.score - d.drained.score;

  const rootRef = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const touch = useRef(-1e9);
  const live = useRef({ sound, autoplay, period });
  live.current = { sound, autoplay, period };

  const tick = (f = 1500) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const W = window as Window & { webkitAudioContext?: typeof AudioContext };
      const C = window.AudioContext ?? W.webkitAudioContext;
      if (!C) return;
      const ctx = audio.current ?? (audio.current = new C());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.05);
    } catch {
      /* silent */
    }
  };
  useEffect(() => () => void audio.current?.close(), []);

  // every change of period or units counts the figures up again, in one short rAF loop
  // (a layout effect, so the remounted figures never flash their final value first)
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || run === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-to]"));
    els.forEach((el) => (el.textContent = el.dataset.pad !== undefined ? "00" : "0"));
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / 1100);
      const e = 1 - Math.pow(1 - t, 3);
      els.forEach((el) => {
        const v = Math.round(Number(el.dataset.to) * e);
        el.textContent = el.dataset.pad !== undefined ? String(v).padStart(2, "0") : String(v);
      });
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, period, units]);

  // units from outside count again too
  const firstUnits = useRef(true);
  useEffect(() => {
    if (firstUnits.current) {
      firstUnits.current = false;
      return;
    }
    setRun((r) => r + 1);
  }, [units, accent, periodProp]);

  // the demo: count in once it is seen, then walk Day, Week, Month
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let vis = false;
    let seen = false;
    let dead = false;
    let timer = 0;
    const loop = () => {
      timer = window.setTimeout(() => {
        if (dead) return;
        if (vis && !document.hidden && live.current.autoplay && performance.now() - touch.current > 6000) {
          const next = PERIODS[(PERIODS.indexOf(live.current.period) + 1) % PERIODS.length];
          setPeriod(next);
          setRun((r) => r + 1);
        }
        loop();
      }, 4200);
    };
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !seen) {
        seen = true;
        window.setTimeout(() => !dead && setRun((r) => r + 1), 500);
        loop();
      }
    });
    io.observe(root);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const pick = (p: Period) => {
    touch.current = performance.now();
    if (p !== period) onPeriodChange?.(p);
    setPeriod(p);
    setRun((r) => r + 1);
    tick(p === "day" ? 1500 : p === "week" ? 1700 : 1900);
  };
  const onSegKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = PERIODS.indexOf(period);
    let j = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % 3;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i + 2) % 3;
    if (j < 0) return;
    e.preventDefault();
    pick(PERIODS[j]);
    (e.currentTarget.children[j] as HTMLElement | undefined)?.focus();
  };
  const go = run > 0 ? " bsp-go" : "";

  return (
    <div
      ref={rootRef}
      className="bsp-root"
      style={{ "--acc": accent } as CSSProperties}
      onPointerDown={() => (touch.current = performance.now())}
    >
      <style>{CSS}</style>
      <div className="bsp-head">
        <span className="bsp-title">
          <i className="bsp-ico">
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M9 1.8 4 9h3.6L7 14.2 12 7H8.4z" />
            </svg>
          </i>
          {title}
        </span>
        <div className="bsp-seg" role="radiogroup" aria-label="Period" onKeyDown={onSegKey}>
          {PERIODS.map((p) => (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={period === p}
              tabIndex={period === p ? 0 : -1}
              className={period === p ? "bsp-on" : undefined}
              onClick={() => pick(p)}
            >
              {LABEL[p]}
            </button>
          ))}
          <i className="bsp-thumb" style={{ transform: `translateX(${PERIODS.indexOf(period) * 100}%)` }} aria-hidden="true" />
        </div>
      </div>
      <p className="bsp-sub">{subtitle}</p>
      <div className="bsp-cols" key={`${period}-${run}`}>
        {(["c", "d"] as const).map((side) => {
          const v = side === "c" ? d.charged : d.drained;
          return (
            <div key={side} className={`bsp-col bsp-${side}${go}`} aria-label={`${side === "c" ? "Charged" : "Drained"}: ${units === "time" ? `${Math.floor(v.minutes / 60)} hours ${v.minutes % 60} minutes` : `${side === "c" ? "plus" : "minus"} ${v.score}`}`} role="group">
              <Num side={side} units={units} value={v} />
              <span className="bsp-cap" aria-hidden="true">
                {side === "c" ? (units === "time" ? "On breaks" : "Charged") : units === "time" ? "In meetings" : "Drained"}
                {period !== "day" && <em> / day</em>}
              </span>
              <span className="bsp-bar" aria-hidden="true">
                <span className="bsp-fill" style={{ "--lv": side === "c" ? lvC : lvD } as CSSProperties}>
                  <i />
                </span>
              </span>
              <span className="bsp-note" aria-hidden="true">
                {v.note}
              </span>
            </div>
          );
        })}
      </div>
      <div className={`bsp-strip${go}`} key={`s-${period}-${run}`} aria-hidden="true">
        <div className="bsp-bars" style={{ "--bw": `${d.strip.length <= 8 ? 10 : d.strip.length <= 18 ? 6 : 5}px` } as CSSProperties}>
          {d.strip.map((v, i) => (
            <i
              key={i}
              className={v >= 0 ? "bsp-up" : "bsp-dn"}
              style={{ "--h": (Math.abs(v) / max).toFixed(3), "--k": i, "--n": d.strip.length } as CSSProperties}
            />
          ))}
        </div>
        <div className="bsp-axis">
          {d.axis.map((a) => (
            <span key={a}>{a}</span>
          ))}
        </div>
      </div>
      <div className="bsp-foot">
        <span className="bsp-batt" aria-hidden="true">
          <i style={{ "--lv": d.ends / 100 } as CSSProperties} />
        </span>
        <span className="bsp-ends">
          {d.endsLabel} <b>{d.ends}%</b>
        </span>
        <span className="bsp-net">
          Net{" "}
          <b className={net >= 0 ? "bsp-pos" : undefined}>
            {net >= 0 ? "+" : "−"}
            {Math.abs(net)}
          </b>
        </span>
      </div>
    </div>
  );
}

const CSS = `
.bsp-root,.bsp-root *,.bsp-root *::before,.bsp-root *::after{box-sizing:border-box}
.bsp-root{position:relative;width:min(100%,404px);padding:15px 16px 13px;border-radius:24px;color:#fff6f2;text-align:left;line-height:1.25;
  font-family:-apple-system,"SF Pro Display","SF Pro Text",system-ui,"Segoe UI",Roboto,sans-serif;-webkit-font-smoothing:antialiased;
  --drain:#ff8a6a;
  background:
    radial-gradient(70% 55% at 100% -4%,rgba(214,158,72,.3),transparent 72%),
    radial-gradient(70% 70% at 0% 40%,rgba(122,28,48,.75),transparent 74%),
    radial-gradient(60% 50% at 80% 110%,rgba(150,52,40,.5),transparent 76%),
    linear-gradient(180deg,#30121a,#1a090e);
  box-shadow:inset 0 0 0 1px rgba(255,226,214,.13),inset 0 1px 0 rgba(255,240,232,.16),0 26px 60px -24px rgba(110,24,40,.9),0 2px 6px rgba(0,0,0,.35),
    50px -50px 120px -60px rgba(214,150,70,.45),-60px 60px 140px -50px rgba(122,28,48,.7)}
.bsp-root svg{display:block;max-width:none}
.bsp-head{display:flex;align-items:center;justify-content:space-between;height:26px}
.bsp-title{display:flex;align-items:center;gap:9px;font-size:15px;font-weight:500;letter-spacing:-.01em}
.bsp-ico{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:rgba(255,236,228,.14);box-shadow:inset 0 0 0 1px rgba(255,236,228,.12)}
.bsp-ico svg{width:13px;height:13px;fill:#ffe9e1}
.bsp-seg{position:relative;display:grid;grid-template-columns:repeat(3,54px);padding:2px;border-radius:9px;background:rgba(0,0,0,.22);box-shadow:inset 0 0 0 1px rgba(255,226,214,.1)}
.bsp-seg button{all:unset;position:relative;z-index:1;cursor:pointer;text-align:center;padding:3px 0;border-radius:7px;font-size:12px;font-weight:500;color:rgba(255,236,228,.55);transition:color .25s}
.bsp-seg button:hover,.bsp-seg button.bsp-on{color:#fff6f2}
.bsp-seg button:focus-visible{outline:2px solid #fff6f2;outline-offset:-1px}
.bsp-thumb{position:absolute;left:2px;top:2px;bottom:2px;width:54px;border-radius:7px;background:rgba(255,236,228,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.12);transition:transform .45s cubic-bezier(.3,1.3,.5,1)}
.bsp-sub{margin:7px 0 0;font-size:12.5px;color:rgba(255,236,228,.6)}
.bsp-cols{display:grid;grid-template-columns:1fr 1fr;margin-top:12px}
.bsp-col{display:flex;flex-direction:column;min-width:0}
.bsp-d{padding-left:16px;border-left:1px solid rgba(255,226,214,.12)}
.bsp-c{padding-right:16px}
.bsp-num{display:flex;align-items:baseline;height:48px;white-space:nowrap;font-variant-numeric:tabular-nums}
.bsp-num b{font-family:ui-serif,"New York","Iowan Old Style","Palatino Linotype",Georgia,serif;font-weight:500;font-size:48px;line-height:48px;letter-spacing:-.035em}
.bsp-num small{margin:0 6px 0 2px;font-size:17px;font-weight:400;color:rgba(255,236,228,.6)}
.bsp-num small:last-child{margin-right:0}
.bsp-num .bsp-sign{margin:0 2px 0 0;font-size:34px;font-weight:300;color:#fff6f2;align-self:baseline}
.bsp-cap{margin-top:4px;font-size:10.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,236,228,.62)}
.bsp-cap em{font-style:normal;letter-spacing:.04em;text-transform:none;color:rgba(255,236,228,.42)}
.bsp-bar{position:relative;height:4px;margin-top:10px;border-radius:2px;background:rgba(255,236,228,.1);overflow:hidden}
.bsp-fill{position:absolute;inset:0;border-radius:2px;transform:scaleX(var(--lv));overflow:hidden}
.bsp-c .bsp-fill{transform-origin:0 50%;background:linear-gradient(90deg,color-mix(in srgb,var(--acc) 45%,transparent),var(--acc))}
.bsp-d .bsp-fill{transform-origin:100% 50%;background:linear-gradient(270deg,color-mix(in srgb,var(--drain) 45%,transparent),var(--drain))}
.bsp-fill i{position:absolute;inset:0;background:linear-gradient(90deg,transparent 30%,rgba(255,255,255,.95) 50%,transparent 70%);transform:translateX(-100%);animation:bsp-sweep 3.6s cubic-bezier(.5,0,.3,1) 1.2s infinite}
.bsp-d .bsp-fill i{animation-name:bsp-sweep-l}
.bsp-go .bsp-fill{animation:bsp-charge 1.1s cubic-bezier(.2,.8,.2,1) both}
.bsp-go.bsp-d .bsp-fill{animation-delay:.12s}
.bsp-go .bsp-fill i{animation-delay:.5s}
@keyframes bsp-charge{from{transform:scaleX(0)}}
@keyframes bsp-sweep{0%{transform:translateX(-100%)}38%,100%{transform:translateX(100%)}}
@keyframes bsp-sweep-l{0%{transform:translateX(100%)}38%,100%{transform:translateX(-100%)}}
.bsp-note{margin-top:8px;font-size:11.5px;color:rgba(255,236,228,.6);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bsp-strip{margin-top:16px}
.bsp-bars{position:relative;display:flex;align-items:center;gap:3px;height:38px;padding:0 1px}
.bsp-bars::before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(255,226,214,.14)}
.bsp-bars i{position:relative;flex:1;height:100%;display:flex;justify-content:center}
.bsp-bars i::after{content:"";position:absolute;width:min(100%,var(--bw,6px));height:max(3px,calc(50% * var(--h) - 1px));border-radius:3px}
.bsp-up::after{bottom:calc(50% + 1px);transform-origin:50% 100%;background:var(--acc);opacity:.92}
.bsp-dn::after{top:calc(50% + 1px);transform-origin:50% 0;background:var(--drain);opacity:.85}
.bsp-go .bsp-bars i::after{animation:bsp-grow .6s cubic-bezier(.2,.9,.3,1.15) calc(var(--k) * (520ms / var(--n))) both}
@keyframes bsp-grow{from{transform:scaleY(0)}}
.bsp-axis{display:flex;justify-content:space-between;margin-top:5px;font-size:9.5px;font-weight:500;letter-spacing:.1em;color:rgba(255,236,228,.45)}
.bsp-foot{display:flex;align-items:center;gap:9px;margin-top:12px;padding-top:11px;border-top:1px solid rgba(255,226,214,.1);font-size:12.5px;color:rgba(255,236,228,.66)}
.bsp-batt{position:relative;width:25px;height:12px;border-radius:3.5px;box-shadow:inset 0 0 0 1px rgba(255,236,228,.5);padding:2px}
.bsp-batt::after{content:"";position:absolute;right:-3px;top:4px;width:2px;height:4px;border-radius:0 1px 1px 0;background:rgba(255,236,228,.5)}
.bsp-batt i{display:block;height:100%;border-radius:1.5px;background:var(--acc);transform-origin:0 50%;transform:scaleX(var(--lv));transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.bsp-ends b,.bsp-net b{font-family:ui-serif,"New York","Iowan Old Style",Georgia,serif;font-weight:600;font-size:15px;color:#fff6f2}
.bsp-net{margin-left:auto}
.bsp-net b{color:var(--drain)}
.bsp-net b.bsp-pos{color:var(--acc)}
@media (prefers-reduced-motion:reduce){.bsp-root *{animation:none!important;transition:none!important}}
`;
