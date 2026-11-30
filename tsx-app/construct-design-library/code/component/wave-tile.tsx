"use client";
// Construct Design · wave-tile. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=wave-tile

/**
 * WAVE TILE
 *
 * One reading on a tile of living colour: a bright column of light between
 * two warm sides, a large thin number, and two fine waves travelling across
 * a hairline. A small marker rides the main wave, and the number is the
 * wave's height under the marker, so it changes as the wave passes.
 * Move the pointer across the tile: the marker goes where you are and the
 * number follows. Press: the waves run fast, then settle. Left alone, the
 * marker wanders by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <WaveTile label="Rhythm" note="Breath and pulse" onChange={(v) => setScore(v)} />
 *
 * Props
 *   label     the first line                                  "Rhythm"
 *   note      the second, dimmer line                         "Breath and pulse"
 *   value     the reading the wave swings around              71
 *   swing     how far it swings each way                      12
 *   words     the word at the bottom when the reading is
 *             high, and when it is low                        ["In step", "Drifting"]
 *   tone      the colour of the waves                         "#fbffd6"
 *   speed     how fast the waves travel (1 = as designed)     1
 *   size      1 is the tile as it sits in a phone (182×218)   1.3
 *   onChange  called with the number whenever it changes
 *   sound     a soft tap and a rising note on press           true
 *   autoplay  the marker wanders while nobody is on the tile  true
 *
 * Keyboard: Tab to the tile; Left and Right move the marker, Enter or Space
 * runs the waves. Reduced motion: the colour and the waves hold still; the
 * marker still goes where the pointer is and the number still reads it.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  label?: string;
  note?: string;
  value?: number;
  swing?: number;
  words?: [string, string];
  tone?: string;
  speed?: number;
  size?: number;
  onChange?: (value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* the wave: 158 wide, drawn around a hairline. Flatter on the left, full by the middle */
const WW = 158;
const WMID = 28;
const AMP = 12;
const env = (x: number) => Math.min(1, 0.22 + (x / WW) * 1.25);
const waveA = (x: number, ph: number) => Math.sin((x / WW) * Math.PI * 2.7 - ph) * AMP * env(x);
const waveB = (x: number, ph: number) => Math.sin((x / WW) * Math.PI * 2.7 - ph + Math.PI * 0.84) * 9 * env(x);
const tracePath = (fn: (x: number, ph: number) => number, ph: number) => {
  let d = "";
  for (let x = 0; x <= WW; x += 3) d += `${x ? "L" : "M"}${x} ${(WMID + fn(x, ph)).toFixed(2)}`;
  return d;
};
const MARK = 0.72; // where the marker rests along the wave
const START = 0.9; // the phase drawn before anything moves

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

export default function WaveTile({
  label = "Rhythm",
  note = "Breath and pulse",
  value = 71,
  swing = 12,
  words = ["In step", "Drifting"],
  tone = "#fbffd6",
  speed = 1,
  size = 1.3,
  onChange,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const pathA = useRef<SVGPathElement>(null);
  const pathB = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const sim = useRef({ phase: START, boost: 0, mark: MARK, markTo: MARK, shown: NaN, word: "", over: false, touched: -1e9, redraw: () => {} });
  const cb = useRef(onChange);
  cb.current = onChange;
  const [hi, lo] = words;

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

  /* One loop, written straight to the DOM: the two paths, the marker, the number. */
  useEffect(() => {
    const s = sim.current;
    const draw = () => {
      pathA.current?.setAttribute("d", tracePath(waveA, s.phase));
      pathB.current?.setAttribute("d", tracePath(waveB, s.phase));
      const mx = WW * s.mark;
      const y = waveA(mx, s.phase);
      marker.current?.setAttribute("transform", `translate(${mx.toFixed(2)} ${(WMID + y - 3).toFixed(2)})`);
      const v = Math.round(value - (y / AMP) * swing);
      if (v !== s.shown) {
        s.shown = v;
        if (num.current) num.current.textContent = String(v);
        cb.current?.(v);
      }
      const edge = swing * 0.25; // a little slack either side of the middle, so the word does not flicker
      const w = v >= value + edge ? hi : v <= value - edge ? lo : s.word || hi;
      if (w !== s.word && word.current) word.current.textContent = s.word = w;
    };
    s.redraw = draw;
    s.word = "";
    if (!live) return;
    if (calm) {
      s.mark = s.markTo;
      draw();
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      s.boost *= Math.exp(-dt * 1.7);
      s.phase += dt * speed * (1.05 + s.boost * 8);
      // left alone, the marker wanders along the wave
      if (autoplay && !s.over && now - s.touched > 2500) s.markTo = 0.6 + 0.26 * Math.sin(now / 2300);
      s.mark += (s.markTo - s.mark) * (1 - Math.exp(-dt * (s.over ? 14 : 3)));
      draw();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, speed, value, swing, hi, lo, autoplay]);

  const moveTo = (k: number) => {
    const s = sim.current;
    s.markTo = Math.max(0.12, Math.min(0.96, k));
    s.touched = performance.now();
    if (calm) {
      s.mark = s.markTo;
      s.redraw();
    }
  };
  const follow = (e: RPointerEvent<HTMLButtonElement>) => {
    const r = e.currentTarget.getBoundingClientRect(); // the wave runs from 12 to 170 of the tile's 182
    sim.current.over = true;
    moveTo((((e.clientX - r.left) / r.width) * 182 - 12) / WW);
  };
  const leave = () => {
    const s = sim.current;
    s.over = false;
    s.touched = performance.now();
    if (!autoplay) s.markTo = MARK;
  };
  const run = () => {
    sim.current.boost = 1;
    blip([
      { f: 190, to: 130, d: 0.03, g: 0.05, type: "triangle" },
      { f: 520, to: 980, d: 0.06, g: 0.025, at: 0.03 },
    ]);
  };
  const key = (e: RKeyboardEvent<HTMLButtonElement>) => {
    const d = e.key === "ArrowRight" ? 0.06 : e.key === "ArrowLeft" ? -0.06 : 0;
    if (!d) return;
    e.preventDefault();
    moveTo(sim.current.markTo + d);
    blip([{ f: 1200 + sim.current.markTo * 500, d: 0.014, g: 0.02 }]);
  };

  const y0 = waveA(WW * MARK, START);
  return (
    <div ref={root} className="wvt-root" data-live={live} style={{ "--wvt-k": size, "--wvt-tone": tone, "--wvt-pace": speed } as CSSProperties}>
      <style>{css}</style>
      <button
        type="button"
        className="wvt-tile"
        aria-label={`${label}, ${note}. Left and Right move the marker, Enter runs the waves`}
        onClick={run}
        onKeyDown={key}
        onPointerMove={follow}
        onPointerDown={follow}
        onPointerLeave={leave}
        onPointerCancel={leave}
      >
        <span className="wvt-in">
          <span className="wvt-bg" aria-hidden>
            <i />
            <i />
            <i />
            <span className="wvt-grain" />
          </span>
          <span className="wvt-label">
            <b>{label}</b>
            <span>{note}</span>
          </span>
          <span className="wvt-num" ref={num}>
            {Math.round(value - (y0 / AMP) * swing)}
          </span>
          <span className="wvt-wave" aria-hidden>
            <svg className="wvt-wave-fade" viewBox={`0 0 ${WW} 56`} width={WW} height="56">
              <path className="wvt-wave-line" d={`M0 ${WMID}H${WW}`} />
              <path className="wvt-wave-b" ref={pathB} d={tracePath(waveB, START)} />
              <path className="wvt-wave-a" ref={pathA} d={tracePath(waveA, START)} />
            </svg>
            <svg viewBox={`0 0 ${WW} 56`} width={WW} height="56">
              <g ref={marker} transform={`translate(${(WW * MARK).toFixed(2)} ${(WMID + y0 - 3).toFixed(2)})`}>
                <path className="wvt-wave-mark" d="M-4.5 -7.5h9L0 0Z" />
              </g>
            </svg>
          </span>
          <span className="wvt-word" ref={word}>
            {hi}
          </span>
        </span>
      </button>
    </div>
  );
}

const css = `
.wvt-root {
  --wvt-k: 1.3; --wvt-tone: #fbffd6; --wvt-pace: 1; --wvt-r: 22px;
  --wvt-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: calc(182px * var(--wvt-k)); height: calc(218px * var(--wvt-k)); font-family: inherit;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.wvt-root[data-live="false"] * { animation-play-state: paused !important; }
/* drawn at the size it has in a phone, then scaled as one piece */
.wvt-tile { position: absolute; left: 0; top: 0; display: block; width: 182px; height: 218px; margin: 0; padding: 0; border: 0; background: none; border-radius: var(--wvt-r);
  color: #fff; font: inherit; font-weight: 500; text-align: left; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
  transform: scale(var(--wvt-k)); transform-origin: 0 0; }
.wvt-tile:focus-visible { outline: calc(2px / var(--wvt-k)) solid #fff; outline-offset: calc(3px / var(--wvt-k)); }
.wvt-in { position: absolute; inset: 0; display: block; border-radius: inherit; overflow: hidden; isolation: isolate; transition: scale 420ms var(--wvt-spring); }
.wvt-in::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.16); pointer-events: none; z-index: 3; }
.wvt-tile:active .wvt-in { scale: .955; transition-duration: 100ms; }

/* the living colour: a flat ground and three soft lobes that drift, each on its own clock */
.wvt-bg { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, #7a3a12 0%, #c8541a 46%, #e98a1c 100%); }
.wvt-bg i { position: absolute; border-radius: 50%; will-change: transform; animation: wvt-drift-a calc(9s / var(--wvt-pace)) ease-in-out infinite alternate; }
.wvt-bg i:nth-child(2) { animation-name: wvt-drift-b; animation-duration: calc(11s / var(--wvt-pace)); }
.wvt-bg i:nth-child(3) { animation-name: wvt-drift-c; animation-duration: calc(13s / var(--wvt-pace)); }
.wvt-bg i:nth-child(1) { left: 10px; top: -30px; width: 170px; height: 300px; background: radial-gradient(closest-side, #b7f03a 0 22%, rgba(140,220,50,.75) 52%, transparent 100%); }
.wvt-bg i:nth-child(2) { left: 30px; top: 96px; width: 150px; height: 190px; background: radial-gradient(closest-side, #e6f76a 0 12%, rgba(214,240,80,.5) 50%, transparent 100%); }
.wvt-bg i:nth-child(3) { left: -70px; top: -110px; width: 320px; height: 200px; background: radial-gradient(closest-side, rgba(52,36,6,.82) 0 40%, transparent 100%); }
@keyframes wvt-drift-a { from { transform: translate3d(-10px, 6px, 0) scale(1); } to { transform: translate3d(14px, -10px, 0) scale(1.12); } }
@keyframes wvt-drift-b { from { transform: translate3d(8px, -8px, 0) scale(1.08); } to { transform: translate3d(-12px, 12px, 0) scale(.94); } }
@keyframes wvt-drift-c { from { transform: translate3d(0, 10px, 0) scale(.96); } to { transform: translate3d(6px, -14px, 0) scale(1.1); } }
.wvt-grain { position: absolute; inset: 0; opacity: .34; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

.wvt-label { position: absolute; left: 13px; top: 12px; display: grid; font-size: 13.5px; line-height: 1.16; letter-spacing: -.008em; }
.wvt-label b { font-weight: 600; }
.wvt-label span { font-weight: 500; color: rgba(255,255,255,.56); }
.wvt-num { position: absolute; left: 0; right: 0; top: 62px; text-align: center; font-size: 46px; font-weight: 300; line-height: 1; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.wvt-word { position: absolute; left: 13px; bottom: 12px; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.6); letter-spacing: -.003em; }

/* the wave fades in from the left; the marker is a small triangle whose tip touches it */
.wvt-wave { position: absolute; left: 12px; top: 118px; width: 158px; height: 56px; }
.wvt-wave svg { position: absolute; inset: 0; display: block; overflow: visible; }
.wvt-wave-fade { -webkit-mask: linear-gradient(90deg, transparent, #000 22%); mask: linear-gradient(90deg, transparent, #000 22%); }
.wvt-wave path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.wvt-wave-line { stroke: rgba(255,255,255,.7); stroke-width: 1; }
.wvt-wave-a { stroke: var(--wvt-tone); stroke-width: 1.4; }
.wvt-wave-b { stroke: color-mix(in srgb, var(--wvt-tone) 60%, transparent); stroke-width: 1; }
.wvt-wave .wvt-wave-mark { fill: #fff; stroke: none; }

@media (prefers-reduced-motion: reduce) {
  .wvt-bg i { animation: none !important; }
  .wvt-in { transition-duration: 1ms; }
}
`;
