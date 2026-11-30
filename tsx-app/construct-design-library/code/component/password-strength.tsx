"use client";
// Construct Design · password-strength. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=password-strength

/**
 * PASSWORD STRENGTH
 *
 * A padlock that your password closes. Inside the lock are four pins, one
 * per rule (8+ characters, a number, a symbol, upper & lower case). Every
 * key you press nudges the lock; every rule you meet springs its pin up
 * with a note one step higher. Set all four and the shackle drops shut with
 * a clunk, the body dips under the weight and fills with ink. Delete a
 * character that mattered and the pin falls back and the shackle pops open.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PasswordStrength onChange={(value, score) => setOk(score === 4)} />
 *
 * Props
 *   tone         the lock when it is shut, and the focus ring     "#17181a"
 *   minLength    how long counts as long enough                   8
 *   placeholder  the field's placeholder                          "New password"
 *   autoplay     types a password by itself while nobody is touching it   true
 *   onChange     called with (value, score 0–4) as you type
 *   sound        a note that climbs with each pin, a clunk when it locks
 *                (silent under <html data-cd-mute="1">)           true
 *
 * Keyboard: it's a normal input; Tab reaches the eye button (Space/Enter).
 * Screen readers hear the rules through aria-describedby and the strength
 * word through a polite live region. Reduced motion: no springs; the pins,
 * the shackle and the colour change in place.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from "react";

type Props = {
  tone?: string;
  minLength?: number;
  placeholder?: string;
  autoplay?: boolean;
  onChange?: (value: string, score: number) => void;
  sound?: boolean;
};

const WORDS = ["", "Weak", "Okay", "Good", "Strong"];
const DEMO = "Sunrise7!";

export default function PasswordStrength({ tone = "#17181a", minLength = 8, placeholder = "New password", autoplay = true, onChange, sound = true }: Props) {
  const reduced = useReducedMotion();
  const play = useSound(sound);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [shown, setShown] = useState(false);
  const [nudge, setNudge] = useState(0);
  const demo = useRef(false);

  const rules = [
    { key: "len", short: `${minLength}+ long`, label: `${minLength} or more characters`, ok: value.length >= minLength },
    { key: "num", short: "Number", label: "a number", ok: /\d/.test(value) },
    { key: "sym", short: "Symbol", label: "a symbol", ok: /[^A-Za-z0-9\s]/.test(value) },
    { key: "case", short: "Aa", label: "upper and lower case", ok: /[a-z]/.test(value) && /[A-Z]/.test(value) },
  ];
  const score = rules.filter((r) => r.ok).length;
  const locked = score === rules.length;
  const word = value ? Math.max(1, score) : 0; // anything typed is at least Weak

  const type = (next: string, quiet = false) => {
    const before = score;
    const after = [next.length >= minLength, /\d/.test(next), /[^A-Za-z0-9\s]/.test(next), /[a-z]/.test(next) && /[A-Z]/.test(next)].filter(Boolean).length;
    setValue(next);
    setNudge((n) => n + 1);
    if (quiet) return;
    onChange?.(next, after);
    if (after > before) {
      // a pin sets: one note per pin, each a step higher
      play([392, 494, 587, 784][after - 1], { dur: 0.06, type: "sine", gain: 0.05 });
      if (after === 4) {
        play(140, { to: 80, dur: 0.06, type: "square", gain: 0.05, delay: 0.16 }); // the clunk
        play(2400, { dur: 0.015, type: "square", gain: 0.02, delay: 0.16 });
      }
    } else if (after < before) play(300, { to: 180, dur: 0.05, type: "sine", gain: 0.035 });
    else play(1800, { dur: 0.012, type: "triangle", gain: 0.012 });
  };

  // Idle: a ghost types a strong password one key at a time, holds, clears.
  useSelfPlay(
    root,
    (n) => {
      const hold = 14;
      const k = n % (DEMO.length + hold + 6);
      demo.current = true;
      if (k < DEMO.length) type(DEMO.slice(0, k + 1), true);
      else if (k === DEMO.length + hold) type("", true);
    },
    170,
    reduced || !autoplay,
  );

  return (
    <>
      <style>{css}</style>
      <div
        className="pws"
        ref={root}
        data-locked={locked}
        style={{ "--pws-tone": tone } as CSSProperties}
        onPointerEnter={() => {
          // someone arrived mid-demo: hand them an empty field
          if (!demo.current) return;
          demo.current = false;
          setValue("");
        }}
      >
        <div className="pws-lock" data-nudge={nudge === 0 ? undefined : nudge % 2 ? "a" : "b"} aria-hidden>
          <svg className="pws-shackle" width="80" height="64" viewBox="0 0 80 64" fill="none">
            <path d="M22 46V26a18 18 0 0 1 36 0v38" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
          </svg>
          <span className="pws-body">
            {rules.map((r, i) => (
              <span key={r.key} className="pws-slot" data-on={r.ok} style={{ "--i": i } as CSSProperties}>
                <span className="pws-pin" />
              </span>
            ))}
          </span>
        </div>

        <div className="pws-field">
          <label className="pws-sr" htmlFor={id}>
            {placeholder}
          </label>
          <input
            id={id}
            className="pws-input"
            type={shown ? "text" : "password"}
            value={value}
            placeholder={placeholder}
            autoComplete="new-password"
            spellCheck={false}
            aria-describedby={`${id}-rules`}
            onChange={(e) => {
              demo.current = false;
              type(e.target.value);
            }}
          />
          <span className="pws-word" aria-hidden>
            <span className="pws-word-strip" style={{ transform: `translateY(${-word * 20}px)` }}>
              {WORDS.map((w) => (
                <span key={w || "none"}>{w}</span>
              ))}
            </span>
          </span>
          <button type="button" className="pws-eye" aria-label={shown ? "Hide password" : "Show password"} aria-pressed={shown} onClick={() => setShown((s) => !s)}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
              <circle cx="12" cy="12" r="2.8" />
              <path className="pws-slash" data-on={!shown} d="M4 4l16 16" />
            </svg>
          </button>
        </div>

        <ul className="pws-rules" id={`${id}-rules`}>
          {rules.map((r) => (
            <li key={r.key} className="pws-rule" data-on={r.ok}>
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
                <circle className="pws-dot" cx="6" cy="6" r="2" fill="currentColor" />
                <path className="pws-check" d="M2.2 6.4l2.5 2.5 5-5.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span aria-hidden>{r.short}</span>
              <span className="pws-sr">
                {r.label}: {r.ok ? "met" : "not yet"}
              </span>
            </li>
          ))}
        </ul>
        <span className="pws-sr" aria-live="polite">
          {WORDS[word] ? `Strength: ${WORDS[word]}` : ""}
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------------ hooks */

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

/* Plays the component for itself while nobody is using it: `step(n)` runs
   every `every` ms, stops the moment a pointer or focus arrives, and starts
   again a little after they leave. Delete the call to switch it off. */
function useSelfPlay(root: RefObject<HTMLElement | null>, step: (n: number) => void, every: number, off: boolean) {
  const fn = useRef(step);
  useEffect(() => {
    fn.current = step;
  });
  useEffect(() => {
    const el = root.current;
    if (!el || off) return;
    let n = 0;
    let busy = false;
    let seen = true;
    let timer = window.setTimeout(function tick() {
      if (!busy && seen) fn.current(n++);
      timer = window.setTimeout(tick, every);
    }, 1200);
    const stop = () => {
      busy = true;
    };
    const go = () => {
      busy = false;
    };
    el.addEventListener("pointerenter", stop);
    el.addEventListener("pointerdown", stop);
    el.addEventListener("pointerleave", go);
    el.addEventListener("focusin", stop);
    el.addEventListener("focusout", go);
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(([e]) => (seen = e.isIntersecting)) : null;
    io?.observe(el);
    return () => {
      window.clearTimeout(timer);
      el.removeEventListener("pointerenter", stop);
      el.removeEventListener("pointerdown", stop);
      el.removeEventListener("pointerleave", go);
      el.removeEventListener("focusin", stop);
      el.removeEventListener("focusout", go);
      io?.disconnect();
    };
  }, [root, every, off]);
}

type Tone = { to?: number; dur?: number; type?: OscillatorType; gain?: number; delay?: number };

/* A tiny synthesized tick. Silent before the page has had a user gesture,
   when `sound` is false and under <html data-cd-mute="1">. */
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      ctx.current?.close().catch(() => undefined);
      ctx.current = null;
    },
    [],
  );
  return useCallback(
    (freq: number, o: Tone = {}) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const act = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (act && !act.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try {
        const c = ctx.current ?? (ctx.current = new AC());
        if (c.state === "suspended") void c.resume();
        const t = c.currentTime + (o.delay ?? 0);
        const dur = Math.min(0.06, o.dur ?? 0.04);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, o.gain ?? 0.04), t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        const osc = c.createOscillator();
        osc.type = o.type ?? "sine";
        osc.frequency.setValueAtTime(freq, t);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}

/* -------------------------------------------------------------------- css */

const css = `
.pws {
  --pws-ink: #17181a;
  --pws-soft: #8a8987;
  --pws-spring: cubic-bezier(.3,1.5,.5,1);
  position: relative; display: flex; flex-direction: column; align-items: center;
  width: 304px; max-width: 100%;
  font-family: inherit; color: var(--pws-ink);
  -webkit-font-smoothing: antialiased;
}

/* ------------------------------------------------------------- the lock */
.pws-lock { position: relative; width: 80px; height: 96px; transform-origin: 50% 100%; }
/* every key nudges it (two names, so it restarts) */
.pws-lock[data-nudge="a"] { animation: pws-nudge-a 260ms var(--pws-spring); }
.pws-lock[data-nudge="b"] { animation: pws-nudge-b 260ms var(--pws-spring); }
@keyframes pws-nudge-a { 0% { transform: translateY(2px) scale(1.02, .975); } 100% { transform: none; } }
@keyframes pws-nudge-b { 0% { transform: translateY(2px) scale(1.02, .975); } 100% { transform: none; } }

/* open: lifted, its short leg clear of the body. shut: dropped home */
.pws-shackle {
  position: absolute; left: 0; top: 0; display: block; color: #a9a9a7;
  transform: translateY(-13px) rotate(5deg); transform-origin: 58px 60px;
  transition: transform 420ms var(--pws-spring), color 300ms ease;
}
.pws[data-locked="true"] .pws-shackle { transform: translateY(1px); color: #8d8d8b; transition: transform 380ms cubic-bezier(.35,1.9,.5,1) 120ms, color 300ms ease; }

.pws-body {
  position: absolute; left: 0; right: 0; top: 38px; height: 58px;
  display: flex; align-items: center; justify-content: center; gap: 8px;
  border-radius: 17px; background: #cfcfcd; overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35), inset 0 -2px 0 rgba(0,0,0,.05);
  transition: background-color 260ms ease 160ms;
}
.pws[data-locked="true"] .pws-body { background: var(--pws-tone); animation: pws-clunk 520ms var(--pws-spring) 150ms; box-shadow: inset 0 1px 0 rgba(255,255,255,.14); }
@keyframes pws-clunk { 0% { transform: none; } 22% { transform: translateY(4px) scale(1.04, .94); } 100% { transform: none; } }

/* the pins: a stub at rest, sprung to the top of its slot when the rule is met */
.pws-slot { position: relative; width: 8px; height: 30px; border-radius: 4px; background: rgba(23,24,26,.13); overflow: hidden; transition: background-color 260ms ease 160ms; }
.pws[data-locked="true"] .pws-slot { background: rgba(255,255,255,.18); }
.pws-pin {
  position: absolute; inset: 0; border-radius: 4px; background: #fff;
  transform: translateY(72%);
  transition: transform 200ms cubic-bezier(.5,0,.8,.4);
}
.pws-slot[data-on="true"] .pws-pin { transform: none; transition: transform 460ms cubic-bezier(.3,1.9,.5,1); }

/* ------------------------------------------------------------ the field */
.pws-field {
  display: flex; align-items: center; width: 100%; height: 54px; margin-top: 20px; padding: 0 6px 0 20px; box-sizing: border-box;
  border-radius: 27px; background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.04);
  transition: box-shadow 180ms ease;
}
.pws-field:focus-within { box-shadow: 0 0 0 1.5px var(--pws-tone), 0 1px 2px rgba(0,0,0,.04); }
.pws-input {
  flex: 1 1 0; min-width: 0; height: 100%; margin: 0; padding: 0; border: 0; outline: 0; background: none;
  font: inherit; font-size: 16px; font-weight: 500; letter-spacing: .02em; color: var(--pws-ink);
}
.pws-input::placeholder { font-weight: 400; letter-spacing: 0; color: #a3a3a1; }
.pws-input[type="password"]:not(:placeholder-shown) { letter-spacing: .16em; }

/* the verdict: one word, rolled in from below */
.pws-word { flex: none; height: 20px; overflow: hidden; margin: 0 4px 0 8px; font-size: 13px; font-weight: 500; line-height: 20px; color: var(--pws-soft); text-align: right; }
.pws[data-locked="true"] .pws-word { color: var(--pws-ink); }
.pws-word-strip { display: flex; flex-direction: column; transition: transform 460ms var(--pws-spring); }
.pws-word-strip > span { display: block; height: 20px; }

.pws-eye {
  flex: none; display: grid; place-items: center; width: 42px; height: 42px; margin: 0; padding: 0; border: 0; border-radius: 50%;
  background: none; color: var(--pws-soft); cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease, transform 260ms var(--pws-spring);
  -webkit-tap-highlight-color: transparent;
}
.pws-eye:hover { background: #f1f1f1; color: var(--pws-ink); }
.pws-eye:active { transform: scale(.9); transition-duration: 80ms; }
.pws-eye:focus-visible { outline: 2px solid var(--pws-tone); outline-offset: -2px; }
.pws-slash { stroke-dasharray: 23; stroke-dashoffset: 23; transition: stroke-dashoffset 240ms ease; }
.pws-slash[data-on="true"] { stroke-dashoffset: 0; }

/* ------------------------------------------------------------ the rules */
.pws-rules { display: flex; justify-content: center; gap: 14px; margin: 14px 0 0; padding: 0; list-style: none; }
.pws-rule { display: inline-flex; align-items: center; gap: 4px; font-size: 12.5px; font-weight: 500; line-height: 16px; color: var(--pws-soft); white-space: nowrap; transition: color 200ms ease; }
.pws-rule[data-on="true"] { color: var(--pws-ink); }
.pws-dot { transform-origin: 6px 6px; transition: transform 200ms ease, opacity 200ms ease; opacity: .55; }
.pws-rule[data-on="true"] .pws-dot { transform: scale(0); opacity: 0; }
.pws-check { stroke-dasharray: 12; stroke-dashoffset: 12; transition: stroke-dashoffset 160ms ease; }
.pws-rule[data-on="true"] .pws-check { stroke-dashoffset: 0; transition: stroke-dashoffset 300ms cubic-bezier(.3,1,.4,1) 80ms; }

.pws-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .pws-lock, .pws[data-locked="true"] .pws-body { animation: none !important; }
  .pws-shackle, .pws-pin, .pws-word-strip, .pws-body, .pws-slot, .pws-check, .pws-dot, .pws-slash, .pws-eye { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
