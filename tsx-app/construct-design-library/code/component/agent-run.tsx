"use client";
// Construct Design · agent-run. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=agent-run

/**
 * AGENT RUN
 *
 * A coding agent at work, the way it should feel in your product. Steps
 * stream in one at a time ("Reading", "Running tests", "Editing"), each with
 * a spinner that closes into a ring, fills, and draws a check; the verb turns
 * to the past tense as it finishes ("Read", "Ran tests", "Edited"). Under the
 * steps the latest tool output ticks by in one quiet line; open it and the
 * full tool log slides up over the steps. When the run ends, a diff summary
 * rises into its place: files changed, lines added and removed, and the five
 * little blocks. Then it replays.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AgentRun task="Fix the flaky coupon test" accent="#c5f23e" />
 *
 * Props
 *   task      what the agent was asked to do                "Fix the flaky coupon test"
 *   accent    the checks, the live dot and the additions    "#c5f23e"
 *   pace      speed of the run (1 = real-ish, 2 = twice)    1
 *   autoplay  replay by itself while it's on screen         true
 *   sound    a soft click when the log opens or closes, a rising note on Replay (the
 *            run itself stays quiet; silent under <html data-cd-mute="1">)   true
 *
 * The steps and their log lines are fixed data at the top (STEPS); swap them
 * for your agent's real events. Replay: the finished run holds for 3.6s (and
 * for as long as a pointer rests on it, so the diff can be read), then plays
 * again. Remove that with autoplay={false}; the Replay button still works.
 *
 * Keyboard: Tab to "Tool log" (Enter opens and closes it) and to Replay.
 * Each finished step is announced to screen readers. Reduced motion: the run
 * still plays (it's the content), but spinners don't spin and nothing slides.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  task?: string;
  accent?: string;
  pace?: number;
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


type Step = {
  doing: string; // while it runs
  done: string; // once it's finished
  target: string;
  note: string;
  tone?: "bad" | "good";
  ms: number;
  log: string[];
};

const STEPS: Step[] = [
  {
    doing: "Reading",
    done: "Read",
    target: "coupon.ts",
    note: "184 lines",
    ms: 1200,
    log: ["read  src/checkout/coupon.ts", "read  src/checkout/coupon.test.ts", 'grep  "expiresAt" src/'],
  },
  {
    doing: "Running tests",
    done: "Ran tests",
    target: "coupon.test.ts",
    note: "2 failing",
    tone: "bad",
    ms: 1900,
    log: ["$ npm test coupon", "FAIL  applies 10% off at midnight", "FAIL  rejects an expired code", "Tests: 2 failed, 46 passed"],
  },
  {
    doing: "Editing",
    done: "Edited",
    target: "coupon.ts",
    note: "+14 −5",
    ms: 1400,
    log: ["edit  coupon.ts:41  compare dates in UTC", "edit  coupon.ts:58  round to whole cents", "edit  coupon.test.ts:12  freeze the clock"],
  },
  {
    doing: "Running tests",
    done: "Ran tests",
    target: "coupon.test.ts",
    note: "48 passed",
    tone: "good",
    ms: 1700,
    log: ["$ npm test coupon", "PASS  coupon.test.ts (48)", "Tests: 48 passed, 0 failed"],
  },
];

const LEAD = 420; // before the first step
const GAP = 240; // between steps
const HOLD = 3600; // the finished run stays this long before it replays
const DIFF = { files: 2, add: 18, del: 6 };

// When each step starts and ends, and when each log line lands (fixed data).
const TIMES = (() => {
  let at = LEAD;
  return STEPS.map((s) => {
    const start = at;
    at += s.ms + GAP;
    return { start, end: start + s.ms, lines: s.log.map((_, j) => start + ((j + 0.6) / s.log.length) * s.ms * 0.92) };
  });
})();
const END = TIMES[TIMES.length - 1].end + 380;
const LOG = STEPS.flatMap((s, i) => s.log.map((text, j) => ({ text, at: TIMES[i].lines[j], step: i })));

export default function AgentRun({
  task = "Fix the flaky coupon test",
  accent = "#c5f23e",
  pace = 1,
  autoplay = true,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const uid = useId();
  const root = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0); // ms into the run, in 100ms steps
  const clock = useRef(0);
  const [leaving, setLeaving] = useState(false);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false);
  const hovered = useRef(false);
  const restart = useRef(false);

  // Only run while it's on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // One clock drives everything. It re-renders only when the tenth of a
  // second changes; spinners and slides are CSS, so they stay smooth.
  useEffect(() => {
    if (!visible) return;
    let raf = 0;
    let last = performance.now();
    let fading = 0;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last) * Math.max(0.25, pace);
      last = now;
      if (restart.current) {
        restart.current = false;
        clock.current = 0;
        fading = 0;
        setLeaving(false);
      }
      if (fading) {
        // the old run fades out quickly, then the clock starts over
        if (now - fading > 240) {
          fading = 0;
          clock.current = 0;
          setLeaving(false);
          setT(0);
        }
      } else if (clock.current < END + HOLD || hovered.current || !autoplay) {
        // hold the finished run while a pointer rests on it, or forever
        // without autoplay; otherwise keep counting
        if (clock.current < END + HOLD) clock.current = Math.min(END + HOLD, clock.current + dt);
      } else {
        // Replay. In your app, remove this branch and keep the result.
        fading = now;
        setLeaving(true);
      }
      const q = Math.floor(clock.current / 100) * 100;
      setT((p) => (p === q ? p : q));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, pace, autoplay]);

  const replay = () => {
    blip({ f: 520, to: 1040, d: 0.05, g: 0.03 });
    restart.current = true;
    setOpen(false);
  };

  const finished = t >= END;
  const lines = LOG.filter((l) => l.at <= t);
  const latest = lines[lines.length - 1];
  const running = TIMES.findIndex((x) => t >= x.start && t < x.end);
  const doneCount = TIMES.filter((x) => t >= x.end).length;
  const seconds = (Math.min(t, END) / 1000).toFixed(1);
  const announce = finished
    ? `Done in ${seconds} seconds. ${DIFF.files} files changed, ${DIFF.add} lines added, ${DIFF.del} removed.`
    : doneCount > 0
      ? `${STEPS[doneCount - 1].done} ${STEPS[doneCount - 1].target}, ${STEPS[doneCount - 1].note}`
      : "";

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="agr"
        data-leaving={leaving}
        style={{ "--agr-accent": accent } as CSSProperties}
        onPointerEnter={() => (hovered.current = true)}
        onPointerLeave={() => (hovered.current = false)}
      >
        <div className="agr-head">
          <span className="agr-mark" aria-hidden>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
              <path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4" />
            </svg>
          </span>
          <span className="agr-task">{task}</span>
          <span className="agr-state" data-done={finished}>
            <i aria-hidden />
            <span className="agr-time">{seconds}s</span>
          </span>
        </div>

        <div className="agr-body">
          <ol className="agr-steps" aria-label="Steps">
            {STEPS.map((s, i) => {
              const shown = t >= TIMES[i].start;
              const done = t >= TIMES[i].end;
              return (
                <li key={i} className="agr-step" data-shown={shown} data-done={done} data-active={running === i} aria-hidden={!shown}>
                  <Spinner done={done} />
                  <span className="agr-verb">
                    <span className="agr-word" data-show={!done}>
                      {s.doing}
                    </span>
                    <span className="agr-word" data-show={done}>
                      {s.done}
                    </span>
                  </span>
                  <span className="agr-target">{s.target}</span>
                  <span className="agr-note" data-tone={s.tone ?? "plain"} data-show={done}>
                    <Note text={s.note} />
                  </span>
                </li>
              );
            })}
          </ol>

          {/* The full tool log slides up over the steps, so opening it never
              changes the size of the card. */}
          <div className="agr-log" id={`${uid}-log`} data-open={open} aria-hidden={!open}>
            <div className="agr-log-lines" style={{ "--n": Math.max(0, lines.length - 6) } as CSSProperties}>
              {LOG.map((l, i) => (
                <div key={i} className="agr-line" data-shown={l.at <= t} data-kind={l.text.slice(0, 4)}>
                  {l.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="agr-toggle"
          aria-expanded={open}
          aria-controls={`${uid}-log`}
          onClick={() => {
            blip(open ? { f: 1300, to: 900, d: 0.028, g: 0.028, type: "triangle" } : { f: 900, to: 1400, d: 0.028, g: 0.028, type: "triangle" });
            setOpen((o) => !o);
          }}
        >
          <span className="agr-toggle-label">{open ? "Steps" : "Tool log"}</span>
          <span className="agr-tail" aria-hidden>
            <span key={lines.length} className="agr-tail-text">
              {open ? `${lines.length} lines` : latest?.text ?? "waiting for the first tool call"}
            </span>
          </span>
          <svg className="agr-chev" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="m6 15 6-6 6 6" />
          </svg>
        </button>

        <div className="agr-foot">
          <div className="agr-wait" data-show={!finished} aria-hidden>
            <span className="agr-dots">
              <i />
              <i />
              <i />
            </span>
            Working on it
          </div>
          <div className="agr-diff" data-show={finished} aria-hidden={!finished}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
              <path d="M14 3v5h5M12 11v6M9 14h6" />
            </svg>
            <span className="agr-files">{DIFF.files} files changed</span>
            <span className="agr-add">+{DIFF.add}</span>
            <span className="agr-del">−{DIFF.del}</span>
            <span className="agr-blocks" aria-hidden>
              <i data-k="add" />
              <i data-k="add" />
              <i data-k="add" />
              <i data-k="del" />
              <i />
            </span>
            <button type="button" className="agr-replay" onClick={replay} aria-label="Replay the run" tabIndex={finished ? 0 : -1}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
          </div>
        </div>

        <span className="agr-sr" role="status" aria-live="polite">
          {announce}
        </span>
      </div>
    </>
  );
}

/** "+14 −5" gets its two colours; anything else is plain. */
function Note({ text }: { text: string }) {
  const m = /^\+(\d+) −(\d+)$/.exec(text);
  if (!m) return <>{text}</>;
  return (
    <>
      <span className="agr-add">+{m[1]}</span> <span className="agr-del">−{m[2]}</span>
    </>
  );
}

/** A ring that spins while the step runs, then closes, fills and draws a check. */
function Spinner({ done }: { done: boolean }) {
  return (
    <span className="agr-spin" data-done={done} aria-hidden>
      <svg width="18" height="18" viewBox="0 0 20 20">
        <circle className="agr-spin-track" cx="10" cy="10" r="8" />
        <g className="agr-spin-turn">
          <circle className="agr-spin-arc" cx="10" cy="10" r="8" />
        </g>
        <circle className="agr-spin-fill" cx="10" cy="10" r="8.6" />
        <path className="agr-spin-check" d="M6.3 10.4l2.5 2.5 4.9-5.2" />
      </svg>
    </span>
  );
}

const css = `
.agr {
  --agr-accent: #c5f23e;
  --agr-bg: #161618;
  --agr-ink: #ededec;
  --agr-mute: #8d8d93;
  --agr-line: rgb(255 255 255 / .075);
  --agr-red: #ff6b5b;
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 364px;
  padding: 14px 14px 12px;
  border-radius: 20px;
  background: var(--agr-bg);
  color: var(--agr-ink);
  font-family: inherit;
  font-size: 13px;
  line-height: 1;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .06),
    0 0 0 1px rgb(0 0 0 / .5),
    0 1px 2px rgb(0 0 0 / .3),
    0 24px 48px -24px rgb(0 0 0 / .7);
}
.agr *, .agr *::before, .agr *::after { box-sizing: border-box; }
.agr svg { display: block; flex: none; }

/* ---------------------------------------------------------------- head */
.agr-head { display: flex; align-items: center; gap: 9px; height: 28px; padding: 0 2px 0 0; }
.agr-mark {
  display: grid; place-items: center;
  width: 26px; height: 26px; border-radius: 8px;
  background: color-mix(in srgb, var(--agr-accent) 14%, #1f1f22);
  color: var(--agr-accent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--agr-accent) 22%, transparent);
}
.agr-task {
  flex: 1; min-width: 0;
  font-size: 14px; font-weight: 600; letter-spacing: -0.01em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.agr-state {
  display: inline-flex; align-items: center; gap: 7px;
  height: 24px; padding: 0 9px 0 8px; border-radius: 99px;
  background: rgb(255 255 255 / .05);
  box-shadow: inset 0 0 0 1px var(--agr-line);
}
.agr-state i {
  width: 6px; height: 6px; border-radius: 99px; background: var(--agr-accent);
  box-shadow: 0 0 8px var(--agr-accent);
  animation: agr-pulse 1.1s ease-in-out infinite;
}
.agr-state[data-done="true"] i { animation: none; box-shadow: none; }
@keyframes agr-pulse { 50% { opacity: .35; box-shadow: 0 0 2px var(--agr-accent); } }
.agr-time {
  min-width: 34px; text-align: right;
  font: 500 11.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums; color: var(--agr-mute);
}
.agr-state[data-done="true"] .agr-time { color: var(--agr-ink); }

/* --------------------------------------------------------------- steps */
.agr-body {
  position: relative;
  height: 132px;
  margin-top: 12px;
  border-radius: 12px;
  overflow: hidden;
}
.agr-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: minmax(0, 1fr); gap: 3px; }
.agr-step {
  display: flex; align-items: center; gap: 9px;
  min-width: 0;
  height: 30px; padding: 0 9px 0 7px;
  border-radius: 9px;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(10px) scale(.98);
  transition: transform 160ms cubic-bezier(.4, 0, 1, 1), opacity 120ms ease, background-color 300ms ease;
}
.agr-step[data-shown="true"] {
  opacity: 1; transform: none;
  transition: transform 460ms cubic-bezier(.3, 1.35, .5, 1), opacity 220ms ease, background-color 300ms ease;
}
.agr-step[data-active="true"] { background: rgb(255 255 255 / .045); }
.agr-verb { display: grid; flex: none; width: 90px; font-weight: 500; }
.agr-word {
  grid-area: 1 / 1;
  opacity: 0; transform: translateY(6px);
  transition: transform 160ms ease-in, opacity 120ms ease;
}
.agr-word[data-show="true"] {
  opacity: 1; transform: none;
  transition: transform 380ms cubic-bezier(.3, 1.35, .5, 1) 40ms, opacity 200ms ease 40ms;
}
.agr-word[data-show="false"]:first-child { transform: translateY(-6px); }
/* the running verb shimmers, like a light passing over it */
.agr-step[data-active="true"] .agr-word:first-child {
  color: transparent;
  background: linear-gradient(100deg, var(--agr-mute) 30%, #fff 50%, var(--agr-mute) 70%) 0 0 / 260% 100%;
  -webkit-background-clip: text; background-clip: text;
  animation: agr-shine 1.4s linear infinite;
}
@keyframes agr-shine { from { background-position: 130% 0; } to { background-position: -130% 0; } }
.agr-target {
  min-width: 0; overflow: hidden; text-overflow: ellipsis;
  font: 12px/1 ui-monospace, "SF Mono", Menlo, monospace;
  color: var(--agr-mute);
}
.agr-note {
  margin-left: auto; flex: none;
  font: 500 11.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: var(--agr-mute);
  opacity: 0; transform: translateX(-6px);
  transition: opacity 160ms ease, transform 160ms ease;
}
.agr-note[data-show="true"] { opacity: 1; transform: none; transition: opacity 260ms ease 120ms, transform 420ms cubic-bezier(.3, 1.4, .5, 1) 120ms; }
.agr-note[data-tone="bad"] { color: var(--agr-red); }
.agr-note[data-tone="good"] { color: var(--agr-accent); }

/* the spinner: an arc going round, then the ring closes, fills, and checks */
.agr-spin { display: grid; place-items: center; width: 18px; height: 18px; flex: none; }
.agr-spin svg { overflow: visible; }
.agr-spin-track { fill: none; stroke: rgb(255 255 255 / .1); stroke-width: 2; }
.agr-spin-turn { transform-origin: 10px 10px; animation: agr-turn 760ms linear infinite; }
.agr-spin-arc {
  fill: none; stroke: var(--agr-accent); stroke-width: 2; stroke-linecap: round;
  stroke-dasharray: 50.3; stroke-dashoffset: 36;
  transition: stroke-dashoffset 220ms cubic-bezier(.5, 0, .2, 1);
}
.agr-spin-fill {
  fill: var(--agr-accent);
  transform-origin: 10px 10px; transform: scale(0);
  transition: transform 140ms ease-in;
}
.agr-spin-check {
  fill: none; stroke: #121212; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 14; stroke-dashoffset: 14;
}
.agr-spin[data-done="true"] .agr-spin-arc { stroke-dashoffset: 0; }
.agr-spin[data-done="true"] .agr-spin-fill { transform: scale(1); transition: transform 380ms cubic-bezier(.3, 1.6, .5, 1) 150ms; }
.agr-spin[data-done="true"] .agr-spin-check { stroke-dashoffset: 0; transition: stroke-dashoffset 260ms cubic-bezier(.6, 0, .2, 1) 300ms; }
.agr-spin[data-done="true"] .agr-spin-turn { animation-play-state: paused; }

/* --------------------------------------------------------------- the log */
.agr-log {
  position: absolute; inset: 0;
  padding: 10px 12px;
  border-radius: 12px;
  background: #0d0d0e;
  box-shadow: inset 0 0 0 1px var(--agr-line), inset 0 8px 18px -10px rgb(0 0 0 / .8);
  overflow: hidden;
  transform: translateY(104%);
  visibility: hidden;
  /* older lines fade out as they scroll off the top */
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 26px);
  mask-image: linear-gradient(to bottom, transparent 0, #000 26px);
  transition: transform 220ms cubic-bezier(.4, 0, 1, 1), visibility 0s 220ms;
}
.agr-log[data-open="true"] {
  transform: none; visibility: visible;
  transition: transform 440ms cubic-bezier(.3, 1.18, .5, 1), visibility 0s;
}
/* newest line at the bottom: the column slides up one line at a time */
.agr-log-lines {
  display: grid; gap: 0;
  transform: translateY(calc(var(--n) * -18px));
  transition: transform 300ms cubic-bezier(.3, 1.2, .5, 1);
}
.agr-line {
  height: 18px;
  font: 11.5px/18px ui-monospace, "SF Mono", Menlo, monospace;
  color: #b9b9bf;
  white-space: pre; overflow: hidden; text-overflow: ellipsis;
  opacity: 0; transform: translateX(-4px);
  transition: opacity 200ms ease, transform 300ms ease;
}
.agr-line[data-shown="true"] { opacity: 1; transform: none; }
.agr-line[data-kind="$ np"] { color: var(--agr-ink); }
.agr-line[data-kind="FAIL"] { color: var(--agr-red); }
.agr-line[data-kind="PASS"] { color: var(--agr-accent); }
.agr-line[data-kind="edit"] { color: color-mix(in srgb, var(--agr-accent) 60%, #b9b9bf); }

/* ------------------------------------------------------------ the toggle */
.agr-toggle {
  display: flex; align-items: center; gap: 10px;
  width: 100%; height: 30px; margin-top: 8px; padding: 0 9px;
  border: 0; border-radius: 9px;
  background: transparent;
  color: var(--agr-ink);
  font: inherit; font-size: 12.5px; font-weight: 500; text-align: left;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px var(--agr-line);
  transition: background-color 160ms ease, transform 200ms cubic-bezier(.3, 1.4, .5, 1);
}
.agr-toggle:hover { background: rgb(255 255 255 / .04); }
.agr-toggle:active { transform: scale(.98); }
.agr-toggle:focus-visible { outline: 2px solid var(--agr-accent); outline-offset: 2px; }
.agr-toggle-label { flex: none; min-width: 52px; }
.agr-tail { flex: 1; min-width: 0; overflow: hidden; }
.agr-tail-text {
  display: block;
  font: 11px/1.2 ui-monospace, "SF Mono", Menlo, monospace; color: var(--agr-mute);
  white-space: pre; overflow: hidden; text-overflow: ellipsis;
  animation: agr-tick 300ms cubic-bezier(.3, 1.3, .5, 1) both;
}
@keyframes agr-tick { from { opacity: 0; transform: translateY(7px); } }
.agr-chev { color: var(--agr-mute); transition: transform 300ms cubic-bezier(.3, 1.4, .5, 1); }
.agr-toggle[aria-expanded="true"] .agr-chev { transform: rotate(180deg); }

/* --------------------------------------------------------- foot: the diff */
.agr-foot { position: relative; display: grid; height: 40px; margin-top: 8px; }
.agr-wait, .agr-diff { grid-area: 1 / 1; display: flex; align-items: center; }
.agr-wait {
  gap: 9px; padding: 0 10px; color: var(--agr-mute); font-size: 12.5px;
  transition: opacity 160ms ease;
}
.agr-wait[data-show="false"] { opacity: 0; }
.agr-dots { display: inline-flex; gap: 3px; }
.agr-dots i { width: 4px; height: 4px; border-radius: 9px; background: var(--agr-mute); animation: agr-dot 1s ease-in-out infinite; }
.agr-dots i:nth-child(2) { animation-delay: 130ms; }
.agr-dots i:nth-child(3) { animation-delay: 260ms; }
@keyframes agr-dot { 0%, 60%, 100% { transform: none; opacity: .5; } 30% { transform: translateY(-3px); opacity: 1; } }
.agr-diff {
  gap: 8px; padding: 0 5px 0 11px;
  border-radius: 11px;
  background: color-mix(in srgb, var(--agr-accent) 7%, #1d1d20);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--agr-accent) 18%, transparent), inset 0 1px 0 rgb(255 255 255 / .05);
  color: var(--agr-ink);
  font-size: 12.5px; font-weight: 500;
  opacity: 0; transform: translateY(12px) scale(.97);
  pointer-events: none;
  transition: opacity 140ms ease, transform 160ms ease-in;
}
.agr-diff[data-show="true"] {
  opacity: 1; transform: none; pointer-events: auto;
  transition: opacity 240ms ease, transform 520ms cubic-bezier(.3, 1.4, .5, 1);
}
.agr-diff > svg { color: var(--agr-mute); }
.agr-files { white-space: nowrap; }
.agr-add, .agr-del { font: 600 12px/1 ui-monospace, "SF Mono", Menlo, monospace; font-variant-numeric: tabular-nums; }
.agr-add { color: var(--agr-accent); }
.agr-del { color: var(--agr-red); }
.agr-blocks { display: inline-flex; gap: 2px; margin-left: 2px; }
.agr-blocks i { width: 7px; height: 7px; border-radius: 2px; background: rgb(255 255 255 / .14); transform: scale(0); }
.agr-blocks i[data-k="add"] { background: var(--agr-accent); }
.agr-blocks i[data-k="del"] { background: var(--agr-red); }
.agr-diff[data-show="true"] .agr-blocks i { animation: agr-block 360ms cubic-bezier(.3, 1.7, .5, 1) forwards; }
.agr-diff[data-show="true"] .agr-blocks i:nth-child(2) { animation-delay: 50ms; }
.agr-diff[data-show="true"] .agr-blocks i:nth-child(3) { animation-delay: 100ms; }
.agr-diff[data-show="true"] .agr-blocks i:nth-child(4) { animation-delay: 150ms; }
.agr-diff[data-show="true"] .agr-blocks i:nth-child(5) { animation-delay: 200ms; }
@keyframes agr-block { from { transform: scale(0); } to { transform: scale(1); } }
.agr-replay {
  display: grid; place-items: center;
  width: 30px; height: 30px; margin-left: auto;
  border: 0; border-radius: 8px;
  background: rgb(255 255 255 / .06);
  color: var(--agr-ink);
  cursor: pointer;
  transition: background-color 160ms ease, transform 220ms cubic-bezier(.3, 1.4, .5, 1);
}
.agr-replay:hover { background: rgb(255 255 255 / .11); }
.agr-replay:hover svg { transform: rotate(-40deg); }
.agr-replay svg { transition: transform 380ms cubic-bezier(.3, 1.5, .5, 1); }
.agr-replay:active { transform: scale(.92); }
.agr-replay:focus-visible { outline: 2px solid var(--agr-accent); outline-offset: 2px; }

/* the run that's leaving fades quickly before the next one starts */
.agr-body, .agr-foot, .agr-toggle { transition: opacity 200ms ease; }
.agr[data-leaving="true"] .agr-body,
.agr[data-leaving="true"] .agr-foot { opacity: 0; }

.agr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .agr-step, .agr-step[data-shown="true"], .agr-word, .agr-word[data-show="true"], .agr-note, .agr-note[data-show="true"],
  .agr-diff, .agr-diff[data-show="true"], .agr-log, .agr-log[data-open="true"], .agr-log-lines, .agr-line {
    transform: none !important;
    transition: opacity 150ms ease, visibility 0s;
  }
  .agr-spin-turn, .agr-state i, .agr-dots i, .agr-tail-text { animation: none; }
  .agr-step[data-active="true"] .agr-word:first-child { animation: none; color: var(--agr-ink); background: none; }
  .agr-spin-fill, .agr-spin-check, .agr-spin-arc { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .agr-diff[data-show="true"] .agr-blocks i { animation: none; transform: none; }
  .agr-log-lines { transition: none; }
  .agr-log { opacity: 0; }
  .agr-log[data-open="true"] { opacity: 1; }
}
`;
