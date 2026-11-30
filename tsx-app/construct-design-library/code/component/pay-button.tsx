"use client";
// Construct Design · pay-button. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pay-button

/**
 * PAY BUTTON
 *
 * The black pill at the bottom of a checkout. Press it and it gives under your
 * finger, the amount slides up and away, a thin white ring spins while the payment goes through, then the ring closes, a check
 * draws inside it, the button fills green from the centre out, "Paid"
 * slides out beside it, a shine sweeps across and a soft green glow blooms
 * underneath and settles. After a moment it resets.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PayButton amount={42} card="4242" onPay={() => charge()} />
 *
 * Props
 *   amount    what it charges (whole amounts drop the cents)   42
 *   currency  ISO currency code                                "USD"
 *   label     the verb before the amount                       "Pay"
 *   done      what it says once paid                           "Paid"
 *   card      last four digits shown under it ("" hides it)    "4242"
 *   tone      the button's colour                              "#111111"
 *   success   where the paid gradient starts                   "#12924f"
 *   accent    where it ends (the glow uses both)                "#2bb866"
 *   sound     a soft press click, then a two-note chime when
 *             it is paid (only when a person pressed it)         true
 *   onPay     called when pressed; return a promise and the
 *             spinner waits for it (otherwise ~1.3s)
 *   autoplay  every few seconds it presses itself and runs the
 *             sequence, as a demo (never calls onPay). Only on
 *             screen, never with reduced motion; pauses the
 *             moment a pointer or focus arrives, resumes 1.5s
 *             after they leave                                  true
 *
 * Keyboard: Enter or Space, like any button. Screen readers hear
 * "Processing payment" and then "Paid" (not during the demo). Reduced motion:
 * no squash, the colours cross-fade and the ring pulses instead of spinning.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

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


type Props = {
  amount?: number;
  currency?: string;
  label?: string;
  done?: string;
  card?: string;
  tone?: string;
  success?: string;
  accent?: string;
  onPay?: () => void | Promise<unknown>;
  autoplay?: boolean;
  sound?: boolean;
};

type Phase = "idle" | "busy" | "done";

export default function PayButton({
  amount = 42,
  currency = "USD",
  label = "Pay",
  done = "Paid",
  card = "4242",
  tone = "#111111",
  success = "#12924f",
  accent = "#2bb866",
  onPay,
  autoplay = true,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const [phase, setPhase] = useState<Phase>("idle");
  const [pressed, setPressed] = useState(false);
  const [demo, setDemo] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const now = useRef<Phase>("idle");
  const alive = useRef(true);
  const price = money(amount, currency);
  // The ring's gradient needs an id; useId keeps two buttons apart (colons stripped for url()).
  const grad = `pyb-g${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  // Autoplay state. All local, so two buttons on one page never share it.
  const auto = useRef(autoplay);
  const seen = useRef(false);
  const still = useRef(false);
  const hover = useRef(false);
  const focus = useRef(false);
  const away = useRef(false);
  const timer = useRef(0);
  const resume = useRef(0);
  const settle = useRef(0);

  const go = (p: Phase) => {
    now.current = p;
    setPhase(p);
  };

  const run = async (byDemo: boolean) => {
    if (now.current !== "idle") return;
    setDemo(byDemo);
    go("busy");
    const started = performance.now();
    try {
      const r = byDemo ? undefined : onPay?.();
      if (r && typeof (r as Promise<unknown>).then === "function") await r;
    } catch {
      if (alive.current) go("idle");
      return;
    }
    // Let the ring turn at least once, so a fast payment still reads as one.
    const wait = Math.max(0, 1300 - (performance.now() - started));
    settle.current = window.setTimeout(() => {
      if (!alive.current) return;
      // paid: two soft notes, a fifth apart (never for the self-playing demo)
      if (!byDemo) {
        blip({ f: 880, d: 0.06, g: 0.035 });
        blip({ f: 1318, d: 0.06, g: 0.03, at: 0.07 });
      }
      go("done");
    }, wait);
  };

  const canDemo = () => auto.current && seen.current && !still.current && !hover.current && !focus.current && !away.current;

  /** (Re)plan the next self-press, or cancel it if the demo shouldn't run. */
  const plan = useCallback((delay: number) => {
    clearTimeout(timer.current);
    setPressed(false);
    if (!canDemo() || now.current !== "idle") return;
    timer.current = window.setTimeout(() => {
      if (!canDemo() || now.current !== "idle") return;
      setPressed(true); // the finger goes down…
      timer.current = window.setTimeout(() => {
        setPressed(false); // …and up, then it pays
        if (canDemo()) run(true);
      }, 150);
    }, delay);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Paid: hold it a moment, then reset so the demo can be played again.
  // In your app you may want to remove this and keep it paid.
  useEffect(() => {
    if (phase === "done") {
      const t = setTimeout(() => go("idle"), 1800);
      return () => clearTimeout(t);
    }
    if (phase === "idle") plan(2200);
  }, [phase, plan]);

  useEffect(() => {
    auto.current = autoplay;
    plan(1200);
  }, [autoplay, plan]);

  useEffect(() => {
    alive.current = true;
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    still.current = m.matches;
    const on = () => {
      still.current = m.matches;
      plan(1200);
    };
    m.addEventListener("change", on);
    const io = new IntersectionObserver(([e]) => {
      const was = seen.current;
      seen.current = e.isIntersecting;
      if (was !== seen.current) plan(2600);
    });
    if (wrap.current) io.observe(wrap.current);
    return () => {
      alive.current = false;
      m.removeEventListener("change", on);
      io.disconnect();
      clearTimeout(timer.current);
      clearTimeout(resume.current);
      clearTimeout(settle.current);
    };
  }, [plan]);

  const engage = () => {
    clearTimeout(resume.current);
    away.current = true;
    plan(0); // cancels any pending self-press; a run already going finishes on its own
  };
  const release = () => {
    clearTimeout(resume.current);
    if (hover.current || focus.current) return;
    resume.current = window.setTimeout(() => {
      away.current = false;
      plan(900);
    }, 1500);
  };

  const status = demo ? "" : phase === "busy" ? "Processing payment" : phase === "done" ? done : "";

  return (
    <>
      <style>{css}</style>
      <div
        ref={wrap}
        className="pyb-wrap"
        data-phase={phase}
        onPointerEnter={() => {
          hover.current = true;
          engage();
        }}
        onPointerLeave={() => {
          hover.current = false;
          release();
        }}
        onFocus={() => {
          focus.current = true;
          engage();
        }}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
          focus.current = false;
          release();
        }}
      >
        <button
          type="button"
          className="pyb"
          data-phase={phase}
          data-pressed={pressed || undefined}
          style={{ "--pyb-tone": tone, "--pyb-ok": success, "--pyb-ok2": accent } as CSSProperties}
          onClick={() => {
            if (now.current === "idle") blip({ f: 2200, noise: true, d: 0.02, g: 0.045 });
            run(false);
          }}
          aria-disabled={phase !== "idle"}
          aria-label={phase === "done" ? done : phase === "busy" ? "Processing payment" : `${label} ${price}`}
        >
          <span className="pyb-grain" aria-hidden />
          <span className="pyb-fill" aria-hidden />
          <span className="pyb-shine" aria-hidden />
          <span className="pyb-idle" aria-hidden>
            <span>{label}</span>
            <span className="pyb-num">{price}</span>
          </span>

          <span className="pyb-status" aria-hidden>
            <svg className="pyb-ring" width="20" height="20" viewBox="0 0 20 20" fill="none">
              {/* Along the arc, before its own -90deg turn: a faded tail to a white head. */}
              <defs>
                <linearGradient id={grad} gradientUnits="userSpaceOnUse" x1="18.5" y1="10" x2="6" y2="17.6">
                  <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="0.6" stopColor="#ffffff" stopOpacity="0.55" />
                  <stop offset="1" stopColor="#ffffff" />
                </linearGradient>
              </defs>
              <circle className="pyb-track" cx="10" cy="10" r="8.5" />
              <g className="pyb-spin">
                <circle className="pyb-arc" cx="10" cy="10" r="8.5" pathLength="100" stroke={`url(#${grad})`} />
                <circle className="pyb-arc pyb-arc-w" cx="10" cy="10" r="8.5" pathLength="100" />
              </g>
              <path className="pyb-tick" d="M6.3 10.3l2.5 2.5 5-5.2" pathLength="100" />
            </svg>
            <span className="pyb-done">
              <span>{done}</span>
            </span>
          </span>
        </button>
        <span className="pyb-glow" aria-hidden>
          <i />
        </span>
        {card ? (
          <span className="pyb-card" aria-hidden>
            <svg className="pyb-mark" width="16" height="10" viewBox="0 0 16 10">
              <circle cx="5" cy="5" r="5" fill="#ff4f7b" />
              <circle cx="11" cy="5" r="5" fill="#ffb020" fillOpacity="0.85" />
            </svg>
            <span className="pyb-dots">••••</span> {card}
          </span>
        ) : null}
        <span className="pyb-sr" role="status" aria-live="polite">
          {status}
        </span>
      </div>
    </>
  );
}

function money(amount: number, currency: string) {
  const whole = Number.isInteger(amount);
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${currency} ${whole ? amount : amount.toFixed(2)}`;
  }
}

/* A fine grain for the pill: SVG noise drawn once as a tiny tile, white specks only. */
const GRAIN = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='1' numOctaves='2' seed='4' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 1.6 0 0 0 -0.62'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>",
)}")`;

const css = `
.pyb-wrap {
  position: relative;
  isolation: isolate;
  display: inline-grid;
  justify-items: center;
  gap: 14px;
}
.pyb {
  --pyb-spring: cubic-bezier(.3, 1.5, .45, 1);
  position: relative;
  z-index: 1;
  display: inline-grid;
  place-items: center;
  width: 264px;
  max-width: 100%;
  height: 54px;
  padding: 0 24px;
  border: 0;
  border-radius: 999px;
  background: var(--pyb-tone);
  color: #fff;
  font-family: inherit;
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.01em;
  cursor: pointer;
  overflow: hidden;
  isolation: isolate;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 1px 2px rgba(17, 17, 17, 0.18),
    0 10px 24px -12px rgba(17, 17, 17, 0.45);
  transition:
    transform 480ms var(--pyb-spring),
    background-color 360ms ease,
    box-shadow 360ms ease;
}
.pyb[data-phase="idle"]:hover { box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.12),
    0 1px 2px rgba(17, 17, 17, 0.2),
    0 14px 28px -12px rgba(17, 17, 17, 0.5); }
/* The press: quick in, springy out (the release uses the base transition). */
.pyb[data-phase="idle"]:active,
.pyb[data-pressed] {
  transform: scale(0.97);
  transition: transform 110ms cubic-bezier(.2, 0, .4, 1), background-color 360ms ease, box-shadow 160ms ease;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.06),
    0 1px 1px rgba(17, 17, 17, 0.2),
    0 4px 10px -8px rgba(17, 17, 17, 0.4);
}
.pyb[aria-disabled="true"] { cursor: default; }
.pyb:focus-visible { outline: 2px solid var(--pyb-ok); outline-offset: 3px; }
.pyb[data-phase="done"] {
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 1px 2px rgba(17, 17, 17, 0.1),
    0 12px 26px -12px color-mix(in srgb, var(--pyb-ok2) 70%, transparent);
}

/* Material on the black pill: a fine grain and a soft top sheen. */
.pyb-grain {
  position: absolute; inset: 0; z-index: -1;
  border-radius: inherit;
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0) 55%),
    ${GRAIN} 0 0 / 120px 120px;
  opacity: 0.12;
  pointer-events: none;
}

/* Paid: the colour grows out of the ring at the centre, then a shine crosses it. */
.pyb-fill {
  position: absolute; inset: 0; z-index: -1;
  border-radius: inherit;
  background:
    radial-gradient(90% 160% at 18% -10%, rgba(255, 255, 255, 0.22), rgba(255, 255, 255, 0) 60%),
    linear-gradient(100deg, var(--pyb-ok) 0%, var(--pyb-ok2) 100%);
  clip-path: circle(80% at 50% 50%);
  opacity: 0;
  transition: opacity 380ms ease;
  pointer-events: none;
}
.pyb[data-phase="busy"] .pyb-fill { clip-path: circle(0% at 50% 50%); opacity: 1; transition: none; }
.pyb[data-phase="done"] .pyb-fill {
  clip-path: circle(80% at 50% 50%); opacity: 1;
  transition: clip-path 620ms cubic-bezier(.25, .8, .25, 1);
}
.pyb-shine {
  position: absolute; inset: 0; z-index: -1;
  border-radius: inherit;
  background: linear-gradient(105deg, rgba(255, 255, 255, 0) 35%, rgba(255, 255, 255, 0.34) 50%, rgba(255, 255, 255, 0) 65%);
  transform: translateX(-110%);
  opacity: 0;
  pointer-events: none;
}
.pyb[data-phase="done"] .pyb-shine { animation: pyb-sweep 900ms cubic-bezier(.4, 0, .2, 1) 420ms both; }
@keyframes pyb-sweep {
  from { transform: translateX(-110%); opacity: 1; }
  to { transform: translateX(110%); opacity: 1; }
}

/* The glow underneath: blooms when paid, then settles; fades out on reset. */
.pyb-glow {
  position: absolute; z-index: 0;
  top: 10px; left: 24px; right: 24px; height: 44px;
  opacity: 0;
  transition: opacity 380ms ease;
  pointer-events: none;
}
.pyb-glow i {
  position: absolute; inset: 0;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--pyb-ok, #12924f), var(--pyb-ok2, #2bb866));
  filter: blur(16px);
  opacity: 0.45;
  transform: translateY(15px) scale(0.92, 0.85);
}
.pyb-wrap[data-phase="done"] .pyb-glow { opacity: 1; transition: none; }
.pyb-wrap[data-phase="done"] .pyb-glow i { animation: pyb-bloom 1300ms cubic-bezier(.3, .7, .3, 1) 120ms both; }
@keyframes pyb-bloom {
  0% { opacity: 0; transform: translateY(2px) scale(0.7, 0.5); }
  32% { opacity: 1; transform: translateY(17px) scale(1.08, 1.3); }
  100% { opacity: 0.6; transform: translateY(15px) scale(0.92, 0.85); }
}

.pyb-idle, .pyb-status { grid-area: 1 / 1; position: relative; }

.pyb-idle {
  display: inline-flex; align-items: center; gap: 6px;
  white-space: nowrap;
  transition: transform 460ms cubic-bezier(.3, 1.3, .5, 1) 80ms, opacity 260ms ease 80ms;
}
.pyb-num { font-variant-numeric: tabular-nums; }
.pyb[data-phase="busy"] .pyb-idle,
.pyb[data-phase="done"] .pyb-idle {
  transform: translateY(-30px);
  opacity: 0;
  transition: transform 220ms cubic-bezier(.5, 0, .9, .5), opacity 160ms ease;
}

/* Spinner and result share one row: the word's column is 0fr until paid,
   so the ring sits dead centre while it spins, then slides left as "Paid"
   opens beside it. */
.pyb-status {
  display: inline-grid;
  grid-template-columns: auto 0fr;
  align-items: center;
  opacity: 0;
  transition: opacity 160ms ease, grid-template-columns 300ms ease;
}
.pyb[data-phase="busy"] .pyb-status { opacity: 1; transition: opacity 200ms ease 120ms; }
.pyb[data-phase="done"] .pyb-status {
  opacity: 1;
  grid-template-columns: auto 1fr;
  transition: grid-template-columns 520ms cubic-bezier(.3, 1.25, .5, 1) 160ms;
}
.pyb-done { min-width: 0; overflow: hidden; white-space: nowrap; }
.pyb-done span {
  display: inline-block; padding-left: 8px;
  transform: translateX(-8px); opacity: 0;
  transition: transform 200ms ease, opacity 120ms ease;
}
.pyb[data-phase="done"] .pyb-done span {
  transform: none; opacity: 1;
  transition: transform 460ms cubic-bezier(.3, 1.4, .5, 1) 220ms, opacity 240ms ease 220ms;
}

.pyb-ring { display: block; flex: none; overflow: visible; }
.pyb-track {
  stroke: rgba(255, 255, 255, 0.16); stroke-width: 1.6;
  opacity: 0; transition: opacity 200ms ease;
}
.pyb[data-phase="busy"] .pyb-track { opacity: 1; }
.pyb-spin { transform-origin: 10px 10px; }
.pyb[data-phase="busy"] .pyb-spin,
.pyb[data-phase="done"] .pyb-spin { animation: pyb-turn 720ms linear infinite; }
.pyb-arc {
  stroke-width: 1.8; stroke-linecap: round;
  stroke-dasharray: 0 100;
  opacity: 0; /* a zero-length dash still shows its round cap as a dot */
  transform: rotate(-90deg); transform-origin: 10px 10px;
  transition: opacity 120ms ease;
}
/* busy: the arc draws itself to a quarter of the ring, then turns */
.pyb[data-phase="busy"] .pyb-arc {
  stroke-dasharray: 28 100;
  opacity: 1;
  transition: stroke-dasharray 520ms cubic-bezier(.4, 0, .2, 1) 140ms, opacity 0ms 140ms;
}
/* done: it closes into a full ring (now the turning can't be seen) */
.pyb[data-phase="done"] .pyb-arc {
  stroke-dasharray: 100 100;
  opacity: 1;
  transition: stroke-dasharray 300ms cubic-bezier(.4, 0, .2, 1);
}
/* Two arcs share every move: the gradient one spins, the white one closes the ring. */
.pyb-arc-w { stroke: currentColor; }
.pyb[data-phase="busy"] .pyb-arc-w { opacity: 0; }
.pyb[data-phase="done"] .pyb-arc:not(.pyb-arc-w) {
  opacity: 0;
  transition: stroke-dasharray 300ms cubic-bezier(.4, 0, .2, 1), opacity 260ms ease;
}
.pyb-tick {
  stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round;
  stroke-dasharray: 100; stroke-dashoffset: 100;
}
.pyb[data-phase="done"] .pyb-tick {
  stroke-dashoffset: 0;
  transition: stroke-dashoffset 340ms cubic-bezier(.6, 0, .2, 1) 200ms;
}
@keyframes pyb-turn { to { transform: rotate(360deg); } }

.pyb-card {
  display: inline-flex; align-items: center; gap: 6px;
  font: 400 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.06em;
  color: #8a8a8a;
  white-space: nowrap;
}
.pyb-dots { letter-spacing: 0.1em; }
.pyb-mark { display: block; flex: none; margin-right: 2px; }
.pyb-mark circle:last-child { mix-blend-mode: multiply; }

.pyb-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .pyb, .pyb[data-phase="idle"]:active, .pyb[data-pressed] { transform: none; transition: box-shadow 200ms ease, background-color 200ms ease; }
  .pyb-idle, .pyb[data-phase="busy"] .pyb-idle, .pyb[data-phase="done"] .pyb-idle,
  .pyb-done span, .pyb[data-phase="done"] .pyb-done span { transform: none; transition: opacity 180ms ease; }
  .pyb-status, .pyb[data-phase="done"] .pyb-status { transition: opacity 180ms ease; }
  .pyb[data-phase="busy"] .pyb-spin, .pyb[data-phase="done"] .pyb-spin { animation: none; }
  .pyb[data-phase="busy"] .pyb-arc { animation: pyb-pulse 1s ease-in-out infinite alternate; stroke-dasharray: 100 100; transition: none; }
  .pyb[data-phase="busy"] .pyb-arc-w { animation: none; }
  .pyb[data-phase="done"] .pyb-fill { transition: opacity 200ms ease; }
  .pyb[data-phase="busy"] .pyb-fill { clip-path: circle(80% at 50% 50%); opacity: 0; }
  .pyb[data-phase="done"] .pyb-shine { animation: none; }
  .pyb-wrap[data-phase="done"] .pyb-glow { transition: opacity 240ms ease; }
  .pyb-wrap[data-phase="done"] .pyb-glow i { animation: none; }
  .pyb[data-phase="done"] .pyb-arc, .pyb[data-phase="done"] .pyb-tick { transition: none; }
}
@keyframes pyb-pulse { from { opacity: 0.35; } to { opacity: 1; } }
`;
