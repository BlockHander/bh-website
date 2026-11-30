"use client";
// Construct Design · voice-pill. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=voice-pill

/**
 * VOICE PILL
 *
 * The bar at the bottom of a voice assistant: a yellow pill between two round
 * glass buttons, on its own blue slab. The pill carries a grid of small dots.
 * Idle, a ring of light breathes out from its middle. Press and hold it: the
 * pill widens on a spring and every column of dots becomes a bar of a live
 * level meter, growing from the middle row (the levels are made up here, no
 * microphone is opened; feed it your own with `level`). Let go and it settles.
 * Light sweeps across the slab behind the glass. Left alone, it listens for a
 * moment every few seconds.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <VoicePill onStart={() => recorder.start()} onStop={() => recorder.stop()} />
 *   <VoicePill level={micLevel} autoplay={false} />
 *
 * Props
 *   accent    the pill                                          "#eaf20c"
 *   tone      the slab                                          "#1740ff"
 *   level     0 to 1, your own input level while it listens;
 *             leave it out and the meter makes its own
 *   onStart   called when a person starts holding the pill
 *   onStop    called when they let go
 *   onType    called when the keyboard button is pressed
 *   onCamera  called when the camera button is pressed
 *   sound     two rising notes on start, one falling on stop    true
 *   autoplay  listens by itself now and then while nobody is on it  true
 *
 * Keyboard: Tab to the pill, hold Space or Enter to listen, let go to stop.
 * Reduced motion: the pill changes width at once, the dots hold still.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  accent?: string;
  tone?: string;
  level?: number;
  onStart?: () => void;
  onStop?: () => void;
  onType?: () => void;
  onCamera?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

const PILL_W = 122;
const PILL_WIDE = 206;
const PILL_H = 46;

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

/* A grid of dots on a small canvas. Idle, a ring of light breathes out from
   the middle. Listening (mix 1), every column becomes a bar that grows from
   the middle row; `gain` scales the bars when a real level comes in. */
function paintPill(cv: HTMLCanvasElement, w: number, h: number, t: number, mix: number, gain: number) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.round(w * dpr);
  const H = Math.round(h * dpr);
  if (cv.width !== W || cv.height !== H) {
    cv.width = W;
    cv.height = H;
  }
  const g = cv.getContext("2d");
  if (!g) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.fillStyle = "#1b1c00";
  const P = 6;
  const rows = 5;
  const cols = Math.max(5, Math.floor((w - 32) / P) | 1);
  const x0 = (w - (cols - 1) * P) / 2;
  const y0 = (h - (rows - 1) * P) / 2;
  for (let c = 0; c < cols; c++) {
    const u = c / (cols - 1);
    const env = Math.pow(Math.sin(Math.PI * u), 0.6);
    const lv = gain * env * (0.3 + 0.7 * Math.abs(Math.sin(t * 7.1 + c * 1.7) * Math.sin(t * 3.3 + c * 0.6) + 0.35 * Math.sin(t * 12.7 + c * 2.9)));
    const reach = lv * 2.7;
    for (let r = 0; r < rows; r++) {
      const off = Math.abs(r - 2);
      const d = Math.hypot((c - (cols - 1) / 2) * 0.8, off * 1.25);
      const idle = (0.16 + 0.5 * (0.5 + 0.5 * Math.sin(d * 0.95 - t * 2.4))) * (0.35 + 0.65 * env);
      const on = off <= reach ? 1 : Math.max(0, 1 - (off - reach));
      g.globalAlpha = idle + (0.12 + 0.84 * on - idle) * mix;
      g.beginPath();
      g.arc(x0 + c * P, y0 + r * P, 1.45 + 0.5 * mix * on, 0, 6.2832);
      g.fill();
    }
  }
}

export default function VoicePill({ accent = "#eaf20c", tone = "#1740ff", level, onStart, onStop, onType, onCamera, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const [listening, setListening] = useState(false);
  const a = useRef({ w: PILL_W, v: 0, mix: 0, on: false, busy: false, gain: 1 });
  a.current.gain = level === undefined ? 1 : Math.max(0, Math.min(1, level)) * 1.5;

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

  const listen = useCallback(
    (on: boolean, quiet = false) => {
      if (a.current.on === on) return;
      a.current.on = on;
      setListening(on);
      if (quiet) return;
      if (on) onStart?.();
      else onStop?.();
      blip(on ? [{ f: 660, d: 0.04, g: 0.035 }, { f: 990, d: 0.05, g: 0.03, at: 0.06 }] : [{ f: 990, to: 620, d: 0.05, g: 0.03 }]);
    },
    [blip, onStart, onStop],
  );

  /* ---- one loop: a spring on the pill's width, the dots follow the press */
  useEffect(() => {
    const c = cv.current;
    const p = pill.current;
    if (!c || !p) return;
    const s = a.current;
    if (calm) {
      s.w = s.on ? PILL_WIDE : PILL_W;
      s.mix = s.on ? 1 : 0;
      p.style.width = `${s.w}px`;
      paintPill(c, s.w, PILL_H, 0.6, s.mix, s.gain);
      return;
    }
    if (!live) return;
    let raf = 0;
    let last = performance.now();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      s.v += (((s.on ? PILL_WIDE : PILL_W) - s.w) * 190 - s.v * 17) * dt;
      s.w += s.v * dt;
      s.mix += ((s.on ? 1 : 0) - s.mix) * Math.min(1, dt * 9);
      p.style.width = `${s.w.toFixed(2)}px`;
      paintPill(c, s.w, PILL_H, now / 1000, s.mix, s.gain);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, listening]);

  /* by itself, while nobody is on it (silent; it never calls onStart) */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let off: ReturnType<typeof setTimeout> | undefined;
    const play = () => {
      if (a.current.busy || a.current.on) return;
      listen(true, true);
      off = setTimeout(() => {
        if (!a.current.busy) listen(false, true);
      }, 1900);
    };
    const first = setTimeout(play, 1500);
    const id = setInterval(play, 5200);
    return () => {
      clearTimeout(first);
      clearTimeout(off);
      clearInterval(id);
    };
  }, [autoplay, live, calm, listen]);

  return (
    <div
      ref={root}
      className="vcp-root"
      data-live={live}
      style={{ "--vcp-accent": accent, "--vcp-tone": tone } as CSSProperties}
      onPointerEnter={() => {
        a.current.busy = true;
        if (a.current.on) listen(false, true); // a demo run stops when someone arrives
      }}
      onPointerLeave={() => (a.current.busy = false)}
      onFocus={() => (a.current.busy = true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) a.current.busy = false;
      }}
    >
      <style>{css}</style>
      <span className="vcp-sheen" aria-hidden>
        <b />
        <b />
      </span>
      <button type="button" className="vcp-round" aria-label="Type instead" onClick={() => onType?.()}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <rect x="3" y="6.5" width="18" height="11.5" rx="3" />
          <path d="M7 10.4h.01M10.3 10.4h.01M13.7 10.4h.01M17 10.4h.01M7 14.2h.01M17 14.2h.01M10 14.2h4" />
        </svg>
      </button>
      <button
        ref={pill}
        type="button"
        className="vcp-pill"
        data-on={listening}
        aria-pressed={listening}
        aria-label={listening ? "Listening. Let go to stop" : "Hold to talk"}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          a.current.busy = true;
          listen(true);
        }}
        onPointerUp={() => listen(false)}
        onPointerCancel={() => listen(false)}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            listen(true);
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") listen(false);
        }}
        onBlur={() => listen(false, !a.current.on)}
      >
        <canvas ref={cv} width={PILL_W * 2} height={PILL_H * 2} aria-hidden />
      </button>
      <button type="button" className="vcp-round" aria-label="Use the camera" onClick={() => onCamera?.()}>
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <rect x="4" y="4" width="16" height="16" rx="5" />
          <circle cx="12" cy="12" r="3.4" />
        </svg>
      </button>
    </div>
  );
}

const css = `
.vcp-root {
  --vcp-accent: #eaf20c; --vcp-tone: #1740ff; --vcp-pool: color-mix(in srgb, var(--vcp-tone) 14%, #01020c);
  --vcp-spring: cubic-bezier(.3,1.28,.42,1);
  position: relative; display: flex; align-items: center; justify-content: space-between; width: 377px; height: 104px; padding: 0 16px; box-sizing: border-box;
  border-radius: 30px; overflow: hidden; isolation: isolate; color: #fff; font: inherit; user-select: none; -webkit-user-select: none;
  background:
    radial-gradient(90% 120px at 50% 118px, var(--vcp-pool) 0%, color-mix(in srgb, var(--vcp-pool) 55%, transparent) 50%, transparent 100%),
    linear-gradient(180deg, color-mix(in srgb, var(--vcp-tone) 84%, #fff) 0%, var(--vcp-tone) 30%, color-mix(in srgb, var(--vcp-tone) 80%, #000) 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.28), inset 0 0 0 1px rgba(255,255,255,.06), 0 30px 60px -30px color-mix(in srgb, var(--vcp-tone) 70%, transparent);
}
.vcp-root[data-live="false"] * { animation-play-state: paused !important; }
:where(.vcp-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.vcp-root button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
/* light crossing the slab, behind the glass */
.vcp-sheen { position: absolute; inset: 0; z-index: -1; pointer-events: none; }
.vcp-sheen b { position: absolute; top: -20%; left: -60%; width: 46%; height: 140%; background: linear-gradient(90deg, transparent, rgba(190,210,255,.2) 45%, rgba(255,255,255,.07) 70%, transparent); animation: vcp-sheen 5.2s cubic-bezier(.4,0,.5,1) infinite; }
.vcp-sheen b + b { width: 22%; animation-duration: 3.9s; animation-delay: -2.4s; background: linear-gradient(90deg, transparent, rgba(170,200,255,.2), transparent); }
@keyframes vcp-sheen { from { transform: translateX(0) skewX(-24deg); } to { transform: translateX(380%) skewX(-24deg); } }
.vcp-round { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; flex: none;
  background: linear-gradient(160deg, rgba(255,255,255,.26), rgba(255,255,255,.1) 60%, rgba(255,255,255,.16));
  -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 0 rgba(255,255,255,.4), 0 10px 24px -12px rgba(0,0,30,.7);
  transition: transform 380ms var(--vcp-spring); }
.vcp-round:active { transform: scale(.9); transition-duration: 90ms; }
.vcp-round svg { fill: none; stroke: #fff; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; display: block; }
.vcp-round svg circle { fill: #fff; stroke: none; }
.vcp-pill { position: absolute; left: 50%; top: 50%; width: 122px; height: 46px; transform: translate(-50%, -50%); border-radius: 23px; overflow: hidden; touch-action: none;
  background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--vcp-accent) 82%, #fff) 0%, var(--vcp-accent) 55%, color-mix(in srgb, var(--vcp-accent) 86%, #000) 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -2px 3px rgba(0,0,0,.14), 0 0 26px color-mix(in srgb, var(--vcp-accent) 42%, transparent), 0 10px 22px -10px rgba(0,0,20,.7);
  transition: box-shadow 300ms ease; }
.vcp-pill[data-on="true"] { box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -2px 3px rgba(0,0,0,.14), 0 0 44px color-mix(in srgb, var(--vcp-accent) 70%, transparent), 0 10px 22px -10px rgba(0,0,20,.7); }
.vcp-pill canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block; }
@media (prefers-reduced-motion: reduce) {
  .vcp-sheen b { animation: none; left: 30%; }
  .vcp-round { transition-duration: 1ms; }
}
`;
