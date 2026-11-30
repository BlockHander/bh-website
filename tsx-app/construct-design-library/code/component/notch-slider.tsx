"use client";
// Construct Design · notch-slider. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=notch-slider

/**
 * NOTCH SLIDER
 *
 * A range you can feel. The track is a ruler of thin ticks; the needle lights
 * them as it passes, and every tick it crosses is plucked: it springs up and
 * settles like a tine, harder the faster you move. The named values (the
 * detents) are magnetic: near one, the needle sticks, then lets go with a
 * click once you pull past it. The value at the top rolls like an odometer,
 * digits sliding in and out as the number gets longer or shorter.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <NotchSlider label="Playback speed" onChange={(v) => (video.playbackRate = v)} />
 *
 * Props
 *   label         the name over the ruler                     "Playback speed"
 *   min, max      the range                                   0.5, 2
 *   step          one tick                                    0.05
 *   detents       the magnetic values, with a label under each [0.5, 0.75, 1, 1.25, 1.5, 2]
 *   defaultValue  where it starts                             1.25
 *   decimals      most decimals the value shows               2
 *   suffix        after the number ("×", "%", " px")          "×"
 *   tone          the lit ticks and the needle                "#17181a"
 *   magnet        how far a detent pulls, in ticks (0 = off)  3
 *                 (while it holds, the needle leans toward your hand)
 *   sound         a soft tick per notch, a click per detent   true
 *   autoplay      while nobody is on it, the needle glides from
 *                 detent to detent by itself, silently, then comes
 *                 back to your value (it never calls onChange)  true
 *   onChange      called with the new value
 *
 * Keyboard: Tab to the ruler, ←/→ one tick, Shift+←/→ or Page Up/Down to the
 * next detent, Home/End to the ends. Touch: drag anywhere on the ruler.
 * Reduced motion: the needle moves straight to the value, nothing is plucked,
 * the digits change without rolling, and it never plays by itself.
 */

import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Props = {
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  detents?: number[];
  defaultValue?: number;
  decimals?: number;
  suffix?: string;
  tone?: string;
  magnet?: number;
  sound?: boolean;
  autoplay?: boolean;
  onChange?: (value: number) => void;
};

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
type Voice = { f: number; to?: number; ms?: number; gain?: number; wave?: OscillatorType; noise?: boolean; q?: number };
let audio: AudioContext | null = null;
function voice(v: Voice) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    if (!audio) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    const ac = audio;
    if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + 0.004;
    const d = Math.min(60, v.ms ?? 30) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, v.gain ?? 0.03), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    let src: AudioScheduledSourceNode;
    if (v.noise) {
      const len = Math.ceil(ac.sampleRate * d);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource();
      s.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = v.f;
      bp.Q.value = v.q ?? 1.4;
      s.connect(bp);
      bp.connect(env);
      src = s;
    } else {
      const o = ac.createOscillator();
      o.type = v.wave ?? "sine";
      o.frequency.setValueAtTime(v.f, t);
      if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, t + d);
      o.connect(env);
      src = o;
    }
    src.start(t);
    src.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the control */
  }
}

/* Trailing zeros go: 1 → "1", 1.5 → "1.5", 1.25 → "1.25". */
function fmt(v: number, decimals: number) {
  let s = v.toFixed(decimals);
  if (s.includes(".")) s = s.replace(/0+$/, "").replace(/\.$/, "");
  return s;
}

/* The odometer. Every digit is a strip of 0–9 that slides; decimal places
   that aren't needed fold to zero width, so "1" → "1.25" grows smoothly. */
function Roll({ value, decimals, suffix }: { value: number; decimals: number; suffix: string }) {
  const s = fmt(value, decimals);
  const [int, dec = ""] = s.split(".");
  const digits = "0123456789".split("");
  const col = (key: string, d: number, off: boolean) => (
    <span key={key} className="ns-col" data-off={off}>
      <span className="ns-strip" style={{ transform: `translateY(${-d * 10}%)` }}>
        {digits.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </span>
    </span>
  );
  return (
    <span className="ns-roll" aria-hidden>
      {int.split("").map((c, i) => (c === "-" ? <span key={`m${int.length - i}`}>−</span> : col(`i${int.length - i}`, +c, false)))}
      <span className="ns-dot" data-off={dec.length === 0}>.</span>
      {Array.from({ length: decimals }, (_, j) => col(`d${j}`, j < dec.length ? +dec[j] : 0, j >= dec.length))}
      <span className="ns-suffix">{suffix}</span>
    </span>
  );
}

export default function NotchSlider({
  label = "Playback speed",
  min = 0.5,
  max = 2,
  step = 0.05,
  detents = [0.5, 0.75, 1, 1.25, 1.5, 2],
  defaultValue = 1.25,
  decimals = 2,
  suffix = "×",
  tone = "#17181a",
  magnet = 3,
  sound = true,
  autoplay = true,
  onChange,
}: Props) {
  const labelId = useId();
  // Everything runs on tick indices (0…n) so floating point never drifts.
  const n = Math.max(1, Math.round((max - min) / step));
  const clampI = (i: number) => Math.min(n, Math.max(0, i));
  const toVal = (i: number) => +(min + i * step).toFixed(Math.max(decimals, 4));
  const detentKey = detents.join(",");
  const det = useMemo(
    () => [...new Set(detents.map((d) => Math.min(n, Math.max(0, Math.round((d - min) / step)))))].sort((a, b) => a - b),
    [detentKey, n, min, step],
  );

  const [idx, setIdx] = useState(() => clampI(Math.round((defaultValue - min) / step)));
  const [grab, setGrab] = useState(false);
  const grabbing = useRef(false);
  const first = useRef(idx / n); // the needle's first paint; after that, only the loop moves it
  const root = useRef<HTMLDivElement>(null);
  const ruler = useRef<HTMLDivElement>(null);
  const ticks = useRef<(HTMLSpanElement | null)[]>([]);
  const sim = useRef({ x: idx, v: 0, target: idx, raf: 0, last: 0, tickAt: 0, detAt: 0 });
  const reduced = useRef(false);
  const live = useRef({ sound, onChange, det, n });
  live.current = { sound, onChange, det, n };
  const home = useRef(idx); //   the value a person last set; the idle demo returns to it
  const hush = useRef(false); // true while the idle demo moves the needle: no sound

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const s = sim.current;
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(s.raf);
    };
  }, []);

  // A crossed tick springs up and rings down. Faster crossings pluck harder.
  const pluck = (k: number, speed: number) => {
    const el = ticks.current[k];
    if (!el || reduced.current) return;
    const isDet = live.current.det.includes(k);
    const a = Math.min(1.15, Math.max(0.35, speed * 0.9)) * (isDet ? 0.55 : 1);
    el.animate(
      [
        { transform: "scaleY(1)" },
        { transform: `scaleY(${1 + a})`, offset: 0.22 },
        { transform: `scaleY(${1 - a * 0.28})`, offset: 0.5 },
        { transform: `scaleY(${1 + a * 0.1})`, offset: 0.76 },
        { transform: "scaleY(1)" },
      ],
      { duration: 560, easing: "cubic-bezier(.2,.7,.3,1)" },
    );
    const now = performance.now();
    const s = sim.current;
    if (!live.current.sound || hush.current) return;
    if (isDet) {
      if (now - s.detAt > 45) {
        s.detAt = now;
        voice({ f: 1700, to: 900, ms: 26, gain: 0.035, wave: "triangle" });
        voice({ f: 3200, ms: 12, gain: 0.03, noise: true, q: 2 });
      }
    } else if (now - s.tickAt > 26) {
      s.tickAt = now;
      voice({ f: 5200, ms: 10, gain: 0.018, noise: true, q: 3 });
    }
  };

  const paint = (x: number) => {
    const N = live.current.n;
    root.current?.style.setProperty("--ns-p", String(Math.min(N + 0.35, Math.max(-0.35, x)) / N));
  };

  // The needle is a damped spring chasing the target, so jumps overshoot a
  // touch and every tick in between gets crossed (and plucked) on the way.
  const run = () => {
    const s = sim.current;
    if (s.raf) return;
    s.last = performance.now();
    const frame = (now: number) => {
      const steps = Math.max(1, Math.min(4, Math.round((now - s.last) / 16.67)));
      s.last = now;
      const prev = s.x;
      if (reduced.current) {
        s.x = s.target;
        s.v = 0;
      } else {
        for (let i = 0; i < steps; i++) {
          s.v += (s.target - s.x) * 0.2;
          s.v *= 0.68;
          s.x += s.v;
        }
      }
      // Ticks crossed this frame: (prev, x] going up, [x, prev) going down.
      const speed = Math.abs(s.x - prev);
      if (speed > 0.02) {
        const [a, b] = s.x > prev ? [Math.floor(prev) + 1, Math.floor(s.x)] : [Math.ceil(s.x), Math.ceil(prev) - 1];
        for (let k = Math.max(0, a); k <= Math.min(live.current.n, b); k++) pluck(k, speed);
      }
      paint(s.x);
      if (Math.abs(s.target - s.x) < 0.002 && Math.abs(s.v) < 0.002) {
        s.x = s.target;
        paint(s.x);
        s.raf = 0;
        return;
      }
      s.raf = requestAnimationFrame(frame);
    };
    s.raf = requestAnimationFrame(frame);
  };

  const commit = (i: number) => {
    const t = clampI(i);
    hush.current = false;
    home.current = t;
    sim.current.target = t;
    run();
    setIdx((old) => {
      if (old !== t) live.current.onChange?.(toVal(t));
      return t;
    });
  };

  // IDLE DEMO. While it's on screen and nobody is on it, the needle glides
  // from detent to detent (far, near, far…), plucking every tick it crosses,
  // with no sound and no onChange. When someone arrives it springs back to the
  // value they left. Remove with autoplay={false}.
  const idle = useIdle(root, autoplay);
  const demo = useRef({ glide: (_to: number) => {} });
  demo.current.glide = (to: number) => {
    sim.current.target = clampI(to);
    run();
    setIdx(clampI(to));
  };
  useEffect(() => {
    if (!idle) return;
    const d = live.current.det.length > 1 ? live.current.det : [0, live.current.n];
    // outside in: highest, lowest, next highest, next lowest…
    const order: number[] = [];
    for (let lo = 0, hi = d.length - 1; lo <= hi; ) {
      order.push(d[hi--]);
      if (lo <= hi) order.push(d[lo++]);
    }
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    let raf = 0;
    let timer = 0;
    let step = 0;
    hush.current = true;
    const leg = () => {
      const from = sim.current.target;
      let to = order[step++ % order.length];
      if (to === from) to = order[step++ % order.length];
      const ms = 420 + Math.abs(to - from) * 62;
      const t0 = performance.now();
      let at = from;
      const frame = (now: number) => {
        const k = Math.min(1, (now - t0) / ms);
        const next = Math.round(from + (to - from) * ease(k));
        if (next !== at) demo.current.glide((at = next));
        if (k < 1) raf = requestAnimationFrame(frame);
        else timer = window.setTimeout(leg, 1150);
      };
      raf = requestAnimationFrame(frame);
    };
    timer = window.setTimeout(leg, 900);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      if (root.current) demo.current.glide(home.current); // still hushed: commit() lifts it on the next real move
    };
  }, [idle]);

  // The magnet: inside its reach a detent holds the needle (the curve is flat
  // at the detent), then lets go faster and faster until you're free of it.
  const attract = (raw: number) => {
    if (magnet <= 0) return Math.round(raw);
    let best = det[0] ?? 0;
    for (const d of det) if (Math.abs(d - raw) < Math.abs(best - raw)) best = d;
    const dist = raw - best;
    if (Math.abs(dist) >= magnet) return Math.round(raw);
    return Math.round(best + Math.sign(dist) * magnet * Math.pow(Math.abs(dist) / magnet, 2.6));
  };

  const fromPointer = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = ruler.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    const raw = ((e.clientX - r.left) / r.width) * n;
    const r0 = Math.min(n, Math.max(0, raw));
    const t = attract(r0);
    // The pull you're putting on a held needle shows: it leans toward your hand.
    const lean = magnet > 0 && det.includes(t) ? Math.max(-1, Math.min(1, (r0 - t) / magnet)) : 0;
    root.current?.style.setProperty("--ns-lean", `${(lean * 14).toFixed(2)}deg`);
    commit(t);
  };
  const release = () => {
    grabbing.current = false;
    setGrab(false);
    root.current?.style.setProperty("--ns-lean", "0deg");
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const up = det.find((d) => d > idx) ?? n;
    const down = [...det].reverse().find((d) => d < idx) ?? 0;
    let to: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") to = e.shiftKey ? up : idx + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = e.shiftKey ? down : idx - 1;
    else if (e.key === "PageUp") to = up;
    else if (e.key === "PageDown") to = down;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = n;
    if (to === null) return;
    e.preventDefault();
    commit(to);
  };

  const value = toVal(idx);

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="ns"
        data-grab={grab}
        style={{ "--ns-tone": tone, "--ns-n": n, "--ns-p": first.current } as CSSProperties}
      >
        <div className="ns-head">
          <span id={labelId} className="ns-label">
            {label}
          </span>
          <Roll value={value} decimals={decimals} suffix={suffix} />
        </div>

        <div
          className="ns-hit"
          role="slider"
          tabIndex={0}
          aria-labelledby={labelId}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={value}
          aria-valuetext={`${fmt(value, decimals)}${suffix}`}
          onKeyDown={onKey}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            grabbing.current = true;
            setGrab(true);
            fromPointer(e);
          }}
          onPointerMove={(e) => {
            if (grabbing.current) fromPointer(e);
          }}
          onPointerUp={release}
          onPointerCancel={release}
        >
          <div ref={ruler} className="ns-ruler">
            {Array.from({ length: n + 1 }, (_, k) => (
              <span
                key={k}
                ref={(el) => {
                  ticks.current[k] = el;
                }}
                className="ns-tick"
                data-det={det.includes(k)}
                style={{ "--k": k, left: `${(k / n) * 100}%` } as CSSProperties}
              />
            ))}
            <span className="ns-needle" aria-hidden />
          </div>
        </div>

        <div className="ns-marks" aria-hidden>
          {det.map((d) => (
            <button
              key={d}
              type="button"
              tabIndex={-1}
              className="ns-mark"
              data-on={d === idx}
              style={{ left: `${(d / n) * 100}%` }}
              onClick={() => commit(d)}
            >
              {fmt(toVal(d), decimals)}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. It comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 2500);
    };
    const io =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([e]) => {
            seen = e.isIntersecting;
            update();
          });
    if (io) io.observe(el);
    else seen = true;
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
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

const css = `
.ns {
  --ns-off: #d9d9d6;
  --ns-ink: #17181a;
  --ns-mute: #8a8a87;
  width: min(320px, 100%);
  font-family: inherit;
  color: var(--ns-ink);
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.ns-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 0 2px 14px;
}
.ns-label {
  font-size: 13px;
  font-weight: 500;
  letter-spacing: -0.005em;
  color: #5d5d5a;
}
.ns-roll {
  display: inline-flex;
  align-items: baseline;
  font-size: 30px;
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.ns-col {
  position: relative;
  display: inline-block;
  width: 1ch;
  height: 1.12em;
  overflow: hidden;
  vertical-align: bottom;
  transition: width 360ms cubic-bezier(.3,1.3,.5,1), opacity 220ms ease;
}
.ns-col[data-off="true"] { width: 0; opacity: 0; }
.ns-strip {
  position: absolute;
  inset: 0 0 auto 0;
  display: flex;
  flex-direction: column;
  transition: transform 520ms cubic-bezier(.3,1.35,.45,1);
}
.ns-strip > span { height: 1.12em; line-height: 1.12em; text-align: center; }
.ns-dot {
  display: inline-block;
  width: 0.28em;
  overflow: hidden;
  text-align: center;
  transition: width 360ms cubic-bezier(.3,1.3,.5,1), opacity 200ms ease;
}
.ns-dot[data-off="true"] { width: 0; opacity: 0; }
.ns-suffix {
  display: inline-block;
  margin-left: 0.1em;
  font-size: 0.72em;
  transform: translateY(-0.08em);
  font-weight: 500;
  color: var(--ns-mute);
}

.ns-hit {
  position: relative;
  padding: 10px 8px 6px;
  margin: 0 -8px;
  border-radius: 10px;
  touch-action: none;
  cursor: grab;
  outline: none;
}
.ns[data-grab="true"] .ns-hit { cursor: grabbing; }
.ns-hit:focus-visible { box-shadow: 0 0 0 2px color-mix(in srgb, var(--ns-tone) 35%, transparent); }
.ns-ruler {
  position: relative;
  height: 34px;
}
.ns-tick {
  --on: clamp(0, calc((var(--ns-p) * var(--ns-n) - var(--k) + 0.35) * 3), 1);
  position: absolute;
  bottom: 0;
  width: 2px;
  height: 12px;
  margin-left: -1px;
  border-radius: 2px;
  background: color-mix(in srgb, var(--ns-tone) calc(var(--on) * 100%), var(--ns-off));
  transform-origin: 50% 100%;
}
.ns-tick[data-det="true"] { height: 22px; width: 2px; }
.ns-needle {
  position: absolute;
  bottom: -4px;
  left: calc(var(--ns-p) * 100%);
  width: 4px;
  height: 38px;
  margin-left: -2px;
  border-radius: 4px;
  background: var(--ns-tone);
  box-shadow: 0 0 0 2.5px #fff, 0 2px 8px -2px rgba(0,0,0,.35);
  transform-origin: 50% 100%;
  transform: rotate(var(--ns-lean, 0deg));
  transition: transform 420ms cubic-bezier(.3,1.9,.45,1);
}
.ns[data-grab="true"] .ns-needle { transform: rotate(var(--ns-lean, 0deg)) scaleY(1.1) scaleX(1.15); transition-duration: 160ms; }

.ns-marks {
  position: relative;
  height: 18px;
  margin-top: 8px;
}
.ns-mark {
  position: absolute;
  top: 0;
  transform: translateX(-50%);
  padding: 0 2px;
  border: 0;
  background: none;
  font: inherit;
  font-size: 11.5px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: var(--ns-mute);
  cursor: pointer;
  transition: color 200ms ease, transform 300ms cubic-bezier(.3,1.5,.5,1);
}
.ns-mark:hover { color: var(--ns-ink); }
.ns-mark[data-on="true"] { color: var(--ns-ink); transform: translateX(-50%) translateY(-1px); }

@media (prefers-reduced-motion: reduce) {
  .ns-strip, .ns-col, .ns-dot, .ns-needle, .ns-mark { transition: none; }
}
`;
