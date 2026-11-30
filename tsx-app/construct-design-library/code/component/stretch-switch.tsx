"use client";
// Construct Design · stretch-switch. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=stretch-switch

/**
 * STRETCH SWITCH
 *
 * A switch whose knob moves like a drop of something thick. Its leading edge
 * leaves first and the back catches up, so the knob stretches as it travels;
 * then it lands, bumps the end of the track and squashes for a moment
 * (narrower, a little taller) before it rounds out. The track colour
 * crossfades underneath, and a tiny sun turns into a moon.
 *
 * Each edge is its own spring, so flicking it back mid-travel just turns the
 * drop around; nothing jumps.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <StretchSwitch label="Dark mode" defaultChecked onChange={(on) => setTheme(on ? "dark" : "light")} />
 *
 * Props
 *   label           the setting's name (also the switch's label)   "Dark mode"
 *   hint            a quieter line under it ("" hides it)          "Easier on the eyes at night"
 *   checked         controlled value (leave out for uncontrolled)
 *   defaultChecked  starting value when uncontrolled               true
 *   onChange        called with the new value
 *   tone            the "on" colour                                "#17181a"
 *   size            "sm" | "md" | "lg"                             "md"
 *   glyph           "theme" (sun/moon) | "mark" (I/O) | "none"     "theme"
 *   autoplay        flip itself while nobody touches it (never when
 *                   you pass `checked`); demo behaviour                true
 *   sound           a click on the flip and a soft knock when the drop hits the end
 *                   (silent under <html data-cd-mute="1">)          true
 *
 * Keyboard: Tab to it, Space or Enter flips it (it is a real button with
 * role="switch" and aria-checked). Clicking the label flips it too.
 * Reduced motion: the knob slides without stretching or squashing.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  label?: string;
  hint?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  tone?: string;
  size?: "sm" | "md" | "lg";
  glyph?: "theme" | "mark" | "none";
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


// Travel of the knob, as a fraction of its own diameter (set in the CSS too).
const TRAVEL = 0.9;

export default function StretchSwitch({
  label = "Dark mode",
  hint = "Easier on the eyes at night",
  checked,
  defaultChecked = true,
  onChange,
  tone = "#17181a",
  size = "md",
  glyph = "theme",
  autoplay = true,
  sound = true,
}: Props) {
  const rawBlip = useBlip(sound);
  const quiet = useRef(false); // true while it plays itself: no sound, no onChange
  const blip = useCallback((b: Parameters<typeof rawBlip>[0]) => {
    if (!quiet.current) rawBlip(b);
  }, [rawBlip]);
  const root = useRef<HTMLDivElement>(null);
  const armed = useRef(false); // a knock only after a real flip, never on mount
  const id = useId();
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const knob = useRef<HTMLSpanElement>(null);
  // The two edges of the knob, 0 (left) … 1 (right), each a spring.
  const [start] = useState(() => (on ? 1 : 0));
  const sim = useRef({ l: start, r: start, vl: 0, vr: 0 });
  const raf = useRef(0);

  const flip = () => {
    const next = !on;
    if (checked === undefined) setInner(next);
    if (!quiet.current) onChange?.(next);
    armed.current = true;
    blip({ f: 1900, to: 1200, d: 0.026, g: 0.03, type: "triangle" });
  };

  useEffect(() => {
    const el = knob.current;
    if (!el) return;
    const target = on ? 1 : 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = sim.current;
    // The edge in front is stiff and springy; the one behind is softer, so it lags.
    const lead = { k: 560, c: 27 };
    const tail = { k: 210, c: 16 };
    const calm = { k: 900, c: 60 }; // reduced motion: both edges together, no overshoot
    const L = reduced ? calm : on ? tail : lead;
    const R = reduced ? calm : on ? lead : tail;

    const paint = () => {
      const w = 1 + (s.r - s.l) * TRAVEL; // width in knob diameters
      el.style.setProperty("--l", s.l.toFixed(4));
      el.style.setProperty("--r", s.r.toFixed(4));
      // Keep the area roughly constant: longer means thinner, squashed means taller.
      el.style.setProperty("--sy", Math.min(1.14, Math.max(0.8, 1 / Math.sqrt(w))).toFixed(4));
      // The colour follows the drop: the track fills as the knob's middle crosses it.
      el.parentElement?.style.setProperty("--p", Math.min(1, Math.max(0, (s.l + s.r) / 2)).toFixed(4));
    };

    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.024, (now - last) / 1000);
      last = now;
      s.vl += (-L.k * (s.l - target) - L.c * s.vl) * dt;
      s.vr += (-R.k * (s.r - target) - R.c * s.vr) * dt;
      s.l += s.vl * dt;
      s.r += s.vr * dt;
      // The walls: the knob can't leave the track…
      const hit = (s.r > 1 && s.vr > 0.6) || (s.l < 0 && s.vl < -0.6);
      if (s.r > 1) (s.r = 1), (s.vr = Math.min(0, s.vr));
      if (s.l < 0) (s.l = 0), (s.vl = Math.max(0, s.vl));
      if (hit && armed.current) {
        armed.current = false;
        blip({ f: 240, to: 150, d: 0.045, g: 0.04 });
      }
      // …and can squash to about three quarters of its width, no further.
      const squash = 0.26 / TRAVEL;
      if (s.l > s.r + squash) s.l = s.r + squash;
      if (s.r < s.l - squash) s.r = s.l - squash;
      paint();
      const busy = Math.abs(s.l - target) + Math.abs(s.r - target) > 0.0008 || Math.abs(s.vl) + Math.abs(s.vr) > 0.004;
      if (busy) raf.current = requestAnimationFrame(step);
      else {
        s.l = s.r = target;
        s.vl = s.vr = 0;
        paint();
      }
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [on]);

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, it flips itself every couple of seconds. It
     stops the moment a pointer or focus arrives and starts again after
     you leave. Demo behaviour: set autoplay={false} to drop it. */
  const controlled = checked !== undefined;
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay || controlled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0, n = 0, hands = false, seen = false;
    const beat = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      timer = window.setTimeout(() => {
        quiet.current = true;
        setInner((v) => !v);
        beat();
      }, n++ % 2 ? 1500 : 2100);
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
      timer = window.setTimeout(beat, 2200);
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
  }, [autoplay, controlled]);

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="lqt" data-size={size} data-on={on} style={{ "--tone": tone } as CSSProperties}>
        {(label || hint) && (
          <label className="lqt-text" htmlFor={id}>
            {label && <span className="lqt-label">{label}</span>}
            {hint && <span className="lqt-hint">{hint}</span>}
          </label>
        )}
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={on}
          className="lqt-track"
          onClick={flip}
          style={{ "--p": start } as CSSProperties}
        >
          <span ref={knob} className="lqt-knob" style={{ "--l": start, "--r": start, "--sy": 1 } as CSSProperties}>
            {glyph === "theme" && (
              <>
                <svg className="lqt-g lqt-sun" viewBox="0 0 24 24" aria-hidden>
                  <circle cx="12" cy="12" r="4.2" fill="currentColor" />
                  <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
                  </g>
                </svg>
                <svg className="lqt-g lqt-moon" viewBox="0 0 24 24" aria-hidden>
                  <path d="M20 14.6A8 8 0 0 1 9.4 4a8 8 0 1 0 10.6 10.6z" fill="currentColor" />
                </svg>
              </>
            )}
            {glyph === "mark" && (
              <>
                <svg className="lqt-g lqt-off" viewBox="0 0 24 24" aria-hidden>
                  <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                </svg>
                <svg className="lqt-g lqt-on" viewBox="0 0 24 24" aria-hidden>
                  <path d="M12 6.5v11" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
                </svg>
              </>
            )}
          </span>
        </button>
      </div>
    </>
  );
}

const css = `
.lqt {
  --ink: #17181a;
  --k: 44px;
  --pad: 5px;
  display: inline-flex;
  align-items: center;
  gap: 26px;
  color: var(--ink);
  font-family: inherit;
}
.lqt[data-size="sm"] { --k: 24px; --pad: 3px; gap: 16px; }
.lqt[data-size="lg"] { --k: 60px; --pad: 6px; gap: 30px; }

.lqt-text { display: grid; gap: 3px; cursor: pointer; user-select: none; -webkit-user-select: none; }
.lqt-label { font-size: 19px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.2; }
.lqt-hint { font-size: 14px; line-height: 1.3; color: #737270; }
.lqt[data-size="sm"] .lqt-label { font-size: 13px; }
.lqt[data-size="sm"] .lqt-hint { font-size: 12px; }
.lqt[data-size="lg"] .lqt-label { font-size: 23px; }
.lqt[data-size="lg"] .lqt-hint { font-size: 15px; }

.lqt-track {
  --travel: calc(var(--k) * 0.9);
  position: relative;
  flex: none;
  width: calc(var(--k) * 1.9 + var(--pad) * 2);
  height: calc(var(--k) + var(--pad) * 2);
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: #dededd;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
  cursor: pointer;
  isolation: isolate;
  transition: transform 260ms cubic-bezier(.3, 1.5, .5, 1);
  -webkit-tap-highlight-color: transparent;
}
/* The "on" colour, faded in by the knob's own position (--p, painted with the springs). */
.lqt-track::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  background: var(--tone);
  opacity: var(--p);
}
.lqt-track:active { transform: scale(0.96); transition-duration: 100ms; }
.lqt-track:focus-visible { outline: 2px solid var(--tone); outline-offset: 3px; }

/* The knob: its edges and height come from the springs (--l, --r, --sy). */
.lqt-knob {
  position: absolute;
  top: 50%;
  left: calc(var(--pad) + var(--l) * var(--travel));
  width: calc(var(--k) + (var(--r) - var(--l)) * var(--travel));
  height: calc(var(--k) * var(--sy));
  transform: translateY(-50%);
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 0 0 0.5px rgba(0, 0, 0, 0.04),
    0 1px 2px rgba(0, 0, 0, 0.12),
    0 3px 8px -1px rgba(0, 0, 0, 0.1);
}

/* Glyphs: one turns out as the other turns in. */
.lqt-g {
  grid-area: 1 / 1;
  display: block;
  width: calc(var(--k) * 0.56);
  height: calc(var(--k) * 0.56);
  transition: transform 420ms cubic-bezier(.3, 1.5, .5, 1), opacity 200ms ease;
}
.lqt-sun { color: #f5a524; }
.lqt-moon { color: var(--tone); }
.lqt-off { color: #a3a2a0; }
.lqt-on { color: var(--tone); }
.lqt[data-on="true"] .lqt-sun, .lqt[data-on="true"] .lqt-off { opacity: 0; transform: rotate(90deg) scale(0.4); }
.lqt[data-on="false"] .lqt-moon, .lqt[data-on="false"] .lqt-on { opacity: 0; transform: rotate(-70deg) scale(0.4); }

@media (prefers-reduced-motion: reduce) {
  .lqt-g { transition: opacity 160ms ease; transform: none !important; }
  .lqt-track:active { transform: none; }
}
`;
