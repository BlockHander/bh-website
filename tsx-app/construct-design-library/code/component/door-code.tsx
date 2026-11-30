"use client";
// Construct Design · door-code. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=door-code

/**
 * DOOR CODE
 *
 * Passwordless sign-in as one object. It starts as a button. Press it and the
 * button itself opens out into the code field (the email has gone out); each
 * digit you type drops into its cell; the last one closes the field into a
 * small pill that greets you by name. Nothing is swapped: the same shell
 * changes size, corners and colour on a spring that overshoots, and you can
 * interrupt it at any point (Esc goes back to the button).
 *
 * Pass `code` and a wrong entry shakes its head and clears. Without it, any
 * full code is accepted (check it yourself in `onSignIn`). After the welcome
 * it resets itself so the demo can be played again: remove that timer in
 * your app. Left alone it signs itself in, silently, and hands over the
 * moment a pointer or a keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DoorCode email="mara@halden.so" name="Mara" onSignIn={(code) => verify(code)} />
 *
 * Props
 *   email      where the code was sent (shown under the field)   "mara@halden.so"
 *   name       who the welcome greets                            "Mara"
 *   length     digits in the code, 4 to 8                        6
 *   code       the right code; leave out to accept any           undefined
 *   accent     the button, the caret and the avatar              "#17181a"
 *   autoplay   sign itself in when nobody is touching it         true
 *   sound      a tick per digit, rising; two notes on welcome    true
 *   onSignIn   called with the code when it is accepted
 *
 * Keyboard: Enter on the button, type the digits (paste works), Backspace,
 * Esc to go back. Reduced motion: no self-play, nothing bounces.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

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

/* --------------------------------------------------------------- self-play
   The block plays itself while it is on screen and nobody is there: no
   pointer over it, no keyboard focus inside it. It stops the instant someone
   arrives and starts again 1.5s after they leave. Never under reduced motion.
   (Mouse clicks don't count as focus, or one click would stop it for good.) */
function useAutoplay<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(true);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hover = false;
    let focus = false;
    let timer = 0;
    const engage = () => {
      clearTimeout(timer);
      setIdle(false);
    };
    const release = () => {
      clearTimeout(timer);
      if (hover || focus) return;
      timer = window.setTimeout(() => setIdle(true), 1500);
    };
    const onEnter = () => {
      hover = true;
      engage();
    };
    const onLeave = () => {
      hover = false;
      release();
    };
    const onFocusIn = (e: FocusEvent) => {
      let keyboard = true;
      try {
        keyboard = !!(e.target as Element | null)?.matches(":focus-visible");
      } catch {
        keyboard = true;
      }
      if (!keyboard) return;
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      if (!focus) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, running: enabled && visible && idle && !reduced };
}

type Props = {
  email?: string;
  name?: string;
  length?: number;
  code?: string;
  accent?: string;
  autoplay?: boolean;
  sound?: boolean;
  onSignIn?: (code: string) => void;
};

type Stage = "button" | "code" | "wrong" | "welcome";

const DEMO = "41820593"; // what the self-play types

export default function DoorCode({
  email = "mara@halden.so",
  name = "Mara",
  length = 6,
  code,
  accent = "#17181a",
  autoplay = true,
  sound = true,
  onSignIn,
}: Props) {
  const blip = useBlip(sound);
  const { ref, running } = useAutoplay<HTMLDivElement>(autoplay);
  const input = useRef<HTMLInputElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const val = useRef("");
  const byHand = useRef(false); // only a person's press moves the keyboard focus
  const [stage, setStage] = useState<Stage>("button");
  const [value, setValue] = useState("");
  const n = Math.max(4, Math.min(8, Math.round(Number(length)) || 6));
  const expect = code ? code.replace(/\D/g, "") : "";

  const put = useCallback(
    (raw: string, quiet = false) => {
      const v = raw.replace(/\D/g, "").slice(0, n);
      // each digit ticks a little higher than the last, like a lock's pins
      if (v.length > val.current.length && !quiet) blip({ f: 560 + v.length * 80, d: 0.03, g: 0.03, type: "triangle" });
      val.current = v;
      setValue(v);
      if (v.length < n) return;
      if (expect && v !== expect) {
        if (!quiet) blip({ f: 190, to: 120, d: 0.06, g: 0.04, type: "square" });
        setStage("wrong");
        return;
      }
      if (!quiet) {
        blip({ f: 2600, noise: true, d: 0.02, g: 0.04 });
        blip({ f: 660, to: 990, d: 0.06, g: 0.04, at: 0.03 });
        blip({ f: 1320, d: 0.05, g: 0.03, at: 0.11 });
      }
      setStage("welcome");
      onSignIn?.(v);
    },
    [n, expect, blip, onSignIn],
  );

  const open = useCallback(() => {
    val.current = "";
    setValue("");
    setStage("code");
  }, []);
  const back = useCallback(() => {
    val.current = "";
    setValue("");
    setStage("button");
  }, []);

  useEffect(() => {
    let t = 0;
    if (stage === "code" && byHand.current) input.current?.focus();
    if (stage === "button" && byHand.current) button.current?.focus(); // Esc: the keyboard keeps its place
    // a wrong code: shake, then an empty field again
    if (stage === "wrong") t = window.setTimeout(open, 560);
    // Welcomed: wait, then go back to the button so the demo can be played
    // again. In your app, remove this and route to the product instead.
    if (stage === "welcome")
      t = window.setTimeout(() => {
        byHand.current = false;
        back();
      }, 2400);
    return () => clearTimeout(t);
  }, [stage, open, back]);

  /* a new length is shown at once: the field opens on its empty cells (no focus
     taken); left alone with no self-play, it closes again */
  const shownN = useRef(n);
  const runningNow = useRef(running);
  runningNow.current = running;
  useEffect(() => {
    if (shownN.current === n) return;
    shownN.current = n;
    if (byHand.current && (stage === "code" || stage === "wrong")) return; // someone is typing
    byHand.current = false;
    open();
    if (runningNow.current) return;
    const t = window.setTimeout(() => {
      if (!byHand.current && !val.current) back();
    }, 2200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n]);

  // Self-play: press, wait for "the email", type the code, be welcomed.
  useEffect(() => {
    if (!running) return;
    let timer = 0;
    let alive = true;
    const wait = (ms: number) =>
      new Promise<void>((r) => {
        timer = window.setTimeout(r, ms);
      });
    void (async () => {
      while (alive) {
        await wait(1300);
        if (!alive) return;
        byHand.current = false;
        open();
        await wait(850);
        const digits = (expect || DEMO).slice(0, n);
        for (let i = 1; i <= digits.length; i++) {
          if (!alive) return;
          put(digits.slice(0, i), true);
          await wait(i === digits.length ? 3000 : 190);
        }
      }
    })();
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [running, open, put, expect, n]);

  const typing = stage === "code" || stage === "wrong";

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="dc" data-stage={stage} style={{ "--dc-accent": accent, "--dc-n": n } as CSSProperties}>
        <div className="dc-shell">
          <button
            ref={button}
            type="button"
            className="dc-layer dc-btn"
            tabIndex={stage === "button" ? 0 : -1}
            aria-hidden={stage !== "button"}
            onClick={() => {
              blip({ f: 3000, noise: true, d: 0.016, g: 0.04 });
              byHand.current = true;
              open();
            }}
          >
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="3" y="5" width="18" height="14" rx="3.5" />
              <path d="M4 8l8 5.5L20 8" />
            </svg>
            Continue with email
          </button>

          <label className="dc-layer dc-code">
            <input
              ref={input}
              className="dc-input"
              inputMode="numeric"
              autoComplete="one-time-code"
              aria-label={`${n}-digit code sent to ${email}`}
              aria-invalid={stage === "wrong"}
              disabled={!typing}
              maxLength={n}
              value={value}
              onChange={(e) => {
                if (stage === "code") put(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") back();
              }}
            />
            {Array.from({ length: n }, (_, i) => (
              <span key={i} className="dc-cell" data-on={stage === "code" && i === value.length} aria-hidden>
                {value[i] !== undefined && (
                  <span key={value[i] + i} className="dc-digit">
                    {value[i]}
                  </span>
                )}
              </span>
            ))}
          </label>

          <div className="dc-layer dc-hello" aria-hidden={stage !== "welcome"}>
            <span className="dc-face">{name.slice(0, 1).toUpperCase()}</span>
            <span className="dc-hi">Welcome back, {name}</span>
            <svg className="dc-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </div>
        </div>

        <p className="dc-note" role="status">
          <span data-show={stage === "button"} aria-hidden={stage !== "button"}>No password. We email you a code.</span>
          <span data-show={stage === "code"} aria-hidden={stage !== "code"}>Code sent to {email}</span>
          <span data-show={stage === "wrong"} aria-hidden={stage !== "wrong"}>That code didn&rsquo;t match. Try again.</span>
          <span data-show={stage === "welcome"} aria-hidden={stage !== "welcome"}>Signed in on this device</span>
        </p>
      </div>
    </>
  );
}

const SPRING = "cubic-bezier(.3, 1.45, .45, 1)";

const css = `
.dc {
  --dc-accent: #17181a;
  --dc-n: 6;
  display: grid;
  justify-items: center;
  gap: 16px;
  width: 380px;
  max-width: 100%;
  font-family: inherit;
  color: #17181a;
  -webkit-tap-highlight-color: transparent;
}
.dc *, .dc *::before, .dc *::after { box-sizing: border-box; }

/* ONE shell. Each stage only gives it a new size, corner and colour; the
   overshooting curve does the rest, and a change mid-flight starts from
   wherever the shell is. */
.dc-shell {
  position: relative;
  width: 236px;
  height: 52px;
  border-radius: 26px;
  background: var(--dc-accent);
  overflow: hidden;
  isolation: isolate;
  box-shadow: 0 1px 2px rgb(0 0 0 / .1), 0 14px 26px -16px rgb(0 0 0 / .45);
  transition:
    width 560ms ${SPRING}, height 560ms ${SPRING}, border-radius 420ms ease,
    background-color 260ms ease, box-shadow 320ms ease, transform 220ms ${SPRING};
}
.dc-shell:has(.dc-btn:active) { transform: scale(.96); }
.dc-shell:has(.dc-btn:focus-visible) { outline: 2px solid var(--dc-accent); outline-offset: 3px; }
.dc[data-stage="code"] .dc-shell,
.dc[data-stage="wrong"] .dc-shell {
  width: calc(var(--dc-n) * 50px + 18px);
  height: 76px;
  border-radius: 22px;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .06), 0 1px 2px rgb(0 0 0 / .05), 0 18px 32px -20px rgb(0 0 0 / .3);
}
.dc[data-stage="welcome"] .dc-shell {
  width: 256px;
  height: 60px;
  border-radius: 30px;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .06), 0 1px 2px rgb(0 0 0 / .05), 0 18px 32px -20px rgb(0 0 0 / .3);
}
.dc[data-stage="wrong"] .dc-shell { animation: dc-shake 440ms cubic-bezier(.36, .07, .19, .97); }
@keyframes dc-shake {
  20% { transform: translateX(-8px); }
  40% { transform: translateX(7px); }
  60% { transform: translateX(-4px); }
  80% { transform: translateX(2px); }
}

/* three layers share the shell; the one leaving goes fast, the one arriving
   springs in a beat later */
.dc-layer {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  opacity: 0;
  transform: scale(.84);
  pointer-events: none;
  transition: opacity 110ms ease, transform 200ms ease;
}
.dc[data-stage="button"] .dc-btn,
.dc[data-stage="code"] .dc-code,
.dc[data-stage="wrong"] .dc-code,
.dc[data-stage="welcome"] .dc-hello {
  opacity: 1;
  transform: none;
  pointer-events: auto;
  transition: opacity 220ms ease 150ms, transform 480ms ${SPRING} 130ms;
}

.dc-btn {
  gap: 9px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: inherit;
  background: transparent;
  color: #fff;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.005em;
  cursor: pointer;
  outline: none;
}
.dc-btn svg { display: block; flex: none; }

.dc-code { gap: 6px; cursor: text; }
.dc-input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  border: 0;
  opacity: 0;
  font-size: 16px;
  cursor: text;
}
.dc-cell {
  position: relative;
  display: grid;
  place-items: center;
  width: 44px;
  height: 52px;
  border-radius: 12px;
  background: #f2f2f1;
  font-size: 22px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
  transition: box-shadow 160ms ease, background-color 160ms ease;
}
.dc-cell[data-on="true"] { background: #fff; box-shadow: 0 0 0 1.5px var(--dc-accent); }
.dc-cell[data-on="true"]::after {
  content: "";
  width: 1.5px;
  height: 22px;
  border-radius: 1px;
  background: var(--dc-accent);
  animation: dc-caret 1s steps(1) infinite;
}
.dc-digit { grid-area: 1 / 1; animation: dc-drop 420ms cubic-bezier(.3, 1.7, .5, 1) both; }
@keyframes dc-caret { 50% { opacity: 0; } }
@keyframes dc-drop {
  from { opacity: 0; transform: translateY(-18px) scale(.5); }
  to { opacity: 1; transform: none; }
}

.dc-hello { justify-content: flex-start; gap: 11px; padding: 0 18px 0 8px; font-size: 15px; font-weight: 500; letter-spacing: -0.005em; }
.dc-face {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--dc-accent);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
}
.dc[data-stage="welcome"] .dc-face { animation: dc-pop 560ms cubic-bezier(.3, 1.8, .5, 1) 200ms both; }
@keyframes dc-pop { from { transform: scale(0); } to { transform: none; } }
.dc-hi { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.dc-check { display: block; flex: none; color: #1f8a5b; }
.dc-check path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.dc[data-stage="welcome"] .dc-check path { animation: dc-draw 360ms cubic-bezier(.6, 0, .2, 1) 420ms forwards; }
@keyframes dc-draw { to { stroke-dashoffset: 0; } }

.dc-note {
  position: relative;
  width: 100%;
  height: 18px;
  margin: 0;
  font-size: 13px;
  line-height: 18px;
  color: #737270;
  text-align: center;
  transition: color 200ms ease;
}
.dc[data-stage="wrong"] .dc-note { color: #d93036; }
.dc-note span {
  position: absolute;
  inset: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(7px);
  transition: opacity 120ms ease, transform 200ms ease;
}
.dc-note span[data-show="true"] {
  opacity: 1;
  transform: none;
  transition: opacity 240ms ease 180ms, transform 460ms ${SPRING} 180ms;
}

@media (prefers-reduced-motion: reduce) {
  .dc-shell, .dc-layer, .dc-note span, .dc-cell { transition: opacity 120ms ease !important; transform: none !important; animation: none !important; }
  .dc-digit, .dc-face, .dc-cell::after { animation: none !important; }
  .dc-check path { animation: none !important; stroke-dashoffset: 0; }
}
`;
