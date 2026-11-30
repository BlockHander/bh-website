"use client";
// Construct Design · icon-plate. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=icon-plate

/**
 * ICON PLATE
 *
 * A plate of glass holding four round app icons, each a small glowing object:
 * a clock, a signal, a spark, an orbit. Under the glass every icon has a pool
 * of its own light. Left alone, the light travels from one icon to the next,
 * clockwise. Press an icon: it sinks, lights up, and its colour floods the
 * whole plate under the glass, then drains away again.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <IconPlate />
 *   <IconPlate glass="#1c1c22" size={1.5} onPick={(name) => open(name)} />
 *
 * Props
 *   labels   the four names, read by screen readers        ["Clock", "Signal", "Spark", "Orbit"]
 *   glass    the colour of the glass                       "#ffffff"
 *   size     the plate is drawn at 176×176; this scales it 1.3
 *   onPick   called with the icon's name when it is pressed
 *   sound    a soft note per icon                          true
 *
 * Keyboard: four buttons (Tab, then Enter or Space).
 * Reduced motion: the light does not travel; a press still lights the plate.
 * DEMO: a pressed icon lets go by itself after 1.6 s. Remove that timer if
 * the plate should keep its choice.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  labels?: [string, string, string, string];
  glass?: string;
  size?: number;
  onPick?: (name: string) => void;
  sound?: boolean;
};

const NAMES: [string, string, string, string] = ["Clock", "Signal", "Spark", "Orbit"];
const GLOW = ["#7df0c8", "#f2c14a", "#ff5a2a", "#7a6bff"];
const NOTE = [660, 784, 523, 880];

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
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
        /* sound is a nicety; never let it break the component */
      }
    },
    [on],
  );
}

export default function IconPlate({ labels = NAMES, glass = "#ffffff", size = 1.3, onPick, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [icon, setIcon] = useState(-1); // the lit icon (-1: the travelling light)
  const [live, setLive] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  const press = (i: number) => {
    setIcon(i);
    blip([{ f: 180, to: 120, d: 0.03, g: 0.05, type: "triangle" }, { f: NOTE[i], d: 0.06, g: 0.03, at: 0.03 }]);
    onPick?.(labels[i]);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setIcon(-1), 1600); // DEMO: it lets go by itself
  };
  const kinds = ["clock", "signal", "spark", "orbit"];
  return (
    <div ref={root} className="icp-root" data-live={live} style={{ "--icp-s": size, "--icp-glass": glass } as CSSProperties}>
      <style>{css}</style>
      <span className="icp-sh" aria-hidden />
      <div className="icp-in icp-plate" role="group" aria-label="Apps">
        <span className="icp-pools" data-lit={icon} aria-hidden>
          {GLOW.map((g, i) => (
            <i key={i} data-on={icon === i} style={{ "--icp-g": g } as CSSProperties} />
          ))}
        </span>
        <span className="icp-icons" data-lit={icon}>
          {kinds.map((k, i) => (
            <button key={k} type="button" className={`icp-ic icp-ic-${k}`} data-on={icon === i} aria-label={labels[i]} aria-pressed={icon === i} onClick={() => press(i)}>
              {i === 0 ? (
                <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden>
                  <circle cx="32" cy="32" r="15" />
                  <path d="M32 23v9.5l6 4" />
                </svg>
              ) : i === 1 ? (
                <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden>
                  <path d="M22 40a14 14 0 0 1 0-16M27.5 36a7.5 7.5 0 0 1 0-8M42 24a14 14 0 0 1 0 16M36.5 28a7.5 7.5 0 0 1 0 8" />
                  <circle className="icp-ic-dot" cx="32" cy="32" r="2.6" />
                </svg>
              ) : i === 2 ? (
                <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden>
                  <path d="M32 16v32M18.2 24l27.6 16M18.2 40l27.6-16" />
                </svg>
              ) : (
                <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden>
                  <circle className="icp-ic-dot" cx="32" cy="32" r="6" />
                </svg>
              )}
            </button>
          ))}
        </span>
      </div>
    </div>
  );
}

const css = `
.icp-root {
  --icp-s: 1.3; --icp-glass: #ffffff;
  --icp-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: calc(176px * var(--icp-s)); height: calc(176px * var(--icp-s)); font: inherit;
}
.icp-root[data-live="false"] * { animation-play-state: paused !important; }
:where(.icp-root) button { font: inherit; color: inherit; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.icp-sh { position: absolute; inset: 8% 6% -4%; border-radius: calc(44px * var(--icp-s)); background: rgba(20,20,24,.5); filter: blur(22px); opacity: .42; pointer-events: none; }
.icp-in { position: absolute; left: 0; top: 0; width: 176px; height: 176px; display: block; isolation: isolate; transform: scale(var(--icp-s)); transform-origin: 0 0; }
.icp-in::after { content: ""; position: absolute; inset: 0; pointer-events: none; z-index: 3; }
/* ---- the glass plate and its four icons ---- */
.icp-plate { border-radius: 44px; overflow: hidden; background: linear-gradient(150deg, rgba(255,255,255,.72), rgba(236,236,240,.34)); -webkit-backdrop-filter: blur(18px) saturate(1.3); backdrop-filter: blur(18px) saturate(1.3); }
.icp-plate::after { border-radius: 44px; box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 2px 1px rgba(255,255,255,.9), inset 0 -10px 20px -12px rgba(60,60,80,.3); }
/* under the glass, each icon has a pool of its own light: they take turns, and a press floods the plate */
.icp-pools { position: absolute; inset: 0; }
.icp-pools i { position: absolute; left: -14px; top: -14px; width: 130px; height: 130px; border-radius: 50%; opacity: 0;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--icp-g) 82%, transparent) 0%, color-mix(in srgb, var(--icp-g) 36%, transparent) 46%, transparent 100%);
  animation: icp-pool 6.4s ease-in-out infinite; transition: opacity 500ms ease, scale 700ms var(--icp-spring); }
.icp-pools i:nth-child(2) { left: 60px; animation-delay: 1.6s; }
.icp-pools i:nth-child(3) { top: 60px; animation-delay: 4.8s; }
.icp-pools i:nth-child(4) { left: 60px; top: 60px; animation-delay: 3.2s; }
@keyframes icp-pool { 0%, 26%, 100% { opacity: 0; } 9% { opacity: .78; } }
.icp-pools:not([data-lit="-1"]) i { animation: none; }
.icp-pools i[data-on="true"] { opacity: 1; scale: 1.7; }
.icp-icons { position: absolute; inset: 20px; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
.icp-ic { position: relative; display: grid; place-items: center; border-radius: 50%; overflow: hidden; box-shadow: 0 6px 14px -6px rgba(20,20,40,.5), inset 0 1px 0 rgba(255,255,255,.5), inset 0 -6px 10px -6px rgba(0,0,0,.4); transition: scale 420ms var(--icp-spring), filter 300ms ease; animation: icp-pass 6.4s ease-in-out infinite; }
.icp-ic:nth-child(2) { animation-delay: 1.6s; }
.icp-ic:nth-child(4) { animation-delay: 3.2s; }
.icp-ic:nth-child(3) { animation-delay: 4.8s; }
@keyframes icp-pass { 0%, 26%, 100% { filter: brightness(1) saturate(1); } 9% { filter: brightness(1.28) saturate(1.25); } }
.icp-icons:not([data-lit="-1"]) .icp-ic { animation: none; filter: brightness(.86) saturate(.8); }
.icp-icons .icp-ic[data-on="true"] { scale: .9; filter: brightness(1.3) saturate(1.3); }
.icp-ic svg { width: 100%; height: 100%; display: block; fill: none; stroke: #fff; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.icp-ic .icp-ic-dot { fill: #fff; stroke: none; }
.icp-ic-clock { background: radial-gradient(circle at 32% 28%, #d8fff0 0%, #86f0c9 30%, #55c8e8 78%, #3f8fd8 100%); }
.icp-ic-clock svg { stroke: #07231c; }
.icp-ic-signal { background: radial-gradient(circle at 34% 28%, #fff0b8 0%, #e9bd4c 36%, #a87a1c 100%); }
.icp-ic-spark { background: radial-gradient(circle at 50% 50%, #ffd27a 0%, #ff5a2a 34%, #8a0f14 82%, #2a0508 100%); }
.icp-ic-orbit { background: radial-gradient(circle at 50% 50%, #050508 0 42%, #2b2fd8 62%, #c63ad0 80%, #0a0a12 100%); }
/* the glass takes its colour from a prop (white by default: the same plate as on the site) */
.icp-plate { background: linear-gradient(150deg, color-mix(in srgb, var(--icp-glass) 72%, transparent), color-mix(in srgb, color-mix(in srgb, var(--icp-glass) 93%, #20203a) 34%, transparent)); }
.icp-ic { cursor: pointer; }
.icp-ic:hover { filter: brightness(1.14) saturate(1.1); }
.icp-ic:active { scale: .9; transition-duration: 90ms; }
.icp-ic:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .icp-pools i, .icp-ic { animation: none !important; }
  .icp-pools i, .icp-ic { transition-duration: 1ms !important; }
}
`;
