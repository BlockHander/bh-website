"use client";
// Construct Design · hold-to-confirm. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=hold-to-confirm

/**
 * HOLD TO CONFIRM
 *
 * A button for the things you can't take back. Press and hold: colour pours
 * in from the left, the label slides over to "Keep holding", and when it
 * fills, it snaps into a check. Let go early and it drains back out, faster
 * than it filled, so a slip never deletes anything.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <HoldToConfirm label="Delete project" onConfirm={() => remove()} />
 *
 * Props
 *   label      what the button does                      "Hold to delete"
 *   done       what it says once confirmed               "Deleted"
 *   tone       the fill colour                           "#e5484d"
 *   duration   how long to hold, in milliseconds         1200
 *   onConfirm  called once, when the hold completes
 *   sound      a soft detent tick every quarter, a click when it lands  true
 *   autoplay   holds itself, silently, while nobody is on it (it never
 *              calls onConfirm); set false in your app          true
 *
 * Keyboard: hold Space or Enter. Reduced motion: the fill still runs (it is
 * the feedback), but nothing bounces and it never plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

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


type Props = {
  label?: string;
  done?: string;
  tone?: string;
  duration?: number;
  onConfirm?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

export default function HoldToConfirm({
  label = "Hold to delete",
  done = "Deleted",
  tone = "#e5484d",
  duration = 1200,
  onConfirm,
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  // True while the button is holding itself (the idle demo): no sound, no onConfirm.
  const auto = useRef(false);
  const detent = useRef(0);
  // 0 → 1 while holding. Kept in a ref and painted through a CSS variable,
  // so a hold re-renders the button only when its state changes.
  const progress = useRef(0);
  const frame = useRef(0);
  const root = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<"idle" | "holding" | "done">("idle");

  const paint = () => root.current?.style.setProperty("--p", String(progress.current));

  const run = useCallback(
    (direction: 1 | -1) => {
      cancelAnimationFrame(frame.current);
      let last = performance.now();
      const step = (now: number) => {
        // Draining is twice as fast as filling: letting go should feel instant.
        const quiet = auto.current;
        const dt = (now - last) / (direction === 1 ? duration : duration / 2);
        last = now;
        progress.current = Math.min(1, Math.max(0, progress.current + dt * direction));
        paint();
        // A detent every quarter while filling, rising in pitch, like a dial.
        const q = Math.floor(progress.current * 4);
        if (direction === 1 && q > detent.current && q < 4 && !quiet) blip({ f: 520 + q * 140, d: 0.03, g: 0.03, type: "triangle" });
        detent.current = direction === 1 ? Math.max(detent.current, q) : Math.min(detent.current, q);
        if (direction === 1 && progress.current >= 1) {
          setState("done");
          if (quiet) return;
          blip({ f: 2400, noise: true, d: 0.02, g: 0.05 });
          blip({ f: 1180, to: 1560, d: 0.06, g: 0.04, at: 0.012 });
          onConfirm?.();
          return;
        }
        if (direction === -1 && progress.current <= 0) return;
        frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    [duration, onConfirm, blip],
  );

  const press = () => {
    // A real press takes the demo over from wherever its fill has got to.
    const wasAuto = auto.current;
    auto.current = false;
    if (state === "done") {
      if (!wasAuto) return;
      progress.current = 0;
      detent.current = 0;
      paint();
    }
    blip({ f: 3200, noise: true, d: 0.018, g: 0.04 });
    setState("holding");
    run(1);
  };
  const release = () => {
    if (state !== "holding") return;
    setState("idle");
    run(-1);
  };

  // Confirmed: wait a moment, then reset so the demo can be played again.
  // In your app you may want to remove this and keep it confirmed.
  useEffect(() => {
    if (state !== "done") return;
    const t = setTimeout(() => {
      setState("idle");
      run(-1);
    }, 1800);
    return () => clearTimeout(t);
  }, [state, run]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  // IDLE DEMO. While it's on screen and nobody is on it, the button holds
  // itself: the fill pours in, it confirms, resets, waits, and goes again.
  // The pointer arriving (or focus) drains it at once. Remove with autoplay={false}.
  const idle = useIdle(root, autoplay);
  useEffect(() => {
    if (!idle || state !== "idle") return;
    const t = setTimeout(() => {
      auto.current = true;
      setState("holding");
      run(1);
    }, 1500);
    return () => clearTimeout(t);
  }, [idle, state, run]);
  useEffect(() => {
    if (idle || !auto.current) return;
    auto.current = false;
    setState("idle");
    run(-1);
  }, [idle, run]);

  return (
    <>
      <style>{css}</style>
      <button
        ref={root}
        type="button"
        className="htc"
        data-state={state}
        style={{ "--tone": tone } as CSSProperties}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          press();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            press();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") release();
        }}
        onBlur={release}
        onContextMenu={(e) => e.preventDefault()}
        aria-label={state === "done" ? done : `${label}. Press and hold to confirm.`}
      >
        {/* The fill: a copy of the label in white, clipped to the progress,
            so the text changes colour exactly where the colour reaches it. */}
        <span className="htc-fill" aria-hidden>
          <Label state={state} label={label} done={done} />
        </span>
        <span className="htc-base" aria-hidden>
          <Label state={state} label={label} done={done} />
        </span>
      </button>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus on it, and
 * motion is welcome. It comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 2500);
    };
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            update();
          });
    if (io) io.observe(el);
    else seen = true;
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
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

function Label({ state, label, done }: { state: string; label: string; done: string }) {
  return (
    <span className="htc-label">
      <span className="htc-row" data-show={state === "idle"}>
        <TrashIcon />
        {label}
      </span>
      <span className="htc-row" data-show={state === "holding"}>
        Keep holding
      </span>
      <span className="htc-row" data-show={state === "done"}>
        <CheckIcon />
        {done}
      </span>
    </span>
  );
}

const TrashIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7h16M10 11v6M14 11v6M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
  </svg>
);

const CheckIcon = () => (
  <svg className="htc-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

const css = `
.htc {
  --p: 0;
  position: relative;
  display: inline-grid;
  place-items: center;
  height: 48px;
  min-width: 208px;
  padding: 0 24px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: var(--tone);
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.005em;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
  overflow: hidden;
  isolation: isolate;
  transition: transform 260ms cubic-bezier(.3, 1.4, .5, 1), box-shadow 260ms ease;
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.07),
    0 1px 2px rgba(0, 0, 0, 0.05),
    0 8px 20px -12px rgba(0, 0, 0, 0.18);
}
.htc:focus-visible { outline: 2px solid var(--tone); outline-offset: 3px; }
.htc[data-state="holding"] { transform: scale(0.97); }
.htc[data-state="done"] { transform: scale(1); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06), 0 10px 22px -12px color-mix(in srgb, var(--tone) 70%, transparent); }

/* The base label sits in the button's content box. The fill covers the
   whole button (padding included) and is cut off from the right with a
   straight edge; the button's own rounded corners do the rounding. */
.htc-base { grid-area: 1 / 1; display: grid; place-items: center; }
.htc-fill {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: grid;
  place-items: center;
  background: var(--tone);
  color: #fff;
  clip-path: inset(0 calc((1 - var(--p)) * 100%) 0 0);
}

/* Three labels stacked in one cell; only one is shown. The one leaving goes
   quickly, the one arriving springs in a beat later, and both travel far
   enough to leave the button entirely, so two never sit on top of each other. */
.htc-label { display: grid; }
.htc-row {
  grid-area: 1 / 1;
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(30px);
  transition: transform 200ms cubic-bezier(.4, 0, 1, 1), opacity 120ms ease;
}
.htc-row[data-show="true"] {
  opacity: 1;
  transform: none;
  transition: transform 420ms cubic-bezier(.3, 1.3, .5, 1) 60ms, opacity 200ms ease 60ms;
}
.htc-row[data-show="false"]:first-child { transform: translateY(-30px); }
/* Icons: set explicitly, so a site's global svg rule can't move them. */
.htc-row svg { display: block; flex: none; }

.htc-check path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.htc[data-state="done"] .htc-check path { animation: htc-draw 380ms 140ms cubic-bezier(.6, 0, .2, 1) forwards; }
@keyframes htc-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .htc, .htc-row, .htc-row[data-show="true"] { transition: opacity 120ms ease; }
  .htc-row, .htc-row[data-show="false"]:first-child { transform: none; }
  .htc[data-state="holding"] { transform: none; }
  .htc[data-state="done"] .htc-check path { animation: none; stroke-dashoffset: 0; }
}
`;
