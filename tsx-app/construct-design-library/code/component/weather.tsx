"use client";
// Construct Design · weather. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=weather

/**
 * WEATHER
 *
 * The day as a strip of tape under a needle, and the real sky behind it.
 * Drag anywhere (or fling it): the tape of hours slides under the needle
 * with momentum, ticks on every half hour and settles on one, and the sky
 * is a photograph that changes with the hour you land on: stars, first
 * light, a clear morning, cloud building at noon, rain in the afternoon,
 * the blue hour as it clears. The temperature rolls like a counter, and the
 * rain and wind readings follow. The day is a loop: keep flinging and night
 * comes round again.
 *
 * Left alone, the tape runs by itself, slowly. It only does that while it is
 * on screen, and it hands over the moment a pointer comes over it or a
 * keyboard focuses it, picking up again 1.5s after you leave, from the hour
 * you left it at.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The six sky
 * photographs are yours to replace: pass your own in `skies`.
 *
 *   <Weather city="Lisbon" unit="C" onChange={(hour) => setHour(hour)} />
 *
 * Props
 *   city       Lisbon | Oslo | Tokyo: the name, its high and its low       "Lisbon"
 *   unit       "C" | "F"                                                    "C"
 *   hour       the hour it opens at, 0 to 24                                12.5
 *   skies      { night, dawn, morning, noon, rain, dusk }: picture URLs     /design/components/weather/<name>.webp
 *   autoplay   let the tape run by itself when nobody is touching it        true
 *   sound      a fine tick on every half hour that passes the needle while
 *              you drag or fling (never for the autoplay; silent under
 *              <html data-cd-mute="1">)                                     true
 *   onChange   called with the hour (0 to 24) when it settles
 *
 * Keyboard: focus the tape, then ←/→ move half an hour (Shift: three hours),
 * Home/End jump to midnight / 23:30. Reduced motion: no autoplay, no
 * momentum, the skies swap without a drift.
 *
 * The needle and its time are white: set --wx-needle on .wx to change them.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type City = "Lisbon" | "Oslo" | "Tokyo";
type SkyName = "night" | "dawn" | "morning" | "noon" | "rain" | "dusk";

type Props = {
  city?: City;
  unit?: "C" | "F";
  hour?: number;
  skies?: Partial<Record<SkyName, string>>;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (hour: number) => void;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (freq: number) => {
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
        const t = a.currentTime;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.022, t + 0.002);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.014);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(freq, t);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.03);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------- data */

const CITIES: Record<City, { high: number; low: number; wind: string }> = {
  Lisbon: { high: 24, low: 16, wind: "NW" },
  Oslo: { high: 14, low: 7, wind: "SW" },
  Tokyo: { high: 28, low: 21, wind: "SE" },
};

const SKIES: Record<SkyName, string> = {
  night: "/design/components/weather/night.webp",
  dawn: "/design/components/weather/dawn.webp",
  morning: "/design/components/weather/morning.webp",
  noon: "/design/components/weather/noon.webp",
  rain: "/design/components/weather/rain.webp",
  dusk: "/design/components/weather/dusk.webp",
};
const ORDER: SkyName[] = ["night", "dawn", "morning", "noon", "rain", "dusk"];

// Which photograph is the sky at each hour. Between two entries it dissolves
// from one into the next.
const DAY: [number, SkyName][] = [
  [0, "night"],
  [4.5, "night"],
  [6.5, "dawn"],
  [9, "morning"],
  [10.5, "morning"],
  [13, "noon"],
  [14.5, "noon"],
  [16.5, "rain"],
  [18, "rain"],
  [20, "dusk"],
  [21, "dusk"],
  [23, "night"],
  [24, "night"],
];

const WORDS: [number, string][] = [
  [0, "Clear night"],
  [5.25, "First light"],
  [7.75, "Clear"],
  [11.75, "Partly cloudy"],
  [15.5, "Rain"],
  [18.5, "Clearing"],
  [21.75, "Clear night"],
];

const wrap = (t: number) => ((t % 24) + 24) % 24;
const bump = (h: number, at: number, width: number) => Math.exp(-(((h - at) / width) ** 2));
const smooth = (k: number) => k * k * (3 - 2 * k);

function skyAt(h: number) {
  for (let i = 0; i < DAY.length - 1; i++) {
    const [a, from] = DAY[i];
    const [b, to] = DAY[i + 1];
    if (h >= a && h <= b) return { from, to, k: from === to ? 0 : smooth((h - a) / (b - a)) };
  }
  return { from: "night" as SkyName, to: "night" as SkyName, k: 0 };
}

// Coolest just before sunrise, warmest mid-afternoon, and the rain takes two degrees off.
const tempAt = (h: number, low: number, high: number) =>
  (low + high) / 2 + ((high - low) / 2) * Math.cos(((h - 15) / 24) * Math.PI * 2) - 2.2 * bump(h, 16.8, 1.3);
const rainAt = (h: number) => Math.round((4 + 82 * bump(h, 16.9, 1.9) + 14 * bump(h, 13.6, 1.2)) / 5) * 5;
const windAt = (h: number) => Math.round(7 + 11 * bump(h, 16.2, 2.6) + 2 * Math.sin(h * 0.9));
const wordAt = (h: number) => {
  let w = WORDS[0][1];
  for (const [at, word] of WORDS) if (h >= at) w = word;
  return w;
};
const clock = (h: number) => {
  const m = Math.round(h * 60) % 1440;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

// The tape: one hour is this many pixels, and this many hours show either side of the needle.
const PX = 30;
const SPAN = 7;

export default function Weather({
  city = "Lisbon",
  unit = "C",
  hour = 12.5,
  skies,
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const tick = useTick(sound);
  const { ref, running, reduced } = useAutoplay(autoplay);
  // t is the tape's position in hours. It is never wrapped, so the tape can
  // be flung round and round; everything shown reads it modulo 24.
  const [t, setT] = useState(hour);
  const tRef = useRef(hour);
  const [coasting, setCoasting] = useState(false);
  const [dragging, setDragging] = useState(false);
  const drag = useRef<{ x: number; at: number; v: number } | null>(null);
  const notch = useRef(Math.floor(hour * 2));
  const changed = useRef(onChange);
  changed.current = onChange;

  useEffect(() => {
    tRef.current = hour;
    setT(hour);
    notch.current = Math.floor(hour * 2);
  }, [hour]);

  const move = useCallback(
    (v: number, audible: boolean) => {
      tRef.current = v;
      setT(v);
      const n = Math.floor(v * 2);
      if (n !== notch.current) {
        notch.current = n;
        // a higher tick by day, a lower one at night
        if (audible) tick(1500 + 700 * Math.sin((wrap(v) / 24) * Math.PI));
      }
    },
    [tick],
  );

  // One loop for everything that moves by itself: the fling after a drag
  // (it slows, then is pulled onto the nearest half hour), and the autoplay.
  useEffect(() => {
    if (!coasting && !running) return;
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      if (coasting) {
        const d = drag.current;
        let x = tRef.current;
        if (d && Math.abs(d.v) > 0.0007) {
          x += d.v * dt;
          d.v *= Math.exp(-dt / 360);
        } else {
          const target = Math.round(x * 2) / 2;
          x += (target - x) * (1 - Math.exp(-dt / 70));
          if (Math.abs(target - x) < 0.004) {
            x = target;
            drag.current = null;
            setCoasting(false);
            changed.current?.(wrap(x));
          }
        }
        move(x, true);
      } else {
        move(tRef.current + dt * 0.0011, false); // a little over an hour a second
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [coasting, running, move]);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, at: performance.now(), v: 0 };
    setCoasting(false);
    setDragging(true);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !dragging) return;
    const r = e.currentTarget.getBoundingClientRect();
    const k = e.currentTarget.offsetWidth ? r.width / e.currentTarget.offsetWidth : 1; // inside a scaled parent
    const dh = -(e.clientX - d.x) / k / PX;
    const now = performance.now();
    const dt = Math.max(1, now - d.at);
    d.v = d.v * 0.6 + (dh / dt) * 0.4; // hours per millisecond, smoothed
    d.x = e.clientX;
    d.at = now;
    move(tRef.current + dh, true);
  };
  const onUp = () => {
    if (!dragging) return;
    setDragging(false);
    const d = drag.current;
    if (!d) return;
    if (performance.now() - d.at > 90) d.v = 0; // held still before letting go: no fling
    if (reduced) {
      drag.current = null;
      const target = Math.round(tRef.current * 2) / 2;
      move(target, false);
      changed.current?.(wrap(target));
      return;
    }
    d.v = Math.max(-0.03, Math.min(0.03, d.v));
    setCoasting(true);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const big = e.shiftKey ? 3 : 0.5;
    const now = Math.round(tRef.current * 2) / 2;
    let v: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") v = now + big;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") v = now - big;
    else if (e.key === "PageUp") v = now + 3;
    else if (e.key === "PageDown") v = now - 3;
    else if (e.key === "Home") v = now - wrap(now);
    else if (e.key === "End") v = now - wrap(now) + 23.5;
    if (v === null) return;
    e.preventDefault();
    drag.current = null;
    setCoasting(false);
    move(v, true);
    changed.current?.(wrap(v));
  };

  const h = wrap(t);
  const c = CITIES[city] ?? CITIES.Lisbon;
  const toUnit = (v: number) => Math.round(unit === "F" ? v * 1.8 + 32 : v);
  const temp = toUnit(tempAt(h, c.low, c.high));
  const sky = skyAt(h);
  const src = { ...SKIES, ...skies };
  const word = wordAt(h);

  // The ticks either side of the needle, every half hour. The ones nearest
  // the needle stand taller, so the tape seems to swell as it passes under it.
  const first = Math.ceil((t - SPAN) * 2) / 2;
  const ticks: { key: number; x: number; hgt: number; label: string | null; o: number }[] = [];
  for (let th = first; th <= t + SPAN; th += 0.5) {
    const d = Math.abs(th - t);
    const whole = Number.isInteger(th);
    const third = whole && wrap(th) % 3 === 0;
    const near = Math.max(0, 1 - d / 1.25);
    ticks.push({
      key: th * 2,
      x: (th - t) * PX,
      hgt: (third ? 15 : whole ? 10 : 5) + 10 * near * near,
      label: third ? String(wrap(th)).padStart(2, "0") : null,
      o: whole ? 1 : 0.6,
    });
  }

  return (
    <>
      <style>{css}</style>
      <div
        ref={ref}
        className="wx"
        data-dragging={dragging}
        style={{ "--wx-drift": `${(Math.sin((h / 24) * Math.PI * 2) * 2.4).toFixed(2)}%` } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="wx-sky" aria-hidden>
          {ORDER.map((name) => (
            <img
              key={name}
              src={src[name]}
              alt=""
              draggable={false}
              decoding="async"
              style={{
                opacity: name === sky.to && sky.k > 0 ? +sky.k.toFixed(3) : name === sky.from ? 1 : 0,
                zIndex: name === sky.to && sky.k > 0 ? 2 : name === sky.from ? 1 : 0,
              }}
            />
          ))}
        </div>
        <div className="wx-shade" aria-hidden />

        <div className="wx-head">
          <div className="wx-place">
            <span className="wx-city">{city}</span>
            <span key={word} className="wx-word">
              {word}
            </span>
          </div>
          <dl className="wx-read">
            <div>
              <dt>High</dt>
              <dd>{toUnit(c.high)}°</dd>
              <dt>Low</dt>
              <dd>{toUnit(c.low)}°</dd>
            </div>
            <div>
              <dt>Rain</dt>
              <dd>{rainAt(h)}%</dd>
            </div>
            <div>
              <dt>Wind</dt>
              <dd>
                {windAt(h)} km/h {c.wind}
              </dd>
            </div>
          </dl>
        </div>

        <div className="wx-mid">
          <div className="wx-temp" aria-hidden>
            <Roll value={String(temp)} />
            <span className="wx-deg">°</span>
          </div>
        </div>

        <div
          className="wx-tape"
          role="slider"
          tabIndex={0}
          aria-label={`Hour of the day in ${city}`}
          aria-valuemin={0}
          aria-valuemax={1439}
          aria-valuenow={Math.round(h * 60) % 1440}
          aria-valuetext={`${clock(h)}, ${temp} degrees, ${word}`}
          onKeyDown={onKey}
        >
          <div className="wx-ticks" aria-hidden>
            {ticks.map((k) => (
              <i key={k.key} style={{ transform: `translateX(${k.x.toFixed(2)}px)`, height: `${k.hgt.toFixed(1)}px`, opacity: k.o }}>
                {k.label && <b>{k.label}</b>}
              </i>
            ))}
          </div>
          <span className="wx-needle" aria-hidden>
            <span className="wx-time">{clock(h)}</span>
          </span>
        </div>
      </div>
    </>
  );
}

/* A number that rolls: one 0–9 strip per digit, slid to the digit it shows. */
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="wx-roll">
      {chars.map((ch, i) =>
        ch >= "0" && ch <= "9" ? (
          <span key={chars.length - i} className="wx-roll-col">
            <span className="wx-roll-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={`s${i}`}>{ch === "-" ? "−" : ch}</span>
        ),
      )}
    </span>
  );
}

/**
 * Autoplay that politely gets out of the way. Runs only while the block is on
 * screen, nobody's pointer is over it and no keyboard focus is inside it.
 * Stops the instant someone arrives; starts again 1.5s after they leave.
 */
function useAutoplay(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(true);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hover = false;
    let focus = false;
    let timer = 0;
    const engage = () => {
      clearTimeout(timer);
      setIdle(false);
    };
    const release = () => {
      clearTimeout(timer);
      if (hover || focus) return;
      timer = window.setTimeout(() => setIdle(true), 1500);
    };
    const onEnter = () => {
      hover = true;
      engage();
    };
    const onLeave = () => {
      hover = false;
      release();
    };
    const onFocusIn = () => {
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerdown", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerdown", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, reduced, running: enabled && visible && idle && !reduced };
}

const css = `
.wx {
  --wx-needle: #fff;
  --wx-drift: 0%;
  position: relative;
  box-sizing: border-box;
  width: 372px;
  max-width: 100%;
  height: 272px;
  border-radius: 30px;
  overflow: hidden;
  isolation: isolate;
  background: #16212e;
  color: #fff;
  font-family: inherit;
  cursor: grab;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  box-shadow: 0 1px 2px rgb(0 0 0 / .18), 0 26px 44px -26px rgb(10 20 34 / .7);
}
.wx[data-dragging="true"] { cursor: grabbing; }
.wx *, .wx *::before, .wx *::after { box-sizing: border-box; }

/* The sky: six photographs stacked, two of them showing at a time. They are
   a little larger than the frame and slide a few pixels with the hour. */
.wx-sky { position: absolute; inset: 0; z-index: 0; }
.wx-sky img {
  position: absolute; inset: 0; width: 100%; height: 100%;
  object-fit: cover; display: block; pointer-events: none;
  transform: scale(1.1) translate3d(var(--wx-drift), 0, 0);
  will-change: opacity;
}
/* just enough shade for white type on a bright noon, and a floor for the tape */
.wx-shade {
  position: absolute; inset: 0; z-index: 1; pointer-events: none; border-radius: inherit;
  background:
    linear-gradient(to top, rgb(6 12 22 / .58), rgb(6 12 22 / .22) 30%, rgb(6 12 22 / .08) 60%, rgb(6 12 22 / 0) 80%),
    linear-gradient(to bottom, rgb(6 12 22 / .4), rgb(6 12 22 / 0) 46%);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .1);
}

.wx-head {
  position: absolute; z-index: 2; left: 22px; right: 22px; top: 18px;
  display: flex; align-items: flex-start; justify-content: space-between;
  pointer-events: none;
  text-shadow: 0 1px 10px rgb(6 12 22 / .35);
}
.wx-place { display: flex; flex-direction: column; }
.wx-city { font-size: 17px; font-weight: 500; line-height: 22px; letter-spacing: -0.01em; }
.wx-word { font-size: 13px; line-height: 17px; color: rgb(255 255 255 / .78); animation: wx-word 360ms cubic-bezier(.3, 1.3, .5, 1) both; }
@keyframes wx-word { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }

.wx-mid {
  position: absolute; z-index: 2; left: 20px; right: 22px; bottom: 82px;
  display: flex; align-items: flex-end; justify-content: space-between;
  pointer-events: none;
  text-shadow: 0 2px 26px rgb(6 12 22 / .5), 0 0 2px rgb(6 12 22 / .22);
}
/* the shadow is a filter, not a text-shadow: the digits roll inside clipped columns, and a text-shadow would be cut square */
.wx-temp { display: flex; align-items: flex-start; font-size: 92px; font-weight: 400; line-height: 1; letter-spacing: -0.05em; height: 80px; text-shadow: none; filter: drop-shadow(0 2px 14px rgb(6 12 22 / .38)); }
.wx-deg { font-size: 56px; line-height: 1; margin: 2px 0 0 2px; font-weight: 400; }
.wx-roll { display: inline-flex; height: 1em; margin-top: -8px; }
.wx-roll-col { display: inline-block; height: 1em; overflow: hidden; }
.wx-roll-strip { display: flex; flex-direction: column; transition: transform 420ms cubic-bezier(.3, 1.3, .45, 1); }
.wx-roll-strip > span { display: block; height: 1em; text-align: center; }

.wx-read { margin: 3px 0 0; display: flex; flex-direction: column; gap: 1px; font-size: 12.5px; line-height: 17px; font-variant-numeric: tabular-nums; }
.wx-read > div { display: flex; justify-content: flex-end; gap: 5px; }
.wx-read dt { color: rgb(255 255 255 / .72); }
.wx-read dd { margin: 0; font-weight: 500; }
.wx-read dd + dt { margin-left: 5px; }

/* The tape. The ticks slide under a needle that never moves. */
.wx-tape {
  position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: 74px;
  outline: none;
}
.wx-tape:focus-visible .wx-time { box-shadow: 0 0 0 2px rgb(6 12 22 / .7), 0 0 0 4px var(--wx-needle); }
.wx-ticks {
  position: absolute; left: 0; right: 0; top: 24px; height: 46px;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 22%, #000 78%, transparent);
  mask-image: linear-gradient(to right, transparent, #000 22%, #000 78%, transparent);
}
.wx-ticks i {
  position: absolute; left: 50%; bottom: 18px; width: 1.5px; margin-left: -.75px;
  border-radius: 1px; background: #fff;
}
.wx-ticks b {
  position: absolute; left: 50%; top: 100%; margin-top: 5px; transform: translateX(-50%);
  font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10px; font-weight: 500; line-height: 1;
  font-style: normal; color: rgb(255 255 255 / .8);
}
.wx-needle {
  position: absolute; left: 50%; top: 24px; width: 2px; height: 32px; margin-left: -1px;
  border-radius: 1px; background: var(--wx-needle);
  box-shadow: 0 0 0 3px rgb(6 12 22 / .22);
}
.wx-time {
  position: absolute; left: 50%; bottom: 100%; transform: translateX(-50%);
  margin-bottom: 4px; padding: 0 8px; height: 22px; border-radius: 11px;
  display: grid; place-items: center;
  background: var(--wx-needle); color: #0b1420;
  font-size: 12px; font-weight: 600; line-height: 1; font-variant-numeric: tabular-nums; letter-spacing: .01em;
  box-shadow: 0 4px 12px -4px rgb(6 12 22 / .5);
  transition: transform 260ms cubic-bezier(.3, 1.5, .5, 1);
}
.wx[data-dragging="true"] .wx-time { transform: translateX(-50%) scale(1.08) translateY(-1px); }

@media (prefers-reduced-motion: reduce) {
  .wx-sky img { transform: scale(1.02); }
  .wx-roll-strip, .wx-time { transition: none; }
  .wx-word { animation: none; }
}
`;
