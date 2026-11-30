"use client";
// Construct Design · ghost-header. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ghost-header

/**
 * GHOST HEADER
 *
 * A scroll header for a list in sections. Up top, a compact picker ("2026 ⌄")
 * and an icon button on the right. Behind them, huge and blurred, stands the
 * title of the section you have just scrolled past, tinted by its photo; as
 * the next section slides under the header, the old title sinks away and
 * the new one rises in its place. The list below is its own small scroll
 * view of photo strips; left alone, it drifts down by itself and glides back.
 *
 * One file, React only. The ghost title is set in Archivo (Google Fonts,
 * loaded by the file); everything else inherits your font.
 *
 *   <GhostHeader years={[2026, 2025]} sections={[{ title: "March", note: "14 walks", src: "/cliffs.webp", tint: "#8796a8" }]} />
 *
 * Props
 *   sections   the list: { title, note, src, tint }          six months of walks
 *   years      the picker's values; click it to step through  [2026, 2025, 2024]
 *   onYear     called with the year chosen
 *   onJump     called when the icon button is pressed (it also scrolls to the top)
 *   sound      a soft tick when the title behind changes      true
 *              under your finger, a click on the picker
 *   autoplay   drifts by itself, silently, while nobody is
 *              on it; set false in your app                   true
 *
 * Keyboard: Tab to the picker (Enter steps the year), the icon, then the list
 * (arrow keys and Page Down scroll it; the title follows).
 * Reduced motion: no drift; the title swaps without rising.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

type Section = { title: string; note: string; src: string; tint?: string };
type Props = {
  sections?: Section[];
  years?: number[];
  onYear?: (year: number) => void;
  onJump?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

const PIC = (m: string) => `/design/components/ghost-header/${m}.webp`;
const SECTIONS: Section[] = [
  { title: "January", note: "9 walks", src: PIC("january"), tint: "#b9a6c9" },
  { title: "February", note: "11 walks", src: PIC("february"), tint: "#a2b4b0" },
  { title: "March", note: "14 walks", src: PIC("march"), tint: "#8f9eb0" },
  { title: "April", note: "17 walks", src: PIC("april"), tint: "#93ad8d" },
  { title: "May", note: "12 walks", src: PIC("may"), tint: "#a8a6a0" },
  { title: "June", note: "19 walks", src: PIC("june"), tint: "#b89cc6" },
];
const LINE = 92; // the header's bottom edge: the list starts here
const ROW = 96;
const GAP = 10;
const useIsoLayout = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ------------------------------------------------------------------ sound */
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number, g = 0.026) => {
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
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(g, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.045);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* sound is a nicety */
      }
    },
    [on],
  );
}

export default function GhostHeader({ sections = SECTIONS, years = [2026, 2025, 2024], onYear, onJump, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const blip = useBlip(sound);
  const [past, setPast] = useState(0); // the section scrolled past (-1: none)
  const [was, setWas] = useState(-1); // the one before, sinking away
  const [yi, setYi] = useState(0);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const pastNow = useRef(0);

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

  /* which section has gone under the header: the last one whose top half has */
  const measure = useCallback(() => {
    const el = list.current;
    if (!el) return;
    let p = -1;
    rows.current.forEach((r, i) => {
      if (r && r.offsetTop - el.scrollTop + r.offsetHeight * 0.45 < LINE) p = i;
    });
    if (p !== pastNow.current) {
      const user = performance.now() - touched.current < 1500;
      setWas(pastNow.current);
      pastNow.current = p;
      setPast(p);
      if (user && p >= 0) blip(520 + p * 60, 760 + p * 60, 0.02);
    }
  }, [blip]);

  // start with the first section just scrolled past, before the first paint
  const pos = useRef(ROW + GAP);
  const wrote = useRef(-1);
  useIsoLayout(() => {
    const el = list.current;
    if (!el) return;
    el.scrollTop = pos.current;
    wrote.current = el.scrollTop;
    measure();
  }, [measure]);

  /* the drift: our own fractional copy of scrollTop, eased glides, and the
     list's own value taken back whenever a finger or a wheel moves it */
  const glide = useRef<{ from: number; to: number; t0: number; ms: number } | null>(null);
  useEffect(() => {
    const el = list.current;
    if (!el || !live) return;
    let raf = 0;
    let last = performance.now();
    let atEnd = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (Math.abs(el.scrollTop - wrote.current) > 1.5) {
        pos.current = el.scrollTop;
        glide.current = null;
      }
      const max = el.scrollHeight - el.clientHeight;
      const g = glide.current;
      if (g) {
        const k = Math.min(1, (now - g.t0) / g.ms);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pos.current = g.from + (g.to - g.from) * e;
        if (k >= 1) glide.current = null;
        el.scrollTop = pos.current;
        wrote.current = el.scrollTop;
      } else if (autoplay && !calm && now - touched.current > 6000) {
        if (pos.current >= max - 0.5) {
          if (!atEnd) atEnd = now;
          if (now - atEnd > 1600) {
            atEnd = 0;
            glide.current = { from: el.scrollTop, to: ROW + GAP, t0: now, ms: 2200 };
          }
        } else {
          pos.current = Math.min(max, pos.current + 22 * dt);
          el.scrollTop = pos.current;
          wrote.current = el.scrollTop;
        }
      }
      measure();
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, autoplay, measure]);

  const touch = () => (touched.current = performance.now());
  const ghost = past >= 0 ? sections[past] : null;
  const year = years[yi % Math.max(1, years.length)];

  return (
    <div ref={root} className="ghd-root" data-live={live} onPointerDownCapture={touch} onWheelCapture={touch} onKeyDownCapture={touch} onTouchStartCapture={touch}>
      <style>{css}</style>

      <div className="ghd-ghost" aria-hidden>
        {was >= 0 && was !== past && sections[was] ? (
          <span key={`out-${sections[was].title}-${past}`} className="ghd-ghost-word ghd-out" style={{ color: sections[was].tint ?? "#9a9a9a" }}>
            {sections[was].title}
          </span>
        ) : null}
        {ghost ? (
          <span key={ghost.title} className="ghd-ghost-word" style={{ color: ghost.tint ?? "#9a9a9a" }}>
            {ghost.title}
          </span>
        ) : null}
      </div>

      <div ref={list} className="ghd-list" tabIndex={0} role="region" aria-label={`${year}, by section. Now under the header: ${ghost?.title ?? "the top"}`}>
        <ul>
          {sections.map((s, i) => (
            <li
              key={s.title + i}
              ref={(el) => {
                rows.current[i] = el;
              }}
              className="ghd-row"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.src} alt="" draggable={false} decoding="async" />
              <span className="ghd-title">{s.title}</span>
              <span className="ghd-note">{s.note}</span>
            </li>
          ))}
        </ul>
      </div>

      <header className="ghd-head">
        <button
          type="button"
          className="ghd-pick"
          aria-label={`Year ${year}. Show ${years[(yi + 1) % years.length]}`}
          onClick={() => {
            const n = (yi + 1) % years.length;
            setYi(n);
            blip(980, 1240, 0.03);
            onYear?.(years[n]);
          }}
        >
          <span className="ghd-year" key={year}>
            {year}
          </span>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
            <path d="M6.5 9.5 12 15l5.5-5.5" />
          </svg>
        </button>
        <button
          type="button"
          className="ghd-icon"
          aria-label="Back to the top"
          onClick={() => {
            const el = list.current;
            if (el) glide.current = { from: el.scrollTop, to: 0, t0: performance.now(), ms: 700 };
            blip(640, 960, 0.03);
            onJump?.();
          }}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M7.5 3.5v3M16.5 3.5v3M3.8 10h16.4M7 5.2h10a3.2 3.2 0 0 1 3.2 3.2v9a3.2 3.2 0 0 1-3.2 3.2H7a3.2 3.2 0 0 1-3.2-3.2v-9A3.2 3.2 0 0 1 7 5.2Z" />
          </svg>
        </button>
      </header>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,800&display=swap');

.ghd-root { position: relative; width: 360px; max-width: 100%; height: 290px; overflow: hidden; isolation: isolate; color: #f4f4f2; font-family: inherit; user-select: none; -webkit-user-select: none; }
.ghd-root[data-live="false"] * { animation-play-state: paused !important; }
:where(.ghd-root) button { all: unset; box-sizing: border-box; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ghd-root button:focus-visible, .ghd-list:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }

/* the section you passed, huge and blurred, behind the header */
.ghd-ghost { position: absolute; left: 0; right: 0; top: 0; height: 86px; z-index: 0; pointer-events: none; overflow: hidden;
  -webkit-mask: linear-gradient(to bottom, transparent, #000 10px); mask: linear-gradient(to bottom, transparent, #000 10px); }
.ghd-ghost-word { position: absolute; left: 8px; top: 8px; white-space: nowrap; font-family: "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 800; font-size: 76px; line-height: 1; letter-spacing: -.04em;
  opacity: .42; filter: blur(4.5px); animation: ghd-in 820ms cubic-bezier(.2,.8,.2,1) both; }
.ghd-out { animation: ghd-out 520ms cubic-bezier(.4,0,.8,.4) both; }
@keyframes ghd-out { from { opacity: .42; transform: none; filter: blur(4.5px); } to { opacity: 0; transform: translateY(-18px) scale(1.03); filter: blur(14px); } }
@keyframes ghd-in { from { opacity: 0; transform: translateY(24px) scale(.96); filter: blur(16px); } to { opacity: .42; transform: none; filter: blur(4.5px); } }

/* the header */
.ghd-head { position: absolute; left: 0; right: 0; top: 40px; height: 42px; z-index: 2; display: flex; align-items: center; justify-content: space-between; padding: 0 6px 0 10px; pointer-events: none; }
.ghd-pick, .ghd-icon { pointer-events: auto; }
.ghd-pick { height: 42px; padding: 0 6px; display: flex; align-items: center; gap: 5px; border-radius: 12px; transition: transform 200ms cubic-bezier(.2,.8,.2,1); }
.ghd-pick:active, .ghd-icon:active { transform: scale(.94); }
.ghd-year { display: block; font-size: 24px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; animation: ghd-roll 420ms cubic-bezier(.3,1.4,.5,1) both; }
@keyframes ghd-roll { from { transform: translateY(60%); opacity: 0; } to { transform: none; opacity: 1; } }
.ghd-pick svg, .ghd-icon svg { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; display: block; }
.ghd-pick svg { margin-top: 3px; }
.ghd-icon { width: 42px; height: 42px; display: grid; place-items: center; border-radius: 12px; }

/* the list, its own scroll view */
.ghd-list { position: absolute; inset: 0; z-index: 1; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; overscroll-behavior: contain; border-radius: 4px;
  -webkit-mask: linear-gradient(to bottom, transparent ${LINE - 10}px, #000 ${LINE}px, #000 calc(100% - 34px), transparent); mask: linear-gradient(to bottom, transparent ${LINE - 10}px, #000 ${LINE}px, #000 calc(100% - 34px), transparent); }
.ghd-list::-webkit-scrollbar { display: none; }
.ghd-list ul { list-style: none; margin: 0; padding: ${LINE}px 12px 120px; display: grid; gap: ${GAP}px; }
.ghd-row { position: relative; height: ${ROW}px; border-radius: 20px; overflow: hidden; background: #1a1b1d; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); }
.ghd-row img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block; }
.ghd-row::after { content: ""; position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,.42), transparent 62%); pointer-events: none; }
.ghd-title { position: absolute; left: 16px; bottom: 11px; z-index: 1; font-family: "Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif; font-weight: 800; font-size: 26px; letter-spacing: -.03em; line-height: 1; text-shadow: 0 1px 12px rgba(0,0,0,.25); }
.ghd-note { position: absolute; right: 12px; top: 12px; z-index: 1; height: 26px; padding: 0 11px; border-radius: 13px; display: flex; align-items: center; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums;
  background: linear-gradient(160deg, rgba(255,255,255,.2), rgba(255,255,255,.06)); -webkit-backdrop-filter: blur(10px) saturate(1.4); backdrop-filter: blur(10px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.48), inset 0 1px 0 rgba(255,255,255,.5); }

@media (prefers-reduced-motion: reduce) {
  .ghd-ghost-word, .ghd-year { animation: none; }
  .ghd-out { display: none; }
}
`;
