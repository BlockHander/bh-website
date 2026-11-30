"use client";
// Construct Design · tick-day. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tick-day

/**
 * TICK DAY
 *
 * The day as a bar code: one tick for each slice of it, the ones behind you
 * in ink, the rest faint. A round dotted button starts a session: its ring
 * of dots turns, the middle dot lights and beats, and the ticks fill faster
 * while the counter runs. Press again to stop. A timer, a pomodoro, a
 * recording, a reading goal.
 *
 *   <TickDay />
 *   <TickDay label="Reading" ticks={48} start={12} minutesPerTick={5} onToggle={(on) => track(on)} />
 *
 * Props
 *   label           the word above the bar                      "Today"
 *   ticks           how many ticks the bar has                  62
 *   start           how many are filled at first                19
 *   minutesPerTick  what a tick is worth on the counter         4
 *   accent          the running colour                          "#ff6417"
 *   selfPlay        runs a short session by itself when idle    true
 *   sound           two soft notes: start and stop              true
 *   onToggle        (running) => void
 *
 * Keyboard: Tab to the button, Enter or Space starts and stops. Reduced
 * motion: the ring does not turn and the dot does not beat; the ticks still
 * fill. DEMO: a full bar starts over, and the idle session stops by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  label?: string;
  ticks?: number;
  start?: number;
  minutesPerTick?: number;
  accent?: string;
  selfPlay?: boolean;
  sound?: boolean;
  onToggle?: (running: boolean) => void;
};

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Two tiny synthesized notes. Silent before a gesture and under <html data-cd-mute="1">. */
function useNote(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number) => {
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
        amp.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.058);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.07);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

export default function TickDay({ label = "Today", ticks = 62, start = 19, minutesPerTick = 4, accent = "#ff6417", selfPlay = true, sound = true, onToggle }: Props) {
  const note = useNote(sound);
  const root = useRef<HTMLDivElement>(null);
  const count = Math.max(8, Math.min(90, Math.round(ticks)));
  const begin = Math.max(0, Math.min(count, Math.round(start)));
  const [n, setN] = useState(begin);
  const [running, setRunning] = useState(false);
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  const busyTimer = useRef(0);

  useEffect(() => setN(begin), [begin]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(busyTimer.current);
    };
  }, []);

  // The day goes on slowly; a session fills it fast. DEMO: a full bar starts over.
  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => setN((v) => (v >= count ? begin : v + 1)), running ? 300 : 1400);
    return () => window.clearInterval(t);
  }, [live, running, count, begin]);

  // Left alone, a short session runs by itself (silently), then stops.
  useEffect(() => {
    if (!selfPlay || !live || busy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let on = false;
    const t = window.setInterval(() => {
      on = !on;
      setRunning(on);
    }, 2600);
    return () => {
      window.clearInterval(t);
      // only what the self-play started is stopped: a session someone started stays theirs
      if (on) setRunning(false);
    };
  }, [selfPlay, live, busy]);

  /* a new accent is shown at once: the button looks running for a moment (nothing starts, nothing is called) */
  const [lit, setLit] = useState(false);
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setLit(true);
    const t = window.setTimeout(() => setLit(false), 1600);
    return () => window.clearTimeout(t);
  }, [accent]);

  const toggle = () => {
    setBusy(true);
    window.clearTimeout(busyTimer.current);
    busyTimer.current = window.setTimeout(() => setBusy(false), 9000);
    const next = busy ? !running : true; // the first press takes over from the idle session and starts a real one
    note(next ? 660 : 380, next ? 880 : 260);
    setRunning(next);
    onToggle?.(next);
  };
  const mins = n * minutesPerTick;

  return (
    <div ref={root} className={`tdy-root${running || lit ? " tdy-running" : ""}${live ? "" : " tdy-off"}`} style={{ "--tdy-accent": accent, "--tdy-n": n, "--tdy-w": `${count * 4}px` } as CSSProperties}>
      <style>{css}</style>
      <div className="tdy-main">
        <p>
          <b>{label}</b>
          <span aria-live="off">
            {Math.floor(mins / 60)} H {String(mins % 60).padStart(2, "0")} {running ? "AND COUNTING" : "SO FAR"}
          </span>
        </p>
        <div className="tdy-bar" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={count} aria-valuenow={n}>
          <i />
          <u />
        </div>
      </div>
      <button type="button" className="tdy-go" aria-pressed={running} aria-label={running ? "Stop" : "Start"} onClick={toggle}>
        <svg viewBox="0 0 52 52" width="52" height="52" aria-hidden>
          <g className="tdy-ring">
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={r2(26 + Math.cos((i / 12) * Math.PI * 2) * 15.5)} cy={r2(26 + Math.sin((i / 12) * Math.PI * 2) * 15.5)} r="1.2" />
            ))}
          </g>
          <circle className="tdy-dot" cx="26" cy="26" r="3.8" />
        </svg>
      </button>
    </div>
  );
}

const css = `
.tdy-root { position: relative; display: flex; align-items: flex-end; gap: 22px; font-family: inherit; font-size: 16px; line-height: 1.2; letter-spacing: normal; color: inherit; text-align: left; user-select: none; -webkit-user-select: none; }
/* its own reset, so it is the same with or without a page reset under it; inside :where(), so it weighs nothing */
:where(.tdy-root, .tdy-root *, .tdy-root *::before, .tdy-root *::after) { box-sizing: border-box; margin: 0; padding: 0; }
:where(.tdy-root) b { font-weight: 700; }
:where(.tdy-root) :is(i, u) { font-style: normal; text-decoration: none; }
/* off the screen, nothing runs */
.tdy-off * { animation-play-state: paused !important; }
.tdy-main p { display: flex; align-items: baseline; gap: 10px; }
.tdy-main b { font-size: 19px; font-weight: 700; letter-spacing: -.015em; }
.tdy-main span { font: 500 9.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .12em; opacity: .55; white-space: nowrap; }
.tdy-bar { position: relative; margin-top: 12px; width: var(--tdy-w); height: 38px; background: repeating-linear-gradient(90deg, color-mix(in srgb, currentColor 15%, transparent) 0 2px, transparent 2px 4px); }
.tdy-bar i { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--tdy-n) * 4px); background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px); }
/* the tick being written: one accent tick at the head of the bar */
.tdy-bar u { position: absolute; top: -3px; bottom: -3px; left: calc(var(--tdy-n) * 4px - 4px); width: 2px; background: var(--tdy-accent); opacity: 0; transition: opacity .3s; }
.tdy-running .tdy-bar u { opacity: 1; }
.tdy-go { position: relative; flex: none; width: 52px; height: 52px; border: 0; background: none; border-radius: 50%; font: inherit; color: inherit; appearance: none; -webkit-appearance: none; cursor: pointer; transition: transform .2s cubic-bezier(.3, 1.4, .5, 1); -webkit-tap-highlight-color: transparent; }
.tdy-go::before { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 1.5px solid color-mix(in srgb, currentColor 16%, transparent); transition: border-color .3s, transform .4s cubic-bezier(.3, 1.4, .5, 1); }
.tdy-go:active { transform: scale(.9); }
.tdy-go:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.tdy-go svg { display: block; width: 52px; height: 52px; max-width: none; fill: currentColor; }
.tdy-ring { transform-origin: 26px 26px; opacity: .5; transition: opacity .3s; }
.tdy-dot { transform-origin: 26px 26px; transition: fill .3s; }
.tdy-running .tdy-go::before { border-color: var(--tdy-accent); }
.tdy-running .tdy-ring { opacity: .9; animation: tdy-turn 4s linear infinite; }
.tdy-running .tdy-dot { fill: var(--tdy-accent); animation: tdy-beat 1s ease-in-out infinite; }
@keyframes tdy-turn { to { transform: rotate(360deg); } }
@keyframes tdy-beat { 50% { transform: scale(1.4); } }
@media (prefers-reduced-motion: reduce) { .tdy-running .tdy-ring, .tdy-running .tdy-dot { animation: none; } }
`;
