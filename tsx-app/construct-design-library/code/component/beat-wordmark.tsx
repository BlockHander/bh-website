"use client";
// Construct Design · beat-wordmark. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=beat-wordmark

/**
 * BEAT WORDMARK
 *
 * A word that always fills its box's width, in a heavy wide grotesk, and
 * whose letters pump to a beat like the bands of a meter: the first letters
 * jump on the kick, the middle ones on the snare, the last ones on the
 * off-beat hats, each falling back slower than it rose, like a VU needle.
 * Press it (or Enter / Space) for the drop: every letter jumps at once,
 * lands with a squash, and a low thump plays. Under the word, a small line
 * keeps time: the tempo and four beat marks that light on the count.
 * Left alone, it drops by itself every few bars, silently.
 *
 * One file, React only. Loads Archivo (the face IS the component) from
 * Google Fonts; falls back to Arial Black if it can't.
 *
 *   <BeatWordmark />
 *   <BeatWordmark word="HAVEN" color="#d7ff1f" bpm={128} />
 *
 * Props
 *   word      the word (fitted to the width, any length)       "VIGIL"
 *   color     the colour of the letters and the beat marks     "#ff2b1f"
 *   bpm       the tempo                                        120
 *   caption   the small line on the right                      "Press for the drop"
 *   sound     a low thump on the drop                          true
 *   autoplay  drops by itself while nobody is on it            true
 *   onDrop    called on every drop the visitor makes
 *
 * Keyboard: Tab to the word, Enter or Space drops.
 * Reduced motion: the letters and the beat marks stand still.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  word?: string;
  color?: string;
  bpm?: number;
  caption?: string;
  sound?: boolean;
  autoplay?: boolean;
  onDrop?: () => void;
};

/* Sound: a low thump, made in the browser. Silent when `sound` is false, when
   <html data-cd-mute="1">, and until the visitor has interacted. */
function useThump(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
    if (!on || typeof window === "undefined") return;
    if (document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime;
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.06, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.frequency.setValueAtTime(130, t);
      o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.13);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

const env = (x: number, k: number) => (x < 0.04 ? x / 0.04 : Math.exp(-(x - 0.04) * k));
const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const r3 = (n: number) => Math.round(n * 1000) / 1000;

export default function BeatWordmark({
  word = "VIGIL",
  color = "#ff2b1f",
  bpm = 120,
  caption = "Press for the drop",
  sound = true,
  autoplay = true,
  onDrop,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const letters = useRef<(HTMLSpanElement | null)[]>([]);
  const marks = useRef<(HTMLSpanElement | null)[]>([]);
  const dropAt = useRef(-1e9);
  const lastTouch = useRef(-1e9);
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;
  const autoRef = useRef(autoplay);
  autoRef.current = autoplay;
  const [dropped, setDropped] = useState(0);
  const thump = useThump(sound);
  const chars = word.toUpperCase().split("");

  /* fit: the word always runs edge to edge */
  useEffect(() => {
    const root = rootRef.current;
    const line = lineRef.current;
    if (!root || !line) return;
    let dead = false;
    const fit = () => {
      if (dead) return;
      line.style.fontSize = "100px";
      const w = line.offsetWidth || 1;
      line.style.fontSize = `${r3((100 * (line.parentElement?.clientWidth || root.clientWidth)) / w)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(root);
    void document.fonts?.ready.then(fit);
    document.fonts?.addEventListener?.("loadingdone", fit);
    return () => {
      dead = true;
      ro.disconnect();
      document.fonts?.removeEventListener?.("loadingdone", fit);
    };
  }, [word]);

  /* the meter: one band per letter */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let clock = 0;
    let nextAuto = 4.2;
    const n = letters.current.length;
    const lvl = new Array(n).fill(0);
    const io = new IntersectionObserver(([x]) => (visible = x.isIntersecting));
    io.observe(root);
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      clock += dt;
      const beat = (clock * bpmRef.current) / 60;
      // self-play: a silent drop every few bars, only while nobody is on it
      if (autoRef.current && now - lastTouch.current > 6000 && clock > nextAuto) {
        dropAt.current = now;
        nextAuto = clock + 6.4;
      } else if (clock > nextAuto) nextAuto = clock + 6.4;
      const since = (now - dropAt.current) / 1000;
      const jump = since < 0.52 ? Math.sin((since / 0.52) * Math.PI) : 0;
      const land = since > 0.52 && since < 1.05 ? Math.exp(-(since - 0.52) / 0.09) : 0;
      const kick = env(beat % 1, 5.2);
      const snare = env(((beat + 1) / 2) % 1, 6.5) * (Math.floor(beat) % 2 === 1 ? 1 : 0.25);
      const hat = env(((beat * 2 + 1) % 2) / 2, 9);
      const fs = parseFloat(lineRef.current?.style.fontSize || "100") || 100;
      for (let i = 0; i < n; i++) {
        const el = letters.current[i];
        if (!el) continue;
        const b = n > 1 ? i / (n - 1) : 0.5;
        const lo = Math.pow(1 - b, 1.4);
        const hi = Math.pow(b, 1.4);
        const mid = Math.max(0, 1 - Math.abs(b - 0.5) * 2);
        const vary = 0.72 + 0.28 * hash(i, Math.floor(beat));
        const target = (lo * kick + mid * snare * 0.95 + hi * hat * 0.8) * vary + 0.05 * Math.sin(clock * 2.3 + i * 1.7);
        lvl[i] = target > lvl[i] ? target : Math.max(target, lvl[i] - dt * 2.6);
        const sy = 1 + 0.32 * lvl[i] + 0.42 * jump - 0.24 * land;
        const sx = 1 - 0.05 * lvl[i] - 0.05 * jump + 0.09 * land;
        el.style.transform = `translateY(${r3(-jump * fs * 0.2)}px) scale(${r3(sx)}, ${r3(sy)})`;
      }
      const cur = Math.floor(beat) % 4;
      marks.current.forEach((m, i) => m && (m.dataset.on = i === cur || since < 0.3 ? "1" : "0"));
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [word]);

  const drop = () => {
    lastTouch.current = performance.now();
    dropAt.current = performance.now();
    setDropped((d) => d + 1);
    thump();
    onDrop?.();
  };

  return (
    <div ref={rootRef} className="bwm-root" style={{ "--bwm-c": color } as CSSProperties}>
      <style>{css}</style>
      <button type="button" className="bwm-hit" onClick={drop} onPointerEnter={() => (lastTouch.current = performance.now())} aria-label={`${word}. ${caption}`}>
        <span ref={lineRef} className="bwm-line" style={{ fontSize: `calc(100cqi / ${chars.length} / .86)` }} aria-hidden="true">
          {chars.map((c, i) => (
            <span
              key={i}
              ref={(el) => {
                letters.current[i] = el;
              }}
              className="bwm-l"
            >
              {c}
            </span>
          ))}
        </span>
      </button>
      <div className="bwm-meta" aria-hidden="true">
        <span className="bwm-bpm">
          {bpm} BPM
          <span className="bwm-marks" data-drops={dropped}>
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                ref={(el) => {
                  marks.current[i] = el;
                }}
                className="bwm-mark"
                data-on={i === 0 ? "1" : "0"}
              />
            ))}
          </span>
        </span>
        <span>{caption}</span>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap');
.bwm-root {
  --bwm-c: #ff2b1f;
  container-type: inline-size;
  width: 100%; max-width: 640px; padding: 0 18px; box-sizing: border-box;
  display: flex; flex-direction: column; align-items: stretch; gap: 14px;
  color: var(--bwm-c); font-family: inherit;
}
.bwm-hit {
  display: block; width: 100%; padding: 0; margin: 0; border: 0; background: none; color: inherit; cursor: pointer;
  border-radius: 4px; -webkit-tap-highlight-color: transparent;
}
.bwm-hit:focus-visible { outline: 2px solid var(--bwm-c); outline-offset: 8px; }
.bwm-line {
  display: inline-flex; white-space: nowrap; padding-top: .24em;
  font-family: "Archivo", "Archivo Black", "Arial Black", sans-serif; font-weight: 900; font-stretch: 125%;
  line-height: .74; letter-spacing: -.055em;
}
.bwm-l { display: inline-block; transform-origin: 50% 96%; will-change: transform; }
.bwm-meta {
  display: flex; justify-content: space-between; align-items: center;
  font-size: 11px; font-weight: 600; letter-spacing: .01em; font-variant-numeric: tabular-nums;
}
.bwm-bpm { display: inline-flex; align-items: center; gap: 10px; }
.bwm-marks { display: inline-flex; gap: 4px; }
.bwm-mark { width: 10px; height: 4px; background: var(--bwm-c); opacity: .25; transition: opacity .12s; }
.bwm-mark[data-on="1"] { opacity: 1; transition: none; }
@media (prefers-reduced-motion: reduce) {
  .bwm-l { transform: none !important; }
}
`;
