"use client";
// Construct Design · lumen. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=lumen

/**
 * LUMEN · website hero
 *
 * The first screen of a business account for founders: a card for every
 * teammate and tool, each with its own limit, receipts that match themselves,
 * and a runway number that moves with every payment.
 *
 * The scene is a real desk by a window: a photographed plate (plaster wall,
 * stone desk, hard morning light in bars), a card of smoked glass floating
 * over the desk, and a branch out of focus right in front of the lens. The
 * card is drawn in CSS, so it is real glass: the wall's light shows through
 * it, blurred; its rim is lit; a highlight slides across as it tilts toward
 * your pointer; and it throws a tinted shadow on the stone. The three planes
 * slide apart a little as you move.
 *
 * Every few seconds (or when you tap the card) a payment lands: rings ripple
 * through the glass, the payment slides out under the card and its receipt
 * matches itself, this month's burn rolls up, the limit of that tool or
 * teammate fills, and the runway shortens by exactly what the payment cost.
 *
 * One file, React only. Inter Tight from Google Fonts (in the CSS).
 *
 *   <Lumen />
 *   <Lumen holder="Lucas Berg" company="Fieldnote" tint="#1b2430" />
 *
 * Props
 *   scene      the desk, landscape                    "/design/websites/lumen/scene.webp"
 *   sceneTall  the desk, portrait (phones)            "/design/websites/lumen/scene-tall.webp"
 *   leaf       the branch near the lens (cut-out)     "/design/websites/lumen/leaf.webp"
 *   brand      the wordmark                           "Lumen"
 *   holder     name on the card                       "Maya Okafor"
 *   company    company on the card                    "Northwind Labs"
 *   tint       the colour of the glass                "#0b3b2e"
 *   cta        the main button                        "Open an account"
 *   sound      a glass chime on a payment you make, a tick on the switch (after a gesture, honours the gallery mute)  true
 *   onCta      called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries recompose it for a phone. Reduced motion: the card
 * and the light hold still; payments still land, without the roll.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

type Props = {
  scene?: string;
  sceneTall?: string;
  leaf?: string;
  brand?: string;
  holder?: string;
  company?: string;
  tint?: string;
  cta?: string;
  sound?: boolean;
  onCta?: () => void;
};

// name, spent so far this month, monthly limit
const TOOLS: [string, number, number][] = [
  ["OpenAI", 1527.6, 2500],
  ["AWS", 2310.4, 4000],
  ["Vercel", 160, 400],
  ["Figma", 45, 180],
];
const PEOPLE: [string, number, number][] = [
  ["Maya Okafor", 1840.2, 3000],
  ["Jonas Weber", 912.5, 2500],
  ["Ines Duarte", 388, 800],
  ["Ops agent", 61.4, 200],
];
// merchant, what it was, amount, index in TOOLS, index in PEOPLE
const PAYMENTS: [string, string, number, number, number][] = [
  ["OpenAI", "API usage", 212.4, 0, 0],
  ["Vercel", "Pro plan, 4 seats", 80, 2, 1],
  ["AWS", "eu-central-1", 684.72, 1, 1],
  ["Figma", "3 editor seats", 45, 3, 2],
  ["OpenAI", "Batch run", 38.6, 0, 3],
  ["Vercel", "Bandwidth", 64, 2, 0],
  ["AWS", "S3 storage", 121.3, 1, 1],
  ["Figma", "Dev Mode seat", 25, 3, 2],
];
const BURN = 18412.6; // spent this month before the hero loads
const CASH = 264180; // in the account
const RATE = 18604; // what a month costs, trailing
const RECEIPTS = 212;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const fmt = (n: number, d = 2) => n.toLocaleString("en-IE", { minimumFractionDigits: d, maximumFractionDigits: d });

function Roll({ value }: { value: string }) {
  // Each digit is a column of 0–9 that rolls to its place; other characters sit still.
  return (
    <span className="lm-roll" aria-label={value}>
      {value.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="lm-digit" aria-hidden>
            <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} aria-hidden>
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  useEffect(() => {
    const arm = () => {
      armed.current = true;
    };
    window.addEventListener("pointerdown", arm);
    window.addEventListener("keydown", arm);
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
    };
  }, []);
  // notes: [frequency, delay in seconds]
  return useCallback(
    (notes: [number, number][], gain = 0.04) => {
      if (!enabled || !armed.current) return;
      if (document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!ctx.current) ctx.current = new AC();
        const ac = ctx.current;
        if (ac.state === "suspended") void ac.resume();
        const t = ac.currentTime;
        notes.forEach(([f, at]) => {
          const o = ac.createOscillator();
          const g = ac.createGain();
          o.type = "sine";
          o.frequency.value = f;
          const s = t + at;
          g.gain.setValueAtTime(0.0001, s);
          g.gain.exponentialRampToValueAtTime(gain, s + 0.005);
          g.gain.exponentialRampToValueAtTime(0.0001, s + 0.055);
          o.connect(g).connect(ac.destination);
          o.start(s);
          o.stop(s + 0.07);
        });
      } catch {
        /* no audio here */
      }
    },
    [enabled],
  );
}

export default function Lumen({
  scene = "/design/websites/lumen/scene.webp",
  sceneTall = "/design/websites/lumen/scene-tall.webp",
  leaf = "/design/websites/lumen/leaf.webp",
  brand = "Lumen",
  holder = "Maya Okafor",
  company = "Northwind Labs",
  tint = "#0b3b2e",
  cta = "Open an account",
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const [step, setStep] = useState(0); // how many payments have landed (0–8, then it starts over)
  const [pulse, setPulse] = useState(0);
  const [matched, setMatched] = useState(false);
  const [view, setView] = useState<"tools" | "people">("tools");
  const play = useSound(sound);
  const matchTimer = useRef(0);

  const pay = useCallback(
    (byHand: boolean) => {
      // Demo: after the eighth payment the month starts over, so the limits never run out.
      setStep((s) => (s >= PAYMENTS.length ? 1 : s + 1));
      setPulse((p) => p + 1);
      setMatched(false);
      window.clearTimeout(matchTimer.current);
      // The receipt is found and matched a moment after the payment.
      matchTimer.current = window.setTimeout(() => {
        setMatched(true);
        if (byHand) play([[2637, 0]], 0.03);
      }, 950);
      if (byHand) {
        play([
          [1568, 0],
          [2093, 0.05],
        ]);
      }
    },
    [play],
  );

  // A payment every 4.8 s while the hero is on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    const first = window.setTimeout(() => pay(false), 1200);
    const id = window.setInterval(() => visible && !document.hidden && pay(false), 4800);
    return () => {
      io.disconnect();
      window.clearTimeout(first);
      window.clearInterval(id);
      window.clearTimeout(matchTimer.current);
    };
  }, [pay]);

  // The card tilts toward the pointer on an eased spring, and the planes of the scene slide apart; all settle back when it leaves.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const ease = () => {
      x += (tx - x) * 0.07;
      y += (ty - y) * 0.07;
      el.style.setProperty("--lm-px", x.toFixed(3));
      el.style.setProperty("--lm-py", y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(ease) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      if (!raf) raf = requestAnimationFrame(ease);
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(ease);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Everything on screen follows from how many payments have landed.
  const done = PAYMENTS.slice(0, step);
  const spent = done.reduce((a, p) => a + p[2], 0);
  const last = step > 0 ? PAYMENTS[step - 1] : null;
  const burn = BURN + spent;
  const runway = (CASH - spent) / (RATE + spent * 0.5); // months, at this month's pace
  const out = 2026 * 12 + 10 + Math.round(runway); // counted from November 2026
  const outLabel = `${MONTHS[out % 12]} ${Math.floor(out / 12)}`;
  const rows = (view === "tools" ? TOOLS : PEOPLE).map(([name, base, limit], i) => {
    const used = base + done.filter((p) => p[view === "tools" ? 3 : 4] === i).reduce((a, p) => a + p[2], 0);
    return { name, used, limit, hot: !!last && last[view === "tools" ? 3 : 4] === i };
  });
  const receipts = RECEIPTS + step - (last && !matched ? 1 : 0);

  return (
    <div
      ref={root}
      className="lm-root"
      style={{ "--lm-tint": tint, "--lm-scene": `url(${scene})`, "--lm-scene-tall": `url(${sceneTall})` } as CSSProperties}
    >
      <style>{css}</style>
      <div className="lm-plate" aria-hidden />
      <div className="lm-wash" aria-hidden />

      <div className="lm-stage">
        <div className="lm-shadow" aria-hidden>
          <i />
        </div>
        <button type="button" className="lm-card" onClick={() => pay(true)} aria-label="Pay with the card">
          <span className="lm-thick" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="lm-glass" aria-hidden>
            <span className="lm-c-brand">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="M12 3.8a8.2 8.2 0 0 1 0 16.4Z" fill="currentColor" />
              </svg>
              {brand.toLowerCase()}
            </span>
            <span className="lm-c-kind">Business</span>
            <svg className="lm-c-chip" viewBox="0 0 46 36">
              <defs>
                <linearGradient id={`${uid}c`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#f6f8f8" />
                  <stop offset=".45" stopColor="#aeb9bc" />
                  <stop offset=".7" stopColor="#e6ecec" />
                  <stop offset="1" stopColor="#9aa6a9" />
                </linearGradient>
              </defs>
              <rect x=".5" y=".5" width="45" height="35" rx="7" fill={`url(#${uid}c)`} stroke="rgba(0,0,0,.35)" />
              <path d="M.5 12.5h14.5M.5 23.5h14.5M31 12.5h14.5M31 23.5h14.5M15 4v28M31 4v28M15 18h16" fill="none" stroke="rgba(30,40,42,.5)" />
            </svg>
            <svg className="lm-c-wave" viewBox="0 0 24 24">
              <path d="M6 8.5a6 6 0 0 1 0 7M10 6a10 10 0 0 1 0 12M14 3.5a14 14 0 0 1 0 17" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span className="lm-c-name">
              {holder}
              <small>{company}</small>
            </span>
            <span className="lm-c-num">•••• 4417</span>
            <span className="lm-spec" />
            <span className="lm-ripple" key={pulse} data-on={pulse ? "" : undefined}>
              <i />
              <i />
            </span>
          </span>
        </button>

        <div className="lm-toast" key={`t${pulse}`} data-on={last ? "" : undefined} aria-live="polite">
          {last ? (
            <>
              <span className="lm-toast-dot" aria-hidden>
                {last[0].charAt(0)}
              </span>
              <span className="lm-toast-name">
                {last[0]}
                <small>
                  {last[1]} · {PEOPLE[last[4]][0]}
                </small>
              </span>
              <span className="lm-toast-amt">
                −€{fmt(last[2])}
                <small className={matched ? "is-ok" : ""}>
                  <svg viewBox="0 0 12 12" aria-hidden>
                    <path d="M2.5 6.3l2.3 2.3 4.7-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {matched ? "Receipt matched" : "Finding receipt"}
                </small>
              </span>
            </>
          ) : null}
        </div>
      </div>

      <img className="lm-leaf" src={leaf} alt="" aria-hidden draggable={false} />
      <div className="lm-grain" aria-hidden />

      <header className="lm-nav">
        <a className="lm-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="8.2" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3.8a8.2 8.2 0 0 1 0 16.4Z" fill="currentColor" />
          </svg>
          {brand}
        </a>
        <nav className="lm-links" aria-label="Main">
          <a href="#">Cards</a>
          <a href="#">Limits</a>
          <a href="#">Receipts</a>
          <a href="#">Runway</a>
          <a href="#">Pricing</a>
        </nav>
        <div className="lm-nav-end">
          <a className="lm-login" href="#">
            Log in
          </a>
          <button type="button" className="lm-ghost" onClick={onCta}>
            {cta}
          </button>
        </div>
      </header>

      <div className="lm-copy">
        <p className="lm-eyebrow">
          <b>New</b> Cards for your AI agents, with a hard cap
        </p>
        <h1 className="lm-title">
          The company card that <span>knows your runway.</span>
        </h1>
        <p className="lm-sub">
          A business account with a card for every teammate and tool. Each gets its own limit, receipts match themselves, and every payment shows what it did to your runway.
        </p>
        <div className="lm-actions">
          <button type="button" className="lm-btn" onClick={onCta}>
            {cta}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="lm-note">Free until you raise · IBAN in 10 minutes</span>
        </div>
      </div>

      <aside className="lm-side lm-burn" aria-label="This month's burn and limits">
        <p className="lm-label">Burn in November</p>
        <p className="lm-num">
          <span className="lm-cur">€</span>
          <Roll value={fmt(burn)} />
        </p>
        <p className="lm-foot">
          €{fmt(burn / 18, 0)} a day<span> · 12 days left</span>
        </p>
        <div className="lm-switch" role="radiogroup" aria-label="Limits by" data-view={view}>
          <i aria-hidden />
          {(["tools", "people"] as const).map((v) => (
            <button
              key={v}
              type="button"
              role="radio"
              aria-checked={view === v}
              onClick={() => {
                if (v !== view) play([[v === "tools" ? 1320 : 1760, 0]], 0.03);
                setView(v);
              }}
            >
              {v === "tools" ? "By tool" : "By teammate"}
            </button>
          ))}
        </div>
        <ul className="lm-limits">
          {rows.map((r) => (
            <li key={r.name} className={r.hot ? "is-hot" : ""}>
              <span>{r.name}</span>
              <span className="lm-lim-n">
                {fmt(r.used, 0)} <em>/ {fmt(r.limit, 0)}</em>
              </span>
              <span className="lm-meter" aria-hidden>
                <i style={{ width: `${Math.min(100, (r.used / r.limit) * 100)}%` }} />
              </span>
            </li>
          ))}
        </ul>
      </aside>

      <aside className="lm-side lm-run" aria-label="Runway">
        <p className="lm-label">Runway</p>
        <p className="lm-num">
          <Roll value={runway.toFixed(1)} />
          <span className="lm-unit">months</span>
        </p>
        <p className="lm-foot">
          Cash out {outLabel}
          <span> · €{fmt(CASH - spent, 0)} left</span>
        </p>
        <div className="lm-strip" aria-hidden>
          {Array.from({ length: 18 }, (_, i) => (
            <i key={i} style={{ "--lm-on": Math.max(0, Math.min(1, runway - i)) } as CSSProperties} />
          ))}
        </div>
        <p className="lm-strip-foot" aria-hidden>
          <span>Nov 2026</span>
          <span>18 mo</span>
        </p>
        <p className="lm-receipts">
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M4 1.8h8v12.4l-2-1.3-2 1.3-2-1.3-2 1.3Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M6.3 7.6l1.3 1.3 2.3-2.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>
            <b>
              {receipts} of {RECEIPTS + step}
            </b>{" "}
            receipts matched
          </span>
        </p>
        <p className="lm-receipts lm-next">
          <svg viewBox="0 0 16 16" aria-hidden>
            <rect x="2.2" y="3.2" width="11.6" height="10.6" rx="2.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
            <path d="M2.2 6.6h11.6M5.4 1.8v2.6M10.6 1.8v2.6" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <span>
            Next bill <b>AWS · €2,400</b> · 1 Dec
          </span>
        </p>
      </aside>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .14 0 0 0 0 .18 0 0 0 .5 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&display=swap');

.lm-root {
  --lm-px: 0; --lm-py: 0; --lm-tint: #0b3b2e;
  --lm-ink: #0b1115; --lm-ink2: rgba(11,17,21,.64);
  --lm-edge: #8df0c8; --lm-go: #0a7a52;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden; overflow: clip;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #cfd6dd; color: var(--lm-ink);
  font-family: "Inter Tight", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
@supports (color: oklch(from red l c h)) {
  /* the lit rim of the glass and the "done" colour both come from the tint */
  .lm-root { --lm-edge: oklch(from var(--lm-tint) .88 .13 h); --lm-go: oklch(from var(--lm-tint) .5 .13 h); }
}

/* Far plane: the desk and the wall. It drifts against the pointer. */
.lm-plate {
  position: absolute; inset: -2.5%; z-index: 0; pointer-events: none;
  background: var(--lm-scene) 50% 62% / cover no-repeat;
  transform: translate3d(calc(var(--lm-px) * -12px), calc(var(--lm-py) * -7px), 0);
}
.lm-wash {
  position: absolute; inset: 0; z-index: 0; pointer-events: none;
  background:
    linear-gradient(180deg, rgba(236,241,245,.62) 0%, rgba(236,241,245,.3) 26%, rgba(236,241,245,0) 48%),
    radial-gradient(120% 90% at 50% 40%, transparent 55%, rgba(60,78,96,.24) 100%);
}
.lm-grain { position: absolute; inset: 0; z-index: 5; pointer-events: none; background: ${GRAIN}; opacity: .16; mix-blend-mode: multiply; }

/* Near plane: a branch right in front of the lens, out of focus. */
.lm-leaf {
  position: absolute; z-index: 4; right: -10cqi; top: 4.5cqi; width: 33cqi; height: auto; pointer-events: none; user-select: none;
  filter: blur(9px) brightness(.78) saturate(.7);
  transform: translate3d(calc(var(--lm-px) * 30px), calc(var(--lm-py) * 16px), 0);
  transform-origin: 100% 0; animation: lm-sway 9s ease-in-out infinite alternate;
}
@keyframes lm-sway { from { rotate: -1.6deg; } to { rotate: 1.8deg; } }

/* ------------------------------------------------------------ the card */
.lm-stage {
  --lm-w: 39cqi;
  position: absolute; z-index: 3; left: 50%; top: 41.5%; width: var(--lm-w); margin-left: calc(var(--lm-w) / -2);
  aspect-ratio: 1.586; perspective: 1500px;
}
.lm-card {
  all: unset; box-sizing: border-box; position: absolute; inset: 0; display: block; cursor: pointer; border-radius: 4.4% / 7%;
  transform-style: preserve-3d;
  transform: rotateX(calc(10deg + var(--lm-py) * -10deg)) rotateY(calc(-15deg + var(--lm-px) * 16deg)) rotateZ(-4deg);
  animation: lm-float 7s ease-in-out infinite alternate;
  -webkit-tap-highlight-color: transparent;
}
@keyframes lm-float { from { translate: 0 -.5cqi; } to { translate: 0 .5cqi; } }
.lm-card:focus-visible { outline: 2px solid var(--lm-ink); outline-offset: 8px; }
.lm-card:active .lm-glass { scale: .985; }
/* The thickness of the glass: its edge is the brightest, greenest part, as with real glass. */
.lm-thick i { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(120deg, #fff, var(--lm-edge) 30%, color-mix(in srgb, var(--lm-tint) 70%, var(--lm-edge)) 70%, var(--lm-edge)); }
.lm-thick { position: absolute; inset: 0; border-radius: inherit; transform-style: preserve-3d; }
.lm-thick i:nth-child(1) { transform: translateZ(-2px); opacity: .9; }
.lm-thick i:nth-child(2) { transform: translateZ(-4px); opacity: .8; }
.lm-thick i:nth-child(3) { transform: translateZ(-6px); opacity: .9; box-shadow: 0 0 0 .5px rgba(0,0,0,.25); }
.lm-glass {
  position: absolute; inset: 0; border-radius: inherit; overflow: hidden; color: rgba(240,255,249,.92);
  background:
    linear-gradient(140deg, color-mix(in srgb, var(--lm-tint) 58%, transparent) 0%, color-mix(in srgb, var(--lm-tint) 80%, transparent) 42%, color-mix(in srgb, var(--lm-tint) 88%, #000) 100%);
  backdrop-filter: blur(7px) saturate(1.6) brightness(1.06); -webkit-backdrop-filter: blur(7px) saturate(1.6) brightness(1.06);
  box-shadow:
    inset 1.5px 1.5px 0 rgba(255,255,255,.72), inset -1px -1px 0 color-mix(in srgb, var(--lm-edge) 55%, transparent),
    inset 0 0 0 1px rgba(255,255,255,.1), inset 0 0 calc(var(--lm-w) * .08) color-mix(in srgb, var(--lm-edge) 20%, transparent);
  transition: scale .3s cubic-bezier(.3,1.6,.5,1);
}
.lm-glass > * { position: absolute; }
.lm-c-brand { left: 7.4%; top: 10%; display: inline-flex; align-items: center; gap: .32em; font-size: calc(var(--lm-w) * .062); font-weight: 600; letter-spacing: -.04em; text-shadow: 0 1px 0 rgba(0,0,0,.3); }
.lm-c-brand svg { width: .92em; height: .92em; }
.lm-c-kind { right: 7.4%; top: 11.6%; font-size: calc(var(--lm-w) * .03); font-weight: 500; letter-spacing: .16em; text-transform: uppercase; opacity: .72; }
.lm-c-chip { left: 7.4%; top: 39%; width: 13.4%; filter: drop-shadow(0 1px 1px rgba(0,0,0,.4)); }
.lm-c-wave { left: 24.5%; top: 42.5%; width: 6.4%; opacity: .7; }
.lm-c-name { left: 7.4%; bottom: 10%; display: grid; gap: .2em; font-size: calc(var(--lm-w) * .034); font-weight: 500; letter-spacing: .12em; text-transform: uppercase; text-shadow: 0 1px 0 rgba(0,0,0,.35); }
.lm-c-name small { font-size: .84em; letter-spacing: .1em; opacity: .62; }
.lm-c-num { right: 7.4%; bottom: 10%; font-size: calc(var(--lm-w) * .034); font-weight: 500; letter-spacing: .14em; font-variant-numeric: tabular-nums; text-shadow: 0 1px 0 rgba(0,0,0,.35); }
/* The window's bars crossing the glass, and a highlight that follows the tilt. */
.lm-spec {
  inset: 0; pointer-events: none; mix-blend-mode: screen;
  background:
    linear-gradient(calc(124deg + var(--lm-px) * 8deg),
      rgba(255,255,255,0) calc(14% + var(--lm-px) * 16%), rgba(255,255,255,.3) calc(15% + var(--lm-px) * 16%), rgba(255,255,255,.2) calc(30% + var(--lm-px) * 16%), rgba(255,255,255,0) calc(31% + var(--lm-px) * 16%),
      rgba(255,255,255,0) calc(40% + var(--lm-px) * 16%), rgba(255,255,255,.2) calc(41% + var(--lm-px) * 16%), rgba(255,255,255,.1) calc(54% + var(--lm-px) * 16%), rgba(255,255,255,0) calc(55% + var(--lm-px) * 16%)),
    radial-gradient(70% 60% at calc(18% + var(--lm-px) * 34%) calc(4% + var(--lm-py) * 22%), rgba(255,255,255,.34), rgba(255,255,255,0) 70%);
}
/* A payment: two rings spread through the glass from the contactless mark, and a band of light crosses it. */
.lm-ripple { inset: 0; pointer-events: none; mix-blend-mode: screen; }
.lm-ripple i {
  position: absolute; left: 27.7%; top: 50%; width: 9%; aspect-ratio: 1; margin: -4.5% 0 0 -4.5%; border-radius: 50%;
  box-shadow: 0 0 0 1px rgba(255,255,255,.75), 0 0 calc(var(--lm-w) * .02) 1px var(--lm-edge), inset 0 0 calc(var(--lm-w) * .02) 0 var(--lm-edge);
  opacity: 0;
}
.lm-ripple[data-on] i { animation: lm-ring 1.5s cubic-bezier(.2,.6,.2,1) both; }
.lm-ripple[data-on] i:nth-child(2) { animation-delay: .22s; }
@keyframes lm-ring { from { scale: .3; opacity: 1; } to { scale: 19; opacity: 0; } }
.lm-ripple[data-on]::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(104deg, rgba(255,255,255,0) 38%, color-mix(in srgb, var(--lm-edge) 60%, transparent) 50%, rgba(255,255,255,0) 62%) no-repeat;
  background-size: 260% 100%; animation: lm-sweep 1.2s cubic-bezier(.3,.1,.2,1) both;
}
@keyframes lm-sweep { from { background-position: 130% 0; opacity: 1; } to { background-position: -130% 0; opacity: 0; } }
/* What the card throws on the stone: a soft shadow, and inside it the green light that came through the glass. */
.lm-shadow {
  position: absolute; left: 2%; right: -14%; top: 82%; height: 44%; pointer-events: none;
  transform: translate(calc(3.4cqi - var(--lm-px) * 2cqi), calc(1.4cqi - var(--lm-py) * .8cqi)) skewX(-28deg);
  background: radial-gradient(closest-side, rgba(20,32,46,.62), rgba(20,32,46,.3) 55%, rgba(20,32,46,0));
  filter: blur(calc(var(--lm-w) * .028));
  animation: lm-float 7s ease-in-out infinite alternate-reverse;
}
.lm-shadow i { position: absolute; inset: 14% 16% 20% 10%; border-radius: 50%; background: radial-gradient(closest-side, color-mix(in srgb, var(--lm-edge) 80%, transparent), transparent); mix-blend-mode: soft-light; }

/* The payment that slides out from under the card */
.lm-toast {
  position: absolute; z-index: 2; left: 50%; top: calc(100% + 2.6cqi); display: flex; align-items: center; gap: 12px;
  padding: 9px 16px 9px 10px; border-radius: 18px; white-space: nowrap; color: #f1fbf7;
  background: color-mix(in srgb, var(--lm-tint) 56%, rgba(6,12,12,.9));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), inset 0 0 0 1px rgba(255,255,255,.06), 0 22px 44px -18px rgba(14,26,36,.7), 0 4px 10px -4px rgba(14,26,36,.4);
  backdrop-filter: blur(16px) saturate(1.4); -webkit-backdrop-filter: blur(16px) saturate(1.4);
  transform: translate(-50%, 0); opacity: 0;
}
.lm-toast[data-on] { animation: lm-toast 4.75s cubic-bezier(.2,.9,.25,1.08) both; }
@keyframes lm-toast {
  0% { opacity: 0; transform: translate(-50%, -3.4cqi) scale(.9); }
  9% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  93% { opacity: 1; transform: translate(-50%, 0) scale(1); }
  100% { opacity: 0; transform: translate(-50%, .8cqi) scale(.98); }
}
.lm-toast-dot {
  display: grid; place-items: center; flex: none; width: 34px; height: 34px; border-radius: 11px; font-size: 15px; font-weight: 700;
  color: color-mix(in srgb, var(--lm-tint) 80%, #000); background: linear-gradient(150deg, #fff, var(--lm-edge)); box-shadow: inset 0 1px 0 rgba(255,255,255,.6);
}
.lm-toast-name { display: grid; font-size: 14.5px; font-weight: 600; line-height: 1.25; }
.lm-toast-name small { font-size: 12.5px; font-weight: 400; color: rgba(241,251,247,.64); }
.lm-toast-amt { display: grid; justify-items: end; margin-left: 18px; font-size: 15.5px; font-weight: 600; line-height: 1.25; font-variant-numeric: tabular-nums; }
.lm-toast-amt small { display: inline-flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 500; color: rgba(241,251,247,.56); transition: color .3s; }
.lm-toast-amt small svg { width: 12px; height: 12px; padding: 1.5px; box-sizing: border-box; border-radius: 50%; color: transparent; box-shadow: inset 0 0 0 1.5px rgba(241,251,247,.4); transition: background .3s, color .3s, box-shadow .3s, scale .45s cubic-bezier(.3,1.9,.5,1); }
.lm-toast-amt small:not(.is-ok) svg { animation: lm-seek 0.9s linear infinite; box-shadow: inset 1.5px 0 0 0 rgba(241,251,247,.8), inset 0 0 0 1.5px rgba(241,251,247,.2); }
@keyframes lm-seek { to { rotate: 360deg; } }
.lm-toast-amt small.is-ok { color: var(--lm-edge); }
.lm-toast-amt small.is-ok svg { background: var(--lm-edge); color: #06261c; box-shadow: none; scale: 1.15; }

/* ------------------------------------------------------------ nav + copy */
.lm-nav { position: absolute; z-index: 6; inset: 24px 40px auto; display: flex; align-items: center; gap: 30px; }
.lm-brand { display: inline-flex; align-items: center; gap: 8px; color: inherit; text-decoration: none; font-weight: 700; font-size: 20px; letter-spacing: -.035em; }
.lm-brand svg { width: 22px; height: 22px; }
.lm-links { display: flex; gap: 26px; margin-left: 22px; font-size: 14.5px; font-weight: 500; }
.lm-links a, .lm-login { color: var(--lm-ink2); text-decoration: none; transition: color .2s; }
.lm-links a:hover, .lm-login:hover { color: var(--lm-ink); }
.lm-nav-end { margin-left: auto; display: flex; align-items: center; gap: 20px; font-size: 14.5px; font-weight: 500; }
.lm-ghost {
  height: 38px; padding: 0 16px; border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-weight: 600; color: var(--lm-ink);
  background: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.75), 0 6px 16px -8px rgba(30,46,62,.4);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  transition: background .2s, transform .25s cubic-bezier(.3,1.5,.5,1);
}
.lm-ghost:hover { background: rgba(255,255,255,.8); }
.lm-ghost:active { transform: scale(.97); }
.lm-root a:focus-visible, .lm-root button:focus-visible { outline: 2px solid var(--lm-ink); outline-offset: 3px; }

.lm-copy { position: absolute; z-index: 6; left: 50%; top: 92px; width: min(1240px, calc(100% - 80px)); transform: translateX(-50%); text-align: center; }
.lm-eyebrow {
  display: inline-flex; align-items: center; gap: 9px; margin: 0 0 18px; padding: 5px 13px 5px 5px; border-radius: 999px;
  font-size: 13px; font-weight: 500; color: var(--lm-ink);
  background: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), 0 6px 16px -10px rgba(30,46,62,.5);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
}
.lm-eyebrow b { padding: 2px 8px; border-radius: 999px; font-weight: 600; font-size: 12px; color: #fff; background: var(--lm-ink); }
.lm-title { margin: 0; font-weight: 600; font-size: clamp(34px, 4.05cqi, 62px); line-height: 1.02; letter-spacing: -.042em; text-wrap: balance; }
.lm-title span { color: rgba(11,17,21,.5); }
.lm-sub { margin: 16px auto 0; max-width: 650px; font-size: 16.5px; line-height: 1.45; color: var(--lm-ink2); text-wrap: pretty; }
.lm-actions { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 10px 18px; margin-top: 22px; }
.lm-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 22px; border: 0; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 15.5px; font-weight: 600; color: #fff; background: var(--lm-ink);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 16px 30px -14px rgba(11,17,21,.75);
  transition: transform .25s cubic-bezier(.3,1.5,.5,1), background .2s;
}
.lm-btn svg { width: 16px; height: 16px; transition: transform .25s; }
.lm-btn:hover { background: #1a242b; }
.lm-btn:hover svg { transform: translateX(3px); }
.lm-btn:active { transform: scale(.96); }
.lm-note { font-size: 13.5px; font-weight: 500; color: var(--lm-ink2); }

/* ------------------------------------------------------------ the numbers either side of the card */
.lm-side {
  position: absolute; z-index: 6; top: 44.5%; width: 268px; padding: 18px 18px 17px; border-radius: 24px;
  background: linear-gradient(155deg, rgba(255,255,255,.56), rgba(255,255,255,.2) 60%, rgba(255,255,255,.3));
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 1px rgba(255,255,255,.5), 0 30px 50px -34px rgba(24,40,58,.6), 0 2px 6px -2px rgba(24,40,58,.12);
  backdrop-filter: blur(18px) saturate(1.25); -webkit-backdrop-filter: blur(18px) saturate(1.25);
}
.lm-burn { right: calc(50% + 19.5cqi + 3.6cqi); }
.lm-run { left: calc(50% + 19.5cqi + 3.6cqi); }
.lm-label { margin: 0; font-size: 13.5px; font-weight: 600; color: var(--lm-ink2); }
.lm-num { display: flex; align-items: baseline; margin: 5px 0 0; font-size: 42px; font-weight: 600; letter-spacing: -.045em; line-height: 1; font-variant-numeric: tabular-nums; }
.lm-cur { font-size: .56em; margin-right: .1em; color: var(--lm-ink2); letter-spacing: 0; }
.lm-unit { margin-left: .32em; font-size: .4em; font-weight: 600; letter-spacing: -.01em; color: var(--lm-ink2); }
.lm-roll { display: inline-flex; }
.lm-digit { display: inline-block; height: 1em; overflow: hidden; }
.lm-digit > span { display: flex; flex-direction: column; transition: transform .9s cubic-bezier(.2,.9,.2,1.04); }
.lm-digit > span > span { height: 1em; }
.lm-foot { margin: 9px 0 0; font-size: 13px; font-weight: 500; color: var(--lm-ink2); font-variant-numeric: tabular-nums; }

.lm-switch {
  position: relative; display: grid; grid-template-columns: 1fr 1fr; margin-top: 18px; padding: 3px; border-radius: 999px;
  background: rgba(11,17,21,.07); box-shadow: inset 0 1px 2px rgba(30,46,62,.16), 0 1px 0 rgba(255,255,255,.7);
}
.lm-switch i {
  position: absolute; left: 3px; top: 3px; bottom: 3px; width: calc(50% - 3px); border-radius: 999px; background: var(--lm-ink);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.2), 0 4px 10px -4px rgba(11,17,21,.6);
  transition: transform .4s cubic-bezier(.3,1.35,.5,1);
}
.lm-switch[data-view="people"] i { transform: translateX(100%); }
.lm-switch button { position: relative; height: 28px; border: 0; background: transparent; cursor: pointer; font: inherit; font-size: 12.5px; font-weight: 600; color: var(--lm-ink2); transition: color .25s; }
.lm-switch button[aria-checked="true"] { color: #fff; }
.lm-limits { list-style: none; margin: 12px 0 0; padding: 0; display: grid; gap: 9px; }
.lm-limits li { display: grid; grid-template-columns: 1fr auto; gap: 5px 10px; font-size: 13px; font-weight: 600; }
.lm-lim-n { font-variant-numeric: tabular-nums; }
.lm-lim-n em { font-style: normal; font-weight: 500; color: var(--lm-ink2); }
.lm-meter { grid-column: 1 / -1; height: 3px; border-radius: 3px; background: rgba(11,17,21,.14); overflow: hidden; }
.lm-meter i { display: block; height: 100%; border-radius: inherit; background: var(--lm-ink); transition: width .9s cubic-bezier(.2,.9,.2,1), background .4s; }
.lm-limits li.is-hot .lm-meter i { background: var(--lm-go); }
.lm-limits li.is-hot .lm-lim-n { color: var(--lm-go); }

.lm-strip { display: flex; gap: 4px; margin-top: 20px; height: 18px; }
.lm-strip i { flex: 1; border-radius: 3px; background: linear-gradient(90deg, var(--lm-ink) calc(var(--lm-on) * 100%), rgba(11,17,21,.15) 0); }
.lm-strip-foot { display: flex; justify-content: space-between; margin: 6px 0 0; font-size: 11.5px; font-weight: 500; color: var(--lm-ink2); }
.lm-receipts { display: flex; align-items: center; gap: 8px; margin: 16px 0 0; padding-top: 13px; border-top: 1px solid rgba(11,17,21,.1); font-size: 13px; font-weight: 500; color: var(--lm-ink2); font-variant-numeric: tabular-nums; }
.lm-receipts svg { width: 16px; height: 16px; color: var(--lm-go); }
.lm-receipts b { font-weight: 600; color: var(--lm-ink); }
.lm-next { margin-top: 12px; padding-top: 0; border-top: 0; }
.lm-next svg { color: var(--lm-ink2); }

@container (max-width: 1180px) {
  .lm-links { display: none; }
  .lm-stage { --lm-w: 46cqi; top: 44%; }
  .lm-side { top: auto; bottom: 34px; width: auto; white-space: nowrap; padding: 0; border-radius: 0; background: none; box-shadow: none; backdrop-filter: none; -webkit-backdrop-filter: none; }
  .lm-run { text-align: right; }
  .lm-run .lm-num { justify-content: flex-end; }
  .lm-burn { right: auto; left: 40px; }
  .lm-run { left: auto; right: 40px; }
  .lm-switch, .lm-limits, .lm-strip, .lm-strip-foot, .lm-receipts { display: none; }
}
@container (max-width: 640px) {
  .lm-plate { background-image: var(--lm-scene-tall); background-position: 50% 70%; }
  .lm-nav { inset: 16px 20px auto; }
  .lm-login { display: none; }
  .lm-ghost { height: 36px; padding: 0 14px; font-size: 13.5px; }
  .lm-copy { top: 74px; width: calc(100% - 40px); }
  .lm-eyebrow { font-size: 12px; margin-bottom: 14px; }
  .lm-title { font-size: 9.4cqi; line-height: 1.03; }
  .lm-sub { font-size: 15px; margin-top: 12px; }
  .lm-actions { margin-top: 16px; }
  .lm-note { font-size: 13px; }
  .lm-stage { --lm-w: 76cqi; top: 49.5%; }
  .lm-leaf { width: 60cqi; right: -22cqi; top: -10cqi; filter: blur(7px) brightness(.8) saturate(.78); }
  .lm-foot span { display: none; }
  .lm-toast { top: calc(100% + 5cqi); padding: 8px 13px 8px 8px; gap: 10px; border-radius: 16px; }
  .lm-toast-dot { width: 30px; height: 30px; border-radius: 10px; font-size: 14px; }
  .lm-toast-name { font-size: 13.5px; }
  .lm-toast-name small, .lm-toast-amt small { font-size: 11.5px; }
  .lm-toast-amt { font-size: 14.5px; margin-left: 8px; }
  .lm-side { bottom: 22px; }
  .lm-burn { left: 20px; }
  .lm-run { right: 20px; }
  .lm-num { font-size: 30px; }
  .lm-label { font-size: 12.5px; }
  .lm-foot { font-size: 12px; margin-top: 6px; }
}
@media (prefers-reduced-motion: reduce) {
  .lm-leaf, .lm-card, .lm-shadow, .lm-ripple[data-on] i, .lm-ripple[data-on]::after, .lm-toast-amt small svg { animation: none; }
  .lm-toast[data-on] { animation: none; opacity: 1; }
  .lm-digit > span, .lm-meter i, .lm-switch i { transition: none; }
}
`;
