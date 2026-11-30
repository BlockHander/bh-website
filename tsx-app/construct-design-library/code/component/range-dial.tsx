"use client";
// Construct Design · range-dial. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=range-dial

/**
 * RANGE DIAL
 *
 * A thermostat widget. A ring of fine ticks lights up to the setpoint, pale
 * grey at the low end darkening to ink at the top, and the hand at the tip
 * glows orange while it heats, blue while it cools. Inside the ring a
 * soft warm or cool light follows the mode (heating or cooling), and the
 * setpoint sits huge in the middle; its digits lift into place as it changes.
 * Turn it by dragging around the ring (or up and down near the middle),
 * scroll over it, or use the arrow keys. Flick it and it keeps turning, then
 * settles on a half degree. At either end it gives a little, then pushes back.
 * Left alone on screen, it slowly turns itself to a new setpoint every few
 * seconds, so the card is alive in a gallery.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <RangeDial unit="°C" defaultValue={21.5} onChange={(t) => setHeating(t)} />
 *
 * Props
 *   unit          "°C" (10–30 in halves) or "%" (0–100)  "°C"
 *   defaultValue  where it starts                        21.5 for °C, 64 for %
 *   min, max      the range                              from the unit
 *   step          the detent                             0.5 for °C, 1 for %
 *   place         the label top left                     "Living room" / "Kitchen"
 *   now           the reading top right (°C only)        19.5
 *   tone          the dot and the focus ring             "#17181a"
 *   autoplay      turns itself while nobody's there      true
 *   onChange      called with each new value (only for a person's input,
 *                 never for the autoplay demo)
 *   sound         a fine detent tick per step you turn (never for the autoplay)
 *                 (silent under <html data-cd-mute="1">)  true
 *
 * Autoplay: only while it's on screen, nobody's pointing at it and nothing in
 * it has focus. It stops the moment a pointer comes in or it gets focus, and
 * starts again 1.5s after they leave. Grab it mid-turn and it stays where it
 * is, under your hand. Remove it with autoplay={false}.
 *
 * Keyboard: the dial is a slider. Arrow keys move one step, Page Up/Down
 * five, Home/End go to the ends. The scroll wheel turns it once you've
 * clicked or focused it (until you leave it), so scrolling past it never
 * gets stuck. Touch: drag the middle; the page won't scroll under it, but a
 * swipe on the tick ring still scrolls the page.
 * Reduced motion: no autoplay, no momentum or springs, the digits change in place.
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Unit = "°C" | "%";

type Props = {
  unit?: Unit;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  place?: string;
  now?: number;
  tone?: string;
  autoplay?: boolean;
  onChange?: (value: number) => void;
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


const UNITS: Record<Unit, { min: number; max: number; step: number; value: number; place: string; spoken: string; sign: string }> = {
  "°C": { min: 10, max: 30, step: 0.5, value: 21.5, place: "Living room", spoken: "degrees Celsius", sign: "°" },
  "%": { min: 0, max: 100, step: 1, value: 64, place: "Kitchen", spoken: "percent", sign: "%" },
};

const SWEEP = 300; // degrees from min to max, centred on the top; the gap is at the bottom
const TICKS = 61;
const SIZE = 232;
// Where the autoplay turns to, as a share of the range, one after another.
const DEMO = [0.72, 0.46, 0.6, 0.38, 0.8, 0.54];

// The colour of the ring along its sweep: pale grey to ink, so the lit part
// reads as intensity. Swap the stops for your own palette.
type Stops = [number, string][];
const RAMPS: Record<Unit, Stops> = {
  "°C": [
    [0, "#cfcfcd"],
    [1, "#17181a"],
  ],
  "%": [
    [0, "#cfcfcd"],
    [1, "#17181a"],
  ],
};

// A fine film grain for the card: fractal noise as a tiny SVG, a few percent dark.
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 -.45'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='.06'/%3E%3C/svg%3E")`;

export default function RangeDial(props: Props) {
  const unit: Unit = props.unit === "%" ? "%" : "°C";
  const u = UNITS[unit];
  const min = props.min ?? u.min;
  const max = props.max ?? u.max;
  const step = props.step ?? u.step;
  const place = props.place ?? u.place;
  const now = props.now ?? 19.5;
  const tone = props.tone ?? "#17181a";
  const blip = useBlip(props.sound ?? true);
  const lastTick = useRef(0);
  const autoplay = props.autoplay ?? true;
  const { onChange } = props;
  const span = max - min;
  const decimals = step < 1 ? 1 : 0;

  const snap = useCallback((v: number) => Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min)), [min, max, step]);
  const start = snap(props.defaultValue ?? u.value);

  const [value, setValue] = useState(start);
  const raw = useRef(start); // the continuous value the hand is turning; may sit a little past the ends
  const shown = useRef(start);
  const card = useRef<HTMLDivElement>(null);
  const dial = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const reduced = useRef(false);
  const demo = useRef(false); // true while the autoplay is the one turning it
  const drag = useRef<{ id: number; last: number; y: number; samples: [number, number][] } | null>(null);

  // The unit changed (from your controls): start again at its default.
  const unitRef = useRef(unit);
  useEffect(() => {
    if (unitRef.current === unit) return;
    unitRef.current = unit;
    cancelAnimationFrame(raf.current);
    raw.current = start;
    commit(start);
    paint();
  }, [unit]); // only a unit change should reset it

  // Digits roll when the value changes at a reading pace. When it races (a
  // flick, a held key) they swap in place instead, so two half-rolled digits
  // never sit on top of each other.
  const lastChange = useRef(0);
  const commit = (v: number) => {
    const s = snap(v);
    if (s !== shown.current) {
      const t = performance.now();
      dial.current?.setAttribute("data-fast", String(t - lastChange.current < 240));
      lastChange.current = t;
      shown.current = s;
      setValue(s);
      if (!demo.current) {
        onChange?.(s);
        if (t - lastTick.current > 22) {
          lastTick.current = t;
          blip({ f: 2800 + ((s - min) / span) * 1400, d: 0.012, g: 0.024, noise: true });
        }
      }
    }
  };

  // Past an end, the dial turns at most ~9° more, and harder the further you go.
  const visualAngle = (r: number) => {
    const over = r > max ? r - max : r < min ? r - min : 0;
    const base = ((Math.min(max, Math.max(min, r)) - min) / span) * SWEEP;
    const overDeg = (over / span) * SWEEP;
    return base + Math.sign(overDeg) * rubber(Math.abs(overDeg), 9);
  };

  const paint = () => {
    const a = visualAngle(raw.current);
    const el = dial.current;
    if (!el) return;
    el.style.setProperty("--a", `${(a - SWEEP / 2).toFixed(2)}deg`);
    // the hand (the lit tip) wears the colour of the ring where it stands
    el.style.setProperty("--hc", rampAt(RAMPS[unitRef.current], a / SWEEP));
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    paint();
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(raf.current);
    };
  }, []); // set up once

  /**
   * Coast with velocity v (units per ms), bounce off the ends, then settle on
   * a step. With `to`, glide there on a soft spring instead (the autoplay).
   */
  const settle = (v0 = 0, to?: number) => {
    cancelAnimationFrame(raf.current);
    if (reduced.current) {
      raw.current = snap(to ?? raw.current);
      commit(raw.current);
      paint();
      return;
    }
    let v = v0 * 1000; // units per second
    let phase: "coast" | "spring" = to === undefined && Math.abs(v0) * 1000 > span * 0.15 ? "coast" : "spring";
    let target = snap(to ?? raw.current);
    let last = performance.now();
    const k = to === undefined ? 320 : 9; // the demo turns slowly, like a hand taking its time
    const c = 2 * (to === undefined ? 0.72 : 0.92) * Math.sqrt(k);
    const tick = (t: number) => {
      let dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        if (phase === "coast") {
          raw.current += v * h;
          v *= Math.exp(-h / 0.16); // friction: a flick dies out in about half a second
          const out = raw.current > max || raw.current < min;
          if (out || Math.abs(v) < span * 0.04) {
            phase = "spring";
            target = snap(raw.current);
          }
        } else {
          v += (-k * (raw.current - target) - c * v) * h;
          raw.current += v * h;
        }
        dt -= h;
      }
      commit(raw.current);
      paint();
      if (phase === "spring" && Math.abs(raw.current - target) < span * 0.0005 && Math.abs(v) < span * 0.01) {
        raw.current = target;
        commit(target);
        paint();
        demo.current = false;
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const nudge = (steps: number) => {
    demo.current = false;
    const from = drag.current ? raw.current : snap(raw.current);
    raw.current = Math.min(max, Math.max(min, snap(from + steps * step)));
    commit(raw.current);
    if (reduced.current) paint();
    else settle(0);
  };

  // Scroll wheel: only once the dial is engaged (clicked, dragged or focused),
  // so a page scrolling past it doesn't get caught. Needs a non-passive
  // listener so the page doesn't scroll too while it turns the dial.
  const nudgeRef = useRef(nudge);
  nudgeRef.current = nudge;
  const engaged = useRef(false);
  useEffect(() => {
    const el = dial.current;
    if (!el) return;
    let acc = 0;
    const onWheel = (e: WheelEvent) => {
      if (!engaged.current) return;
      e.preventDefault();
      acc += e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
      const steps = Math.trunc(acc / 24);
      if (steps !== 0) {
        acc -= steps * 24;
        nudgeRef.current(-steps);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  // AUTOPLAY. `idle` is true while it's on screen, nobody's pointing at it and
  // nothing in it has focus (and motion is welcome).
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = card.current;
    if (!el || !autoplay || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1500);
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
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [autoplay]);

  // The demo: every ~3.6s, turn slowly to the next setpoint and settle there.
  const settleRef = useRef(settle);
  settleRef.current = settle;
  useEffect(() => {
    if (!idle) return;
    let n = 0;
    const go = () => {
      let to = snap(min + DEMO[n % DEMO.length] * span);
      if (to === snap(raw.current)) to = snap(min + DEMO[++n % DEMO.length] * span);
      n++;
      demo.current = true;
      settleRef.current(0, to);
    };
    const first = window.setTimeout(go, 900);
    const every = window.setInterval(go, 3600);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [idle, min, span, snap]);

  const angleAt = (e: { clientX: number; clientY: number }) => {
    const r = dial.current!.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    return { deg: (Math.atan2(dy, dx) * 180) / Math.PI, dist: Math.hypot(dx, dy) };
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    // Taking over: whatever was turning it stops right where it is.
    cancelAnimationFrame(raf.current);
    demo.current = false;
    engaged.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, last: angleAt(e).deg, y: e.clientY, samples: [[e.timeStamp, raw.current]] };
    dial.current?.setAttribute("data-grab", "true");
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const { deg, dist } = angleAt(e);
    let delta: number;
    if (dist > 40) {
      // Around the dial: the angle you moved through, wrapped to ±180°.
      delta = ((((deg - d.last) % 360) + 540) % 360) - 180;
    } else {
      // Near the middle the angle is jumpy: up and down turns it instead.
      delta = (d.y - e.clientY) * 1.1;
    }
    d.last = deg;
    d.y = e.clientY;
    const slack = span * 0.12;
    raw.current = Math.min(max + slack, Math.max(min - slack, raw.current + (delta / SWEEP) * span));
    d.samples.push([e.timeStamp, raw.current]);
    if (d.samples.length > 6) d.samples.shift();
    commit(raw.current);
    paint();
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    dial.current?.setAttribute("data-grab", "false");
    settle(velocity(d.samples));
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1, PageUp: 5, PageDown: -5 };
    if (e.key in map) nudge(map[e.key]);
    else if (e.key === "Home") nudge(-Infinity);
    else if (e.key === "End") nudge(Infinity);
    else return;
    e.preventDefault();
  };

  const ticks = useMemo(
    () =>
      Array.from({ length: TICKS }, (_, i) => {
        const t = i / (TICKS - 1);
        const a = ((-SWEEP / 2 + t * SWEEP - 90) * Math.PI) / 180;
        const r1 = SIZE / 2 - 2;
        const r0 = r1 - 11;
        const f = (n: number) => n.toFixed(2);
        return { t, c: rampAt(RAMPS[unit], t), x1: f(SIZE / 2 + Math.cos(a) * r0), y1: f(SIZE / 2 + Math.sin(a) * r0), x2: f(SIZE / 2 + Math.cos(a) * r1), y2: f(SIZE / 2 + Math.sin(a) * r1) };
      }),
    [unit],
  );

  // The pointer's angle is painted straight onto the element (see paint), so it
  // follows the hand between detents. React only sets where it starts.
  const [startAngle] = useState(() => `${(((start - min) / span) * SWEEP - SWEEP / 2).toFixed(2)}deg`);
  const [startColour] = useState(() => rampAt(RAMPS[unit], (start - min) / span));

  const frac = (value - min) / span;
  const text = value.toFixed(decimals);
  const width = Math.max(max.toFixed(decimals).length, min.toFixed(decimals).length);
  const chars = text.padStart(width, " ").split("");
  const status =
    unit === "°C"
      ? value > now
        ? "Heating"
        : value < now
          ? "Cooling"
          : "Holding"
      : value === 0
        ? "Muted"
        : "Volume";
  const mode = unit === "%" ? (value === 0 ? "hold" : "vol") : status === "Heating" ? "heat" : status === "Cooling" ? "cool" : "hold";

  return (
    <>
      <style>{css}</style>
      <div ref={card} className="rdl" data-unit={unit === "%" ? "pct" : "deg"} style={{ "--tone": tone, "--grain": GRAIN } as CSSProperties}>
        <div className="rdl-top">
          <span className="rdl-place">
            <i aria-hidden />
            {place}
          </span>
          <span className="rdl-aside" aria-hidden>
            {unit === "°C" ? `Now ${now.toFixed(1)}°` : "Speaker"}
          </span>
        </div>

        <div
          ref={dial}
          className="rdl-dial"
          role="slider"
          tabIndex={0}
          aria-label={unit === "°C" ? `${place} temperature` : `${place} volume`}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={`${text} ${u.spoken}`}
          data-grab="false"
          data-mode={mode}
          style={{ "--a": startAngle, "--hc": startColour } as CSSProperties}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
          onFocus={() => (engaged.current = true)}
          onBlur={() => (engaged.current = false)}
          onPointerLeave={() => {
            if (!drag.current) engaged.current = false;
          }}
        >
          <div className="rdl-light" aria-hidden />
          <svg className="rdl-ring" viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden>
            {ticks.map((k, i) => (
              <line key={i} className="rdl-tick" data-lit={k.t <= frac + 1e-6} style={{ "--c": k.c } as CSSProperties} x1={k.x1} y1={k.y1} x2={k.x2} y2={k.y2} />
            ))}
          </svg>
          <div className="rdl-hand" aria-hidden>
            <span />
          </div>
          <span className="rdl-end rdl-min" aria-hidden>
            {min}
            {u.sign}
          </span>
          <span className="rdl-end rdl-max" aria-hidden>
            {max}
            {u.sign}
          </span>

          <div className="rdl-face" aria-hidden>
            <span className="rdl-value">
              {chars.map((ch, i) => (
                <Slot key={chars.length - i} ch={ch} />
              ))}
              <span className="rdl-unit">{u.sign}</span>
            </span>
            <span className="rdl-status">
              <i />
              {status}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * One character of the number. A digit changes the way the system's numbers
 * do: the old one lifts, blurs and fades while the new one rises into its
 * place (all ten sit stacked; only the current one shows). No window, so no
 * digit is ever sliced. Everything that isn't a digit just sits.
 */
function Slot({ ch }: { ch: string }) {
  if (ch === " ") return <span className="rdl-slot" data-blank="true" />;
  if (!/\d/.test(ch)) return <span className="rdl-sym">{ch}</span>;
  const n = Number(ch);
  return (
    <span className="rdl-slot">
      {"0123456789".split("").map((d, i) => (
        <span key={d} className="rdl-digit" data-at={i < n ? "up" : i > n ? "down" : "on"}>
          {d}
        </span>
      ))}
    </span>
  );
}

/* ------------------------------------------------------------ helpers */

/** The colour at t (0–1) along a ramp, mixed in sRGB between its stops. */
function rampAt(stops: Stops, t: number) {
  const x = Math.min(1, Math.max(0, t));
  let k = 1;
  while (k < stops.length - 1 && stops[k][0] < x) k++;
  const [t0, c0] = stops[k - 1];
  const [t1, c1] = stops[k];
  const f = t1 > t0 ? (x - t0) / (t1 - t0) : 0;
  const ch = (c: string, i: number) => parseInt(c.slice(1 + i * 2, 3 + i * 2), 16);
  let out = "#";
  for (let i = 0; i < 3; i++) out += Math.round(ch(c0, i) + (ch(c1, i) - ch(c0, i)) * f).toString(16).padStart(2, "0");
  return out;
}

function rubber(d: number, c: number) {
  return c * (1 - 1 / (d / c + 1));
}

function velocity(s: [number, number][]) {
  if (s.length < 2) return 0;
  const [t0, v0] = s[0];
  const [t1, v1] = s[s.length - 1];
  const dt = t1 - t0;
  return dt > 0 && dt < 160 ? (v1 - v0) / dt : 0;
}

const css = `
.rdl {
  --tone: #17181a;
  position: relative;
  box-sizing: border-box;
  /* no card: the dial is the object, a white disc sitting on whatever is behind it */
  width: ${SIZE + 20}px;
  padding: 0 0 10px;
  color: #17181a;
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
}
.rdl-top { display: flex; align-items: center; justify-content: space-between; height: 18px; padding: 0 6px; }
.rdl-place {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 13px; line-height: 1; color: #737270;
}
.rdl-place i { width: 6px; height: 6px; border-radius: 99px; background: var(--tone); flex: none; }
.rdl-aside {
  font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: #8a8a8a;
}

.rdl-dial {
  --a: 0deg;
  position: relative;
  width: ${SIZE}px;
  height: ${SIZE}px;
  margin: 22px auto 0;
  border-radius: 999px;
  /* the ring lets a vertical swipe scroll the page; only the middle holds on */
  touch-action: pan-y pinch-zoom;
  cursor: grab;
  outline: none;
}
.rdl-dial[data-grab="true"] { cursor: grabbing; }
/* the disc: a little bigger than the ring, lit from above; it gives under the hand */
.rdl-dial::before {
  content: "";
  position: absolute;
  inset: -10px;
  border-radius: 999px;
  background: var(--grain), #fff;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .05),
    0 1px 1px rgb(0 0 0 / .05),
    0 14px 30px -14px rgb(0 0 0 / .24),
    inset 0 1px 0 #fff,
    inset 0 -8px 16px -10px rgb(0 0 0 / .1);
  transition: transform 380ms cubic-bezier(.3, 1.5, .5, 1);
}
.rdl-dial[data-grab="true"]::before { transform: scale(.982); transition-duration: 140ms; }
.rdl-dial:focus-visible::before {
  box-shadow:
    0 0 0 2px #f1f1f1,
    0 0 0 4px var(--tone),
    0 14px 30px -14px rgb(0 0 0 / .24),
    inset 0 1px 0 #fff;
}
.rdl-ring { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.rdl-tick {
  stroke: #dededa;
  stroke-width: 1.7;
  stroke-linecap: round;
  transition: stroke 180ms ease;
}
.rdl-tick[data-lit="true"] { stroke: var(--c); }

/* a soft light inside the ring: warm while it heats, cool while it cools */
.rdl-light {
  position: absolute;
  inset: 16px;
  border-radius: 999px;
  pointer-events: none;
}
.rdl-light::before, .rdl-light::after {
  content: "";
  position: absolute; inset: 0;
  border-radius: inherit;
  opacity: 0;
  transition: opacity 700ms ease;
}
.rdl-light::before {
  background:
    radial-gradient(closest-side at 50% 58%, rgb(255 106 31 / .14), rgb(255 106 31 / .05) 55%, rgb(255 106 31 / 0) 100%);
}
.rdl-light::after {
  background:
    radial-gradient(closest-side at 50% 58%, rgb(10 132 255 / .13), rgb(10 132 255 / .05) 55%, rgb(10 132 255 / 0) 100%);
}
.rdl-dial[data-mode="heat"] .rdl-light::before { opacity: 1; }
.rdl-dial[data-mode="cool"] .rdl-light::after,
.rdl-dial[data-mode="vol"] .rdl-light::after { opacity: .75; }

/* the hand: one longer tick that follows the value continuously, inside the ring */
.rdl-hand {
  position: absolute; inset: 0;
  transform: rotate(var(--a));
  pointer-events: none;
}
.rdl-hand span {
  position: absolute;
  left: 50%; top: -3px;
  width: 3px; height: 19px;
  margin-left: -1.5px;
  border-radius: 3px;
  background: var(--hc);
  /* the lit tip glows softly in its own colour */
  box-shadow:
    0 0 6px 1px color-mix(in srgb, var(--hc) 55%, transparent),
    0 0 18px 4px color-mix(in srgb, var(--hc) 22%, transparent);
  transition: transform 260ms cubic-bezier(.3, 1.4, .5, 1);
  transform-origin: 50% 0;
}
.rdl-dial[data-grab="true"] .rdl-hand span { transform: scaleY(1.18); }
/* the hand says what the room is doing: orange heating, blue cooling, ink otherwise */
.rdl-dial[data-mode="heat"] .rdl-hand span { background: #ff6a1f; box-shadow: 0 0 6px 1px rgb(255 106 31 / .5), 0 0 16px 3px rgb(255 106 31 / .18); }
.rdl-dial[data-mode="cool"] .rdl-hand span { background: #0a84ff; box-shadow: 0 0 6px 1px rgb(10 132 255 / .5), 0 0 16px 3px rgb(10 132 255 / .18); }
.rdl-dial[data-mode="vol"] .rdl-hand span, .rdl-dial[data-mode="hold"] .rdl-hand span { box-shadow: none; }

.rdl-end {
  position: absolute;
  bottom: 6px;
  font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: #a3a3a0;
}
.rdl-min { right: calc(50% + 12px); color: #a3a2a0; }
.rdl-max { left: calc(50% + 12px); color: #a3a2a0; }
.rdl[data-unit="pct"] .rdl-min { color: #a3a2a0; }
.rdl[data-unit="pct"] .rdl-max { color: #a3a2a0; }

.rdl-face {
  position: absolute;
  inset: 44px;
  border-radius: 999px;
  touch-action: none;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 4px;
  text-align: center;
}
.rdl-value {
  display: inline-flex;
  align-items: flex-start;
  font-size: 58px;
  font-weight: 400;
  letter-spacing: -0.045em;
  line-height: 1.1;
  font-variant-numeric: tabular-nums;
}
.rdl-slot {
  position: relative;
  display: inline-block;
  width: .56em;
  height: 1.1em;
  transition: width 260ms cubic-bezier(.3, 1.2, .5, 1), opacity 200ms ease;
}
.rdl-slot[data-blank="true"] { width: 0; opacity: 0; }
.rdl-digit {
  position: absolute;
  inset: 0;
  text-align: center;
  transition: transform 320ms cubic-bezier(.3, 1.25, .5, 1), opacity 170ms ease, filter 170ms ease;
}
.rdl-digit[data-at="up"] { transform: translateY(-.28em) scale(.94); opacity: 0; filter: blur(4px); }
.rdl-digit[data-at="down"] { transform: translateY(.28em) scale(.94); opacity: 0; filter: blur(4px); }
/* Racing through values (a sweep, a flick): swap at once, no ghosts; the soft
   lift-and-blur is for when it slows down and settles. */
.rdl-dial[data-fast="true"] .rdl-digit { transition: none; }
.rdl-sym { width: .24em; text-align: center; }
.rdl-unit { width: .2em; margin-right: -.2em; letter-spacing: 0; } /* the sign hangs, so the digits sit in the middle */
.rdl-status {
  --s: #8a8a8a;
  --sd: #a3a3a0;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 22px;
  padding: 0 10px 0 8px;
  border-radius: 99px;
  font-size: 12.5px;
  line-height: 1;
  color: var(--s);
  background: color-mix(in srgb, var(--sd) 13%, transparent);
  transition: color 300ms ease, background-color 300ms ease;
}
.rdl-status i {
  width: 6px; height: 6px; border-radius: 99px; flex: none;
  background: var(--sd);
  box-shadow: 0 0 6px color-mix(in srgb, var(--sd) 70%, transparent);
  transition: background-color 300ms ease, box-shadow 300ms ease;
}
.rdl-dial[data-mode="heat"] .rdl-status { --s: #c94a0c; --sd: #ff6a1f; }
.rdl-dial[data-mode="cool"] .rdl-status { --s: #0a6fd8; --sd: #0a84ff; }
.rdl-dial[data-mode="vol"] .rdl-status { --s: #17181a; --sd: #17181a; }

@media (prefers-reduced-motion: reduce) {
  .rdl-digit { transition: opacity 120ms ease; transform: none !important; filter: none !important; }
  .rdl-dial::before { transition: none; transform: none !important; }
  .rdl-slot, .rdl-tick, .rdl-hand span, .rdl-light::before, .rdl-light::after, .rdl-status, .rdl-status i { transition-duration: 1ms; }
}
`;
