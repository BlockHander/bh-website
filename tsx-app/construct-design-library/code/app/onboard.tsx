"use client";
// Construct Design · onboard. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=onboard

/**
 * ONBOARD · iPhone app screen (Productivity)
 *
 * The first-run flow of a day-planner app (Ordo): three value pages you swipe
 * through, ending on the paywall. Each page is a studio still life shot on a
 * seamless paper the exact colour of the page, so the photo melts into the
 * screen; as you drag, the whole ground blends from one paper to the next,
 * the photo slides slower than the words, and the story bars at the bottom
 * fill on their own.
 *
 * The same black pill stays put through all of it: "Continue" on the value
 * pages, then "Start 7-day free trial" on the paywall. On the paywall pick a
 * plan (Yearly or Monthly) and flip the free-trial switch: the trial timeline
 * folds away, the price under the button rolls, and the pill re-labels.
 * Every page lands with a soft click that rises a step per page; the switch
 * and the plans tick.
 *
 * Runs on its own (a page every 3.4 s) until someone touches it.
 *
 * One file, React only. Bricolage Grotesque comes from Google Fonts.
 *
 *   <Onboard />
 *   <Onboard start={3} yearly={39.99} monthly={7.99} />
 *
 * Props
 *   start     the page it opens on (0–3; 3 is the paywall)        0
 *   yearly    yearly price                                          39.99
 *   monthly   monthly price                                         7.99
 *   currency  currency sign                                         "€"
 *   images    three photos for the value pages                      /design/apps/onboard/*.webp
 *   sound     clicks on page, plan and switch (after a tap)         true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: ←/→ change page on the pager; Tab to plans, switch, button.
 * Reduced motion: pages cut instead of sliding; no auto-advance.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE } from "react";

type Props = {
  start?: number;
  yearly?: number;
  monthly?: number;
  currency?: string;
  images?: [string, string, string];
  sound?: boolean;
};

const PAGES = [
  {
    ground: "#fa4211",
    ink: "#ffffff",
    label: "Plan",
    title: "Your whole day, stacked in the right order.",
    body: "Ordo reads your calendar and your list and builds the day around the one thing that matters most.",
  },
  {
    ground: "#183ef1",
    ink: "#ffffff",
    label: "Focus",
    title: "Focus blocks that defend themselves.",
    body: "Notifications wait outside, meetings can't land on top, and the hour you planned stays yours.",
  },
  {
    ground: "#fcc215",
    ink: "#141414",
    label: "Capture",
    title: "Everything you jot down finds its day.",
    body: "Type it, say it, or forward an email. Ordo files it where it fits, so nothing sits in an inbox.",
  },
];
const PAYWALL = { ground: "#ffffff", ink: "#141414" };
const N = 4;
const W = 393;

type Tone = { f: number; to?: number; d?: number; g?: number; at?: number; type?: OscillatorType };
function useSound(on: boolean) {
  const ac = useRef<AudioContext | null>(null);
  useEffect(() => () => void ac.current?.close(), []);
  return useCallback(
    (tones: Tone[], gesture = false) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
      if (!ac.current) {
        if (!gesture) return;
        const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!C) return;
        ac.current = new C();
      }
      const a = ac.current;
      if (a.state === "suspended") void a.resume();
      for (const t of tones) {
        const t0 = a.currentTime + 0.005 + (t.at ?? 0);
        const d = Math.min(0.06, t.d ?? 0.045);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, t.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.type = t.type ?? "sine";
        o.frequency.setValueAtTime(t.f, t0);
        if (t.to) o.frequency.exponentialRampToValueAtTime(t.to, t0 + d);
        o.connect(g);
        o.start(t0);
        o.stop(t0 + d + 0.02);
      }
    },
    [on],
  );
}

const fmt = (v: number) => v.toFixed(2);

export default function Onboard({
  start = 0,
  yearly = 39.99,
  monthly = 7.99,
  currency = "€",
  images = ["/design/apps/onboard/stones.webp", "/design/apps/onboard/timer.webp", "/design/apps/onboard/tray.webp"],
  sound = true,
}: Props) {
  const [page, setPage] = useState(Math.max(0, Math.min(N - 1, start)));
  const [drag, setDrag] = useState(0); // px, while the finger is down
  const [dragging, setDragging] = useState(false);
  const [auto, setAuto] = useState(true);
  const [plan, setPlan] = useState<"year" | "month">("year");
  const [trial, setTrial] = useState(true);
  const [reduced, setReduced] = useState(false);
  const play = useSound(sound);
  const g = useRef<{ x: number; t: number; id: number } | null>(null);

  useEffect(() => setPage(Math.max(0, Math.min(N - 1, start))), [start]);
  // A new currency after it opened: show the paywall, where the prices are (the demo goes on from there).
  const shownCurrency = useRef(currency);
  useEffect(() => {
    if (shownCurrency.current === currency) return;
    shownCurrency.current = currency;
    setPage(N - 1);
  }, [currency]);
  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(r);
    if (r) setAuto(false);
  }, []);

  // Demo: a page every 3.4 s; the paywall rests 6 s, then it starts over. Stops at the first touch.
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setPage((p) => (p + 1) % N), page === N - 1 ? 6000 : 3400);
    return () => window.clearTimeout(id);
  }, [auto, page]);

  const go = (p: number, gesture: boolean) => {
    const next = Math.max(0, Math.min(N - 1, p));
    if (next !== page || gesture) play([{ f: 520 + next * 90, d: 0.035, g: 0.04, type: "triangle" }, { f: 1040 + next * 180, d: 0.025, g: 0.015, at: 0.012 }], gesture);
    setPage(next);
  };

  const down = (e: RPE<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, label, input")) return;
    setAuto(false);
    g.current = { x: e.clientX, t: performance.now(), id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const move = (e: RPE<HTMLDivElement>) => {
    if (!g.current || g.current.id !== e.pointerId) return;
    let dx = e.clientX - g.current.x;
    if ((page === 0 && dx > 0) || (page === N - 1 && dx < 0)) dx *= 0.3; // rubber band at the ends
    setDrag(dx);
  };
  const up = (e: RPE<HTMLDivElement>) => {
    if (!g.current || g.current.id !== e.pointerId) return;
    const dx = e.clientX - g.current.x;
    const v = dx / Math.max(1, performance.now() - g.current.t);
    g.current = null;
    setDragging(false);
    setDrag(0);
    if (dx < -70 || v < -0.45) go(page + 1, true);
    else if (dx > 70 || v > 0.45) go(page - 1, true);
  };

  // Ground: blend from this page's paper to the neighbour's as you drag.
  const pos = page - drag / W; // fractional page
  const lo = Math.max(0, Math.min(N - 1, Math.floor(pos)));
  const hi = Math.min(N - 1, lo + 1);
  const f = Math.max(0, Math.min(1, pos - lo));
  const G = (i: number) => (i < 3 ? PAGES[i].ground : PAYWALL.ground);
  const I = (i: number) => (i < 3 ? PAGES[i].ink : PAYWALL.ink);
  const near = Math.round(Math.max(0, Math.min(N - 1, pos)));
  const ground = `color-mix(in oklab, ${G(lo)} ${((1 - f) * 100).toFixed(1)}%, ${G(hi)})`;
  const ink = I(near);
  const onPaywall = near === N - 1;
  const price = plan === "year" ? yearly : monthly;
  const perMonth = yearly / 12;
  const save = Math.round((1 - yearly / (monthly * 12)) * 100);

  const cta = !onPaywall ? "Continue" : trial ? "Start 7-day free trial" : plan === "year" ? `Subscribe · ${currency}${fmt(yearly)} a year` : `Subscribe · ${currency}${fmt(monthly)} a month`;
  const fine = trial
    ? `7 days free, then ${currency}${fmt(price)} ${plan === "year" ? "a year" : "a month"}. Cancel anytime.`
    : `Billed ${plan === "year" ? "yearly" : "monthly"}. Cancel anytime in Settings.`;

  return (
    <div
      className="ob-root"
      data-paywall={onPaywall}
      data-dragging={dragging}
      data-reduced={reduced}
      style={{ "--ob-ground": ground, "--ob-ink": ink } as CSSProperties}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="ob-top">
        {onPaywall ? (
          <button type="button" className="ob-link" onClick={() => play([{ f: 900, d: 0.02, g: 0.02 }], true)}>
            Restore
          </button>
        ) : (
          <span className="ob-brand">
            <svg viewBox="0 0 20 20" aria-hidden>
              <rect x="2" y="12.5" width="16" height="5" rx="1.6" />
              <rect x="4" y="7" width="12" height="4.5" rx="1.5" />
              <rect x="6.5" y="2" width="7" height="4" rx="1.4" />
            </svg>
            Ordo
          </span>
        )}
        <button
          type="button"
          className="ob-link"
          onClick={() => {
            setAuto(false);
            go(onPaywall ? 0 : N - 1, true);
          }}
        >
          {onPaywall ? "Back to tour" : "Skip"}
        </button>
      </header>

      <div
        className="ob-pager"
        role="region"
        aria-roledescription="carousel"
        aria-label="Welcome to Ordo"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") (setAuto(false), go(page + 1, true));
          if (e.key === "ArrowLeft") (setAuto(false), go(page - 1, true));
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
      >
        {PAGES.map((p, i) => {
          const off = (i - page) * W + drag;
          return (
            <section
              key={p.label}
              className="ob-page"
              aria-hidden={i !== page}
              style={{ transform: `translateX(${off}px)`, color: p.ink }}
            >
              <div className="ob-photo" style={{ transform: `translateX(${(-off * 0.42).toFixed(1)}px)` }}>
                <img src={images[i]} alt="" draggable={false} />
              </div>
              <div className="ob-copy" data-on={i === page}>
                <p className="ob-label">{p.label}</p>
                <h2 className="ob-title">{p.title}</h2>
                <p className="ob-body">{p.body}</p>
              </div>
            </section>
          );
        })}

        <section className="ob-page ob-pay" aria-hidden={page !== 3} style={{ transform: `translateX(${(3 - page) * W + drag}px)` }}>
          <p className="ob-kicker">Ordo Pro</p>
          <h2 className="ob-pay-title">Plan every day without planning every day.</h2>
          <ul className="ob-feats">
            {[
              ["Auto-planned days", "built from your calendar and list"],
              ["Guarded focus blocks", "unlimited, with Do Not Disturb"],
              ["Capture from anywhere", "mail, voice, Share Sheet, Watch"],
            ].map(([a, b], i) => (
              <li key={a}>
                <i style={{ background: PAGES[i].ground }}>
                  <img src={images[i]} alt="" draggable={false} />
                </i>
                <span>
                  <b>{a}</b>
                  {b}
                </span>
              </li>
            ))}
          </ul>

          <div className="ob-plans" role="radiogroup" aria-label="Plan">
            <button
              type="button"
              role="radio"
              aria-checked={plan === "year"}
              className="ob-plan"
              onClick={() => {
                setPlan("year");
                play([{ f: 760, d: 0.03, g: 0.035, type: "triangle" }], true);
              }}
            >
              <span className="ob-radio" aria-hidden />
              <span className="ob-plan-name">
                Yearly <em>Save {save}%</em>
              </span>
              <span className="ob-plan-sub">
                {currency}
                {fmt(perMonth)} a month, billed yearly
              </span>
              <span className="ob-plan-price">
                {currency}
                {fmt(yearly)}
              </span>
            </button>
            <button
              type="button"
              role="radio"
              aria-checked={plan === "month"}
              className="ob-plan"
              onClick={() => {
                setPlan("month");
                play([{ f: 640, d: 0.03, g: 0.035, type: "triangle" }], true);
              }}
            >
              <span className="ob-radio" aria-hidden />
              <span className="ob-plan-name">Monthly</span>
              <span className="ob-plan-sub">Cancel anytime</span>
              <span className="ob-plan-price">
                {currency}
                {fmt(monthly)}
              </span>
            </button>
          </div>

          <label className="ob-trial">
            <span>
              <b>Free for 7 days</b>
              {trial ? "We'll remind you on 22 Nov" : "Pay today, no trial"}
            </span>
            <input
              type="checkbox"
              role="switch"
              checked={trial}
              onChange={(e) => {
                setTrial(e.target.checked);
                play(e.target.checked ? [{ f: 880, to: 1180, d: 0.04, g: 0.035 }] : [{ f: 1180, to: 820, d: 0.04, g: 0.03 }], true);
              }}
            />
            <i className="ob-switch" aria-hidden />
          </label>

          <ol className="ob-steps" data-on={trial} aria-hidden={!trial}>
            <li>
              <b>Today</b>Full access
            </li>
            <li>
              <b>22 Nov</b>Reminder
            </li>
            <li>
              <b>24 Nov</b>
              {currency}
              {fmt(price)} billed
            </li>
          </ol>
        </section>
      </div>

      <footer className="ob-foot">
        <div className="ob-bars" aria-hidden data-hide={onPaywall}>
          {PAGES.map((p, i) => (
            <i key={p.label}>
              <b
                key={`${i}-${page}-${auto}`}
                data-state={i < page ? "done" : i === page ? (auto ? "run" : "done") : "todo"}
              />
            </i>
          ))}
        </div>
        <button
          type="button"
          className="ob-cta"
          onClick={() => {
            setAuto(false);
            if (!onPaywall) go(page + 1, true);
            else play([{ f: 660, d: 0.05, g: 0.04 }, { f: 990, d: 0.06, g: 0.035, at: 0.06 }], true);
          }}
        >
          <span key={cta}>{cta}</span>
        </button>
        <p className="ob-fine" data-hide={!onPaywall}>
          <span key={fine}>{fine}</span>
        </p>
      </footer>
      <div className="ob-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="ob-status" aria-hidden>
      <span className="ob-time">9:41</span>
      <span className="ob-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="17.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&display=swap');

.ob-root {
  --ob-pay-ink: #141414;
  --ob-grey: #6f6f6f;
  --ob-rule: rgba(20,20,20,.1);
  --ob-spring: cubic-bezier(.32,1.2,.42,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: var(--ob-ground); color: var(--ob-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  transition: background-color .5s ease;
  user-select: none; -webkit-user-select: none;
}
.ob-root[data-dragging="true"] { transition: none; }
:where(.ob-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ob-root button:focus-visible, .ob-pager:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; border-radius: 14px; }
.ob-pager:focus-visible { outline-offset: -4px; }
:where(.ob-root) p, :where(.ob-root) h2, :where(.ob-root) ul, :where(.ob-root) ol { margin: 0; padding: 0; list-style: none; }
.ob-root img { max-width: none; }

.ob-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 6; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; color: var(--ob-ink); transition: color .4s; }
.ob-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.ob-sys { display: flex; gap: 6px; align-items: center; }
.ob-sys svg { fill: currentColor; display: block; }

.ob-top { position: absolute; top: 56px; left: 20px; right: 12px; height: 44px; z-index: 5; display: flex; align-items: center; justify-content: space-between; color: var(--ob-ink); transition: color .4s; }
.ob-brand { display: inline-flex; align-items: center; gap: 7px; font-family: "Bricolage Grotesque", system-ui, sans-serif; font-weight: 700; font-size: 19px; letter-spacing: -.03em; }
.ob-brand svg { width: 19px; height: 19px; fill: currentColor; }
.ob-link { height: 44px; padding: 0 10px !important; font-size: 16px; font-weight: 500; opacity: .82; }
.ob-link:active { opacity: .5; }

.ob-pager { position: absolute; inset: 0; touch-action: pan-y; cursor: grab; }
.ob-root[data-dragging="true"] .ob-pager { cursor: grabbing; }
.ob-page { position: absolute; inset: 0; overflow: hidden; transition: transform .62s var(--ob-spring); will-change: transform; }
.ob-root[data-dragging="true"] .ob-page, .ob-root[data-dragging="true"] .ob-photo { transition: none; }
.ob-root[data-reduced="true"] .ob-page, .ob-root[data-reduced="true"] .ob-photo { transition: none; }
.ob-photo { position: absolute; left: -20px; right: -20px; top: 40px; height: 430px; transition: transform .62s var(--ob-spring); pointer-events: none;
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 70px, #000 80%, transparent 100%);
          mask-image: linear-gradient(180deg, transparent 0, #000 70px, #000 80%, transparent 100%); }
.ob-photo img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 52%; display: block; }
.ob-copy { position: absolute; left: 24px; right: 24px; top: 466px; }
.ob-label { font-size: 15px; font-weight: 600; opacity: .72; }
.ob-title { margin-top: 10px !important; font-family: "Bricolage Grotesque", system-ui, sans-serif; font-size: 37px; line-height: 1.02; font-weight: 680; letter-spacing: -.014em; font-variation-settings: "opsz" 96, "wdth" 85; text-wrap: balance; }
.ob-body { margin-top: 14px !important; font-size: 16px; line-height: 1.42; opacity: .82; max-width: 330px; text-wrap: pretty; }
.ob-copy > * { transition: transform .7s var(--ob-spring), opacity .5s ease; }
.ob-copy[data-on="false"] > * { opacity: 0; transform: translateY(14px); }
.ob-copy[data-on="false"] .ob-title { transition-delay: 0s; }
.ob-copy[data-on="true"] .ob-title { transition-delay: .06s; }
.ob-copy[data-on="true"] .ob-body { transition-delay: .12s; }

.ob-pay { color: var(--ob-pay-ink); padding: 112px 20px 0; }
.ob-kicker { font-size: 15px; font-weight: 600; color: var(--ob-grey); padding-left: 4px !important; }
.ob-pay-title { margin-top: 8px !important; padding-left: 4px !important; font-family: "Bricolage Grotesque", system-ui, sans-serif; font-size: 31px; line-height: 1.04; font-weight: 680; letter-spacing: -.014em; font-variation-settings: "opsz" 96, "wdth" 85; text-wrap: balance; }
.ob-feats { margin-top: 20px !important; display: grid; gap: 12px; padding-left: 4px !important; }
.ob-feats li { display: flex; align-items: center; gap: 13px; }
.ob-feats i { width: 42px; height: 42px; border-radius: 12px; overflow: hidden; flex: none; }
.ob-feats i img { width: 100%; height: 100%; object-fit: cover; display: block; transform: scale(1.35); }
.ob-feats span { font-size: 14px; color: var(--ob-grey); line-height: 1.25; }
.ob-feats b { display: block; font-size: 16px; font-weight: 600; color: var(--ob-pay-ink); letter-spacing: -.01em; }

.ob-plans { margin-top: 22px; display: grid; gap: 10px; }
.ob-plan {
  position: relative; display: grid; grid-template-columns: 26px 1fr auto; grid-template-rows: auto auto; column-gap: 10px; row-gap: 2px;
  align-items: center; text-align: left; min-height: 66px; padding: 11px 16px 11px 14px !important; border-radius: 16px;
  box-shadow: inset 0 0 0 1px var(--ob-rule); transition: box-shadow .25s ease, transform .3s var(--ob-spring);
}
.ob-plan:active { transform: scale(.98); }
.ob-plan[aria-checked="true"] { box-shadow: inset 0 0 0 2px var(--ob-pay-ink); }
.ob-radio { grid-row: span 2; width: 22px; height: 22px; border-radius: 50%; box-shadow: inset 0 0 0 1.5px rgba(20,20,20,.28); position: relative; transition: box-shadow .25s; }
.ob-radio::after { content: ""; position: absolute; inset: 5px; border-radius: 50%; background: var(--ob-pay-ink); transform: scale(0); transition: transform .35s var(--ob-spring); }
.ob-plan[aria-checked="true"] .ob-radio { box-shadow: inset 0 0 0 1.5px var(--ob-pay-ink); }
.ob-plan[aria-checked="true"] .ob-radio::after { transform: scale(1); }
.ob-plan-name { font-size: 17px; font-weight: 600; letter-spacing: -.01em; display: flex; align-items: center; gap: 8px; }
.ob-plan-name em { font-style: normal; font-size: 12px; font-weight: 600; padding: 3px 7px; border-radius: 6px; background: #fa4211; color: #fff; }
.ob-plan-sub { grid-column: 2; font-size: 13px; color: var(--ob-grey); font-variant-numeric: tabular-nums; }
.ob-plan-price { grid-column: 3; grid-row: 1 / span 2; font-size: 17px; font-weight: 600; font-variant-numeric: tabular-nums; }

.ob-trial { position: relative; margin-top: 14px; display: flex; align-items: center; justify-content: space-between; min-height: 56px; padding: 0 4px; cursor: pointer; }
.ob-trial span { font-size: 13px; color: var(--ob-grey); line-height: 1.3; }
.ob-trial b { display: block; font-size: 16px; font-weight: 600; color: var(--ob-pay-ink); }
.ob-trial input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.ob-switch { width: 52px; height: 32px; border-radius: 16px; background: rgba(20,20,20,.14); position: relative; flex: none; transition: background .3s ease; }
.ob-switch::after { content: ""; position: absolute; top: 2px; left: 2px; width: 28px; height: 28px; border-radius: 14px; background: #fff; box-shadow: 0 3px 8px rgba(0,0,0,.16), 0 0 0 .5px rgba(0,0,0,.04); transition: transform .4s var(--ob-spring), width .2s ease; }
.ob-trial:active .ob-switch::after { width: 34px; }
.ob-trial input:checked + .ob-switch { background: #fa4211; }
.ob-trial input:checked + .ob-switch::after { transform: translateX(20px); }
.ob-trial:active input:checked + .ob-switch::after { transform: translateX(14px); }
.ob-trial input:focus-visible + .ob-switch { outline: 2px solid var(--ob-pay-ink); outline-offset: 3px; }

.ob-steps { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); margin-top: 6px !important; padding: 0 4px !important; transition: opacity .35s ease, transform .5s var(--ob-spring), max-height .45s ease; max-height: 60px; overflow: hidden; }
.ob-steps::before { content: ""; position: absolute; left: 9px; right: 30%; top: 5px; height: 2px; background: linear-gradient(90deg, #fa4211 0 50%, rgba(20,20,20,.12) 50%); border-radius: 1px; }
.ob-steps[data-on="false"] { opacity: 0; transform: translateY(-8px); max-height: 0; }
.ob-steps li { position: relative; padding: 18px 8px 0 0; white-space: nowrap; font-size: 12px; color: var(--ob-grey); line-height: 1.3; font-variant-numeric: tabular-nums; }
.ob-steps li::before { content: ""; position: absolute; top: 0; left: 0; width: 12px; height: 12px; border-radius: 50%; background: #fff; box-shadow: inset 0 0 0 2px rgba(20,20,20,.2); }
.ob-steps li:first-child::before { background: #fa4211; box-shadow: none; }
.ob-steps b { display: block; font-size: 13px; color: var(--ob-pay-ink); font-weight: 600; }

.ob-foot { position: absolute; left: 20px; right: 20px; bottom: 34px; z-index: 5; }
.ob-bars { display: flex; gap: 6px; margin: 0 4px 18px; transition: opacity .3s ease; }
.ob-bars[data-hide="true"] { opacity: 0; }
.ob-bars i { flex: 1; height: 3px; border-radius: 2px; background: color-mix(in oklab, var(--ob-ink) 26%, transparent); overflow: hidden; }
.ob-bars b { display: block; height: 100%; background: var(--ob-ink); transform-origin: left; transform: scaleX(0); }
.ob-bars b[data-state="done"] { transform: scaleX(1); transition: transform .3s ease; }
.ob-bars b[data-state="run"] { animation: ob-fill 3.4s linear forwards; }
@keyframes ob-fill { to { transform: scaleX(1); } }
.ob-cta {
  width: 100%; height: 58px; border-radius: 29px; background: #141414 !important; color: #fff !important;
  font-size: 17px; font-weight: 600; letter-spacing: -.01em; overflow: hidden;
  box-shadow: 0 1px 0 rgba(255,255,255,.12) inset, 0 12px 24px -12px rgba(0,0,0,.45);
  transition: transform .3s var(--ob-spring);
}
.ob-cta:active { transform: scale(.97); }
.ob-cta span { display: inline-block; animation: ob-swap .45s var(--ob-spring); }
@keyframes ob-swap { from { transform: translateY(60%); opacity: 0; } }
.ob-fine { height: 34px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 12px; color: var(--ob-grey); transition: opacity .3s; font-variant-numeric: tabular-nums; }
.ob-fine[data-hide="true"] { opacity: 0; }
.ob-fine span { animation: ob-swap .4s var(--ob-spring); }
.ob-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--ob-ink); z-index: 6; transition: background .4s; }

@media (prefers-reduced-motion: reduce) {
  .ob-cta span, .ob-fine span, .ob-bars b[data-state="run"] { animation: none; }
  .ob-copy > * { transition: none; }
}
`;
