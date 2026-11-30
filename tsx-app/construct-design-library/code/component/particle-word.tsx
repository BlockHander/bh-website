"use client";
// Construct Design · particle-word. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=particle-word

/**
 * PARTICLE WORD
 *
 * A word built from a few hundred particles. Run the pointer through it and
 * the particles part around it, then spring back home with a little
 * overshoot; click (or tap) and the whole word blows apart from that spot,
 * hangs for a beat and pulls itself back together. Particles glow hotter
 * the faster they move. Change the word and the particles you have fly over
 * to spell the new one.
 *
 * The word is drawn once into an offscreen canvas in your own font, and the
 * filled pixels become the particles' homes, so any word, number or short
 * name works.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ParticleWord word="Hello" tone="#d4ff3a" />
 *
 * Props
 *   word    what the particles spell (keep it short)     "Hello"
 *   tone    the particle colour                          "#d4ff3a"
 *   label   what a screen reader hears                   "Hello, made of particles."
 *   sound   a soft low poof when it blows apart, a faint rise
 *           as it pulls back together                    true
 *   words   what else it spells while nobody's there     ["Hola", "Ciao", "Salut"]
 *   autoplay  blows itself apart and re-forms as the
 *           next word, on a loop, while idle             true
 *
 * Autoplay: only while it's on screen, the pointer is away and it has no
 * focus. Every few seconds the word bursts (silently) and its particles
 * pull together as the next one of [word, ...words]. It stops the moment you
 * arrive and the word that is up stays. Pass autoplay={false} (or words={[]})
 * for a word that waits for you.
 *
 * Drawn on a canvas at the screen's pixel density (up to 2x). The loop runs
 * only while the word is on screen, the tab is visible and something is
 * still moving; it sleeps once every particle is home.
 *
 * Keyboard: Tab to it, Enter or Space blows the word apart from its centre.
 * Reduced motion: the word stands still, made of particles, and nothing
 * flies; a new word appears in place.
 */

import { useCallback, useEffect, useRef, type CSSProperties } from "react";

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
  word?: string;
  tone?: string;
  label?: string;
  sound?: boolean;
  words?: string[];
  autoplay?: boolean;
};

const WORDS = ["Hola", "Ciao", "Salut"];

type Particle = {
  x: number; y: number; // where it is
  vx: number; vy: number; // how fast it is going, px/s
  hx: number; hy: number; // its home in the word
  k: number; // its own spring stiffness, so the word reassembles with texture
  r: number; // its radius
  seed: number; // a fixed 0…1 per particle
};

export default function ParticleWord({ word = "Hello", tone = "#d4ff3a", label, sound = true, words = WORDS, autoplay = true }: Props) {
  const blip = useBlip(sound);
  // The poof, then (as the springs take hold again, ~0.55s later) a faint rise.
  const poof = () => {
    blip({ f: 600, noise: true, d: 0.06, g: 0.05 });
    blip({ f: 180, to: 90, d: 0.06, g: 0.05 });
    blip({ f: 340, to: 520, d: 0.06, g: 0.016, type: "triangle", at: 0.55 });
  };
  const box = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  // Read by the loop without restarting it.
  const opts = useRef({ word, tone, words, autoplay });
  opts.current = { word, tone, words, autoplay };
  const shown = useRef(word); // the word that is up right now (the autoplay changes it)
  const api = useRef({
    resample: () => {},
    redraw: () => {},
    burst: (_x: number, _y: number) => {},
    aim: (_x: number, _y: number) => {},
    away: () => {},
    idle: () => {},
  });

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    let alive = true;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let clock = 0;
    let visible = true;
    let ps: Particle[] = [];
    let px = 0;
    let py = 0;
    let pointer = false;
    let boom = -10; // clock time of the last burst
    let R = 70; // the pointer's reach
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = motion.matches;
    const off = document.createElement("canvas");

    /* ----------------------------------------------------- the word → homes */
    const sample = () => {
      const W = Math.round(w);
      const H = Math.round(h);
      if (W < 4 || H < 4) return;
      off.width = W;
      off.height = H;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      const text = shown.current.trim() || " ";
      const family = getComputedStyle(el).fontFamily || "sans-serif";
      // Size the word to fill the box, whatever its length.
      o.font = `800 100px ${family}`;
      const probe = o.measureText(text);
      const tall = (probe.actualBoundingBoxAscent + probe.actualBoundingBoxDescent) || 72;
      const size = Math.min((100 * W * 0.84) / Math.max(1, probe.width), (100 * H * 0.56) / tall);
      o.clearRect(0, 0, W, H);
      o.font = `800 ${size}px ${family}`;
      o.textAlign = "center";
      o.textBaseline = "alphabetic";
      const m = o.measureText(text);
      o.fillStyle = "#000";
      o.fillText(text, W / 2, H / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
      const data = o.getImageData(0, 0, W, H).data;
      // How much ink there is decides the spacing: about 700 particles.
      let ink = 0;
      for (let i = 3; i < data.length; i += 16) if (data[i] > 128) ink += 4;
      const step = Math.max(3.2, Math.min(9, Math.sqrt(ink / 700)));
      const homes: [number, number][] = [];
      // Rows offset by half a step: a honeycomb packs tighter than a grid.
      for (let row = 0, y = step / 2; y < H; y += step * 0.88, row++) {
        for (let x = (row % 2 ? step : step / 2); x < W; x += step) {
          const ix = Math.round(x);
          const iy = Math.round(y);
          if (data[(iy * W + ix) * 4 + 3] > 128) homes.push([x, y]);
        }
      }
      // Morph from the old word: both sides sorted left to right, so each
      // particle travels the short way across.
      const old = ps.slice().sort((a, b) => a.hx - b.hx);
      homes.sort((a, b) => a[0] - b[0]);
      ps = homes.map(([hx, hy], i) => {
        const seed = hash(i * 1.37, hx * 0.11 + hy * 0.07);
        const from = old.length ? old[Math.floor((i * old.length) / homes.length)] : null;
        return {
          x: from && !still ? from.x : hx,
          y: from && !still ? from.y : hy,
          vx: from && !still ? from.vx : 0,
          vy: from && !still ? from.vy : 0,
          hx,
          hy,
          k: 150 + seed * 110,
          r: step * (0.3 + hash(seed * 91, 3.3) * 0.12),
          seed,
        };
      });
      R = Math.max(46, Math.min(96, Math.min(w, h) * 0.2));
    };

    /* ------------------------------------------------------------- colours */
    const shades = () => {
      const rgb = hexRgb(opts.current.tone);
      if (!rgb) return [opts.current.tone, opts.current.tone, "#ffffff"];
      const mix = (t: number) => `rgb(${rgb.map((c) => Math.round(c + (255 - c) * t)).join(",")})`;
      return [opts.current.tone, mix(0.45), mix(0.85)];
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const fills = shades();
      const fade = 28; // particles fade near the edge, so nothing is cut off hard
      // Three passes by speed (rest, moving, fast), one path each.
      for (let pass = 0; pass < 3; pass++) {
        ctx.fillStyle = fills[pass];
        for (const p of ps) {
          const v = Math.abs(p.vx) + Math.abs(p.vy);
          const band = v < 90 ? 0 : v < 420 ? 1 : 2;
          if (band !== pass) continue;
          const edge = Math.min(p.x, p.y, w - p.x, h - p.y);
          if (edge <= 0) continue;
          ctx.globalAlpha = (0.78 + p.seed * 0.22) * Math.min(1, edge / fade);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r > 0 ? p.r : 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    /* ------------------------------------------------------------- physics */
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(1 / 30, (now - last) / 1000);
      last = now;
      clock += dt;
      // After a burst the springs let go, then come back over ~0.7s.
      const since = clock - boom;
      let grip = since < 0.3 ? 0 : Math.min(1, (since - 0.3) / 0.7);
      grip = grip * grip * (3 - 2 * grip);
      let moving = pointer;
      for (const p of ps) {
        const k = p.k * (0.015 + 0.985 * grip);
        const damp = 2.4 + (2 * 0.4 * Math.sqrt(p.k) - 2.4) * grip; // ζ ≈ 0.4: a small overshoot
        let ax = (p.hx - p.x) * k - p.vx * damp;
        let ay = (p.hy - p.y) * k - p.vy * damp;
        if (pointer) {
          const dx = p.x - px;
          const dy = p.y - py;
          const d = Math.hypot(dx, dy);
          if (d < R && d > 0.01) {
            const f = (1 - d / R) ** 2 * 16000;
            ax += (dx / d) * f;
            ay += (dy / d) * f;
          }
        }
        p.vx += ax * dt;
        p.vy += ay * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (!moving && (Math.abs(p.vx) + Math.abs(p.vy) > 1 || Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy) > 0.2)) moving = true;
      }
      draw();
      if (moving && alive) raf = requestAnimationFrame(frame);
      else for (const p of ps) ((p.x = p.hx), (p.y = p.hy), (p.vx = 0), (p.vy = 0));
    };

    // Wake the loop if it can run; otherwise just paint.
    const wake = () => {
      const run = visible && !document.hidden && !still;
      if (run && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!run) {
        cancelAnimationFrame(raf);
        raf = 0;
        for (const p of ps) ((p.x = p.hx), (p.y = p.hy), (p.vx = 0), (p.vy = 0));
        draw();
      }
    };

    api.current = {
      resample: () => {
        sample();
        wake();
        if (!raf) draw();
      },
      redraw: () => {
        if (!raf) draw();
      },
      burst: (bx, by) => {
        if (still) return;
        boom = clock;
        for (const p of ps) {
          const dx = p.x - bx;
          const dy = p.y - by;
          const d = Math.hypot(dx, dy) || 1;
          // Outward, with a little spin so it isn't a perfect ring.
          const turn = (p.seed - 0.5) * 0.9;
          const ux = dx / d;
          const uy = dy / d;
          const speed = (240 + p.seed * 520) * (0.55 + 0.45 * Math.exp(-d / 240));
          p.vx += (ux * Math.cos(turn) - uy * Math.sin(turn)) * speed;
          p.vy += (uy * Math.cos(turn) + ux * Math.sin(turn)) * speed - 60;
        }
        wake();
      },
      aim: (x, y) => {
        px = x;
        py = y;
        pointer = !still;
        wake();
      },
      away: () => {
        pointer = false;
      },
      idle: () => plan(1400),
    };

    /* ------------------------------------------------------------ autoplay
       While nobody's there: burst from a spot that moves about, and a beat
       later give the flying particles the next word as their home. */
    let over = false;
    let focused = false;
    let idleT = 0;
    let turn = 0;
    const plan = (ms: number) => {
      clearTimeout(idleT);
      if (!opts.current.autoplay || still || !visible || over || focused || document.hidden) return;
      idleT = window.setTimeout(play, ms);
    };
    const play = () => {
      const list = [opts.current.word, ...opts.current.words].filter((t) => t.trim());
      if (list.length < 2) return;
      turn = (turn + 1) % list.length;
      api.current.burst(w * (0.28 + 0.44 * hash(turn, 1.7)), h * (0.4 + 0.2 * hash(turn, 4.1)));
      idleT = window.setTimeout(() => {
        shown.current = list[turn];
        sample();
        wake();
        plan(3000);
      }, 240);
    };
    const onEnter = () => ((over = true), clearTimeout(idleT));
    const onLeave = () => ((over = false), plan(1800));
    const onFocus = () => ((focused = true), clearTimeout(idleT));
    const onBlur = () => ((focused = false), plan(1800));
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focus", onFocus);
    el.addEventListener("blur", onBlur);

    const resize = () => {
      const r = el.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      cv.width = Math.max(1, Math.round(w * dpr));
      cv.height = Math.max(1, Math.round(h * dpr));
      const first = !ps.length;
      sample();
      if (first) for (const p of ps) ((p.x = p.hx), (p.y = p.hy));
      if (!raf) draw();
      wake();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
      plan(1400);
    });
    io.observe(el);
    const onMotion = () => {
      still = motion.matches;
      pointer = false;
      wake();
      plan(1400);
    };
    motion.addEventListener("change", onMotion);
    document.addEventListener("visibilitychange", wake);
    // The site's font may arrive after the first paint: sample the word again in it.
    document.fonts?.ready.then(() => alive && api.current.resample());

    return () => {
      alive = false;
      clearTimeout(idleT);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focus", onFocus);
      el.removeEventListener("blur", onBlur);
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);

  useEffect(() => {
    shown.current = word;
    api.current.resample();
  }, [word]);
  const others = words.join("|");
  useEffect(() => api.current.idle(), [autoplay, others]);
  useEffect(() => api.current.redraw(), [tone]);

  const local = (e: { clientX: number; clientY: number }) => {
    const r = box.current?.getBoundingClientRect();
    return r ? [e.clientX - r.left, e.clientY - r.top] : [0, 0];
  };

  return (
    <>
      <style>{css}</style>
      <button
        ref={box}
        type="button"
        className="ptw"
        style={{ "--tone": tone } as CSSProperties}
        aria-label={label ?? `${word}, made of particles. Press to scatter it.`}
        onPointerMove={(e) => {
          if (e.pointerType === "touch" && e.buttons === 0) return;
          const [x, y] = local(e);
          api.current.aim(x, y);
        }}
        onPointerDown={(e) => {
          const [x, y] = local(e);
          poof();
          api.current.burst(x, y);
        }}
        onPointerUp={(e) => e.pointerType === "touch" && api.current.away()}
        onPointerLeave={() => api.current.away()}
        onPointerCancel={() => api.current.away()}
        onClick={(e) => {
          // A click from the keyboard has no position: burst from the middle.
          if (e.detail !== 0) return;
          const r = e.currentTarget.getBoundingClientRect();
          poof();
          api.current.burst(r.width / 2, r.height / 2);
        }}
      >
        <canvas ref={canvas} className="ptw-canvas" aria-hidden />
      </button>
    </>
  );
}

/** A fixed pseudo-random number, 0…1, the same on every run. */
function hash(a: number, b: number) {
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function hexRgb(hex: string): number[] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  const s = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
}

const css = `
.ptw {
  --tone: #d4ff3a;
  position: relative;
  display: block;
  width: clamp(300px, 94%, 620px);
  aspect-ratio: 3 / 2;
  padding: 0;
  border: 0;
  border-radius: 20px;
  background: transparent;
  font-family: inherit;
  cursor: crosshair;
  touch-action: pan-y;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
.ptw:focus-visible { outline: 2px solid var(--tone); outline-offset: -2px; }
.ptw-canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
`;
