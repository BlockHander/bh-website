"use client";
// Construct Design · seat-stepper. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=seat-stepper

/**
 * SEAT STEPPER
 *
 * A quantity stepper whose digits roll like an odometer: up when you add,
 * down when you take away, and 9 → 10 turns the wheels the way a real
 * counter would while the new digit slides in. Hold a button and it repeats,
 * faster the longer you hold. Hit the limit and the number gives a small
 * shake instead of moving. The price line underneath rolls along with it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SeatStepper label="Seats" price={19} defaultValue={3} max={10} onChange={setSeats} />
 *
 * Props
 *   label         what you're counting                          "Seats"
 *   value         controlled value (leave out for uncontrolled)
 *   defaultValue  starting value when uncontrolled              3
 *   min, max      the limits                                    1, 10
 *   price         unit price for the line underneath (0 hides it)  19
 *   currency      symbol before prices                          "€"
 *   tone          the + button's colour                        "#17181a"
 *   onChange      called with the new value
 *   autoplay      add and remove a few seats while nobody is using it   true
 *   sound         a tick per step (pitch follows the count), a dull knock at a limit
 *                 (silent under <html data-cd-mute="1">)            true
 *
 * Keyboard: Tab to − or +, Enter or Space steps (hold to repeat); arrow keys
 * step from either button. The new total is announced politely.
 * Reduced motion: digits change in place, and the limit flashes instead of shaking.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type RefObject } from "react";

type Props = {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  price?: number;
  currency?: string;
  tone?: string;
  onChange?: (value: number) => void;
  autoplay?: boolean;
  sound?: boolean;
};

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


/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it
   (silently). Delete the hook and its effect to switch the demo off. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

export default function SeatStepper({
  label = "Seats",
  value,
  defaultValue = 3,
  min = 1,
  max = 10,
  price = 19,
  currency = "€",
  tone = "#17181a",
  onChange,
  autoplay = true,
  sound = true,
}: Props) {
  const loud = useBlip(sound);
  const hush = useRef(false); // true while the idle demo plays: it makes no sound
  const blip = useCallback<typeof loud>((b) => void (hush.current || loud(b)), [loud]);
  const [inner, setInner] = useState(defaultValue);
  const n = clamp(value ?? inner, min, max);
  const latest = useRef(n);
  latest.current = n;
  const num = useRef<HTMLSpanElement>(null);

  // THE DEMO: left alone, it adds a few seats one by one, then takes them away.
  const box = useRef<HTMLDivElement>(null);
  const idle = useIdle(box, autoplay && value === undefined);
  hush.current = idle;
  const tour = useRef({ dir: 1, left: 3 });
  useEffect(() => {
    if (!idle) return;
    const t = window.setInterval(() => {
      const d = tour.current;
      if (d.left === 0) {
        // a breath at each end, then the other way
        d.dir = -d.dir;
        d.left = 3;
        return;
      }
      d.left--;
      setInner((v) => clamp(v + d.dir, min, max));
    }, 720);
    return () => clearInterval(t);
  }, [idle, min, max]);
  const repeat = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [places] = useState(() => String(Math.max(Math.abs(max), Math.abs(min))).length);
  const [totalPlaces] = useState(() => String(Math.round(Math.max(Math.abs(max), Math.abs(min)) * price)).length);

  /** One step. Returns false (and shakes) at a limit. */
  const step = (dir: 1 | -1) => {
    const next = latest.current + dir;
    if (next < min || next > max) {
      blip({ f: 180, to: 120, d: 0.05, g: 0.04 });
      bump(dir);
      return false;
    }
    latest.current = next;
    // a dry tick, a semitone up or down per seat
    blip({ f: 2200 * Math.pow(2, (next - min) / 12), d: 0.018, g: 0.03, noise: true });
    if (value === undefined) setInner(next);
    onChange?.(next);
    return true;
  };

  // At a limit the number refuses: a small shake towards the way you pushed.
  const bump = (dir: 1 | -1) => {
    const el = num.current;
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.animate([{ color: "#e5484d" }, { color: "#e5484d", offset: 0.6 }, {}], { duration: 420 });
      return;
    }
    const d = 7 * dir;
    el.animate(
      [
        { transform: "translateX(0)" },
        { transform: `translateX(${d}px)`, offset: 0.18 },
        { transform: `translateX(${-d * 0.7}px)`, offset: 0.42 },
        { transform: `translateX(${d * 0.4}px)`, offset: 0.66 },
        { transform: `translateX(${-d * 0.15}px)`, offset: 0.84 },
        { transform: "translateX(0)" },
      ],
      { duration: 380, easing: "ease-out" },
    );
  };

  // Hold to repeat: one step now, then after a pause, faster and faster.
  // (It stops on pointer up, cancel or lost capture; not on blur, because
  // Safari blurs the focused button on mouse down.)
  const stop = () => clearTimeout(repeat.current);
  const press = (dir: 1 | -1) => (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    stop();
    if (!step(dir)) return;
    let delay = 150;
    const go = () => {
      if (!step(dir)) return;
      delay = Math.max(55, delay * 0.86);
      repeat.current = setTimeout(go, delay);
    };
    repeat.current = setTimeout(go, 420);
  };
  useEffect(() => stop, []);

  const keys = (dir: 1 | -1) => (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " ") {
      // Space: step on every keydown, including the key's own auto-repeat.
      e.preventDefault();
      step(dir);
    } else if (e.key === "ArrowUp" || e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const total = Math.round(n * price);
  const unit = label.toLowerCase();

  return (
    <>
      <style>{css}</style>
      <div className="rlc" ref={box} role="group" aria-label={label} style={{ "--tone": tone } as CSSProperties}>
        <span className="rlc-label" aria-hidden>
          {label}
        </span>
        <div className="rlc-stepper">
          <button
            type="button"
            className="rlc-btn"
            aria-label={`Fewer ${unit}`}
            aria-disabled={n <= min}
            onPointerDown={press(-1)}
            onPointerUp={stop}
            onPointerCancel={stop}
            onLostPointerCapture={stop}
            onKeyDown={keys(-1)}
            // Enter and assistive tech arrive as a click with no pointer (detail 0).
            onClick={(e) => e.detail === 0 && step(-1)}
            onContextMenu={(e) => e.preventDefault()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
              <path d="M5 12h14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
          <span ref={num} className="rlc-num" aria-hidden>
            <Roller value={n} places={places} />
          </span>
          <button
            type="button"
            className="rlc-btn rlc-add"
            aria-label={`More ${unit}`}
            aria-disabled={n >= max}
            onPointerDown={press(1)}
            onPointerUp={stop}
            onPointerCancel={stop}
            onLostPointerCapture={stop}
            onKeyDown={keys(1)}
            onClick={(e) => e.detail === 0 && step(1)}
            onContextMenu={(e) => e.preventDefault()}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden>
              <path d="M5 12h14M12 5v14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {price > 0 && (
          <span className="rlc-price" aria-hidden>
            {currency}
            {price} <span className="rlc-x">×</span> <Roller value={n} places={places} /> <span className="rlc-x">=</span>{" "}
            <b className="rlc-total">
              {currency}
              <Roller value={total} places={totalPlaces} short />
            </b>
          </span>
        )}
        <output className="rlc-sr" aria-live="polite">
          {`${label}: ${n}${price > 0 ? `, total ${currency}${total}` : ""}`}
        </output>
      </div>
    </>
  );
}

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, Math.round(v)));
}

/* ------------------------------------------------------------------ roller */

/**
 * An odometer. Each column is a wheel whose position is the whole number
 * above it (57 → units wheel at 57, tens at 5), so every wheel turns the
 * right way: 9 → 10 rolls the units up through 0 while the tens turn 0 → 1.
 * Each wheel is a damped spring painted straight to the DOM (no re-render
 * per frame), so a long press can retarget it mid-roll without a jump.
 */
function Roller({ value, places, short = false }: { value: number; places: number; short?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const [first] = useState(value);
  const sim = useRef<{ pos: number[]; vel: number[]; target: number[] } | null>(null);
  const ks = Array.from({ length: places }, (_, i) => places - 1 - i); // most significant first

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wheels = Array.from(el.querySelectorAll<HTMLElement>("[data-wheel]"));
    if (!sim.current) {
      const start = ks.map((k) => Math.floor(first / 10 ** k));
      sim.current = { pos: start.slice(), vel: ks.map(() => 0), target: start.slice() };
    }
    const s = sim.current;
    // Odometer: each wheel goes to the whole number above it (always the true way).
    // Short (for totals that jump by more than one): each wheel takes the shortest
    // way to its new digit, so €190 → €171 doesn't spin the units through 19 rows.
    const targets = short
      ? ks.map((k, i) => s.target[i] + ofs(Math.floor(value / 10 ** k) % 10, s.target[i]))
      : ks.map((k) => Math.floor(value / 10 ** k));
    s.target = targets;
    const paint = () =>
      wheels.forEach((w, i) => {
        for (let d = 0; d < 10; d++) {
          const o = ofs(d, s.pos[i]);
          const node = w.children[d + 1] as HTMLElement; // [0] is the width placeholder
          node.style.setProperty("--o", o.toFixed(4));
          node.style.opacity = String(Math.max(0, 1 - Math.abs(o) * 0.9));
        }
      });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.pos = targets.slice();
      s.vel = targets.map(() => 0);
      paint();
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      let moving = false;
      for (let i = 0; i < targets.length; i++) {
        s.vel[i] += (-280 * (s.pos[i] - targets[i]) - 26 * s.vel[i]) * dt;
        s.pos[i] += s.vel[i] * dt;
        if (Math.abs(s.pos[i] - targets[i]) > 0.002 || Math.abs(s.vel[i]) > 0.02) moving = true;
        else {
          s.pos[i] = targets[i];
          s.vel[i] = 0;
        }
      }
      paint();
      if (moving) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={root} className="rlc-roller">
      {ks.map((k) => {
        const start = Math.floor(first / 10 ** k);
        return (
          <span key={k} className="rlc-colwrap" data-shown={k === 0 || value >= 10 ** k}>
            <span className="rlc-col" data-wheel>
              <span className="rlc-ph">0</span>
              {Array.from({ length: 10 }, (_, d) => {
                const o = ofs(d, start);
                return (
                  <span key={d} className="rlc-digit" style={{ "--o": o, opacity: Math.max(0, 1 - Math.abs(o) * 0.9) } as CSSProperties}>
                    {d}
                  </span>
                );
              })}
            </span>
          </span>
        );
      })}
    </span>
  );
}

/** Where digit d sits relative to a wheel at position p, in rows (-5…5). */
function ofs(d: number, p: number) {
  return ((((d - p) % 10) + 15) % 10) - 5;
}

const css = `
.rlc {
  --ink: #17181a;
  position: relative;
  display: inline-grid;
  justify-items: center;
  gap: 12px;
  color: var(--ink);
  font-family: inherit;
}
.rlc-label {
  font-size: 13px;
  font-weight: 500;
  color: #737270;
}
.rlc-stepper {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 56px;
  padding: 0 8px;
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.06),
    0 1px 2px rgba(0, 0, 0, 0.04),
    0 8px 20px -10px rgba(0, 0, 0, 0.12);
}
.rlc-btn {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: #f1f1f1;
  color: var(--ink);
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  transition: background-color 160ms ease, color 160ms ease, transform 280ms cubic-bezier(.3, 1.6, .5, 1), opacity 200ms ease;
}
.rlc-btn:hover { background: #e8e8e7; }
.rlc-btn:active { background: #e2e2e1; transform: scale(0.9); transition-duration: 80ms; }
.rlc-btn:focus-visible { outline: 2px solid var(--tone); outline-offset: 2px; }
/* + is the main action: filled. */
.rlc-add {
  background: var(--tone);
  color: #fff;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
.rlc-add:hover { background: color-mix(in srgb, var(--tone) 88%, #000); }
.rlc-add:active { background: color-mix(in srgb, var(--tone) 80%, #000); color: #fff; }
.rlc-btn[aria-disabled="true"] { opacity: 0.38; }
.rlc-add[aria-disabled="true"] { opacity: 1; background: #f1f1f1; color: #b5b4b2; box-shadow: none; }
.rlc-btn[aria-disabled="true"]:active { background: #f1f1f1; transform: scale(0.96); }
.rlc-btn:not(.rlc-add)[aria-disabled="true"]:active { color: var(--ink); }

.rlc-num {
  display: inline-flex;
  justify-content: center;
  min-width: 56px;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
}
.rlc-price {
  font-size: 14px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: #737270;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 0;
}
.rlc-x { margin: 0 0.4em; opacity: 0.7; }
.rlc-total { display: inline-flex; font-weight: 600; color: var(--ink); }

.rlc-roller { display: inline-flex; }
.rlc-colwrap {
  display: inline-grid;
  grid-template-columns: 1fr;
  transition: grid-template-columns 360ms cubic-bezier(.3, 1.25, .5, 1), opacity 220ms ease;
}
.rlc-colwrap[data-shown="false"] { grid-template-columns: 0fr; opacity: 0; }
.rlc-col {
  position: relative;
  display: block;
  min-width: 0;
  overflow: hidden;
  line-height: 1.5;
  -webkit-mask-image: linear-gradient(transparent, #000 22%, #000 78%, transparent);
  mask-image: linear-gradient(transparent, #000 22%, #000 78%, transparent);
}
.rlc-ph { visibility: hidden; }
.rlc-digit {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  text-align: center;
  transform: translateY(calc(var(--o) * 100%));
}

.rlc-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .rlc-btn, .rlc-colwrap { transition-duration: 1ms; }
  .rlc-btn:active { transform: none; }
}
`;
