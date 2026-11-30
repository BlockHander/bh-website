"use client";
// Construct Design · mise. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=mise

/**
 * MISE · iPhone app screen (Food)
 *
 * A recipe in cooking mode, made to be read from across the kitchen. The
 * dish sits at the top, still steaming; under it a saffron field holds the
 * one step you are on, set big and heavy, with its timer and the things it
 * needs. The timer is a thick ring that counts down to the second (tap it to
 * pause or start), the ingredients tick off with a tap, and Next / Back walk
 * the recipe: the step slides in and its timer is ready to start.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Mise />
 *   <Mise image="/design/apps/mise/pan.webp" ground="#9fc4a9" />
 *
 * Props
 *   image      the dish, shot from above                 "/design/apps/mise/pan.webp"
 *   ground     the field colour (ink stays near-black)   "#f3b92d"
 *   autostart  the timer is already running on step 4   true
 *
 * The root is the screen itself: 393 × 852 (iPhone 16/17 Pro points).
 * Keyboard: Tab to the ring, Space/Enter starts or pauses; ←/→ go back and
 * forward a step. Reduced motion: no steam, steps swap without sliding.
 * When a timer reaches zero it rings for 2 s and resets itself (demo).
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = {
  image?: string;
  ground?: string;
  autostart?: boolean;
};

type Step = { text: string; short: string; timer: number; label: string; items: [string, string][] };

const STEPS: Step[] = [
  { text: "Cut the aubergines into 2 cm cubes, salt them and leave them to weep.", short: "Salt the aubergine", timer: 20 * 60, label: "Salting", items: [["Aubergines", "2 · 700 g"], ["Fine salt", "1 tsp"]] },
  { text: "Fry the aubergine in hot olive oil until it is deep gold on every side.", short: "Fry the aubergine", timer: 8 * 60, label: "Frying", items: [["Olive oil", "120 ml"], ["Aubergine", "700 g"]] },
  { text: "Soften the garlic in the same pan, then add the passata and the chilli.", short: "Start the sauce", timer: 12 * 60, label: "Sauce", items: [["Garlic", "2 cloves"], ["Passata", "700 g"], ["Chilli flakes", "a pinch"]] },
  { text: "Fold the aubergine into the sauce and simmer until it turns glossy.", short: "Simmer", timer: 6 * 60, label: "Simmer", items: [["Fried aubergine", "320 g"], ["Tomato sauce", "400 g"], ["Basil", "8 leaves"], ["Pasta water", "1 ladle"]] },
  { text: "Boil the rigatoni in salted water, two minutes less than the packet says.", short: "Boil the rigatoni", timer: 10 * 60, label: "Boil", items: [["Rigatoni", "400 g"], ["Coarse salt", "2 tbsp"]] },
  { text: "Toss the rigatoni in the sauce over high heat with a splash of its water.", short: "Toss the pasta", timer: 60, label: "Toss", items: [["Rigatoni", "drained"], ["Pasta water", "½ ladle"]] },
  { text: "Plate it. Grate the ricotta salata over, tear the basil, a thread of oil.", short: "Plate it", timer: 0, label: "", items: [["Ricotta salata", "60 g"], ["Basil", "a few leaves"], ["Olive oil", "to finish"]] },
];
const START_STEP = 3;
const START_LEFT = 4 * 60 + 48; // the simmer has been going a while when the screen opens

const R = 54;
const C = 2 * Math.PI * R;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

export default function Mise({ image = "/design/apps/mise/pan.webp", ground = "#f3b92d", autostart = true }: Props) {
  const [step, setStep] = useState(START_STEP);
  const [left, setLeft] = useState(START_LEFT);
  const [running, setRunning] = useState(autostart);
  const [ringing, setRinging] = useState(false);
  const [dir, setDir] = useState(1);
  const [checked, setChecked] = useState<Record<string, boolean>>({ "3-0": true });
  const tick = useRef<ReturnType<typeof setInterval> | null>(null);
  const s = STEPS[step];
  // A new `autostart` after it opened: start or pause the timer now.
  const shownAuto = useRef(autostart);
  useEffect(() => {
    if (shownAuto.current === autostart) return;
    shownAuto.current = autostart;
    setRinging(false);
    setRunning(autostart);
  }, [autostart]);

  // The countdown: whole seconds, real time.
  useEffect(() => {
    if (!running) return;
    tick.current = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => {
      if (tick.current) clearInterval(tick.current);
    };
  }, [running]);

  // Zero: ring for 2 s, then reset the timer to the full step (demo; remove it).
  useEffect(() => {
    if (left > 0 || !running) return;
    setRunning(false);
    setRinging(true);
    const id = setTimeout(() => {
      setRinging(false);
      setLeft(s.timer);
    }, 2000);
    return () => clearTimeout(id);
  }, [left, running, s.timer]);

  const go = (d: number) => {
    const n = Math.min(STEPS.length - 1, Math.max(0, step + d));
    if (n === step) return;
    setDir(d);
    setStep(n);
    setLeft(STEPS[n].timer);
    setRunning(false);
    setRinging(false);
  };
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  const frac = s.timer ? left / s.timer : 0;
  const next = STEPS[step + 1];

  return (
    <div className="ms-root" style={{ "--ms-ground": ground, "--ms-img": `url("${image}")` } as CSSProperties} onKeyDown={keys}>
      <style>{css}</style>

      <div className="ms-photo" aria-hidden>
        <i className="ms-steam s1" />
        <i className="ms-steam s2" />
        <i className="ms-steam s3" />
      </div>

      <StatusBar />

      <header className="ms-top">
        <button type="button" className="ms-glass ms-round" aria-label="Leave cooking mode">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <p className="ms-glass ms-dish">
          Pasta alla Norma <span>· serves 4</span>
        </p>
        <button type="button" className="ms-glass ms-round" aria-label="Ingredients and notes">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5 7h14M5 12h14M5 17h9" />
          </svg>
        </button>
      </header>

      <main className="ms-field">
        <div className="ms-progress" aria-hidden>
          {STEPS.map((_, i) => (
            <i key={i} className={i < step ? "is-done" : i === step ? "is-now" : ""} style={i === step ? ({ "--ms-p": s.timer ? 1 - frac : 1 } as CSSProperties) : undefined} />
          ))}
        </div>
        <p className="ms-meta">
          <b>Step {step + 1}</b> of {STEPS.length}
          <span>{s.timer ? `${Math.round(s.timer / 60)} min` : "No timer"}</span>
        </p>

        <h1 key={step} className={`ms-step ${dir > 0 ? "from-r" : "from-l"}`} aria-live="polite">
          {s.text}
        </h1>

        <div className="ms-work">
          {s.timer ? (
            <button
              type="button"
              className={`ms-ring${running ? " is-running" : ""}${ringing ? " is-ringing" : ""}`}
              onClick={() => (ringing ? null : left === 0 ? setLeft(s.timer) : setRunning((r) => !r))}
              aria-label={`${s.label} timer, ${clock(left)} left, ${running ? "running. Press to pause." : "paused. Press to start."}`}
            >
              <svg viewBox="0 0 128 128" aria-hidden>
                <circle cx="64" cy="64" r={R} className="ms-ring-track" />
                <circle cx="64" cy="64" r={R} className="ms-ring-fill" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - frac) }} />
              </svg>
              <span className="ms-ring-time">{ringing ? "Ready" : clock(left)}</span>
              <span className="ms-ring-cta">
                {running ? (
                  <svg viewBox="0 0 12 12" aria-hidden>
                    <rect x="2.2" y="1.5" width="2.6" height="9" rx=".8" />
                    <rect x="7.2" y="1.5" width="2.6" height="9" rx=".8" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 12 12" aria-hidden>
                    <path d="M3 1.8v8.4c0 .5.5.8.9.5l6.6-4.2c.4-.3.4-.8 0-1L3.9 1.3c-.4-.3-.9 0-.9.5z" />
                  </svg>
                )}
                {running ? s.label : "Start"}
              </span>
            </button>
          ) : (
            <div className="ms-ring is-last" aria-hidden>
              <svg viewBox="0 0 128 128">
                <circle cx="64" cy="64" r={R} className="ms-ring-fill" />
              </svg>
              <span className="ms-ring-time">Serve</span>
              <span className="ms-ring-cta">Last step</span>
            </div>
          )}

          <ul className="ms-items" aria-label="For this step">
            {s.items.map(([name, qty], i) => {
              const id = `${step}-${i}`;
              const on = !!checked[id];
              return (
                <li key={id}>
                  <button type="button" aria-pressed={on} className={on ? "is-on" : ""} onClick={() => setChecked((c) => ({ ...c, [id]: !c[id] }))}>
                    <i aria-hidden>
                      <svg viewBox="0 0 24 24">
                        <path d="M6 12.5l4 4 8-9" />
                      </svg>
                    </i>
                    <span className="ms-item-name">{name}</span>
                    <span className="ms-item-qty">{qty}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <nav className="ms-nav" aria-label="Steps">
          <button type="button" className="ms-back" onClick={() => go(-1)} disabled={step === 0} aria-label="Previous step">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="ms-next" onClick={() => go(next ? 1 : -(STEPS.length - 1))}>
            <span>
              <small>{next ? "Next" : "Done"}</small>
              {next ? next.short : "Back to the start"}
            </span>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </nav>
      </main>
      <i className="ms-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="ms-status" aria-hidden>
      <span>9:41</span>
      <span className="ms-status-r">
        <svg viewBox="0 0 18 12" width="18" height="12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .6 3.4l1.2 1.3A8.6 8.6 0 0 1 8 2.2zm0 3.5c1.5 0 2.8.6 3.8 1.5l1.2-1.3A7 7 0 0 0 8 3.9a7 7 0 0 0-5 2l1.2 1.3c1-.9 2.3-1.5 3.8-1.5zm0 3.4c.6 0 1.1.2 1.5.6L8 11.3 6.5 9.7c.4-.4.9-.6 1.5-.6z" />
        </svg>
        <svg viewBox="0 0 27 13" width="27" height="13">
          <rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".5" />
          <rect x="2" y="2" width="15" height="9" rx="2.4" />
          <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2z" opacity=".5" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap');

.ms-root {
  --ms-ink: #1b1407; --ms-ink2: rgba(27,20,7,.7); --ms-ink3: rgba(27,20,7,.5); --ms-line: rgba(27,20,7,.16);
  --ms-spring: cubic-bezier(.3,1.35,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: var(--ms-ground); color: var(--ms-ink);
  font-family: "Archivo", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.ms-root :where(button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ms-root :where(button):focus-visible { outline: 2.5px solid var(--ms-ink); outline-offset: 3px; }
.ms-root svg { display: block; }

.ms-photo { position: absolute; left: 0; right: 0; top: 0; height: 322px; overflow: hidden;
  background: var(--ms-img) 50% 46% / auto 128% no-repeat, #3a2a1a; }
.ms-photo::after { content: ""; position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(20,12,4,.55) 0%, rgba(20,12,4,0) 34%), linear-gradient(0deg, rgba(20,12,4,.22) 0%, rgba(20,12,4,0) 22%); }
.ms-steam { position: absolute; bottom: 30px; width: 90px; height: 150px; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,255,255,.8), rgba(255,255,255,0)); filter: blur(12px); opacity: 0;
  animation: ms-steam 7s ease-out infinite; mix-blend-mode: screen; }
.ms-steam.s1 { left: 120px; }
.ms-steam.s2 { left: 190px; animation-delay: 2.4s; width: 70px; }
.ms-steam.s3 { left: 150px; animation-delay: 4.7s; width: 110px; }
@keyframes ms-steam {
  0% { transform: translate(0, 40px) scale(.6, .5); opacity: 0; }
  25% { opacity: .75; }
  100% { transform: translate(-18px, -150px) scale(1.25, 1.1); opacity: 0; }
}

.ms-status { position: absolute; inset: 0 0 auto; height: 54px; display: flex; align-items: center; justify-content: space-between; padding: 4px 30px 0 50px; z-index: 6; color: #fff;
  font: 600 17px/1 -apple-system, "SF Pro Text", system-ui, sans-serif; letter-spacing: -.01em; }
.ms-status-r { display: flex; gap: 6px; align-items: center; }
.ms-status-r svg { fill: currentColor; }

.ms-top { position: absolute; top: 58px; left: 16px; right: 16px; display: flex; align-items: center; justify-content: space-between; z-index: 5; }
.ms-glass { color: #fff; background: rgba(30,20,8,.32); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.28), inset 0 1px 0 rgba(255,255,255,.18);
  backdrop-filter: blur(14px) saturate(1.5); -webkit-backdrop-filter: blur(14px) saturate(1.5); border-radius: 999px; }
.ms-round { width: 44px; height: 44px; display: grid; place-items: center; transition: transform .2s var(--ms-spring); }
.ms-round:active { transform: scale(.92); }
.ms-round svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 2.1; stroke-linecap: round; }
.ms-dish { margin: 0; height: 36px; padding: 0 14px; display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 600; letter-spacing: -.01em; white-space: nowrap; }
.ms-dish span { font-weight: 400; opacity: .78; }

.ms-field { position: absolute; left: 0; right: 0; top: 322px; bottom: 0; padding: 18px 24px 0; }
.ms-progress { display: grid; grid-template-columns: repeat(7, 1fr); gap: 5px; }
.ms-progress i { height: 4px; border-radius: 2px; background: var(--ms-line); position: relative; overflow: hidden; }
.ms-progress i.is-done { background: var(--ms-ink); }
.ms-progress i.is-now::after { content: ""; position: absolute; inset: 0; background: var(--ms-ink); transform-origin: left; transform: scaleX(var(--ms-p)); transition: transform 1s linear; }
.ms-meta { display: flex; align-items: baseline; gap: 4px; margin: 14px 0 0; font-size: 15px; color: var(--ms-ink2); font-variant-numeric: tabular-nums; }
.ms-meta b { color: var(--ms-ink); font-weight: 700; }
.ms-meta span { margin-left: auto; font-size: 13px; font-weight: 600; letter-spacing: .02em; }

.ms-step { margin: 10px 0 0; min-height: 103px; font-size: 33px; line-height: 1.04; font-weight: 760; font-stretch: 86%; letter-spacing: -.022em; text-wrap: pretty; }
.ms-step.from-r { animation: ms-in-r .5s var(--ms-spring) both; }
.ms-step.from-l { animation: ms-in-l .5s var(--ms-spring) both; }
@keyframes ms-in-r { from { transform: translateX(36px); opacity: 0; } }
@keyframes ms-in-l { from { transform: translateX(-36px); opacity: 0; } }

.ms-work { display: flex; align-items: flex-start; gap: 20px; margin-top: 24px; }
.ms-ring { position: relative; flex: none; width: 138px; height: 138px; border-radius: 50%; display: grid; place-items: center; transition: transform .25s var(--ms-spring); }
.ms-ring:active { transform: scale(.96); }
.ms-ring > svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.ms-ring-track { fill: none; stroke: var(--ms-line); stroke-width: 12; }
.ms-ring-fill { fill: none; stroke: var(--ms-ink); stroke-width: 12; stroke-linecap: round; transition: stroke-dashoffset 1s linear; }
.ms-ring.is-last .ms-ring-fill { stroke-dasharray: 3 9; stroke-width: 6; stroke-linecap: round; }
.ms-ring-time { position: relative; margin-top: -10px; font-size: 38px; font-weight: 700; font-stretch: 80%; letter-spacing: -.03em; font-variant-numeric: tabular-nums; line-height: 1; }
.ms-ring-cta { position: absolute; bottom: 33px; left: 0; right: 0; display: flex; align-items: center; justify-content: center; gap: 4px; font-size: 13px; font-weight: 600; color: var(--ms-ink2); }
.ms-ring-cta svg { width: 10px; height: 10px; fill: currentColor; }
.ms-ring.is-running .ms-ring-cta svg { animation: ms-blink 2s ease-in-out infinite; }
@keyframes ms-blink { 50% { opacity: .35; } }
.ms-ring.is-ringing { animation: ms-ring 0.5s ease-in-out 4; }
@keyframes ms-ring { 25% { transform: rotate(-4deg) scale(1.03); } 75% { transform: rotate(4deg) scale(1.03); } }

.ms-items { list-style: none; margin: 0; padding: 0; flex: 1; min-width: 0; }
.ms-items li + li { border-top: 1px solid var(--ms-line); }
.ms-items button { width: 100%; min-height: 46px; display: grid; grid-template-columns: 22px 1fr; column-gap: 10px; align-items: center; text-align: left; padding: 4px 0; }
.ms-items i { grid-row: 1 / 3; width: 22px; height: 22px; border-radius: 7px; box-shadow: inset 0 0 0 2px var(--ms-ink); display: grid; place-items: center; transition: background .18s ease, transform .3s var(--ms-spring); }
.ms-items svg { width: 15px; height: 15px; fill: none; stroke: var(--ms-ground); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 22; stroke-dashoffset: 22; transition: stroke-dashoffset .28s ease .05s; }
.ms-items .is-on i { background: var(--ms-ink); transform: scale(1.06); }
.ms-items .is-on svg { stroke-dashoffset: 0; }
.ms-item-name { font-size: 16px; font-weight: 650; letter-spacing: -.01em; line-height: 1.15; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.ms-item-qty { grid-column: 2; font-size: 13px; color: var(--ms-ink2); font-variant-numeric: tabular-nums; line-height: 1.25; }
.ms-items .is-on .ms-item-name { text-decoration: line-through; text-decoration-thickness: 2px; color: var(--ms-ink3); }

.ms-nav { position: absolute; left: 20px; right: 20px; bottom: 40px; display: flex; gap: 10px; }
.ms-back { width: 60px; height: 60px; flex: none; border-radius: 50%; display: grid; place-items: center; box-shadow: inset 0 0 0 2px var(--ms-ink); transition: transform .2s var(--ms-spring), opacity .2s; }
.ms-back svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.ms-back:disabled { opacity: .3; cursor: default; }
.ms-next { flex: 1; height: 60px; border-radius: 999px; display: flex; align-items: center; justify-content: space-between; padding: 0 22px 0 26px;
  background: var(--ms-ink); color: var(--ms-ground); text-align: left; transition: transform .2s var(--ms-spring); }
.ms-back:not(:disabled):active, .ms-next:active { transform: scale(.97); }
.ms-next span { display: flex; flex-direction: column; gap: 1px; font-size: 18px; font-weight: 700; letter-spacing: -.01em; line-height: 1.1; }
.ms-next small { font-size: 12px; font-weight: 600; opacity: .72; letter-spacing: .02em; }
.ms-next svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
.ms-root .ms-next:focus-visible { outline-offset: 3px; }
.ms-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--ms-ink); }

@media (prefers-reduced-motion: reduce) {
  .ms-steam { display: none; }
  .ms-step.from-r, .ms-step.from-l, .ms-ring.is-ringing, .ms-ring.is-running .ms-ring-cta svg { animation: none; }
}
`;
