"use client";
// Construct Design · pillar-tabs. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pillar-tabs

/**
 * PILLAR TABS
 *
 * Glass pill tabs over a soft field of coloured fog. Each tab is one pillar of
 * a product (Focus, Stamina, Balance, Immune). Choose one and the whole field
 * drifts into that pillar's colour (orange, sage, dusk blue, rose), the heavy
 * two-line title scrambles into the new words, the counter turns (02/04) and
 * the sentence under it fades in. A soft silhouette stands in the fog the
 * whole time. Left alone, it cycles every 4 s and a thin bar under the pills
 * fills as the clock for the next one.
 *
 * One file, React only. The title face (Archivo, wide and heavy) comes from
 * Google Fonts; it falls back to the system's heaviest sans.
 *
 *   <PillarTabs onChange={(i) => setPillar(i)} />
 *   <PillarTabs every={6} pillars={[{ label: "Sleep", a: "DEEP", b: "SLEEP", line: "…", tone: "#7c8cf0", deep: "#1a2160" }, …]} />
 *
 * Props
 *   pillars    the tabs: label, title lines a + b, line, tone, deep    four pillars of a daily shot
 *   start      the pillar chosen at first                                 0
 *   every      seconds between automatic changes                          4
 *   autoplay   cycles by itself while nobody touches it; it waits 6 s
 *              after any touch (set false in your app)                    true
 *   onChange   called with the index when a visitor chooses a pillar
 *   sound      a glass tick when a visitor chooses                       true
 *
 * Keyboard: Tab to the pills, ← → Home End choose.
 * Reduced motion: no cycling, no scramble, the colour changes at once.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Pillar = { label: string; a: string; b: string; line: string; tone: string; deep: string };
type Props = {
  pillars?: Pillar[];
  start?: number;
  every?: number;
  autoplay?: boolean;
  onChange?: (index: number) => void;
  sound?: boolean;
};

const PILLARS: Pillar[] = [
  { label: "Focus", a: "MENTAL", b: "FOCUS", line: "Lion's mane and L-theanine for a clear head that lasts past lunch.", tone: "#ff8a3d", deep: "#b8270c" },
  { label: "Stamina", a: "STAMINA", b: "STRENGTH", line: "Rhodiola for long days, without the coffee shake at four.", tone: "#a9c3a2", deep: "#34483b" },
  { label: "Balance", a: "INNER", b: "BALANCE", line: "Magnesium to take the edge off: calm enough to think.", tone: "#8fa6f0", deep: "#1f2f72" },
  { label: "Immune", a: "IMMUNE", b: "BOOST", line: "Zinc, D3 and elderberry for the months everyone sneezes.", tone: "#ff9aa8", deep: "#9c1c3c" },
];
const HOLD = 6000;
const GLYPHS = "ABCDEFGHKMNRSTUVXYZ0123456789#/";
const r3 = (n: number) => Math.round(n * 1000) / 1000;

/* Sound: a tiny glass tick, made in the browser. */
function useTick(on: boolean) {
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
      g.gain.exponentialRampToValueAtTime(0.028, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.frequency.setValueAtTime(1650, t);
      o.frequency.exponentialRampToValueAtTime(1180, t + 0.04);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.05);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

/* A word that scrambles into place, left to right, in ~560 ms. React renders
   the first text only; later texts are written straight into the node. */
function Scramble({ text, className, still }: { text: string; className: string; still: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [first] = useState(text);
  const mounted = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!mounted.current || still) {
      mounted.current = true;
      el.textContent = text;
      return;
    }
    let raf = 0;
    let swap = 0;
    const t0 = performance.now();
    const n = Math.max(1, text.length - 1);
    const step = (now: number) => {
      const k = (now - t0) / 560;
      if (k >= 1) {
        el.textContent = text;
        return;
      }
      if (now - swap > 42) {
        swap = now;
        let s = "";
        for (let i = 0; i < text.length; i++) s += k >= 0.18 + (0.72 * i) / n ? text[i] : GLYPHS[(Math.random() * GLYPHS.length) | 0];
        el.textContent = s;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, still]);
  return (
    <span ref={ref} className={className} aria-hidden="true">
      {first}
    </span>
  );
}

export default function PillarTabs({ pillars = PILLARS, start = 0, every = 4, autoplay = true, onChange, sound = true }: Props) {
  const list = pillars.length ? pillars : PILLARS;
  const n = list.length;
  const [idx, setIdx] = useState(() => ((Math.round(start) % n) + n) % n);
  const [still, setStill] = useState(false);
  const tick = useTick(sound);
  const uid = useId().replace(/:/g, "");
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const idxRef = useRef(idx);
  const hold = useRef(0);
  const clock = useRef(0);

  const go = useCallback(
    (i: number) => {
      const m = ((i % n) + n) % n;
      clock.current = 0;
      idxRef.current = m;
      setIdx(m);
    },
    [n],
  );
  /* a new `start` on a mounted bar goes there at once (silently, no onChange) and stays its full cycle */
  const firstStart = useRef(start);
  useEffect(() => {
    if (firstStart.current === start) return;
    firstStart.current = start;
    hold.current = performance.now() + HOLD;
    go(Math.round(start));
  }, [start, go]);
  const choose = (i: number) => {
    hold.current = performance.now() + HOLD;
    go(i);
    tick();
    onChange?.(((i % n) + n) % n);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const k = e.key;
    const i = k === "ArrowRight" ? idxRef.current + 1 : k === "ArrowLeft" ? idxRef.current - 1 : k === "Home" ? 0 : k === "End" ? n - 1 : null;
    if (i === null) return;
    e.preventDefault();
    const m = ((i % n) + n) % n;
    choose(m);
    tabs.current[m]?.focus();
  };

  /* the clock: cycles while idle and fills the bar; pauses off screen */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    if (reduce || !autoplay) return;
    let raf = 0;
    let last = performance.now();
    let on = true;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const span = Math.max(1.5, every);
      if (now > hold.current) {
        clock.current += dt;
        if (clock.current >= span) go(idxRef.current + 1);
      } else clock.current = 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${r3(Math.min(1, clock.current / span))})`;
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!on || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      run();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [autoplay, every, go]);

  const p = list[idx];
  const pad = (k: number) => String(k).padStart(2, "0");

  return (
    <div ref={rootRef} className="plt-root" style={{ "--plt-deep": p.deep } as CSSProperties}>
      <style>{css}</style>
      {list.map((q, i) => (
        <div key={q.label + i} className="plt-field" data-on={i === idx || undefined} style={{ "--plt-tone": q.tone, "--plt-deep": q.deep } as CSSProperties} aria-hidden="true" />
      ))}
      <div className="plt-drift" aria-hidden="true" />
      <div className="plt-figure" aria-hidden="true">
        <span className="plt-head" />
        <span className="plt-body" />
      </div>
      <div className="plt-grain" aria-hidden="true" />

      <div className="plt-tabs" role="tablist" aria-label="Pillars" onKeyDown={onKey}>
        {list.map((q, i) => (
          <button
            key={q.label + i}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            id={`${uid}-t${i}`}
            className="plt-tab"
            type="button"
            role="tab"
            aria-selected={i === idx}
            aria-controls={`${uid}-p`}
            tabIndex={i === idx ? 0 : -1}
            data-on={i === idx || undefined}
            onClick={() => choose(i)}
          >
            {q.label}
          </button>
        ))}
      </div>
      {autoplay && !still && (
        <span className="plt-clock" aria-hidden="true">
          <span ref={barRef} className="plt-clock-fill" />
        </span>
      )}

      <div className="plt-panel" id={`${uid}-p`} role="tabpanel" aria-labelledby={`${uid}-t${idx}`}>
        <span className="plt-count">
          {pad(idx + 1)}/{pad(n)}
        </span>
        <h3 className="plt-title">
          <span className="plt-sr">
            {p.a} {p.b}
          </span>
          <Scramble className="plt-a" text={p.a} still={still} />
          <Scramble className="plt-b" text={p.b} still={still} />
        </h3>
        <p key={idx} className="plt-line">
          {p.line}
        </p>
      </div>
    </div>
  );
}

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='140' height='140'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,700..900&display=swap');
.plt-root {
  --plt-mono: ui-monospace, "SF Mono", Menlo, monospace;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: min(100%, 500px); aspect-ratio: 4 / 3; max-height: 100%;
  border-radius: 18px; color: #fff; font-family: inherit;
  background: var(--plt-deep); transition: background-color 1.4s ease;
  box-shadow: 0 30px 60px -30px rgba(0,0,0,.5);
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.plt-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; }

/* the fog: one layer per pillar, crossfading */
.plt-field {
  position: absolute; inset: -10%; opacity: 0;
  background:
    radial-gradient(38% 42% at 52% 40%, color-mix(in srgb, var(--plt-tone) 55%, #fff) 0%, transparent 70%),
    radial-gradient(75% 80% at 50% 45%, var(--plt-tone) 0%, color-mix(in srgb, var(--plt-tone) 55%, var(--plt-deep)) 55%, var(--plt-deep) 100%);
  transform: scale(1.08); transition: opacity 1.4s cubic-bezier(.4,0,.2,1), transform 4s cubic-bezier(.2,.7,.2,1);
}
.plt-field[data-on] { opacity: 1; transform: scale(1); }
.plt-drift {
  position: absolute; left: 10%; top: 0; width: 70%; height: 70%; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,255,255,.22), transparent);
  filter: blur(14px); animation: plt-drift 11s ease-in-out infinite alternate;
}
/* a soft silhouette standing in the fog */
.plt-figure { position: absolute; left: 50%; bottom: -6%; width: 54%; height: 82%; transform: translateX(-50%); filter: blur(13px); opacity: .5; }
.plt-head { position: absolute; left: 50%; top: 8%; width: 30%; height: 36%; transform: translateX(-50%); border-radius: 46% 46% 42% 42%; background: var(--plt-deep); transition: background-color 1.4s ease; }
.plt-body { position: absolute; left: 0; right: 0; top: 46%; bottom: 0; border-radius: 42% 42% 0 0 / 30% 30% 0 0; background: var(--plt-deep); transition: background-color 1.4s ease; }
.plt-grain { position: absolute; inset: 0; background-image: ${GRAIN}; background-size: 140px; opacity: .15; mix-blend-mode: overlay; pointer-events: none; }

.plt-tabs { position: absolute; left: 50%; top: 5.5cqi; transform: translateX(-50%); display: flex; gap: 1cqi; z-index: 2; }
.plt-tab {
  appearance: none; cursor: pointer; white-space: nowrap; border-radius: 999px;
  font-family: var(--plt-mono); font-size: clamp(9px, 2.5cqi, 12px); letter-spacing: .03em; text-transform: uppercase;
  padding: .85em 1.15em .78em; color: rgba(255,255,255,.74);
  background: rgba(255,255,255,.08); border: 1px solid rgba(255,255,255,.22);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.16);
  backdrop-filter: blur(12px) saturate(1.2); -webkit-backdrop-filter: blur(12px) saturate(1.2);
  transition: background-color .45s ease, color .3s ease, border-color .45s ease, box-shadow .45s ease, transform .18s ease;
}
.plt-tab:hover { color: #fff; background: rgba(255,255,255,.13); }
.plt-tab:active { transform: scale(.96); }
.plt-tab[data-on] { color: #fff; background: rgba(255,255,255,.25); border-color: rgba(255,255,255,.52); box-shadow: inset 0 1px 0 rgba(255,255,255,.45), 0 8px 22px -12px rgba(0,0,0,.4); }
.plt-tab:focus-visible { outline: 1.5px solid #fff; outline-offset: 3px; }
.plt-clock { position: absolute; left: 50%; top: calc(5.5cqi + clamp(9px, 2.5cqi, 12px) * 2.6 + 8px); width: 22%; height: 1px; transform: translateX(-50%); background: rgba(255,255,255,.22); z-index: 2; overflow: hidden; }
.plt-clock-fill { position: absolute; inset: 0; background: #fff; transform-origin: 0 50%; transform: scaleX(0); }

.plt-panel { position: absolute; left: 6cqi; right: 6cqi; bottom: 5.5cqi; z-index: 2; }
.plt-count { display: block; font-family: var(--plt-mono); font-size: clamp(9px, 2.4cqi, 12px); letter-spacing: .04em; font-variant-numeric: tabular-nums; margin-bottom: 1.4cqi; opacity: .92; }
.plt-title {
  margin: 0; display: flex; flex-direction: column;
  font-family: "Archivo", "Arial Black", "Helvetica Neue", sans-serif; font-weight: 900; font-size: 10.4cqi; line-height: .84; letter-spacing: -.035em;
  text-shadow: 0 2px 24px color-mix(in srgb, var(--plt-deep) 40%, transparent);
}
.plt-a { font-variation-settings: "wdth" 66; font-weight: 800; letter-spacing: -.01em; white-space: pre; }
.plt-b { font-variation-settings: "wdth" 125; white-space: pre; }
.plt-line { margin: 2.6cqi 0 0; max-width: 34ch; font-size: clamp(11px, 3.1cqi, 15px); line-height: 1.32; opacity: .95; text-wrap: pretty; animation: plt-line .7s cubic-bezier(.2,.7,.2,1) both; }

@keyframes plt-line { from { opacity: 0; transform: translateY(5px); filter: blur(4px); } }
@keyframes plt-drift { from { transform: translate(-12%, 4%); } to { transform: translate(22%, 12%); } }
@media (prefers-reduced-motion: reduce) {
  .plt-field, .plt-root, .plt-head, .plt-body, .plt-tab { transition: none; }
  .plt-drift, .plt-line { animation: none; }
}
`;
