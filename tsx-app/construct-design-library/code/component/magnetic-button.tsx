"use client";
// Construct Design · magnetic-button. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=magnetic-button

/**
 * MAGNETIC BUTTON
 *
 * A call-to-action that leans toward your pointer before you reach it. Come
 * near and the button is pulled after the cursor on a spring; the label and
 * the arrow travel a little further than the body, so it reads as layers,
 * and the shadow stays behind as if the button lifted off the page. Move
 * away and it springs home with a small settle. On the button itself the
 * arrow nudges forward and a soft light follows the pointer.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <MagneticButton label="Get started" onClick={() => router.push("/signup")} />
 *
 * Props
 *   label      the button text                                   "Get started"
 *   tone       the button colour                                 "#17181a"
 *   strength   how hard it pulls, 0 to 100                        50
 *   onClick    called on click, Enter or Space
 *   autoplay   while nobody is on it, a ghost pointer circles and
 *              the button reaches after it                       true
 *   sound      a soft catch when the pointer lands on it,
 *              a click when pressed                              true
 *
 * The pull is measured only inside the block's own area, which fills its
 * container (give the parent a size; on its own it keeps at least 64px of
 * field around the button), so it never listens to the whole page. Keyboard: Tab to it and
 * the arrow nudges, as on hover. Touch: press and the button reaches for your
 * finger, let go and it settles. Reduced motion: no pull, no bounce.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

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
  label?: string;
  tone?: string;
  strength?: number;
  onClick?: () => void;
  autoplay?: boolean;
  sound?: boolean;
};

/** One damped spring per value; stepped at a fixed rate so it feels the same at 60 and 120Hz. */
type Spring = { x: number; v: number; t: number };
const spring = (): Spring => ({ x: 0, v: 0, t: 0 });

export default function MagneticButton({ label = "Get started", tone = "#17181a", strength = 50, onClick, autoplay = true, sound = true }: Props) {
  const blip = useBlip(sound);
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const s = useRef({ bx: spring(), by: spring(), lx: spring(), ly: spring(), lift: spring() });
  const frame = useRef(0);
  const last = useRef(0);
  const still = useRef(false);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    still.current = m.matches;
    const on = () => (still.current = m.matches);
    m.addEventListener("change", on);
    return () => {
      m.removeEventListener("change", on);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const paint = () => {
    const el = wrap.current;
    if (!el) return;
    const { bx, by, lx, ly, lift } = s.current;
    el.style.setProperty("--bx", `${bx.x.toFixed(2)}px`);
    el.style.setProperty("--by", `${by.x.toFixed(2)}px`);
    el.style.setProperty("--lx", `${lx.x.toFixed(2)}px`);
    el.style.setProperty("--ly", `${ly.x.toFixed(2)}px`);
    el.style.setProperty("--lift", lift.x.toFixed(3));
  };

  const tick = (now: number) => {
    // Fixed 1/240s steps: stable at any frame rate, and the body is a touch
    // stiffer than the label, so the label trails and overshoots a little more.
    let dt = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    const { bx, by, lx, ly, lift } = s.current;
    let moving = false;
    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      dt -= h;
      for (const [p, k, c] of [
        [bx, 210, 15],
        [by, 210, 15],
        [lx, 150, 11],
        [ly, 150, 11],
        [lift, 260, 22],
      ] as [Spring, number, number][]) {
        p.v += (k * (p.t - p.x) - c * p.v) * h;
        p.x += p.v * h;
      }
    }
    for (const p of [bx, by, lx, ly, lift]) if (Math.abs(p.v) > 0.01 || Math.abs(p.t - p.x) > 0.01) moving = true;
    paint();
    frame.current = moving ? requestAnimationFrame(tick) : 0;
  };

  const kick = () => {
    if (frame.current) return;
    last.current = performance.now();
    frame.current = requestAnimationFrame(tick);
  };

  const aim = (e: ReactPointerEvent) => {
    const b = btn.current;
    if (!b) return;
    const r = b.getBoundingClientRect();
    const { bx, by, lx, ly, lift } = s.current;
    // The button's resting centre (its box minus where the spring has moved it).
    const cx = r.left + r.width / 2 - bx.x;
    const cy = r.top + r.height / 2 - by.x;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    // The field is the block's own area, as an ellipse: full pull inside,
    // fading to nothing over its outer quarter, so crossing in or out never
    // makes the button jump.
    const w = wrap.current?.getBoundingClientRect();
    const d = w ? Math.hypot(dx / (w.width / 2), dy / (w.height / 2)) : 1;
    const f = Math.max(0, Math.min(1, (1 - d) / 0.25));
    const ease = f * f * (3 - 2 * f);
    const k = still.current ? 0 : (Math.max(0, Math.min(100, strength)) / 100) * 0.5 * ease;
    // Soft limit: it leans, it never runs off.
    bx.t = 34 * Math.tanh((dx * k) / 34);
    by.t = 24 * Math.tanh((dy * k * 0.9) / 24);
    // The label rides on the body and goes a little further, but never so
    // far that it leaves the pill.
    lx.t = Math.max(-7, Math.min(7, dx * k * 0.32));
    ly.t = Math.max(-4, Math.min(4, dy * k * 0.3));
    lift.t = still.current ? 0 : ease;
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    wrap.current?.style.setProperty("--gx", `${px.toFixed(1)}%`);
    wrap.current?.style.setProperty("--gy", `${py.toFixed(1)}%`);
    kick();
  };

  const release = () => {
    const { bx, by, lx, ly, lift } = s.current;
    bx.t = by.t = lx.t = ly.t = lift.t = 0;
    wrap.current?.removeAttribute("data-hot");
    kick();
  };

  // AUTOPLAY: a ghost pointer draws a slow figure of eight around the button
  // and the same springs chase it. Silent. Remove this effect, useIdle and
  // .mag-ghost if the button should only answer a real pointer.
  const idle = useIdle(wrap, autoplay);
  // read live, so a new strength shows on the figure of eight already running instead of restarting it
  const pull = useRef(strength);
  pull.current = strength;
  useEffect(() => {
    const el = wrap.current;
    if (!idle || !el) return;
    let raf = 0;
    const t0 = performance.now();
    el.setAttribute("data-auto", "");
    const loop = (now: number) => {
      const t = (now - t0) / 1000;
      const px = Math.sin(t * 1.05) * 104;
      const py = Math.sin(t * 2.1 + 0.6) * 46;
      const k = (Math.max(0, Math.min(100, pull.current)) / 100) * 0.5;
      const { bx, by, lx, ly, lift } = s.current;
      bx.t = 34 * Math.tanh((px * k) / 34);
      by.t = 24 * Math.tanh((py * k * 0.9) / 24);
      lx.t = Math.max(-7, Math.min(7, px * k * 0.32));
      ly.t = Math.max(-4, Math.min(4, py * k * 0.3));
      lift.t = 0.85;
      el.style.setProperty("--px", `${px.toFixed(1)}px`);
      el.style.setProperty("--py", `${py.toFixed(1)}px`);
      kick();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      el.removeAttribute("data-auto");
      release();
    };
  }, [idle]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <>
      <style>{css}</style>
      <div
        ref={wrap}
        className="mag"
        style={{ "--tone": tone } as CSSProperties}
        onPointerMove={(e) => {
          if (e.pointerType === "touch" && e.buttons === 0) return;
          aim(e);
        }}
        onPointerDown={(e) => {
          if (e.pointerType === "touch") aim(e);
        }}
        onPointerUp={(e) => e.pointerType === "touch" && release()}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        <span className="mag-shadow" aria-hidden />
        <i className="mag-ghost" aria-hidden />
        <button
          ref={btn}
          type="button"
          className="mag-btn"
          onClick={onClick}
          onPointerDown={() => blip({ f: 2600, noise: true, d: 0.018, g: 0.045 })}
          onKeyDown={(e) => {
            if ((e.key === "Enter" || e.key === " ") && !e.repeat) blip({ f: 2600, noise: true, d: 0.018, g: 0.045 });
          }}
          onPointerEnter={() => {
            // The magnet catches: a low, short thunk as the pointer lands on it.
            wrap.current?.setAttribute("data-hot", "");
            blip({ f: 260, to: 190, d: 0.045, g: 0.035, type: "triangle" });
          }}
          onPointerLeave={() => wrap.current?.removeAttribute("data-hot")}
        >
          <span className="mag-face">
            <span className="mag-glow" aria-hidden />
            <span className="mag-label">{label}</span>
            <span className="mag-arrow" aria-hidden>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h9.5M8.5 3.5 13 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </span>
        </button>
      </div>
    </>
  );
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
.mag {
  --tone: #17181a;
  --ink: #000;
  --on: #fff;
  --bx: 0px; --by: 0px; --lx: 0px; --ly: 0px; --lift: 0;
  --gx: 50%; --gy: 50%;
  position: relative;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  /* The field: the whole container, or at least this much around the button. */
  width: 100%;
  height: 100%;
  padding: 64px 72px;
  -webkit-tap-highlight-color: transparent;
}

/* autoplay's ghost pointer: a soft dot the button leans after */
.mag-ghost {
  position: absolute; left: 50%; top: 50%; z-index: 3;
  width: 16px; height: 16px; margin: -8px 0 0 -8px;
  border-radius: 50%;
  background: rgba(23, 24, 26, .14);
  box-shadow: inset 0 0 0 1px rgba(23, 24, 26, .22), 0 2px 6px -2px rgba(0, 0, 0, .25);
  transform: translate(var(--px, 0px), var(--py, 0px));
  scale: 0; opacity: 0;
  transition: scale 420ms cubic-bezier(.3, 1.5, .5, 1), opacity 200ms ease;
  pointer-events: none;
}
.mag[data-auto] .mag-ghost { scale: 1; opacity: 1; }

/* The shadow follows at a third of the distance: the button reads as lifted. */
.mag-shadow {
  position: absolute; left: 50%; top: 50%;
  width: 150px; height: 34px;
  margin: -6px 0 0 -75px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--tone) 35%, var(--ink));
  filter: blur(calc(12px + var(--lift) * 6px));
  opacity: calc(.16 + var(--lift) * .1);
  transform: translate(calc(var(--bx) * .35), calc(var(--by) * .35 + 10px + var(--lift) * 6px)) scale(calc(.86 + var(--lift) * .06));
  pointer-events: none;
}

.mag-btn {
  position: relative;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  border-radius: 999px;
  touch-action: none;
  transform: translate(var(--bx), var(--by));
  -webkit-user-select: none;
  user-select: none;
}
.mag-btn:focus-visible { outline: 2px solid var(--tone); outline-offset: 4px; }

.mag-face {
  position: relative;
  display: inline-flex; align-items: center; gap: 12px;
  height: 50px;
  padding: 0 7px 0 22px;
  border-radius: inherit;
  background: var(--tone);
  color: var(--on);
  overflow: hidden;
  isolation: isolate;
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.14),
    inset 0 0 0 1px rgba(0,0,0,.08),
    0 1px 2px rgba(0,0,0,.12);
  transition: transform 260ms cubic-bezier(.3, 1.4, .5, 1);
}
.mag-btn:active .mag-face { transform: scale(.965); transition-duration: 90ms; }

/* A soft light under the pointer. */
.mag-glow {
  position: absolute; inset: 0; z-index: -1;
  background: radial-gradient(120px circle at var(--gx) var(--gy), rgba(255,255,255,.16), transparent 70%);
  opacity: 0;
  transition: opacity 240ms ease;
}
.mag[data-hot] .mag-glow { opacity: 1; }

.mag-label {
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  transform: translate(var(--lx), var(--ly));
}
.mag-arrow {
  display: grid; place-items: center;
  width: 36px; height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,.12);
  color: var(--on);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1);
  transform: translate(calc(var(--lx) * .75), calc(var(--ly) * .75));
}
.mag-arrow svg {
  transition: transform 380ms cubic-bezier(.3, 1.6, .5, 1);
}
.mag[data-hot] .mag-arrow svg,
.mag-btn:focus-visible .mag-arrow svg { transform: translateX(3px); }
.mag-btn:active .mag-arrow svg { transform: translateX(5px); transition-duration: 120ms; }

@media (prefers-reduced-motion: reduce) {
  .mag-face, .mag-arrow svg, .mag-glow { transition: none; }
  .mag-btn:active .mag-face { transform: none; }
}
`;
