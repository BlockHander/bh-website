"use client";
// Construct Design · plan-picker. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=plan-picker

/**
 * PLAN PICKER
 *
 * Three plans as three pillars: the dearer the plan, the taller it stands.
 * Press one and ink pours up from its foot while the one you left drains
 * twice as fast. Switch to Yearly and the paid pillars drop to the lower
 * price with a bounce, their digits rolling, and the height they lost stays
 * behind as a dashed outline that says what you save. The button always
 * names the plan and the price you are about to pay.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PlanPicker defaultPlan="pro" onContinue={(plan, billing) => checkout(plan, billing)} />
 *
 * Props
 *   plans        { id, name, blurb, monthly, yearly }[]   (yearly = per month, billed yearly)
 *   defaultPlan  the id chosen at first                    "pro"
 *   billing      "monthly" | "yearly" to start on          "monthly"
 *   accent       the ink that fills the chosen pillar      "#17181a"
 *   currency     prefix for money                          "€"
 *   autoplay     picks plans by itself while nobody is touching it   true
 *   sound        a soft thump as the ink lands, a ratchet as prices roll
 *                (silent under <html data-cd-mute="1">)     true
 *   onContinue   called with (planId, billing)
 *
 * Keyboard: Tab to the plans; ←/→ (or ↑/↓) move between them like any radio
 * group; Tab again for the billing switch and the button.
 * Reduced motion: no pour, no bounce; colours and numbers swap in place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from "react";

type Plan = { id: string; name: string; blurb: string; monthly: number; yearly: number };
type Billing = "monthly" | "yearly";

type Props = {
  plans?: Plan[];
  defaultPlan?: string;
  billing?: Billing;
  accent?: string;
  currency?: string;
  autoplay?: boolean;
  sound?: boolean;
  onContinue?: (plan: string, billing: Billing) => void;
};

const DEFAULT_PLANS: Plan[] = [
  { id: "starter", name: "Starter", blurb: "1 project", monthly: 0, yearly: 0 },
  { id: "pro", name: "Pro", blurb: "10 editors", monthly: 18, yearly: 15 },
  { id: "team", name: "Team", blurb: "SSO and roles", monthly: 49, yearly: 39 },
];

const BASE = 98; // the shortest pillar, px
const RISE = 84; // what the dearest plan adds on top
const NOTCH = 26; // what a pillar gives back when it is billed yearly

export default function PlanPicker({
  plans = DEFAULT_PLANS,
  defaultPlan = "pro",
  billing: initialBilling = "monthly",
  accent = "#17181a",
  currency = "€",
  autoplay = true,
  sound = true,
  onContinue,
}: Props) {
  const reduced = useReducedMotion();
  const play = useSound(sound);
  const root = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState(defaultPlan);
  const [billing, setBilling] = useState<Billing>(initialBilling);
  const [sent, setSent] = useState(false);
  const pillars = useRef(new Map<string, HTMLButtonElement>());

  useEffect(() => setPlan(defaultPlan), [defaultPlan]);
  useEffect(() => setBilling(initialBilling), [initialBilling]);
  // a new `billing` after it opened: the idle demo waits a moment, so the switch stays where it was put
  const holdDemo = useRef(0);
  const shownBilling = useRef(initialBilling);
  useEffect(() => {
    if (shownBilling.current === initialBilling) return;
    shownBilling.current = initialBilling;
    holdDemo.current = performance.now() + 3000;
  }, [initialBilling]);

  const choose = (id: string, quiet = false) => {
    if (id === plan) return;
    setPlan(id);
    if (quiet) return;
    play(190, { to: 120, dur: 0.06, type: "sine", gain: 0.055 });
    play(1500, { dur: 0.02, type: "triangle", gain: 0.012, delay: 0.3 });
  };

  const switchBilling = (b: Billing, quiet = false) => {
    if (b === billing) return;
    setBilling(b);
    // a little ratchet while the digits roll
    if (!quiet) for (let i = 0; i < 4; i++) play(1700 - i * 120, { dur: 0.018, type: "square", gain: 0.012, delay: i * 0.055 });
  };

  // Idle: it picks for itself, silently, until a pointer or focus arrives.
  useSelfPlay(
    root,
    (n) => {
      if (performance.now() < holdDemo.current) return;
      const ids = plans.map((p) => p.id);
      const last = ids[ids.length - 1];
      const mid = ids[Math.min(1, ids.length - 1)];
      const steps: (() => void)[] = [() => choose(last, true), () => switchBilling("yearly", true), () => choose(mid, true), () => choose(ids[0], true), () => switchBilling("monthly", true), () => choose(mid, true)];
      steps[n % steps.length]();
    },
    1700,
    reduced || !autoplay,
  );

  const onPlanKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const i = plans.findIndex((p) => p.id === plan);
    let j = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") j = (i + 1) % plans.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") j = (i - 1 + plans.length) % plans.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = plans.length - 1;
    if (j < 0) return;
    e.preventDefault();
    choose(plans[j].id);
    pillars.current.get(plans[j].id)?.focus();
  };

  const top = Math.max(1, ...plans.map((p) => p.monthly));
  const cur = plans.find((p) => p.id === plan) ?? plans[0];
  const price = (p: Plan) => (billing === "yearly" ? p.yearly : p.monthly);
  const best = Math.max(0, ...plans.map((p) => (p.monthly > 0 ? Math.round((1 - p.yearly / p.monthly) * 100) : 0)));
  const cta = price(cur) === 0 ? `Start ${cur.name}, free` : `Continue · ${currency}${billing === "yearly" ? (cur.yearly * 12).toLocaleString("en-US") + "/yr" : cur.monthly + "/mo"}`;

  return (
    <>
      <style>{css}</style>
      <div className="plp" ref={root} style={{ "--plp-accent": accent } as CSSProperties}>
        <div className="plp-row" role="radiogroup" aria-label="Plan" onKeyDown={onPlanKey}>
          {plans.map((p) => {
            const on = p.id === plan;
            const full = Math.round(BASE + RISE * Math.pow(p.monthly / top, 0.62));
            const saves = p.yearly < p.monthly;
            const h = billing === "yearly" && saves ? full - NOTCH : full;
            return (
              <div key={p.id} className="plp-col" style={{ height: full }}>
                {saves && (
                  <span className="plp-ghost" data-on={billing === "yearly"} aria-hidden>
                    −{currency}
                    {(p.monthly - p.yearly) * 12} a year
                  </span>
                )}
                <button
                  type="button"
                  ref={(el) => {
                    if (el) pillars.current.set(p.id, el);
                    else pillars.current.delete(p.id);
                  }}
                  className="plp-pillar"
                  role="radio"
                  aria-checked={on}
                  aria-label={`${p.name}, ${currency}${price(p)} a month, ${p.blurb}`}
                  tabIndex={on ? 0 : -1}
                  data-on={on}
                  style={{ height: h }}
                  onClick={() => choose(p.id)}
                >
                  <span className="plp-ink" aria-hidden />
                  <span className="plp-price" aria-hidden>
                    <span className="plp-cur">{currency}</span>
                    <Roll value={String(price(p))} />
                    <span className="plp-per">/mo</span>
                  </span>
                  <span className="plp-foot" aria-hidden>
                    <span className="plp-name">{p.name}</span>
                    <span className="plp-blurb">{p.blurb}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>

        <div className="plp-bar">
          <div className="plp-bill" role="radiogroup" aria-label="Billing" data-b={billing}>
            <span className="plp-thumb" aria-hidden />
            {(["monthly", "yearly"] as Billing[]).map((b) => (
              <button
                key={b}
                type="button"
                role="radio"
                aria-checked={billing === b}
                tabIndex={billing === b ? 0 : -1}
                data-b={b}
                className="plp-bill-btn"
                onClick={() => switchBilling(b)}
                onKeyDown={(e) => {
                  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                  e.preventDefault();
                  const next: Billing = billing === "monthly" ? "yearly" : "monthly";
                  switchBilling(next);
                  (e.currentTarget.parentElement?.querySelector(`[data-b="${next}"]`) as HTMLElement | null)?.focus();
                }}
              >
                {b === "monthly" ? "Monthly" : "Yearly"}
                {b === "yearly" && best > 0 && <span className="plp-save">−{best}%</span>}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="plp-cta"
            data-sent={sent}
            onClick={() => {
              onContinue?.(cur.id, billing);
              play(660, { to: 990, dur: 0.05, type: "triangle", gain: 0.04 });
              setSent(true);
              // Demo: the button resets so the next visitor can press it too.
              window.setTimeout(() => setSent(false), 1700);
            }}
          >
            <span className="plp-cta-in" key={sent ? "sent" : cta}>
              {sent ? `${cur.name} it is` : cta}
            </span>
          </button>
        </div>
      </div>
    </>
  );
}

/* A number that rolls: every digit is a strip of 0–9 slid into place, keyed
   from the right so the columns line up as the number changes length. */
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="plp-roll">
      {chars.map((ch, i) => {
        const k = chars.length - i;
        if (!/\d/.test(ch)) return <span key={`s${k}${ch}`}>{ch}</span>;
        return (
          <span key={k} className="plp-reel">
            <span className="plp-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)`, transitionDelay: `${(k - 1) * 55}ms` }}>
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
.plp {
  --plp-ink: #17181a;
  --plp-soft: #737270;
  display: flex; flex-direction: column; gap: 14px;
  width: 340px; max-width: 100%;
  font-family: inherit; color: var(--plp-ink);
  -webkit-font-smoothing: antialiased;
}
.plp-row { display: flex; align-items: flex-end; gap: 8px; }
.plp-col { position: relative; flex: 1 1 0; min-width: 0; }

/* what a yearly plan gives back: the outline of the height it lost */
.plp-ghost {
  position: absolute; inset: 0 0 auto 0; height: ${NOTCH + 22}px;
  border: 1px dashed rgba(23,24,26,.24); border-bottom: 0;
  border-radius: 18px 18px 0 0;
  padding-top: 7px; text-align: center;
  font-size: 10.5px; font-weight: 500; letter-spacing: .01em; color: #0f8a4f;
  font-variant-numeric: tabular-nums; white-space: nowrap;
  opacity: 0; transition: opacity 160ms ease;
}
.plp-ghost[data-on="true"] { opacity: 1; transition: opacity 320ms ease 140ms; }

.plp-pillar {
  position: absolute; inset: auto 0 0 0;
  display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start;
  box-sizing: border-box; margin: 0; padding: 13px 13px 12px; border: 0;
  border-radius: 18px; overflow: hidden; isolation: isolate;
  background: #fff; color: var(--plp-ink);
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.04);
  font: inherit; text-align: left; cursor: pointer;
  transform-origin: 50% 100%;
  transition: height 620ms cubic-bezier(.3,1.5,.5,1), transform 380ms cubic-bezier(.3,1.5,.5,1), color 200ms ease;
  -webkit-tap-highlight-color: transparent; touch-action: manipulation;
}
.plp-pillar:active { transform: scale(1.025, .955); transition-duration: 620ms, 90ms, 200ms; }
.plp-pillar:focus-visible { outline: 2px solid var(--plp-accent); outline-offset: 3px; }
.plp-pillar[data-on="true"] { color: #fff; animation: plp-land 520ms cubic-bezier(.3,1.4,.5,1); }
@keyframes plp-land { 0% { transform: scale(1.03, .95); } 55% { transform: scale(.992, 1.022); } 100% { transform: none; } }

/* the ink: pours up from the foot, drains twice as fast */
.plp-ink {
  position: absolute; inset: 0 0 -24px 0; z-index: -1;
  background: var(--plp-accent);
  transform: translateY(101%);
  transition: transform 230ms cubic-bezier(.55,0,.8,.4);
}
.plp-pillar[data-on="true"] .plp-ink { transform: translateY(0); transition: transform 520ms cubic-bezier(.25,1.35,.45,1); }

.plp-price { display: flex; align-items: baseline; gap: 1px; font-variant-numeric: tabular-nums; }
.plp-cur { font-size: 15px; font-weight: 500; opacity: .7; }
.plp-roll { display: inline-flex; font-size: 30px; font-weight: 500; letter-spacing: -.03em; line-height: 1; }
.plp-reel { display: inline-block; height: 1em; overflow: hidden; }
.plp-strip { display: flex; flex-direction: column; transition: transform 640ms cubic-bezier(.3,1.25,.4,1); will-change: transform; }
.plp-strip > span { display: block; height: 1em; line-height: 1; }
.plp-per { margin-left: 3px; font-size: 11px; font-weight: 400; opacity: .55; }

.plp-foot { display: flex; flex-direction: column; gap: 2px; min-width: 0; max-width: 100%; }
.plp-name { font-size: 14px; font-weight: 500; letter-spacing: -.01em; }
.plp-blurb { font-size: 11px; font-weight: 400; opacity: .6; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.plp-bar { display: flex; gap: 8px; align-items: stretch; }
.plp-bill {
  position: relative; display: grid; grid-template-columns: 1fr 1fr;
  padding: 3px; border-radius: 13px; background: #e4e4e4; flex: none;
}
.plp-thumb {
  position: absolute; top: 3px; bottom: 3px; left: 3px; width: calc(50% - 3px);
  border-radius: 10px; background: #fff;
  box-shadow: 0 1px 2px rgba(0,0,0,.08), 0 0 0 1px rgba(0,0,0,.03);
  transition: transform 420ms cubic-bezier(.3,1.4,.5,1);
}
.plp-bill[data-b="yearly"] .plp-thumb { transform: translateX(100%); }
.plp-bill-btn {
  position: relative; margin: 0; padding: 0 11px; height: 34px; border: 0; background: none;
  font: inherit; font-size: 12.5px; font-weight: 500; color: var(--plp-soft); cursor: pointer; white-space: nowrap;
  display: inline-flex; align-items: center; justify-content: center; gap: 5px; border-radius: 10px;
  transition: color 180ms ease; -webkit-tap-highlight-color: transparent;
}
.plp-bill-btn[aria-checked="true"] { color: var(--plp-ink); }
.plp-bill-btn:focus-visible { outline: 2px solid var(--plp-accent); outline-offset: 1px; }
.plp-save { font-size: 10.5px; color: #0f8a4f; font-variant-numeric: tabular-nums; }

.plp-cta {
  flex: 1 1 0; min-width: 0; margin: 0; padding: 0 12px; border: 0; border-radius: 13px;
  background: var(--plp-accent); color: #fff; cursor: pointer; overflow: hidden;
  font: inherit; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; white-space: nowrap;
  transition: transform 260ms cubic-bezier(.3,1.5,.5,1);
  -webkit-tap-highlight-color: transparent;
}
.plp-cta:active { transform: scale(.97); transition-duration: 80ms; }
.plp-cta:focus-visible { outline: 2px solid var(--plp-accent); outline-offset: 3px; }
.plp-cta-in { display: block; animation: plp-up 360ms cubic-bezier(.3,1.4,.5,1); }
@keyframes plp-up { from { transform: translateY(70%); opacity: 0; } }

@media (prefers-reduced-motion: reduce) {
  .plp-pillar, .plp-ink, .plp-strip, .plp-thumb, .plp-cta, .plp-ghost { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .plp-pillar[data-on="true"], .plp-cta-in { animation: none; }
  .plp-pillar:active, .plp-cta:active { transform: none; }
}
`;
