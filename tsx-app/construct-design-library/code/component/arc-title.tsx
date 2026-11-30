"use client";
// Construct Design · arc-title. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=arc-title

/**
 * ARC TITLE
 *
 * A magazine title lockup. One huge high-contrast serif word sits in the middle (Didot or Bodoni, falling back
 * to Georgia), a mono caption runs along an arc above it and another along an arc below, in opposite
 * directions. The arcs slowly breathe, bowing a little more and a little less, four-point sparkles twinkle
 * around the word, a wire globe turns on each side, and four small notes sit in the corners.
 *
 * Point at a letter and it lifts, its neighbours lift a little with it. Click a letter and a wave runs
 * through the word outward from it, with a soft tick. Left alone, a wave runs by itself every few seconds.
 * The word sizes itself to its length and shrinks to fit between the globes. Up to 480px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ArcTitle word="Atlas" captionTop="A field journal of type" onLetter={(i) => console.log(i)} />
 *
 * Props
 *   word           the big word (five to nine letters look best)      "Atlas"
 *   captionTop     runs along the upper arc, right to left            "A field journal of type, places and ..."
 *   captionBottom  runs along the lower arc, left to right            "Drawn between the studio and the ..."
 *   notes          four corner notes, clockwise from                  ["Issue 04\nWinter 2027", "Field\nJournal",
 *                  top left ("\n" breaks a line)                      "Type, places\nand notes", "Vol. II\n48 pages"]
 *   ink            the one colour for type, lines and sparkles        "#17150f"
 *   curve          how far the arcs bow, in                           24
 *                  viewBox units (0 is flat)
 *   sparkles       how many sparkles around the word, 0 to 9          6
 *   autoplay       a lift wave runs by itself                         true
 *                  while nobody touches it
 *   sound          a soft tick on each letter                         true
 *                  (only after a first click)
 *   onLetter       called with the index of                           none
 *                  the letter that is clicked
 *
 * Keys: it is focusable; Left and Right step through the letters, Enter or Space starts the wave from the
 * chosen one. Reduced motion: the arcs and globes stand still, the sparkles stop twinkling, no waves run.
 */
import { useCallback, useEffect, useMemo, useRef } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent as ReactMouseEvent } from "react";

export type ArcTitleProps = {
  /** The word. Five to nine letters look best; the size fits itself to the length. */
  word?: string;
  /** Runs along the upper arc, right to left. */
  captionTop?: string;
  /** Runs along the lower arc, left to right. */
  captionBottom?: string;
  /** Four small corner notes, top left, top right, bottom left, bottom right ("Issue 04\nWinter 2027"). */
  notes?: readonly [string, string, string, string];
  ink?: string;
  /** How far the arcs bow, in viewBox units (0 is flat). */
  curve?: number;
  /** Four-point sparkles around the word, 0 to 9. */
  sparkles?: number;
  /** A lift wave runs through the word by itself while nobody touches it. */
  autoplay?: boolean;
  sound?: boolean;
  /** Called with the index of a letter that is clicked. */
  onLetter?: (index: number) => void;
};

const VW = 480;
const VH = 360;
const WORD_Y = 186;
const FS = 9.2; // caption size, viewBox units
const ADV = FS * 0.6 + FS * 0.2; // a mono advance plus tracking
const FADE = 26;

type Arc = { x0: number; x1: number; y: number; up: boolean; k: number };
const TOP_ARC: Arc = { x0: 118, x1: 362, y: 124, up: true, k: 1 };
const BOT_ARC: Arc = { x0: 66, x1: 414, y: 252, up: false, k: 1.2 };

/* A circular arc through both chord ends with sagitta h; s is the distance along it from the left end.
   Returns x, y and the tangent angle in degrees, so a glyph can stand on the arc. */
function onArc(a: Arc, h: number, s: number): [number, number, number] {
  const w = a.x1 - a.x0;
  const cx = (a.x0 + a.x1) / 2;
  if (h < 0.5) return [a.x0 + s, a.y, 0];
  const R = (h * h + (w / 2) * (w / 2)) / (2 * h);
  const al = Math.asin(Math.min(1, w / 2 / R));
  const th = -al + s / R;
  if (a.up) return [cx + R * Math.sin(th), a.y + (R - h) - R * Math.cos(th), (th * 180) / Math.PI];
  return [cx + R * Math.sin(th), a.y - (R - h) + R * Math.cos(th), (-th * 180) / Math.PI];
}
function arcLen(a: Arc, h: number) {
  const w = a.x1 - a.x0;
  if (h < 0.5) return w;
  const R = (h * h + (w / 2) * (w / 2)) / (2 * h);
  return 2 * R * Math.asin(Math.min(1, w / 2 / R));
}

/* The caption repeated until it covers the arc twice over; every glyph is its own <text>,
   moved by its transform alone, so the run and the breathing are transform and opacity only. */
function glyphs(caption: string, a: Arc, maxH: number) {
  const unit = (caption.trim() + " ✦ ").toUpperCase();
  const need = arcLen(a, maxH) + ADV * 4;
  const n = Math.max(2, Math.ceil(need / (unit.length * ADV)));
  return Array.from(unit.repeat(n));
}
function place(chars: number, a: Arc, h: number, offset: number, i: number) {
  const L = arcLen(a, h);
  const total = chars * ADV;
  const s = ((((i * ADV - offset) % total) + total) % total) - ADV;
  if (s < -ADV || s > L + ADV) return null;
  const [x, y, r] = onArc(a, h, s + ADV / 2);
  const o = Math.max(0, Math.min(1, (s + ADV / 2) / FADE)) * Math.max(0, Math.min(1, (L - s - ADV / 2) / FADE));
  return { t: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)})`, o: o.toFixed(3) };
}

/* Sparkles: [x, offset, radius, anchor]. "t" hangs above the top arc's highest point, "b" below the
   bottom arc's lowest point (both at full breath), "f" is fixed; so no curve setting lets them collide. */
const SLOTS: [number, number, number, "t" | "b" | "f"][] = [
  [240, 22, 9, "t"],
  [240, 22, 7, "b"],
  [212, 36, 5, "b"],
  [268, 36, 5, "b"],
  [92, 104, 5, "f"],
  [388, 104, 5, "f"],
  [150, 50, 3.5, "f"],
  [330, 50, 3.5, "f"],
  [40, 232, 3.5, "f"],
];
const BREATH = 0.3;
const spark = (r: number) => {
  const k = r * 0.13;
  return `M0 ${-r}Q${k} ${-k} ${r} 0Q${k} ${k} 0 ${r}Q${-k} ${k} ${-r} 0Q${-k} ${-k} 0 ${-r}Z`;
};

const DEF_NOTES: readonly [string, string, string, string] = ["Issue 04\nWinter 2027", "Field\nJournal", "Type, places\nand notes", "Vol. II\n48 pages"];

export default function ArcTitle({
  word = "Atlas",
  captionTop = "A field journal of type, places and small discoveries",
  captionBottom = "Drawn between the studio and the mountains, one issue a season",
  notes = DEF_NOTES,
  ink = "#17150f",
  curve = 24,
  sparkles = 6,
  autoplay = true,
  sound = true,
  onLetter,
}: ArcTitleProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<SVGGElement>(null);
  const botRef = useRef<SVGGElement>(null);
  const globes = useRef<(SVGEllipseElement | null)[]>([]);
  const live = useRef({ curve, autoplay, sound, onLetter });
  live.current = { curve, autoplay, sound, onLetter };
  const st = useRef({ lastInput: -1e9, kb: -1 });
  const audio = useRef<AudioContext | null>(null);
  const waveTimers = useRef<number[]>([]);

  const letters = Array.from(word.toUpperCase());
  const maxH = Math.max(0, curve) * (1 + BREATH) + 1;
  const topChars = useMemo(() => glyphs(captionTop, TOP_ARC, maxH * TOP_ARC.k), [captionTop, maxH]);
  const botChars = useMemo(() => glyphs(captionBottom, BOT_ARC, maxH * BOT_ARC.k), [captionBottom, maxH]);
  // The word fits itself: big for a short word, smaller for a long one.
  const size = Math.min(17.5, 64 / Math.max(1, letters.length * 0.74));
  const count = Math.max(0, Math.min(SLOTS.length, Math.round(sparkles)));

  const tick = useCallback((f: number) => {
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
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.62, t + 0.045);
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

  // A wave: each letter lifts in turn, outward from where it started.
  const wave = useCallback((from: number) => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ls = Array.from(el.querySelectorAll<HTMLElement>(".art-l"));
    ls.forEach((l, i) => {
      const at = Math.abs(i - from) * 85;
      waveTimers.current.push(
        window.setTimeout(() => l.setAttribute("data-up", ""), at),
        window.setTimeout(() => l.removeAttribute("data-up"), at + 430),
      );
    });
    if (waveTimers.current.length > 200) waveTimers.current.splice(0, 100);
  }, []);

  // Fit: if the set word is wider than the band between the globes, scale it down once (and again when fonts land).
  const wordRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = rootRef.current;
    const w = wordRef.current;
    if (!el || !w) return;
    let dead = false;
    const fit = () => {
      if (dead) return;
      el.style.setProperty("--art-fit", "1");
      const avail = el.clientWidth * ((VW - 2 * 70) / VW);
      const need = w.scrollWidth;
      if (need > avail && need > 0) el.style.setProperty("--art-fit", (avail / need).toFixed(4));
    };
    fit();
    void document.fonts?.ready.then(fit);
    return () => {
      dead = true;
    };
  }, [word]);

  useEffect(
    () => () => {
      waveTimers.current.forEach(window.clearTimeout);
      void audio.current?.close();
    },
    [],
  );

  useEffect(() => {
    const el = rootRef.current;
    const tg = topRef.current;
    const bg = botRef.current;
    if (!el || !tg || !bg) return;
    el.setAttribute("data-on", "");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tEls = Array.from(tg.children) as SVGTextElement[];
    const bEls = Array.from(bg.children) as SVGTextElement[];
    let visible = false;
    let raf = 0;
    let last = 0;
    let t = 0;
    let dead = false;
    let nextWave = performance.now() + 2600;

    const lay = (els: SVGTextElement[], a: Arc, h: number, off: number) => {
      for (let i = 0; i < els.length; i++) {
        const p = place(els.length, a, h, off, i);
        const e = els[i];
        if (!p) {
          if (e.style.opacity !== "0") e.style.opacity = "0";
          continue;
        }
        e.setAttribute("transform", p.t);
        e.style.opacity = p.o;
      }
    };
    const frame = (now: number) => {
      raf = 0;
      if (dead || !visible || document.hidden) return;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      t += dt;
      // Breathing: both arcs bow a little more, then a little less, on one slow sine.
      const c = Math.max(0, live.current.curve);
      const breath = 1 + BREATH * Math.sin(t * 0.75);
      lay(tEls, TOP_ARC, c * breath * TOP_ARC.k, t * 11 - FADE);
      lay(bEls, BOT_ARC, c * breath * BOT_ARC.k, -t * 13 - FADE);
      // The globes turn: each meridian is an ellipse squashed by the cosine of its longitude.
      globes.current.forEach((m, i) => {
        if (m) m.style.transform = `scaleX(${Math.cos(t * 0.9 + ((i % 3) * Math.PI) / 3).toFixed(4)})`;
      });
      if (live.current.autoplay && now > nextWave && now - st.current.lastInput > 6000) {
        nextWave = now + 5600;
        wave(0);
      }
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (!raf && visible && !document.hidden && !reduce.matches) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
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
  }, [wave, topChars, botChars]);

  const touch = () => (st.current.lastInput = performance.now());
  const pick = (i: number) => {
    touch();
    wave(i);
    tick(1100 + i * 90);
    live.current.onLetter?.(i);
  };
  const setKb = (i: number) => {
    const el = rootRef.current;
    if (!el) return;
    const ls = el.querySelectorAll<HTMLElement>(".art-l");
    ls.forEach((l, j) => l.toggleAttribute("data-kb", j === i));
    st.current.kb = i;
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const n = letters.length;
    const k = st.current.kb;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      touch();
      const next = k < 0 ? (e.key === "ArrowRight" ? 0 : n - 1) : (k + (e.key === "ArrowRight" ? 1 : -1) + n) % n;
      setKb(next);
      tick(1100 + next * 90);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(Math.max(0, k));
    }
  };
  const onClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    const l = (e.target as Element).closest?.(".art-l");
    const i = l ? Number(l.getAttribute("data-i")) : Math.floor(letters.length / 2);
    pick(i);
  };

  const h0 = Math.max(0, curve);
  const noteLines = notes.map((n) => n.split("\n"));
  const corner: [number, number, "start" | "end"][] = [
    [22, 26, "start"],
    [VW - 22, 26, "end"],
    [22, VH - 32, "start"],
    [VW - 22, VH - 32, "end"],
  ];

  const globe = (x: number, g: number) => (
    <g transform={`translate(${x} ${WORD_Y})`} className="art-globe">
      <ellipse rx={22} ry={12} />
      <line x1={-22} x2={22} />
      <line x1={-19} x2={19} y1={-6} y2={-6} className="art-thin" />
      <line x1={-19} x2={19} y1={6} y2={6} className="art-thin" />
      {[0, 1, 2].map((i) => (
        <ellipse
          key={i}
          rx={22}
          ry={12}
          className="art-thin art-mer"
          ref={(n) => {
            globes.current[g * 3 + i] = n;
          }}
          style={{ transform: `scaleX(${Math.cos((i * Math.PI) / 3).toFixed(3)})` }}
        />
      ))}
    </g>
  );

  return (
    <div
      ref={rootRef}
      className="art-root"
      role="group"
      tabIndex={0}
      aria-label={`${word}. ${captionTop}. ${captionBottom}.`}
      style={{ "--art-ink": ink, "--art-size": `${size}cqi` } as CSSProperties}
      onClick={onClick}
      onKeyDown={onKey}
      onPointerMove={touch}
      onBlur={() => setKb(-1)}
    >
      <style>{CSS}</style>
      <div className="art-box">
        <svg className="art-svg" viewBox={`0 0 ${VW} ${VH}`} aria-hidden="true">
          <g ref={topRef} className="art-cap">
            {topChars.map((ch, i) => {
              const p = place(topChars.length, TOP_ARC, h0 * TOP_ARC.k, -FADE, i);
              return (
                <text key={i} transform={p?.t} style={{ opacity: p ? p.o : 0 }}>
                  {ch}
                </text>
              );
            })}
          </g>
          <g ref={botRef} className="art-cap">
            {botChars.map((ch, i) => {
              const p = place(botChars.length, BOT_ARC, h0 * BOT_ARC.k, -FADE, i);
              return (
                <text key={i} transform={p?.t} style={{ opacity: p ? p.o : 0 }}>
                  {ch}
                </text>
              );
            })}
          </g>
          {SLOTS.slice(0, count).map(([x, off, r, at], i) => (
            <g key={i} transform={`translate(${x} ${at === "t" ? TOP_ARC.y - h0 * (1 + BREATH) * TOP_ARC.k - off : at === "b" ? BOT_ARC.y + h0 * (1 + BREATH) * BOT_ARC.k + off : off})`}>
              <path d={spark(r)} className="art-spark" style={{ animationDelay: `${(-i * 0.73).toFixed(2)}s`, animationDuration: `${(2.6 + (i % 3) * 0.7).toFixed(1)}s` }} />
            </g>
          ))}
          {globe(40, 0)}
          {globe(VW - 40, 1)}
          {noteLines.map((lines, i) => (
            <text key={i} className="art-note" x={corner[i][0]} y={corner[i][1]} textAnchor={corner[i][2]}>
              {lines.map((l, j) => (
                <tspan key={j} x={corner[i][0]} dy={j ? 11.5 : 0}>
                  {l.toUpperCase()}
                </tspan>
              ))}
            </text>
          ))}
          <path className="art-tri" d={`M${VW / 2 - 9} 22h7l-3.5 5.5zM${VW / 2 + 2} 22h7l-3.5 5.5z`} />
        </svg>
        <div ref={wordRef} className="art-word" style={{ top: `${(WORD_Y / VH) * 100}%` }} aria-hidden="true">
          {letters.map((ch, i) => (
            <span key={i} className="art-l" data-i={i}>
              {ch}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const MONO = `ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,monospace`;
const SERIF = `"Didot","Bodoni 72","Bodoni MT","Playfair Display",Georgia,serif`;

const CSS = `
.art-root{position:relative;width:min(calc(100% - 24px),480px);container-type:inline-size;color:var(--art-ink);font-family:inherit;outline:none;cursor:default;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
.art-root,.art-root *,.art-root *::before,.art-root *::after{box-sizing:border-box}
.art-root svg{display:block;max-width:none}
.art-root:focus-visible{outline:2px solid var(--art-ink);outline-offset:4px;border-radius:12px}
.art-box{position:relative;width:100%;aspect-ratio:${VW}/${VH}}
.art-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.art-cap text{font-family:${MONO};font-size:${FS}px;font-weight:500;fill:var(--art-ink);text-anchor:middle}
.art-note{font-family:${MONO};font-size:8.4px;letter-spacing:.06em;fill:var(--art-ink);fill-opacity:.62}
.art-tri{fill:var(--art-ink)}
.art-spark{fill:var(--art-ink);transform-box:fill-box;transform-origin:center}
.art-root[data-on] .art-spark{animation:art-tw 3s ease-in-out infinite}
@keyframes art-tw{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.3;transform:scale(.62)}}
.art-globe{fill:none;stroke:var(--art-ink);stroke-width:1.3}
.art-thin{stroke-width:.75}
.art-word{position:absolute;left:50%;display:flex;justify-content:center;width:max-content;transform:translate(-50%,-55%);font-family:${SERIF};font-size:calc(var(--art-size) * var(--art-fit, 1));font-weight:700;line-height:1;letter-spacing:.015em;white-space:nowrap;font-kerning:normal;text-rendering:geometricPrecision}
.art-l{display:block;cursor:pointer;transition:transform .5s cubic-bezier(.3,1.5,.45,1)}
.art-l:hover,.art-l[data-up],.art-l[data-kb]{transform:translateY(-.13em)}
.art-l:hover+.art-l,.art-l:has(+.art-l:hover){transform:translateY(-.045em)}
.art-l[data-kb]{text-decoration:underline;text-decoration-thickness:.02em;text-underline-offset:.12em}
@media (prefers-reduced-motion:reduce){.art-l{transition:none}.art-root[data-on] .art-spark{animation:none}}
`;
