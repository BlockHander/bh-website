"use client";
// Construct Design · stepper-flow. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stepper-flow

/**
 * STEPPER FLOW
 *
 * A checkout stepper with no card and no row of dots: the steps are lines
 * on a drum. The one you're on faces you, big; the ones before and after
 * turn away, small and pale. Press the round button and the drum rolls a
 * line up on a spring (it overshoots and settles), the step you leave gets
 * its check, and the ring round the button gains a quarter. On the last
 * step the ring closes, the arrow becomes a check, and after a moment it
 * all unwinds so the next person can try. Left alone it plays itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <StepperFlow onComplete={(order) => placeOrder(order)} />
 *
 * Props
 *   steps       { label, detail }[]                  Bag, Shipping, Payment, Review
 *   start       the step it opens on                 0
 *   accent      the ring, the button and the checks  "#17181a"
 *   currency    used in the default details          "€"
 *   autoplay    play itself while nobody touches it  true
 *   sound       a tick per step, two notes at the end true
 *   onStep      called with the new step
 *   onComplete  called when the last step is confirmed
 *
 * Keyboard: the two buttons are real buttons; with focus anywhere inside,
 * → / Enter go on and ← goes back. Reduced motion: the drum jumps to the
 * line without rolling and nothing plays on its own.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

type Step = { label: string; detail?: string };
type Props = {
  steps?: Step[];
  start?: number;
  accent?: string;
  currency?: string;
  autoplay?: boolean;
  sound?: boolean;
  onStep?: (index: number) => void;
  onComplete?: (order: { shipping: string; payment: string; total: number }) => void;
};

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
type Voice = { f: number; to?: number; ms?: number; gain?: number; wave?: OscillatorType; at?: number };
let audio: AudioContext | null = null;
function voice(v: Voice) {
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
    const t = ac.currentTime + 0.004 + (v.at ?? 0) / 1000;
    const d = Math.min(60, v.ms ?? 30) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, v.gain ?? 0.03), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = v.wave ?? "sine";
    o.frequency.setValueAtTime(v.f, t);
    if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, t + d);
    o.connect(env);
    o.start(t);
    o.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the control */
  }
}

const LINE = 58; // px between two lines on the drum

/* where a line sits on the drum, from how far it is from the front */
function place(d: number) {
  const a = Math.min(2.4, Math.abs(d));
  const push = d > 0 ? Math.min(1, d) * 16 : Math.max(-1, d) * 2; // the line you're on carries a detail under it: the next one waits lower
  return {
    transform: `translateY(${(d * LINE * (1 - a * 0.1) + push).toFixed(2)}px) rotateX(${(-d * 34).toFixed(2)}deg) scale(${(1 - a * 0.2).toFixed(3)})`,
    opacity: Math.max(0, 1 - a * 0.62).toFixed(3),
    near: Math.max(0, 1 - a * 2.2).toFixed(3),
  };
}

export default function StepperFlow({
  steps,
  start = 0,
  accent = "#17181a",
  currency = "€",
  autoplay = true,
  sound = true,
  onStep,
  onComplete,
}: Props) {
  const list: Step[] = steps ?? [
    { label: "Bag", detail: `2 items · ${currency}113.00` },
    { label: "Shipping", detail: "Standard · 2 to 4 days" },
    { label: "Payment", detail: "Visa ending 4242" },
    { label: "Review", detail: `Pay ${currency}113.00` },
  ];
  const n = list.length;
  const first = Math.max(0, Math.min(n - 1, Math.round(start)));
  const [step, setStep] = useState(first);
  const [done, setDone] = useState(false);

  const root = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLLIElement | null)[]>([]);
  const ring = useRef<SVGCircleElement>(null);
  const quiet = useRef(false); // true while it plays itself: no sound
  const sim = useRef({ x: first, v: 0, aim: first, fill: (first + 1) / n, fv: 0, fillAim: (first + 1) / n, raf: 0, last: 0 });

  /* the drum: every line is placed from one number, how far it is from the front */
  const paint = useCallback(() => {
    const s = sim.current;
    for (let i = 0; i < lines.current.length; i++) {
      const el = lines.current[i];
      if (!el) continue;
      const at = place(i - s.x);
      el.style.transform = at.transform;
      el.style.opacity = at.opacity;
      el.style.setProperty("--sfl-near", at.near);
    }
    if (ring.current) ring.current.style.strokeDashoffset = String(Math.max(0, 1 - s.fill).toFixed(4));
  }, []);

  const run = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    s.last = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.032, s.last ? (now - s.last) / 1000 : 0.016);
      s.last = now;
      /* an underdamped spring: it rolls past the line and comes back */
      s.v += (-190 * (s.x - s.aim) - 15 * s.v) * dt;
      s.x += s.v * dt;
      s.fv += (-150 * (s.fill - s.fillAim) - 13 * s.fv) * dt;
      s.fill += s.fv * dt;
      paint();
      const still = Math.abs(s.x - s.aim) < 0.001 && Math.abs(s.v) < 0.01 && Math.abs(s.fill - s.fillAim) < 0.001 && Math.abs(s.fv) < 0.01;
      if (still) {
        s.x = s.aim;
        s.fill = s.fillAim;
        paint();
        s.raf = 0;
        return;
      }
      s.raf = requestAnimationFrame(tick);
    };
    s.raf = requestAnimationFrame(tick);
  }, [paint]);

  const aimAt = useCallback(
    (i: number, full: boolean) => {
      const s = sim.current;
      s.aim = i;
      s.fillAim = full ? 1 : (i + 1) / n;
      if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        s.x = s.aim;
        s.v = 0;
        s.fill = s.fillAim;
        s.fv = 0;
        paint();
        return;
      }
      run();
    },
    [n, paint, run],
  );

  useEffect(() => {
    paint();
    const s = sim.current;
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [paint]);

  const resetTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(resetTimer.current), []);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (done) return;
      if (dir === 1 && step === n - 1) {
        setDone(true);
        aimAt(step, true);
        sim.current.v -= 1.6; // a small nod
        run();
        if (sound && !quiet.current) {
          voice({ f: 660, ms: 50, gain: 0.04 });
          voice({ f: 990, ms: 60, gain: 0.04, at: 90 });
        }
        if (!quiet.current) onComplete?.({ shipping: list[1]?.detail ?? "", payment: list[2]?.detail ?? "", total: 113 });
        /* demo: unwind after a moment so the next visitor can try. Remove for real use. */
        resetTimer.current = window.setTimeout(() => {
          setDone(false);
          setStep(0);
          aimAt(0, false);
        }, 1900);
        return;
      }
      const next = Math.max(0, Math.min(n - 1, step + dir));
      if (next === step) {
        sim.current.v += dir * 2.2; // nothing that way: it rocks and stays
        run();
        return;
      }
      setStep(next);
      aimAt(next, false);
      if (sound && !quiet.current) voice({ f: dir === 1 ? 420 + next * 70 : 360, to: dir === 1 ? 520 + next * 70 : 300, ms: 36, gain: 0.035, wave: "triangle" });
      if (!quiet.current) onStep?.(next);
    },
    [aimAt, done, list, n, onComplete, onStep, run, sound, step],
  );

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, it presses its own button. It stops the
     moment a pointer or focus arrives and starts again after you leave. */
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let hands = false;
    let seen = false;
    const beat = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      timer = window.setTimeout(() => {
        quiet.current = true;
        goRef.current(1);
        beat();
      }, 1500);
    };
    const enter = () => {
      hands = true;
      quiet.current = false;
      window.clearTimeout(timer);
    };
    const leave = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(beat, 2400);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) beat();
      else window.clearTimeout(timer);
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
    };
  }, [autoplay]);

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(-1);
    }
  };

  const last = step === n - 1;
  const nextLabel = done ? "Order placed" : last ? list[step]?.detail ?? "Confirm" : `Continue to ${list[step + 1]?.label.toLowerCase()}`;

  return (
    <div ref={root} className="sfl" data-done={done || undefined} style={{ "--sfl-accent": accent } as CSSProperties} role="group" aria-label="Checkout" onKeyDown={onKey}>
      <style>{css}</style>

      <div className="sfl-left">
        <div className="sfl-count" aria-live="polite">
          <span className="sfl-count-n">{String(step + 1).padStart(2, "0")}</span>
          <span className="sfl-count-of"> / {String(n).padStart(2, "0")}</span>
          <span className="sfl-sr">
            Step {step + 1} of {n}: {list[step]?.label}
          </span>
        </div>
        <ol className="sfl-drum">
          {list.map((s, i) => (
            <li
              key={i}
              ref={(el) => {
                lines.current[i] = el;
              }}
              className="sfl-line"
              style={{ transform: place(i - first).transform, opacity: place(i - first).opacity, "--sfl-near": place(i - first).near } as CSSProperties}
              data-state={i < step || done ? "done" : i === step ? "now" : "todo"}
              aria-current={i === step ? "step" : undefined}
            >
              <span className="sfl-name">
                {s.label}
                <svg className="sfl-tick" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4.5 10.5l3.6 3.6 7.4-8" pathLength={1} />
                </svg>
              </span>
              {s.detail ? <span className="sfl-detail">{s.detail}</span> : null}
            </li>
          ))}
        </ol>
      </div>

      <div className="sfl-right">
        <button type="button" className="sfl-go" onClick={() => go(1)} aria-label={nextLabel} title={nextLabel}>
          <svg className="sfl-ring" viewBox="0 0 100 100" aria-hidden="true">
            <circle className="sfl-ring-bed" cx="50" cy="50" r="46" />
            <circle ref={ring} className="sfl-ring-fill" cx="50" cy="50" r="46" pathLength={1} style={{ strokeDashoffset: 1 - (first + 1) / n }} />
          </svg>
          <span className="sfl-core">
            <svg className="sfl-arrow" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
            <svg className="sfl-check" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5.5 12.5l4.4 4.4 8.6-9.4" pathLength={1} />
            </svg>
          </span>
        </button>
        <button type="button" className="sfl-back" onClick={() => go(-1)} disabled={step === 0 || done} aria-label="Back">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          Back
        </button>
      </div>
    </div>
  );
}

const css = `
.sfl { --sfl-accent: #17181a; --sfl-ink: #17181a; --sfl-dim: #737270;
  position: relative; display: flex; align-items: center; justify-content: space-between; gap: 18px;
  width: 364px; max-width: 100%; height: 244px; box-sizing: border-box; padding: 0 6px 0 10px;
  font-family: inherit; color: var(--sfl-ink); -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; }
.sfl *, .sfl *::before, .sfl *::after { box-sizing: border-box; }
.sfl-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.sfl-left { position: relative; flex: 1; min-width: 0; height: 100%; }
.sfl-count { position: absolute; left: 2px; top: 6px; font-size: 12px; letter-spacing: .04em; font-variant-numeric: tabular-nums; color: var(--sfl-dim); }
.sfl-count-n { color: var(--sfl-ink); font-weight: 500; }

.sfl-drum { position: absolute; inset: 0; margin: 0; padding: 0; list-style: none; perspective: 520px; perspective-origin: 12% 50%;
  -webkit-mask-image: linear-gradient(to bottom, transparent 4%, #000 30%, #000 70%, transparent 96%);
  mask-image: linear-gradient(to bottom, transparent 4%, #000 30%, #000 70%, transparent 96%); }
.sfl-line { position: absolute; left: 0; top: 50%; margin-top: -30px; height: 60px; display: flex; flex-direction: column; justify-content: center;
  transform-origin: 0 50%; will-change: transform, opacity; white-space: nowrap; --sfl-near: 0; }
.sfl-name { display: inline-flex; align-items: center; gap: 10px; font-size: 42px; line-height: 1; font-weight: 500; letter-spacing: -0.035em; }
.sfl-detail { margin-top: 7px; padding-left: 3px; font-size: 13.5px; font-weight: 400; color: var(--sfl-dim); font-variant-numeric: tabular-nums;
  opacity: var(--sfl-near); transform: translateY(calc((1 - var(--sfl-near)) * -6px)); }
.sfl-tick { width: 22px; height: 22px; flex: none; fill: none; stroke: var(--sfl-accent); stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 160ms ease-in; }
.sfl-line[data-state="done"] .sfl-tick { stroke-dashoffset: 0; transition: stroke-dashoffset 360ms cubic-bezier(.3,1.3,.5,1) 120ms; }

.sfl-right { position: relative; flex: none; width: 104px; display: flex; flex-direction: column; align-items: center; gap: 14px; }
.sfl-go { position: relative; width: 104px; height: 104px; padding: 0; border: 0; border-radius: 50%; background: none; color: #fff; cursor: pointer;
  -webkit-tap-highlight-color: transparent; transition: transform 320ms cubic-bezier(.3,1.5,.5,1); }
.sfl-go:active { transform: scale(.94); transition-duration: 90ms; }
.sfl-go:focus-visible, .sfl-back:focus-visible { outline: 2px solid var(--sfl-accent); outline-offset: 3px; }
.sfl-ring { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
.sfl-ring circle { fill: none; stroke-width: 3; }
.sfl-ring-bed { stroke: rgba(0,0,0,.09); }
.sfl-ring-fill { stroke: var(--sfl-accent); stroke-linecap: round; stroke-dasharray: 1 1; stroke-dashoffset: 1; }
.sfl-core { position: absolute; inset: 13px; border-radius: 50%; background: var(--sfl-accent); display: grid; place-items: center;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 8px 18px -8px rgba(0,0,0,.45);
  transition: inset 420ms cubic-bezier(.3,1.5,.5,1); }
.sfl[data-done] .sfl-core { inset: 6px; }
.sfl-core svg { grid-area: 1 / 1; width: 28px; height: 28px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.sfl-arrow { transition: transform 300ms cubic-bezier(.3,1.5,.5,1), opacity 160ms; }
.sfl-go:hover .sfl-arrow { transform: translateX(3px); }
.sfl[data-done] .sfl-arrow { transform: translateX(16px); opacity: 0; }
.sfl-check path { stroke-dasharray: 1 1; stroke-dashoffset: 1; transition: stroke-dashoffset 120ms; }
.sfl[data-done] .sfl-check path { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms cubic-bezier(.3,1.2,.5,1) 140ms; }

.sfl-back { display: inline-flex; align-items: center; gap: 5px; height: 30px; padding: 0 12px 0 9px; border: 0; border-radius: 999px; background: rgba(0,0,0,.055);
  font: inherit; font-size: 13px; font-weight: 500; color: var(--sfl-ink); cursor: pointer; -webkit-tap-highlight-color: transparent;
  transition: transform 300ms cubic-bezier(.3,1.5,.5,1), opacity 200ms, background-color 160ms; }
.sfl-back svg { width: 14px; height: 14px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.sfl-back:hover { background: rgba(0,0,0,.09); }
.sfl-back:active { transform: scale(.94); transition-duration: 90ms; }
.sfl-back:disabled { opacity: .32; cursor: default; transform: none; }

@media (prefers-reduced-motion: reduce) {
  .sfl-go, .sfl-core, .sfl-arrow, .sfl-back, .sfl-tick, .sfl-check path { transition: none !important; }
}
`;
