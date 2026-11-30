"use client";
// Construct Design · batteries. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=batteries

/**
 * BATTERIES
 *
 * Three cells of liquid: your phone, watch and buds. The level IS the
 * battery. Press a cell to put it on the charger: the liquid takes the jolt,
 * turns green and climbs with a rolling surface while the percentage counts
 * up; press again and it settles back. Under 20% the liquid runs amber. Sweep
 * the pointer across a cell and what is inside sloshes with your speed, then
 * rocks itself still (a real spring, not a keyframe).
 *
 * Left alone it plays by itself: each cell goes on the charger in turn. The
 * moment a pointer or the keyboard arrives it stops and the cells are yours.
 * As a demo, an unplugged cell drains back to where it started, so the next
 * visitor can charge it again (remove `base` in the loop to keep the level).
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <Batteries />
 *   <Batteries accent="#2f6fed" devices={[{ name: "Laptop", level: 42 }]} />
 *
 * Props
 *   devices    [{ name, level 0–100 }]                        phone, watch, buds
 *   accent     the colour of a cell on the charger            "#2fbf5b"
 *   low        the colour under 20%                           "#ff9f0a"
 *   rate       how fast the demo charges, % per second        16
 *   autoplay   play by itself when nobody is on it            true
 *   sound      a rising pair on plug-in, a tick when full, a low click on unplug  true
 *
 * Keyboard: Tab to a cell, Space or Enter plugs it in or out. Reduced motion:
 * no slosh, no waves, no autoplay; the level and the number change at once.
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

/* ------------------------------------------------------------------- idle */
// When nobody is touching the block it plays itself: `tick(n)` runs every
// `every` ms. It stops the moment a pointer or the keyboard arrives, starts
// again `rest` ms after they leave, pauses off screen and never runs under
// reduced motion. Delete the hook and its call to make it wait for a hand.
function useIdle(ref: { current: HTMLElement | null }, tick: (n: number) => void, every = 1800, rest = 2600) {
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
      if (seen && !held) timer = window.setInterval(() => fn.current(n++), every);
    };
    const take = () => {
      held = true;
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
  }, [ref, every, rest]);
}

type Device = { name: string; level: number };

type Props = {
  devices?: Device[];
  accent?: string;
  low?: string;
  rate?: number;
  autoplay?: boolean;
  sound?: boolean;
};

const DEVICES: Device[] = [
  { name: "Phone", level: 64 },
  { name: "Watch", level: 17 },
  { name: "Buds", level: 88 },
];

const H = 148; // the glass, in px

type Sim = { lv: number; base: number; on: boolean; tilt: number; tv: number; amp: number };

export default function Batteries({ devices = DEVICES, accent = "#2fbf5b", low = "#ff9f0a", rate = 16, autoplay = true, sound = true }: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLButtonElement | null)[]>([]);
  const [plugged, setPlugged] = useState<boolean[]>(() => devices.map(() => false));
  const [shown, setShown] = useState<number[]>(() => devices.map((d) => Math.round(d.level)));
  const sim = useRef<Sim[]>([]);
  const raf = useRef(0);
  const last = useRef(0);
  const quiet = useRef(false); // the idle loop never makes a sound

  useEffect(() => {
    sim.current = devices.map((d) => ({ lv: d.level, base: d.level, on: false, tilt: 0, tv: 0, amp: 0.25 }));
    setPlugged(devices.map(() => false));
    setShown(devices.map((d) => Math.round(d.level)));
  }, [devices]);

  // One loop for all cells, alive only while something is still moving.
  // Everything per-frame goes out through CSS variables; React re-renders
  // only when a whole percent changes.
  const frame = useCallback(
    (now: number) => {
      const dt = Math.min(0.05, (now - last.current) / 1000);
      last.current = now;
      let alive = false;
      const next: number[] = [];
      sim.current.forEach((c, i) => {
        const goal = c.on ? 100 : c.base;
        const moving = c.lv !== goal;
        if (moving) {
          const step = (c.on ? rate : rate * 2.2) * dt;
          const was = c.lv;
          c.lv = c.lv < goal ? Math.min(goal, c.lv + step) : Math.max(goal, c.lv - step);
          if (c.on && was < 100 && c.lv >= 100) {
            c.tv += 70; // full: it laps the top once
            if (!quiet.current) blip({ f: 1320, to: 1760, d: 0.05, g: 0.035 });
          }
        }
        // The surface: an under-damped spring back to level, so a jolt rocks
        // three or four times before it is still.
        c.tv += (-150 * c.tilt - 5.5 * c.tv) * dt;
        c.tilt = Math.max(-16, Math.min(16, c.tilt + c.tv * dt));
        const ampGoal = moving ? 1 : Math.min(1, 0.25 + Math.abs(c.tilt) / 6);
        c.amp += (ampGoal - c.amp) * Math.min(1, dt * 5);
        const el = cells.current[i];
        if (el) {
          el.style.setProperty("--bt-lv", (c.lv / 100).toFixed(4));
          el.style.setProperty("--bt-tilt", `${c.tilt.toFixed(2)}deg`);
          el.style.setProperty("--bt-amp", c.amp.toFixed(3));
        }
        if (moving || Math.abs(c.tilt) > 0.04 || Math.abs(c.tv) > 0.4 || Math.abs(ampGoal - c.amp) > 0.01) alive = true;
        next.push(Math.round(c.lv));
      });
      setShown((p) => (p.length === next.length && p.every((v, i) => v === next[i]) ? p : next));
      raf.current = alive ? requestAnimationFrame(frame) : 0;
    },
    [blip, rate],
  );
  const wake = useCallback(() => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(frame);
  }, [frame]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const set = useCallback(
    (i: number, on: boolean) => {
      const c = sim.current[i];
      if (!c || c.on === on) return;
      c.on = on;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        c.lv = on ? 100 : c.base;
      } else {
        c.tv += on ? 110 : -80; // the liquid takes the jolt of the plug
      }
      setPlugged(sim.current.map((x) => x.on));
      if (!quiet.current) {
        if (on) {
          blip({ f: 660, d: 0.04, g: 0.035, type: "triangle" });
          blip({ f: 990, d: 0.05, g: 0.035, type: "triangle", at: 0.06 });
        } else blip({ f: 300, to: 220, d: 0.04, g: 0.04, type: "triangle" });
      }
      wake();
    },
    [blip, wake],
  );

  useIdle(
    root,
    (n) => {
      if (!autoplay) return;
      quiet.current = true;
      const i = n % (devices.length + 1); // one beat with nothing plugged in
      sim.current.forEach((_, k) => set(k, k === i));
    },
    2300,
  );

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="bt"
        role="group"
        aria-label="Batteries"
        style={{ "--bt-accent": accent, "--bt-low": low, "--bt-h": `${H}px` } as CSSProperties}
        onPointerEnter={() => {
          quiet.current = false;
        }}
      >
        {devices.map((d, i) => {
          const pct = shown[i] ?? Math.round(d.level);
          const on = plugged[i] ?? false;
          return (
            <button
              key={d.name + i}
              ref={(el) => {
                cells.current[i] = el;
              }}
              type="button"
              className="bt-cell"
              data-on={on || undefined}
              data-low={(!on && pct <= 20) || undefined}
              aria-pressed={on}
              aria-label={`${d.name}, ${pct}%, ${on ? "charging" : "not charging"}`}
              style={{ "--bt-lv": d.level / 100 } as CSSProperties}
              onClick={() => {
                quiet.current = false;
                set(i, !sim.current[i]?.on);
              }}
              onPointerMove={(e) => {
                const c = sim.current[i];
                if (!c || e.pointerType === "touch") return;
                c.tv += Math.max(-24, Math.min(24, e.movementX)) * 1.5; // slosh with your speed
                wake();
              }}
            >
              <span className="bt-glass">
                <span className="bt-liq">
                  <svg className="bt-wave" viewBox="0 0 160 10" preserveAspectRatio="none" aria-hidden>
                    <path d="M-40 5 Q -30 0 -20 5 T 0 5 T 20 5 T 40 5 T 60 5 T 80 5 T 100 5 T 120 5 T 140 5 T 160 5 T 180 5 T 200 5 V 11 H -40 Z" />
                  </svg>
                </span>
                <span className="bt-shine" />
              </span>
              <span className="bt-pct">
                <svg className="bt-bolt" width="11" height="15" viewBox="0 0 11 15" aria-hidden>
                  <path d="M6.6.6 1 8.4h3.6l-.9 6 5.9-8H5.9Z" />
                </svg>
                {pct}
                <i>%</i>
              </span>
              <span className="bt-name">{d.name}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

const css = `
.bt {
  display: flex; gap: 20px; align-items: flex-start; font-family: inherit; color: #17181a;
  -webkit-tap-highlight-color: transparent;
}
.bt-cell {
  all: unset; box-sizing: border-box; position: relative; display: grid; justify-items: center; cursor: pointer;
  --bt-lv: .5; --bt-tilt: 0deg; --bt-amp: .25; --bt-c: #17181a;
  padding-top: 7px; border-radius: 30px; user-select: none; -webkit-user-select: none;
  transition: transform 420ms cubic-bezier(.3,1.7,.5,1);
}
.bt-cell[data-on] { --bt-c: var(--bt-accent); }
.bt-cell[data-low] { --bt-c: var(--bt-low); }
.bt-cell:active { transform: scale(.96); transition-duration: 90ms; }
/* the terminal on top of the cell */
.bt-cell::before {
  content: ""; position: absolute; top: 0; left: 50%; width: 26px; height: 8px; margin-left: -13px; border-radius: 4px 4px 0 0;
  background: #dcdcda; transition: background-color 300ms;
}
.bt-cell[data-on]::before { background: var(--bt-accent); }
.bt-glass {
  position: relative; display: block; width: 80px; height: var(--bt-h); border-radius: 26px; overflow: hidden;
  background: #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 14px 26px -18px rgba(0,0,0,.35);
  isolation: isolate;
}
.bt-cell:focus-visible .bt-glass { box-shadow: 0 0 0 2px #f1f1f1, 0 0 0 4px #17181a; }
/* The liquid is one oversized slab: it slides down to the level and tilts
   around the middle of its own surface. */
.bt-liq {
  position: absolute; left: -70%; width: 240%; top: 0; height: 240%;
  background: var(--bt-c); transition: background-color 380ms;
  transform-origin: 50% 0;
  transform: translateY(calc((1 - var(--bt-lv)) * var(--bt-h))) rotate(var(--bt-tilt));
}
.bt-wave {
  position: absolute; left: 0; bottom: calc(100% - 1px); width: 100%; height: 9px; display: block; overflow: hidden;
  transform-origin: 50% 100%; transform: scaleY(var(--bt-amp));
}
.bt-wave path { fill: var(--bt-c); transition: fill 380ms; animation: bt-flow 1.5s linear infinite; }
@keyframes bt-flow { to { transform: translateX(40px); } }
.bt-shine {
  position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
  background: linear-gradient(100deg, rgba(255,255,255,.34) 0 14%, transparent 15% 100%);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.5), inset 0 -10px 14px -10px rgba(0,0,0,.18);
  mix-blend-mode: soft-light;
}
.bt-pct {
  position: relative; margin-top: 12px; font-size: 24px; line-height: 26px; font-weight: 500; letter-spacing: -.03em;
  font-variant-numeric: tabular-nums; transition: transform 460ms cubic-bezier(.3,1.6,.5,1);
}
.bt-pct i { font-style: normal; font-size: 13px; font-weight: 400; color: #8b8a87; margin-left: 1px; letter-spacing: 0; }
.bt-bolt {
  position: absolute; right: 100%; top: 6px; margin-right: 4px; fill: var(--bt-accent);
  transform: scale(0) rotate(-30deg); transition: transform 420ms cubic-bezier(.3,1.9,.5,1);
}
.bt-cell[data-on] .bt-bolt { transform: none; }
.bt-cell[data-on] .bt-pct { transform: translateX(6px); }
.bt-name { margin-top: 1px; font-size: 13px; line-height: 18px; font-weight: 400; color: #737270; }

@media (prefers-reduced-motion: reduce) {
  .bt-wave { display: none; }
  .bt-cell, .bt-pct, .bt-bolt, .bt-liq { transition: none; }
}
`;
