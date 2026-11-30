"use client";
// Construct Design · lost-zero. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=lost-zero

/**
 * LOST ZERO
 *
 * A 404 you can play with. The zero is loose: pick it up and throw it and
 * it flies with the speed of your hand, squashes where it lands, bounces
 * off the floor and the sides, rolls (it is an oval, like a real zero, so it
 * wobbles as it turns) and then, being a zero in a 404, rolls back to its place between
 * the fours and rocks to a stop. Its shadow tightens as it comes down, and
 * the dashed seat shows where it belongs while it is away.
 *
 * Left alone it hops by itself now and then, silently, and stops the moment
 * a pointer or a keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <LostZero href="/" />
 *
 * Props
 *   bounce     how much speed a bounce keeps, 0.2 to 0.85    0.55
 *   tone       the digits                                    "#17181a"
 *   title      the line under the number                     "This page rolled away"
 *   action     the way out                                   "Back to home"
 *   href       where it goes (a link); without it, a button  undefined
 *   onHome     called when the action is pressed
 *   autoplay   hop by itself when nobody is touching it      true
 *   sound      a soft thud per bounce, louder when harder    true
 *
 * Keyboard: focus the zero; Space, Enter or ↑ bounce it, ← and → kick it.
 * Reduced motion: no self-play (it still moves when you throw it: that is
 * the whole toy).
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
  bounce?: number;
  tone?: string;
  title?: string;
  action?: string;
  href?: string;
  onHome?: () => void;
  autoplay?: boolean;
  sound?: boolean;
};

const AX = 40; //    the zero is an oval: half its width,
const BY = 46; //    and half its height, px
const R = (AX + BY) / 2; // what it rolls on
const SIDE = 132; // how far it may travel left or right of its seat
const UP = 92; //    and above the floor
const G = 2600; //   gravity, px/s²
const HOPS = [
  [46, -640],
  [-64, -540],
  [24, -700],
  [-240, -600],
]; // the self-play's kicks: [vx, vy]. Mostly on the spot; the fourth sends it off for a roll

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function LostZero({
  bounce = 0.55,
  tone = "#17181a",
  title = "This page rolled away",
  action = "Back to home",
  href,
  onHome,
  autoplay = true,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const { ref, running } = useAutoplay<HTMLDivElement>(autoplay);
  const [held, setHeld] = useState(false);
  // x, y: offset from its seat (y is negative in the air). q: the squash, a
  // spring of its own, kicked by every impact.
  const B = useRef({ x: 0, y: 0, vx: 0, vy: 0, rot: 0, q: 0, qv: 0, side: false, drag: false, quiet: true, live: false });
  const grab = useRef({ dx: 0, dy: 0, t: 0 });
  const raf = useRef(0);
  const keep = useRef(0.55);
  keep.current = clamp(Number(bounce) || 0.55, 0.2, 0.85);
  const say = useRef(blip);
  say.current = blip;

  const paint = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const b = B.current;
    el.style.setProperty("--lz-x", `${b.x.toFixed(2)}px`);
    // an oval's centre sinks when it lies on its side: that is the wobble
    const lift = BY - Math.hypot(AX * Math.sin(b.rot), BY * Math.cos(b.rot));
    el.style.setProperty("--lz-y", `${(b.y + lift).toFixed(2)}px`);
    el.style.setProperty("--lz-r", `${b.rot.toFixed(3)}rad`);
    el.style.setProperty("--lz-sx", (b.side ? 1 - b.q : 1 + b.q * 0.6).toFixed(4));
    el.style.setProperty("--lz-sy", (b.side ? 1 + b.q * 0.6 : 1 - b.q).toFixed(4));
    el.style.setProperty("--lz-h", Math.min(1, -b.y / UP).toFixed(3));
    el.style.setProperty("--lz-away", Math.min(1, Math.hypot(b.x, b.y) / 36).toFixed(3));
  }, [ref]);

  const start = useCallback(() => {
    if (B.current.live) return;
    B.current.live = true;
    let last = performance.now();
    const hit = (speed: number, side: boolean) => {
      const b = B.current;
      b.q = Math.min(0.34, speed / 2400);
      b.qv = 0;
      b.side = side;
      if (b.quiet || speed < 140) return;
      say.current({ f: 130 + Math.min(110, speed / 12), to: 85, d: 0.055, g: Math.min(0.055, 0.014 + speed / 28000) });
      say.current({ f: 2000, noise: true, d: 0.012, g: Math.min(0.03, speed / 40000) });
    };
    const step = (now: number) => {
      const b = B.current;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const e = keep.current;
      if (!b.drag) {
        const down = b.y >= 0 && b.vy === 0;
        if (down) b.vx += (-44 * b.x - 5.2 * b.vx) * dt; // on the floor: a soft pull back to its seat
        else b.vy += G * dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y > 0) {
          b.y = 0;
          if (b.vy > 110) {
            hit(b.vy, false);
            b.vy = -b.vy * e;
            b.vx *= 0.93;
          } else b.vy = 0;
        }
        if (b.y < -UP && b.vy < 0) {
          b.y = -UP;
          hit(-b.vy * 0.6, false);
          b.vy = -b.vy * e;
        }
        if (b.x > SIDE && b.vx > 0) {
          b.x = SIDE;
          hit(b.vx, true);
          b.vx = -b.vx * e;
        } else if (b.x < -SIDE && b.vx < 0) {
          b.x = -SIDE;
          hit(-b.vx, true);
          b.vx = -b.vx * e;
        }
        b.rot += (b.vx * dt) / R; // rolling without slipping
      }
      b.qv += (-620 * b.q - 20 * b.qv) * dt;
      b.q += b.qv * dt;
      const still =
        !b.drag && b.y === 0 && b.vy === 0 && Math.abs(b.vx) < 2 && Math.abs(b.x) < 0.4 && Math.abs(b.q) < 0.004 && Math.abs(b.qv) < 0.05;
      if (still) {
        b.x = 0;
        b.vx = 0;
        b.q = 0;
        b.live = false;
      }
      paint();
      if (!still) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint]);

  // Self-play: a hop every couple of seconds, once it has come to rest.
  useEffect(() => {
    if (!running) return;
    let i = 0;
    let t = 0;
    const hop = () => {
      const b = B.current;
      if (!b.live && !b.drag) {
        b.quiet = true;
        b.vx = HOPS[i % HOPS.length][0];
        b.vy = HOPS[i % HOPS.length][1];
        i++;
        start();
      }
      t = window.setTimeout(hop, 2800);
    };
    t = window.setTimeout(hop, 900);
    return () => clearTimeout(t);
  }, [running, start]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      B.current.live = false;
    },
    [],
  );

  const drop = (e: { timeStamp: number }) => {
    const b = B.current;
    if (!b.drag) return;
    b.drag = false;
    const still = e.timeStamp - grab.current.t > 90; // held still before letting go: it just falls
    b.vx = still ? 0 : clamp(b.vx, -1900, 1900);
    b.vy = still ? 0 : clamp(b.vy, -1900, 1900);
    setHeld(false);
    start();
  };

  const arrow = (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="lz" data-held={held} style={{ "--lz-tone": tone } as CSSProperties}>
        <div className="lz-row">
          <span className="lz-four" aria-hidden>
            4
          </span>
          <span className="lz-seat">
            <span className="lz-ghost" aria-hidden />
            <span className="lz-shadow" aria-hidden />
            <button
              type="button"
              className="lz-ball"
              aria-label="Error 404. This is the zero: Space bounces it, the arrow keys kick it."
              onPointerDown={(e) => {
                if (e.button !== 0) return;
                const b = B.current;
                e.currentTarget.setPointerCapture(e.pointerId);
                b.drag = true;
                b.quiet = false;
                b.vx = 0;
                b.vy = 0;
                grab.current = { dx: e.clientX - b.x, dy: e.clientY - b.y, t: e.timeStamp };
                setHeld(true);
                blip({ f: 2600, noise: true, d: 0.014, g: 0.03 });
                start();
              }}
              onPointerMove={(e) => {
                const b = B.current;
                if (!b.drag) return;
                const g = grab.current;
                const nx = clamp(e.clientX - g.dx, -SIDE, SIDE);
                const ny = clamp(e.clientY - g.dy, -UP, 0);
                const dt = Math.max(1, e.timeStamp - g.t) / 1000;
                // the hand's speed, smoothed: what it is thrown with
                b.vx = b.vx * 0.5 + ((nx - b.x) / dt) * 0.5;
                b.vy = b.vy * 0.5 + ((ny - b.y) / dt) * 0.5;
                b.rot += (nx - b.x) / R;
                b.x = nx;
                b.y = ny;
                g.t = e.timeStamp;
              }}
              onPointerUp={drop}
              onPointerCancel={drop}
              onKeyDown={(e) => {
                const b = B.current;
                const grounded = b.y === 0;
                if (e.key === " " || e.key === "Enter" || e.key === "ArrowUp") {
                  if (grounded) b.vy = -640;
                } else if (e.key === "ArrowLeft") {
                  b.vx -= 480;
                  if (grounded) b.vy = -340;
                } else if (e.key === "ArrowRight") {
                  b.vx += 480;
                  if (grounded) b.vy = -340;
                } else return;
                e.preventDefault();
                b.quiet = false;
                start();
              }}
            >
              <span className="lz-squash">
                <span className="lz-ring" />
              </span>
            </button>
          </span>
          <span className="lz-four" aria-hidden>
            4
          </span>
        </div>
        <p className="lz-title">{title}</p>
        {href ? (
          <a className="lz-home" href={href} onClick={onHome}>
            {action}
            {arrow}
          </a>
        ) : (
          <button type="button" className="lz-home" onClick={onHome}>
            {action}
            {arrow}
          </button>
        )}
      </div>
    </>
  );
}

const css = `
.lz {
  --lz-tone: #17181a;
  --lz-x: 0px;
  --lz-y: 0px;
  --lz-r: 0rad;
  --lz-sx: 1;
  --lz-sy: 1;
  --lz-h: 0;
  --lz-away: 0;
  display: grid;
  justify-items: center;
  width: 340px;
  max-width: 100%;
  padding-top: 34px;
  font-family: inherit;
  color: #17181a;
  -webkit-tap-highlight-color: transparent;
}
.lz *, .lz *::before, .lz *::after { box-sizing: border-box; }

.lz-row {
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: 5px;
  font-size: 132px;
  line-height: 1;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--lz-tone);
  user-select: none;
  -webkit-user-select: none;
}
.lz-four { display: block; }
.lz-seat { position: relative; flex: none; width: ${AX * 2}px; height: ${BY * 2}px; }
.lz-ghost { position: absolute; inset: 1px; border: 1.5px dashed rgb(0 0 0 / .22); border-radius: 50%; opacity: var(--lz-away); }
/* the shadow stays on the floor: wide and faint when the zero is high */
.lz-shadow {
  position: absolute;
  left: 10px; right: 10px; bottom: -7px;
  height: 9px;
  border-radius: 50%;
  background: rgb(0 0 0 / .3);
  filter: blur(4px);
  opacity: calc(.8 - var(--lz-h) * .55);
  transform: translateX(var(--lz-x)) scale(calc(1 + var(--lz-h) * .55));
}
.lz-ball {
  position: absolute;
  inset: 0;
  z-index: 2;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  cursor: grab;
  touch-action: none;
  transform: translate(var(--lz-x), var(--lz-y));
  will-change: transform;
}
.lz[data-held="true"] .lz-ball { cursor: grabbing; }
.lz-ball:focus-visible { outline: 2px solid var(--lz-tone); outline-offset: 5px; }
.lz-squash { display: block; width: 100%; height: 100%; transform-origin: 50% 100%; transform: scale(var(--lz-sx), var(--lz-sy)); }
.lz-ring {
  display: block;
  width: 100%; height: 100%;
  border: 14px solid var(--lz-tone);
  border-radius: 50%;
  transform: rotate(var(--lz-r));
}

.lz-title { margin: -2px 0 0; font-size: 16px; line-height: 22px; font-weight: 500; letter-spacing: -0.01em; }
.lz-home {
  display: inline-flex; align-items: center; gap: 6px;
  height: 36px;
  margin: 12px 0 0;
  padding: 0 14px 0 16px;
  border: 0;
  border-radius: 18px;
  background: #fff;
  color: #17181a;
  font: inherit;
  font-size: 13px; font-weight: 500;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .07), 0 1px 2px rgb(0 0 0 / .05), 0 8px 16px -12px rgb(0 0 0 / .25);
  transition: transform 240ms cubic-bezier(.3, 1.5, .5, 1);
}
.lz-home svg { display: block; transition: transform 300ms cubic-bezier(.3, 1.6, .5, 1); }
.lz-home:hover svg { transform: translateX(3px); }
.lz-home:active { transform: scale(.96); }
.lz-home:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .lz-home, .lz-home svg { transition: none; }
}
`;
