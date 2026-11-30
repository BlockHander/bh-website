"use client";
// Construct Design · swipe-to-pay. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=swipe-to-pay

/**
 * SWIPE TO PAY
 *
 * For a payment or anything that should take a deliberate gesture. Drag the
 * knob along the solid track toward the empty dock at the far end: a lighter
 * fill follows it and the label fades as it goes. Let go early and it springs back (carrying your speed, so it feels
 * thrown, not reset). A flick counts. Reach the end and it snaps home, spins
 * for a beat, draws a check and the track turns green.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SwipeToPay label="Swipe to pay €59" onConfirm={() => pay()} />
 *
 * Props
 *   label      what the slide does                         "Swipe to pay €59"
 *   busy       what it says while it works                 derived: "Paying…"
 *   done       what it says once confirmed                 derived: "Paid"
 *              (both are derived from the label's verb: pay → Paying… / Paid,
 *              unlock → Unlocking… / Unlocked, delete → Deleting… / Deleted)
 *   tone       the track colour                            "#17181a"
 *   success    the colour it turns when done               "#2f9e5f"
 *   onConfirm  called once, when the knob reaches the end
 *   autoplay    drag itself across while nobody touches it     true
 *   sound      a ratchet tick each quarter of the way, a knock as it docks and a
 *              two-note chime when it's done (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: the knob is a slider. Arrow keys move it a quarter at a time,
 * End or Enter takes it to the end (confirms), Home or Escape sends it back.
 * Tapping the track (not the knob) nudges the knob to show it slides.
 * Reduced motion: no springs, no shimmer, the knob moves straight to place.
 */

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Props = {
  label?: string;
  busy?: string;
  done?: string;
  tone?: string;
  success?: string;
  onConfirm?: () => void;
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


type Phase = "idle" | "dragging" | "busy" | "done";

const KNOB = 48; // keep in sync with --stc-knob in the CSS
const PAD = 4;

export default function SwipeToPay({
  label = "Swipe to pay €59",
  busy,
  done,
  tone = "#17181a",
  success = "#2f9e5f",
  onConfirm,
  autoplay = true,
  sound = true,
}: Props) {
  const rawBlip = useBlip(sound);
  const quiet = useRef(false); // true while it plays itself: no sound
  const fake = useRef(false); // this payment was the demo's own: don't call onConfirm
  const blip = useCallback((b: Parameters<typeof rawBlip>[0]) => {
    if (!quiet.current) rawBlip(b);
  }, [rawBlip]);
  const notch = useRef(0); // which quarter the knob is in, for the ratchet tick
  const played = useRef(false); // the chime only follows a real gesture
  const words = verbs(label);
  const busyText = busy ?? words.busy;
  const doneText = done ?? words.done;

  const track = useRef<HTMLDivElement>(null);
  const knob = useRef<HTMLDivElement>(null);
  const x = useRef(0); // knob offset in px, painted through --x
  const max = useRef(256);
  const aim = useRef(0); // where the knob is heading (keyboard steps build on it)
  const stop = useRef<() => void>(() => {});
  const drag = useRef<{ id: number; from: number; start: number; samples: [number, number][] } | null>(null);
  const reduced = useRef(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const statusId = useId();

  const go = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };

  const measure = () => {
    const t = track.current;
    if (t) max.current = Math.max(1, t.clientWidth - KNOB - PAD * 2);
  };

  const paint = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const p = Math.min(1, Math.max(0, x.current / max.current));
    t.style.setProperty("--x", `${x.current.toFixed(2)}px`);
    t.style.setProperty("--p", p.toFixed(4));
    knob.current?.setAttribute("aria-valuenow", String(Math.round(p * 100)));
  }, []);

  // Move the knob to `to` with a spring, starting at velocity v (px/ms).
  const glide = useCallback(
    (to: number, v = 0, zeta = 0.82, then?: () => void) => {
      stop.current();
      aim.current = to;
      if (reduced.current) {
        x.current = to;
        paint();
        then?.();
        return;
      }
      stop.current = spring(x.current, to, v, 420, zeta, (n) => {
        x.current = n;
        paint();
      }, then);
    },
    [paint],
  );

  const finish = useCallback(
    (v = 0) => {
      if (phaseRef.current === "busy" || phaseRef.current === "done") return;
      go("busy");
      played.current = true;
      blip({ f: 420, to: 300, d: 0.04, g: 0.04, type: "triangle" });
      // Critically damped into the end: it lands, it doesn't bounce past it.
      glide(max.current, Math.max(0, v), 1);
    },
    [glide],
  );

  // Busy for a beat, then done. Your real work would go where the timer is.
  useEffect(() => {
    if (phase !== "busy") return;
    const t = setTimeout(() => {
      go("done");
      if (played.current) {
        played.current = false;
        blip({ f: 880, d: 0.05, g: 0.03 });
        blip({ f: 1320, d: 0.06, g: 0.026, at: 0.07 });
      }
      if (!fake.current) onConfirm?.();
    }, 800);
    return () => clearTimeout(t);
  }, [phase, onConfirm, blip]);

  // Confirmed: wait a moment, then slide back so the demo can be played again.
  // In your app you may want to remove this and keep it confirmed.
  useEffect(() => {
    if (phase !== "done") return;
    const t = setTimeout(() => {
      fake.current = false;
      go("idle");
      glide(0, 0, 0.9);
    }, 1800);
    return () => clearTimeout(t);
  }, [phase, glide]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    measure();
    paint();
    return () => {
      mq.removeEventListener("change", on);
      stop.current();
    };
  }, [paint]);

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, an unseen thumb drags the knob across (it
     hesitates, then commits), pays, and it resets. It stops the moment a
     pointer or focus arrives. Demo behaviour: set autoplay={false} to drop it. */
  const api = useRef({ finish, glide });
  api.current = { finish, glide };
  useEffect(() => {
    const el = track.current;
    if (!el || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let run = 0, timer = 0, hands = false, seen = false;
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
    const start = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      const me = ++run;
      const ok = () => me === run;
      quiet.current = true;
      void (async () => {
        await wait(1000);
        while (ok()) {
          if (phaseRef.current === "idle" && !drag.current && x.current < 1) {
            measure();
            stop.current();
            const t0 = performance.now();
            while (ok()) {
              const u = Math.min(1, (performance.now() - t0) / 1350);
              const a = Math.min(1, u / 0.46), b = Math.max(0, (u - 0.6) / 0.4);
              const e = 0.58 * (1 - Math.pow(1 - a, 3)) - (u > 0.46 && u < 0.6 ? 0.035 * Math.sin(((u - 0.46) / 0.14) * Math.PI) : 0) + 0.42 * b * b * (3 - 2 * b);
              x.current = e * max.current;
              paint();
              if (u >= 1) break;
              await new Promise<void>((res) => requestAnimationFrame(() => res()));
            }
            if (!ok()) return;
            fake.current = true;
            api.current.finish(0.5);
          }
          await wait(700);
        }
      })();
    };
    const halt = () => {
      run++;
      window.clearTimeout(timer);
      if (quiet.current && phaseRef.current === "idle" && x.current > 0) api.current.glide(0, 0, 0.8);
      quiet.current = false;
    };
    const enter = () => {
      hands = true;
      halt();
    };
    const away = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) timer = window.setTimeout(start, 300);
      else halt();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", away);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", away);
    return () => {
      run++;
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", away);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", away);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, paint]);

  const locked = phase === "busy" || phase === "done";

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (locked || e.button !== 0) return;
    measure();
    const onKnob = knob.current?.contains(e.target as Node);
    if (!onKnob) {
      // A tap on the track: nudge the knob so it says "slide me".
      if (x.current < 2) glide(0, 0.9, 0.42);
      return;
    }
    stop.current();
    e.currentTarget.setPointerCapture(e.pointerId);
    aim.current = x.current;
    drag.current = { id: e.pointerId, from: e.clientX, start: x.current, samples: [[e.timeStamp, x.current]] };
    notch.current = 0;
    go("dragging");
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    let n = d.start + (e.clientX - d.from);
    if (n < 0) n = -rubber(-n, 10); // pulled past the start: it resists
    x.current = Math.min(n, max.current);
    d.samples.push([e.timeStamp, x.current]);
    if (d.samples.length > 6) d.samples.shift();
    paint();
    const q = Math.max(0, Math.min(3, Math.floor((x.current / max.current) * 4)));
    if (q !== notch.current) {
      if (q > notch.current) blip({ f: 2000 + q * 400, d: 0.016, g: 0.022, noise: true });
      notch.current = q;
    }
    if (n >= max.current) {
      drag.current = null;
      finish(velocity(d.samples));
    }
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const v = velocity(d.samples);
    // Where would it end up if it kept going for 180ms? A flick counts.
    if (x.current + v * 180 >= max.current && x.current > max.current * 0.3) finish(v);
    else {
      go("idle");
      glide(0, v);
    }
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (locked) return;
    measure();
    const step = max.current / 4;
    let to: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") to = aim.current + step;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = aim.current - step;
    else if (e.key === "End" || e.key === "Enter") to = max.current;
    else if (e.key === "Home" || e.key === "Escape") to = 0;
    if (to === null) return;
    e.preventDefault();
    to = Math.min(max.current, Math.max(0, Math.round(to / step) * step));
    if (to < max.current - 0.5) blip({ f: 2000 + (to / step) * 400, d: 0.016, g: 0.022, noise: true });
    if (to >= max.current - 0.5) finish();
    else glide(to, 0, 0.9);
  };

  const onBlur = () => {
    if (phaseRef.current === "idle" && !drag.current && x.current > 0) glide(0);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={track}
        className="stc"
        data-phase={phase}
        style={{ "--tone": tone, "--ok": success } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onLostPointerCapture={onUp}
      >
        <span className="stc-label" aria-hidden>
          {label}
        </span>
        <span className="stc-dock" aria-hidden>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <span className="stc-fill" aria-hidden />
        <span className="stc-status" id={statusId} aria-live="polite">
          {phase === "busy" ? busyText : phase === "done" ? doneText : ""}
        </span>
        <div
          ref={knob}
          className="stc-knob"
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          aria-valuetext={phase === "done" ? doneText : phase === "busy" ? busyText : undefined}
          aria-describedby={statusId}
          aria-disabled={locked || undefined}
          onKeyDown={onKey}
          onBlur={onBlur}
        >
          <svg className="stc-icon stc-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5" />
          </svg>
          <svg className="stc-icon stc-spin" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity=".18" strokeWidth="2.6" />
            <path d="M12 3a9 9 0 0 1 9 9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
          <svg className="stc-icon stc-check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ helpers */

function verbs(label: string) {
  const m = /\bto\s+([a-z]+)/i.exec(label) ?? /^([a-z]+)/i.exec(label);
  const v = (m?.[1] ?? "confirm").toLowerCase();
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  const known: Record<string, [string, string]> = {
    pay: ["Paying…", "Paid"],
    send: ["Sending…", "Sent"],
    delete: ["Deleting…", "Deleted"],
    unlock: ["Unlocking…", "Unlocked"],
    confirm: ["Confirming…", "Confirmed"],
  };
  const [busy, done] = known[v] ?? [`${cap(v.replace(/e$/, ""))}ing…`, "Done"];
  return { busy, done };
}

/** Past a limit, distance d is felt as c·(1 − 1/(d/c + 1)): it gives, then stops giving. */
function rubber(d: number, c: number) {
  return c * (1 - 1 / (d / c + 1));
}

/** px per ms over the last few pointer samples. */
function velocity(s: [number, number][]) {
  if (s.length < 2) return 0;
  const [t0, x0] = s[0];
  const [t1, x1] = s[s.length - 1];
  const dt = t1 - t0;
  return dt > 0 && dt < 160 ? (x1 - x0) / dt : 0;
}

/** A damped spring from `from` to `to`, starting at v px/ms. Returns a stop function. */
function spring(
  from: number,
  to: number,
  v: number,
  k: number,
  zeta: number,
  onFrame: (x: number) => void,
  onDone?: () => void,
) {
  let pos = from;
  let vel = v * 1000; // px/s
  const c = 2 * zeta * Math.sqrt(k);
  let last = performance.now();
  let raf = requestAnimationFrame(function tick(now) {
    let dt = Math.min(0.064, (now - last) / 1000);
    last = now;
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      vel += (-k * (pos - to) - c * vel) * h;
      pos += vel * h;
      dt -= h;
    }
    if (Math.abs(pos - to) < 0.2 && Math.abs(vel) < 8) {
      onFrame(to);
      onDone?.();
      return;
    }
    onFrame(pos);
    raf = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(raf);
}

const css = `
.stc {
  --x: 0px;
  --p: 0;
  --stc-knob: 48px;
  --stc-pad: 4px;
  position: relative;
  width: 300px;
  max-width: 100%;
  height: calc(var(--stc-knob) + var(--stc-pad) * 2);
  border-radius: 999px;
  /* a solid, owned colour: the track is the button */
  background: var(--tone);
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / .06),
    0 1px 2px rgb(0 0 0 / .12),
    0 10px 24px -14px rgb(0 0 0 / .35);
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  touch-action: pan-y;
  isolation: isolate;
  transition: background-color 360ms ease, box-shadow 360ms ease;
}

/* The label sits between the knob and the dock; it fades and drifts as the knob comes. */
.stc-label {
  position: absolute;
  inset: 0 calc(var(--stc-knob) + var(--stc-pad));
  display: grid;
  place-items: center;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.005em;
  white-space: nowrap;
  color: transparent;
  background: linear-gradient(100deg,
      rgb(255 255 255 / .5) 0 40%,
      #fff 50%,
      rgb(255 255 255 / .5) 60% 100%) 0 0 / 250% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  opacity: calc(1 - var(--p) * 2.2);
  transform: translateX(calc(var(--p) * 28px));
  animation: stc-shimmer 2.6s cubic-bezier(.45, 0, .55, 1) infinite;
}
@keyframes stc-shimmer { from { background-position: 100% 0; } to { background-position: 0% 0; } }

/* The dock: an empty slot at the far end, where the knob has to go. */
.stc-dock {
  position: absolute;
  top: var(--stc-pad);
  right: var(--stc-pad);
  width: var(--stc-knob);
  height: var(--stc-knob);
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: transparent;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .16);
  color: rgb(255 255 255 / .4);
  opacity: calc(1 - var(--p) * 1.2);
}
.stc-dock svg { display: block; }

/* The fill: a lighter pill that always ends at the knob's right edge. */
.stc-fill {
  position: absolute;
  top: var(--stc-pad);
  bottom: var(--stc-pad);
  left: var(--stc-pad);
  width: calc(var(--x) + var(--stc-knob));
  min-width: var(--stc-knob);
  border-radius: 999px;
  background: color-mix(in srgb, var(--tone) 86%, #fff);
  transition: background-color 360ms ease;
}

.stc-status {
  position: absolute;
  inset: 0 calc(var(--stc-knob) + var(--stc-pad)) 0 0;
  display: grid;
  place-items: center;
  padding-left: 14px;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.005em;
  white-space: nowrap;
  pointer-events: none;
}
.stc:not([data-phase="busy"]):not([data-phase="done"]) .stc-status { opacity: 0; }
.stc[data-phase="busy"] .stc-status,
.stc[data-phase="done"] .stc-status { animation: stc-rise 380ms cubic-bezier(.2, .9, .3, 1.2) both; }
@keyframes stc-rise { from { opacity: 0; transform: translateY(8px); } }

.stc-knob {
  position: absolute;
  top: var(--stc-pad);
  left: var(--stc-pad);
  width: var(--stc-knob);
  height: var(--stc-knob);
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  color: var(--tone);
  transform: translateX(var(--x));
  box-shadow:
    0 1px 2px rgb(0 0 0 / .2),
    0 4px 10px -4px rgb(0 0 0 / .3);
  cursor: grab;
  outline: none;
  touch-action: none;
  z-index: 2;
  transition: color 360ms ease, box-shadow 200ms ease;
}
.stc-knob > svg { grid-area: 1 / 1; display: block; }
.stc[data-phase="dragging"] .stc-knob { box-shadow: 0 1px 2px rgb(0 0 0 / .2), 0 8px 16px -6px rgb(0 0 0 / .35); }
.stc[data-phase="dragging"] .stc-knob { cursor: grabbing; }
.stc[data-phase="idle"] .stc-knob:hover .stc-arrow { transform: translateX(2px); }
.stc[data-phase="dragging"] .stc-knob .stc-arrow { transform: scale(.88); }
.stc-knob:focus-visible { box-shadow: 0 0 0 2px var(--tone), 0 0 0 4px #fff; }

.stc-icon { transition: opacity 180ms ease, transform 320ms cubic-bezier(.3, 1.4, .5, 1); }
.stc-spin, .stc-check { opacity: 0; transform: scale(.6); }
.stc[data-phase="busy"] .stc-arrow,
.stc[data-phase="done"] .stc-arrow { opacity: 0; transform: translateX(8px) scale(.6); }
.stc[data-phase="busy"] .stc-spin { opacity: 1; transform: none; animation: stc-turn 700ms linear infinite; }
@keyframes stc-turn { to { rotate: 360deg; } }

.stc[data-phase="done"] { background: var(--ok); }
.stc[data-phase="done"] .stc-fill { background: var(--ok); }
.stc[data-phase="done"] .stc-knob { color: var(--ok); }
.stc[data-phase="done"] .stc-knob:focus-visible { box-shadow: 0 0 0 2px var(--ok), 0 0 0 4px #fff; }
.stc[data-phase="done"] .stc-check { opacity: 1; transform: none; }
.stc-check path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.stc[data-phase="done"] .stc-check path { animation: stc-draw 420ms 60ms cubic-bezier(.6, 0, .2, 1) forwards; }
@keyframes stc-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .stc-label { animation: none; color: rgb(255 255 255 / .9); background: none; transform: none; }
  .stc-icon, .stc, .stc-fill, .stc-knob { transition-duration: 1ms; }
  .stc[data-phase="idle"] .stc-knob:hover .stc-arrow { transform: none; }
  .stc[data-phase="busy"] .stc-status, .stc[data-phase="done"] .stc-status { animation: none; }
  .stc[data-phase="busy"] .stc-spin { animation-duration: 2.4s; }
  .stc[data-phase="done"] .stc-check path { animation: none; stroke-dashoffset: 0; }
}
`;
