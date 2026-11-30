"use client";
// Construct Design · dot-digits. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dot-digits

/**
 * DOT DIGITS
 *
 * A number set in round dots, the way a departure board or an old scoreboard
 * writes it. Every glyph is a 6×9 matrix: a dot that is off is a faint ring, a
 * dot that is on is filled and glows a little. When the value changes nothing
 * is swapped: each dot simply turns on or off, and each one waits a little
 * longer the further it is from the top left, so the new number arrives as a
 * wave. Bring the pointer near and the dots under it swell. Click (or press
 * Enter) for the next value. Left alone, it steps through its values by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DotDigits values={[17, 18, 21]} unit="°" label="Outside now" />
 *   <DotDigits values={[64]} unit="%" label="Battery" tone="#16868a" autoplay={false} />
 *
 * Props
 *   values    the readings it steps through (whole numbers)   [17, 18, 21, 24, 19, 12]
 *   unit      "°", "%" or "" after the number                 "°"
 *   label     the small line under it ("" hides it)           "Outside now"
 *   tone      the pool of light behind the digits             "#e0185c"
 *   pitch     the distance from dot to dot, in px             13
 *   interval  ms between two values while it plays by itself  2600
 *   onChange  called with the new value when a person changes it
 *   sound     a short run of ticks as the dots relight        true
 *   autoplay  steps by itself while nobody is on it           true
 *
 * Keyboard: it is one button; Enter or Space shows the next value.
 * Reduced motion: the dots change at once, nothing steps by itself, no swell.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  values?: number[];
  unit?: "°" | "%" | "";
  label?: string;
  tone?: string;
  pitch?: number;
  interval?: number;
  onChange?: (value: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* six columns, nine rows; "#" is a lit dot */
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

const DEFAULTS = [17, 18, 21, 24, 19, 12];

export default function DotDigits({ values = DEFAULTS, unit = "°", label = "Outside now", tone = "#e0185c", pitch = 13, interval = 2600, onChange, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const blip = useBlip(sound);
  const list = values.length ? values.map((v) => Math.round(v)) : [0];
  const [n, setN] = useState(0);
  const [wave, setWave] = useState(0); // counts changes; the wave's delays only apply right after one
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const busy = useRef(false); // a pointer is on it, or it has the keyboard
  const at = useRef(0);
  const spots = useRef<{ el: HTMLElement; x: number; y: number }[]>([]);
  const frame = useRef(0);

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
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const step = useCallback(
    (quiet = false) => {
      const to = (at.current + 1) % list.length;
      at.current = to;
      setN(to);
      setWave((w) => w + 1);
      if (!quiet) {
        onChange?.(list[to]);
        blip([0, 1, 2, 3, 4, 5, 6].map((i) => ({ f: 1250 + i * 130, d: 0.016, g: 0.02, at: i * 0.042 })));
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [list.join(","), onChange, blip],
  );

  /* by itself, while nobody is on it */
  useEffect(() => {
    if (!autoplay || !live || calm || list.length < 2) return;
    const id = setInterval(() => {
      if (!busy.current) step(true);
    }, Math.max(900, interval));
    return () => clearInterval(id);
  }, [autoplay, live, calm, interval, step, list.length]);

  /* ---- the swell: every dot gets a number from 0 to 1 for how near the pointer is */
  const measure = () => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const k = r.width / el.offsetWidth || 1; // the gallery may scale the tile
    spots.current = Array.from(el.querySelectorAll<HTMLElement>("[data-dot]")).map((d) => {
      const b = d.getBoundingClientRect();
      return { el: d, x: (b.left + b.width / 2 - r.left) / k, y: (b.top + b.height / 2 - r.top) / k };
    });
  };
  const swell = (e: RPointerEvent<HTMLButtonElement>) => {
    if (calm || e.pointerType === "touch") return;
    const el = root.current;
    if (!el) return;
    if (!spots.current.length) measure();
    const r = el.getBoundingClientRect();
    const k = r.width / el.offsetWidth || 1;
    const px = (e.clientX - r.left) / k;
    const py = (e.clientY - r.top) / k;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const reach = pitch * 4.2;
      for (const s of spots.current) {
        const d = Math.hypot(s.x - px, s.y - py);
        const v = d > reach ? 0 : Math.pow(1 - d / reach, 1.6);
        s.el.style.setProperty("--ddg-s", v.toFixed(3));
      }
    });
  };
  const calmDown = () => {
    cancelAnimationFrame(frame.current);
    for (const s of spots.current) s.el.style.setProperty("--ddg-s", "0");
    spots.current = [];
  };

  const width = Math.max(...list.map((v) => String(v).length));
  const value = list[n % list.length];
  const text = String(value).padStart(width, " ") + unit;

  return (
    <button
      ref={root}
      type="button"
      className="ddg-root"
      data-live={live}
      data-wave={wave > 0}
      aria-label={`${value}${unit}${label ? `, ${label}` : ""}. Next reading`}
      style={{ "--ddg-tone": tone, "--ddg-pitch": `${pitch}px` } as CSSProperties}
      onClick={() => step()}
      onPointerEnter={() => {
        busy.current = true;
        measure();
      }}
      onPointerMove={swell}
      onPointerLeave={() => {
        busy.current = false;
        calmDown();
      }}
      onFocus={() => (busy.current = true)}
      onBlur={() => (busy.current = false)}
    >
      <style>{css}</style>
      <span className="ddg-glow" aria-hidden />
      <span className="ddg-digits" aria-hidden>
        {text.split("").map((ch, g) => {
          const rows = FONT[ch] ?? FONT[" "];
          return (
            <span key={g} className="ddg-glyph" style={{ "--ddg-cols": rows[0].length } as CSSProperties}>
              {rows.map((row, r) => row.split("").map((bit, c) => <i key={`${r}-${c}`} data-dot data-on={bit === "#"} style={{ "--ddg-d": `${g * 80 + (r + c) * 22}ms` } as CSSProperties} />))}
            </span>
          );
        })}
      </span>
      {label ? <span className="ddg-label">{label}</span> : null}
    </button>
  );
}

const css = `
.ddg-root {
  --ddg-tone: #e0185c; --ddg-pitch: 13px;
  --ddg-spring: cubic-bezier(.3,1.28,.42,1);
  position: relative; display: grid; justify-items: center; gap: calc(var(--ddg-pitch) * 1.7); margin: 0; border: 0; background: none; cursor: pointer;
  padding: calc(var(--ddg-pitch) * 2.6) calc(var(--ddg-pitch) * 4.4) calc(var(--ddg-pitch) * 2.2); border-radius: 30px;
  font: inherit; color: #fff; -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; touch-action: manipulation; isolation: isolate;
}
.ddg-root:focus-visible { outline: 2px solid #fff; outline-offset: -2px; }
.ddg-root[data-live="false"] * { animation-play-state: paused !important; }
/* the pool of light behind the number */
.ddg-glow { position: absolute; left: 50%; top: 46%; width: 132%; height: 150%; transform: translate(-50%, -50%); z-index: -1; pointer-events: none; border-radius: 50%;
  background: radial-gradient(closest-side, var(--ddg-tone) 0%, color-mix(in srgb, var(--ddg-tone) 78%, transparent) 24%, color-mix(in srgb, var(--ddg-tone) 30%, transparent) 58%, transparent 100%);
  animation: ddg-breathe 6.5s ease-in-out infinite alternate; }
@keyframes ddg-breathe { from { opacity: .72; transform: translate(-50%, -50%) scale(.94); } to { opacity: 1; transform: translate(-52%, -48%) scale(1.06); } }
.ddg-digits { display: inline-flex; align-items: flex-start; gap: calc(var(--ddg-pitch) * 1.5); }
.ddg-glyph { display: grid; grid-template-columns: repeat(var(--ddg-cols), var(--ddg-pitch)); grid-auto-rows: var(--ddg-pitch); place-items: center; }
.ddg-glyph i { --ddg-s: 0; display: block; width: calc(var(--ddg-pitch) * .71); height: calc(var(--ddg-pitch) * .71); border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.22); background: rgba(255,255,255,0); transform: scale(.66); opacity: .42; scale: calc(1 + .75 * var(--ddg-s));
  transition: transform 420ms var(--ddg-spring), background-color 220ms ease, box-shadow 220ms ease, opacity 220ms ease, scale 200ms cubic-bezier(.2,.8,.2,1); }
/* only right after a change does each dot wait its turn; the swell never waits */
.ddg-root[data-wave="true"] .ddg-glyph i { transition-delay: var(--ddg-d), var(--ddg-d), var(--ddg-d), var(--ddg-d), 0ms; }
.ddg-glyph i[data-on="true"] { background: #fff; box-shadow: inset 0 0 0 1px #fff, 0 0 calc(var(--ddg-pitch) * .9) rgba(255,255,255,.36); transform: scale(1); opacity: 1; }
.ddg-root:active .ddg-digits { transform: scale(.985); }
.ddg-digits { transition: transform 300ms var(--ddg-spring); }
.ddg-label { font-size: 14px; font-weight: 500; letter-spacing: -.003em; line-height: 1; color: rgba(255,255,255,.66); }
@media (prefers-reduced-motion: reduce) {
  .ddg-glow { animation: none; }
  .ddg-glyph i, .ddg-root[data-wave="true"] .ddg-glyph i { transition-duration: 1ms; transition-delay: 0ms; }
}
`;
