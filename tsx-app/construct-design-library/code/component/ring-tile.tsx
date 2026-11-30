"use client";
// Construct Design · ring-tile. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ring-tile

/**
 * RING TILE
 *
 * A share of something on a tile of drifting teal: a thin ring with the
 * percentage in its middle, and a bead of light riding the end of the arc.
 * Press the tile: the ring empties, then refills to the next reading while
 * the bead runs round with it, the number counts and the line under it
 * follows. Left alone, it takes a new reading every few seconds.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <RingTile label="Water" note="Of 2.4 litres" values={[64, 71, 58, 80]} onChange={(pct) => save(pct)} />
 *
 * Props
 *   label     the first line                                   "Water"
 *   note      the second, dimmer line                          "Of 2.4 litres"
 *   values    the readings it steps through, in percent        [64, 71, 58, 80]
 *   total     what 100% is worth, for the line at the bottom   2.4
 *   unit      what follows that amount                         "L in"
 *   accent    the colour of the bead                           "#e9f78a"
 *   stroke    how thick the ring's arc is, in px               2.25
 *   size      1 is the tile as it sits in a phone (182×218)    1.3
 *   onChange  called with the new percentage on a real press
 *   sound     a soft tap, then four rising ticks as it fills   true
 *   autoplay  it takes a reading by itself, silently, while
 *             nobody is on it (never calls onChange)           true
 *
 * Keyboard: Tab to the tile, Enter or Space presses it. Reduced motion: the
 * colour and the bead's glow hold still and the ring jumps to the new reading.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  label?: string;
  note?: string;
  values?: number[];
  total?: number;
  unit?: string;
  accent?: string;
  stroke?: number;
  size?: number;
  onChange?: (percent: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const READINGS = [64, 71, 58, 80];
const RING_C = 2 * Math.PI * 44;

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* A number that counts to its target instead of jumping there. The ring's arc
   is drawn from the same number, so the two can never disagree. */
function useCount(target: number, ms: number) {
  const [v, setV] = useState(target);
  const at = useRef(target);
  useEffect(() => {
    const a = at.current;
    if (a === target) return;
    if (ms < 20) {
      at.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      const x = a + (target - a) * (1 - Math.pow(1 - k, 3));
      at.current = x;
      setV(x);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export default function RingTile({
  label = "Water",
  note = "Of 2.4 litres",
  values = READINGS,
  total = 2.4,
  unit = "L in",
  accent = "#e9f78a",
  stroke = 2.25,
  size = 1.3,
  onChange,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const list = values.length ? values : READINGS;
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [ring, setRing] = useState({ i: 0, pct: list[0], ms: 900 });
  const [dip, setDip] = useState(false);
  const now = useRef(0);
  const touched = useRef(-1e9);
  const timers = useRef<{ fill?: ReturnType<typeof setTimeout>; dip?: ReturnType<typeof setTimeout> }>({});
  useEffect(() => {
    const t = timers.current;
    return () => {
      clearTimeout(t.fill);
      clearTimeout(t.dip);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  // Empty first (fast), then fill to the next reading (slower, easing out).
  const press = useCallback(
    (quiet = false) => {
      const i = (now.current = (now.current + 1) % list.length);
      if (quiet) {
        setDip(true);
        clearTimeout(timers.current.dip);
        timers.current.dip = setTimeout(() => setDip(false), 170);
      } else {
        onChange?.(list[i]);
        blip([{ f: 190, to: 130, d: 0.03, g: 0.05, type: "triangle" }]);
      }
      setRing((r) => ({ ...r, pct: 0, ms: 380 }));
      clearTimeout(timers.current.fill);
      timers.current.fill = setTimeout(() => {
        setRing({ i, pct: list[i], ms: 950 });
        if (!quiet) blip([0, 1, 2, 3].map((n) => ({ f: 700 + n * 140, d: 0.03, g: 0.022, at: n * 0.09 })));
      }, 430);
    },
    [list, blip, onChange],
  );

  // Left alone: a new reading every few seconds. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const play = () => {
      if (performance.now() - touched.current >= 6000) press(true);
    };
    const first = setTimeout(play, 1500);
    const id = setInterval(play, 3800);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [autoplay, live, calm, press]);

  const shown = useCount(ring.pct, calm ? 0 : ring.ms);
  const amount = ((list[ring.i] / 100) * total).toFixed(1);
  const part = Math.max(0, Math.min(100, shown)) / 100;

  return (
    <div
      ref={root}
      className="rgt-root"
      data-live={live}
      style={{ "--rgt-k": size, "--rgt-accent": accent, "--rgt-stroke": stroke } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <button type="button" className="rgt-tile" data-dip={dip} aria-label={`${label}, ${list[ring.i]} percent. ${note}. Take a new reading`} onClick={() => press()}>
        <span className="rgt-in">
          <span className="rgt-bg" aria-hidden>
            <i />
            <i />
            <i />
            <span className="rgt-grain" />
          </span>
          <span className="rgt-label">
            <b>{label}</b>
            <span>{note}</span>
          </span>
          <svg className="rgt-ring" viewBox="0 0 182 218" width="182" height="218" aria-hidden>
            <circle className="rgt-ring-track" cx="91" cy="116" r="44" />
            <circle className="rgt-ring-arc" cx="91" cy="116" r="44" transform="rotate(-90 91 116)" strokeDasharray={RING_C} opacity={shown < 0.6 ? 0 : 1} strokeDashoffset={(RING_C * (1 - part)).toFixed(2)} />
            {/* the bead sits at twelve o'clock and the group turns it to the end of the arc */}
            <g transform={`rotate(${(part * 360).toFixed(2)} 91 116)`}>
              <circle className="rgt-bead-halo" cx="91" cy="72" r="9" />
              <circle className="rgt-bead-glow" cx="91" cy="72" r="5.5" />
              <circle className="rgt-bead" cx="91" cy="72" r="3" />
            </g>
          </svg>
          <span className="rgt-num" aria-hidden>
            {Math.round(shown)}
            <sup>%</sup>
          </span>
          <span className="rgt-word">
            {amount} {unit}
          </span>
        </span>
      </button>
    </div>
  );
}

const css = `
.rgt-root {
  --rgt-k: 1.3; --rgt-accent: #e9f78a; --rgt-stroke: 2.25; --rgt-r: 22px;
  --rgt-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: calc(182px * var(--rgt-k)); height: calc(218px * var(--rgt-k)); font-family: inherit;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.rgt-root[data-live="false"] * { animation-play-state: paused !important; }
/* drawn at the size it has in a phone, then scaled as one piece */
.rgt-tile { position: absolute; left: 0; top: 0; display: block; width: 182px; height: 218px; margin: 0; padding: 0; border: 0; background: none; border-radius: var(--rgt-r);
  color: #fff; font: inherit; font-weight: 500; text-align: left; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  transform: scale(var(--rgt-k)); transform-origin: 0 0; }
.rgt-tile:focus-visible { outline: calc(2px / var(--rgt-k)) solid #fff; outline-offset: calc(3px / var(--rgt-k)); }
.rgt-in { position: absolute; inset: 0; display: block; border-radius: inherit; overflow: hidden; isolation: isolate; transition: scale 420ms var(--rgt-spring); }
.rgt-in::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.16); pointer-events: none; z-index: 3; }
.rgt-tile:active .rgt-in, .rgt-tile[data-dip="true"] .rgt-in { scale: .955; transition-duration: 100ms; }

/* the living colour: teal to cyan, three soft lobes that drift, each on its own clock */
.rgt-bg { position: absolute; inset: 0; z-index: -1; background: linear-gradient(200deg, #18a7a0 0%, #0c6f78 100%); }
.rgt-bg i { position: absolute; border-radius: 50%; will-change: transform; animation: rgt-drift-a 9s ease-in-out infinite alternate; }
.rgt-bg i:nth-child(2) { animation-name: rgt-drift-b; animation-duration: 11s; }
.rgt-bg i:nth-child(3) { animation-name: rgt-drift-c; animation-duration: 13s; }
.rgt-bg i:nth-child(1) { left: 40px; top: -70px; width: 230px; height: 230px; background: radial-gradient(closest-side, #7df3e6 0 18%, rgba(70,214,214,.6) 55%, transparent 100%); }
.rgt-bg i:nth-child(2) { left: -90px; top: 90px; width: 240px; height: 240px; background: radial-gradient(closest-side, #06454f 0 30%, rgba(6,69,79,.6) 62%, transparent 100%); }
.rgt-bg i:nth-child(3) { left: 60px; top: 110px; width: 190px; height: 170px; background: radial-gradient(closest-side, rgba(40,190,230,.7) 0 20%, transparent 100%); }
@keyframes rgt-drift-a { from { transform: translate3d(-10px, 6px, 0) scale(1); } to { transform: translate3d(14px, -10px, 0) scale(1.12); } }
@keyframes rgt-drift-b { from { transform: translate3d(8px, -8px, 0) scale(1.08); } to { transform: translate3d(-12px, 12px, 0) scale(.94); } }
@keyframes rgt-drift-c { from { transform: translate3d(0, 10px, 0) scale(.96); } to { transform: translate3d(6px, -14px, 0) scale(1.1); } }
.rgt-grain { position: absolute; inset: 0; opacity: .34; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

.rgt-label { position: absolute; left: 13px; top: 12px; display: grid; font-size: 13.5px; line-height: 1.16; letter-spacing: -.008em; }
.rgt-label b { font-weight: 600; }
.rgt-label span { font-weight: 500; color: rgba(255,255,255,.56); }
.rgt-num { position: absolute; left: 0; right: 0; top: 97px; text-align: center; font-size: 38px; font-weight: 300; line-height: 1; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.rgt-num sup { position: absolute; top: 4px; margin-left: 3px; font-size: 13px; font-weight: 500; letter-spacing: 0; color: rgba(255,255,255,.7); vertical-align: baseline; }
.rgt-word { position: absolute; left: 13px; bottom: 12px; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.6); letter-spacing: -.003em; font-variant-numeric: tabular-nums; }

/* the ring: a hairline track, a white arc drawn with a dash offset, and a bead of light at the end of it */
.rgt-ring { position: absolute; inset: 0; }
.rgt-ring-track { fill: none; stroke: rgba(255,255,255,.3); stroke-width: 1; }
.rgt-ring-arc { fill: none; stroke: #fff; stroke-width: var(--rgt-stroke); stroke-linecap: round; }
.rgt-bead { fill: var(--rgt-accent); }
.rgt-bead-glow { fill: var(--rgt-accent); opacity: .3; }
.rgt-bead-halo { fill: var(--rgt-accent); opacity: .14; transform-box: fill-box; transform-origin: center; animation: rgt-breathe 2.4s ease-in-out infinite alternate; }
@keyframes rgt-breathe { from { transform: scale(.72); opacity: .2; } to { transform: scale(1.18); opacity: .08; } }

@media (prefers-reduced-motion: reduce) {
  .rgt-bg i, .rgt-bead-halo { animation: none !important; }
  .rgt-in { transition-duration: 1ms; }
}
`;
