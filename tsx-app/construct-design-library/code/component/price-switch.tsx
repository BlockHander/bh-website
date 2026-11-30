"use client";
// Construct Design · price-switch. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=price-switch

/**
 * PRICE SWITCH
 *
 * A Monthly / Yearly switch you can drag, wired straight to the price. The
 * price is an odometer: slide the knob and its wheels turn under your thumb,
 * ticking once for every unit they pass. The knob's two edges ride on
 * separate springs, so it stretches when you move fast and snaps back when
 * it lands; flick it and the wheels overshoot and settle. The saving sticker
 * grows out as you approach Yearly.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PriceSwitch monthly={25} yearly={20} currency="$" onChange={(p) => setPeriod(p)} />
 *
 * Props
 *   monthly   price per month, paid monthly (a whole number)   25
 *   yearly    price per month, paid yearly                     20
 *   currency  the symbol before the price                      "$"
 *   plan      the plan's name                                  "Pro"
 *   tone      the sticker's colour                             "#ffe14d"
 *   period    "monthly" | "yearly" to start on                 "monthly"
 *   autoplay  flips itself while nobody is touching it         true
 *   onChange  called with "monthly" or "yearly"
 *   sound     the wheels tick as they turn
 *             (silent under <html data-cd-mute="1">)           true
 *
 * Keyboard: it is one switch. Tab to it; Space or Enter flips it, ← → pick a side.
 * Reduced motion: the knob and the price change in place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Period = "monthly" | "yearly";

type Props = {
  monthly?: number;
  yearly?: number;
  currency?: string;
  plan?: string;
  tone?: string;
  period?: Period;
  autoplay?: boolean;
  onChange?: (period: Period) => void;
  sound?: boolean;
};

const W = 272; // the track
const PAD = 4;
const KNOB = (W - PAD * 2) / 2;
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

/* Where wheel `i` (0 = units) sits for a value: the units wheel turns all
   the time, every other wheel only while the one below goes from 9 to 0. */
function wheelAt(v: number, i: number) {
  const x = Math.max(0, v) / Math.pow(10, i);
  const whole = Math.floor(x);
  const frac = x - whole;
  const from = 1 - 1 / Math.pow(10, i);
  return (whole % 10) + (i === 0 ? frac : frac > from ? (frac - from) / (1 - from) : 0);
}

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

export default function PriceSwitch({ monthly = 25, yearly = 20, currency = "$", plan = "Pro", tone = "#ffe14d", period: initial = "monthly", autoplay = true, onChange, sound = true }: Props) {
  const reduced = useReducedMotion();
  const play = useSound(sound);
  const root = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState<Period>(initial);
  const now = useRef<Period>(initial);

  const wheels = Math.max(String(Math.round(monthly)).length, String(Math.round(yearly)).length);
  const pct = monthly > 0 ? Math.round((1 - yearly / monthly) * 100) : 0;

  // The spring lives outside React: two edges of the knob, each with its own
  // position and speed, chasing the same target.
  const sim = useRef({ a: initial === "yearly" ? 1 : 0, b: initial === "yearly" ? 1 : 0, va: 0, vb: 0, target: initial === "yearly" ? 1 : 0, drag: false, quiet: true, raf: 0, last: 0, unit: -1 });
  const ink = useRef<HTMLSpanElement>(null);
  const odo = useRef<HTMLSpanElement>(null);
  const sticker = useRef<HTMLSpanElement>(null);
  const capA = useRef<HTMLSpanElement>(null);
  const capB = useRef<HTMLSpanElement>(null);

  const paint = useCallback(() => {
    const s = sim.current;
    const lo = Math.min(s.a, s.b);
    const hi = Math.max(s.a, s.b);
    const p = (s.a + s.b) / 2;
    if (ink.current) ink.current.style.clipPath = `inset(${PAD}px ${(W - PAD - KNOB - hi * KNOB).toFixed(2)}px ${PAD}px ${(PAD + lo * KNOB).toFixed(2)}px round 22px)`;
    const v = monthly + (yearly - monthly) * p;
    const reels = odo.current?.children;
    if (reels)
      for (let i = 0; i < reels.length; i++) {
        const place = reels.length - 1 - i;
        const el = reels[i] as HTMLElement;
        (el.firstElementChild as HTMLElement).style.transform = `translateY(${(-wheelAt(v, place) * 1.1).toFixed(4)}em)`;
        el.dataset.blank = place > 0 && v < Math.pow(10, place) - 0.5 ? "true" : "false";
      }
    const q = clamp(p, 0, 1.25);
    if (sticker.current) {
      sticker.current.style.transform = `rotate(${(8 - 16 * q).toFixed(2)}deg) scale(${q.toFixed(3)})`;
      sticker.current.style.opacity = q < 0.04 ? "0" : "1";
    }
    if (capA.current) {
      const o = clamp(1 - p * 2.2, 0, 1);
      capA.current.style.opacity = o.toFixed(3);
      capA.current.style.transform = `translateY(${((1 - o) * -8).toFixed(2)}px)`;
    }
    if (capB.current) {
      const o = clamp(p * 2.2 - 1.2, 0, 1);
      capB.current.style.opacity = o.toFixed(3);
      capB.current.style.transform = `translateY(${((1 - o) * 8).toFixed(2)}px)`;
    }
    // one tick for every unit the price passes, only when a person moved it
    const unit = Math.round(v);
    if (unit !== s.unit) {
      if (s.unit !== -1 && !s.quiet) play(1500 + (unit % 5) * 90, { dur: 0.016, type: "square", gain: 0.014 });
      s.unit = unit;
    }
  }, [monthly, yearly, play]);

  const run = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    s.last = 0;
    const frame = (now: number) => {
      const dt = Math.min(0.032, s.last ? (now - s.last) / 1000 : 0.016);
      s.last = now;
      // the edge in the direction of travel is stiff, the other one lags: a stretch
      const fwd = s.target >= (s.a + s.b) / 2;
      const lead = s.drag ? 1400 : 520;
      const trail = s.drag ? 380 : 210;
      const ka = fwd ? trail : lead;
      const kb = fwd ? lead : trail;
      for (let i = 0; i < 2; i++) {
        const h = dt / 2;
        s.va += (-ka * (s.a - s.target) - 2 * Math.sqrt(ka) * (s.drag ? 0.9 : 0.62) * s.va) * h;
        s.vb += (-kb * (s.b - s.target) - 2 * Math.sqrt(kb) * (s.drag ? 0.9 : 0.62) * s.vb) * h;
        s.a += s.va * h;
        s.b += s.vb * h;
      }
      const still = !s.drag && Math.abs(s.a - s.target) + Math.abs(s.b - s.target) < 0.0015 && Math.abs(s.va) + Math.abs(s.vb) < 0.01;
      if (still) {
        s.a = s.b = s.target;
        s.va = s.vb = 0;
      }
      paint();
      s.raf = still ? 0 : requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  }, [paint]);

  useEffect(() => {
    paint();
    const s = sim.current;
    return () => {
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, [paint]);

  const go = useCallback(
    (to: Period, quiet = false, kick = 0) => {
      const s = sim.current;
      s.target = to === "yearly" ? 1 : 0;
      s.quiet = quiet;
      s.va += kick;
      s.vb += kick;
      if (now.current !== to) {
        now.current = to;
        setPeriod(to);
        if (!quiet) onChange?.(to);
      }
      if (reduced) {
        s.a = s.b = s.target;
        s.va = s.vb = 0;
        paint();
      } else run();
    },
    [onChange, paint, reduced, run],
  );

  useEffect(() => {
    go(initial, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial]);

  useSelfPlay(root, () => go(sim.current.target > 0.5 ? "monthly" : "yearly", true), 2300, reduced || !autoplay);

  /* --------------------------------------------------------------- drag */
  const grab = useRef({ id: -1, x: 0, from: 0, moved: false, lastX: 0, lastT: 0, v: 0 });
  const down = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = sim.current;
    grab.current = { id: e.pointerId, x: e.clientX, from: (s.a + s.b) / 2, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  };
  const move = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = grab.current;
    if (g.id !== e.pointerId) return;
    const scale = e.currentTarget.getBoundingClientRect().width / W || 1;
    const dx = (e.clientX - g.x) / scale;
    if (!g.moved && Math.abs(dx) < 4) return;
    g.moved = true;
    const s = sim.current;
    s.drag = true;
    s.quiet = false;
    let t = g.from + dx / KNOB;
    if (t < 0) t = t * 0.25; // rubber band past the ends
    if (t > 1) t = 1 + (t - 1) * 0.25;
    s.target = t;
    const dtm = Math.max(1, e.timeStamp - g.lastT);
    g.v = g.v * 0.5 + (((e.clientX - g.lastX) / scale / KNOB) * 1000) / dtm / 2;
    g.lastX = e.clientX;
    g.lastT = e.timeStamp;
    run();
  };
  const up = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = grab.current;
    if (g.id !== e.pointerId) return;
    g.id = -1;
    const s = sim.current;
    s.drag = false;
    if (!g.moved) {
      // a tap: go to the side that was tapped
      const r = e.currentTarget.getBoundingClientRect();
      go(e.clientX - r.left > r.width / 2 ? "yearly" : "monthly");
      return;
    }
    // a throw: where it was heading decides, and the speed carries over
    const p = (s.a + s.b) / 2 + g.v * 0.12;
    go(p > 0.5 ? "yearly" : "monthly", false, clamp(g.v * 0.35, -4, 4));
  };

  const key = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowUp") go("yearly");
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") go("monthly");
    else if (e.key === " " || e.key === "Enter") go(period === "yearly" ? "monthly" : "yearly");
    else return;
    e.preventDefault();
  };

  // What the server (and the first paint) draws: the resting state it starts in.
  const p0 = initial === "yearly" ? 1 : 0;
  const v0 = p0 ? yearly : monthly;
  const labels = (
    <>
      <span>Monthly</span>
      <span>Yearly</span>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div className="prw" ref={root} style={{ "--prw-tone": tone } as CSSProperties}>
        <span className="prw-plan">{plan}</span>
        <div className="prw-price" aria-hidden>
          <span className="prw-cur">{currency}</span>
          <span className="prw-odo" ref={odo}>
            {Array.from({ length: wheels }, (_, i) => {
              const place = wheels - 1 - i;
              return (
                <span key={place} className="prw-reel" data-blank={place > 0 && v0 < Math.pow(10, place) - 0.5}>
                  <span className="prw-strip" style={{ transform: `translateY(${(-wheelAt(v0, place) * 1.1).toFixed(4)}em)` }}>
                    {DIGITS.map((d, k) => (
                      <span key={k}>{d}</span>
                    ))}
                  </span>
                </span>
              );
            })}
          </span>
          <span className="prw-per">/mo</span>
          {pct > 0 && (
            <span className="prw-sticker" ref={sticker} style={{ transform: `rotate(${8 - 16 * p0}deg) scale(${p0})`, opacity: p0 }}>
              −{pct}%
            </span>
          )}
        </div>
        <div className="prw-cap" aria-hidden>
          <span ref={capA} style={{ opacity: 1 - p0 }}>
            Billed monthly, cancel any time
          </span>
          <span ref={capB} style={{ opacity: p0 }}>
            {currency}
            {(yearly * 12).toLocaleString("en-US")} billed yearly, you keep {currency}
            {((monthly - yearly) * 12).toLocaleString("en-US")}
          </span>
        </div>
        <span className="prw-sr" aria-live="polite">
          {plan}: {currency}
          {period === "yearly" ? yearly : monthly} a month, billed {period}
        </span>

        <button type="button" className="prw-track" role="switch" aria-checked={period === "yearly"} aria-label="Bill yearly" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={key}>
          <span className="prw-labels" aria-hidden>
            {labels}
          </span>
          <span
            className="prw-ink"
            ref={ink}
            aria-hidden
            style={{ clipPath: `inset(${PAD}px ${W - PAD - KNOB - p0 * KNOB}px ${PAD}px ${PAD + p0 * KNOB}px round 22px)` }}
          >
            <span className="prw-labels">{labels}</span>
          </span>
        </button>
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
.prw {
  --prw-ink: #17181a;
  --prw-soft: #737270;
  position: relative; display: flex; flex-direction: column; align-items: center;
  width: ${W}px; max-width: 100%;
  font-family: inherit; color: var(--prw-ink);
  -webkit-font-smoothing: antialiased;
}
.prw-plan { font-size: 13px; font-weight: 500; color: var(--prw-soft); letter-spacing: .01em; }

.prw-price { position: relative; display: flex; align-items: flex-start; margin-top: 2px; }
.prw-cur { margin: 17px 3px 0 0; font-size: 30px; font-weight: 500; line-height: 1; }
.prw-odo {
  display: inline-flex; font-size: 104px; font-weight: 500; letter-spacing: -.045em; line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
/* a wheel: a window one digit tall over a strip of 0–9 and 0 again */
.prw-reel {
  display: inline-block; height: 1.1em; overflow: hidden;
  -webkit-mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
          mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
  transition: max-width 240ms ease, opacity 200ms ease; max-width: 1em;
}
.prw-reel[data-blank="true"] { max-width: 0; opacity: 0; }
.prw-strip { display: flex; flex-direction: column; will-change: transform; }
.prw-strip > span { display: block; height: 1.1em; line-height: 1.1; }
.prw-per { align-self: flex-end; margin: 0 0 22px 6px; font-size: 16px; font-weight: 400; color: var(--prw-soft); }

.prw-sticker {
  position: absolute; top: 4px; right: -26px;
  padding: 5px 9px 5px 8px; border-radius: 999px;
  background: var(--prw-tone); color: #17181a;
  font-size: 13px; font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; white-space: nowrap;
  box-shadow: 0 1px 0 rgba(255,255,255,.5) inset, 0 3px 8px -3px rgba(0,0,0,.25);
  transform-origin: 30% 80%; will-change: transform;
}

.prw-cap { position: relative; width: 100%; height: 18px; margin-top: -2px; }
.prw-cap > span {
  position: absolute; inset: 0; text-align: center; white-space: nowrap;
  font-size: 13px; font-weight: 400; line-height: 18px; color: var(--prw-soft); font-variant-numeric: tabular-nums;
}

.prw-track {
  position: relative; display: block; width: ${W}px; max-width: 100%; height: 52px; margin: 22px 0 0; padding: 0; border: 0;
  border-radius: 26px; background: #e3e3e3; cursor: grab; overflow: hidden;
  font: inherit; touch-action: pan-y; user-select: none; -webkit-user-select: none;
  box-shadow: inset 0 1px 2px rgba(0,0,0,.05);
  -webkit-tap-highlight-color: transparent;
}
.prw-track:active { cursor: grabbing; }
.prw-track:focus-visible { outline: 2px solid var(--prw-ink); outline-offset: 3px; }
.prw-labels {
  position: absolute; inset: 0 ${PAD}px; display: grid; grid-template-columns: 1fr 1fr; align-items: center;
  font-size: 14px; font-weight: 500; color: var(--prw-soft); text-align: center; pointer-events: none;
}
/* the knob: an ink copy of the track, clipped to the knob's two edges */
.prw-ink { position: absolute; inset: 0; background: var(--prw-ink); pointer-events: none; will-change: clip-path; }
.prw-ink .prw-labels { color: #fff; }

.prw-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
`;
