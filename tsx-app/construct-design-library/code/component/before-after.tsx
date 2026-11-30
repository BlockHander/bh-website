"use client";
// Construct Design · before-after. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=before-after

/**
 * BEFORE & AFTER
 *
 * Before and after, under one divider. Drag the handle (or anywhere on the
 * picture) and the divider follows; click somewhere and it glides there;
 * flick it and it coasts. Past the edges it gives a little, then settles
 * back. The "Before" and "After" tags step aside when the divider reaches
 * them.
 *
 * The two pictures here are drawn, not loaded: a line drawing of a lake at
 * dusk with its colour notes, and the finished, graded render. To use
 * your own, pass anything as `before` and `after` (an <img>, a <video>, a
 * component); both fill the frame and are laid exactly on top of each other.
 *
 * Left alone it plays by itself: the handle throws itself to one side, then the other, then rests in the middle.
 * It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BeforeAfter before={<img src="/raw.jpg" alt="" />} after={<img src="/graded.jpg" alt="" />} />
 *
 * Props
 *   before       the left picture                          drawn sketch
 *   after        the right picture                         drawn landscape
 *   beforeLabel  the left tag                              "Before"
 *   afterLabel   the right tag                             "After"
 *   start        where the divider starts, 0–100           50
 *   tone         the handle and divider colour             "#ffffff"
 *   onChange     called with the position (0–100) as it settles
 *   sound        a soft detent tick every 10% the divider crosses, a click on grab  true
 *
 * Keyboard: the handle is a slider. Arrow keys move 2%, Shift+Arrow or
 * Page Up/Down 10%, Home/End go to the edges. Touch: horizontal drags move
 * the divider, vertical swipes still scroll the page.
 * Reduced motion: no glide or coasting, the divider moves straight to place.
 */

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";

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
  before?: ReactNode;
  after?: ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  start?: number;
  tone?: string;
  onChange?: (position: number) => void;
  sound?: boolean;
};

export default function BeforeAfter({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  start = 50,
  tone = "#ffffff",
  onChange,
  sound = true,
}: Props) {
  const sing = useBlip(sound);
  const quiet = useRef(false); // true while the idle loop plays: it makes no sound
  const blip = useCallback(
    (b: Blip) => {
      if (!quiet.current) sing(b);
    },
    [sing],
  );
  const detent = useRef(-1);
  const lastTick = useRef(0);
  const frame = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const w = useRef(360);
  const pos = useRef(-1); // px from the left edge; -1 until measured
  const vel = useRef(0); // px/s
  const target = useRef(0);
  const mode = useRef<"follow" | "glide">("glide");
  const raf = useRef(0);
  const reduced = useRef(false);
  const drag = useRef<{ id: number; samples: [number, number][]; grabbed: number } | null>(null);
  const tags = useRef({ before: false, after: false });
  const [dragging, setDragging] = useState(false);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const clampPct = (n: number) => Math.min(100, Math.max(0, n));

  const paint = useCallback(() => {
    const f = frame.current;
    if (!f) return;
    const x = pos.current;
    f.style.setProperty("--x", `${x.toFixed(2)}px`);
    // The handle hugs the edge instead of sliding half out of the frame.
    f.style.setProperty("--hx", `${Math.min(w.current - 24, Math.max(24, x)).toFixed(2)}px`);
    const pct = clampPct((x / w.current) * 100);
    // A detent every 10%, like a notched dial; at most one tick per 28ms so a flick doesn't buzz.
    const notch = Math.round(pct / 10);
    if (detent.current < 0) detent.current = notch;
    else if (notch !== detent.current) {
      detent.current = notch;
      const now = performance.now();
      if (now - lastTick.current > 28) {
        lastTick.current = now;
        const edge = notch === 0 || notch === 10;
        blip(edge ? { f: 420, to: 300, d: 0.04, g: 0.035 } : { f: 1500 + notch * 40, d: 0.018, g: 0.02, type: "triangle" });
      }
    }
    handle.current?.setAttribute("aria-valuenow", String(Math.round(pct)));
    handle.current?.setAttribute("aria-valuetext", `${Math.round(pct)}% ${beforeLabel.toLowerCase()}`);
    // A tag steps aside once the divider is within reach of it.
    const hideBefore = x < 96;
    const hideAfter = x > w.current - 88;
    if (hideBefore !== tags.current.before) f.setAttribute("data-hide-before", String((tags.current.before = hideBefore)));
    if (hideAfter !== tags.current.after) f.setAttribute("data-hide-after", String((tags.current.after = hideAfter)));
  }, [beforeLabel, blip]);

  // One loop chases the target: exact while following a finger,
  // a soft spring when gliding to a click or coasting after a flick.
  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const tick = (now: number) => {
      let dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const to = target.current;
      // A glide to a click hands over to the finger once it has caught up.
      if (drag.current && mode.current === "glide" && Math.abs(to - pos.current) < 4) mode.current = "follow";
      if (reduced.current || mode.current === "follow") {
        pos.current = to;
        vel.current = 0;
      } else {
        const k = 260;
        const c = 2 * 0.86 * Math.sqrt(k);
        while (dt > 0) {
          const h = Math.min(dt, 1 / 240);
          vel.current += (-k * (pos.current - to) - c * vel.current) * h;
          pos.current += vel.current * h;
          dt -= h;
        }
      }
      paint();
      const resting = Math.abs(pos.current - to) < 0.15 && Math.abs(vel.current) < 6;
      if (resting && !drag.current) {
        pos.current = to;
        paint();
        onChange?.(Math.round((to / w.current) * 100));
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  }, [paint, onChange]);

  const goTo = useCallback(
    (px: number) => {
      target.current = Math.min(w.current, Math.max(0, px));
      mode.current = "glide";
      run();
    },
    [run],
  );

  // Nobody touching it: the handle sweeps to one side, the other, and rests.
  useIdle(frame, (n) => goTo(w.current * [0.2, 0.8, 0.5][n % 3]), 1700, quiet);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const f = frame.current;
    const ro = new ResizeObserver(() => {
      if (!f) return;
      const prev = w.current;
      w.current = f.clientWidth || 360;
      if (pos.current < 0) {
        pos.current = target.current = (clampPct(start) / 100) * w.current;
      } else {
        pos.current = (pos.current / prev) * w.current;
        target.current = (target.current / prev) * w.current;
      }
      paint();
    });
    if (f) ro.observe(f);
    return () => {
      mq.removeEventListener("change", on);
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [paint]); // `start` is read once here; the effect below follows changes to it

  // A new `start` (from your own controls) glides the divider there.
  const firstStart = useRef(true);
  useEffect(() => {
    if (firstStart.current) {
      firstStart.current = false;
      return;
    }
    goTo((clampPct(start) / 100) * w.current);
  }, [start, goTo]);

  const local = (clientX: number) => {
    const r = frame.current!.getBoundingClientRect();
    return clientX - r.left;
  };

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const x = local(e.clientX);
    // On the handle: grab it where it is. Anywhere else: glide there, then follow.
    const onHandle = Math.abs(x - pos.current) < 26;
    drag.current = { id: e.pointerId, samples: [[e.timeStamp, x]], grabbed: onHandle ? pos.current - x : 0 };
    target.current = x + drag.current.grabbed;
    mode.current = onHandle ? "follow" : "glide";
    setDragging(true);
    blip({ f: 2800, noise: true, d: 0.014, g: 0.03 });
    run();
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const x = local(e.clientX);
    d.samples.push([e.timeStamp, x]);
    if (d.samples.length > 6) d.samples.shift();
    let t = x + d.grabbed;
    // Past an edge it gives a little, then stops giving.
    if (t < 0) t = -rubber(-t, 14);
    else if (t > w.current) t = w.current + rubber(t - w.current, 14);
    target.current = t;
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setDragging(false);
    const v = velocity(d.samples); // px/ms
    // A flick coasts on for a moment; then it settles inside the frame.
    const coast = Math.abs(v) > 0.3 ? v * 120 : 0;
    vel.current = mode.current === "follow" ? v * 1000 : vel.current;
    goTo(target.current + coast);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const big = e.shiftKey || e.key === "PageUp" || e.key === "PageDown";
    const step = (big ? 10 : 2) / 100;
    const now = target.current;
    let to: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp" || e.key === "PageUp") to = now + step * w.current;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown" || e.key === "PageDown") to = now - step * w.current;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = w.current;
    if (to === null) return;
    e.preventDefault();
    goTo(to);
  };

  const hueText = readableOn(tone);

  return (
    <>
      <style>{css}</style>
      <div
        ref={frame}
        className="icx"
        data-dragging={dragging}
        style={{ "--tone": tone, "--on-tone": hueText } as CSSProperties}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="icx-layer">{after ?? <Landscape mode="paint" uid={uid} />}</div>
        <div className="icx-layer icx-before">{before ?? <Landscape mode="sketch" uid={uid} />}</div>

        <span className="icx-tag icx-tag-before" aria-hidden>
          {beforeLabel}
        </span>
        <span className="icx-tag icx-tag-after" aria-hidden>
          {afterLabel}
        </span>

        <div className="icx-line" aria-hidden />
        <div
          ref={handle}
          className="icx-handle"
          role="slider"
          tabIndex={0}
          aria-label={`${beforeLabel} and ${afterLabel} divider`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={clampPct(start)}
          aria-orientation="horizontal"
          onKeyDown={onKey}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </div>
      </div>
    </>
  );
}

/* ------------------------------------------------- the drawn pictures */

// One scene, drawn twice from the same shapes: a lake under mountains at
// dusk. "Before" is the line drawing with its colour notes; "after" is the
// graded render: a deep sky, a low sun, haze between the ranges, a still
// lake taking the light.
const C = { top: "#14213d", sky: "#4e6aa8", glow: "#f6b38a", sun: "#fff1d6", far: "#9aa6cf", range: "#3a4c7d", near: "#1a2440", lake: "#2c3d6b" };

const SHAPES = {
  far: "M0 150 L42 122 L78 138 L128 98 L176 140 L214 118 L262 146 L312 110 L360 132 V240 H0Z",
  range: "M0 166 L56 128 L96 150 L150 108 L206 156 L250 132 L302 160 L360 138 V240 H0Z",
  near: "M0 178 C40 170 70 160 104 166 C150 174 200 178 240 172 C290 164 330 170 360 166 V240 H0Z",
  snow: "M150 108 L138 120 L146 118 L152 124 L158 118 L164 120Z M312 110 L301 119 L308 118 L313 123 L318 118 L324 119Z",
  shore: "M0 186 C80 182 170 184 250 186 C300 187 340 185 360 184",
  ripples: "M40 204 H96 M150 212 H230 M260 198 H330 M84 224 H170 M228 230 H300",
  trees: "M30 182 l6 -20 l6 20Z M44 180 l7 -26 l7 26Z M300 180 l6 -19 l6 19Z M313 182 l7 -24 l7 24Z",
};

function Landscape({ mode, uid }: { mode: "sketch" | "paint"; uid: string }) {
  const id = (n: string) => `icx-${n}-${uid}`;
  if (mode === "paint") {
    return (
      <svg className="icx-art" viewBox="1.5 0.5 357 238" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <linearGradient id={id("sky")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.top} />
            <stop offset=".42" stopColor={C.sky} />
            <stop offset=".66" stopColor={C.glow} />
            <stop offset=".78" stopColor="#ffd9b8" />
          </linearGradient>
          <radialGradient id={id("sun")} cx="232" cy="128" r="90" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor={C.sun} />
            <stop offset=".12" stopColor={C.sun} stopOpacity=".95" />
            <stop offset=".35" stopColor={C.glow} stopOpacity=".45" />
            <stop offset="1" stopColor={C.glow} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("far")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.far} />
            <stop offset=".5" stopColor="#c7b9c9" />
          </linearGradient>
          <linearGradient id={id("range")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={C.range} />
            <stop offset=".6" stopColor="#2a375e" />
          </linearGradient>
          <linearGradient id={id("lake")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f2b892" />
            <stop offset=".25" stopColor="#7d7fa8" />
            <stop offset="1" stopColor={C.lake} />
          </linearGradient>
          <filter id={id("grain")} x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="4" />
            <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0" />
            <feComposite in2="SourceGraphic" operator="in" />
          </filter>
          <filter id={id("soft")} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <clipPath id={id("water")}>
            <rect x="0" y="185" width="360" height="60" />
          </clipPath>
        </defs>
        <rect width="360" height="240" fill={`url(#${id("sky")})`} />
        <circle cx="232" cy="128" r="90" fill={`url(#${id("sun")})`} />
        <path d={SHAPES.far} fill={`url(#${id("far")})`} opacity=".85" />
        <path d={SHAPES.range} fill={`url(#${id("range")})`} />
        <path d={SHAPES.snow} fill="#c9cfe6" opacity=".7" />
        <path d={SHAPES.near} fill={C.near} />
        <path d={SHAPES.trees} fill="#0e1428" />
        <g clipPath={`url(#${id("water")})`}>
          <rect y="184" width="360" height="60" fill={`url(#${id("lake")})`} />
          {/* the sun's path on the water */}
          <ellipse cx="232" cy="200" rx="16" ry="20" fill={C.sun} opacity=".55" filter={`url(#${id("soft")})`} />
          <path d={SHAPES.ripples} stroke="#ffe6cc" strokeOpacity=".22" strokeWidth="1" strokeLinecap="round" />
        </g>
        <rect width="360" height="240" filter={`url(#${id("grain")})`} opacity=".12" />
      </svg>
    );
  }
  const note = (x: number, y: number, lx: number, ly: number, hex: string) => (
    <g className="icx-note">
      <path d={`M${x} ${y} L${lx} ${ly}`} />
      <circle cx={x} cy={y} r="1.6" className="icx-dot" />
      <rect x={lx + 3} y={ly - 5} width="7" height="7" rx="2" fill={hex} stroke="none" />
      <text x={lx + 13} y={ly + 1.5}>
        {hex}
      </text>
    </g>
  );
  return (
    <svg className="icx-art icx-sketch" viewBox="1.5 0.5 357 238" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <pattern id={id("grid")} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M12 0H0V12" fill="none" stroke="#000" strokeOpacity=".05" strokeWidth=".8" />
        </pattern>
      </defs>
      <rect width="360" height="240" fill="#fbfbfb" />
      <rect width="360" height="240" fill={`url(#${id("grid")})`} />
      {/* construction lines */}
      <g className="icx-guide">
        <path d="M0 185 H360 M232 0 V240" />
        <circle cx="232" cy="128" r="44" />
      </g>
      <g className="icx-pencil">
        <circle cx="232" cy="128" r="16" />
        <path d={SHAPES.far} />
        <path d={SHAPES.range} />
        <path d={SHAPES.snow} />
        <path d={SHAPES.near} />
        <path d={SHAPES.trees} />
        <path d={SHAPES.shore} />
        <path d={SHAPES.ripples} />
      </g>
      {note(120, 44, 150, 24, C.top)}
      {note(220, 116, 250, 70, C.glow)}
      {note(128, 120, 96, 92, C.range)}
      {note(190, 216, 214, 226, C.lake)}
    </svg>
  );
}

/* ------------------------------------------------------------ helpers */

function rubber(d: number, c: number) {
  return c * (1 - 1 / (d / c + 1));
}

function velocity(s: [number, number][]) {
  if (s.length < 2) return 0;
  const [t0, x0] = s[0];
  const [t1, x1] = s[s.length - 1];
  const dt = t1 - t0;
  return dt > 0 && dt < 160 ? (x1 - x0) / dt : 0;
}

/** Ink on light handles, white on dark ones. */
function readableOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#17181a";
  const n = parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? "#17181a" : "#fff";
}

/* ------------------------------------------------------------------- idle
   When nobody is touching the block it plays itself: `tick(n)` runs every
   `every` ms. It stops the moment a pointer or the keyboard arrives, starts
   again `rest` ms after they leave, pauses off screen and never runs under
   reduced motion. `quiet` is true while it plays, so the demo makes no sound.
   Delete the hook and its call to make the block wait for a hand. */
function useIdle(
  ref: { current: HTMLElement | null },
  tick: (n: number) => void,
  every = 1800,
  quiet?: { current: boolean },
  rest = 2600,
) {
  const fn = useRef(tick);
  useEffect(() => {
    fn.current = tick;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let timer = 0;
    let wait = 0;
    let seen = false;
    let held = false;
    const stop = () => {
      clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      if (seen && !held)
        timer = window.setInterval(() => {
          if (quiet) quiet.current = true;
          fn.current(n++);
        }, every);
    };
    const take = () => {
      held = true;
      if (quiet) quiet.current = false;
      clearTimeout(wait);
      stop();
    };
    const leave = () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        held = false;
        start();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) start();
      else stop();
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("focusin", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      stop();
      clearTimeout(wait);
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("focusin", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
    };
  }, [ref, every, rest, quiet]);
}

const css = `
.icx {
  --x: 50%;
  position: relative;
  width: 360px;
  max-width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 16px;
  overflow: hidden;
  isolation: isolate;
  cursor: ew-resize;
  touch-action: pan-y;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  font-family: inherit;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .06),
    0 1px 2px rgb(0 0 0 / .05),
    0 14px 32px -18px rgb(0 0 0 / .28);
}
.icx-layer { position: absolute; inset: 0; }
.icx-layer > * { width: 100%; height: 100%; display: block; object-fit: cover; }
.icx-before { clip-path: inset(0 calc(100% - var(--x)) 0 0); }
.icx-art { pointer-events: none; }

.icx-pencil, .icx-guide, .icx-note path {
  fill: none;
  stroke: #17181a;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.icx-pencil { stroke-width: 1; stroke-opacity: .72; }
.icx-guide { stroke: #737270; stroke-width: .7; stroke-opacity: .5; stroke-dasharray: 2 4; }
.icx-note path { stroke-width: .7; stroke-opacity: .45; }
.icx-dot { fill: #17181a; }
.icx-note text {
  font: 500 8px/1 ui-monospace, "SF Mono", Menlo, monospace;
  fill: #17181a;
  fill-opacity: .6;
  letter-spacing: .02em;
}

.icx-tag {
  position: absolute;
  top: 10px;
  padding: 5px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  pointer-events: none;
  transition: opacity 200ms ease, transform 320ms cubic-bezier(.3, 1.4, .5, 1);
}
.icx-tag-before { left: 10px; background: #fff; color: #17181a; box-shadow: 0 0 0 1px rgb(0 0 0 / .08), 0 1px 2px rgb(0 0 0 / .05); }
.icx-tag-after {
  right: 10px;
  background: rgb(255 255 255 / .16);
  color: #fff;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .22);
  -webkit-backdrop-filter: blur(10px) saturate(1.4);
  backdrop-filter: blur(10px) saturate(1.4);
}
.icx[data-hide-before="true"] .icx-tag-before { opacity: 0; transform: translateX(-8px) scale(.92); transition-duration: 140ms; }
.icx[data-hide-after="true"] .icx-tag-after { opacity: 0; transform: translateX(8px) scale(.92); transition-duration: 140ms; }

.icx-line {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  margin-left: -1px;
  background: var(--tone);
  transform: translateX(var(--x));
  box-shadow: 0 0 0 .5px rgb(0 0 0 / .1), 0 0 10px rgb(0 0 0 / .14);
  pointer-events: none;
}
.icx-handle {
  position: absolute;
  top: 50%;
  left: 0;
  width: 36px;
  height: 36px;
  margin: -18px 0 0 -18px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: var(--tone);
  color: var(--on-tone);
  transform: translateX(var(--hx, var(--x))) scale(1);
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .08),
    0 2px 4px rgb(0 0 0 / .1),
    0 8px 18px -8px rgb(0 0 0 / .4);
  outline: none;
  cursor: grab;
  transition: scale 260ms cubic-bezier(.3, 1.5, .5, 1);
}
.icx-handle svg { width: 18px; height: 18px; transition: transform 320ms cubic-bezier(.3, 1.4, .5, 1); }
.icx[data-dragging="true"] { cursor: grabbing; }
.icx[data-dragging="true"] .icx-handle { cursor: grabbing; scale: .92; }
.icx[data-dragging="true"] .icx-handle svg { transform: scaleX(.78); }
.icx-handle:focus-visible { box-shadow: 0 0 0 3px var(--on-tone), 0 0 0 5px var(--tone), 0 8px 18px -8px rgb(0 0 0 / .4); }

@media (prefers-reduced-motion: reduce) {
  .icx-tag, .icx-handle, .icx-handle svg { transition-duration: 1ms; }
}
`;
