"use client";
// Construct Design · swing-bell. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=swing-bell

/**
 * SWING BELL
 *
 * A notification toggle that is a bell on a pin. Turn it on and it rings: the
 * bell swings, the clapper inside is its own pendulum, lags behind and knocks
 * the wall on every swing. Grab the bell, pull it aside and let go, or just
 * swat it with the pointer on your way past: it takes the speed you gave it.
 * Turn it off and it goes grey behind a slash, the clapper held still.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SwingBell defaultChecked idle={false} onChange={(on) => subscribe(on)} />
 *
 * Props
 *   label           the button's name, for screen readers         "Notifications"
 *   onText          the line under it while on ("" hides it)      "Notifications on"
 *   offText         the line under it while off                   "Notifications off"
 *   checked         controlled value (leave out for uncontrolled)
 *   defaultChecked  starting value when uncontrolled              true
 *   onChange        called with the new value
 *   tone            the colour of the badge and the ringing       "#f0386b"
 *   swing           how hard turning it on rings it (2 … 9)        6
 *   sound           a small ding each time the clapper knocks     true
 *   idle            rings itself while nobody touches it (turn off in a product)  true
 *
 * Keyboard: Tab to it, Space or Enter turns it on or off (a real button with
 * aria-pressed). Reduced motion: it changes state without swinging.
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

/* ------------------------------------------------------------- idle self-play
   While nobody is touching the block (and it is on screen) `play` runs every
   `every` ms, so a tile in a gallery shows what it does. The pointer arriving,
   or keyboard focus, stops it at once (`stop`). It never calls onChange and
   never makes a sound. In a real product pass idle={false}, or delete this. */
function useIdle(
  root: { current: HTMLElement | null },
  on: boolean,
  every: number,
  play: (n: number) => void,
  stop: () => void,
) {
  const fn = useRef({ play, stop });
  useEffect(() => {
    fn.current = { play, stop };
  });
  useEffect(() => {
    const el = root.current;
    if (!on || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    let hot = false;
    let n = 0;
    let timer = 0;
    const io = new IntersectionObserver((e) => (seen = e[0]?.isIntersecting ?? true));
    io.observe(el);
    const loop = () => {
      if (seen && !hot && !document.hidden) fn.current.play(n++);
      timer = window.setTimeout(loop, every);
    };
    const enter = () => {
      hot = true;
      clearTimeout(timer);
      fn.current.stop();
    };
    const leave = () => {
      hot = false;
      clearTimeout(timer);
      timer = window.setTimeout(loop, 2400);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    timer = window.setTimeout(loop, 1100);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
    };
  }, [root, on, every]);
}

type Props = {
  label?: string;
  onText?: string;
  offText?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  tone?: string;
  swing?: number;
  sound?: boolean;
  idle?: boolean;
};

// The picture is 200 × 190. The bell turns about the pin, the clapper about
// a point just inside the crown. Angles are radians; SVG turns clockwise.
const PIN = { x: 100, y: 34 };
const ROOM = 0.3; // how far the clapper can lean before it meets the wall
const DEG = 180 / Math.PI;

export default function SwingBell({
  label = "Notifications",
  onText = "Notifications on",
  offText = "Notifications off",
  checked,
  defaultChecked = true,
  onChange,
  tone = "#f0386b",
  swing = 6,
  sound = true,
  idle = true,
}: Props) {
  const blip = useBlip(sound);
  const quiet = useRef(false);
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const root = useRef<HTMLButtonElement>(null);
  const bell = useRef<SVGGElement>(null);
  const clap = useRef<SVGGElement>(null);
  const [held, setHeld] = useState(false);
  const [s] = useState(() => ({
    a: 0, // the bell's angle and speed
    w: 0,
    c: 0, // the clapper's angle (from straight down) and speed
    cw: 0,
    ring: 0, // how loud it is right now, 0…1 (the arcs beside it)
    drag: false,
    moved: false,
    grab: 0,
    pa: 0,
    pt: 0,
    side: 1,
    swat: 0,
  }));
  const run = useRef(() => {});
  const live = useRef({ on, checked, onChange });
  useEffect(() => {
    live.current = { on, checked, onChange };
  });

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const paint = () => {
      bell.current?.setAttribute("transform", `rotate(${(s.a * DEG).toFixed(2)} ${PIN.x} ${PIN.y})`);
      clap.current?.setAttribute("transform", `rotate(${((s.c - s.a) * DEG).toFixed(2)} 100 52)`);
      root.current?.style.setProperty("--ring", s.ring.toFixed(3));
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      const awake = live.current.on;
      for (let k = 0; k < 4; k++) {
        const h = dt / 4;
        if (!s.drag) {
          // the bell: a pendulum. Muted, it swings as if through honey.
          s.w += (-70 * Math.sin(s.a) - (awake ? 1.25 : 4.4) * s.w) * h;
          s.a += s.w * h;
        }
        if (!awake) {
          s.c = s.a; // muted: the clapper is held
          s.cw = s.w;
          continue;
        }
        // the clapper: a shorter, quicker pendulum of its own
        s.cw += (-110 * Math.sin(s.c) - 1.1 * s.cw) * h;
        s.c += s.cw * h;
        // …until it meets the wall of the bell, knocks it and bounces
        const lean = s.c - s.a;
        if (Math.abs(lean) > ROOM) {
          const sign = lean > 0 ? 1 : -1;
          const hit = (s.cw - s.w) * sign; // closing speed
          s.c = s.a + ROOM * sign;
          if (hit > 0) {
            s.cw = s.w - 0.45 * hit * sign;
            if (!s.drag) s.w += 0.09 * hit * sign;
            if (hit > 0.7) {
              s.ring = Math.min(1, s.ring + hit * 0.3);
              if (!quiet.current) {
                blip({ f: 1568, to: 1540, d: 0.06, g: Math.min(0.055, 0.008 + hit * 0.009) });
                blip({ f: 3136, d: 0.03, g: Math.min(0.02, hit * 0.004) });
              }
            }
          }
        }
      }
      s.ring *= Math.exp(-5 * dt);
      if (calm && !s.drag) s.a = s.w = s.c = s.cw = s.ring = 0;
      paint();
      const busy = s.drag || Math.abs(s.a) > 0.002 || Math.abs(s.w) > 0.012 || Math.abs(s.c) > 0.004 || Math.abs(s.cw) > 0.02 || s.ring > 0.01;
      if (busy) raf = requestAnimationFrame(tick);
      else {
        s.a = s.w = s.c = s.cw = s.ring = 0;
        paint();
        raf = 0;
      }
    };
    run.current = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    paint();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      run.current = () => {};
    };
  }, [s, blip]);

  const flip = useCallback(() => {
    const l = live.current;
    const next = !l.on;
    live.current = { ...l, on: next };
    if (l.checked === undefined) setInner(next);
    if (!quiet.current) l.onChange?.(next);
    s.side = -s.side;
    if (next) s.w += s.side * Math.max(2, Math.min(9, swing)); // on: it rings
    else {
      s.w += s.side * 1.6; // off: a dull shrug
      if (!quiet.current) blip({ f: 300, to: 180, d: 0.05, g: 0.04 });
    }
    run.current();
  }, [s, swing, blip]);

  // The pointer, in the picture's own units, and its angle about the pin.
  const local = (e: { clientX: number; clientY: number }) => {
    const r = root.current!.querySelector("svg")!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * 200) / r.width, y: ((e.clientY - r.top) * 190) / r.height };
  };
  const angle = (m: { x: number; y: number }) => -Math.atan2(m.x - PIN.x, Math.max(20, m.y - PIN.y));
  const drop = () => {
    if (!s.drag) return;
    s.drag = false;
    setHeld(false);
    if (!s.moved) flip(); // a press, not a pull
    else s.w = Math.max(-11, Math.min(11, s.w)); // it leaves with the speed of your hand
    run.current();
  };

  // Idle: a push now and then, and once in a while it turns itself off and on.
  useIdle(
    root,
    idle,
    2100,
    (n) => {
      if (s.drag) return;
      quiet.current = true;
      if (n % 6 === 3 || n % 6 === 4) return flip();
      s.side = -s.side;
      s.w += s.side * (live.current.on ? 4.8 : 2.2);
      run.current();
    },
    () => {
      quiet.current = false;
    },
  );

  return (
    <>
      <style>{css}</style>
      <button
        ref={root}
        type="button"
        aria-pressed={on}
        aria-label={label}
        className="swb"
        data-on={on}
        data-held={held}
        style={{ "--tone": tone } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          quiet.current = false;
          s.drag = true;
          s.moved = false;
          s.grab = s.a - angle(local(e));
          s.pa = s.a;
          s.pt = e.timeStamp;
          setHeld(true);
          run.current();
        }}
        onPointerMove={(e) => {
          const m = local(e);
          const dt = Math.max(1, e.timeStamp - s.pt) / 1000;
          if (s.drag) {
            // carried: the bell points where the hand is
            if (Math.abs(e.movementX) + Math.abs(e.movementY) > 1.5) s.moved = true;
            if (!s.moved) return;
            const a = Math.max(-1.15, Math.min(1.15, angle(m) + s.grab));
            s.w = s.w * 0.5 + ((a - s.pa) / dt) * 0.5;
            s.a = s.pa = a;
            s.pt = e.timeStamp;
            return;
          }
          // not held: a pointer passing through fast swats it
          const vx = e.movementX / dt;
          s.pt = e.timeStamp;
          const inside = m.x > 46 && m.x < 154 && m.y > 44 && m.y < 172;
          if (!inside || Math.abs(vx) < 260 || e.timeStamp - s.swat < 220 || e.pointerType === "touch") return;
          s.swat = e.timeStamp;
          s.w -= Math.max(-5.5, Math.min(5.5, vx / 240)) * ((m.y - PIN.y) / 110);
          run.current();
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            quiet.current = false;
            flip();
          }
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg className="swb-svg" viewBox="0 0 200 190" aria-hidden>
          <g className="swb-arcs" fill="none" strokeLinecap="round">
            <path d="M36 82q-11 18 0 36M164 82q11 18 0 36" />
            <path className="swb-far" d="M21 70q-18 30 0 60M179 70q18 30 0 60" />
          </g>
          <g ref={bell}>
            <g ref={clap}>
              <circle className="swb-body" cx="100" cy="157" r="11" />
            </g>
            <circle className="swb-ring" cx="100" cy="34" r="7" />
            <path
              className="swb-body"
              d="M100 42c-24 0-36 20-36 46v28c0 12-7 20-14 27a4.5 4.5 0 0 0 0 9h100a4.5 4.5 0 0 0 0-9c-7-7-14-15-14-27V88c0-26-12-46-36-46z"
            />
            <path className="swb-gloss" d="M76 86c0-17 7-29 20-33-8 7-11 18-11 33v24c0 5-9 5-9 0z" />
            <path className="swb-slash" d="M56 60l92 88" pathLength="1" />
            <circle className="swb-badge" cx="141" cy="56" r="10" />
          </g>
        </svg>
        {(onText || offText) && (
          <span className="swb-text" key={on ? "y" : "n"}>
            {on ? onText : offText}
          </span>
        )}
      </button>
    </>
  );
}

const css = `
.swb {
  --ring: 0;
  display: inline-grid;
  justify-items: center;
  gap: 6px;
  margin: 0;
  padding: 4px 22px 10px;
  border: 0;
  border-radius: 24px;
  background: none;
  color: #17181a;
  font-family: inherit;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
}
.swb:focus-visible { outline: 2px solid var(--tone); outline-offset: 2px; }
.swb[data-held="true"] { cursor: grabbing; }
.swb-svg { display: block; width: 200px; height: 190px; overflow: visible; }

.swb-body { fill: #17181a; transition: fill 220ms ease; }
.swb-ring { fill: none; stroke: #17181a; stroke-width: 4.5; transition: stroke 220ms ease; }
.swb-gloss { fill: rgba(255, 255, 255, 0.13); }
.swb[data-on="false"] .swb-body { fill: #c8c8c6; }
.swb[data-on="false"] .swb-ring { stroke: #c8c8c6; }

/* off: a slash draws itself across; on: it is wiped away */
.swb-slash {
  fill: none;
  stroke: #17181a;
  stroke-width: 8;
  stroke-linecap: round;
  stroke-dasharray: 1;
  stroke-dashoffset: 1;
  opacity: 0;
  transition: stroke-dashoffset 200ms cubic-bezier(.5, 0, .9, .4), opacity 0s linear 200ms;
}
.swb[data-on="false"] .swb-slash {
  stroke-dashoffset: 0;
  opacity: 1;
  transition: stroke-dashoffset 300ms cubic-bezier(.2, .8, .3, 1) 60ms, opacity 0s linear 60ms;
}

/* the badge pops in with the first ring */
.swb-badge {
  fill: var(--tone);
  transform-box: fill-box;
  transform-origin: center;
  transition: transform 380ms cubic-bezier(.3, 1.7, .5, 1), opacity 120ms ease;
}
.swb[data-on="false"] .swb-badge { transform: scale(0); opacity: 0; transition: transform 160ms ease-in, opacity 160ms ease; }

/* the ringing: two arcs each side, as loud as the last knock */
.swb-arcs { stroke: var(--tone); stroke-width: 4.5; opacity: min(1, calc(var(--ring) * 1.6)); }
.swb-far { opacity: calc(var(--ring) * var(--ring)); }

.swb-text {
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
  animation: swb-in 320ms cubic-bezier(.3, 1.3, .5, 1);
}
.swb[data-on="false"] .swb-text { color: #737270; }
@keyframes swb-in { from { opacity: 0; transform: translateY(5px); } }

@media (prefers-reduced-motion: reduce) {
  .swb-slash, .swb-badge, .swb[data-on="false"] .swb-slash, .swb[data-on="false"] .swb-badge { transition: none; }
  .swb-text { animation: none; }
}
`;
