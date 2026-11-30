"use client";
// Construct Design · marble-pick. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=marble-pick

/**
 * MARBLE PICK
 *
 * A row of choices with a marble in it. Each choice is a dip in the track;
 * the marble rolls, climbs the ridge between two dips and drops into the
 * next. Carry it and let go, or flick it: a hard flick clears two ridges and
 * rattles in the dip where it runs out of speed. Wherever it settles is the
 * pick.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <MarblePick options={["XS", "S", "M", "L", "XL"]} defaultValue="M" idle={false} onChange={setSize} />
 *
 * Props
 *   label         the name of the group, for screen readers    "Size"
 *   options       the choices, in order (2 to 6 short words)   ["XS", "S", "M", "L", "XL"]
 *   value         controlled value (leave out for uncontrolled)
 *   defaultValue  starting value when uncontrolled             "M"
 *   onChange      called with the new value, once the marble has settled
 *   tone          the colour of the marble                     "#f0a020"
 *   grip          how much the track slows it (1 glass … 8 felt)   3
 *   sound         a tick over every ridge, a knock when it comes to rest   true
 *   idle          rolls itself to another choice while nobody touches it (turn off in a product)  true
 *
 * Keyboard: Tab to the group, Left/Right roll it one choice over, Home and
 * End go to the ends; or Tab is on the picked word and Space picks. The
 * words are real radio buttons.
 * Reduced motion: the marble moves straight to the pick.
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
  options?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  tone?: string;
  grip?: number;
  sound?: boolean;
  idle?: boolean;
};

const S = 68; // from one dip to the next, px
const PAD = 36; // from the end of the track to the first dip
const R = 22; // the marble's radius
const DEEP = 2600; // how hard a dip pulls, px/s² at its steepest
const SIZES = ["XS", "S", "M", "L", "XL"];

export default function MarblePick({
  label = "Size",
  options = SIZES,
  value,
  defaultValue = "M",
  onChange,
  tone = "#f0a020",
  grip = 3,
  sound = true,
  idle = true,
}: Props) {
  const blip = useBlip(sound);
  const quiet = useRef(false);
  const n = options.length;
  const [inner, setInner] = useState(defaultValue);
  const picked = Math.max(0, options.indexOf(value ?? inner));
  const [near, setNear] = useState(picked); // the dip the marble is over right now
  const [held, setHeld] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const ball = useRef<HTMLSpanElement>(null);
  const [start] = useState(picked);
  const [s] = useState(() => ({
    x: picked * S, // the marble along the track, 0 = the first dip
    v: 0,
    near: picked,
    seek: -1, // a dip it is being sent to, or -1 when it is free
    drag: false,
    grab: 0,
    px: 0,
    pt: 0,
    pv: 0,
    moved: false,
  }));
  const run = useRef(() => {});
  const live = useRef({ picked, value, options, onChange });
  useEffect(() => {
    live.current = { picked, value, options, onChange };
  });
  const say = useCallback((b: Blip) => void (quiet.current || blip(b)), [blip]);
  // read live, so a new grip doesn't restart (and freeze) a marble that is rolling
  const gripRef = useRef(grip);
  gripRef.current = grip;
  /* a new grip is shown at once: the marble gets a flick (quietly, no onChange) and runs out on the new track */
  const shownGrip = useRef(grip);
  const flicked = useRef(false);
  useEffect(() => {
    if (shownGrip.current === grip) return;
    shownGrip.current = grip;
    if (s.drag || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    quiet.current = true;
    flicked.current = true;
    s.seek = -1;
    s.v = (s.near < (n - 1) / 2 ? 1 : -1) * 1000;
    run.current();
  }, [grip, s, n]);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const end = (n - 1) * S;
    const paint = () => {
      const el = ball.current;
      if (!el) return;
      // it sits 2.5px lower in a dip than on a ridge, and turns as far as it has rolled
      const lift = (1 - Math.cos((s.x / S) * Math.PI * 2)) * 1.25;
      el.style.transform = `translate3d(${s.x.toFixed(2)}px,${(-lift).toFixed(2)}px,0)`;
      el.style.setProperty("--roll", `${(s.x / R).toFixed(3)}rad`);
    };
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (!s.drag) {
        if (calm && s.seek >= 0) (s.x = s.seek * S), (s.v = 0), (s.seek = -1);
        for (let k = 0; k < 4; k++) {
          const h = dt / 4;
          const a =
            s.seek >= 0
              ? 330 * (s.seek * S - s.x) - 25 * s.v // sent somewhere: a spring pulls it there
              : -DEEP * Math.sin((s.x / S) * Math.PI * 2) - gripRef.current * s.v; // free: it rolls downhill
          s.v += a * h;
          s.x += s.v * h;
          if (s.x < -5) (s.x = -5), (s.v = Math.abs(s.v) * 0.4), say({ f: 260, to: 170, d: 0.04, g: Math.min(0.05, s.v / 9000) });
          if (s.x > end + 5) (s.x = end + 5), (s.v = -Math.abs(s.v) * 0.4), say({ f: 260, to: 170, d: 0.04, g: Math.min(0.05, -s.v / 9000) });
        }
        if (s.seek >= 0 && Math.abs(s.seek * S - s.x) < S * 0.3 && Math.abs(s.v) < 260) s.seek = -1; // close: let the dip take it
      }
      const at = Math.max(0, Math.min(n - 1, Math.round(s.x / S)));
      if (at !== s.near) {
        // over a ridge
        s.near = at;
        setNear(at);
        say({ f: 2100, noise: true, d: 0.016, g: Math.min(0.05, 0.014 + Math.abs(s.drag ? s.pv : s.v) / 30000) });
      }
      paint();
      const still = !s.drag && s.seek < 0 && Math.abs(s.v) < 5 && Math.abs(s.x - at * S) < 0.5;
      if (still) {
        s.x = at * S;
        s.v = 0;
        paint();
        if (s.moved) say({ f: 200, to: 140, d: 0.045, g: 0.04 });
        s.moved = false;
        const l = live.current;
        if (at !== l.picked) {
          if (l.value === undefined) setInner(l.options[at]!);
          if (!quiet.current) l.onChange?.(l.options[at]!);
        }
        if (flicked.current) (flicked.current = false), (quiet.current = false);
        raf = 0;
      } else {
        s.moved = true;
        raf = requestAnimationFrame(tick);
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
  }, [n, s, say]);

  const go = useCallback(
    (i: number) => {
      s.seek = Math.max(0, Math.min(n - 1, i));
      run.current();
    },
    [n, s],
  );
  // A controlled value changed from outside: roll there.
  useEffect(() => {
    if (!s.drag && s.seek < 0 && Math.round(s.x / S) !== picked) go(picked);
  }, [picked, s, go]);

  const local = (e: { clientX: number }) => e.clientX - root.current!.querySelector(".mbp-track")!.getBoundingClientRect().left - PAD;
  const drop = () => {
    if (!s.drag) return;
    s.drag = false;
    setHeld(false);
    s.v = Math.max(-2600, Math.min(2600, s.pv)); // it leaves with the speed of your hand
    run.current();
  };

  // Idle: roll to another choice, one near, one far.
  useIdle(
    root,
    idle,
    2000,
    (k) => {
      if (s.drag) return;
      quiet.current = true;
      const hop = [1, 2, -3, 2, -1, -1][k % 6]!;
      go((((s.near + hop) % n) + n) % n);
    },
    () => {
      quiet.current = false;
    },
  );

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="mbp"
        role="radiogroup"
        aria-label={label}
        style={{ "--tone": tone, "--w": `${PAD * 2 + (n - 1) * S}px` } as CSSProperties}
        onKeyDown={(e) => {
          const to =
            e.key === "ArrowRight" || e.key === "ArrowDown" ? s.near + 1
            : e.key === "ArrowLeft" || e.key === "ArrowUp" ? s.near - 1
            : e.key === "Home" ? 0
            : e.key === "End" ? n - 1
            : null;
          if (to === null) return;
          e.preventDefault();
          quiet.current = false;
          go(to);
        }}
      >
        <div
          className="mbp-track"
          data-held={held}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            quiet.current = false;
            const x = local(e);
            // on the marble: carry it. Anywhere else on the track: send it there.
            if (Math.abs(x - s.x) > R + 6) return go(Math.round(x / S));
            s.drag = true;
            s.seek = -1;
            s.grab = x - s.x;
            s.px = s.x;
            s.pt = e.timeStamp;
            s.pv = 0;
            setHeld(true);
            run.current();
          }}
          onPointerMove={(e) => {
            if (!s.drag) return;
            const x = Math.max(-5, Math.min((n - 1) * S + 5, local(e) - s.grab));
            const dt = Math.max(1, e.timeStamp - s.pt) / 1000;
            s.pv = s.pv * 0.55 + ((x - s.px) / dt) * 0.45;
            s.px = x;
            s.pt = e.timeStamp;
            s.x = x;
          }}
          onPointerUp={drop}
          onPointerCancel={drop}
        >
          {options.map((o, i) => (
            <span key={o} className="mbp-dip" style={{ left: PAD + i * S }} />
          ))}
          <span
            ref={ball}
            className="mbp-ball"
            style={{ transform: `translate3d(${start * S}px,0,0)` }}
          >
            <span className="mbp-swirl" />
            <span className="mbp-shine" />
          </span>
        </div>
        <div className="mbp-words">
          {options.map((o, i) => (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={i === picked}
              tabIndex={i === picked ? 0 : -1}
              className="mbp-word"
              data-near={i === near}
              onClick={() => {
                quiet.current = false;
                go(i);
              }}
            >
              {o}
            </button>
          ))}
        </div>
      </div>
    </>
  );
}

const css = `
.mbp {
  display: inline-grid;
  gap: 12px;
  width: var(--w);
  color: #17181a;
  font-family: inherit;
}
.mbp-track {
  position: relative;
  height: 60px;
  border-radius: 30px;
  background: #e2e2e0;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.1), inset 0 0 0 1px rgba(0, 0, 0, 0.025), 0 1px 0 rgba(255, 255, 255, 0.9);
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.mbp-dip {
  position: absolute;
  top: 50%;
  width: 48px;
  height: 48px;
  margin: -24px 0 0 -24px;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 30%, #cfcfcd, #dadad8 72%);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.16), 0 1px 0 rgba(255, 255, 255, 0.85);
}
.mbp-ball {
  position: absolute;
  left: 14px;   /* PAD − R: its centre is on the first dip */
  top: 8px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--tone);
  box-shadow: 0 1px 1.5px rgba(0, 0, 0, 0.3), 0 8px 12px -4px rgba(0, 0, 0, 0.35), 0 3px 4px -1px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  cursor: grab;
  will-change: transform;
}
.mbp-track[data-held="true"] .mbp-ball { cursor: grabbing; }
/* what turns: a band through the glass, so you can see it roll */
.mbp-swirl {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  transform: rotate(var(--roll, 0rad));
  background:
    radial-gradient(60% 22% at 50% 50%, rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0) 100%),
    radial-gradient(22% 22% at 50% 14%, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 100%),
    radial-gradient(22% 22% at 50% 86%, rgba(0, 0, 0, 0.22), rgba(0, 0, 0, 0) 100%);
}
/* what does not: the light on it and the dark under it */
.mbp-shine {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 26%, rgba(255, 255, 255, 0.95) 0 5%, rgba(255, 255, 255, 0.3) 16%, rgba(255, 255, 255, 0) 36%),
    radial-gradient(circle at 66% 82%, rgba(0, 0, 0, 0.34), rgba(0, 0, 0, 0) 58%);
  box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.18);
}

.mbp-words { display: flex; padding: 0 2px; }
.mbp-word {
  flex: none;
  width: 68px;
  height: 28px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: none;
  color: #9a9997;
  font-family: inherit;
  font-size: 14px;
  font-weight: 500;
  line-height: 28px;
  text-align: center;
  cursor: pointer;
  transition: color 160ms ease, transform 300ms cubic-bezier(.3, 1.5, .5, 1);
  -webkit-tap-highlight-color: transparent;
}
.mbp-word[data-near="true"] { color: #17181a; transform: translateY(-2px); }
.mbp-word:focus-visible { outline: 2px solid var(--tone); outline-offset: -2px; }

@media (prefers-reduced-motion: reduce) {
  .mbp-word { transition: color 160ms ease; transform: none !important; }
}
`;
