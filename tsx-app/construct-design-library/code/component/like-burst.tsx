"use client";
// Construct Design · like-burst. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=like-burst

/**
 * LIKE BURST
 *
 * A like button with a count. Like it: the heart squashes, then pops and
 * fills from the middle with a soft pop, a ring and a spray of sparks in
 * the heart's own colour fly out and drift down, and the count rolls up like
 * an odometer (1,289 → 1,290 turns two wheels). Unlike it and it goes back
 * quietly: the fill drains, the count rolls down, no party.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <LikeBurst count={post.likes} defaultLiked={post.likedByMe} onChange={(on) => save(on)} />
 *
 * Props
 *   count         likes from everyone else                 1289
 *   defaultLiked  whether you already like it              false
 *   tone          the heart and spark colour               "#f2334f"
 *   label         what the button does                     "Like"
 *   onChange      called with true / false on every press
 *   autoplay      likes and unlikes itself while nobody is on it (silent,
 *                 never calls onChange)            true
 *   sound         a soft pop on like, a quiet tick on unlike  true
 *
 * Keyboard: Tab to it, Space or Enter toggles. It is a toggle button
 * (aria-pressed) and its label carries the current count.
 * Reduced motion: no scraps and no squash; the fill fades and the number
 * changes in place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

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
  count?: number;
  defaultLiked?: boolean;
  tone?: string;
  label?: string;
  onChange?: (liked: boolean) => void;
  autoplay?: boolean;
  sound?: boolean;
};

/* The scraps fan up and out to the left, so none land on the count.
   Fixed data, so server and client render the same thing:
   angle (deg), distance (px), spin (deg), colour slot, shape, size (px), delay (ms). */
const SCRAPS: [number, number, number, number, number, number, number][] = [
  [-90, 52, 140, 0, 0, 10, 0],
  [-66, 58, -110, 1, 1, 9, 20],
  [-44, 62, 200, 2, 2, 9, 10],
  [-26, 74, -160, 3, 3, 8, 30],
  [-114, 54, 120, 3, 1, 8, 0],
  [-138, 52, -90, 0, 0, 9, 40],
  [-162, 50, 170, 1, 3, 8, 15],
  [180, 48, -130, 2, 2, 9, 25],
  [156, 50, 100, 0, 3, 8, 5],
  [132, 48, -180, 3, 2, 9, 35],
  [110, 44, 150, 1, 1, 7, 10],
  [-80, 46, -70, 2, 0, 7, 45],
];
// One colour, four strengths: the sparks are the heart's own colour.
const PALETTE = [
  "var(--tone)",
  "color-mix(in srgb, var(--tone) 55%, #fff)",
  "color-mix(in srgb, var(--tone) 80%, #000)",
  "color-mix(in srgb, var(--tone) 30%, #fff)",
];

export default function LikeBurst({ count = 1289, defaultLiked = false, tone = "#f2334f", label = "Like", onChange, autoplay = true, sound = true }: Props) {
  const blip = useBlip(sound);
  const [liked, setLiked] = useState(defaultLiked);
  // Bumped on every like, so the burst and the pop replay from the start.
  const [burst, setBurst] = useState(0);
  const [places] = useState(() => Math.max(1, String(Math.floor(Math.abs(count)) + 1).length));
  const n = Math.max(0, Math.floor(count)) + (liked ? 1 : 0);

  const heart = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLButtonElement>(null);
  const idle = useIdle(root, autoplay);

  const toggle = (quiet = false) => {
    const next = !liked;
    if (quiet) {
      /* autoplay: no sound */
    } else if (next) {
      blip({ f: 520, to: 1040, d: 0.05, g: 0.045 });
      blip({ f: 4200, noise: true, d: 0.03, g: 0.015, at: 0.06 });
    } else blip({ f: 700, to: 480, d: 0.03, g: 0.025, type: "triangle" });
    setLiked(next);
    if (next) setBurst((b) => b + 1);
    if (!quiet) onChange?.(next);
    // Squash, stretch, pop, settle on a like; a small dip on an unlike.
    // The Web Animations API replays cleanly on every press, even mid-flight.
    const el = heart.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.getAnimations().forEach((a) => a.cancel());
    if (next)
      el.animate(
        [
          { transform: "scale(1, 1)" },
          { transform: "scale(1.22, 0.72)", offset: 0.14 },
          { transform: "scale(0.86, 1.2)", offset: 0.34 },
          { transform: "scale(1.14, 1.04)", offset: 0.56 },
          { transform: "scale(0.97, 0.99)", offset: 0.76 },
          { transform: "scale(1, 1)" },
        ],
        { duration: 620, easing: "cubic-bezier(.3, .7, .4, 1)" },
      );
    else el.animate([{ transform: "scale(1)" }, { transform: "scale(0.86)", offset: 0.4 }, { transform: "scale(1)" }], { duration: 260, easing: "ease-out" });
  };

  // AUTOPLAY: like, hold, unlike, wait, for ever. Remove this (and useIdle)
  // if the button should only move when pressed.
  const auto = useRef(toggle);
  auto.current = toggle;
  useEffect(() => {
    if (!idle) return;
    const t = window.setInterval(() => auto.current(true), 1900);
    return () => clearInterval(t);
  }, [idle]);

  return (
    <>
      <style>{css}</style>
      <button
        type="button"
        className="lkb"
        data-liked={liked}
        aria-pressed={liked}
        aria-label={`${label}, ${n.toLocaleString("en-US")} likes`}
        ref={root}
        onClick={() => toggle()}
        style={{ "--tone": tone } as CSSProperties}
      >
        <span className="lkb-icon" aria-hidden>
          {burst > 0 && liked && (
            <span key={burst} className="lkb-burst">
              <span className="lkb-ring" />
              {SCRAPS.map(([a, d, r, c, s, size, delay], i) => {
                const rad = (a * Math.PI) / 180;
                return (
                  <svg
                    key={i}
                    className="lkb-scrap"
                    width={size}
                    height={size}
                    viewBox="0 0 10 10"
                    style={
                      {
                        "--x": `${(Math.cos(rad) * d).toFixed(1)}px`,
                        "--y": `${(Math.sin(rad) * d).toFixed(1)}px`,
                        "--r": `${r}deg`,
                        "--delay": `${delay}ms`,
                        color: PALETTE[c],
                      } as CSSProperties
                    }
                  >
                    {/* A round spark or a thin streak. */}
                    {s % 2 === 0 ? <circle cx="5" cy="5" r="3.2" fill="currentColor" /> : <rect x="0.5" y="3.6" width="9" height="2.8" rx="1.4" fill="currentColor" />}
                  </svg>
                );
              })}
            </span>
          )}
          <span ref={heart} className="lkb-heart">
            <svg width="24" height="24" viewBox="0 0 24 24">
              <path className="lkb-line" d={HEART} />
              <path className="lkb-fill" d={HEART} />
            </svg>
          </span>
        </span>
        <span className="lkb-count" aria-hidden>
          <Roller value={n} places={places} group />
        </span>
      </button>
    </>
  );
}

const HEART =
  "M12 20.2c-.3 0-.6-.1-.8-.3C8.6 17.8 3 13.4 3 8.9 3 6.1 5.1 4 7.7 4c1.8 0 3.3.9 4.3 2.4C13 4.9 14.5 4 16.3 4 18.9 4 21 6.1 21 8.9c0 4.5-5.6 8.9-8.2 11-.2.2-.5.3-.8.3z";

/* ------------------------------------------------------------------ roller */

/**
 * An odometer. Each column is a wheel whose position is the whole number
 * above it (1,289 → units wheel at 1289, tens at 128…), so every wheel turns
 * the right way and always the short way. Each wheel is a damped spring,
 * painted straight to the DOM (no re-render per frame) and interruptible.
 */
function Roller({ value, places, group = false }: { value: number; places: number; group?: boolean }) {
  const root = useRef<HTMLSpanElement>(null);
  const [first] = useState(value);
  const sim = useRef<{ pos: number[]; vel: number[] } | null>(null);
  const reduced = useRef(false);
  const ks = Array.from({ length: places }, (_, i) => places - 1 - i); // most significant first

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const wheels = Array.from(el.querySelectorAll<HTMLElement>("[data-wheel]"));
    const targets = ks.map((k) => Math.floor(value / 10 ** k));
    if (!sim.current) sim.current = { pos: ks.map((k) => Math.floor(first / 10 ** k)), vel: ks.map(() => 0) };
    const s = sim.current;
    const paint = () =>
      wheels.forEach((w, i) => {
        const digits = w.children;
        for (let d = 0; d < 10; d++) {
          const o = ofs(d, s.pos[i]);
          const node = digits[d + 1] as HTMLElement; // [0] is the width placeholder
          node.style.setProperty("--o", o.toFixed(4));
          node.style.opacity = String(Math.max(0, 1 - Math.abs(o) * 0.9));
        }
      });
    if (reduced.current) {
      s.pos = targets.slice();
      s.vel = targets.map(() => 0);
      paint();
      return;
    }
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      let moving = false;
      for (let i = 0; i < targets.length; i++) {
        const x = s.pos[i] - targets[i];
        s.vel[i] += (-260 * x - 25 * s.vel[i]) * dt;
        s.pos[i] += s.vel[i] * dt;
        if (Math.abs(s.pos[i] - targets[i]) > 0.002 || Math.abs(s.vel[i]) > 0.02) moving = true;
        else {
          s.pos[i] = targets[i];
          s.vel[i] = 0;
        }
      }
      paint();
      if (moving) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  return (
    <span ref={root} className="lkb-roller">
      {ks.map((k) => {
        const shown = k === 0 || value >= 10 ** k;
        const start = Math.floor(first / 10 ** k);
        return (
          <span key={k} className="lkb-colwrap" data-shown={shown}>
            <span className="lkb-colin">
            <span className="lkb-col" data-wheel>
              <span className="lkb-ph">0</span>
              {Array.from({ length: 10 }, (_, d) => {
                const o = ofs(d, start);
                return (
                  <span key={d} className="lkb-digit" style={{ "--o": o, opacity: Math.max(0, 1 - Math.abs(o) * 0.9) } as CSSProperties}>
                    {d}
                  </span>
                );
              })}
            </span>
            {group && k > 0 && k % 3 === 0 && <span className="lkb-sep">,</span>}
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

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. Comes back 2.5s after someone leaves.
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
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    if (io) io.observe(el);
    else seen = true;
    const enter = () => { over = true; clearTimeout(t); update(); };
    const exit = () => { over = false; later(); };
    const fin = () => { focused = true; clearTimeout(t); update(); };
    const fout = () => { focused = false; later(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

const css = `
.lkb {
  --ink: #17181a;
  /* Sized up a quarter so it carries a tile on its own. Delete for the compact 44px button. */
  zoom: 1.25;
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 44px;
  padding: 0 17px 0 14px;
  border: 0;
  border-radius: 999px;
  background: #fff;
  color: var(--ink);
  font-family: inherit;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  box-shadow:
    inset 0 0 0 1px rgba(0, 0, 0, 0.07),
    0 1px 2px rgba(0, 0, 0, 0.05),
    0 8px 20px -12px rgba(0, 0, 0, 0.18);
  transition: transform 320ms cubic-bezier(.3, 1.5, .5, 1), background-color 300ms ease, box-shadow 300ms ease;
}
.lkb:hover { box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12), 0 1px 2px rgba(0, 0, 0, 0.05), 0 8px 20px -12px rgba(0, 0, 0, 0.18); }
.lkb:active { transform: scale(0.95); transition-duration: 100ms; }
.lkb:focus-visible { outline: 2px solid var(--tone); outline-offset: 3px; }
.lkb[data-liked="true"] {
  background: color-mix(in srgb, var(--tone) 7%, #fff);
  box-shadow:
    inset 0 0 0 1px color-mix(in srgb, var(--tone) 22%, transparent),
    0 1px 2px rgba(0, 0, 0, 0.05),
    0 8px 20px -12px color-mix(in srgb, var(--tone) 45%, transparent);
}

.lkb-icon { position: relative; display: grid; place-items: center; width: 22px; height: 22px; }
.lkb-heart svg { width: 22px; height: 22px; }
.lkb-heart { display: grid; transform-origin: 50% 70%; }
.lkb-heart svg { display: block; overflow: visible; }
.lkb-line {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linejoin: round;
  transition: stroke 200ms ease;
}
.lkb-fill {
  fill: var(--tone);
  transform-origin: 12px 12.5px;
  transform: scale(0);
  transition: transform 160ms ease-in;
}
.lkb[data-liked="true"] .lkb-line { stroke: var(--tone); }
.lkb[data-liked="true"] .lkb-fill { transform: scale(1); transition: transform 420ms 70ms cubic-bezier(.3, 1.6, .5, 1); }

/* The burst: a ring and twelve scraps, centred on the heart. */
.lkb-burst { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; }
.lkb-ring {
  position: absolute;
  left: -22px; top: -22px;
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 1.5px solid var(--tone);
  opacity: 0;
  animation: lkb-ring 480ms 90ms cubic-bezier(.2, .7, .3, 1) both;
}
@keyframes lkb-ring {
  0%   { opacity: 0.9; transform: scale(0.25); border-width: 6px; }
  100% { opacity: 0; transform: scale(1.35); border-width: 0.5px; }
}
.lkb-scrap {
  position: absolute;
  left: 0; top: 0;
  margin: -5px 0 0 -5px;
  opacity: 0;
  animation: lkb-fly 860ms calc(90ms + var(--delay)) cubic-bezier(.15, .7, .3, 1) both;
}
@keyframes lkb-fly {
  0%   { opacity: 1; transform: translate(0, 0) rotate(0deg) scale(0.2); }
  48%  { opacity: 1; transform: translate(var(--x), var(--y)) rotate(calc(var(--r) * 0.6)) scale(1); }
  100% { opacity: 0; transform: translate(calc(var(--x) * 1.12), calc(var(--y) + 16px)) rotate(var(--r)) scale(0.7); }
}

/* The count. */
.lkb-count {
  display: inline-flex;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
  transition: color 240ms ease;
}
.lkb[data-liked="true"] .lkb-count { color: color-mix(in srgb, var(--tone) 82%, var(--ink)); }
.lkb-roller { display: inline-flex; }
.lkb-colwrap {
  display: inline-grid;
  grid-template-columns: 1fr;
  transition: grid-template-columns 320ms cubic-bezier(.3, 1.2, .5, 1), opacity 200ms ease;
}
.lkb-colwrap[data-shown="false"] { grid-template-columns: 0fr; opacity: 0; }
.lkb-colin { display: flex; min-width: 0; overflow: hidden; }
.lkb-col {
  position: relative;
  display: block;
  overflow: hidden;
  line-height: 1.5;
  -webkit-mask-image: linear-gradient(transparent, #000 20%, #000 80%, transparent);
  mask-image: linear-gradient(transparent, #000 20%, #000 80%, transparent);
}
.lkb-ph { visibility: hidden; }
.lkb-digit {
  position: absolute;
  left: 0; top: 0;
  width: 100%;
  text-align: center;
  transform: translateY(calc(var(--o) * 100%));
}
.lkb-sep { line-height: 1.5; }

@media (prefers-reduced-motion: reduce) {
  .lkb-burst { display: none; }
  .lkb-fill, .lkb[data-liked="true"] .lkb-fill { transform: scale(1); opacity: 0; transition: opacity 200ms ease; }
  .lkb[data-liked="true"] .lkb-fill { opacity: 1; }
  .lkb, .lkb-colwrap { transition-duration: 1ms; }
}
`;
