"use client";
// Construct Design · streak-flame. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=streak-flame

/**
 * STREAK FLAME
 *
 * A streak you keep alive. The flame is the count: small after a day, tall
 * by the end of the week. Check in (press it anywhere) and today's dot
 * throws a spark up into the fire, which flares past its new size and
 * settles; the number rolls over like an odometer; embers lift off. Seven
 * days in a row and the week is perfect.
 *
 * After a perfect week it holds, then goes back to where it started so the
 * demo can be played again (remove that timer in your app, and drive `start`
 * from your data). Left alone it checks itself in, silently.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <StreakFlame start={3} onCheckIn={(days) => save(days)} />
 *
 * Props
 *   start      days already done this week, 0 to 6           3
 *   tone       the flame                                     "#ff4b1f"
 *   autoplay   check itself in when nobody is touching it    true
 *   sound      a soft whoosh, higher each day                true
 *   onCheckIn  called with the new count
 *
 * Keyboard: it is one button; Space/Enter checks in. Reduced motion: no
 * self-play, the flame stands still and changes size without a bounce.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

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

/* --------------------------------------------------------------- self-play
   The block plays itself while it is on screen and nobody is there: no
   pointer over it, no keyboard focus inside it. It stops the instant someone
   arrives and starts again 1.5s after they leave. Never under reduced motion.
   (Mouse clicks don't count as focus, or one click would stop it for good.) */
function useAutoplay<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);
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
    const onFocusIn = (e: FocusEvent) => {
      let keyboard = true;
      try {
        keyboard = !!(e.target as Element | null)?.matches(":focus-visible");
      } catch {
        keyboard = true;
      }
      if (!keyboard) return;
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      if (!focus) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, running: enabled && visible && idle && !reduced };
}

type Props = {
  start?: number;
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onCheckIn?: (days: number) => void;
};

const WEEK = ["M", "T", "W", "T", "F", "S", "S"];
const PITCH = 30; // px from one day's dot to the next
// where each ember drifts to (px), fixed so server and browser agree
const EMBERS = [
  [-30, -64],
  [22, -78],
  [-10, -96],
  [34, -52],
  [-38, -40],
  [8, -70],
];
// the inner flames: a known pair for the default fire, a lighter mix for any other colour
const INNER: Record<string, [string, string]> = { "#ff4b1f": ["#ff9a0a", "#ffe08a"] };

export default function StreakFlame({ start = 3, tone = "#ff4b1f", autoplay = true, sound = true, onCheckIn }: Props) {
  const blip = useBlip(sound);
  const { ref, running } = useAutoplay<HTMLButtonElement>(autoplay);
  const first = Math.max(0, Math.min(6, Math.round(Number(start)) || 0));
  const [n, setN] = useState(first);
  const [burst, setBurst] = useState(0); // counts check-ins; restarts the spark and the embers
  const count = useRef(first);

  useEffect(() => {
    count.current = first;
    setN(first);
  }, [first]);

  const feed = useCallback(
    (quiet: boolean) => {
      if (count.current >= 7) return;
      const next = count.current + 1;
      count.current = next;
      setN(next);
      setBurst((b) => b + 1);
      if (!quiet) {
        blip({ f: 2600, noise: true, d: 0.014, g: 0.03 });
        blip({ f: 700, noise: true, d: 0.06, g: 0.05, at: 0.24 }); // the whoosh, when the spark lands
        blip({ f: 260 + next * 40, to: 420 + next * 70, d: 0.06, g: 0.035, type: "triangle", at: 0.25 });
        if (next === 7) blip({ f: 1320, d: 0.06, g: 0.03, at: 0.36 });
      }
      onCheckIn?.(next);
    },
    [blip, onCheckIn],
  );

  // A perfect week: hold it, then start over so the demo can be played
  // again. In your app, remove this.
  useEffect(() => {
    if (n < 7) return;
    const t = window.setTimeout(() => {
      count.current = first;
      setN(first);
    }, 2800);
    return () => clearTimeout(t);
  }, [n, first]);

  // Self-play: a check-in every second and a half.
  useEffect(() => {
    if (!running || n >= 7) return;
    const t = window.setTimeout(() => feed(true), 1500);
    return () => clearTimeout(t);
  }, [running, n, feed]);

  const size = n === 0 ? 0.3 : 0.44 + 0.56 * (n / 7);
  const inner = INNER[tone.toLowerCase()];
  const vars = {
    "--sf-tone": tone,
    "--sf-mid": inner ? inner[0] : `color-mix(in srgb, ${tone} 55%, #fff)`,
    "--sf-core": inner ? inner[1] : `color-mix(in srgb, ${tone} 14%, #fff)`,
    "--sf-s": size,
    "--sf-x": `${(n - 1 - 3) * PITCH}px`,
  } as CSSProperties;

  return (
    <>
      <style>{css}</style>
      <button
        ref={ref}
        type="button"
        className="sf"
        data-lit={n > 0}
        data-full={n >= 7}
        style={vars}
        aria-label={n >= 7 ? "Perfect week: 7 day streak" : `${n} day streak. Check in for today.`}
        onClick={() => feed(false)}
      >
        <span className="sf-body">
          <span className="sf-hearth" aria-hidden>
            <span className="sf-glow" />
            <svg className="sf-flame" viewBox="0 0 100 120" width="124" height="149">
              <g key={burst} className={burst ? "sf-flare" : undefined}>
                <path className="sf-l sf-l1" d="M50 4C56 26 84 44 84 76c0 22-15 40-34 40S16 98 16 76c0-18 10-28 16-40 4 10 8 14 12 14-4-16 0-34 6-46Z" />
                <path className="sf-l sf-l2" d="M50 46c6 14 20 24 20 42 0 16-9 28-20 28s-20-12-20-28c0-10 4-16 8-24 3 6 6 8 8 8-2-10 0-18 4-26Z" />
                <path className="sf-l sf-l3" d="M50 80c4 8 10 14 10 22 0 8-4.500 14-10 14s-10-6-10-14c0-8 6-14 10-22Z" />
              </g>
            </svg>
            {burst > 0 && (
              <span key={burst} className="sf-embers">
                {EMBERS.map(([x, y], i) => (
                  <i key={i} style={{ "--ex": `${x}px`, "--ey": `${y}px`, "--ei": i } as CSSProperties} />
                ))}
              </span>
            )}
          </span>

          <span className="sf-count" aria-hidden>
            <span className="sf-odo">
              <span className="sf-strip" style={{ transform: `translateY(${-n * 10}%)` }}>
                {Array.from({ length: 10 }, (_, d) => (
                  <span key={d}>{d}</span>
                ))}
              </span>
            </span>
            <span className="sf-unit">
              <span data-show={n < 7}>day streak</span>
              <span data-show={n >= 7}>Perfect week</span>
            </span>
          </span>

          <span className="sf-week" aria-hidden>
            {WEEK.map((d, i) => (
              <span key={i} className="sf-day" data-state={i < n ? "done" : i === n ? "today" : "todo"}>
                <span className="sf-dot" />
                {d}
              </span>
            ))}
            {/* the spark: leaves today's dot, lands in the fire */}
            {burst > 0 && <span key={burst} className="sf-spark" />}
          </span>
        </span>
      </button>
    </>
  );
}

const SPRING = "cubic-bezier(.3, 1.9, .4, 1)";

const css = `
.sf {
  --sf-tone: #ff4b1f;
  --sf-mid: #ff9a0a;
  --sf-core: #ffe08a;
  --sf-s: .68;
  --sf-x: 0px;
  display: block;
  margin: 0;
  padding: 8px 18px 10px;
  border: 0;
  border-radius: 28px;
  background: transparent;
  color: #17181a;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
.sf:focus-visible { outline: 2px solid #17181a; outline-offset: 2px; }
.sf-body { display: grid; justify-items: center; transition: transform 260ms cubic-bezier(.3, 1.5, .5, 1); }
.sf:active .sf-body { transform: scale(.965); }

.sf-hearth { position: relative; display: block; width: 170px; height: 154px; }
.sf-glow {
  position: absolute;
  left: 50%; bottom: -6px;
  width: 176px; height: 176px; margin-left: -88px;
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--sf-tone) 30%, transparent), transparent);
  transform: scale(var(--sf-s));
  transform-origin: 50% 88%;
  transition: transform 760ms ${SPRING} 250ms;
}
/* the flame's size IS the streak; the curve overshoots hard, so it flares */
.sf-flame {
  position: absolute;
  left: 50%; bottom: 2px;
  margin-left: -62px;
  display: block;
  overflow: visible;
  transform: scale(var(--sf-s));
  transform-origin: 50% 100%;
  transition: transform 760ms ${SPRING} 250ms;
}
.sf-l { transform-box: fill-box; transform-origin: 50% 100%; animation: sf-lick 1100ms ease-in-out infinite alternate; }
.sf-l1 { fill: var(--sf-tone); }
.sf-l2 { fill: var(--sf-mid); animation-duration: 760ms; animation-delay: -300ms; }
.sf-l3 { fill: var(--sf-core); animation-duration: 540ms; animation-delay: -120ms; }
@keyframes sf-lick {
  0% { transform: scale(1, 1) skewX(0deg); }
  35% { transform: scale(.96, 1.06) skewX(-3deg); }
  70% { transform: scale(1.04, .95) skewX(2.500deg); }
  100% { transform: scale(.98, 1.04) skewX(-1.500deg); }
}
.sf-flare { transform-box: fill-box; transform-origin: 50% 100%; animation: sf-flare 620ms cubic-bezier(.3, 1.4, .5, 1) 250ms both; }
@keyframes sf-flare {
  0% { transform: scale(1, 1); }
  30% { transform: scale(.9, 1.3); }
  100% { transform: scale(1, 1); }
}
.sf[data-lit="false"] .sf-l1 { fill: #cfcfcd; }
.sf[data-lit="false"] .sf-l2 { fill: #dededc; }
.sf[data-lit="false"] .sf-l3 { fill: #ececea; }
.sf[data-lit="false"] .sf-l { animation: none; }
.sf[data-lit="false"] .sf-glow { opacity: 0; }

.sf-embers i {
  position: absolute;
  left: 50%; bottom: 30px;
  width: 5px; height: 5px; margin-left: -2.500px;
  border-radius: 50%;
  background: var(--sf-mid);
  opacity: 0;
  animation: sf-ember 900ms cubic-bezier(.2, .7, .3, 1) calc(var(--ei) * 45ms + 300ms) both;
}
.sf-embers i:nth-child(odd) { background: var(--sf-tone); width: 4px; height: 4px; }
@keyframes sf-ember {
  0% { opacity: 0; transform: translate(0, 0) scale(.4); }
  20% { opacity: 1; }
  100% { opacity: 0; transform: translate(var(--ex), var(--ey)) scale(.2); }
}

.sf-count { display: grid; justify-items: center; margin-top: 2px; }
.sf-odo { display: block; height: 46px; overflow: hidden; font-size: 44px; line-height: 46px; font-weight: 500; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.sf-strip { display: flex; flex-direction: column; transition: transform 700ms cubic-bezier(.3, 1.45, .4, 1) 220ms; }
.sf-strip span { display: block; height: 46px; }
.sf-unit { position: relative; display: block; width: 140px; height: 18px; font-size: 13px; line-height: 18px; color: #737270; }
.sf-unit span { position: absolute; inset: 0; text-align: center; opacity: 0; transform: translateY(6px); transition: opacity 140ms ease, transform 200ms ease; }
.sf-unit span[data-show="true"] { opacity: 1; transform: none; transition: opacity 240ms ease 300ms, transform 460ms cubic-bezier(.3, 1.5, .5, 1) 300ms; }
.sf[data-full="true"] .sf-unit { color: #17181a; font-weight: 500; }

.sf-week { position: relative; display: flex; margin-top: 14px; }
.sf-day { display: grid; justify-items: center; gap: 5px; width: ${PITCH}px; font-size: 10px; line-height: 12px; font-weight: 500; color: #a3a2a0; }
.sf-dot {
  position: relative;
  display: block;
  width: 14px; height: 14px;
  border-radius: 50%;
  background: #dcdcda;
  transition: background-color 200ms ease 200ms, transform 460ms cubic-bezier(.3, 1.9, .5, 1), box-shadow 200ms ease;
}
.sf-day[data-state="done"] { color: #17181a; }
.sf-day[data-state="done"] .sf-dot { background: #17181a; }
.sf-day[data-state="today"] .sf-dot { background: #fff; box-shadow: 0 0 0 1.5px var(--sf-tone); transform: scale(1.14); }
.sf-day[data-state="today"] .sf-dot::after {
  content: "";
  position: absolute; inset: 0;
  border-radius: 50%;
  box-shadow: 0 0 0 1.5px var(--sf-tone);
  animation: sf-ping 1600ms ease-out infinite;
}
@keyframes sf-ping { from { opacity: .7; transform: scale(1); } to { opacity: 0; transform: scale(2.3); } }

.sf-spark {
  position: absolute;
  left: 50%; top: 2px;
  width: 10px; height: 10px; margin-left: -5px;
  border-radius: 50%;
  background: var(--sf-mid);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--sf-tone) 35%, transparent);
  pointer-events: none;
  animation: sf-spark 330ms cubic-bezier(.5, 0, .8, .5) both;
}
@keyframes sf-spark {
  0% { opacity: 1; transform: translate(var(--sf-x), 0) scale(1); }
  80% { opacity: 1; }
  100% { opacity: 0; transform: translate(0, -112px) scale(.5); }
}

@media (prefers-reduced-motion: reduce) {
  .sf-l, .sf-flare, .sf-embers i, .sf-spark, .sf-day[data-state="today"] .sf-dot::after { animation: none !important; }
  .sf-spark, .sf-embers { display: none; }
  .sf-flame, .sf-glow, .sf-strip, .sf-body, .sf-dot, .sf-unit span { transition: none !important; }
}
`;
