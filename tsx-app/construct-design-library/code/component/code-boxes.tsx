"use client";
// Construct Design · code-boxes. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=code-boxes

/**
 * CODE BOXES
 *
 * The six boxes you type a sign-in code into, done properly. Each digit pops
 * in with a small spring and the focus jumps ahead; Backspace walks back;
 * arrows move; paste (or the phone's "From Messages" autofill) drops a whole
 * code in from any box. A wrong code shakes the row and tints it red, then
 * clears itself; the right one turns the boxes green, one after another.
 * At rest a small mail tile (with a new-mail dot) says where the code went,
 * and the box you'd type into next keeps a slow caret, so it looks alive.
 * Left alone, it plays itself: the code types in, verifies and clears; every
 * other round a wrong code goes in first and gets shaken out. No sound, no
 * focus taken, and it hands over the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CodeBoxes sentTo="ana@studio.co" onComplete={(code) => verify(code)} />
 *
 * Props
 *   length      how many digits, 4 or 6                       6
 *   tone        the focus colour                              "#17181a"
 *   code        the code that verifies (the demo's check)     "123456"
 *   title       the line above the boxes                      "Check your email"
 *   sentTo      where the code went                           "ana@studio.co"
 *   onComplete  called with (value, ok) when every box is filled
 *   sound       a key tick per digit, a chime or a buzz at the end  true
 *   autoplay    types itself in while nobody is using it       true
 *
 * In a real app, check the code on your server inside onComplete and drop the
 * `code` prop; the demo compares against it so it can be played with.
 *
 * Keyboard: type digits, Backspace / Delete, ← → Home End to move, paste
 * anywhere. Reduced motion: no pop, no shake, no stagger; colours still change.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type ChangeEvent, type ClipboardEvent, type KeyboardEvent, type RefObject } from "react";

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

/* -------------------------------------------------------------- self-play
   True while the block should demo itself: `on` is set, it is on screen,
   motion is allowed and nobody is using it. A pointer coming in, a touch or
   keyboard focus stops it at once; it returns `rest` ms after they leave.
   To drop the demo for good, pass autoplay={false} or delete this hook and
   the effect marked SELF-PLAY. */
function useSelfPlay(ref: RefObject<HTMLElement | null>, on: boolean, rest = 2500) {
  const [play, setPlay] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) {
      setPlay(false);
      return;
    }
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let busy = false;
    let t = 0;
    const sync = () => setPlay(seen && !busy && !mq.matches);
    const stop = () => {
      clearTimeout(t);
      busy = true;
      sync();
    };
    const leave = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        if (el.matches(":hover") || el.contains(document.activeElement)) return;
        busy = false;
        sync();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", stop);
    el.addEventListener("pointerdown", stop);
    el.addEventListener("focusin", stop);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    mq.addEventListener("change", sync);
    return () => {
      clearTimeout(t);
      io.disconnect();
      el.removeEventListener("pointerenter", stop);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("focusin", stop);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
      mq.removeEventListener("change", sync);
    };
  }, [ref, on, rest]);
  return play;
}

type Props = {
  length?: 4 | 6;
  tone?: string;
  code?: string;
  title?: string;
  sentTo?: string;
  onComplete?: (value: string, ok: boolean) => void;
  sound?: boolean;
  autoplay?: boolean;
};

type Status = "idle" | "error" | "clearing" | "retry" | "success";

export default function CodeBoxes({
  length = 6,
  tone = "#17181a",
  code = "123456",
  title = "Check your email",
  sentTo = "ana@studio.co",
  onComplete,
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const play = useSelfPlay(root, autoplay);
  const n = length === 4 ? 4 : 6;
  const answer = code.slice(0, n);
  const [digits, setDigits] = useState<string[]>(() => Array(n).fill(""));
  const [status, setStatus] = useState<Status>("idle");
  const [active, setActive] = useState(-1);
  const [shakes, setShakes] = useState(0);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const group = useRef<HTMLDivElement>(null);
  const id = useId();

  /* a new colour is shown at once: the box you'd type into next wears the focus
     ring for a moment (no focus is taken) */
  const shownTone = useRef(tone);
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (shownTone.current === tone) return;
    shownTone.current = tone;
    setLit(true);
    const t = window.setTimeout(() => setLit(false), 1600);
    return () => clearTimeout(t);
  }, [tone]);

  // A new length starts a new code.
  useEffect(() => {
    setDigits(Array(n).fill(""));
    setStatus("idle");
  }, [n]);

  const focus = (i: number) => {
    const el = inputs.current[Math.max(0, Math.min(n - 1, i))];
    el?.focus();
    el?.select();
  };

  const commit = (next: string[], focusAt: number) => {
    const added = next.filter(Boolean).length - digits.filter(Boolean).length;
    setDigits(next);
    if (next.every(Boolean)) {
      const value = next.join("");
      const ok = value === answer;
      if (ok) {
        blip({ f: 880, d: 0.05, g: 0.035, type: "triangle" });
        blip({ f: 1320, d: 0.06, g: 0.035, type: "triangle", at: 0.07 });
      } else {
        blip({ f: 190, d: 0.05, g: 0.03, type: "square" });
        blip({ f: 150, d: 0.06, g: 0.03, type: "square", at: 0.08 });
      }
      setStatus(ok ? "success" : "error");
      if (!ok) setShakes((s) => s + 1);
      onComplete?.(value, ok);
      return;
    }
    // a key tick for each digit in, a lower one for each digit out
    if (added > 0) blip({ f: 3000 + focusAt * 120, noise: true, d: 0.018, g: 0.035 });
    else if (added < 0) blip({ f: 1500, noise: true, d: 0.016, g: 0.03 });
    if (status !== "idle") setStatus("idle");
    focus(focusAt);
  };

  // Spread a run of digits across the boxes, starting at `from`.
  const spread = (raw: string, from: number) => {
    const d = raw.replace(/\D/g, "");
    if (!d) return;
    const start = d.length >= n ? 0 : from;
    const next = [...digits];
    for (let k = 0; k < d.length && start + k < n; k++) next[start + k] = d[k];
    commit(next, Math.min(n - 1, start + d.length));
  };

  // Wrong: shake, hold the red a beat, fade the digits out, start again.
  // Right: green, one box after the other, then reset after ~1.9s so the
  // demo can be played again (remove this in your app).
  useEffect(() => {
    if (status === "error") {
      const t = setTimeout(() => setStatus("clearing"), 820);
      return () => clearTimeout(t);
    }
    if (status === "clearing") {
      const t = setTimeout(() => {
        setDigits(Array(n).fill(""));
        setStatus("retry");
        if (group.current?.contains(document.activeElement)) focus(0);
      }, 180);
      return () => clearTimeout(t);
    }
    if (status === "success") {
      const t = setTimeout(() => {
        const had = group.current?.contains(document.activeElement);
        setDigits(Array(n).fill(""));
        setStatus("idle");
        if (had) focus(0);
      }, 1900);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status, n]);

  // SELF-PLAY: while idle the code types itself in. The right code, then a
  // wrong one (shaken out and cleared), then the right one again, on a loop.
  // It sets the same state the keys do, without sound, focus or onComplete.
  useEffect(() => {
    if (!play) return;
    let t = 0;
    let dirty = false;
    // a believable slip: the last two digits swapped
    let wrong = answer.slice(0, n - 2) + answer[n - 1] + answer[n - 2];
    if (wrong === answer) wrong = answer.split("").reverse().join("");
    const steps: [number, () => void][] = [];
    const type = (value: string, lead: number) => {
      for (let i = 0; i < n; i++) {
        steps.push([
          i === 0 ? lead : 130 + ((i * 47) % 90),
          () => {
            dirty = true;
            if (i === 0) setStatus("idle");
            setDigits((d) => {
              const next = i === 0 ? Array<string>(n).fill("") : [...d];
              next[i] = value[i] ?? "";
              return next;
            });
            if (i === n - 1) {
              const ok = value === answer;
              setStatus(ok ? "success" : "error");
              if (!ok) setShakes((k) => k + 1);
            }
          },
        ]);
      }
    };
    type(answer, 1300);
    if (wrong !== answer) type(wrong, 3500);
    type(answer, wrong !== answer ? 1900 : 3500);
    steps.push([2200, () => {}]);
    let k = 0;
    const next = () => {
      const [ms, fn] = steps[k];
      k = (k + 1) % steps.length;
      t = window.setTimeout(() => {
        fn();
        next();
      }, ms);
    };
    next();
    return () => {
      clearTimeout(t);
      if (dirty) {
        setDigits(Array<string>(n).fill(""));
        setStatus("idle");
      }
    };
  }, [play, answer, n]);

  const locked = status === "success" || status === "error" || status === "clearing";
  // While nothing has focus, the box you'd type into next stays quietly alive.
  const next = active === -1 && !locked ? digits.findIndex((d) => !d) : -1;

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>, i: number) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return; // let paste and shortcuts through
    if (locked) {
      if (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete") e.preventDefault();
      return;
    }
    const k = e.key;
    if (/^\d$/.test(k)) {
      e.preventDefault();
      const next = [...digits];
      next[i] = k;
      commit(next, i + 1);
    } else if (k === "Backspace") {
      e.preventDefault();
      const next = [...digits];
      if (digits[i]) {
        next[i] = "";
        commit(next, i);
      } else if (i > 0) {
        next[i - 1] = "";
        commit(next, i - 1);
      }
    } else if (k === "Delete") {
      e.preventDefault();
      const next = [...digits];
      next[i] = "";
      commit(next, i);
    } else if (k === "ArrowLeft") {
      e.preventDefault();
      focus(i - 1);
    } else if (k === "ArrowRight") {
      e.preventDefault();
      focus(i + 1);
    } else if (k === "Home") {
      e.preventDefault();
      focus(0);
    } else if (k === "End") {
      e.preventDefault();
      focus(n - 1);
    } else if (k.length === 1) {
      e.preventDefault(); // letters and symbols never land in a box
    }
  };

  // Phones (where keydown says "Unidentified") and SMS autofill land here.
  const onChange = (e: ChangeEvent<HTMLInputElement>, i: number) => {
    if (locked) return;
    const d = e.target.value.replace(/\D/g, "");
    if (!d) {
      const next = [...digits];
      next[i] = "";
      commit(next, i);
    } else if (d.length === 2 && digits[i]) {
      const next = [...digits];
      next[i] = d.replace(digits[i], "") || d[1];
      commit(next, i + 1);
    } else spread(d, i);
  };

  const onPaste = (e: ClipboardEvent<HTMLInputElement>, i: number) => {
    e.preventDefault();
    if (!locked) spread(e.clipboardData.getData("text"), i);
  };

  const message =
    status === "success" ? "Verified" : status === "idle" ? `Try ${answer}` : `That code didn't work. Try ${answer}`;
  const shown = status === "success" ? "ok" : status === "idle" ? "hint" : "bad";

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="otp" data-status={status} data-lit={lit || undefined} style={{ "--tone": tone } as CSSProperties}>
        <div className="otp-head">
          {/* a sealed envelope with a new-mail dot: where the code went */}
          <span className="otp-mail" aria-hidden>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
              <path d="M3.8 7l8.2 6 8.2-6" />
            </svg>
            <span className="otp-ping" />
          </span>
          <p className="otp-title" id={`${id}-t`}>
            {title}
          </p>
          <p className="otp-sub">
            We sent a {n}-digit code to <b>{sentTo}</b>
          </p>
        </div>

        <div
          ref={group}
          role="group"
          aria-labelledby={`${id}-t`}
          aria-describedby={`${id}-m`}
          className="otp-row"
          style={status === "error" ? { animationName: shakes % 2 ? "otp-shake-a" : "otp-shake-b" } : undefined}
        >
          {digits.map((d, i) => (
            <span key={i} style={{ display: "contents" }}>
              {n === 6 && i === 3 && <span className="otp-sep" aria-hidden />}
              <span className="otp-cell" data-active={active === i} data-next={next === i} data-filled={Boolean(d)} style={{ "--i": i } as CSSProperties}>
                <input
                  ref={(el) => {
                    inputs.current[i] = el;
                  }}
                  className="otp-input"
                  value={d}
                  onChange={(e) => onChange(e, i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  onPaste={(e) => onPaste(e, i)}
                  onFocus={(e) => {
                    setActive(i);
                    e.currentTarget.select();
                  }}
                  onBlur={() => setActive((a) => (a === i ? -1 : a))}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete={i === 0 ? "one-time-code" : "off"}
                  aria-label={`Digit ${i + 1} of ${n}`}
                  aria-invalid={status === "error" || status === "clearing" ? true : undefined}
                  readOnly={status === "success"}
                />
                {d && (
                  <span className="otp-digit" aria-hidden>
                    {d}
                  </span>
                )}
              </span>
            </span>
          ))}
        </div>

        <div className="otp-msg" aria-hidden>
          <span className="otp-line" data-show={shown === "hint"}>
            Try <code>{answer}</code>
          </span>
          <span className="otp-line otp-bad" data-show={shown === "bad"}>
            That code didn't work. Try <code>{answer}</code>
          </span>
          <span className="otp-line otp-ok" data-show={shown === "ok"}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Verified
          </span>
        </div>
        <span className="otp-sr" id={`${id}-m`} aria-live="polite">
          {message}
        </span>
      </div>
    </>
  );
}

const css = `
.otp {
  --ink: #17181a;
  --ok: #1a9358;
  --bad: #e5484d;
  display: grid;
  justify-items: center;
  gap: 22px;
  color: var(--ink);
  font-family: inherit;
  text-align: center;
}
.otp-head { display: grid; justify-items: center; gap: 6px; }
.otp-mail {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-bottom: 8px;
  border-radius: 12px;
  background: #fff;
  color: var(--ink);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.07), 0 1px 2px rgba(0, 0, 0, 0.05), 0 6px 14px -8px rgba(0, 0, 0, 0.18);
}
.otp-mail svg { display: block; }
.otp-ping {
  position: absolute;
  top: -3px;
  right: -3px;
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: var(--bad);
  box-shadow: 0 0 0 2.5px #fff;
}
.otp-ping::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--bad);
  animation: otp-ping 2.4s cubic-bezier(.2, .7, .3, 1) infinite;
}
@keyframes otp-ping { 0% { opacity: .55; transform: scale(1); } 60%, 100% { opacity: 0; transform: scale(2.6); } }
.otp[data-status="success"] .otp-ping { background: var(--ok); }
.otp[data-status="success"] .otp-ping::after { animation: none; }
.otp-title { margin: 0; font-size: 18px; font-weight: 500; letter-spacing: -0.015em; line-height: 1.2; }
.otp-sub { margin: 0; font-size: 13.5px; line-height: 1.4; color: #737270; }
.otp-sub b { font-weight: 500; color: var(--ink); }

.otp-row {
  display: flex;
  align-items: center;
  gap: 8px;
  animation-duration: 440ms;
  animation-timing-function: cubic-bezier(.36, .07, .19, .97);
}
.otp-sep { width: 8px; height: 1.5px; margin: 0 3px; border-radius: 2px; background: rgba(0, 0, 0, 0.18); }

.otp-cell {
  position: relative;
  width: 50px;
  height: 62px;
  border-radius: 13px;
  background: #fff;
  /* a keycap: hairline, a slightly heavier bottom edge, a soft drop */
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.08),
    inset 0 -1.5px 0 rgba(0, 0, 0, 0.04),
    0 1px 2px rgba(0, 0, 0, 0.04);
  transition:
    box-shadow 200ms ease,
    background-color 220ms ease,
    transform 300ms cubic-bezier(.3, 1.5, .5, 1);
}
.otp-cell[data-active="true"] {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px -10px rgba(0, 0, 0, 0.3);
}

.otp-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  color: transparent;
  caret-color: transparent;
  font: inherit;
  font-size: 16px;
  text-align: center;
  outline: none;
  cursor: text;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 200ms ease;
}
/* the focus ring lives on the input itself, which covers its box exactly */
.otp-input:focus {
  box-shadow:
    inset 0 0 0 1.5px var(--tone),
    0 0 0 4px color-mix(in srgb, var(--tone) 10%, transparent);
}
.otp:not([data-status="idle"]):not([data-status="retry"]) .otp-input:focus { box-shadow: none; }
.otp-input::selection { background: transparent; color: transparent; }

.otp-digit {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 27px;
  font-weight: 500;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  transition: color 200ms ease, opacity 160ms ease, transform 160ms ease;
  animation: otp-pop 380ms cubic-bezier(.3, 1.5, .5, 1) both;
}
@keyframes otp-pop {
  0% { opacity: 0; transform: translateY(7px) scale(.55); }
  45% { opacity: 1; }
  100% { opacity: 1; transform: none; }
}

/* the next box, before anything has focus: a tinted edge and a slow caret */
.otp-cell[data-next="true"] {
  box-shadow:
    inset 0 0 0 1.5px color-mix(in srgb, var(--tone) 40%, transparent),
    0 1px 2px rgba(0, 0, 0, 0.04);
}
.otp-cell[data-next="true"]::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 2px;
  height: 24px;
  margin: -12px 0 0 -1px;
  border-radius: 2px;
  background: var(--tone);
  opacity: .45;
  animation: otp-breathe 2.2s ease-in-out infinite;
  pointer-events: none;
}
@keyframes otp-breathe { 0%, 100% { opacity: .5; } 50% { opacity: .1; } }

/* a new colour, shown for a moment on the next box: the focus ring, a steady caret */
.otp[data-lit] .otp-cell[data-next="true"] {
  transform: translateY(-2px);
  box-shadow:
    inset 0 0 0 1.5px var(--tone),
    0 0 0 4px color-mix(in srgb, var(--tone) 10%, transparent),
    0 8px 16px -10px rgba(0, 0, 0, 0.3);
}
.otp[data-lit] .otp-cell[data-next="true"]::after { opacity: 1; animation: none; }

/* the caret: drawn, so it sits dead centre and blinks like the system one */
.otp-cell[data-active="true"][data-filled="false"]::after {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 2px;
  height: 24px;
  margin: -12px 0 0 -1px;
  border-radius: 2px;
  background: var(--tone);
  animation: otp-blink 1.1s steps(1, end) infinite;
}
@keyframes otp-blink { 0%, 55% { opacity: 1; } 56%, 100% { opacity: 0; } }

/* wrong */
.otp[data-status="error"] .otp-cell,
.otp[data-status="clearing"] .otp-cell {
  background: color-mix(in srgb, var(--bad) 7%, #fff);
  box-shadow: inset 0 0 0 1.5px var(--bad), 0 0 0 4px color-mix(in srgb, var(--bad) 13%, transparent);
  transform: none;
}
.otp[data-status="error"] .otp-digit,
.otp[data-status="clearing"] .otp-digit { color: var(--bad); }
.otp[data-status="clearing"] .otp-digit { opacity: 0; transform: translateY(5px) scale(.85); }
.otp[data-status="error"] .otp-cell::after,
.otp[data-status="clearing"] .otp-cell::after { display: none; }
@keyframes otp-shake-a { 0%, 100% { transform: none; } 15% { transform: translateX(-9px); } 30% { transform: translateX(8px); } 45% { transform: translateX(-6px); } 60% { transform: translateX(4px); } 75% { transform: translateX(-2px); } }
@keyframes otp-shake-b { 0%, 100% { transform: none; } 15% { transform: translateX(-9px); } 30% { transform: translateX(8px); } 45% { transform: translateX(-6px); } 60% { transform: translateX(4px); } 75% { transform: translateX(-2px); } }

/* right: green, one box after the other */
.otp[data-status="success"] .otp-cell {
  background: var(--ok);
  box-shadow: inset 0 0 0 1px var(--ok), 0 8px 16px -12px color-mix(in srgb, var(--ok) 80%, transparent);
  transform: none;
  transition-delay: calc(var(--i) * 70ms);
  animation: otp-bump 460ms calc(var(--i) * 70ms) cubic-bezier(.3, 1.5, .5, 1) both;
}
.otp[data-status="success"] .otp-digit { color: #fff; transition-delay: calc(var(--i) * 70ms); }
.otp[data-status="success"] .otp-cell::after { display: none; }
@keyframes otp-bump { 0% { transform: scale(1); } 40% { transform: scale(1.09) translateY(-3px); } 100% { transform: none; } }

/* the line under the boxes rolls between hint, error and success */
.otp-msg { display: grid; height: 20px; overflow: hidden; }
.otp-line {
  grid-area: 1 / 1;
  display: block;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  color: #737270;
  opacity: 0;
  transform: translateY(100%);
  transition: transform 340ms cubic-bezier(.2, .9, .3, 1.15), opacity 200ms ease;
}
.otp-line[data-show="true"] { opacity: 1; transform: none; }
.otp-line[data-show="false"]:first-child { transform: translateY(-100%); }
.otp-line code {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 12.5px;
  letter-spacing: 0.06em;
  color: var(--ink);
  font-weight: 500;
}
.otp-bad { color: var(--bad); }
.otp-bad code { color: var(--bad); }
.otp-ok { color: var(--ok); font-weight: 500; }
.otp-ok svg { display: inline-block; vertical-align: -3px; margin-right: 6px; }
.otp-ok path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.otp[data-status="success"] .otp-ok path { animation: otp-draw 420ms 260ms cubic-bezier(.6, 0, .2, 1) forwards; }
@keyframes otp-draw { to { stroke-dashoffset: 0; } }

.otp-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .otp-row { animation: none !important; }
  .otp-digit, .otp[data-status="success"] .otp-cell { animation: none; }
  .otp-cell, .otp-line, .otp-digit { transition-duration: 1ms; transition-delay: 0ms !important; }
  .otp-cell[data-active="true"] { transform: none; }
  .otp[data-status="success"] .otp-ok path { animation: none; stroke-dashoffset: 0; }
  .otp-cell[data-active="true"][data-filled="false"]::after, .otp-cell[data-next="true"]::after, .otp-ping::after { animation: none; }
}
`;
