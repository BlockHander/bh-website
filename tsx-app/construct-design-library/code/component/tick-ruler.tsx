"use client";
// Construct Design · tick-ruler. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tick-ruler

/**
 * TICK RULER
 *
 * One reading on a tile of living colour: a two-line label, the value set in
 * round dots, and under it a ruler of fine ticks with one bright needle. Drag
 * anywhere along the ruler and the needle follows your hand: the ticks next
 * to it stand up, and the number changes dot by dot, never as a swap. Left
 * alone, the needle wanders by itself and the reading goes with it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TickRuler />
 *   <TickRuler label="Volume" sub="Living room" min={0} max={40} value={18} unit="" tone="#2a6b55" />
 *
 * Props
 *   label     the first line                                   "Outside"
 *   sub       the second, dimmer line                          "Right now"
 *   min, max  the ends of the ruler (whole numbers)            12, 30
 *   value     where the needle starts                          19
 *   unit      "°", "%" or "" after the number                  "°"
 *   words     three words for low, middle and high values      ["Cool", "Mild", "Warm"]
 *   tone      the tile's colour                                "#d81f3f"
 *   size      the tile is drawn at 182×218; this scales it     1.3
 *   onChange  called with the new value while a person moves it
 *   sound     a tick for every step                            true
 *   autoplay  the needle wanders while nobody is on it         true
 *
 * Keyboard: it is a slider. Arrow keys step by one, Home and End go to the ends.
 * Reduced motion: nothing wanders and the dots change at once.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  label?: string;
  sub?: string;
  min?: number;
  max?: number;
  value?: number;
  unit?: "°" | "%" | "";
  words?: [string, string, string];
  tone?: string;
  size?: number;
  onChange?: (value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* six columns, nine rows; "#" is a lit dot (the same table as Dot digits) */
const FONT: Record<string, string[]> = {
  "0": [".####.", "#....#", "#....#", "#....#", "#....#", "#....#", "#....#", "#....#", ".####."],
  "1": ["...#..", "..##..", "...#..", "...#..", "...#..", "...#..", "...#..", "...#..", ".#####"],
  "2": [".####.", "#....#", ".....#", ".....#", "....#.", "...#..", "..#...", ".#....", "######"],
  "3": [".####.", "#....#", ".....#", ".....#", "..###.", ".....#", ".....#", "#....#", ".####."],
  "4": ["....#.", "...##.", "..#.#.", ".#..#.", "#...#.", "######", "....#.", "....#.", "....#."],
  "5": ["######", "#.....", "#.....", "#####.", ".....#", ".....#", ".....#", "#....#", ".####."],
  "6": ["..###.", ".#....", "#.....", "#.....", "#####.", "#....#", "#....#", "#....#", ".####."],
  "7": ["######", ".....#", ".....#", "....#.", "....#.", "...#..", "...#..", "..#...", "..#..."],
  "8": [".####.", "#....#", "#....#", "#....#", ".####.", "#....#", "#....#", "#....#", ".####."],
  "9": [".####.", "#....#", "#....#", "#....#", ".#####", ".....#", ".....#", "....#.", ".###.."],
  "°": [".##.", "#..#", "#..#", ".##."],
  "%": ["##...#", "##..#.", "....#.", "...#..", "...#..", "..#...", ".#....", ".#..##", "#...##"],
  "-": ["......", "......", "......", "......", ".####.", "......", "......", "......", "......"],
  " ": ["......", "......", "......", "......", "......", "......", "......", "......", "......"],
};

const TICKS = 38; // one every 4px across the ruler's 152px
const RULE_W = 152;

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

const WORDS: [string, string, string] = ["Cool", "Mild", "Warm"];

export default function TickRuler({ label = "Outside", sub = "Right now", min = 12, max = 30, value = 19, unit = "°", words = WORDS, tone = "#d81f3f", size = 1.3, onChange, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const rule = useRef<HTMLSpanElement>(null);
  const needle = useRef<HTMLElement>(null);
  const ticks = useRef<(HTMLElement | null)[]>([]);
  const blip = useBlip(sound);
  const lo = Math.round(Math.min(min, max));
  const hi = Math.max(lo + 1, Math.round(Math.max(min, max)));
  const start = Math.max(lo, Math.min(hi, Math.round(value)));
  const [v, setV] = useState(start);
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const pos = useRef((start - lo) / (hi - lo)); // where the needle is, 0 to 1 (it moves between whole values)
  const shown = useRef(start);
  const busy = useRef(-1e9); // the last time a person touched it

  /* the needle and the ticks around it, written straight to the DOM */
  const draw = useCallback(() => {
    const x = pos.current * RULE_W;
    if (needle.current) needle.current.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    for (let i = 0; i < TICKS; i++) {
      const el = ticks.current[i];
      if (!el) continue;
      const d = Math.abs(i * 4 + 2 - x);
      const lift = Math.max(0, 1 - d / 22);
      el.style.transform = `scaleY(${(1 + lift * lift * 1.5).toFixed(3)})`;
      el.style.opacity = (0.5 + lift * 0.5).toFixed(3);
    }
  }, []);
  const show = useCallback(
    (by: "hand" | "self") => {
      const next = Math.round(lo + pos.current * (hi - lo));
      if (next === shown.current) return;
      shown.current = next;
      setV(next);
      if (by === "hand") {
        blip([{ f: 1500 + ((next - lo) / (hi - lo)) * 900, d: 0.014, g: 0.024, type: "triangle" }]);
        onChange?.(next);
      }
    },
    [lo, hi, blip, onChange],
  );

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

  /* left alone, the needle wanders: it eases toward a point that drifts on two slow sines */
  useEffect(() => {
    draw();
    if (!autoplay || !live || calm || held) return;
    let raf = 0;
    let last = performance.now();
    const home = (start - lo) / (hi - lo);
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (now - busy.current > 2600) {
        const t = now / 1000;
        const to = Math.max(0.04, Math.min(0.96, home + Math.sin(t * 0.52) * 0.26 + Math.sin(t * 0.21 + 1.3) * 0.12));
        pos.current += (to - pos.current) * (1 - Math.exp(-dt * 1.6));
        draw();
        show("self");
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [autoplay, live, calm, held, start, lo, hi, draw, show]);

  const drag = (e: RPointerEvent<HTMLDivElement>) => {
    const r = rule.current?.getBoundingClientRect();
    if (!r) return;
    pos.current = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    busy.current = performance.now();
    draw();
    show("hand");
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0;
    const now = shown.current;
    const next = d ? now + d : e.key === "Home" ? lo : e.key === "End" ? hi : null;
    if (next === null) return;
    e.preventDefault();
    pos.current = (Math.max(lo, Math.min(hi, next)) - lo) / (hi - lo);
    busy.current = performance.now();
    draw();
    show("hand");
  };

  const width = Math.max(String(lo).length, String(hi).length);
  const text = String(v).padStart(width, " ") + unit;
  const third = Math.min(2, Math.floor(((v - lo) / (hi - lo)) * 3));

  return (
    <div
      ref={root}
      className="tkr-root"
      role="slider"
      tabIndex={0}
      aria-label={`${label}, ${sub}`}
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={v}
      aria-valuetext={`${v}${unit}`}
      data-live={live}
      data-held={held}
      style={{ "--tkr-tone": tone, "--tkr-s": size } as CSSProperties}
      onKeyDown={key}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setHeld(true);
        drag(e);
      }}
      onPointerMove={(e) => held && drag(e)}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
    >
      <style>{css}</style>
      <span className="tkr-in">
        <span className="tkr-bg" aria-hidden>
          <i />
          <i />
          <span className="tkr-grain" />
        </span>
        <span className="tkr-label">
          <b>{label}</b>
          <span>{sub}</span>
        </span>
        <span className="tkr-read" aria-hidden>
          {text.split("").map((ch, g) => {
            const rows = FONT[ch] ?? FONT[" "];
            return (
              <span key={g} className="tkr-glyph" style={{ "--tkr-cols": rows[0].length } as CSSProperties}>
                {rows.map((row, r) => row.split("").map((bit, c) => <i key={`${r}-${c}`} data-on={bit === "#"} style={{ "--tkr-d": `${(r + c) * 14}ms` } as CSSProperties} />))}
              </span>
            );
          })}
        </span>
        <span className="tkr-rule" ref={rule} aria-hidden>
          {Array.from({ length: TICKS }, (_, i) => (
            <i
              key={i}
              data-tall={i % 5 === 2}
              ref={(el) => {
                ticks.current[i] = el;
              }}
            />
          ))}
          <b className="tkr-needle" ref={needle} style={{ transform: `translate3d(${(((start - lo) / (hi - lo)) * RULE_W).toFixed(2)}px, 0, 0)` }} />
        </span>
        <span className="tkr-word">{words[third]}</span>
        <span className="tkr-ends" aria-hidden>
          {lo}
          {unit} to {hi}
          {unit}
        </span>
      </span>
    </div>
  );
}

const css = `
.tkr-root {
  --tkr-tone: #d81f3f; --tkr-s: 1.3;
  --tkr-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; display: block; width: calc(182px * var(--tkr-s)); height: calc(218px * var(--tkr-s)); border-radius: calc(22px * var(--tkr-s));
  font: inherit; font-weight: 500; color: #fff; cursor: ew-resize; touch-action: pan-y; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
  box-shadow: 0 30px 50px -30px color-mix(in srgb, var(--tkr-tone) 70%, #000);
}
.tkr-root:focus-visible { outline: 2px solid #fff; outline-offset: 4px; }
.tkr-root[data-live="false"] * { animation-play-state: paused !important; }
.tkr-in { position: absolute; left: 0; top: 0; width: 182px; height: 218px; display: block; border-radius: 22px; overflow: hidden; isolation: isolate; transform: scale(var(--tkr-s)); transform-origin: 0 0; }
.tkr-in::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.18); pointer-events: none; z-index: 3; }

/* the living colour: the tone, a dark heart that beats slowly, a hot floor */
.tkr-bg { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, var(--tkr-tone) 0%, color-mix(in srgb, var(--tkr-tone) 78%, #000) 50%, color-mix(in srgb, var(--tkr-tone) 70%, #ff7a1f) 100%); }
.tkr-bg i { position: absolute; border-radius: 50%; will-change: transform; }
.tkr-bg i:nth-child(1) { left: -14px; top: 14px; width: 210px; height: 190px; background: radial-gradient(closest-side, color-mix(in srgb, var(--tkr-tone) 12%, #0c0206) 0 36%, color-mix(in srgb, var(--tkr-tone) 24%, rgba(12,2,6,.74)) 62%, transparent 100%); animation: tkr-beat 5.4s ease-in-out infinite alternate; }
.tkr-bg i:nth-child(2) { left: -40px; top: 150px; width: 260px; height: 130px; background: radial-gradient(closest-side, color-mix(in srgb, var(--tkr-tone) 40%, #ff9a50) 0 24%, transparent 100%); opacity: .85; animation: tkr-drift 11s ease-in-out infinite alternate; }
@keyframes tkr-beat { from { transform: scale(.9); } to { transform: scale(1.14) translate3d(0, 4px, 0); } }
@keyframes tkr-drift { from { transform: translate3d(8px, -8px, 0) scale(1.08); } to { transform: translate3d(-12px, 12px, 0) scale(.94); } }
.tkr-grain { position: absolute; inset: 0; opacity: .34; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

.tkr-label { position: absolute; left: 13px; top: 12px; right: 12px; display: grid; font-size: 13.5px; line-height: 1.16; letter-spacing: -.008em; }
.tkr-label b { font-weight: 600; }
.tkr-label span { font-weight: 500; color: rgba(255,255,255,.56); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.tkr-word { position: absolute; left: 13px; bottom: 12px; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.62); letter-spacing: -.003em; }
.tkr-ends { position: absolute; right: 13px; bottom: 12px; font-size: 11.5px; font-weight: 500; color: rgba(255,255,255,.4); font-variant-numeric: tabular-nums; }

/* the reading: every dot is there all the time; a dot that is off is simply invisible */
.tkr-read { position: absolute; left: 0; right: 0; top: 66px; display: flex; justify-content: center; align-items: flex-start; gap: 5px; filter: drop-shadow(0 0 5px rgba(255,255,255,.3)); }
.tkr-glyph { display: grid; grid-template-columns: repeat(var(--tkr-cols), 3.9px); grid-auto-rows: 3.9px; place-items: center; }
.tkr-glyph i { display: block; width: 3.1px; height: 3.1px; border-radius: 50%; background: #fff; opacity: 0; transform: scale(.3); transition: opacity 180ms ease var(--tkr-d), transform 320ms var(--tkr-spring) var(--tkr-d); }
.tkr-glyph i[data-on="true"] { opacity: 1; transform: none; }
.tkr-root[data-held="true"] .tkr-glyph i { transition-delay: 0ms; transition-duration: 90ms, 160ms; }

/* the ruler: a tick every 4px, every fifth one taller; the script lifts the ones near the needle */
.tkr-rule { position: absolute; left: 15px; top: 124px; width: 152px; height: 26px; display: flex; align-items: center;
  -webkit-mask: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.tkr-rule i { flex: none; width: 1px; height: 9px; margin: 0 1.5px; border-radius: 1px; background: #fff; opacity: .5; transition: transform 140ms ease-out; }
.tkr-rule i[data-tall="true"] { height: 17px; }
.tkr-needle { position: absolute; left: -1px; top: -3px; width: 1.5px; height: 32px; border-radius: 1px; background: #ffd94a; box-shadow: 0 0 8px rgba(255,217,74,.7); will-change: transform; }
.tkr-root[data-held="true"] .tkr-needle { box-shadow: 0 0 12px rgba(255,217,74,.95); }

@media (prefers-reduced-motion: reduce) {
  .tkr-bg i { animation: none !important; }
  .tkr-glyph i, .tkr-rule i { transition-duration: 1ms; transition-delay: 0ms; }
}
`;
