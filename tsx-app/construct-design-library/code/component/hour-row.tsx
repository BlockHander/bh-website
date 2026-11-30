"use client";
// Construct Design · hour-row. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=hour-row

/**
 * HOUR ROW
 *
 * The hours of a day as a row you choose from: the temperature, a thin
 * drawn glyph and the time for each. The chosen hour lifts and turns to
 * ink, and a small sun of that hour's own light sits behind it: pale peach
 * in the morning, yellow at noon, orange in the afternoon, coral and lilac
 * at dusk. Choose another and the light slides along the row and changes
 * colour on the way.
 *
 * Left alone, it steps through the day by itself, and stops for a few
 * seconds when you touch it.
 *
 * One file, React only.
 *
 *   <HourRow unit="C" onChange={(hour) => setHour(hour)} />
 *
 * Props
 *   hours      { hour, temp (°C), kind } for each column, 5 to 8 of them      seven, 09:00 to 21:00
 *              kind: "sun" | "cloud" | "low" | "dusk" | "night"
 *   value      the hour chosen at the start                                   15
 *   unit       "C" | "F"                                                      "C"
 *   glow       the sun behind the chosen hour                                 true
 *   autoplay   step through the day when nobody is touching it                true
 *   sound      a fine tick on each choice (silent under
 *              <html data-cd-mute="1"> and before the first gesture)          true
 *   onChange   called with the chosen hour
 *
 * Keyboard: it is a listbox. ←/→ move, Home/End jump to the ends.
 * Reduced motion: no autoplay; the light moves without the slide.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Kind = "sun" | "cloud" | "low" | "dusk" | "night";
type Hour = { hour: number; temp: number; kind: Kind };
type Props = {
  hours?: Hour[];
  value?: number;
  unit?: "C" | "F";
  glow?: boolean;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (hour: number) => void;
};

const HOURS: Hour[] = [
  { hour: 9, temp: 22, kind: "sun" },
  { hour: 11, temp: 26, kind: "sun" },
  { hour: 13, temp: 29, kind: "cloud" },
  { hour: 15, temp: 31, kind: "sun" },
  { hour: 17, temp: 29, kind: "sun" },
  { hour: 19, temp: 25, kind: "low" },
  { hour: 21, temp: 21, kind: "night" },
];

/* the light of an hour: [centre, bloom] */
const LIGHT: [number, string, string][] = [
  [7, "#ffbe8e", "#ffe0c4"],
  [12, "#ffe58a", "#fff0bd"],
  [16, "#f4662f", "#fbb46a"],
  [19.5, "#f0706a", "#f5b9c2"],
  [21, "#b79be0", "#cfd0f2"],
];
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const blend = (a: string, b: string, t: number) => {
  const x = hex(a);
  const y = hex(b);
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(" ")})`;
};
function lightAt(h: number): [string, string] {
  const x = Math.min(21, Math.max(7, h));
  let i = 0;
  while (i < LIGHT.length - 2 && x > LIGHT[i + 1][0]) i++;
  const t = (x - LIGHT[i][0]) / (LIGHT[i + 1][0] - LIGHT[i][0]);
  return [blend(LIGHT[i][1], LIGHT[i + 1][1], t), blend(LIGHT[i][2], LIGHT[i + 1][2], t)];
}

function Glyph({ kind }: { kind: Kind }) {
  if (kind === "night")
    return (
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M18.6 17.9a7 7 0 0 1-7.4-9.6 7 7 0 1 0 9.2 8.9 7 7 0 0 1-1.8.7Z" />
      </svg>
    );
  if (kind === "dusk" || kind === "low")
    return (
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M8.4 18a5.6 5.6 0 0 1 11.2 0" />
        <path d="M4 18h20" />
        {kind === "dusk" ? <path d="M8 22h12" /> : null}
        {[-60, -30, 0, 30, 60].map((r) => (
          <path key={r} d="M14 9.4V7" transform={`rotate(${r} 14 18)`} />
        ))}
      </svg>
    );
  if (kind === "cloud")
    return (
      <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
        <path d="M9.2 20.5a4.2 4.2 0 0 1-.5-8.4 5.6 5.6 0 0 1 10.6 1.3 3.6 3.6 0 0 1-.3 7.1Z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" aria-hidden>
      <circle cx="14" cy="14" r="4.6" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
        <path key={r} d="M14 6.6V4.4" transform={`rotate(${r} 14 14)`} />
      ))}
    </svg>
  );
}

export default function HourRow({ hours = HOURS, value = 15, unit = "C", glow = true, autoplay = true, sound = true, onChange }: Props) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const list = hours.length ? hours : HOURS;
  const start = Math.max(0, list.findIndex((h) => h.hour === value));
  const [sel, setSel] = useState(start);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => setSel(Math.max(0, list.findIndex((h) => h.hour === value))), [value, list]);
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
      void audio.current?.close().catch(() => {});
    };
  }, []);

  const tick = useCallback(
    (n: number) => {
      if (!sound || document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (audio.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.026, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(1300 + n * 60, t);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.03);
      } catch {
        /* sound is a nicety */
      }
    },
    [sound],
  );

  const choose = (i: number) => {
    const n = Math.min(list.length - 1, Math.max(0, i));
    touched.current = performance.now();
    if (n === sel) return;
    tick(n);
    setSel(n);
    onChange?.(list[n].hour);
  };

  // the demo: the day steps on by itself
  useEffect(() => {
    if (!autoplay || calm || !live) return;
    const t = window.setInterval(() => {
      if (performance.now() - touched.current < 4000) return;
      setSel((s) => (s + 1) % list.length);
    }, 1700);
    return () => window.clearInterval(t);
  }, [autoplay, calm, live, list.length]);

  const onKey = (e: RKeyboardEvent) => {
    const to = e.key === "ArrowRight" || e.key === "ArrowDown" ? sel + 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? sel - 1 : e.key === "Home" ? 0 : e.key === "End" ? list.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    choose(to);
  };

  const [a, b] = lightAt(list[sel].hour);
  const deg = (c: number) => Math.round(unit === "F" ? (c * 9) / 5 + 32 : c);
  return (
    <div
      ref={root}
      className="hrw-row"
      role="listbox"
      aria-label="Hours"
      aria-orientation="horizontal"
      aria-activedescendant={`${id}-${sel}`}
      tabIndex={0}
      onKeyDown={onKey}
      style={{ "--hrw-n": list.length, "--hrw-i": sel, "--hrw-a": a, "--hrw-b": b } as CSSProperties}
    >
      <style>{css}</style>
      {glow ? <span className="hrw-sun" aria-hidden /> : null}
      {list.map((h, i) => (
        <div key={h.hour} id={`${id}-${i}`} role="option" aria-selected={i === sel} className="hrw-hour" data-on={i === sel} onPointerDown={() => choose(i)}>
          <b>{deg(h.temp)}°</b>
          <Glyph kind={h.kind} />
          <span>{h.hour}:00</span>
        </div>
      ))}
      <span className="hrw-line" aria-hidden />
    </div>
  );
}

const css = `
.hrw-row {
  position: relative; display: grid; grid-template-columns: repeat(var(--hrw-n), 1fr); width: 372px; max-width: 100%; padding: 26px 0 14px; box-sizing: border-box;
  color: #1b1a19; font-family: inherit; font-size: 14px; line-height: 1.15; user-select: none; -webkit-user-select: none; -webkit-font-smoothing: antialiased; isolation: isolate; border-radius: 18px;
}
.hrw-row *, .hrw-row *::before, .hrw-row *::after { box-sizing: border-box; }
.hrw-row svg { max-width: none; }
.hrw-row:focus-visible { outline: 2px solid #1b1a19; outline-offset: 6px; }
.hrw-hour { display: grid; justify-items: center; gap: 8px; padding: 8px 0 10px; color: rgba(27,26,25,.42); cursor: pointer; transition: transform .38s cubic-bezier(.3,1.5,.5,1), color .25s; -webkit-tap-highlight-color: transparent; }
.hrw-hour b { font-size: 13.5px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.hrw-hour span { font-size: 11.5px; font-variant-numeric: tabular-nums; }
.hrw-hour svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.35; stroke-linecap: round; stroke-linejoin: round; transition: transform .38s cubic-bezier(.3,1.5,.5,1); }
.hrw-hour:hover { color: rgba(27,26,25,.7); }
.hrw-hour:active svg { transform: scale(.9); }
.hrw-hour[data-on="true"] { color: #1b1a19; transform: translateY(-9px); }
.hrw-hour[data-on="true"] svg { stroke-width: 1.65; transform: scale(1.12); }
/* the sun of the chosen hour: a hot centre in a wide bloom, sliding under the row */
.hrw-sun {
  position: absolute; z-index: -1; top: 50%; left: calc((var(--hrw-i) + .5) * 100% / var(--hrw-n)); width: 132px; height: 132px; margin: -76px 0 0 -66px; border-radius: 50%;
  background: radial-gradient(closest-side, var(--hrw-a) 0%, var(--hrw-b) 46%, transparent 100%); opacity: .78; filter: blur(5px);
  transition: left .62s cubic-bezier(.3,1.25,.4,1), background .6s; animation: hrw-breathe 5.5s ease-in-out infinite;
}
@keyframes hrw-breathe { 50% { transform: scale(1.08); opacity: .9; } }
.hrw-line { position: absolute; left: 6px; right: 6px; bottom: 0; height: 2px; border-radius: 2px; background: #1b1a19; }
@media (prefers-reduced-motion: reduce) {
  .hrw-sun { transition: none; animation: none; }
  .hrw-hour, .hrw-hour svg { transition: none; }
}
`;
