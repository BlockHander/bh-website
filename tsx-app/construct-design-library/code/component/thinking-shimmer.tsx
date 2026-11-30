"use client";
// Construct Design · thinking-shimmer. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=thinking-shimmer

/**
 * THINKING SHIMMER
 *
 * The status line an AI shows while it works. "Thinking" with a band of
 * light sweeping through the letters, then each step rolls up into place
 * ("Reading your files", "Planning the change"…) with a small timer
 * counting beside it. Open "Show steps" to see the whole plan: finished
 * steps tick themselves off, the current one spins.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ThinkingShimmer steps={["Reading your files", "Writing code"]} />
 *
 * Props
 *   tone     the text and spinner colour                       "#17181a"
 *   speed    how long each step takes in the demo, in ms        1800
 *   steps    what it does, in order                             four coding steps
 *   active   drive it yourself: the index of the current step; leave it
 *            out and the demo plays the steps on a loop
 *   sound    a soft click when Show steps opens or closes (the demo itself stays
 *            quiet; silent under <html data-cd-mute="1">)            true
 *
 * The demo loops: when it's done it says so for ~2s and starts again. In
 * your app, pass `active` from your own progress and remove the loop.
 *
 * Keyboard: the "Show steps" button opens and closes the list (Space/Enter).
 * Screen readers hear each new step once, politely; the timer stays quiet.
 * Reduced motion: no sweep, no roll, labels simply change; the spinner slows.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  tone?: string;
  speed?: number;
  steps?: string[];
  active?: number;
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


const DEFAULT_STEPS = ["Reading your files", "Planning the change", "Writing code", "Checking it"];

export default function ThinkingShimmer({ tone = "#17181a", speed = 1800, steps = DEFAULT_STEPS, active, sound = true }: Props) {
  const blip = useBlip(sound);
  // -1 = thinking, 0…n-1 = working on that step, n = done.
  const [phase, setPhase] = useState(-1);
  const [elapsed, setElapsed] = useState(0);
  const [open, setOpen] = useState(false);
  const started = useRef(0);
  const id = useId();
  const n = steps.length;
  const current = active ?? phase;
  const done = current >= n;

  // The demo's clock: one step every `speed` ms, a pause on "Done", then again.
  useEffect(() => {
    if (active !== undefined) return;
    const t = setTimeout(
      () => setPhase((p) => (p >= n ? -1 : p + 1)),
      phase >= n ? 2200 : phase === -1 ? Math.max(900, speed * 0.8) : speed,
    );
    return () => clearTimeout(t);
  }, [phase, speed, n, active]);

  // The timer: real seconds since it started thinking, frozen once done.
  useEffect(() => {
    if (current === -1 || started.current === 0) {
      started.current = performance.now();
      setElapsed(0);
    }
    if (done) return;
    const t = setInterval(() => setElapsed(Math.floor((performance.now() - started.current) / 1000)), 250);
    return () => clearInterval(t);
  }, [current, done]);

  const labels = ["Thinking", ...steps, "Done"];
  const shown = Math.min(n + 1, current + 1);

  return (
    <>
      <style>{css}</style>
      <div className="tsh" data-done={done} style={{ "--tone": tone, "--speed": `${speed}ms` } as CSSProperties}>
        <div className="tsh-head">
          <span className="tsh-icon" aria-hidden>
            <svg className="tsh-spin" width="18" height="18" viewBox="0 0 18 18">
              <circle cx="9" cy="9" r="7" />
              <circle className="tsh-arc" cx="9" cy="9" r="7" />
            </svg>
            <svg className="tsh-ok" width="18" height="18" viewBox="0 0 18 18">
              <circle cx="9" cy="9" r="9" />
              <path d="M5.2 9.3l2.5 2.5 5.1-5.4" />
            </svg>
          </span>

          <span className="tsh-roll" aria-hidden>
            {labels.map((l, i) => (
              <span key={i} className="tsh-label" data-state={i === shown ? "in" : i < shown ? "out" : "wait"}>
                {l}
              </span>
            ))}
          </span>

          <span className="tsh-time" aria-hidden>
            {elapsed}s
          </span>
        </div>

        <span className="tsh-sr" role="status" aria-live="polite">
          {done ? `Done in ${elapsed} seconds` : labels[shown]}
        </span>

        <button type="button" className="tsh-toggle" aria-expanded={open} aria-controls={`${id}-list`} onClick={() => {
            blip(open ? { f: 1300, to: 900, d: 0.028, g: 0.028, type: "triangle" } : { f: 900, to: 1400, d: 0.028, g: 0.028, type: "triangle" });
            setOpen((o) => !o);
          }}>
          {open ? "Hide steps" : "Show steps"}
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
            <path d="M3 4.5l3 3 3-3" />
          </svg>
        </button>

        <div className="tsh-drawer" data-open={open}>
          <ol className="tsh-steps" id={`${id}-list`} aria-label="Steps" aria-hidden={!open}>
            {steps.map((s, i) => {
              const state = i < current ? "done" : i === current ? "now" : "next";
              return (
                <li key={i} className="tsh-step" data-state={state} style={{ "--i": i } as CSSProperties}>
                  <span className="tsh-dot" aria-hidden>
                    <svg width="16" height="16" viewBox="0 0 16 16">
                      <circle className="tsh-dot-ring" cx="8" cy="8" r="6.5" />
                      <circle className="tsh-dot-arc" cx="8" cy="8" r="6.5" />
                      <circle className="tsh-dot-fill" cx="8" cy="8" r="8" />
                      <path className="tsh-dot-check" d="M4.7 8.2l2.2 2.2 4.4-4.7" />
                    </svg>
                  </span>
                  <span className="tsh-step-text">{s}</span>
                  <span className="tsh-sr">{state === "done" ? ", done" : state === "now" ? ", in progress" : ", to do"}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </>
  );
}

const css = `
.tsh {
  --ink: #17181a;
  --base: color-mix(in srgb, var(--tone) 82%, #fff);
  --shine: color-mix(in srgb, var(--tone) 18%, #fff);
  --line: color-mix(in srgb, #17181a 10%, transparent);
  position: relative;
  box-sizing: border-box;
  width: 340px;
  max-width: 100%;
  padding: 18px 20px 13px;
  border-radius: 22px;
  background: #fff;
  color: var(--ink);
  font-family: inherit;
  text-align: left;
  box-shadow:
    0 0 0 1px var(--line),
    0 1px 2px color-mix(in srgb, #17181a 6%, transparent),
    0 14px 30px -16px color-mix(in srgb, #17181a 30%, transparent);
}

.tsh-head { display: flex; align-items: center; gap: 10px; height: 24px; }

/* spinner ↔ check */
.tsh-icon { position: relative; display: grid; flex: none; width: 18px; height: 18px; }
.tsh-icon svg { grid-area: 1 / 1; display: block; overflow: visible; }
.tsh-spin circle { fill: none; stroke: color-mix(in srgb, var(--tone) 16%, transparent); stroke-width: 2; }
.tsh-spin .tsh-arc {
  stroke: var(--tone);
  stroke-linecap: round;
  stroke-dasharray: 12 44;
  transform-origin: 9px 9px;
  animation: tsh-turn 900ms linear infinite;
}
.tsh-spin { transition: opacity 200ms ease, transform 260ms ease; }
@keyframes tsh-turn { to { transform: rotate(360deg); } }
.tsh-ok { opacity: 0; transform: scale(.4); transition: opacity 120ms ease, transform 200ms ease; }
.tsh-ok circle { fill: var(--tone); }
.tsh-ok path { fill: none; stroke: #fff; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 12; stroke-dashoffset: 12; }
.tsh[data-done="true"] .tsh-spin { opacity: 0; transform: scale(.6); }
.tsh[data-done="true"] .tsh-ok { opacity: 1; transform: none; transition: opacity 160ms ease, transform 420ms cubic-bezier(.3, 1.6, .5, 1); }
.tsh[data-done="true"] .tsh-ok path { stroke-dashoffset: 0; transition: stroke-dashoffset 320ms 140ms cubic-bezier(.6, 0, .2, 1); }

/* the rolling label, with a sweep of light through it */
.tsh-roll { position: relative; flex: 1; min-width: 0; height: 24px; overflow: hidden; }
.tsh-label {
  position: absolute;
  inset: 0;
  overflow: hidden;
  font-size: 18px;
  font-weight: 500;
  letter-spacing: -0.015em;
  line-height: 24px;
  white-space: nowrap;
  text-overflow: ellipsis;
  color: transparent;
  background: linear-gradient(90deg, var(--base) 0%, var(--base) 36%, var(--shine) 50%, var(--base) 64%, var(--base) 100%) 0 0 / 280% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  animation: tsh-sweep 1.9s cubic-bezier(.45, .05, .55, .95) infinite;
  opacity: 0;
  transform: translateY(100%);
  filter: blur(2px);
  transition: transform 180ms cubic-bezier(.5, 0, .9, .5), opacity 140ms ease, filter 180ms ease;
}
/* the old step leaves fast; the new one rises in just after it, with a little overshoot */
.tsh-label[data-state="in"] {
  opacity: 1;
  transform: none;
  filter: none;
  transition: transform 520ms 110ms cubic-bezier(.2, .9, .3, 1.15), opacity 320ms 110ms ease, filter 320ms 110ms ease;
}
.tsh-label[data-state="out"] { transform: translateY(-100%); }
@keyframes tsh-sweep { from { background-position: 100% 0; } to { background-position: 0% 0; } }
.tsh[data-done="true"] .tsh-label { animation: none; color: var(--ink); background: none; }

.tsh-time {
  flex: none;
  min-width: 30px;
  padding: 2px 6px;
  border-radius: 6px;
  background: color-mix(in srgb, #17181a 5%, transparent);
  font: 500 12px/16px ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  text-align: center;
  color: color-mix(in srgb, #17181a 55%, transparent);
  box-sizing: border-box;
}

/* show / hide */
.tsh-toggle {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  margin: 6px 0 0 22px;
  padding: 0 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: color-mix(in srgb, #17181a 55%, transparent);
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 150ms ease, color 150ms ease;
}
.tsh-toggle:hover { background: color-mix(in srgb, #17181a 5%, transparent); color: var(--ink); }
.tsh-toggle:focus-visible { outline: 2px solid var(--tone); outline-offset: 1px; }
.tsh-toggle svg { display: block; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; transition: transform 300ms cubic-bezier(.3, 1.4, .5, 1); }
.tsh-toggle[aria-expanded="true"] svg { transform: rotate(180deg); }

.tsh-drawer { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 340ms cubic-bezier(.2, .9, .3, 1); }
.tsh-drawer[data-open="true"] { grid-template-rows: 1fr; }
.tsh-steps { min-height: 0; overflow: hidden; margin: 0; padding: 0; list-style: none; }
.tsh-steps::before { content: ""; display: block; height: 6px; margin: 0 0 6px; border-bottom: 1px solid var(--line); }

.tsh-step {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 30px;
  padding-left: 1px;
  font-size: 14px;
  white-space: nowrap;
  color: color-mix(in srgb, #17181a 45%, transparent);
  opacity: 0;
  transform: translateY(-4px);
  transition: opacity 200ms ease, transform 200ms ease, color 240ms ease;
}
.tsh-drawer[data-open="true"] .tsh-step {
  opacity: 1;
  transform: none;
  transition: opacity 300ms calc(60ms + var(--i) * 45ms) ease, transform 420ms calc(60ms + var(--i) * 45ms) cubic-bezier(.3, 1.3, .5, 1), color 240ms ease;
}
.tsh-step[data-state="done"] { color: color-mix(in srgb, #17181a 72%, transparent); }
.tsh-step[data-state="now"] { color: var(--ink); font-weight: 500; }
.tsh-step-text { overflow: hidden; text-overflow: ellipsis; }

.tsh-dot { display: grid; flex: none; }
.tsh-dot svg { display: block; overflow: visible; }
.tsh-dot-ring { fill: none; stroke: color-mix(in srgb, #17181a 22%, transparent); stroke-width: 1.5; stroke-dasharray: 2.2 2.9; transition: opacity 200ms ease; }
.tsh-dot-arc { fill: none; stroke: var(--tone); stroke-width: 1.8; stroke-linecap: round; stroke-dasharray: 10 31; transform-origin: 8px 8px; opacity: 0; transition: opacity 160ms ease; }
.tsh-dot-fill { fill: var(--tone); transform-origin: 8px 8px; transform: scale(0); transition: transform 180ms ease; }
.tsh-dot-check { fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 11; stroke-dashoffset: 11; transition: stroke-dashoffset 120ms ease; }

.tsh-step[data-state="now"] .tsh-dot-ring { stroke-dasharray: none; stroke: color-mix(in srgb, var(--tone) 16%, transparent); }
.tsh-step[data-state="now"] .tsh-dot-arc { opacity: 1; animation: tsh-turn 900ms linear infinite; }
.tsh-step[data-state="done"] .tsh-dot-ring { opacity: 0; }
.tsh-step[data-state="done"] .tsh-dot-fill { transform: none; transition: transform 380ms cubic-bezier(.3, 1.6, .5, 1); }
.tsh-step[data-state="done"] .tsh-dot-check { stroke-dashoffset: 0; transition: stroke-dashoffset 300ms 120ms cubic-bezier(.6, 0, .2, 1); }

.tsh-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .tsh-label { animation: none; color: var(--tone); background: none; transform: none !important; filter: none !important; transition: opacity 200ms ease; }
  .tsh-spin .tsh-arc, .tsh-step[data-state="now"] .tsh-dot-arc { animation-duration: 2.4s; }
  .tsh-drawer, .tsh-step, .tsh-toggle svg, .tsh-ok, .tsh-dot-fill { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
