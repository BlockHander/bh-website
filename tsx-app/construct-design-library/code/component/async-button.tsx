"use client";
// Construct Design · async-button. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=async-button

/**
 * ASYNC BUTTON
 *
 * One button, nothing around it, that tells the truth about the request.
 * Press it and it folds into a circle whose ring is the spinner. If the save
 * lands, that same ring closes and turns into a check while the button
 * springs open to "Saved" in green. If it fails, the circle turns red and
 * shakes like a head saying no (a real spring: hard at first, dying out),
 * opens into "Retry", and the line under it becomes the reason. The width
 * always springs to the exact width of its next label: nothing jumps.
 *
 * As a demo, it fails every other try so both endings show, goes back to
 * "Save changes" 1.8s after a success, and presses itself when nobody is
 * touching it (the idle loop stops the moment a pointer arrives). Pass
 * `action` and it does none of that: it waits on your promise (resolve =
 * saved, reject = error).
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AsyncButton action={() => fetch("/api/workspace", { method: "PATCH", body })} />
 *
 * Props
 *   action    () => Promise. Resolve = success, reject(error) = failure     simulated
 *   label     the idle label                                               "Save changes"
 *   tone      the idle colour                                              "#17181a"
 *   fail      demo only: "alternate", "never" or "always"                 "alternate"
 *   duration  demo only: how long the fake request takes, in ms           1100
 *   sound     a click, a rising pair when saved, a low buzz on error      true
 *
 * Keyboard: Space/Enter on the button. The result is
 * announced (aria-live). Reduced motion: no shake and no width spring; the
 * colours and icons still change.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  action?: () => Promise<unknown>;
  label?: string;
  tone?: string;
  fail?: "alternate" | "never" | "always";
  duration?: number;
  sound?: boolean;
};

type Phase = "idle" | "loading" | "success" | "error";

const LABELS: Record<Exclude<Phase, "loading">, string> = { idle: "", success: "Saved", error: "Retry" };

export default function AsyncButton({ action, label = "Save changes", tone = "#17181a", fail = "alternate", duration = 1100, sound = true }: Props) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [reason, setReason] = useState("");
  const [widths, setWidths] = useState<Record<Phase, number>>({ idle: 172, loading: 56, success: 124, error: 120 });
  const wrap = useRef<HTMLDivElement>(null);
  const quiet = useRef(false); // the idle loop never makes a sound
  const tries = useRef(0);
  const btn = useRef<HTMLButtonElement>(null);
  const measure = useRef<Record<string, HTMLSpanElement | null>>({});
  const timers = useRef<number[]>([]);
  const shakeRaf = useRef(0);
  const reduced = useReducedMotion();
  const sing = useSound(sound);
  const play = (notes: Note[]) => {
    if (!quiet.current) sing(notes);
  };

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(shakeRaf.current);
    },
    [],
  );

  // Every label's width, measured from hidden twins (and again once fonts load).
  useLayoutEffect(() => {
    const read = () => {
      const m = measure.current;
      const w = (k: string, fallback: number) => (m[k] ? Math.ceil(m[k]!.offsetWidth) : fallback);
      setWidths({ idle: w("idle", 172), loading: 56, success: w("success", 124), error: w("error", 120) });
    };
    read();
    document.fonts?.ready.then(read).catch(() => {});
  }, [label]);

  // A head-shake: x = A·e^(−t/τ)·sin(ωt). Hard at first, dying out.
  const shake = useCallback(() => {
    const el = btn.current;
    if (!el || reduced) return;
    cancelAnimationFrame(shakeRaf.current);
    const t0 = performance.now();
    const step = (now: number) => {
      const t = (now - t0) / 1000;
      const x = 10 * Math.exp(-t * 7.5) * Math.sin(t * Math.PI * 2 * 7);
      el.style.translate = `${x.toFixed(2)}px 0`;
      if (t < 0.6) shakeRaf.current = requestAnimationFrame(step);
      else el.style.translate = "";
    };
    shakeRaf.current = requestAnimationFrame(step);
  }, [reduced]);

  const submit = () => {
    if (phase === "loading" || phase === "success") return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setPhase("loading");
    setReason("");
    play([{ f: 300, d: 0.025, g: 0.04, type: "triangle" }]);
    tries.current += 1;

    const done = (ok: boolean, why?: string) => {
      if (ok) {
        setPhase("success");
        play([{ f: 880, d: 0.045, g: 0.03 }, { f: 1318.5, d: 0.055, g: 0.03, at: 0.07 }]);
        // Demo reset: back to the idle label so the next visitor can try.
        if (!action) timers.current.push(window.setTimeout(() => setPhase("idle"), 1800));
        else timers.current.push(window.setTimeout(() => setPhase("idle"), 2400));
      } else {
        setPhase("error");
        setReason(why || "Couldn't reach the server. Nothing was lost.");
        play([{ f: 196, d: 0.05, g: 0.035, type: "square" }, { f: 156, d: 0.06, g: 0.035, type: "square", at: 0.075 }]);
        shake();
      }
    };

    if (action) {
      action().then(
        () => done(true),
        (err: unknown) => done(false, err instanceof Error ? err.message : undefined),
      );
      return;
    }
    const ok = fail === "never" ? true : fail === "always" ? false : tries.current % 2 === 0;
    timers.current.push(window.setTimeout(() => done(ok), duration));
  };

  // Nobody touching it: it presses itself (a visible press, then the request).
  useIdle(
    wrap,
    () => {
      const el = btn.current;
      if (!el || phase === "loading" || phase === "success") return;
      quiet.current = true;
      el.dataset.press = "1";
      timers.current.push(
        window.setTimeout(() => {
          delete el.dataset.press;
          submit();
        }, 170),
      );
    },
    2900,
  );

  /* demo only, a new value is shown at once (silent, nothing of yours is called):
     a new colour brings the idle button back, a new outcome presses it */
  const press = useRef(submit);
  press.current = submit;
  const shown = useRef({ tone, fail });
  useEffect(() => {
    const was = shown.current;
    shown.current = { tone, fail };
    if (action || (was.tone === tone && was.fail === fail)) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimationFrame(shakeRaf.current);
    if (btn.current) btn.current.style.translate = "";
    setPhase("idle");
    setReason("");
    if (was.fail === fail || reduced) return;
    quiet.current = true;
    timers.current.push(
      window.setTimeout(() => {
        const el = btn.current;
        if (el) el.dataset.press = "1";
        timers.current.push(
          window.setTimeout(() => {
            if (el) delete el.dataset.press;
            press.current();
          }, 170),
        );
      }, 250),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tone, fail]);

  const text = phase === "idle" ? label : phase === "loading" ? "" : LABELS[phase];
  const status = phase === "loading" ? "Saving…" : phase === "success" ? "Saved" : phase === "error" ? `Couldn't save. ${reason}` : "";
  const line = phase === "loading" ? "Saving to halden.so…" : phase === "success" ? "All changes saved" : phase === "error" ? reason : "3 unsaved changes";

  return (
    <>
      <style>{css}</style>
      <div ref={wrap} className="ab" data-phase={phase} style={{ "--ab-tone": tone } as CSSProperties}>
        <button
          ref={btn}
          type="button"
          className="ab-btn"
          data-phase={phase}
          aria-busy={phase === "loading" || undefined}
          aria-label={phase === "loading" ? "Saving" : undefined}
          style={{ width: widths[phase] }}
          onClick={() => {
            quiet.current = false;
            submit();
          }}
        >
          <span className="ab-ico" aria-hidden>
            <svg width="24" height="24" viewBox="0 0 20 20">
              <g className="ab-spin">
                <circle cx="10" cy="10" r="7.5" pathLength={100} className="ab-ring" />
              </g>
              <path d="m6.2 10.4 2.6 2.6 5-5.4" pathLength={1} className="ab-check" />
              <path d="M14.4 7.4A5 5 0 1 0 15 11" pathLength={1} className="ab-retry" />
              <path d="M15.2 4.6v3.2H12" pathLength={1} className="ab-retry ab-retry-h" />
            </svg>
          </span>
          <span key={text} className="ab-text">{text}</span>
        </button>

        <p className="ab-hint" aria-hidden>
          <span key={phase} className={phase === "error" ? "ab-why" : undefined}>
            <i className="ab-dot" />
            {line}
          </span>
        </p>

        <span className="ab-sr" aria-live="polite">{status}</span>

        {/* hidden twins: each label's exact width, so the morph lands exactly */}
        <span className="ab-measure" aria-hidden>
          <span ref={(el) => { measure.current.idle = el; }} className="ab-btn ab-btn-m"><span className="ab-text">{label}</span></span>
          <span ref={(el) => { measure.current.success = el; }} className="ab-btn ab-btn-m" data-phase="success"><span className="ab-ico" /><span className="ab-text">{LABELS.success}</span></span>
          <span ref={(el) => { measure.current.error = el; }} className="ab-btn ab-btn-m" data-phase="error"><span className="ab-ico" /><span className="ab-text">{LABELS.error}</span></span>
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ helpers */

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

// A tiny synthesized sound. The AudioContext is made on first use, never
// before the page has had a click or a key, and stays silent when the page
// sets <html data-cd-mute="1">. Each note is ≤ 60 ms, peak gain ≤ 0.06.
type Note = { f: number; d?: number; g?: number; at?: number; type?: OscillatorType };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (notes: Note[]) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        if (!ctx.current) {
          const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (!AC) return;
          ctx.current = new AC();
        }
        const c = ctx.current;
        if (c.state === "suspended") void c.resume();
        const t0 = c.currentTime + 0.01;
        for (const n of notes) {
          const at = t0 + (n.at ?? 0);
          const d = Math.min(0.06, n.d ?? 0.04);
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = n.type ?? "sine";
          o.frequency.setValueAtTime(n.f, at);
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(Math.min(0.06, n.g ?? 0.04), at + 0.005);
          g.gain.exponentialRampToValueAtTime(0.0001, at + d);
          o.connect(g).connect(c.destination);
          o.start(at);
          o.stop(at + d + 0.02);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}

/* ------------------------------------------------------------------ css */

const css = `
.ab {
  --ab-ok: #12a150; --ab-err: #e5484d; --ab-mute: #737270;
  position: relative; width: 300px; box-sizing: border-box; padding: 26px 0 0; font-family: inherit; color: #17181a;
  display: grid; justify-items: center; gap: 16px;
}
.ab-hint { margin: 0; height: 18px; font-size: 13px; line-height: 18px; color: var(--ab-mute); font-variant-numeric: tabular-nums; text-align: center; }
.ab-hint > span { display: inline-flex; align-items: center; gap: 7px; white-space: nowrap; animation: ab-hint 420ms cubic-bezier(.3,1.5,.5,1) both; }
.ab-hint .ab-why { color: var(--ab-err); }
.ab-dot { width: 6px; height: 6px; border-radius: 6px; background: #c9c8c4; flex: none; transition: background-color 200ms; }
.ab[data-phase="loading"] .ab-dot { background: var(--ab-tone); animation: ab-beat 700ms ease-in-out infinite alternate; }
.ab[data-phase="success"] .ab-dot { background: var(--ab-ok); }
.ab[data-phase="error"] .ab-dot { background: var(--ab-err); }
@keyframes ab-beat { to { opacity: .25; transform: scale(.7); } }
@keyframes ab-hint { from { opacity: 0; transform: translateY(7px) scale(.96); } }

/* The button. Its width is the exact width of its next label. */
.ab-btn {
  all: unset; box-sizing: border-box; position: relative; flex: none; height: 56px; border-radius: 99px; overflow: hidden;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 0 30px;
  background: var(--ab-tone); color: #fff; font-size: 16px; font-weight: 500; letter-spacing: -.01em; white-space: nowrap; cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 1px 2px rgba(0,0,0,.14), 0 14px 26px -14px color-mix(in srgb, var(--ab-tone) 80%, transparent);
  transition: width 520ms cubic-bezier(.3,1.5,.4,1), background-color 260ms, padding 300ms, transform 220ms cubic-bezier(.3,1.7,.5,1), box-shadow 260ms;
}
.ab-btn:active, .ab-btn[data-press] { transform: scale(.94); transition-duration: 520ms, 260ms, 300ms, 90ms, 260ms; }
.ab-btn:focus-visible { box-shadow: 0 0 0 2px #f1f1f1, 0 0 0 4px var(--ab-tone); }
.ab-btn[data-phase="loading"] { padding: 0; cursor: progress; transition: width 320ms cubic-bezier(.5,0,.2,1), background-color 260ms, padding 300ms, transform 160ms; }
.ab-btn[data-phase="success"] { background: var(--ab-ok); padding: 0 26px 0 20px; cursor: default; box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 14px 26px -14px var(--ab-ok); }
.ab-btn[data-phase="error"] { background: var(--ab-err); padding: 0 26px 0 20px; box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 14px 26px -14px var(--ab-err); }
.ab-btn[data-phase="error"]:focus-visible { box-shadow: 0 0 0 2px #f1f1f1, 0 0 0 4px var(--ab-err); }

.ab-ico { width: 24px; height: 24px; flex: none; display: none; }
.ab-btn[data-phase="loading"] .ab-ico, .ab-btn[data-phase="success"] .ab-ico, .ab-btn[data-phase="error"] .ab-ico { display: block; }
.ab-ico svg { display: block; overflow: visible; }
.ab-ico path, .ab-ring { fill: none; stroke: #fff; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }

/* the ring: a spinning arc while loading; it closes into a full circle and fades as the check draws */
.ab-spin { transform-origin: 10px 10px; }
.ab-btn[data-phase="loading"] .ab-spin { animation: ab-rot 760ms linear infinite; }
@keyframes ab-rot { to { transform: rotate(1turn); } }
.ab-ring { stroke-dasharray: 28 100; stroke-dashoffset: 0; opacity: 1; transform: rotate(-90deg); transform-origin: 10px 10px; transition: stroke-dasharray 300ms ease-out, opacity 260ms 160ms; }
.ab-btn[data-phase="success"] .ab-ring, .ab-btn[data-phase="error"] .ab-ring { stroke-dasharray: 100 100; opacity: 0; }
.ab-check, .ab-retry { stroke-dasharray: 1 1; stroke-dashoffset: 1; }
.ab-btn[data-phase="success"] .ab-check { stroke-dashoffset: 0; transition: stroke-dashoffset 320ms cubic-bezier(.3,.7,.3,1) 140ms; }
.ab-btn[data-phase="error"] .ab-retry { stroke-dashoffset: 0; transition: stroke-dashoffset 360ms cubic-bezier(.3,.7,.3,1) 220ms; }
.ab-btn[data-phase="error"] .ab-retry-h { transition-delay: 480ms; transition-duration: 160ms; }

.ab-text { display: inline-block; animation: ab-text 460ms cubic-bezier(.3,1.5,.5,1) both; }
.ab-btn[data-phase="loading"] .ab-text { display: none; }
@keyframes ab-text { from { opacity: 0; transform: translateY(12px) scale(.9); } }

.ab-measure { position: absolute; left: 0; top: 0; width: 0; height: 0; overflow: hidden; visibility: hidden; pointer-events: none; }
.ab-btn-m { width: auto; transition: none; }
.ab-btn-m .ab-ico { display: block; }
.ab-btn-m .ab-text { animation: none; }
.ab-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .ab-btn, .ab-btn[data-phase="loading"] { transition: background-color 200ms; }
  .ab-text, .ab-hint > span, .ab-dot { animation: none !important; }
  .ab-btn[data-phase="loading"] .ab-spin { animation-duration: 1.6s; }
}
`;
