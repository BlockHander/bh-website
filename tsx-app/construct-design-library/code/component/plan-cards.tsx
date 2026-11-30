"use client";
// Construct Design · plan-cards. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=plan-cards

/**
 * PLAN CARDS
 *
 * Two or three plans side by side on black. The chosen one wears a rim whose
 * gradient turns slowly, with a small tab on top ("Most popular"). The others
 * are flat grey cards. Choose another and the rim travels across to it with a
 * spring, the tab changes its words on the way, and the line under the button
 * changes with it. The white pill starts the trial: it thinks, then says you
 * are in.
 *
 * Left alone, the choice walks from plan to plan by itself (demo, see below).
 *
 *   <PlanCards />
 *   <PlanCards rim="aurora" count={3} onChange={(id) => setPlan(id)} onStart={(id) => checkout(id)} />
 *
 * Props
 *   plans      { id, name, price, per?, tab?, note? }[]                    Monthly, Yearly, Lifetime
 *   count      how many of them to show (2 or 3)                           2
 *   defaultId  the plan it opens on                                        the first
 *   rim        the rim's colours: "sunset" | "aurora" | "silver"           "sunset"
 *   cta        the button's words; "" for no button                        "Start 7 days free"
 *   demo       walk the choice by itself when idle                         true
 *   sound      a tick on a choice, a chime on the start                    true
 *   onChange   (id) => void, when a plan is chosen
 *   onStart    (id) => void, when the button is pressed
 *
 * Keyboard: Tab to the plans, ← → to choose; Tab to the button, Enter to
 * start. Reduced motion: the rim does not turn and changes place at once, and
 * the demo is off.
 * DEMO: after "You're in" the button goes back by itself so the next visitor
 * can press it; and the choice walks when idle. Pass demo={false} and drop the
 * marked timer in a real product.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Rim = "sunset" | "aurora" | "silver";
type Plan = { id: string; name: string; price: string; per?: string; tab?: string; note?: string };
type Props = {
  plans?: Plan[];
  count?: number;
  defaultId?: string;
  rim?: Rim;
  cta?: string;
  demo?: boolean;
  sound?: boolean;
  onChange?: (id: string) => void;
  onStart?: (id: string) => void;
};

const PLANS: Plan[] = [
  { id: "monthly", name: "Monthly", price: "€12.99", per: "/mo", tab: "Most popular", note: "7 days free, then €12.99 a month. Cancel anytime." },
  { id: "yearly", name: "Yearly", price: "€89.99", per: "/year", tab: "Save 42%", note: "7 days free, then €89.99 a year. Cancel anytime." },
  { id: "lifetime", name: "Lifetime", price: "€229", per: "once", tab: "Pay once", note: "One payment of €229. Yours for good." },
];

const RIMS: Record<Rim, { stops: string; ink: string; glow: string }> = {
  sunset: { stops: "#ff7a2f, #ff3b6b, #b65cff, #6f8bff, #b65cff, #ff3b6b, #ff7a2f", ink: "#ffffff", glow: "#ff4a5e" },
  aurora: { stops: "#3dffb5, #24c8ff, #6f6bff, #c7ff5e, #3dffb5", ink: "#06130f", glow: "#24c8ff" },
  silver: { stops: "#ffffff, #8d8d92, #e9e9ee, #5c5c63, #ffffff", ink: "#0b0b0c", glow: "#d8d8de" },
};

/* Tiny synthesized sounds. Silent until the first real gesture and whenever
   the page is muted (html[data-cd-mute="1"]). */
type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (tones: Tone | Tone[], gesture = false) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") {
        if (!gesture) return;
        void ac.resume();
      }
      for (const s of Array.isArray(tones) ? tones : [tones]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        const osc = ac.createOscillator();
        osc.type = s.type ?? "sine";
        osc.frequency.setValueAtTime(s.f, t0);
        if (s.to) osc.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
        osc.connect(g);
        osc.start(t0);
        osc.stop(t0 + d + 0.01);
      }
    },
    [enabled],
  );
}

type Phase = "idle" | "busy" | "done";

export default function PlanCards({ plans = PLANS, count = 2, defaultId, rim = "sunset", cta = "Start 7 days free", demo = true, sound = true, onChange, onStart }: Props) {
  const list = plans.slice(0, Math.max(2, Math.min(3, Math.round(count) || 2)));
  const n = list.length;
  const root = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(() => Math.max(0, list.findIndex((p) => p.id === defaultId)));
  const [phase, setPhase] = useState<Phase>("idle");
  const [live, setLive] = useState(false);
  const touched = useRef(-1e9);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const play = useSound(sound);
  const colours = RIMS[rim] ?? RIMS.sunset;
  const chosen = Math.min(at, n - 1);
  const changed = useRef(onChange);
  const started = useRef(onStart);
  const ids = useRef<string[]>([]);
  useEffect(() => {
    changed.current = onChange;
    started.current = onStart;
    ids.current = list.map((p) => p.id);
  });

  const choose = useCallback(
    (i: number, mine: boolean) => {
      setAt((was) => {
        if (was === i) return was;
        if (mine) {
          play({ f: 660 + i * 220, to: 990 + i * 330, d: 0.05, g: 0.045, type: "triangle" }, true);
          changed.current?.(ids.current[i] ?? "");
        }
        return i;
      });
    },
    [play],
  );

  const begin = useCallback(
    (mine: boolean) => {
      setPhase((was) => {
        if (was !== "idle") return was;
        if (mine) {
          play({ f: 420, to: 300, d: 0.04, g: 0.05 }, true);
          started.current?.(ids.current[chosen] ?? "");
        }
        timers.current.push(
          setTimeout(() => {
            setPhase("done");
            if (mine) play([{ f: 784, d: 0.06, g: 0.05 }, { f: 1175, d: 0.06, g: 0.05, at: 0.07 }, { f: 1568, d: 0.06, g: 0.04, at: 0.14 }]);
          }, 900),
          // DEMO: the button goes back by itself so the next visitor can start again. Remove in a real product.
          setTimeout(() => setPhase("idle"), 900 + 2000),
        );
        return "busy";
      });
    },
    [play, chosen],
  );
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Only run while on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setLive(en.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // DEMO: left alone, the choice walks from plan to plan and the trial starts once a lap. Silent.
  useEffect(() => {
    if (!demo || !live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (performance.now() - touched.current > 6000) {
        step += 1;
        const lap = n + 1;
        if (step % lap === n && cta) {
          begin(false);
          id = setTimeout(tick, 4200);
          return;
        }
        choose((step % lap) % n, false);
        id = setTimeout(tick, 2500);
      } else id = setTimeout(tick, 1000);
    };
    id = setTimeout(tick, 2400);
    return () => clearTimeout(id);
  }, [demo, live, n, cta, choose, begin]);

  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (chosen + d + n) % n;
    choose(next, true);
    (e.currentTarget.children[next + 1] as HTMLElement | undefined)?.focus();
  };

  const vars = { "--pcd-stops": colours.stops, "--pcd-tab-ink": colours.ink, "--pcd-glow": colours.glow, "--pcd-i": chosen, "--pcd-n": n } as CSSProperties;

  return (
    <div
      ref={root}
      className="pcd-root"
      data-live={live}
      data-phase={phase}
      data-n={n}
      style={vars}
      onPointerDownCapture={() => {
        touched.current = performance.now();
      }}
      onKeyDownCapture={() => {
        touched.current = performance.now();
      }}
    >
      <style>{css}</style>

      <div className="pcd-plans" role="radiogroup" aria-label="Plan" onKeyDown={key}>
        <div className="pcd-rimbox" aria-hidden>
          <span className="pcd-rim-glow" />
          <span className="pcd-rim">
            <span className="pcd-rim-face" />
            {list.map((p, i) => (
              <span key={p.id} className="pcd-rim-tab" data-on={i === chosen}>
                {p.tab}
              </span>
            ))}
          </span>
        </div>
        {list.map((p, i) => (
          <button key={p.id} type="button" role="radio" aria-checked={i === chosen} tabIndex={i === chosen ? 0 : -1} className="pcd-plan" onClick={() => choose(i, true)}>
            <span className="pcd-plan-in">
              <span className="pcd-plan-name">{p.name}</span>
              <span className="pcd-plan-price">
                <b>{p.price}</b>
                {p.per ? <i>{p.per}</i> : null}
              </span>
            </span>
          </button>
        ))}
      </div>

      {cta ? (
        <button type="button" className="pcd-cta" aria-live="polite" onClick={() => begin(true)}>
          <span className="pcd-cta-l" data-for="idle">
            {cta}
          </span>
          <span className="pcd-cta-l" data-for="busy" aria-hidden={phase !== "busy"}>
            <span className="pcd-dots">
              <i />
              <i />
              <i />
            </span>
          </span>
          <span className="pcd-cta-l" data-for="done" aria-hidden={phase !== "done"}>
            <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path className="pcd-check" d="M4.5 10.4 8.3 14l7.2-8" />
            </svg>
            You&rsquo;re in
          </span>
        </button>
      ) : null}

      <div className="pcd-note">
        {list.map((p, i) => (
          <p key={p.id} data-on={i === chosen} aria-hidden={i !== chosen}>
            {p.note}
          </p>
        ))}
      </div>
    </div>
  );
}

const css = `
.pcd-root {
  --pcd-ink2: #8d8d92; --pcd-face: #131314; --pcd-plate: #2a2a2c;
  --pcd-spring: cubic-bezier(.3,1.35,.45,1);
  position: relative; display: grid; gap: 18px; width: 345px; max-width: 100%;
  color: #f6f6f7; font-family: inherit; line-height: 1.2; text-align: left;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
.pcd-root[data-n="3"] { width: 396px; }
.pcd-root, .pcd-root * { box-sizing: border-box; }
.pcd-root :where(button) { font: inherit; color: inherit; border: 0; background: none; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.pcd-root :focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.pcd-root[data-live="false"] *, .pcd-root[data-live="false"] *::before, .pcd-root[data-live="false"] *::after { animation-play-state: paused !important; }

/* the plans */
.pcd-plans { position: relative; height: 124px; display: grid; grid-template-columns: repeat(var(--pcd-n), 1fr); gap: 12px; }
.pcd-rimbox {
  position: absolute; top: 0; left: 0; height: 100%; width: calc((100% - (var(--pcd-n) - 1) * 12px) / var(--pcd-n)); z-index: 1; pointer-events: none;
  transform: translateX(calc(var(--pcd-i) * (100% + 12px))); transition: transform 640ms var(--pcd-spring);
}
.pcd-rim-glow {
  position: absolute; inset: 14px 6px -2px; border-radius: 28px; opacity: .34; filter: blur(20px);
  background: radial-gradient(60% 70% at 30% 40%, var(--pcd-glow), transparent 70%), radial-gradient(60% 70% at 75% 70%, var(--pcd-glow), transparent 70%);
}
.pcd-rim { position: absolute; inset: 0; border-radius: 28px; overflow: hidden; isolation: isolate; transform: translateZ(0); }
.pcd-rim::before {
  content: ""; position: absolute; left: calc(50% - 140px); top: calc(50% - 140px); width: 280px; height: 280px;
  background: conic-gradient(from 300deg, var(--pcd-stops)); animation: pcd-turn 9s linear infinite;
}
@keyframes pcd-turn { to { transform: rotate(360deg); } }
.pcd-rim-face { position: absolute; inset: 22px 3px 3px; border-radius: 23px; background: var(--pcd-face); box-shadow: inset 0 1px 0 rgba(255,255,255,.06); }
.pcd-rim-tab {
  position: absolute; top: 0; left: 0; right: 0; height: 22px; display: grid; place-items: center; padding-top: 1px;
  font-size: 9.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; white-space: nowrap; color: var(--pcd-tab-ink);
  opacity: 0; transform: translateY(7px); transition: opacity .2s, transform .45s var(--pcd-spring);
}
.pcd-rim-tab[data-on="true"] { opacity: 1; transform: none; transition-delay: .16s; }
.pcd-plan { position: relative; z-index: 2; border-radius: 28px; color: #c4c4c8; transition: color .3s; }
.pcd-plan::before {
  content: ""; position: absolute; inset: 19px 0 0; border-radius: 24px; background: var(--pcd-plate); z-index: -1;
  transition: opacity .3s .14s, transform .5s var(--pcd-spring);
}
.pcd-plan[aria-checked="true"] { color: #fff; }
.pcd-plan[aria-checked="true"]::before { opacity: 0; transform: scale(.94); transition-delay: 0s; }
.pcd-plan:active .pcd-plan-in { transform: scale(.96); }
.pcd-plan-in { position: absolute; inset: 22px 3px 3px; display: grid; place-content: center; justify-items: center; gap: 5px; transition: transform .25s var(--pcd-spring); }
.pcd-plan[aria-checked="true"] .pcd-plan-in { animation: pcd-pop .52s var(--pcd-spring); }
@keyframes pcd-pop { from { transform: scale(.93); } to { transform: none; } }
.pcd-plan-name { font-size: 17px; font-weight: 400; }
.pcd-plan-price { font-size: 15.5px; color: rgba(255,255,255,.62); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
.pcd-plan-price b { font-size: 22px; font-weight: 700; color: #fff; letter-spacing: -.01em; }
.pcd-plan-price i { font-style: normal; }
.pcd-plan:not([aria-checked="true"]) .pcd-plan-price b { color: #e2e2e5; font-weight: 600; }
/* three across: the "/year" goes under the price */
.pcd-root[data-n="3"] .pcd-plan-in { gap: 3px; }
.pcd-root[data-n="3"] .pcd-plan-price { display: grid; justify-items: center; gap: 1px; font-size: 13px; }
.pcd-root[data-n="3"] .pcd-plan-name { font-size: 15.5px; }

/* the button */
.pcd-cta {
  position: relative; height: 54px; border-radius: 27px; overflow: hidden;
  background: #f7f7f8; color: #0e0e10; font-size: 17.5px; font-weight: 500;
  box-shadow: 0 12px 34px -14px rgba(255,255,255,.3); transition: transform .22s var(--pcd-spring);
}
.pcd-cta:active { transform: scale(.975); }
.pcd-cta::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 34%; opacity: .5; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255,120,60,.3), rgba(255,70,130,.3), rgba(130,120,255,.34), rgba(70,200,255,.3), transparent);
  transform: translateX(-130%) skewX(-18deg); animation: pcd-sheen 6.5s ease-in-out infinite;
}
@keyframes pcd-sheen { 0%, 78% { transform: translateX(-130%) skewX(-18deg); } 100% { transform: translateX(330%) skewX(-18deg); } }
.pcd-cta-l {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 8px;
  opacity: 0; transform: translateY(16px); transition: opacity .2s, transform .45s var(--pcd-spring);
}
.pcd-root[data-phase="idle"] .pcd-cta-l[data-for="idle"], .pcd-root[data-phase="busy"] .pcd-cta-l[data-for="busy"], .pcd-root[data-phase="done"] .pcd-cta-l[data-for="done"] { opacity: 1; transform: none; }
.pcd-root:not([data-phase="idle"]) .pcd-cta-l[data-for="idle"], .pcd-root[data-phase="done"] .pcd-cta-l[data-for="busy"] { transform: translateY(-16px); }
.pcd-dots { display: flex; gap: 6px; }
.pcd-dots i { width: 7px; height: 7px; border-radius: 50%; background: #0e0e10; animation: pcd-dot .9s ease-in-out infinite; }
.pcd-dots i:nth-child(2) { animation-delay: .12s; }
.pcd-dots i:nth-child(3) { animation-delay: .24s; }
@keyframes pcd-dot { 0%, 100% { transform: translateY(0); opacity: .35; } 40% { transform: translateY(-5px); opacity: 1; } }
.pcd-check { stroke-dasharray: 18; stroke-dashoffset: 18; }
.pcd-root[data-phase="done"] .pcd-check { stroke-dashoffset: 0; transition: stroke-dashoffset .4s .12s ease-out; }

.pcd-note { position: relative; height: 16px; margin-top: -2px; }
.pcd-note p {
  position: absolute; inset: 0; margin: 0; text-align: center; font-size: 12.5px; line-height: 16px; color: var(--pcd-ink2); white-space: nowrap;
  opacity: 0; transform: translateY(5px); transition: opacity .25s, transform .4s var(--pcd-spring);
}
.pcd-note p[data-on="true"] { opacity: 1; transform: none; transition-delay: .1s; }

@media (prefers-reduced-motion: reduce) {
  .pcd-rim::before, .pcd-cta::after, .pcd-dots i, .pcd-plan[aria-checked="true"] .pcd-plan-in { animation: none; }
  .pcd-rimbox, .pcd-rim-tab, .pcd-plan::before, .pcd-cta-l, .pcd-note p, .pcd-cta { transition-duration: .01s; transition-delay: 0s; }
}
`;
