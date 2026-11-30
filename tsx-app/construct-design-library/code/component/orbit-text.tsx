"use client";
// Construct Design · orbit-text. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=orbit-text

/**
 * ORBIT TEXT
 *
 * A rotating text seal, the round "Open for new work" badge. An uppercase phrase is set on a circle and
 * repeated until it closes the ring exactly, inside a fixed bezel of ticks. In the middle sits an inked
 * disc with a second, mono phrase turning the other way, and a glyph at the centre: a wire globe that
 * turns, a four-point sparkle or an arrow. With one ring it is a single phrase around a plain disc.
 *
 * Point at it (or focus it) and it speeds up and draws in, the outer ring tightening while the disc swells
 * to meet it; the arrow nudges outward. Click and it brakes through zero and turns back the other way, with
 * a soft tick. Left alone it swells and reverses by itself every few seconds. Up to 284px wide, square.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <OrbitText text="Open for new work" inner="Booking spring 2027" onTurn={(d) => console.log(d)} />
 *   <OrbitText rings={1} glyph="arrow" ink="#0e3b2c" paper="#f4efe4" />
 *
 * Props
 *   text      the outer phrase, repeated to                                 "Open for new work"
 *             fill the circle (keep it short)
 *   inner     the inner phrase, on the inked disc (two rings only)          "Booking spring 2027"
 *   glyph     the centre: "sparkle", "globe" or "arrow"                     "globe"
 *   ink       outer type, ticks and the disc                                "#16150f"
 *   paper     the type on the disc and the glyph                            "#ede7da"
 *   rings     1: one ring around a plain disc.                              2
 *             2: two rings, counter-turning
 *   turn      seconds for one slow turn of the outer ring                   18
 *   autoplay  swells and reverses by itself while nobody touches it         true
 *   sound     a soft tick on each reversal (only after a first click)       true
 *   label     what the button says to a screen reader                       "Open for new work. Booking spring 2027."
 *   onTurn    called with the new direction (1 or -1) when it reverses      none
 *
 * Keys: it is a button; Enter or Space reverses it, Right or Down turns it clockwise, Left or Up turns it
 * back. Reduced motion: it stands still and the sparkle stops twinkling.
 */
import { useCallback, useEffect, useRef } from "react";
import type { CSSProperties, KeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

type Glyph = "sparkle" | "globe" | "arrow";

export type OrbitTextProps = {
  /** The outer phrase. It is repeated to fill the circle, so keep it short. */
  text?: string;
  /** The inner phrase, on the inked disc (two rings only). */
  inner?: string;
  /** The centre: a four-point sparkle, a turning globe or an arrow. */
  glyph?: Glyph;
  /** The ink: outer type, ticks and the disc. */
  ink?: string;
  /** The paper: the type on the disc and the glyph. */
  paper?: string;
  /** 1: one ring around a plain disc. 2: two rings, counter-rotating. */
  rings?: 1 | 2;
  /** Seconds for one slow turn of the outer ring. */
  turn?: number;
  /** Swells and reverses by itself now and then while nobody touches it. */
  autoplay?: boolean;
  sound?: boolean;
  /** What the button says to a screen reader. */
  label?: string;
  /** Called with the new direction when the seal is clicked. */
  onTurn?: (direction: 1 | -1) => void;
};

const C = 150; // viewBox centre (300 x 300)
const R_OUT = 124; // outer baseline: caps stand outward from it
const R_IN = 76; // inner baseline
const DISC = 99; // the inked disc
const SEP = " ✦ ";

/* A circle as a path that starts at 12 o'clock and runs clockwise: text reads round it upright at the top. */
const ring = (r: number) => `M${C} ${C - r}A${r} ${r} 0 1 1 ${C} ${C + r}A${r} ${r} 0 1 1 ${C} ${C - r}`;

/* Repeat the phrase as many whole times as fit at roughly the tracking we want; textLength then closes the seam exactly. */
function fill(phrase: string, r: number, size: number, em: number) {
  const unit = (phrase.trim() + SEP).toUpperCase();
  const len = 2 * Math.PI * r;
  const n = Math.max(1, Math.round(len / (unit.length * size * em)));
  return { text: unit.repeat(n), len: len - 0.5 };
}

const SPARK = (r: number, k: number) => `M0 ${-r}Q${k} ${-k} ${r} 0Q${k} ${k} 0 ${r}Q${-k} ${k} ${-r} 0Q${-k} ${-k} 0 ${-r}Z`;

export default function OrbitText({
  text = "Open for new work",
  inner = "Booking spring 2027",
  glyph = "globe",
  ink = "#16150f",
  paper = "#ede7da",
  rings = 2,
  turn = 18,
  autoplay = true,
  sound = true,
  label = "Open for new work. Booking spring 2027.",
  onTurn,
}: OrbitTextProps) {
  const btn = useRef<HTMLButtonElement>(null);
  const outerRef = useRef<SVGGElement>(null);
  const innerRef = useRef<SVGGElement>(null);
  const glyphRef = useRef<SVGGElement>(null);
  const meridians = useRef<(SVGEllipseElement | null)[]>([]);
  const live = useRef({ turn, autoplay, sound, onTurn, glyph });
  live.current = { turn, autoplay, sound, onTurn, glyph };
  const st = useRef({ dir: 1 as 1 | -1, hover: 0, lastInput: -1e9, kick: 0 });
  const audio = useRef<AudioContext | null>(null);

  const two = rings === 2;
  const outer = fill(text, R_OUT, 15, 0.92);
  const innerFill = fill(inner, R_IN, 12.5, 0.75);

  const tick = useCallback((up: boolean) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current ?? (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(up ? 900 : 1300, t);
      o.frequency.exponentialRampToValueAtTime(up ? 1350 : 820, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.05);
    } catch {
      /* silent */
    }
  }, []);

  useEffect(() => () => void audio.current?.close(), []);

  useEffect(() => {
    const el = btn.current;
    const og = outerRef.current;
    if (!el || !og) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let raf = 0;
    let last = 0;
    let a = 0; // outer angle, degrees
    let b = 0; // inner angle
    let g = 0; // globe phase
    let v = 0; // signed speed, in "base speeds" (1 = one turn per `turn` seconds)
    let h = 0; // eased hover 0..1
    let nextDemo = performance.now() + 3200;
    let demoUntil = 0;
    let dead = false;

    const frame = (now: number) => {
      raf = 0;
      if (dead || !visible || document.hidden) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const s = st.current;
      // Autoplay: every ~7 s when idle, swell for a moment, then turn back.
      if (live.current.autoplay && now - s.lastInput > 6000) {
        if (now > nextDemo) {
          demoUntil = now + 1500;
          nextDemo = now + 7200;
        }
        if (demoUntil && now > demoUntil) {
          demoUntil = 0;
          s.dir = s.dir === 1 ? -1 : 1;
        }
      } else demoUntil = 0;
      const hoverT = Math.max(s.hover, demoUntil ? 1 : 0);
      h += (hoverT - h) * (1 - Math.exp(-dt * 7));
      // Speed eases to its target: a reversal brakes through zero instead of snapping.
      const target = s.dir * (1 + 2.8 * hoverT);
      v += (target - v) * (1 - Math.exp(-dt * 2.6));
      const base = 360 / Math.max(2, live.current.turn);
      a = (a + v * base * dt) % 360;
      b = (b - v * base * 1.4 * dt) % 360;
      g += v * dt * 1.6;
      // "Tightens": the outer ring draws in, the inner disc swells to meet it.
      og.style.transform = `rotate(${a.toFixed(2)}deg) scale(${(1 - 0.055 * h).toFixed(4)})`;
      const ig = innerRef.current;
      if (ig) ig.style.transform = `rotate(${b.toFixed(2)}deg) scale(${(1 + 0.03 * h).toFixed(4)})`;
      const gl = glyphRef.current;
      if (gl) {
        const kind = live.current.glyph;
        const rot = kind === "sparkle" ? a * 0.5 : 0;
        const nudge = kind === "arrow" ? h * 6 : 0;
        gl.style.transform = `translate(${nudge.toFixed(2)}px,${(-nudge).toFixed(2)}px) rotate(${rot.toFixed(2)}deg) scale(${(1 + 0.1 * h).toFixed(4)})`;
        if (kind === "globe") {
          // A wire globe turning: each meridian is one ellipse squashed by cos of its longitude.
          meridians.current.forEach((m, i) => {
            if (m) m.style.transform = `scaleX(${Math.cos(g + (i * Math.PI) / 3).toFixed(4)})`;
          });
        }
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf && visible && !document.hidden && !reduce.matches) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    if (reduce.matches) {
      meridians.current.forEach((m, i) => m && (m.style.transform = `scaleX(${Math.cos(0.5 + (i * Math.PI) / 3).toFixed(3)})`));
    }
    el.setAttribute("data-on", "");
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
    });
    io.observe(el);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const touch = () => (st.current.lastInput = performance.now());
  const setDir = (d: 1 | -1) => {
    touch();
    if (st.current.dir === d) return;
    st.current.dir = d;
    btn.current?.setAttribute("data-dir", d === 1 ? "cw" : "ccw");
    tick(d === 1);
    live.current.onTurn?.(d);
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      setDir(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      setDir(-1);
    }
  };
  const enter = (e: ReactPointerEvent<HTMLButtonElement>) => {
    touch();
    if (e.pointerType === "mouse") st.current.hover = 1;
  };
  const leave = () => {
    touch();
    st.current.hover = 0;
  };

  const ticks = Array.from({ length: 72 }, (_, i) => i);

  return (
    <button
      ref={btn}
      type="button"
      className="orb-root"
      data-rings={two ? "2" : "1"}
      aria-label={`${label} Press to reverse the turn.`}
      style={{ "--orb-ink": ink, "--orb-paper": paper } as CSSProperties}
      onClick={() => setDir(st.current.dir === 1 ? -1 : 1)}
      onKeyDown={onKey}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onPointerDown={touch}
      onFocus={() => (st.current.hover = 1)}
      onBlur={() => (st.current.hover = 0)}
    >
      <style>{CSS}</style>
      <svg viewBox="0 0 300 300" className="orb-svg" aria-hidden="true">
        <defs>
          <path id="orb-p-out" d={ring(R_OUT)} />
          <path id="orb-p-in" d={ring(R_IN)} />
        </defs>
        <circle cx={C} cy={C} r={147} className="orb-hair" />
        <g className="orb-ticks">
          {ticks.map((i) => (
            <line key={i} x1={C} x2={C} y1={C - 112} y2={C - (i % 6 === 0 ? 105.5 : 108.5)} transform={`rotate(${i * 5} ${C} ${C})`} />
          ))}
        </g>
        <g ref={outerRef} className="orb-spin">
          <text className="orb-out">
            <textPath href="#orb-p-out" textLength={outer.len} lengthAdjust="spacing">
              {outer.text}
            </textPath>
          </text>
        </g>
        <circle cx={C} cy={C} r={two ? DISC : DISC - 6} className="orb-disc" />
        {two ? (
          <g ref={innerRef} className="orb-spin">
            <text className="orb-in">
              <textPath href="#orb-p-in" textLength={innerFill.len} lengthAdjust="spacing">
                {innerFill.text}
              </textPath>
            </text>
            <circle cx={C} cy={C} r={62} className="orb-hair orb-hair-in" />
          </g>
        ) : null}
        <g transform={`translate(${C} ${C})`}>
          <g ref={glyphRef} className="orb-glyph">
            {glyph === "sparkle" ? (
              <>
                <path d={SPARK(two ? 38 : 50, two ? 5 : 6)} className="orb-fill" />
                <path d={SPARK(two ? 14 : 20, 2)} className="orb-fill orb-small" transform={`translate(${two ? 27 : 36} ${two ? -25 : -34})`} />
              </>
            ) : glyph === "arrow" ? (
              <path d={two ? "M-20 20L20 -20M-8 -20H20V8" : "M-30 30L30 -30M-12 -30H30V12"} className="orb-line orb-arrow" />
            ) : (
              <g transform={two ? undefined : "scale(1.4)"}>
                <circle r={36} className="orb-line" />
                <line x1={-36} x2={36} className="orb-line" />
                <line x1={-31.2} x2={31.2} y1={-18} y2={-18} className="orb-line orb-thin" />
                <line x1={-31.2} x2={31.2} y1={18} y2={18} className="orb-line orb-thin" />
                {[0, 1, 2].map((i) => (
                  <ellipse
                    key={i}
                    ref={(n) => {
                      meridians.current[i] = n;
                    }}
                    rx={36}
                    ry={36}
                    className="orb-line orb-thin orb-mer"
                    style={{ transform: `scaleX(${Math.cos((i * Math.PI) / 3).toFixed(3)})` }}
                  />
                ))}
              </g>
            )}
          </g>
        </g>
      </svg>
    </button>
  );
}

const MONO = `ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,monospace`;

const CSS = `
.orb-root{position:relative;display:block;width:min(100%,284px);aspect-ratio:1;margin:0;padding:0;border:0;border-radius:50%;background:none;color:var(--orb-ink);font:inherit;cursor:pointer;appearance:none;-webkit-appearance:none;-webkit-tap-highlight-color:transparent;transition:transform .5s cubic-bezier(.3,1.3,.4,1)}
.orb-root,.orb-root *,.orb-root *::before,.orb-root *::after{box-sizing:border-box}
.orb-root:active{transform:scale(.97)}
.orb-root:focus-visible{outline:2px solid var(--orb-ink);outline-offset:6px}
.orb-svg{display:block;width:100%;height:100%;max-width:none;overflow:visible}
.orb-spin{transform-origin:${C}px ${C}px;will-change:transform}
.orb-hair{fill:none;stroke:var(--orb-ink);stroke-opacity:.3;stroke-width:.8}
.orb-hair-in{stroke:var(--orb-paper);stroke-opacity:.35;stroke-dasharray:1.5 3}
.orb-ticks{stroke:var(--orb-ink);stroke-width:.9;stroke-opacity:.55}
.orb-out{font-family:inherit;font-size:15px;font-weight:600;letter-spacing:.1em;fill:var(--orb-ink)}
.orb-in{font-family:${MONO};font-size:12.5px;font-weight:500;letter-spacing:.12em;fill:var(--orb-paper)}
.orb-disc{fill:var(--orb-ink);transition:fill .35s}
.orb-glyph{will-change:transform}
.orb-fill{fill:var(--orb-paper)}
.orb-small{opacity:.8}
.orb-root[data-on] .orb-small{animation:orb-tw 2.8s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.orb-line{fill:none;stroke:var(--orb-paper);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.orb-thin{stroke-width:1.4}
.orb-arrow{stroke-width:5}
@keyframes orb-tw{0%,100%{opacity:.85;scale:1}50%{opacity:.25;scale:.6}}
@media (prefers-reduced-motion:reduce){.orb-root{transition:none}.orb-root[data-on] .orb-small{animation:none}}
`;
