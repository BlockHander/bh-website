"use client";
// Construct Design · promo-code. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=promo-code

/**
 * PROMO CODE
 *
 * A total and one field. Type a code and press Apply: a good code is torn
 * out of the field as a ticket, flies up in an arc and lands beside the
 * total, and the total takes the hit: it dips, the old price is struck with
 * a pen stroke and the new one rolls in digit by digit from the cents.
 * A code that doesn't work makes the field shake its head and says why
 * ("expired" reads differently from "not a code"). Tear the ticket off with
 * its × and everything rolls back.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. In your
 * product, replace `find()` with a call to your server.
 *
 *   <PromoCode subtotal={112} shipping={6} codes={[{ code: "WELCOME15", percent: 15 }]} />
 *
 * Props
 *   subtotal  the cart before shipping                        112
 *   shipping  shipping cost                                   6
 *   codes     { code, percent?, amount?, freeShipping?, expired? }[]
 *             what the field accepts                          WELCOME15, FREESHIP, SUMMER10 (expired)
 *   hint      a code offered under the field, or "" for none  "WELCOME15"
 *   currency  prefix for money                                "€"
 *   accent    the Apply button and the ticket                 "#17181a"
 *   autoplay  types and applies a code by itself while nobody is touching it   true
 *   onApply   called with the code that was applied, or null when it is removed
 *   sound     a two-note chime on success, a low buzz on a miss
 *             (silent under <html data-cd-mute="1">)          true
 *
 * Keyboard: type, then Enter (or Tab to Apply). Tab to the ticket's × to
 * remove it. Reduced motion: no flight and no shake (the message still says
 * it), the total swaps instead of rolling.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type RefObject } from "react";

type Code = { code: string; percent?: number; amount?: number; freeShipping?: boolean; expired?: boolean };

type Props = {
  subtotal?: number;
  shipping?: number;
  codes?: Code[];
  hint?: string;
  currency?: string;
  accent?: string;
  autoplay?: boolean;
  onApply?: (code: string | null) => void;
  sound?: boolean;
};

const DEFAULT_CODES: Code[] = [
  { code: "WELCOME15", percent: 15 },
  { code: "FREESHIP", freeShipping: true },
  { code: "SUMMER10", percent: 10, expired: true },
];

const money = (n: number) => n.toFixed(2);

export default function PromoCode({ subtotal = 112, shipping = 6, codes = DEFAULT_CODES, hint = "WELCOME15", currency = "€", accent = "#17181a", autoplay = true, onApply, sound = true }: Props) {
  const reduced = useReducedMotion();
  const play = useSound(sound);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState("");
  const [applied, setApplied] = useState<Code | null>(null);
  const [message, setMessage] = useState("");
  const [shake, setShake] = useState(0);
  const [hit, setHit] = useState(0);
  const demo = useRef(false);

  const find = (raw: string) => codes.find((c) => c.code.toUpperCase() === raw.trim().toUpperCase());
  const off = (c: Code | null) => (!c ? 0 : c.freeShipping ? shipping : c.amount ?? Math.round(subtotal * (c.percent ?? 0)) / 100);
  const full = subtotal + shipping;
  const total = Math.max(0, full - off(applied));

  const apply = (raw: string, quiet = false) => {
    const c = find(raw);
    if (!raw.trim()) return;
    if (!c || c.expired) {
      setMessage(c ? `${c.code} ended last month` : "We don't know that code");
      setShake((n) => n + 1);
      if (!quiet) {
        play(150, { dur: 0.06, type: "square", gain: 0.03 });
        play(120, { dur: 0.06, type: "square", gain: 0.03, delay: 0.09 });
      }
      return;
    }
    setApplied(c);
    setValue("");
    setMessage("");
    setHit((n) => n + 1);
    if (!quiet) {
      onApply?.(c.code);
      play(2200, { dur: 0.02, type: "square", gain: 0.02 }); // the tear
      play(660, { dur: 0.05, type: "sine", gain: 0.05, delay: 0.3 });
      play(990, { dur: 0.06, type: "sine", gain: 0.05, delay: 0.38 });
    }
  };
  const remove = (quiet = false) => {
    setApplied(null);
    setHit((n) => n + 1);
    if (quiet) return;
    onApply?.(null);
    play(520, { to: 300, dur: 0.06, type: "sine", gain: 0.04 });
  };

  // Idle: a ghost types a good code, applies it, tears it off, then tries a
  // dead one. Built once as a strip of frames; the hook plays one per beat.
  const good = codes.find((c) => !c.expired)?.code ?? "";
  const bad = codes.find((c) => c.expired)?.code ?? "";
  useSelfPlay(
    root,
    (n) => {
      const frames: (() => void)[] = [];
      const type = (word: string) => {
        for (let i = 1; i <= word.length; i++) frames.push(() => setValue(word.slice(0, i)));
      };
      const wait = (k: number) => {
        for (let i = 0; i < k; i++) frames.push(() => undefined);
      };
      type(good);
      wait(3);
      frames.push(() => apply(good, true));
      wait(18);
      frames.push(() => remove(true));
      wait(7);
      if (bad) {
        type(bad);
        wait(3);
        frames.push(() => apply(bad, true));
        wait(12);
        frames.push(() => {
          setValue("");
          setMessage("");
        });
        wait(6);
      }
      demo.current = true;
      frames[n % frames.length]();
    },
    130,
    reduced || !autoplay || !good,
  );

  const submit = (e: FormEvent) => {
    e.preventDefault();
    apply(value);
  };

  return (
    <>
      <style>{css}</style>
      <div
        className="prc"
        ref={root}
        style={{ "--prc-accent": accent } as CSSProperties}
        onPointerEnter={() => {
          // someone arrived mid-demo: hand them a clean field
          if (!demo.current) return;
          demo.current = false;
          setValue("");
          setMessage("");
          setApplied(null);
        }}
      >
        <div className="prc-head">
          <span className="prc-label">Total</span>
          <span className="prc-was" data-on={!!applied} aria-hidden={!applied}>
            {currency}
            {money(full)}
          </span>
        </div>

        <div className="prc-total" data-hit={hit === 0 ? undefined : hit % 2 ? "a" : "b"} aria-live="polite" aria-label={`Total ${currency}${money(total)}`}>
          <span className="prc-cur" aria-hidden>
            {currency}
          </span>
          <Roll value={money(total)} />
        </div>

        <div className="prc-dock">
          <span className="prc-sum" data-on={!applied}>
            {currency}
            {money(subtotal)} + {currency}
            {money(shipping)} shipping
          </span>
          {applied && (
            <span className="prc-ticket" key={applied.code}>
              <span className="prc-ticket-code">{applied.code}</span>
              <span className="prc-ticket-off">
                −{currency}
                {money(off(applied))}
              </span>
              <button type="button" className="prc-x" aria-label={`Remove ${applied.code}`} onClick={() => remove()}>
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden>
                  <path d="M2 2l6 6M8 2l-6 6" />
                </svg>
              </button>
            </span>
          )}
        </div>

        <form className="prc-field" data-shake={shake === 0 ? undefined : shake % 2 ? "a" : "b"} data-bad={!!message} onSubmit={submit}>
          <label className="prc-sr" htmlFor={id}>
            Promo code
          </label>
          <input
            id={id}
            className="prc-input"
            value={value}
            placeholder="Promo code"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            aria-invalid={!!message}
            aria-describedby={`${id}-msg`}
            onChange={(e) => {
              demo.current = false;
              setValue(e.target.value.toUpperCase());
              setMessage("");
            }}
          />
          <button type="submit" className="prc-apply" disabled={!value.trim()}>
            Apply
          </button>
        </form>

        <p className="prc-msg" id={`${id}-msg`} role="status" data-bad={!!message}>
          {message ? (
            <span key={message}>{message}</span>
          ) : hint && !applied ? (
            <span key="hint">
              Try{" "}
              <button
                type="button"
                className="prc-hint"
                onClick={() => {
                  demo.current = false;
                  setValue(hint);
                }}
              >
                {hint}
              </button>
            </span>
          ) : (
            <span key="ok">{applied ? "Code applied to this order" : " "}</span>
          )}
        </p>
      </div>
    </>
  );
}

/* A number that rolls: every digit is a strip of 0–9 slid into place, keyed
   from the right so the cents land first and the columns stay lined up. */
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="prc-roll" aria-hidden>
      {chars.map((ch, i) => {
        const k = chars.length - i;
        if (!/\d/.test(ch)) return <span key={`s${k}${ch}`}>{ch}</span>;
        return (
          <span key={k} className="prc-reel">
            <span className="prc-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)`, transitionDelay: `${120 + (k - 1) * 50}ms` }}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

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
.prc {
  --prc-ink: #17181a;
  --prc-soft: #737270;
  --prc-red: #d93025;
  position: relative; display: flex; flex-direction: column; align-items: center;
  width: 312px; max-width: 100%;
  font-family: inherit; color: var(--prc-ink);
  -webkit-font-smoothing: antialiased;
}
.prc-head { display: flex; align-items: baseline; gap: 8px; font-size: 13px; line-height: 18px; }
.prc-label { font-weight: 500; color: var(--prc-soft); }
/* the old total, struck by a pen stroke */
.prc-was {
  position: relative; color: var(--prc-soft); font-variant-numeric: tabular-nums;
  max-width: 0; opacity: 0; overflow: hidden; white-space: nowrap;
  transition: max-width 220ms ease, opacity 160ms ease;
}
.prc-was::after {
  content: ""; position: absolute; left: -1px; right: -1px; top: 52%; height: 1.5px; border-radius: 1px;
  background: var(--prc-ink); transform: scaleX(0); transform-origin: 0 50%;
}
.prc-was[data-on="true"] { max-width: 90px; opacity: 1; transition: max-width 360ms cubic-bezier(.3,1.3,.5,1) 240ms, opacity 240ms ease 240ms; }
.prc-was[data-on="true"]::after { transform: none; transition: transform 300ms cubic-bezier(.6,0,.3,1) 520ms; }

.prc-total {
  display: flex; align-items: flex-start; margin-top: 2px;
  font-variant-numeric: tabular-nums; transform-origin: 50% 100%;
}
/* the hit: it dips when the ticket lands (two names, so it restarts) */
.prc-total[data-hit="a"] { animation: prc-hit-a 620ms cubic-bezier(.3,1.4,.5,1) 250ms; }
.prc-total[data-hit="b"] { animation: prc-hit-b 620ms cubic-bezier(.3,1.4,.5,1) 250ms; }
@keyframes prc-hit-a { 0% { transform: none; } 18% { transform: translateY(5px) scale(1.035, .93); } 100% { transform: none; } }
@keyframes prc-hit-b { 0% { transform: none; } 18% { transform: translateY(5px) scale(1.035, .93); } 100% { transform: none; } }
.prc-cur { margin: 9px 3px 0 0; font-size: 24px; font-weight: 500; line-height: 1; }
.prc-roll { display: inline-flex; font-size: 64px; font-weight: 500; letter-spacing: -.04em; line-height: 1; }
.prc-reel { display: inline-block; height: 1em; overflow: hidden; }
.prc-strip { display: flex; flex-direction: column; transition: transform 680ms cubic-bezier(.3,1.22,.4,1); will-change: transform; }
.prc-strip > span { display: block; height: 1em; line-height: 1; }

.prc-dock { position: relative; width: 100%; height: 32px; margin-top: 8px; display: flex; justify-content: center; align-items: center; }
.prc-sum {
  position: absolute; font-size: 13px; color: var(--prc-soft); white-space: nowrap; font-variant-numeric: tabular-nums;
  opacity: 0; transform: translateY(-6px); transition: opacity 140ms ease, transform 140ms ease;
}
.prc-sum[data-on="true"] { opacity: 1; transform: none; transition: opacity 260ms ease 120ms, transform 420ms cubic-bezier(.3,1.4,.5,1) 120ms; }

/* the ticket: torn out of the field below, it flies up and lands here */
.prc-ticket {
  position: relative; display: inline-flex; align-items: center; gap: 9px; height: 30px; padding: 0 6px 0 14px;
  border-radius: 8px; background: var(--prc-accent); color: #fff; white-space: nowrap;
  font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums;
  -webkit-mask: radial-gradient(circle 5px at 0 50%, transparent 4.5px, #000 5px), radial-gradient(circle 5px at 100% 50%, transparent 4.5px, #000 5px);
  -webkit-mask-composite: source-in; mask-composite: intersect;
          mask: radial-gradient(circle 5px at 0 50%, transparent 4.5px, #000 5px), radial-gradient(circle 5px at 100% 50%, transparent 4.5px, #000 5px);
          mask-composite: intersect;
  animation: prc-fly 620ms cubic-bezier(.3,1.35,.5,1) both;
}
@keyframes prc-fly {
  0%   { transform: translate(-74px, 62px) rotate(0deg) scale(.96); opacity: 0; }
  12%  { opacity: 1; }
  45%  { transform: translate(-22px, -8px) rotate(-7deg) scale(1.06); }
  100% { transform: none; }
}
.prc-ticket-code { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11.5px; letter-spacing: .06em; padding-right: 9px; border-right: 1px dashed rgba(255,255,255,.38); line-height: 30px; }
.prc-ticket-off { color: #8ff0b4; }
.prc-x {
  display: grid; place-items: center; width: 20px; height: 20px; margin: 0 0 0 -2px; padding: 0; border: 0; border-radius: 50%;
  background: rgba(255,255,255,.14); color: #fff; cursor: pointer; transition: background-color 140ms ease, transform 200ms cubic-bezier(.3,1.5,.5,1);
}
.prc-x:hover { background: rgba(255,255,255,.26); }
.prc-x:active { transform: scale(.86); }
.prc-x:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }

.prc-field {
  position: relative; display: flex; align-items: center; width: 100%; height: 54px; margin: 16px 0 0; padding: 0 5px 0 20px; box-sizing: border-box;
  border-radius: 27px; background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.04);
  transition: box-shadow 180ms ease;
}
.prc-field:focus-within { box-shadow: 0 0 0 1.5px var(--prc-accent), 0 1px 2px rgba(0,0,0,.04); }
.prc-field[data-bad="true"] { box-shadow: 0 0 0 1.5px var(--prc-red), 0 1px 2px rgba(0,0,0,.04); }
/* a miss shakes its head: two copies of the keyframes, so it restarts every time */
.prc-field[data-shake="a"] { animation: prc-no-a 440ms cubic-bezier(.3,.6,.4,1); }
.prc-field[data-shake="b"] { animation: prc-no-b 440ms cubic-bezier(.3,.6,.4,1); }
@keyframes prc-no-a { 15% { transform: translateX(-9px) rotate(-.6deg); } 38% { transform: translateX(8px) rotate(.5deg); } 60% { transform: translateX(-5px); } 80% { transform: translateX(3px); } }
@keyframes prc-no-b { 15% { transform: translateX(-9px) rotate(-.6deg); } 38% { transform: translateX(8px) rotate(.5deg); } 60% { transform: translateX(-5px); } 80% { transform: translateX(3px); } }
.prc-input {
  flex: 1 1 0; min-width: 0; height: 100%; margin: 0; padding: 0; border: 0; outline: 0; background: none;
  font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 15px; font-weight: 500; letter-spacing: .08em; color: var(--prc-ink);
  text-transform: uppercase;
}
.prc-input::placeholder { font-family: inherit; letter-spacing: 0; text-transform: none; font-weight: 400; color: #a3a3a1; }
.prc-apply {
  flex: none; height: 44px; margin: 0; padding: 0 20px; border: 0; border-radius: 22px;
  background: var(--prc-accent); color: #fff; cursor: pointer;
  font: inherit; font-size: 14px; font-weight: 500;
  transition: transform 260ms cubic-bezier(.3,1.5,.5,1), opacity 180ms ease;
  -webkit-tap-highlight-color: transparent;
}
.prc-apply:disabled { opacity: .32; cursor: default; }
.prc-apply:not(:disabled):active { transform: scale(.94); transition-duration: 80ms; }
.prc-apply:focus-visible { outline: 2px solid var(--prc-accent); outline-offset: 2px; }

.prc-msg { margin: 10px 0 0; height: 18px; font-size: 12.5px; line-height: 18px; color: var(--prc-soft); white-space: nowrap; }
.prc-msg[data-bad="true"] { color: var(--prc-red); }
.prc-msg > span { display: inline-block; animation: prc-in 320ms cubic-bezier(.3,1.4,.5,1); }
@keyframes prc-in { from { opacity: 0; transform: translateY(5px); } }
.prc-hint {
  margin: 0; padding: 0; border: 0; background: none; cursor: pointer; color: var(--prc-ink);
  font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11.5px; letter-spacing: .05em;
  text-decoration: underline; text-decoration-color: rgba(23,24,26,.3); text-underline-offset: 3px;
}
.prc-hint:focus-visible { outline: 2px solid var(--prc-ink); outline-offset: 2px; border-radius: 3px; }
.prc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .prc-ticket, .prc-total, .prc-field, .prc-msg > span { animation: none !important; }
  .prc-strip, .prc-was, .prc-was::after, .prc-sum { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
