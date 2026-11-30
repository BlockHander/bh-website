"use client";
// Construct Design · taut-line. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=taut-line

/**
 * TAUT LINE
 *
 * A slider strung on a wire. The bead goes exactly where your finger goes;
 * the wire is sixty small masses joined by springs, so it bends into a V when
 * you pull the bead off the line, shivers behind a fast drag, and rings when
 * you let go, quicker on the short side of the bead than on the long one.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TautLine label="Volume" defaultValue={62} idle={false} onChange={setVolume} />
 *
 * Props
 *   label         what the number is                           "Volume"
 *   value         controlled value (leave out for uncontrolled)
 *   defaultValue  starting value when uncontrolled             62
 *   min, max      the range                                    0, 100
 *   step          the smallest change                          1
 *   onChange      called with the new value
 *   tone          the colour of the bead's core                "#2f6bff"
 *   tension       how tight the wire is (higher rings faster)  1
 *   sound         a pluck when you let go, pitched by the value; a faint tick every ten  true
 *   idle          plucks itself to a new value while nobody touches it (turn off in a product)  true
 *
 * Keyboard: Tab to it; Left/Right (or Down/Up) move one step, Shift for ten,
 * Home and End jump to the ends. It is a role="slider".
 * Reduced motion: the bead moves, the wire stays straight.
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
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (value: number) => void;
  tone?: string;
  tension?: number;
  sound?: boolean;
  idle?: boolean;
};

// The picture is 320 × 96; the wire runs from X0 to X0 + SPAN at height Y0.
const N = 60; // masses along the wire
const X0 = 12;
const SPAN = 296;
const Y0 = 48;
const PULL = 34; // how far the bead can be pulled off the line, px
const H = 1 / 600; // the wire is stepped 600 times a second (it is stiff)

export default function TautLine({
  label = "Volume",
  value,
  defaultValue = 62,
  min = 0,
  max = 100,
  step = 1,
  onChange,
  tone = "#2f6bff",
  tension = 1,
  sound = true,
  idle = true,
}: Props) {
  const blip = useBlip(sound);
  const quiet = useRef(false);
  const [inner, setInner] = useState(defaultValue);
  const val = Math.min(max, Math.max(min, value ?? inner));
  const frac = (val - min) / (max - min || 1);
  const root = useRef<HTMLDivElement>(null);
  const lineA = useRef<SVGPolylineElement>(null);
  const lineB = useRef<SVGPolylineElement>(null);
  const bead = useRef<SVGGElement>(null);
  const [held, setHeld] = useState(false);
  const [s] = useState(() => ({
    y: new Float32Array(N + 1), // how far each mass is off the line
    vy: new Float32Array(N + 1),
    p: frac, // the bead along the wire, 0…1
    pv: 0,
    to: frac, // where the bead is going when you are not holding it
    by: 0, // the bead off the line
    bvy: 0,
    drag: false,
    px: 0, // last pointer position and time, for its speed
    pt: 0,
    vx: 0,
    node: Math.round(frac * N),
  }));
  const run = useRef(() => {});
  const say = useCallback((b: Blip) => void (quiet.current || blip(b)), [blip]);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const K = 144400 * Math.min(2.2, Math.max(0.3, tension)); // spring between neighbours
    const paint = () => {
      const bx = X0 + s.p * SPAN;
      let a = "";
      let b = `${bx.toFixed(1)},${(Y0 + s.by).toFixed(1)} `;
      for (let i = 0; i <= N; i++) {
        const x = X0 + (i / N) * SPAN;
        const pt = `${x.toFixed(1)},${(Y0 + s.y[i]!).toFixed(1)} `;
        if (x < bx - 2) a += pt;
        else if (x > bx + 2) b += pt;
      }
      lineA.current?.setAttribute("points", a + `${bx.toFixed(1)},${(Y0 + s.by).toFixed(1)}`);
      lineB.current?.setAttribute("points", b);
      bead.current?.setAttribute("transform", `translate(${bx.toFixed(2)} ${(Y0 + s.by).toFixed(2)})`);
    };
    const tick = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      // Along the wire: under the finger the bead is rigid; on its own it springs to the value.
      if (!s.drag) {
        if (calm) (s.p = s.to), (s.pv = 0);
        else {
          s.pv += (-340 * (s.p - s.to) - 27 * s.pv) * dt;
          s.p += s.pv * dt;
        }
      }
      const node = Math.min(N - 2, Math.max(2, Math.round(s.p * N)));
      // A fast bead shoves the wire it passes: the wake.
      if (node !== s.node && !calm) {
        const speed = s.drag ? s.vx : s.pv * SPAN;
        const kick = Math.max(-240, Math.min(240, speed * 0.16));
        for (let i = Math.min(node, s.node); i <= Math.max(node, s.node); i++) s.vy[i] = s.vy[i]! + kick;
        s.node = node;
      }
      if (calm) {
        s.y.fill(0);
        s.vy.fill(0);
        s.by = s.bvy = 0;
      } else {
        // the bead rides on one of the masses, and makes it seven times heavier
        s.y[node] = s.by;
        s.vy[node] = s.drag ? 0 : s.bvy;
        for (let n = Math.max(1, Math.min(22, Math.round(dt / H))); n > 0; n--) {
          // the wave equation, one mass at a time
          for (let i = 1; i < N; i++) {
            const k = i === node ? K / 7 : K;
            const bend = s.y[i - 1]! - 2 * s.y[i]! + s.y[i + 1]!; // how far it is from the middle of its neighbours
            const shear = s.vy[i - 1]! - 2 * s.vy[i]! + s.vy[i + 1]!; // …and how fast that is changing: the wire's own damping
            s.vy[i] = s.vy[i]! + (k * bend + 110 * shear - 2.4 * s.vy[i]!) * H;
          }
          for (let i = 1; i < N; i++) s.y[i] = s.y[i]! + s.vy[i]! * H;
          // under your finger that mass is not free: it is where your finger is
          if (s.drag) (s.y[node] = s.by), (s.vy[node] = 0);
        }
        if (!s.drag) (s.by = s.y[node]!), (s.bvy = s.vy[node]!);
      }
      paint();
      let e = Math.abs(s.p - s.to) + Math.abs(s.pv) + Math.abs(s.by) * 0.2 + Math.abs(s.bvy) * 0.01;
      for (let i = 1; i < N; i += 3) e += Math.abs(s.y[i]!) * 0.2 + Math.abs(s.vy[i]!) * 0.01;
      raf = s.drag || e > 0.02 ? requestAnimationFrame(tick) : 0;
    };
    run.current = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    paint();
    run.current();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      run.current = () => {};
    };
  }, [s, tension]);

  /* a new tension is shown at once: the wire is plucked (silently) and rings at it */
  const shownTension = useRef(tension);
  useEffect(() => {
    if (shownTension.current === tension) return;
    shownTension.current = tension;
    if (s.drag) return;
    s.bvy += -2600;
    run.current();
  }, [tension, s]);

  // The value changed from outside (or from the keyboard): send the bead there.
  useEffect(() => {
    if (s.drag) return;
    s.to = frac;
    run.current();
  }, [frac, s]);

  const snap = (f: number) => {
    const v = min + Math.min(1, Math.max(0, f)) * (max - min);
    return Math.min(max, Math.max(min, Math.round((v - min) / step) * step + min));
  };
  const set = (next: number) => {
    if (next === val) return;
    if (value === undefined) setInner(next);
    if (!quiet.current) onChange?.(next);
    if (Math.floor(next / 10) !== Math.floor(val / 10)) say({ f: 3000, noise: true, d: 0.014, g: 0.018 });
  };

  const where = (e: { clientX: number; clientY: number }) => {
    const r = root.current!.querySelector("svg")!.getBoundingClientRect();
    const k = 320 / r.width;
    return { x: ((e.clientX - r.left) * k - X0) / SPAN, y: (e.clientY - r.top) * k - Y0 };
  };
  const move = (e: { clientX: number; clientY: number; timeStamp: number }) => {
    const m = where(e);
    const p = Math.min(1, Math.max(0, m.x));
    const dt = Math.max(1, e.timeStamp - s.pt) / 1000;
    s.vx = s.vx * 0.6 + (((p - s.px) * SPAN) / dt) * 0.4;
    s.px = p;
    s.pt = e.timeStamp;
    s.p = p;
    // off the line the wire resists: you get about two thirds of the way, then it stops
    s.by = Math.max(-PULL, Math.min(PULL, m.y * 0.66));
    set(snap(p));
  };
  const drop = () => {
    if (!s.drag) return;
    s.drag = false;
    setHeld(false);
    s.to = (snap(s.p) - min) / (max - min || 1);
    s.pv = 0;
    s.bvy = 0;
    const pull = Math.abs(s.by) / PULL;
    if (pull > 0.1) say({ f: 170 + 420 * s.to, to: 150 + 400 * s.to, d: 0.06, g: 0.02 + pull * 0.04, type: "triangle" });
    run.current();
  };
  const nudge = (next: number) => {
    quiet.current = false;
    const v = Math.min(max, Math.max(min, next));
    s.bvy += v >= val ? -1000 : 1000; // a small pluck, so a key press is felt too
    if (v !== val) say({ f: 170 + (420 * (v - min)) / (max - min || 1), d: 0.04, g: 0.022, type: "triangle" });
    set(v);
    run.current();
  };

  // Idle: pluck the bead to a few values in turn.
  useIdle(
    root,
    idle,
    1900,
    (n) => {
      if (s.drag) return;
      quiet.current = true;
      const v = snap([0.3, 0.78, 0.5, 0.9, 0.62][n % 5]!);
      s.bvy += n % 2 ? 2600 : -2600;
      if (value === undefined) setInner(v);
      else s.to = (v - min) / (max - min || 1);
      run.current();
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
        className="ttl"
        data-held={held}
        style={{ "--tone": tone } as CSSProperties}
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={val}
        onKeyDown={(e) => {
          const big = e.shiftKey ? 10 : 1;
          const to =
            e.key === "ArrowRight" || e.key === "ArrowUp" ? val + step * big
            : e.key === "ArrowLeft" || e.key === "ArrowDown" ? val - step * big
            : e.key === "Home" ? min
            : e.key === "End" ? max
            : null;
          if (to === null) return;
          e.preventDefault();
          nudge(to);
        }}
      >
        <div className="ttl-read">
          <span className="ttl-label">{label}</span>
          <span className="ttl-value">{val}</span>
        </div>
        <svg
          className="ttl-svg"
          viewBox="0 0 320 96"
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            quiet.current = false;
            s.drag = true;
            s.px = Math.min(1, Math.max(0, where(e).x));
            s.pt = e.timeStamp;
            s.vx = 0;
            setHeld(true);
            move(e);
            run.current();
          }}
          onPointerMove={(e) => s.drag && move(e)}
          onPointerUp={drop}
          onPointerCancel={drop}
          aria-hidden
        >
          <polyline ref={lineB} className="ttl-rest" points={`${(X0 + frac * SPAN).toFixed(1)},${Y0} ${X0 + SPAN},${Y0}`} />
          <polyline ref={lineA} className="ttl-done" points={`${X0},${Y0} ${(X0 + frac * SPAN).toFixed(1)},${Y0}`} />
          <circle className="ttl-post" cx={X0} cy={Y0} r="4.5" />
          <circle className="ttl-post ttl-end" cx={X0 + SPAN} cy={Y0} r="4.5" />
          <g ref={bead} transform={`translate(${(X0 + frac * SPAN).toFixed(2)} ${Y0})`}>
            <g className="ttl-bead">
              <circle r="13" className="ttl-shell" />
              <circle r="5" fill={tone} />
            </g>
          </g>
        </svg>
      </div>
    </>
  );
}

const css = `
.ttl {
  display: grid;
  gap: 2px;
  width: 320px;
  max-width: 100%;
  color: #17181a;
  font-family: inherit;
  border-radius: 14px;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.ttl:focus-visible .ttl-shell { stroke: var(--tone); stroke-width: 2; }
.ttl-read { display: grid; gap: 2px; padding-left: 10px; }
.ttl-label { font-size: 13px; font-weight: 500; line-height: 1.2; color: #737270; }
.ttl-value {
  font-size: 56px;
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.04em;
  font-variant-numeric: tabular-nums;
}
.ttl-svg {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}
.ttl[data-held="true"] .ttl-svg { cursor: grabbing; }
.ttl-svg polyline { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.ttl-rest { stroke: #c6c6c4; stroke-width: 2; }
.ttl-done { stroke: #17181a; stroke-width: 2.6; }
.ttl-post { fill: #17181a; }
.ttl-end { fill: #c6c6c4; }
.ttl-bead {
  transition: transform 260ms cubic-bezier(.3, 1.5, .5, 1);
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.16)) drop-shadow(0 5px 8px rgba(0, 0, 0, 0.14));
}
.ttl[data-held="true"] .ttl-bead { transform: scale(1.14); }
.ttl-shell { fill: #fff; stroke: rgba(0, 0, 0, 0.06); stroke-width: 1; }

@media (prefers-reduced-motion: reduce) {
  .ttl-bead { transition: none; }
}
`;
