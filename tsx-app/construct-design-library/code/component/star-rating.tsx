"use client";
// Construct Design · star-rating. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=star-rating

/**
 * STAR RATING
 *
 * Five stars that fill with liquid. Move across them and the colour pours
 * along with you, star to star, its front edge leaning with your speed and
 * sloshing when you stop, a lighter wave behind it catching up a beat late.
 * The word under the stars follows you: Awful, Poor, Okay, Good, Loved it.
 * Choose one and that star pops, with a ring, and the liquid settles exactly
 * on it; move away and it flows back to what you chose.
 *
 * Left alone it rates itself, silently, pouring from one score to the next;
 * it stops the moment you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <StarRating tone="#17181a" onChange={(n) => send(n)} />
 *
 * Props
 *   tone          the liquid                              "#17181a"
 *   defaultValue  the rating it starts with (0 = none)    4
 *   labels        the five words                          Awful … Loved it
 *   question      what is being rated (read to screen readers)  "How was your order?"
 *   autoplay      pour by itself while nobody is using it  true
 *   onChange      called with 1–5 when someone chooses
 *   sound         a soft tick as the liquid crosses into each star, a pop pitched by
 *                 the rating when you choose (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: it's a radio group. Tab in, then ←/→ (or ↑/↓) choose, and the
 * liquid flows there. Touch: drag across the stars and lift to choose.
 * Reduced motion: the stars fill without the slosh or the pop.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Props = {
  tone?: string;
  defaultValue?: number;
  labels?: [string, string, string, string, string];
  question?: string;
  autoplay?: boolean;
  onChange?: (rating: number) => void;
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


const STAR = 44;
const GAP = 9;
const W = STAR * 5 + GAP * 4;

// A five-point star with softly rounded tips, in a 44 × 44 box. Rounded to
// two decimals so the server's and the browser's maths always agree.
const STAR_PATH = (() => {
  const cx = STAR / 2;
  const cy = STAR / 2 + 1.5;
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 9.6 : 22;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
  });
  const lerp = (a: readonly [number, number], b: readonly [number, number], t: number) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const f = (n: number) => n.toFixed(2);
  let d = "";
  pts.forEach((p, i) => {
    const prev = pts[(i + 9) % 10];
    const next = pts[(i + 1) % 10];
    const t = i % 2 ? 0.1 : 0.17;
    const a = lerp(p, prev, t);
    const b = lerp(p, next, t);
    d += `${i ? "L" : "M"}${f(a[0])} ${f(a[1])}Q${f(p[0])} ${f(p[1])} ${f(b[0])} ${f(b[1])}`;
  });
  return d + "Z";
})();

// A rating (0–5, fractions too) as a distance in px across the row, and back.
// The gaps between stars count as nothing: the liquid jumps them.
const toPx = (v: number) => {
  if (v <= 0) return 0;
  if (v >= 5) return W + 2;
  const i = Math.min(4, Math.ceil(v) - 1);
  // a whole rating rests in the gap after its star, so the edge never shows
  return i * (STAR + GAP) + (v - i) * STAR + (v === i + 1 ? GAP / 2 : 0);
};
const toValue = (x: number) => {
  const i = Math.min(4, Math.max(0, Math.floor(x / (STAR + GAP))));
  const within = x - i * (STAR + GAP);
  return Math.min(5, Math.max(0, i + Math.min(1, Math.max(0, within / STAR))));
};

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it. */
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

export default function StarRating({
  tone = "#17181a",
  defaultValue = 4,
  labels = ["Awful", "Poor", "Okay", "Good", "Loved it"],
  question = "How was your order?",
  autoplay = true,
  onChange,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [chosen, setChosen] = useState(Math.round(Math.min(5, Math.max(0, defaultValue))));
  const [hover, setHover] = useState<number | null>(null); // the continuous value under the pointer
  const [pop, setPop] = useState(0); // bumps on each choice, to replay the pop
  const [thanks, setThanks] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const idle = useIdle(box, autoplay);
  const front = useRef<(SVGPathElement | null)[]>([]);
  const back = useRef<(SVGPathElement | null)[]>([]);
  const row = useRef<HTMLDivElement>(null);
  const radios = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useRef(false);
  const target = useRef(toPx(chosen));
  // Two springs: the liquid, and a softer wave behind it that lags and overshoots.
  const sim = useRef({ x: toPx(chosen), v: 0, bx: toPx(chosen), bv: 0, tilt: 0 });
  const raf = useRef(0);
  const dragging = useRef<number | null>(null);

  const draw = (t: number) => {
    const s = sim.current;
    const wob = reduced.current ? 0 : Math.sin(t / 260) * 1.2;
    const edge = (x: number, tilt: number, bulge: number) => {
      if (x <= 0.2) return "M0 0Z";
      const xt = x + tilt;
      const xb = x - tilt;
      const f = (n: number) => n.toFixed(2);
      return `M-4 -4L${f(xt)} -4C${f(xt + bulge)} 12 ${f(xb + bulge)} 32 ${f(xb)} 48L-4 48Z`;
    };
    // One liquid across the row: each star draws the same edge, shifted to
    // its own place, so it pours from one into the next.
    const fd = edge(s.x, s.tilt, wob * 0.8 - s.tilt * 0.4);
    const bd = edge(s.bx + 3, s.tilt * 1.5, -wob);
    for (let i = 0; i < 5; i++) {
      front.current[i]?.setAttribute("d", fd);
      back.current[i]?.setAttribute("d", bd);
    }
  };

  const run = () => {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const tick = (t: number) => {
      const s = sim.current;
      let dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (reduced.current) {
        s.x = s.bx = target.current;
        s.v = s.bv = s.tilt = 0;
        draw(t);
        return;
      }
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        s.v += (-420 * (s.x - target.current) - 2 * 0.86 * Math.sqrt(420) * s.v) * h;
        s.x += s.v * h;
        s.bv += (-150 * (s.bx - s.x) - 2 * 0.42 * Math.sqrt(150) * s.bv) * h;
        s.bx += s.bv * h;
        // the front leans with the speed, like liquid pushed sideways
        const want = Math.max(-9, Math.min(9, s.v * 0.02));
        s.tilt += (want - s.tilt) * Math.min(1, h * 14);
        dt -= h;
      }
      draw(t);
      const still = Math.abs(s.x - target.current) < 0.1 && Math.abs(s.v) < 0.5 && Math.abs(s.bx - s.x) < 0.1 && Math.abs(s.bv) < 0.5 && Math.abs(s.tilt) < 0.05;
      if (still) {
        s.x = s.bx = target.current;
        s.tilt = 0;
        draw(t);
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => {
      reduced.current = mq.matches;
      run();
    };
    mq.addEventListener("change", on);
    run();
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(raf.current);
    };
  }, []); // the loop reads everything through refs

  const flowTo = (v: number) => {
    target.current = toPx(v);
    run();
  };

  const choose = (n: number) => {
    // a pop a step higher per star: 1 low, 5 bright
    blip({ f: 440 * Math.pow(2, (n - 1) * 3 / 12), to: 660 * Math.pow(2, (n - 1) * 3 / 12), d: 0.05, g: 0.034 });
    setChosen(n);
    setHover(null);
    setPop((p) => p + 1);
    setThanks(true);
    flowTo(n);
    onChange?.(n);
  };

  /* a new starting rating is taken at once: it pours to it (silently, no onChange) and the demo waits a moment */
  const holdUntil = useRef(0);
  const shownStart = useRef(defaultValue);
  useEffect(() => {
    if (shownStart.current === defaultValue) return;
    shownStart.current = defaultValue;
    const n = Math.round(Math.min(5, Math.max(0, defaultValue)));
    holdUntil.current = performance.now() + 2200;
    setThanks(false);
    setHover(null);
    setChosen(n);
    setPop((p) => p + 1);
    flowTo(n);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultValue]);

  // THE DEMO: pour to a score, pop it, pour to the next. Silent.
  useEffect(() => {
    if (!idle) return;
    const tour = [2, 5, 3, 1, 4];
    let i = 0;
    let t = 0;
    let t2 = 0;
    const step = () => {
      const wait = holdUntil.current - performance.now();
      if (wait > 0) {
        t = window.setTimeout(step, wait);
        return;
      }
      const n = tour[i++ % tour.length];
      setThanks(false);
      setHover(n - 0.5);
      target.current = toPx(n);
      run();
      t2 = window.setTimeout(() => {
        setHover(null);
        setChosen(n);
        setPop((p) => p + 1);
      }, 560);
      t = window.setTimeout(step, 1900);
    };
    t = window.setTimeout(step, 900);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
      setHover(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle]);

  const lastStar = useRef(0);
  const valueAt = (e: { clientX: number }) => {
    const r = row.current?.getBoundingClientRect();
    if (!r || r.width === 0) return 0;
    return toValue(((e.clientX - r.left) / r.width) * W);
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" && dragging.current === null) return;
    const v = Math.max(0.12, valueAt(e));
    const whole = Math.ceil(v);
    if (whole !== lastStar.current) {
      if (lastStar.current > 0) blip({ f: 2200 + whole * 220, d: 0.012, g: 0.02, noise: true });
      lastStar.current = whole;
    }
    setHover(v);
    flowTo(v);
  };
  const onLeave = () => {
    lastStar.current = 0;
    if (dragging.current !== null) return;
    setHover(null);
    flowTo(chosen);
  };

  const shown = hover !== null ? Math.max(1, Math.ceil(hover - 1e-6)) : chosen; // the star the word describes
  const word = shown > 0 ? labels[shown - 1] : "Tap to rate";

  return (
    <>
      <style>{css}</style>
      <div className="srt" ref={box} style={{ "--srt-tone": tone } as CSSProperties}>
        <div
          ref={row}
          className="srt-row"
          onPointerMove={onMove}
          onPointerLeave={onLeave}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            dragging.current = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
            const v = Math.max(0.12, valueAt(e));
            setHover(v);
            flowTo(v);
          }}
          onPointerUp={(e) => {
            if (dragging.current !== e.pointerId) return;
            dragging.current = null;
            choose(Math.max(1, Math.ceil(valueAt(e) - 1e-6)));
          }}
          onPointerCancel={() => {
            dragging.current = null;
            onLeave();
          }}
        >
          <div className="srt-hits" role="radiogroup" aria-label={question}>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                ref={(el) => {
                  radios.current[n - 1] = el;
                }}
                type="button"
                role="radio"
                className="srt-hit"
                aria-checked={chosen === n}
                aria-label={`${n} star${n > 1 ? "s" : ""}, ${labels[n - 1]}`}
                tabIndex={chosen === n || (chosen === 0 && n === 1) ? 0 : -1}
                data-pop={chosen === n ? pop : 0}
                onClick={(e) => {
                  // pointer choices are made on pointer up; this is the keyboard's
                  if (e.detail === 0) choose(n);
                }}
                onKeyDown={(e) => {
                  const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
                  if (!d) return;
                  e.preventDefault();
                  const m = Math.min(5, Math.max(1, (chosen || n - d) + d));
                  choose(m);
                  radios.current[m - 1]?.focus();
                }}
              >
                {chosen === n && pop > 0 && <i key={pop} className="srt-ring" />}
                <svg className="srt-star" width={STAR} height={STAR} viewBox={`0 0 ${STAR} ${STAR}`} aria-hidden>
                  <defs>
                    <clipPath id={`${uid}-c${n}`}>
                      <path d={STAR_PATH} />
                    </clipPath>
                    <linearGradient id={`${uid}-g${n}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#fff" stopOpacity=".55" />
                      <stop offset=".45" stopColor="#fff" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d={STAR_PATH} className="srt-empty" />
                  <g clipPath={`url(#${uid}-c${n})`}>
                    <g transform={`translate(${-(n - 1) * (STAR + GAP)} 0)`}>
                      <path
                        ref={(el) => {
                          back.current[n - 1] = el;
                        }}
                        className="srt-back"
                        d="M0 0Z"
                      />
                      <path
                        ref={(el) => {
                          front.current[n - 1] = el;
                        }}
                        className="srt-front"
                        d="M0 0Z"
                      />
                    </g>
                    <rect width={STAR} height={STAR} fill={`url(#${uid}-g${n})`} />
                  </g>
                </svg>
              </button>
            ))}
          </div>
        </div>

        <div className="srt-word" aria-hidden>
          <span key={word} data-empty={shown === 0} data-live={hover !== null}>
            {word}
          </span>
        </div>
        <p className="srt-thanks" data-show={thanks && hover === null} aria-live="polite">
          {thanks ? "Thanks, that helps." : ""}
        </p>
      </div>
    </>
  );
}

const css = `
.srt {
  --srt-tone: #17181a;
  position: relative;
  box-sizing: border-box;
  width: min(100%, 372px);
  padding: 14px 0 0;
  color: #17181a;
  font-family: inherit;
  text-align: center;
  user-select: none;
  -webkit-user-select: none;
  -webkit-font-smoothing: antialiased;
}
.srt *, .srt *::before, .srt *::after { box-sizing: border-box; }

.srt-row {
  position: relative;
  width: ${W}px; height: ${STAR}px;
  margin: 0 auto ${Math.round(STAR * 0.32)}px;
  transform: scale(1.32);
  transform-origin: 50% 0;
  touch-action: none;
  cursor: pointer;
}
.srt-star { position: relative; display: block; overflow: visible; pointer-events: none; }
.srt-empty { fill: #ececeb; stroke: rgb(0 0 0 / .05); stroke-width: 1; }
.srt-front { fill: var(--srt-tone); }
.srt-back { fill: color-mix(in srgb, var(--srt-tone) 40%, #ececeb); }

.srt-hits { position: absolute; inset: 0; display: flex; gap: ${GAP}px; }
.srt-hit {
  position: relative;
  width: ${STAR}px; height: ${STAR}px; padding: 0;
  border: 0; border-radius: 12px;
  background: transparent;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}
.srt-hit:focus-visible { outline: 2px solid var(--srt-tone); outline-offset: 3px; }
/* the pop: the chosen star swells and springs back, a ring flies off it */
.srt-hit[aria-checked="true"]:not([data-pop="0"]) { animation: srt-pop 520ms cubic-bezier(.3, 1.6, .5, 1); }
@keyframes srt-pop { 0% { transform: scale(1); } 22% { transform: scale(.84); } 55% { transform: scale(1.18); } 100% { transform: scale(1); } }
.srt-ring {
  position: absolute; inset: -2px;
  border-radius: 99px;
  border: 2px solid var(--srt-tone);
  pointer-events: none;
  animation: srt-ring 560ms cubic-bezier(.2, .7, .3, 1) forwards;
}
@keyframes srt-ring { from { transform: scale(.5); opacity: 1; } to { transform: scale(1.5); opacity: 0; border-width: .5px; } }

.srt-word { height: 34px; margin-top: 22px; overflow: hidden; }
.srt-word span {
  display: inline-block;
  font-size: 24px; line-height: 34px; font-weight: 500; letter-spacing: -0.025em;
  color: #17181a;
  animation: srt-word 340ms cubic-bezier(.3, 1.4, .5, 1) both;
}
.srt-word span[data-empty="true"] { color: #a3a2a0; font-weight: 400; font-size: 18px; }
@keyframes srt-word { from { opacity: 0; transform: translateY(12px) scale(.96); } }
.srt-thanks {
  height: 18px; margin: 4px 0 0;
  font-size: 13.5px; line-height: 18px; color: #737270;
  opacity: 0; transform: translateY(4px);
  transition: opacity 200ms ease, transform 300ms cubic-bezier(.3, 1.3, .5, 1);
}
.srt-thanks[data-show="true"] { opacity: 1; transform: none; transition-delay: 260ms; }

@media (prefers-reduced-motion: reduce) {
  .srt-hit[aria-checked="true"]:not([data-pop="0"]), .srt-ring, .srt-word span { animation: none; }
  .srt-ring { display: none; }
  .srt-thanks { transition: opacity 150ms ease; transform: none; }
}
`;
