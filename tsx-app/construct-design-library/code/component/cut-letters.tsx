"use client";
// Construct Design · cut-letters. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=cut-letters

/**
 * CUT LETTERS
 *
 * A word whose letters are pieces of cut paper: wide, heavy, each a little
 * crooked, each with its own colour, grain and shadow. They move the way
 * paper is animated on a table, in stop-motion: twelve poses a second, each
 * one held, nothing glides.
 *
 * Press the word: the letters jump off one after another and land again one
 * by one, each in a new colour and at a new slant, with a paper tap as it
 * lands. Left alone, one letter at a time is lifted and put back, and now and
 * then the whole word reshuffles by itself.
 *
 *   <CutLetters />
 *   <CutLetters word="Ciao" palette="market" fps={8} />
 *
 * Props
 *   word      the word, up to about nine letters          "Moves"
 *   palette   "lido" | "market" | "ink"                   "lido"
 *   fps       poses a second, 6 to 14                     12
 *   sound     a tiny paper tap as each letter lands       true
 *   onShuffle called when a reshuffle starts
 *
 * The letters use your page's own font at its heaviest weight, stretched wide.
 * Keyboard: the word is one button; Enter or Space reshuffles it.
 * Reduced motion: no loop; a press swaps colours and slants at once.
 * The loop pauses off screen and in a hidden tab; the reshuffle by itself
 * waits about six seconds after a real press.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, type CSSProperties } from "react";

type Palette = "lido" | "market" | "ink";
type Props = {
  word?: string;
  palette?: Palette;
  fps?: number;
  sound?: boolean;
  onShuffle?: () => void;
};

const PAPERS: Record<Palette, string[]> = {
  lido: ["#e9462f", "#f5c63c", "#1fa5ba", "#f29ab5", "#25408f"],
  market: ["#1b2550", "#e9462f", "#f29ab5", "#f5c63c", "#63b790"],
  ink: ["#17181a", "#17181a", "#e9462f", "#17181a", "#17181a"],
};

/* Sound: a short burst of filtered noise, like card put down on a table.
   Delete this hook and its calls to make it silent. */
function useTap(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (pitch: number, gain = 0.04) => {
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
        const d = 0.045;
        const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
        const n = a.createBufferSource();
        n.buffer = buf;
        const bp = a.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(pitch, t);
        bp.frequency.exponentialRampToValueAtTime(pitch * 0.55, t + d);
        bp.Q.value = 0.9;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(gain, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        n.connect(bp).connect(amp).connect(a.destination);
        n.start(t);
        n.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* How letter i lies in arrangement a: which paper, what slant, how far off the line. */
const paperOf = (pal: string[], i: number, a: number) => pal[(i * 2 + a * 3) % pal.length];
const slantOf = (i: number, a: number) => (((i * 37 + a * 53) % 9) - 4) * 0.85;
const dropOf = (i: number, a: number) => (((i * 29 + a * 17) % 5) - 2) * 0.012;

/* The poses, in em and degrees. A letter that is lifted and put back (idle): */
const PEEK_Y = [-0.05, -0.1, -0.13, -0.13, -0.13, -0.13, -0.09, -0.04, 0];
const PEEK_R = [-3, -6, -7, -7, 5, 6, 3, 1, 0];
const PEEK_L = [0.4, 0.8, 1, 1, 1, 1, 0.7, 0.3, 0];
/* one that jumps off: */
const OFF_Y = [-0.12, -0.34, -0.62, -0.95, -1.3];
const OFF_R = [10, 24, 40, 58, 78];
const OFF_O = [1, 1, 1, 0.55, 0];
/* and one that lands: */
const ON_Y = [-0.9, -0.55, -0.28, -0.08, 0];
const ON_R = [30, 18, 9, 3, 0];
const ON_L = [1, 1, 0.8, 0.4, 0];

const r3 = (n: number) => Math.round(n * 1000) / 1000;

export default function CutLetters({ word = "Moves", palette = "lido", fps = 12, sound = true, onShuffle }: Props) {
  const tap = useTap(sound);
  const root = useRef<HTMLButtonElement>(null);
  const nodes = useRef<(HTMLSpanElement | null)[]>([]);
  const letters = Array.from(word.trim().slice(0, 12) || "Moves");
  const n = letters.length;
  const pal = PAPERS[palette] ?? PAPERS.lido;
  const rate = Math.max(6, Math.min(14, fps));
  /* wide heavy letters: the size comes from how many there are */
  const size = Math.round(Math.max(40, Math.min(112, 372 / (n * 0.8 + 0.3))));
  const st = useRef({ arr: 0, f: 0, shuffle: -1, peek: -1, peekAt: 0, loud: false, touched: -1e9, next: 42 });
  const shown = useRef<number[]>([]);

  /* Draw letter i at slant/offset/lift/opacity, in arrangement a. */
  const put = useCallback(
    (i: number, a: number, y: number, rot: number, lift: number, op: number) => {
      const el = nodes.current[i];
      if (!el) return;
      el.style.transform = `translate(0, ${r3(dropOf(i, a) + y)}em)`;
      el.style.filter = `drop-shadow(${r3(0.8 + lift * 3.2)}px ${r3(1.3 + lift * 6)}px ${r3(0.6 + lift * 4)}px rgba(20, 20, 22, ${r3(0.4 - lift * 0.14)}))`;
      el.style.opacity = String(op);
      el.style.zIndex = lift > 0.05 ? "2" : "0";
      el.style.setProperty("--ctl-c", paperOf(pal, i, a));
      const turn = el.firstElementChild as HTMLElement | null;
      if (turn) turn.style.transform = `rotate(${r3(slantOf(i, a) + rot)}deg)`;
      shown.current[i] = a;
    },
    [pal],
  );

  const rest = useCallback(() => {
    for (let i = 0; i < n; i++) put(i, st.current.arr, 0, 0, 0, 1);
  }, [n, put]);

  const tick = useCallback(
    (now: number) => {
      const s = st.current;
      s.f += 1;
      if (s.shuffle >= 0) {
        /* every letter jumps off (two poses apart), then they land (three apart) */
        const p = s.shuffle;
        const landFrom = n * 2 + 4;
        for (let i = 0; i < n; i++) {
          const dir = i % 2 === 0 ? 1 : -1;
          const a = p - i * 2;
          const b = p - (landFrom + i * 3);
          if (b >= 5) put(i, s.arr + 1, 0, 0, 0, 1);
          else if (b >= 0) {
            put(i, s.arr + 1, ON_Y[b], -dir * ON_R[b], ON_L[b], 1);
            if (b === 4 && s.loud) tap(1500 + i * 130, 0.04);
          } else if (a >= 5) put(i, s.arr, OFF_Y[4], dir * OFF_R[4], 1, 0);
          else if (a >= 0) put(i, s.arr, OFF_Y[a], dir * OFF_R[a], 1, OFF_O[a]);
        }
        s.shuffle += 1;
        if (p >= landFrom + (n - 1) * 3 + 5) {
          s.shuffle = -1;
          s.arr += 1;
          s.next = s.f + 96;
        }
        return;
      }
      /* idle: one letter at a time is lifted and put back */
      if (s.peek >= 0) {
        const k = s.f - s.peekAt;
        if (k >= PEEK_Y.length) s.peek = -1;
        else put(s.peek, s.arr, PEEK_Y[k], PEEK_R[k], PEEK_L[k], 1);
      } else if (s.f % 15 === 0) {
        s.peek = (Math.floor(s.f / 15) * 3) % n;
        s.peekAt = s.f;
      }
      /* and now and then the word reshuffles by itself, silently */
      if (s.f >= s.next && s.peek < 0 && now - s.touched > 6000) {
        s.shuffle = 0;
        s.loud = false;
      }
    },
    [n, put, tap],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    st.current.shuffle = -1;
    st.current.peek = -1;
    rest();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.calm = "true";
      return;
    }
    let raf = 0;
    let last = 0;
    let seen = true;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 1000 / rate) return;
      last = t - ((t - last) % (1000 / rate));
      tick(performance.now());
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [rest, tick, rate]);

  const press = () => {
    const s = st.current;
    s.touched = performance.now();
    onShuffle?.();
    if (root.current?.dataset.calm === "true") {
      s.arr += 1;
      rest();
      tap(1700, 0.04);
      return;
    }
    if (s.shuffle >= 0) return; // already in the air
    if (s.peek >= 0) put(s.peek, s.arr, 0, 0, 0, 1);
    s.peek = -1;
    s.shuffle = 0;
    s.loud = true;
    tap(2600, 0.03);
  };

  return (
    <button ref={root} type="button" className="ctl-root" aria-label={`${word}. Reshuffle the letters`} onClick={press} style={{ "--ctl-size": `${size}px` } as CSSProperties}>
      <style>{css}</style>
      <span className="ctl-row" aria-hidden>
        {letters.map((ch, i) => (
          <span
            key={`${i}${ch}`}
            ref={(el) => {
              nodes.current[i] = el;
            }}
            className="ctl-l"
            style={{ "--ctl-c": paperOf(pal, i, 0), transform: `translate(0, ${r3(dropOf(i, 0))}em)` } as CSSProperties}
          >
            <span className="ctl-t" style={{ transform: `rotate(${r3(slantOf(i, 0))}deg)` }}>
              <span className="ctl-g">{ch === " " ? " " : ch}</span>
            </span>
          </span>
        ))}
      </span>
    </button>
  );
}

const css = `
.ctl-root {
  position: relative; display: grid; place-items: center; margin: 0; border: 0; background: none; cursor: pointer;
  padding: 34px 18px 30px; border-radius: 18px; color: inherit; font: inherit; font-family: inherit;
  -webkit-tap-highlight-color: transparent; outline: none; user-select: none; -webkit-user-select: none;
}
.ctl-root:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.ctl-row { display: flex; align-items: baseline; font-size: var(--ctl-size); font-weight: 900; line-height: .9; letter-spacing: 0; white-space: nowrap; }
/* outer: where it is and its shadow. middle: its slant. inner: the paper. */
.ctl-l { position: relative; display: inline-block; margin: 0 .1em; filter: drop-shadow(.8px 1.3px .6px rgba(20, 20, 22, .4)); will-change: transform; }
.ctl-t { display: inline-block; transform-origin: 50% 62%; }
.ctl-g {
  display: inline-block; transform: scaleX(1.3); transform-origin: 50% 50%;
  color: transparent; -webkit-text-fill-color: transparent;
  background-color: var(--ctl-c);
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 -.16'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"), linear-gradient(160deg, rgba(255, 255, 255, .1), rgba(0, 0, 0, .08));
  -webkit-background-clip: text; background-clip: text;
}
.ctl-root:active .ctl-row { transform: translateY(1px); }
`;
