"use client";
// Construct Design · waitlist-box. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=waitlist-box

/**
 * WAITLIST BOX
 *
 * A square white box with one line of small mono type: JOIN WAITLIST →. Press
 * it and the same box stretches open into an email field in place, with the
 * arrow as its send key. A wrong address shakes the box and says so under it;
 * a good one closes the box around YOU'RE IN · Nº 2,418, and the count under
 * the box goes up by one. Left alone, it shows itself off now and then: it
 * opens, types an address (one typo first), sends, confirms and closes, all
 * without sound or focus.
 *
 * One file, React only.
 *
 *   <WaitlistBox onJoin={(email) => fetch("/api/waitlist", { method: "POST", body: email })} />
 *
 * Props
 *   label      the closed box                                 "Join waitlist"
 *   place      the queue number the next sign-up gets          2418
 *   note       the line under the box ({n} = people on the list) "{n} on the list"
 *   tone       the box colour                                  "#ffffff"
 *   onJoin     called with the email when a good one is sent
 *   autoplay   plays the sign-up by itself while idle; any touch
 *              stops it and holds it off for 6 s               true
 *   sound      a click on open, two notes on success           true
 *
 * The confirmation resets itself after 2 s so the next visitor can try it
 * (remove the timeout in `done` to keep it).
 * Keyboard: Tab to the box, Enter opens it and focuses the field, Enter sends,
 * Escape closes. Reduced motion: no stretch or shake, nothing plays by itself.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type KeyboardEvent } from "react";

type Props = {
  label?: string;
  place?: number;
  note?: string;
  tone?: string;
  onJoin?: (email: string) => void;
  autoplay?: boolean;
  sound?: boolean;
};
type State = "idle" | "open" | "bad" | "done";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const DEMO = ["mara.holt@studio", "mara.holt@studio.co"]; // the typo, then the real one

type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.04, 0.06);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(g);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const Arrow = () => (
  <svg className="wlb-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M1.5 6h8.2M6.6 2.6 10 6 6.6 9.4" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="square" />
  </svg>
);

export default function WaitlistBox({ label = "Join waitlist", place = 2418, note = "{n} on the list", tone = "#ffffff", onJoin, autoplay = true, sound = true }: Props) {
  const [state, setState] = useState<State>("idle");
  const [email, setEmail] = useState("");
  const [count, setCount] = useState(place - 1); // people already on the list
  const [joined, setJoined] = useState(place);
  const blip = useBlip(sound);
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<number[]>([]);
  const lastTouch = useRef(-1e9);
  const demoing = useRef(false);
  const focusNext = useRef(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const done = useCallback(
    (v: string, user: boolean) => {
      if (user) onJoin?.(v);
      setJoined(count + 1);
      if (user) setCount((c) => c + 1); // the demo never adds itself to the count
      setState("done");
      if (user) {
        blip({ f: 880, d: 0.05, g: 0.03 });
        blip({ f: 1320, d: 0.06, g: 0.028, at: 0.07 });
      }
      // demo reset: back to the closed box after 2 s
      later(2000, () => {
        setState("idle");
        setEmail("");
      });
    },
    [blip, count, onJoin],
  );

  /* any real touch: stop the demo where it is and hold it off for 6 s */
  const take = () => {
    lastTouch.current = performance.now();
    if (demoing.current) {
      demoing.current = false;
      clear();
      setEmail("");
    }
  };
  const open = () => {
    take();
    focusNext.current = true;
    setState("open");
    blip({ f: 900, to: 1300, d: 0.035, g: 0.025 });
  };
  const send = (e: FormEvent) => {
    e.preventDefault();
    take();
    const v = email.trim();
    if (!EMAIL.test(v)) {
      setState("bad");
      blip({ f: 220, to: 170, d: 0.06, g: 0.03, type: "triangle" });
      inputRef.current?.focus();
      return;
    }
    done(v, true);
  };
  const onKey = (e: KeyboardEvent<HTMLFormElement>) => {
    if (e.key === "Escape" && state !== "idle") {
      take();
      setState("idle");
      setEmail("");
      focusNext.current = false;
      requestAnimationFrame(() => openRef.current?.focus());
    }
  };

  useEffect(() => {
    if ((state === "open" || state === "bad") && focusNext.current) {
      focusNext.current = false;
      inputRef.current?.focus();
    }
  }, [state]);

  /* self-play: open, type a typo, send, get told, fix it, send, confirm. Silent, no focus. */
  const play = useRef<() => void>(() => {});
  play.current = () => {
    if (state !== "idle" || performance.now() - lastTouch.current < 6000) return;
    demoing.current = true;
    const live = () => demoing.current;
    setState("open");
    let at = 520;
    const typeTo = (from: string, to: string) => {
      for (let i = from.length + 1; i <= to.length; i++) {
        const s = to.slice(0, i);
        later(at, () => live() && setEmail(s));
        at += 62 + ((i * 37) % 40);
      }
    };
    typeTo("", DEMO[0]);
    at += 380;
    later(at, () => live() && setState("bad"));
    at += 900;
    later(at, () => live() && setState("open"));
    typeTo(DEMO[0], DEMO[1]);
    at += 420;
    later(at, () => {
      if (!live()) return;
      demoing.current = false;
      done(DEMO[1], false);
    });
  };
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !autoplay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    let loop = 0;
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(root);
    const first = window.setTimeout(() => seen && play.current(), 1400);
    loop = window.setInterval(() => {
      if (seen && !document.hidden) play.current();
    }, 9000);
    return () => {
      io.disconnect();
      window.clearTimeout(first);
      window.clearInterval(loop);
      clear();
    };
  }, [autoplay]);

  const isOpen = state === "open" || state === "bad";
  const line = note.replace("{n}", count.toLocaleString("en-US"));

  return (
    <div ref={rootRef} className="wlb-root" style={{ "--wlb-box": tone } as CSSProperties} onPointerDown={take}>
      <style>{css}</style>
      <form className="wlb-box" data-state={state} onSubmit={send} onKeyDown={onKey} noValidate>
        {isOpen ? (
          <>
            <label className="wlb-sr" htmlFor={`${uid}-e`}>
              Email
            </label>
            <input
              ref={inputRef}
              id={`${uid}-e`}
              className="wlb-input"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="YOUR EMAIL"
              value={email}
              aria-invalid={state === "bad" || undefined}
              aria-describedby={state === "bad" ? `${uid}-x` : undefined}
              onFocus={take}
              onChange={(e) => {
                take();
                setEmail(e.target.value);
                if (state === "bad") setState("open");
              }}
            />
            <button className="wlb-send" type="submit" aria-label="Join the waitlist">
              <Arrow />
            </button>
          </>
        ) : state === "done" ? (
          <span className="wlb-done" role="status">
            YOU&apos;RE IN · Nº {joined.toLocaleString("en-US")}
          </span>
        ) : (
          <button ref={openRef} className="wlb-open" type="button" onClick={open}>
            {label} <Arrow />
          </button>
        )}
      </form>
      <p className="wlb-note" aria-live="polite">
        {state === "bad" ? (
          <span id={`${uid}-x`} className="wlb-err">
            Check the address
          </span>
        ) : (
          line
        )}
      </p>
    </div>
  );
}

const css = `
.wlb-root {
  --wlb-mono: ui-monospace, "SF Mono", Menlo, monospace;
  display: flex; flex-direction: column; align-items: center; gap: 12px;
  font-family: var(--wlb-mono); -webkit-font-smoothing: antialiased;
}
.wlb-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }
.wlb-box {
  position: relative; display: flex; align-items: center; margin: 0;
  height: 46px; width: 178px; background: var(--wlb-box); color: #111; border-radius: 2px;
  font-size: 11px; letter-spacing: .03em; text-transform: uppercase;
  box-shadow: 0 1px 0 rgba(0,0,0,.06), 0 14px 34px -16px rgba(0,0,0,.45);
  transition: width .44s cubic-bezier(.3,1.25,.5,1);
}
.wlb-box[data-state="open"], .wlb-box[data-state="bad"] { width: 318px; }
.wlb-box[data-state="done"] { width: 236px; }
.wlb-box[data-state="bad"] { animation: wlb-shake .34s cubic-bezier(.36,.07,.19,.97); }
.wlb-open, .wlb-send {
  appearance: none; border: 0; background: none; color: inherit; font: inherit; letter-spacing: inherit; text-transform: inherit; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; height: 100%;
}
.wlb-open { width: 100%; padding: 0 16px; white-space: nowrap; }
.wlb-open:active, .wlb-send:active { transform: scale(.96); }
.wlb-arrow { width: 12px; height: 12px; flex: none; transition: transform .2s ease; }
.wlb-open:hover .wlb-arrow, .wlb-send:hover .wlb-arrow { transform: translateX(2px); }
.wlb-input {
  flex: 1; min-width: 0; height: 100%; border: 0; outline: 0; background: transparent; color: #111;
  font: inherit; letter-spacing: inherit; text-transform: none; padding: 0 0 0 16px;
  animation: wlb-in .3s ease both .1s;
}
.wlb-input::placeholder { color: #8b8b8b; text-transform: uppercase; }
.wlb-input[aria-invalid] { color: #c4161c; }
.wlb-send { width: 46px; flex: none; border-left: 1px solid rgba(0,0,0,.1); animation: wlb-in .3s ease both .14s; }
.wlb-done { width: 100%; text-align: center; white-space: nowrap; padding: 0 14px; animation: wlb-in .32s ease both; }
.wlb-box:focus-within { outline: 1.5px solid currentColor; outline-offset: 3px; }
.wlb-root:has(.wlb-open:focus-visible) .wlb-box, .wlb-root:has(.wlb-send:focus-visible) .wlb-box { outline: 1.5px solid #fff; outline-offset: 3px; }
.wlb-box:focus-within { outline-color: rgba(255,255,255,.9); }
.wlb-open:focus-visible, .wlb-send:focus-visible { outline: none; background: rgba(0,0,0,.06); }
.wlb-note { margin: 0; min-height: 1.3em; font-size: 10px; letter-spacing: .04em; text-transform: uppercase; opacity: .9; font-variant-numeric: tabular-nums; }
.wlb-err { animation: wlb-in .25s ease both; }
@keyframes wlb-in { from { opacity: 0; } }
@keyframes wlb-shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-6px); } 45% { transform: translateX(5px); } 70% { transform: translateX(-2px); } }
@media (prefers-reduced-motion: reduce) {
  .wlb-box { transition: none; }
  .wlb-box[data-state="bad"], .wlb-input, .wlb-send, .wlb-done, .wlb-err { animation: none; }
}
`;
