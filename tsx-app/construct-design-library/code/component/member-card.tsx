"use client";
// Construct Design · member-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=member-card

/**
 * MEMBER CARD
 *
 * A membership card made like a metal one: a fine brushed grain, a holographic
 * foil sheen and a small iridescent chip. It turns toward your pointer like a
 * real card under a lamp: it tilts in 3D, a soft light slides across its face,
 * the foil's colours (violet, sky, mint, coral) slide with the tilt and a thin
 * iridescent edge catches the light on the side that faces it. Let go and it
 * eases back with a small settle. Left alone, it drifts slowly through a
 * figure-eight so the light keeps moving.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <MemberCard name="Lena Fischer" tier="Pro" finish="black" />
 *
 * Props
 *   name      the member's name                         "Lena Fischer"
 *   tier      the plan, printed large                   "Pro"
 *   number    the member number, in mono                "0412 2873 0019"
 *   since     the small date, in mono                   "since 2026"
 *   label     the small label beside the blue dot       "Member"
 *   finish    "black" (brushed matte black), "white"
 *             (pearl) or "aurora" (deep violet to blue)  "black"
 *   glare     how strong the light and foil are, 0-100   50
 *   autoplay  drift on its own while nobody is touching
 *             it (only on screen, never with reduced
 *             motion; pauses the moment a pointer or
 *             focus arrives, resumes 1.5s after)         true
 *   sound     a soft metal tap when you press it, a tick per
 *             arrow-key tilt                                 true
 *
 * Keyboard: Tab to the card and the arrow keys tilt it; Escape or leaving
 * settles it. Touch: drag a finger across it. Reduced motion: it stays still
 * at its resting angle and the light follows the pointer without the tilt.
 */

import { useCallback, useEffect, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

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
  name?: string;
  tier?: string;
  number?: string;
  since?: string;
  label?: string;
  finish?: "black" | "white" | "aurora";
  glare?: number;
  autoplay?: boolean;
  sound?: boolean;
};

type Spring = { x: number; v: number; t: number };
type Key = "rx" | "ry" | "gx" | "gy" | "lift";

// The pose it rests in: a slight turn, so it reads as an object even when still.
const REST = { rx: 6, ry: -10 };
const MAX = { rx: 12, ry: 16 };
// One loop of the figure-eight, in seconds.
const LOOP = 8;

/** Where the light sits for a given tilt: on the side turned toward you. */
const lightFor = (rx: number, ry: number) => ({
  gx: 50 + (ry / MAX.ry) * 48,
  gy: 50 - (rx / MAX.rx) * 48,
});

export default function MemberCard({
  name = "Lena Fischer",
  tier = "Pro",
  number = "0412 2873 0019",
  since = "since 2026",
  label = "Member",
  finish = "black",
  glare = 50,
  autoplay = true,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const restLight = lightFor(REST.rx, REST.ry);
  const s = useRef<Record<Key, Spring>>({
    rx: { x: REST.rx, v: 0, t: REST.rx },
    ry: { x: REST.ry, v: 0, t: REST.ry },
    gx: { x: restLight.gx, v: 0, t: restLight.gx },
    gy: { x: restLight.gy, v: 0, t: restLight.gy },
    lift: { x: 0, v: 0, t: 0 },
  });
  const frame = useRef(0);
  const last = useRef(0);
  const still = useRef(false);

  // Autoplay state. All local refs, so two cards on one page never share it.
  const auto = useRef(autoplay);
  const seen = useRef(false);
  const hover = useRef(false);
  const focus = useRef(false);
  const resume = useRef(0);
  const away = useRef(false); // true until 1.5s after the pointer/focus leaves
  const phase = useRef(0);
  const amp = useRef(0);

  const demoing = () => auto.current && seen.current && !still.current && !hover.current && !focus.current && !away.current;

  const paint = () => {
    const el = root.current;
    if (!el) return;
    const { rx, ry, gx, gy, lift } = s.current;
    el.style.setProperty("--mc-rx", `${rx.x.toFixed(2)}deg`);
    el.style.setProperty("--mc-ry", `${ry.x.toFixed(2)}deg`);
    el.style.setProperty("--mc-gx", `${gx.x.toFixed(1)}%`);
    el.style.setProperty("--mc-gy", `${gy.x.toFixed(1)}%`);
    el.style.setProperty("--mc-lift", lift.x.toFixed(3));
    // Unitless copies for the shadow's offset (degrees can't become pixels in calc).
    el.style.setProperty("--mc-tx", rx.x.toFixed(2));
    el.style.setProperty("--mc-ty", ry.x.toFixed(2));
  };

  const tick = (now: number) => {
    let dt = Math.min(0.05, (now - last.current) / 1000);
    last.current = now;
    const all = s.current;
    const demo = demoing();

    if (demo) {
      // Ease the figure-eight in from the resting pose, so taking over and
      // handing back never jumps: the springs only ever chase a moving target.
      amp.current = Math.min(1, amp.current + dt / 1.6);
      phase.current += dt;
      const a = amp.current * amp.current * (3 - 2 * amp.current);
      const w = (phase.current / LOOP) * Math.PI * 2;
      const rx = REST.rx * (1 - a) + Math.sin(w * 2) * 7 * a;
      const ry = REST.ry * (1 - a) + Math.sin(w) * 13 * a;
      const l = lightFor(rx, ry);
      all.rx.t = rx;
      all.ry.t = ry;
      all.gx.t = l.gx;
      all.gy.t = l.gy;
      all.lift.t = 0.35 * a;
    } else {
      amp.current = 0;
    }

    while (dt > 0) {
      const h = Math.min(dt, 1 / 240);
      dt -= h;
      // Tilt: a little underdamped, so it settles with a hint of overshoot.
      // Light: critically damped, light shouldn't wobble.
      for (const [p, k, c] of [
        [all.rx, 120, 15],
        [all.ry, 120, 15],
        [all.gx, 140, 24],
        [all.gy, 140, 24],
        [all.lift, 160, 24],
      ] as [Spring, number, number][]) {
        p.v += (k * (p.t - p.x) - c * p.v) * h;
        p.x += p.v * h;
      }
    }
    paint();
    const moving = Object.values(all).some((p) => Math.abs(p.v) > 0.01 || Math.abs(p.t - p.x) > 0.01);
    frame.current = demo || moving ? requestAnimationFrame(tick) : 0;
  };

  const kick = () => {
    if (frame.current) return;
    last.current = performance.now();
    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    auto.current = autoplay;
    kick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    still.current = m.matches;
    const on = () => {
      still.current = m.matches;
      kick();
    };
    m.addEventListener("change", on);
    const io = new IntersectionObserver(([e]) => {
      seen.current = e.isIntersecting;
      kick();
    });
    if (root.current) io.observe(root.current);
    return () => {
      m.removeEventListener("change", on);
      io.disconnect();
      clearTimeout(resume.current);
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Someone arrived: stop the demo at once (the springs carry it from where it is). */
  const engage = () => {
    clearTimeout(resume.current);
    away.current = true;
  };
  /** Everyone left: rest, then pick the demo back up after 1.5s. */
  const release = () => {
    clearTimeout(resume.current);
    if (hover.current || focus.current) return;
    resume.current = window.setTimeout(() => {
      away.current = false;
      kick();
    }, 1500);
  };

  /** Point the card at (nx, ny), each from -1 to 1 across its face. */
  const point = (nx: number, ny: number) => {
    const { rx, ry, gx, gy, lift } = s.current;
    nx = Math.max(-1, Math.min(1, nx));
    ny = Math.max(-1, Math.min(1, ny));
    rx.t = still.current ? REST.rx : -ny * MAX.rx;
    ry.t = still.current ? REST.ry : nx * MAX.ry;
    gx.t = 50 + nx * 48;
    gy.t = 50 + ny * 48;
    lift.t = 1;
    kick();
  };

  const aim = (e: ReactPointerEvent) => {
    const r = card.current?.getBoundingClientRect();
    if (!r) return;
    point(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  };

  const rest = () => {
    const { rx, ry, gx, gy, lift } = s.current;
    rx.t = REST.rx;
    ry.t = REST.ry;
    gx.t = restLight.gx;
    gy.t = restLight.gy;
    lift.t = 0;
    kick();
  };

  // Keyboard: arrows move an imaginary pointer across the card.
  const keyAim = useRef({ x: 0, y: 0 });
  const g = Math.max(0, Math.min(100, glare)) / 100;

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="mc"
        data-finish={finish === "white" || finish === "aurora" ? finish : "black"}
        style={
          {
            "--mc-glare": g,
            "--mc-rx": `${REST.rx}deg`,
            "--mc-ry": `${REST.ry}deg`,
            "--mc-gx": `${restLight.gx}%`,
            "--mc-gy": `${restLight.gy}%`,
          } as CSSProperties
        }
        onPointerEnter={() => {
          hover.current = true;
          engage();
        }}
        onPointerLeave={() => {
          hover.current = false;
          rest();
          release();
        }}
        onPointerMove={(e) => {
          if (e.pointerType === "touch" && e.buttons === 0) return;
          aim(e);
        }}
        onPointerDown={(e) => {
          // a soft tap on metal: a bright click with a short ring under it
          blip({ f: 4200, noise: true, d: 0.012, g: 0.03 });
          blip({ f: 2350, to: 2300, d: 0.055, g: 0.018, type: "sine" });
          if (e.pointerType === "touch") aim(e);
        }}
        onPointerUp={(e) => e.pointerType === "touch" && rest()}
        onPointerCancel={rest}
        onFocus={() => {
          focus.current = true;
          engage();
        }}
        onBlur={(e) => {
          if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
          focus.current = false;
          release();
        }}
      >
        <span className="mc-shadow" aria-hidden />
        <div
          ref={card}
          className="mc-card"
          tabIndex={0}
          role="group"
          aria-roledescription="membership card"
          aria-label={`${tier} ${label.toLowerCase()} card. ${name}, number ${number}, ${since}.`}
          onFocus={(e) => {
            if (!e.currentTarget.matches(":focus-visible")) return;
            keyAim.current = { x: 0.5, y: -0.4 };
            point(0.5, -0.4);
          }}
          onBlur={rest}
          onKeyDown={(e) => {
            const step = 0.25;
            const k = keyAim.current;
            if (e.key === "ArrowLeft") k.x = Math.max(-1, k.x - step);
            else if (e.key === "ArrowRight") k.x = Math.min(1, k.x + step);
            else if (e.key === "ArrowUp") k.y = Math.max(-1, k.y - step);
            else if (e.key === "ArrowDown") k.y = Math.min(1, k.y + step);
            else if (e.key === "Escape") {
              rest();
              return;
            } else return;
            e.preventDefault();
            blip({ f: 1500 + k.x * 300 - k.y * 200, d: 0.014, g: 0.02, type: "triangle" });
            point(k.x, k.y);
          }}
        >
          {/* Material, foil and light all sit under the type, so the words stay crisp. */}
          <span className="mc-tex" aria-hidden />
          <span className="mc-foil" aria-hidden />
          <span className="mc-glare" aria-hidden />
          <span className="mc-words" aria-hidden>
            <span className="mc-top">
              <span className="mc-label">
                <i className="mc-dot" />
                {label}
              </span>
              <span className="mc-chip">
                <svg width="34" height="26" viewBox="0 0 34 26" fill="none">
                  <rect x="10.5" y="6.5" width="13" height="13" rx="3" />
                  <path d="M0 9.5h10.5M0 16.5h10.5M23.5 9.5H34M23.5 16.5H34M17 0v6.5M17 19.5V26" />
                </svg>
              </span>
            </span>
            <span className="mc-tier">{tier}</span>
            <span className="mc-name">{name}</span>
            <span className="mc-foot">
              <span>{number}</span>
              <span>{since}</span>
            </span>
          </span>
          <span className="mc-edge" aria-hidden />
        </div>
      </div>
    </>
  );
}


/**
 * The material: SVG noise drawn once by the browser as a tiny background tile.
 * `fx fy` are the noise frequencies (equal = grain, long in x = brushed),
 * `rgb` the speck colour; its alpha is cut from the noise itself.
 */
const noise = (w: number, h: number, fx: number, fy: number, rgb: string, gain = 1.6, cut = -0.62) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='${fx} ${fy}' numOctaves='2' seed='7' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 ${rgb} 0 0 0 0 ${rgb} 0 0 0 0 ${rgb} ${gain} 0 0 0 ${cut}'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`,
  )}")`;

const GRAIN_LIGHT = noise(140, 140, 0.95, 0.95, "1");
const GRAIN_DARK = noise(140, 140, 0.95, 0.95, "0");
const BRUSH_LIGHT = noise(360, 120, 0.0035, 1.2, "1", 0.9, -0.38);
const BRUSH_DARK = noise(360, 120, 0.0035, 1.2, "0", 0.9, -0.38);

/* The shared palette: violet, sky, mint, amber, coral, around the house blue. */
const FOIL =
  "#7b5cff 0%, #4cc2ff 16%, #2ecf8f 30%, #ffb020 42%, #ff4f7b 54%, #7b5cff 68%, #4cc2ff 84%, #2ecf8f 100%";
/* The card's foil is one soft band of it, clear on both sides, so it sweeps. */
const BAND =
  "rgba(123,92,255,0) 20%, #7b5cff 31%, #4cc2ff 40%, #2ecf8f 48%, #ff4f7b 59%, rgba(255,79,123,0) 71%";

const css = `
.mc {
  --mc-bg: radial-gradient(130% 120% at 0% 0%, #1d1d21 0%, #111113 55%, #0b0b0c 100%);
  --mc-fg: #ffffff;
  --mc-dim: rgba(255, 255, 255, 0.52);
  --mc-blue: #2f6bff;
  --mc-dot: #2f6bff;
  --mc-spec: 255, 255, 255;
  --mc-spec-k: 0.2;
  --mc-grain: ${GRAIN_LIGHT};
  --mc-brush: ${BRUSH_LIGHT};
  --mc-tex-k: 0.2;
  --mc-foil-k: 0.42;
  --mc-foil-blend: screen;
  --mc-edge-base: rgba(255, 255, 255, 0.08);
  --mc-edge-hi: rgba(255, 255, 255, 0.6);
  --mc-edge-k: 1;
  --mc-shade: 0, 0, 0;
  --mc-shade-k: 0.34;
  --mc-rx: 6deg; --mc-ry: -10deg; --mc-gx: 20%; --mc-gy: 25%; --mc-lift: 0;
  --mc-tx: 6; --mc-ty: -10;
  position: relative;
  display: grid;
  place-items: center;
  padding: 40px 30px;
  perspective: 1000px;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
}
.mc[data-finish="white"] {
  --mc-bg: radial-gradient(130% 120% at 0% 0%, #ffffff 0%, #f5f5f5 55%, #eaeaea 100%);
  --mc-fg: #111111;
  --mc-dim: #858585;
  --mc-grain: ${GRAIN_DARK};
  --mc-brush: ${BRUSH_DARK};
  --mc-tex-k: 0.14;
  --mc-foil-k: 0.2;
  --mc-foil-blend: multiply;
  --mc-edge-base: rgba(17, 17, 17, 0.07);
  --mc-edge-hi: rgba(255, 255, 255, 1);
  --mc-edge-k: 0.72;
  --mc-shade-k: 0.14;
}
.mc[data-finish="aurora"] {
  --mc-bg:
    radial-gradient(90% 110% at 100% 100%, rgba(76, 194, 255, 0.42) 0%, rgba(76, 194, 255, 0) 60%),
    radial-gradient(70% 90% at 92% 0%, rgba(255, 79, 123, 0.3) 0%, rgba(255, 79, 123, 0) 60%),
    linear-gradient(135deg, #170f45 0%, #2a1c8f 42%, #3d3df5 100%);
  --mc-dim: rgba(255, 255, 255, 0.62);
  --mc-dot: #2ecf8f;
  --mc-tex-k: 0.2;
  --mc-foil-k: 0.55;
  --mc-edge-base: rgba(255, 255, 255, 0.14);
  --mc-edge-k: 0.85;
  --mc-shade: 34, 22, 140;
  --mc-shade-k: 0.38;
}

/* The shadow on the table: slides opposite the tilt and softens as the card lifts. */
.mc-shadow {
  position: absolute; left: 50%; top: 50%;
  width: 300px; height: 176px;
  margin: -88px 0 0 -150px;
  border-radius: 28px;
  background: rgb(var(--mc-shade));
  opacity: calc(var(--mc-shade-k) - var(--mc-lift) * 0.06);
  filter: blur(calc(18px + var(--mc-lift) * 8px));
  transform:
    translate(calc(var(--mc-ty) * -1px), calc(var(--mc-tx) * 1px + 20px + var(--mc-lift) * 8px))
    scale(calc(0.94 + var(--mc-lift) * 0.03));
  pointer-events: none;
}

.mc-card {
  position: relative;
  width: 340px;
  max-width: calc(100vw - 48px);
  aspect-ratio: 340 / 214;
  border-radius: 20px;
  background: var(--mc-bg);
  color: var(--mc-fg);
  isolation: isolate;
  transform: rotateX(var(--mc-rx)) rotateY(var(--mc-ry)) translateZ(calc(var(--mc-lift) * 10px));
  box-shadow:
    0 1px 1px rgba(var(--mc-shade), 0.06),
    0 2px 6px rgba(var(--mc-shade), 0.06);
  outline: none;
  cursor: default;
  -webkit-tap-highlight-color: transparent;
}
.mc-card:focus-visible { outline: 2px solid var(--mc-blue); outline-offset: 5px; }
.mc[data-finish="aurora"] .mc-card:focus-visible { outline-color: #7b5cff; }

/* Material: fine grain over long brushed strokes, like bead-blasted titanium. */
.mc-tex {
  position: absolute; inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background-image: var(--mc-grain), var(--mc-brush);
  background-size: 140px 140px, 360px 120px;
  opacity: var(--mc-tex-k);
}

/* Holographic foil: one long band of the palette, slid by the light (so by the
   tilt), strongest where the light falls and fading off across the card. */
.mc-foil {
  position: absolute; inset: 0;
  border-radius: inherit;
  pointer-events: none;
  background: linear-gradient(115deg, ${BAND});
  background-size: 260% 100%;
  background-position: calc(100% - var(--mc-gx)) 0;
  mix-blend-mode: var(--mc-foil-blend);
  opacity: calc(var(--mc-foil-k) * (0.45 + var(--mc-glare) * 1.1) * (0.85 + var(--mc-lift) * 0.15));
  -webkit-mask: radial-gradient(85% 120% at var(--mc-gx) var(--mc-gy), #000 0%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0.12) 100%);
  mask: radial-gradient(85% 120% at var(--mc-gx) var(--mc-gy), #000 0%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0.12) 100%);
}

.mc-words {
  position: absolute; inset: 0;
  padding: 20px 22px 19px;
  display: grid;
  grid-template-rows: auto auto 1fr auto auto;
  pointer-events: none;
}
.mc-top { display: flex; justify-content: space-between; align-items: center; height: 16px; }
.mc-label {
  display: inline-flex; align-items: center; gap: 8px;
  font-size: 12.5px; font-weight: 450; letter-spacing: -0.005em;
  color: var(--mc-dim);
}
.mc-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--mc-dot);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--mc-dot) 22%, transparent);
}

/* The chip: warm metal under the same foil, so it flashes colour as the card turns. */
.mc-chip {
  position: relative;
  width: 34px; height: 26px;
  margin-top: 8px;
  border-radius: 6px;
  background:
    linear-gradient(118deg, ${FOIL}) calc(100% - var(--mc-gx)) 0 / 420% 100%,
    linear-gradient(155deg, #f1eee8 0%, #b9b4aa 48%, #ddd8cf 100%);
  background-blend-mode: soft-light, normal;
  box-shadow:
    inset 0 0 0 0.5px rgba(0, 0, 0, 0.35),
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    0 1px 2px rgba(0, 0, 0, 0.3);
}
.mc[data-finish="white"] .mc-chip { box-shadow: inset 0 0 0 0.5px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 1px 1px rgba(0, 0, 0, 0.12); }
.mc-chip svg { position: absolute; inset: 0; display: block; }
.mc-chip rect, .mc-chip path { stroke: rgba(40, 32, 20, 0.34); stroke-width: 0.75; }

.mc-tier {
  margin-top: 12px;
  font-size: 46px; font-weight: 400; line-height: 1;
  letter-spacing: -0.045em;
  margin-left: -2px;
}
.mc-name {
  grid-row: 4;
  font-size: 15px; font-weight: 500; letter-spacing: -0.01em;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.mc-foot {
  grid-row: 5;
  margin-top: 7px;
  display: flex; justify-content: space-between; gap: 12px;
  font: 400 11px/1.2 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
  color: var(--mc-dim);
  white-space: nowrap;
}

/* The light: one soft specular spot that rides on --mc-gx/--mc-gy. */
.mc-glare {
  position: absolute; inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: calc(var(--mc-glare) * (0.75 + var(--mc-lift) * 0.25));
  background: radial-gradient(
    75% 95% at var(--mc-gx) var(--mc-gy),
    rgba(var(--mc-spec), var(--mc-spec-k)),
    rgba(var(--mc-spec), calc(var(--mc-spec-k) * 0.35)) 38%,
    rgba(var(--mc-spec), 0) 72%
  );
}
/* On the light finish a white spot can't show, so the far side dims instead. */
.mc[data-finish="white"] .mc-glare {
  background: radial-gradient(
    120% 150% at var(--mc-gx) var(--mc-gy),
    rgba(255, 255, 255, 0.85),
    rgba(255, 255, 255, 0) 45%,
    rgba(17, 17, 17, 0.07) 100%
  );
}

/* The edge: a 1px iridescent ring that turns with the card, brightest on the
   side the light is on (masked to the border). */
.mc-edge {
  position: absolute; inset: 0;
  border-radius: inherit;
  padding: 1px;
  pointer-events: none;
  background:
    radial-gradient(60% 80% at var(--mc-gx) var(--mc-gy), var(--mc-edge-hi), transparent 70%),
    conic-gradient(
      from calc(var(--mc-ty) * 9deg + 210deg),
      rgba(123, 92, 255, 0.95), rgba(76, 194, 255, 0.9), rgba(46, 207, 143, 0.8),
      rgba(255, 176, 32, 0.75), rgba(255, 79, 123, 0.85), rgba(123, 92, 255, 0.95)
    ),
    linear-gradient(var(--mc-edge-base), var(--mc-edge-base));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
  opacity: calc(var(--mc-edge-k) * (0.4 + var(--mc-glare) * 0.6));
}

@media (prefers-reduced-motion: reduce) {
  .mc-card { transform: rotateX(6deg) rotateY(-10deg); }
  .mc-shadow { transform: translate(10px, 26px) scale(0.94); }
}
`;
