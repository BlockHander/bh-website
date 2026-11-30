"use client";
// Construct Design · lift. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=lift

/**
 * LIFT · iPhone app screen (Health)
 *
 * The logger in the middle of a workout. One exercise at a time, in a big
 * condensed face: the sets as a plain table (set, last time, kg, reps), the
 * set you're on opened up with weight and rep steppers and a round tick.
 *
 * Tick the set and the rest timer takes over: a red circle grows out of the
 * tick button until it fills the screen, with the countdown huge in the
 * middle, a bar draining under it, ±15 s and Skip. The last three seconds
 * beep; at zero the circle shrinks back into the next set's tick. Beat your
 * best (by estimated one-rep max) and the rest opens with a "New PR" seal
 * that bursts in, with a three-note chime.
 *
 * The workout clock runs on its own; the best-set sparkline shows the last
 * eight sessions and gains a point when you set a PR.
 *
 * One file, React only. Big Shoulders Display comes from Google Fonts.
 *
 *   <Lift />
 *   <Lift exercise="Back squat" rest={120} accent="#ff2a1f" />
 *
 * Props
 *   exercise   the exercise name                       "Bench press"
 *   rest       rest between sets, seconds              90
 *   accent     the rest screen and highlights          "#ff2a1f"
 *   sound      clacks, beeps and the PR chime          true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the steppers and the tick; Space or Enter. Escape skips
 * the rest. Reduced motion: the rest screen cuts in and out, no burst.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  exercise?: string;
  rest?: number;
  accent?: string;
  sound?: boolean;
};

type Row = { kg: number; reps: number; prev: string; done: boolean };
const START: Row[] = [
  { kg: 80, reps: 6, prev: "80 × 6", done: true },
  { kg: 82.5, reps: 5, prev: "82.5 × 5", done: true },
  { kg: 85, reps: 5, prev: "82.5 × 5", done: false },
  { kg: 85, reps: 5, prev: "82.5 × 4", done: false },
];
// Best estimated 1RM per session, last eight sessions (Epley).
const HISTORY = [88.0, 89.3, 90.7, 90.7, 92.0, 93.3, 94.5, 96.3];
const e1rm = (kg: number, reps: number) => kg * (1 + reps / 30);

type Tone = { f: number; to?: number; d?: number; g?: number; at?: number; type?: OscillatorType; noise?: boolean };
function useSound(on: boolean) {
  const ac = useRef<AudioContext | null>(null);
  useEffect(() => () => void ac.current?.close(), []);
  return useCallback(
    (tones: Tone[], gesture = false) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
      if (!ac.current) {
        if (!gesture) return;
        const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!C) return;
        ac.current = new C();
      }
      const a = ac.current;
      if (a.state === "suspended") void a.resume();
      for (const t of tones) {
        const t0 = a.currentTime + 0.005 + (t.at ?? 0);
        const d = Math.min(0.06, t.d ?? 0.045);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, t.g ?? 0.04), t0 + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(a.destination);
        if (t.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = a.createBufferSource();
          const f = a.createBiquadFilter();
          f.type = "bandpass";
          f.frequency.value = t.f;
          f.Q.value = 1.2;
          src.buffer = buf;
          src.connect(f).connect(g);
          src.start(t0);
        } else {
          const o = a.createOscillator();
          o.type = t.type ?? "sine";
          o.frequency.setValueAtTime(t.f, t0);
          if (t.to) o.frequency.exponentialRampToValueAtTime(t.to, t0 + d);
          o.connect(g);
          o.start(t0);
          o.stop(t0 + d + 0.02);
        }
      }
    },
    [on],
  );
}

const kgText = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(1));
const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, "0")}`;

export default function Lift({ exercise = "Bench press", rest = 90, accent = "#ff2a1f", sound = true }: Props) {
  const [sets, setSets] = useState<Row[]>(START);
  const [elapsed, setElapsed] = useState(38 * 60 + 12);
  const [resting, setResting] = useState<{ left: number; total: number; pr: boolean; from: number } | null>(null);
  const [best, setBest] = useState(HISTORY[HISTORY.length - 1]);
  const [hist, setHist] = useState(HISTORY);
  const [origin, setOrigin] = useState({ x: 340, y: 470 });
  const play = useSound(sound);
  const root = useRef<HTMLDivElement>(null);
  const tickRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const cur = sets.findIndex((s) => !s.done);

  useEffect(() => {
    const id = window.setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  // The rest countdown. Beeps on 3, 2, 1; a double tone at zero, then it closes.
  useEffect(() => {
    if (!resting) return;
    if (resting.left <= 0) {
      play([{ f: 1320, d: 0.06, g: 0.05 }, { f: 1760, d: 0.06, g: 0.045, at: 0.09 }]);
      const id = window.setTimeout(() => closeRest(), 450);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => {
      setResting((r) => (r ? { ...r, left: r.left - 1 } : r));
      if (resting.left - 1 <= 3 && resting.left - 1 > 0) play([{ f: 880, d: 0.05, g: 0.04 }]);
    }, 1000);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resting]);

  // The demo: when every set is done and the rest is over, the exercise starts again a moment later.
  useEffect(() => {
    if (cur !== -1 || resting) return;
    const id = window.setTimeout(() => {
      setSets(START);
      setHist(HISTORY);
      setBest(HISTORY[HISTORY.length - 1]);
    }, 2400);
    return () => window.clearTimeout(id);
  }, [cur, resting]);

  const where = (i: number) => {
    const b = tickRefs.current[i]?.getBoundingClientRect();
    const r = root.current?.getBoundingClientRect();
    if (!b || !r) return { x: 340, y: 470 };
    const k = r.width / 393; // the gallery may scale the screen
    return { x: (b.left + b.width / 2 - r.left) / k, y: (b.top + b.height / 2 - r.top) / k };
  };

  const closeRest = () => {
    setResting(null);
    const next = sets.findIndex((s) => !s.done);
    if (next !== -1) setOrigin(where(next));
  };

  const tick = (i: number) => {
    const s = sets[i];
    const isPr = e1rm(s.kg, s.reps) > best + 0.05;
    setSets((all) => all.map((x, j) => (j === i ? { ...x, done: true } : x)));
    setOrigin(where(i));
    play([{ f: 2400, d: 0.03, g: 0.05, noise: true }, { f: 140, to: 90, d: 0.06, g: 0.05, type: "sine" }], true);
    if (isPr) {
      const v = e1rm(s.kg, s.reps);
      setBest(v);
      setHist((h) => [...h.slice(1), Math.round(v * 10) / 10]);
      play(
        [
          { f: 523, d: 0.05, g: 0.04, type: "triangle", at: 0.28 },
          { f: 659, d: 0.05, g: 0.04, type: "triangle", at: 0.36 },
          { f: 784, d: 0.06, g: 0.045, type: "triangle", at: 0.44 },
        ],
        true,
      );
    }
    setResting({ left: rest, total: rest, pr: isPr, from: i });
  };

  const adjust = (i: number, key: "kg" | "reps", d: number) => {
    setSets((all) =>
      all.map((x, j) => (j === i ? { ...x, [key]: Math.max(key === "kg" ? 0 : 1, Math.round((x[key] + d) * 10) / 10) } : x)),
    );
    play([{ f: d > 0 ? 1600 : 1300, d: 0.015, g: 0.03, type: "triangle" }], true);
  };

  const curSet = cur === -1 ? null : sets[cur];
  const prNow = curSet ? e1rm(curSet.kg, curSet.reps) > best + 0.05 : false;
  const restSet = resting ? sets[resting.from] : null;
  const nextIdx = sets.findIndex((s) => !s.done);

  // Sparkline of the best e1RM over the last sessions.
  const lo = Math.min(...hist) - 1;
  const hi = Math.max(...hist) + 1;
  const pts = hist.map((v, i) => `${(i * (96 / (hist.length - 1))).toFixed(1)},${(26 - ((v - lo) / (hi - lo)) * 24).toFixed(1)}`);

  return (
    <div
      className="lf-root"
      ref={root}
      data-rest={resting !== null}
      style={{ "--lf-accent": accent, "--lf-ox": `${origin.x}px`, "--lf-oy": `${origin.y}px` } as CSSProperties}
      onKeyDown={(e) => e.key === "Escape" && resting && closeRest()}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="lf-top">
        <button type="button" className="lf-round" aria-label="Minimise workout">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M6 9.5 12 15.5l6-6" />
          </svg>
        </button>
        <div className="lf-session">
          <p>Push day</p>
          <span>{clock(elapsed).padStart(5, "0")}</span>
        </div>
        <button type="button" className="lf-finish">
          Finish
        </button>
      </header>

      <section className="lf-ex">
        <p className="lf-kicker">Exercise 2 of 5 · Barbell</p>
        <h1 className="lf-name">{exercise}</h1>
        <div className="lf-best">
          <div>
            <span>Best est. 1RM</span>
            <b>
              {best.toFixed(1)} <small>kg</small>
            </b>
          </div>
          <svg viewBox="-3 -3 102 33" className="lf-spark" aria-hidden>
            <polyline points={pts.join(" ")} />
            <circle cx={pts[pts.length - 1].split(",")[0]} cy={pts[pts.length - 1].split(",")[1]} r="3" />
          </svg>
        </div>
      </section>

      <section className="lf-table" aria-label="Sets">
        <div className="lf-thead" aria-hidden>
          <span>Set</span>
          <span>Last time</span>
          <span>kg</span>
          <span>Reps</span>
          <span />
        </div>
        {sets.map((s, i) => {
          const open = i === cur;
          return (
            <div key={i} className="lf-row" data-state={s.done ? "done" : open ? "open" : "todo"}>
              <span className="lf-n">{i + 1}</span>
              <span className="lf-prev">{s.prev}</span>
              {open ? (
                <div className="lf-steppers">
                  <Stepper label="kg" value={kgText(s.kg)} onDown={() => adjust(i, "kg", -2.5)} onUp={() => adjust(i, "kg", 2.5)} />
                  <Stepper label="reps" value={String(s.reps)} onDown={() => adjust(i, "reps", -1)} onUp={() => adjust(i, "reps", 1)} />
                </div>
              ) : (
                <>
                  <span className="lf-v">{kgText(s.kg)}</span>
                  <span className="lf-v">{s.reps}</span>
                </>
              )}
              <button
                type="button"
                ref={(el) => {
                  tickRefs.current[i] = el;
                }}
                className="lf-tick"
                aria-pressed={s.done}
                aria-label={s.done ? `Set ${i + 1} done` : `Log set ${i + 1}: ${kgText(s.kg)} kg × ${s.reps}`}
                disabled={s.done || !open}
                onClick={() => tick(i)}
              >
                <svg viewBox="0 0 24 24" aria-hidden>
                  <path d="M6 12.5l4 4 8-9" />
                </svg>
              </button>
              {open && prNow ? <em className="lf-hint">PR if you get it</em> : null}
            </div>
          );
        })}
        <button type="button" className="lf-add">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M12 6v12M6 12h12" />
          </svg>
          Add set
        </button>
      </section>

      <section className="lf-next" aria-label="Up next">
        <p>Up next</p>
        <ul>
          <li>
            <b>Incline dumbbell press</b>
            <span>3 × 10 · 30 kg</span>
          </li>
          <li>
            <b>Cable fly</b>
            <span>3 × 12 · 15 kg</span>
          </li>
        </ul>
      </section>

      <section className="lf-rest" aria-hidden={!resting} inert={!resting} aria-live="polite">
        {resting && restSet ? (
          <>
            <div className="lf-rest-body">
            {resting.pr ? (
              <div className="lf-pr">
                <svg viewBox="-60 -60 120 120" className="lf-burst" aria-hidden>
                  {Array.from({ length: 12 }, (_, k) => (
                    <line key={k} x1="0" y1="-34" x2="0" y2="-52" transform={`rotate(${k * 30})`} />
                  ))}
                </svg>
                <span className="lf-seal">
                  New PR
                </span>
                <p>
                  {kgText(restSet.kg)} kg × {restSet.reps} · est. 1RM {e1rm(restSet.kg, restSet.reps).toFixed(1)} kg
                </p>
              </div>
            ) : (
              <p className="lf-rest-k">Set {resting.from + 1} logged · {kgText(restSet.kg)} kg × {restSet.reps}</p>
            )}
            <p className="lf-rest-label">Rest</p>
            <p className="lf-count" data-low={resting.left <= 3}>
              {clock(resting.left)}
            </p>
            <div className="lf-drain" aria-hidden>
              <i style={{ transform: `scaleX(${(resting.left / resting.total).toFixed(4)})` }} />
            </div>
            <ol className="lf-log" aria-label="Sets so far">
              {sets.map((x, j) => (
                <li key={j} data-done={x.done} data-pr={resting.pr && j === resting.from}>
                  <b>{j + 1}</b>
                  {kgText(x.kg)} × {x.reps}
                </li>
              ))}
            </ol>
            <p className="lf-up">
              {nextIdx === -1 ? "Next: Incline dumbbell press" : `Next: set ${nextIdx + 1} · ${kgText(sets[nextIdx].kg)} kg × ${sets[nextIdx].reps}`}
            </p>
            </div>
            <div className="lf-rest-btns">
              <button
                type="button"
                onClick={() => {
                  setResting((r) => (r ? { ...r, left: Math.max(1, r.left - 15) } : r));
                  play([{ f: 1100, d: 0.02, g: 0.03, type: "triangle" }], true);
                }}
              >
                −15 s
              </button>
              <button
                type="button"
                onClick={() => {
                  setResting((r) => (r ? { ...r, left: r.left + 15, total: Math.max(r.total, r.left + 15) } : r));
                  play([{ f: 1300, d: 0.02, g: 0.03, type: "triangle" }], true);
                }}
              >
                +15 s
              </button>
              <button
                type="button"
                className="lf-skip"
                onClick={() => {
                  play([{ f: 900, to: 600, d: 0.05, g: 0.04 }], true);
                  closeRest();
                }}
              >
                Skip rest
              </button>
            </div>
          </>
        ) : null}
      </section>
      <div className="lf-home" aria-hidden />
    </div>
  );
}

function Stepper({ label, value, onDown, onUp }: { label: string; value: string; onDown: () => void; onUp: () => void }) {
  return (
    <div className="lf-step" role="group" aria-label={label}>
      <button type="button" aria-label={`Less ${label}`} onClick={onDown}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M7 12h10" />
        </svg>
      </button>
      <span key={value} aria-live="polite">
        {value}
      </span>
      <button type="button" aria-label={`More ${label}`} onClick={onUp}>
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M7 12h10M12 7v10" />
        </svg>
      </button>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="lf-status" aria-hidden>
      <span className="lf-time">9:41</span>
      <span className="lf-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="17.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@500..900&display=swap');

.lf-root {
  --lf-ink: #0d0d0e;
  --lf-ink2: #6b6b70;
  --lf-ink3: #a1a1a6;
  --lf-tile: #f2f2f3;
  --lf-rule: rgba(13,13,14,.08);
  --lf-spring: cubic-bezier(.3,1.3,.45,1);
  --lf-display: "Big Shoulders Display", "Arial Narrow", system-ui, sans-serif;
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: #fff; color: var(--lf-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
:where(.lf-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lf-root button:focus-visible { outline: 2px solid var(--lf-accent); outline-offset: 2px; }
:where(.lf-root) p, :where(.lf-root) h1, :where(.lf-root) ul { margin: 0; padding: 0; list-style: none; }

.lf-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; transition: color .3s; }
.lf-root[data-rest="true"] .lf-status { color: #fff; }
.lf-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.lf-sys { display: flex; gap: 6px; align-items: center; }
.lf-sys svg { fill: currentColor; display: block; }

.lf-top { position: absolute; top: 58px; left: 16px; right: 16px; height: 44px; display: flex; align-items: center; justify-content: space-between; }
.lf-round { width: 44px; height: 44px; border-radius: 50%; background: var(--lf-tile); display: grid; place-items: center; }
.lf-round svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.lf-session { text-align: center; }
.lf-session p { font-size: 15px; font-weight: 600; }
.lf-session span { font-size: 13px; color: var(--lf-ink2); font-variant-numeric: tabular-nums; }
.lf-finish { height: 36px; padding: 0 16px !important; border-radius: 18px; background: var(--lf-ink); color: #fff !important; font-size: 15px; font-weight: 600; }

.lf-ex { position: absolute; top: 116px; left: 20px; right: 20px; }
.lf-kicker { font-size: 13px; color: var(--lf-ink2); font-weight: 500; }
.lf-name { margin-top: 2px !important; font-family: var(--lf-display); font-size: 60px; line-height: .9; font-weight: 800; letter-spacing: -.005em; text-transform: uppercase; }
.lf-best { margin-top: 14px; display: flex; align-items: center; justify-content: space-between; padding: 12px 14px; border-radius: 14px; background: var(--lf-tile); }
.lf-best span { display: block; font-size: 12px; color: var(--lf-ink2); font-weight: 500; }
.lf-best b { font-family: var(--lf-display); font-size: 28px; font-weight: 700; line-height: 1; font-variant-numeric: tabular-nums; }
.lf-best small { font-size: 16px; color: var(--lf-ink2); font-weight: 600; }
.lf-spark { width: 108px; height: 36px; overflow: visible; }
.lf-spark polyline { fill: none; stroke: var(--lf-ink); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.lf-spark circle { fill: var(--lf-accent); stroke: #fff; stroke-width: 2; }

.lf-table { position: absolute; top: 298px; left: 20px; right: 20px; }
.lf-thead, .lf-row { display: grid; grid-template-columns: 34px 1fr 64px 52px 52px; align-items: center; column-gap: 4px; }
.lf-thead { height: 26px; font-size: 12px; color: var(--lf-ink3); font-weight: 500; border-bottom: 1px solid var(--lf-rule); }
.lf-thead span:nth-child(3), .lf-thead span:nth-child(4) { text-align: center; }
.lf-row { position: relative; min-height: 54px; border-bottom: 1px solid var(--lf-rule); transition: background .3s; }
.lf-n { font-family: var(--lf-display); font-size: 22px; font-weight: 700; }
.lf-prev { font-size: 14px; color: var(--lf-ink2); font-variant-numeric: tabular-nums; }
.lf-v { text-align: center; font-family: var(--lf-display); font-size: 24px; font-weight: 700; font-variant-numeric: tabular-nums; }
.lf-row[data-state="todo"] .lf-v, .lf-row[data-state="todo"] .lf-n { color: var(--lf-ink3); }
.lf-tick { justify-self: end; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: var(--lf-tile); color: var(--lf-ink3); transition: transform .35s var(--lf-spring), background .25s, color .25s; }
.lf-tick svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.lf-tick:disabled { cursor: default; }
.lf-row[data-state="done"] .lf-tick { background: var(--lf-ink); color: #fff; }
.lf-row[data-state="open"] { grid-template-rows: auto auto; min-height: 118px; padding: 10px 0 12px; border-bottom: 0; }
.lf-row[data-state="open"]::before { content: ""; position: absolute; inset: 0 -12px; border-radius: 16px; background: var(--lf-tile); z-index: -1; }
.lf-row[data-state="open"] .lf-n, .lf-row[data-state="open"] .lf-prev { grid-row: 1; align-self: start; padding-top: 2px; }
.lf-row[data-state="open"] .lf-tick { grid-column: 5; grid-row: 2; align-self: center; margin-top: 10px; width: 50px; height: 50px; background: var(--lf-accent); color: #fff; box-shadow: 0 8px 18px -8px color-mix(in oklab, var(--lf-accent) 70%, transparent); animation: lf-breathe 2.4s ease-in-out infinite; }
.lf-row[data-state="open"] .lf-tick:active { transform: scale(.88); animation: none; }
@keyframes lf-breathe { 50% { transform: scale(1.06); } }
.lf-steppers { grid-column: 1 / span 4; grid-row: 2; display: flex; gap: 10px; margin-top: 10px; margin-right: 8px; }
.lf-step { flex: 1; height: 58px; border-radius: 14px; background: #fff; display: flex; align-items: center; justify-content: space-between; padding: 0 4px; box-shadow: 0 1px 0 rgba(0,0,0,.04), 0 0 0 1px var(--lf-rule); }
.lf-step button { width: 44px; height: 44px; border-radius: 12px; display: grid; place-items: center; transition: transform .25s var(--lf-spring), background .2s; }
.lf-step button:active { transform: scale(.86); background: var(--lf-tile); }
.lf-step svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; }
.lf-step span { font-family: var(--lf-display); font-size: 34px; font-weight: 800; font-variant-numeric: tabular-nums; animation: lf-bump .35s var(--lf-spring); }
@keyframes lf-bump { from { transform: translateY(-6px); opacity: .3; } }
.lf-hint { position: absolute; right: 0; top: 12px; font-style: normal; font-size: 12px; font-weight: 600; color: var(--lf-accent); }
.lf-add { display: inline-flex; align-items: center; gap: 6px; height: 44px; margin-top: 6px; font-size: 15px; font-weight: 600; color: var(--lf-ink2); }
.lf-add svg { width: 16px; height: 16px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; }

.lf-next { position: absolute; left: 20px; right: 20px; bottom: 44px; }
.lf-next > p { font-size: 13px; color: var(--lf-ink2); font-weight: 500; margin-bottom: 6px !important; }
.lf-next li { display: flex; align-items: baseline; justify-content: space-between; padding: 10px 0; border-top: 1px solid var(--lf-rule); }
.lf-next b { font-size: 16px; font-weight: 600; }
.lf-next span { font-size: 14px; color: var(--lf-ink2); font-variant-numeric: tabular-nums; }

.lf-rest {
  position: absolute; inset: 0; z-index: 8; background: var(--lf-accent); color: #fff;
  display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 60px 24px 40px;
  clip-path: circle(0px at var(--lf-ox) var(--lf-oy)); transition: clip-path .6s cubic-bezier(.6,0,.3,1);
}
.lf-root[data-rest="true"] .lf-rest { clip-path: circle(1000px at var(--lf-ox) var(--lf-oy)); transition: clip-path .7s cubic-bezier(.5,0,.2,1); }
.lf-rest-k { font-size: 15px; font-weight: 500; opacity: .8; height: 108px; display: flex; align-items: flex-end; padding-bottom: 8px !important; font-variant-numeric: tabular-nums; }
.lf-pr { position: relative; height: 108px; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; }
.lf-burst { position: absolute; left: 50%; top: -6px; width: 150px; height: 150px; margin-left: -75px; }
.lf-burst line { stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 18; stroke-dashoffset: 18; animation: lf-burst .8s .45s cubic-bezier(.2,.8,.2,1) forwards; }
@keyframes lf-burst { 0% { stroke-dashoffset: 18; opacity: 1; } 55% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: -18; opacity: 0; } }
.lf-seal { position: relative; display: inline-block; padding: 9px 16px 8px; border-radius: 12px; background: var(--lf-ink); color: #fff; font-family: var(--lf-display); font-size: 30px; font-weight: 900; text-transform: uppercase; letter-spacing: .02em; transform: rotate(-4deg); animation: lf-seal .6s .4s var(--lf-spring) both; margin-bottom: 30px; }
@keyframes lf-seal { from { transform: rotate(-4deg) scale(.2); opacity: 0; } }
.lf-pr p { font-size: 14px; font-weight: 600; opacity: .92; font-variant-numeric: tabular-nums; padding-bottom: 8px !important; animation: lf-in .4s .7s ease both; }
@keyframes lf-in { from { opacity: 0; transform: translateY(6px); } }
.lf-rest-label { margin-top: 18px !important; font-size: 15px; font-weight: 600; opacity: .8; }
.lf-count { font-family: var(--lf-display); font-size: 168px; line-height: .86; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
.lf-count[data-low="true"] { animation: lf-pulse 1s ease-in-out infinite; }
@keyframes lf-pulse { 0% { transform: scale(1.06); } 40% { transform: scale(1); } }
.lf-drain { width: 100%; height: 6px; border-radius: 3px; background: rgba(255,255,255,.25); margin-top: 20px; overflow: hidden; }
.lf-drain i { display: block; height: 100%; background: #fff; transform-origin: left; transition: transform 1s linear; }
.lf-log { list-style: none; margin: 26px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; width: 100%; }
.lf-log li { height: 54px; border-radius: 12px; background: rgba(255,255,255,.14); display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 13px; font-weight: 600; font-variant-numeric: tabular-nums; opacity: .55; }
.lf-log li b { font-family: var(--lf-display); font-size: 18px; line-height: 1; font-weight: 800; }
.lf-log li[data-done="true"] { opacity: 1; }
.lf-log li[data-pr="true"] { background: var(--lf-ink); }
.lf-up { margin-top: 14px !important; font-size: 15px; font-weight: 500; opacity: .9; font-variant-numeric: tabular-nums; }
.lf-rest-body { flex: 1; width: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; padding-bottom: 20px; }
.lf-rest-btns { display: flex; gap: 10px; width: 100%; }
.lf-rest-btns button { flex: 1; height: 56px; border-radius: 28px; background: rgba(255,255,255,.18); color: #fff; font-size: 16px; font-weight: 600; font-variant-numeric: tabular-nums; transition: transform .25s var(--lf-spring); }
.lf-rest-btns button:active { transform: scale(.94); }
.lf-rest-btns .lf-skip { flex: 1.4; background: #fff; color: var(--lf-ink); }
.lf-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--lf-ink); z-index: 9; transition: background .3s; }
.lf-root[data-rest="true"] .lf-home { background: #fff; }

@media (prefers-reduced-motion: reduce) {
  .lf-rest, .lf-root[data-rest="true"] .lf-rest { transition: none; }
  .lf-burst { display: none; }
  .lf-seal, .lf-pr p, .lf-step span, .lf-count[data-low="true"], .lf-row[data-state="open"] .lf-tick { animation: none; }
}
`;
