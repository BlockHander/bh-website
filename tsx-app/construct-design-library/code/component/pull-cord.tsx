"use client";
// Construct Design · pull-cord. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pull-cord

/**
 * PULL CORD
 *
 * A switch you pull. A lamp hangs in the dark with a cord beside it: take the
 * end and pull, the cord goes taut and stretches, and past the click the
 * light changes and the whole lamp dips on its cable. Let go and the cord
 * whips back and swings until it hangs still. The cord is a chain of ten
 * points under gravity, so it sways the way you moved it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. It is drawn
 * for a dark ground.
 *
 *   <PullCord label="Lights" defaultChecked idle={false} onChange={(on) => setTheme(on ? "light" : "dark")} />
 *
 * Props
 *   label           the switch's name, for screen readers        "Lights"
 *   onLabel         the caption while it is on ("" hides it)     "Lights on"
 *   offLabel        the caption while it is off                  "Lights off"
 *   checked         controlled value (leave out for uncontrolled)
 *   defaultChecked  starting value when uncontrolled             true
 *   onChange        called with the new value
 *   tone            the colour of the light                      "#ffd042"
 *   length          how long the cord is, px                     72
 *   sound           the click of the switch inside the lamp      true
 *   idle            gives its own cord a tug while nobody touches it (turn off in a product)  true
 *
 * Keyboard: Tab to it, Space or Enter gives the cord a tug. It is a real
 * button with role="switch". A tap anywhere on the lamp does the same.
 * Reduced motion: the light changes, the cord hangs still.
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
  onLabel?: string;
  offLabel?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  tone?: string;
  length?: number;
  sound?: boolean;
  idle?: boolean;
};

const P = 10; // points in the cord
const AX = 167; // where the cord leaves the lamp (in the 260 × 252 picture)
const AY = 108;
const GIVE = 16; // the cord follows your hand this far past its length, then it resists
const CLICK = 40; // pull this far past its length and the switch goes
const H = 1 / 120; // the cord is stepped 120 times a second

type Pt = { x: number; y: number; px: number; py: number };

export default function PullCord({
  label = "Lights",
  onLabel = "Lights on",
  offLabel = "Lights off",
  checked,
  defaultChecked = true,
  onChange,
  tone = "#ffd042",
  length = 72,
  sound = true,
  idle = true,
}: Props) {
  const blip = useBlip(sound);
  const quiet = useRef(false);
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const L = Math.max(40, Math.min(96, length));
  const root = useRef<HTMLButtonElement>(null);
  const lamp = useRef<SVGGElement>(null);
  const cable = useRef<SVGLineElement>(null);
  const cord = useRef<SVGPolylineElement>(null);
  const knob = useRef<SVGGElement>(null);
  const [held, setHeld] = useState(false);
  const [s] = useState(() => ({
    pts: [] as Pt[],
    L: 0,
    b: 0, // the lamp's dip on its cable, and its speed
    bv: 0,
    drag: false,
    hand: { x: 0, y: 0 }, // where the end of the cord is held
    off: { x: 0, y: 0 }, // from the pointer to the end of the cord, at the grab
    far: 0, // how far the hand is from the lamp
    fired: false, // one click per pull
    moved: false,
    tug: -1, // seconds into a tug it gives itself, or -1
  }));
  if (s.L !== L) {
    s.L = L;
    s.pts = Array.from({ length: P }, (_, i) => ({ x: AX, y: AY + (i / (P - 1)) * L, px: AX, py: AY + (i / (P - 1)) * L }));
  }
  const run = useRef(() => {});
  const live = useRef({ on, checked, onChange });
  useEffect(() => {
    live.current = { on, checked, onChange };
  });

  const flip = useCallback(() => {
    const l = live.current;
    const next = !l.on;
    live.current = { ...l, on: next };
    if (l.checked === undefined) setInner(next);
    if (!quiet.current) {
      l.onChange?.(next);
      blip({ f: 2700, noise: true, d: 0.02, g: 0.055 });
      blip({ f: next ? 330 : 240, to: next ? 250 : 170, d: 0.05, g: 0.045, at: 0.012 });
    }
    s.bv += 170; // the pull is felt by the whole lamp
  }, [blip, s]);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seg = L / (P - 1);
    const paint = () => {
      let d = "";
      for (const p of s.pts) d += `${p.x.toFixed(1)},${p.y.toFixed(1)} `;
      cord.current?.setAttribute("points", d);
      const e = s.pts[P - 1]!;
      knob.current?.setAttribute("transform", `translate(${e.x.toFixed(2)} ${e.y.toFixed(2)})`);
      lamp.current?.setAttribute("transform", `translate(0 ${s.b.toFixed(2)})`);
      cable.current?.setAttribute("y2", (56 + s.b).toFixed(2));
    };
    const tick = (now: number) => {
      const dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      let moving = 0;
      for (let n = Math.max(1, Math.round(dt / H)); n > 0; n--) {
        // the lamp on its cable: a stiff spring
        s.bv += (-520 * s.b - 16 * s.bv) * H;
        s.b += s.bv * H;
        const ay = AY + s.b;
        // a tug it gives itself: down past the click in 150ms, then let go
        let hand = s.drag ? s.hand : null;
        if (s.tug >= 0) {
          s.tug += H;
          const k = Math.min(1, s.tug / 0.15);
          hand = { x: AX + 2, y: ay + L + 26 * Math.sin((k * Math.PI) / 2) };
          if (k >= 1) (s.tug = -1), flip();
        }
        // Verlet: each point keeps going the way it was going, and falls
        const free = hand ? P - 1 : P;
        for (let i = 1; i < free; i++) {
          const p = s.pts[i]!;
          const vx = (p.x - p.px) * 0.985;
          const vy = (p.y - p.py) * 0.985;
          p.px = p.x;
          p.py = p.y;
          p.x += vx;
          p.y += vy + 2600 * H * H;
          moving += Math.abs(vx) + Math.abs(vy);
        }
        // …then the cord pulls every pair of neighbours back to one segment apart
        for (let it = 0; it < 12; it++) {
          const a = s.pts[0]!;
          a.x = AX;
          a.y = ay;
          if (hand) {
            const e = s.pts[P - 1]!;
            e.x = e.px = hand.x;
            e.y = e.py = hand.y;
          }
          for (let i = 0; i < P - 1; i++) {
            const p = s.pts[i]!;
            const q = s.pts[i + 1]!;
            const dx = q.x - p.x;
            const dy = q.y - p.y;
            const len = Math.hypot(dx, dy) || 0.001;
            const k = ((len - seg) / len) * 0.5;
            const pin = i === 0;
            const end = i === P - 2 && !!hand;
            if (!pin) (p.x += dx * k * (end ? 2 : 1)), (p.y += dy * k * (end ? 2 : 1));
            if (!end) (q.x -= dx * k * (pin ? 2 : 1)), (q.y -= dy * k * (pin ? 2 : 1));
          }
        }
      }
      if (calm && !s.drag) {
        s.pts.forEach((p, i) => ((p.x = p.px = AX), (p.y = p.py = AY + i * seg)));
        s.b = s.bv = 0;
        moving = 0;
      }
      // the switch: one click when the hand passes the mark
      if (s.drag && !s.fired && s.far > L + CLICK) (s.fired = true), flip();
      paint();
      const busy = s.drag || s.tug >= 0 || moving > 0.012 || Math.abs(s.b) > 0.03 || Math.abs(s.bv) > 0.6;
      raf = busy ? requestAnimationFrame(tick) : 0;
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
  }, [L, s, flip]);

  const tug = () => {
    if (s.tug >= 0 || s.drag) return;
    s.tug = 0;
    run.current();
  };
  const local = (e: { clientX: number; clientY: number }) => {
    const r = root.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * 260) / r.width, y: ((e.clientY - r.top) * 252) / r.height };
  };
  const reach = (m: { x: number; y: number }) => {
    // the end of the cord follows the hand, then gives only a third of the way
    const dx = m.x + s.off.x - AX;
    const dy = m.y + s.off.y - (AY + s.b);
    const d = Math.hypot(dx, dy) || 0.001;
    const r = d <= L + GIVE ? d : Math.min(L + 44, L + GIVE + (d - L - GIVE) * 0.34);
    s.far = d;
    s.hand = { x: AX + (dx / d) * r, y: AY + s.b + (dy / d) * r };
  };
  const drop = () => {
    if (!s.drag) return;
    s.drag = false;
    setHeld(false);
    if (!s.moved && !s.fired) tug(); // a tap on the cord is a tug too
    run.current();
  };

  useIdle(
    root,
    idle,
    1500,
    (n) => {
      if (n % 3 === 2) return; // off, back on, then a rest with the light on
      quiet.current = true;
      tug();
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
        role="switch"
        aria-checked={on}
        aria-label={label}
        className="plc"
        data-on={on}
        data-held={held}
        style={{ "--tone": tone } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          quiet.current = false;
          const m = local(e);
          const end = s.pts[P - 1]!;
          s.fired = false;
          s.moved = false;
          if (Math.hypot(m.x - end.x, m.y - end.y) > 30) return tug(); // on the lamp: just a tug
          s.tug = -1;
          s.drag = true;
          s.off = { x: end.x - m.x, y: end.y - m.y };
          reach(m);
          setHeld(true);
          run.current();
        }}
        onPointerMove={(e) => {
          if (!s.drag) return;
          if (Math.abs(e.movementX) + Math.abs(e.movementY) > 1) s.moved = true;
          reach(local(e));
        }}
        onPointerUp={drop}
        onPointerCancel={drop}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            quiet.current = false;
            tug();
          }
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span className="plc-beam" aria-hidden />
        <span className="plc-halo" aria-hidden />
        <svg className="plc-svg" viewBox="0 0 260 252" aria-hidden>
          <rect className="plc-metal" x="110" y="0" width="40" height="5" rx="2.5" />
          <line ref={cable} className="plc-cable" x1="130" y1="5" x2="130" y2="56" />
          <polyline ref={cord} className="plc-cord" />
          <g ref={knob} transform={`translate(${AX} ${AY + L})`}>
            <circle className="plc-hit" r="22" />
            <g className="plc-knob">
              <circle r="7" />
              <circle r="2.2" className="plc-eye" />
            </g>
          </g>
          <g ref={lamp}>
            <ellipse className="plc-under" cx="130" cy="107" rx="55" ry="6.5" />
            <circle className="plc-bulb" cx="130" cy="111" r="9" />
            <path className="plc-shade" d="M74 107C74 74 98 55 130 55s56 19 56 52z" />
            <path className="plc-sheen" d="M82 100c2-22 18-36 42-39-18 6-30 19-33 39z" />
          </g>
        </svg>
        {(onLabel || offLabel) && (
          <span className="plc-cap" key={on ? "y" : "n"}>
            {on ? onLabel : offLabel}
          </span>
        )}
      </button>
    </>
  );
}

const css = `
.plc {
  position: relative;
  display: block;
  width: 260px;
  height: 252px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 20px;
  background: none;
  font-family: inherit;
  cursor: pointer;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.plc:focus-visible { outline: 2px solid var(--tone); outline-offset: 6px; }
.plc[data-held="true"] { cursor: grabbing; }
.plc-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }

/* the light: a beam under the shade and a glow round the bulb */
.plc-beam, .plc-halo { position: absolute; pointer-events: none; opacity: 0; transition: opacity 140ms ease; }
.plc-beam {
  left: -40px;
  right: -40px;
  top: 106px;
  height: 180px;
  background: radial-gradient(62% 100% at 50% 0%, color-mix(in srgb, var(--tone) 42%, transparent), transparent 96%);
  clip-path: polygon(34% 0, 66% 0, 100% 100%, 0 100%);
  filter: blur(9px);
}
.plc-halo {
  left: 50%;
  top: 111px;
  width: 190px;
  height: 190px;
  margin: -95px 0 0 -95px;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--tone) 34%, transparent), transparent 66%);
}
.plc[data-on="true"] .plc-beam, .plc[data-on="true"] .plc-halo { opacity: 1; animation: plc-strike 460ms linear; }
@keyframes plc-strike { 0% { opacity: 0; } 10% { opacity: 1; } 22% { opacity: 0.3; } 38% { opacity: 1; } 52% { opacity: 0.72; } 100% { opacity: 1; } }

.plc-metal { fill: #3d3d40; }
.plc-cable { stroke: #48484b; stroke-width: 2; }
.plc-shade { fill: #5e5e62; transition: fill 200ms ease; }
.plc-sheen { fill: rgba(255, 255, 255, 0.14); transition: fill 200ms ease; }
.plc-under { fill: #262628; transition: fill 200ms ease; }
.plc-bulb { fill: #707074; transition: fill 120ms ease; }
.plc[data-on="true"] .plc-shade { fill: #ecebe6; }
.plc[data-on="true"] .plc-sheen { fill: rgba(255, 255, 255, 0.7); }
.plc[data-on="true"] .plc-under { fill: color-mix(in srgb, var(--tone) 55%, #fff); }
.plc[data-on="true"] .plc-bulb { fill: color-mix(in srgb, var(--tone) 30%, #fff); }

.plc-cord { fill: none; stroke: #8d8d8a; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
.plc-hit { fill: transparent; cursor: grab; }
.plc[data-held="true"] .plc-hit { cursor: grabbing; }
.plc-knob { fill: #dededa; transition: transform 240ms cubic-bezier(.3, 1.5, .5, 1); }
.plc[data-held="true"] .plc-knob { transform: scale(1.18); }
.plc-eye { fill: #141414; opacity: 0.55; }

.plc-cap {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  text-align: center;
  color: #8c8c90;
  animation: plc-in 300ms cubic-bezier(.3, 1.3, .5, 1);
}
.plc[data-on="true"] .plc-cap { color: #ecebe6; }
@keyframes plc-in { from { opacity: 0; transform: translateY(4px); } }

@media (prefers-reduced-motion: reduce) {
  .plc[data-on="true"] .plc-beam, .plc[data-on="true"] .plc-halo, .plc-cap { animation: none; }
  .plc-knob { transition: none; }
}
`;
