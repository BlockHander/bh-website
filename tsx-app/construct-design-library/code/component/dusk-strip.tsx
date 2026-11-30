"use client";
// Construct Design · dusk-strip. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dusk-strip

/**
 * DUSK STRIP
 *
 * A slider that is a view toward the horizon. The strip runs from where you
 * stand (left) out to forty kilometres (right), in the colours of the
 * evening, with the things you could see along it marked at their distance:
 * the wall, the headland, the lighthouse, the far shore. The ink handle is
 * how far you can see tonight. Everything nearer is sharp. Beyond it the
 * view is in haze: the far end of the strip clouds over, the names out
 * there blur and fade, and the lower the visibility, the thicker the haze.
 * Under it, one line names the farthest thing in sight.
 *
 * Drag anywhere on the strip. Left alone, the weather changes by itself.
 *
 * One file, React only.
 *
 *   <DuskStrip label="Visibility, km" max={40} value={23} places={[[9, "The headland"], [20, "The lighthouse"]]} onChange={setKm} />
 *
 * Props
 *   label      the small label above                                      "Visibility, km"
 *   value      where it starts                                            23
 *   min, max   the ends of the strip                                      2, 40
 *   places     [distance, name] pairs, nearest first (up to five)         wall, headland, lighthouse, far shore
 *   palette    "dusk" (yellow to blue) | "dawn" (rose to blue) | "ink"    "dusk"
 *   autoplay   let the visibility change by itself                        true
 *   sound      a fine tick for each step under your finger, lower when a
 *              place comes into sight (silent under
 *              <html data-cd-mute="1"> and before the first gesture)      true
 *   onChange   called with the value
 *
 * Keyboard: ←/→ one step, Shift five, Home/End the ends.
 * Reduced motion: no autoplay; the handle and the haze move at once.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  places?: [number, string][];
  palette?: "dusk" | "dawn" | "ink";
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (value: number) => void;
};

const PLACES: [number, string][] = [
  [0.4, "The wall"],
  [9, "The headland"],
  [20, "The lighthouse"],
  [33, "The far shore"],
];
const PALETTES = {
  dusk: "linear-gradient(90deg, #f6e2a0, #f3dfb0 32%, #a9c6ee 78%, #cfdff5)",
  dawn: "linear-gradient(90deg, #f6c3b4, #f4d6c2 32%, #b7c4ee 78%, #d6dcf6)",
  ink: "linear-gradient(90deg, #d9d7d2, #c9c7c2 40%, #9d9b97 80%, #b9b7b3)",
};
const TOUR = [23, 36, 12, 28, 5];

export default function DuskStrip({ label = "Visibility, km", value = 23, min = 2, max = 40, places = PLACES, palette = "dusk", autoplay = true, sound = true, onChange }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const lo = Math.min(min, max - 1);
  const fit = useCallback((v: number) => Math.min(max, Math.max(lo, Math.round(v))), [lo, max]);
  const [v, setV] = useState(() => Math.min(max, Math.max(Math.min(min, max - 1), Math.round(value))));
  const [held, setHeld] = useState(false);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const step = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const list = places.filter(([d]) => d <= max).slice(0, 5);

  useEffect(() => setV(fit(value)), [value, fit]);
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
      void audio.current?.close().catch(() => {});
    };
  }, []);

  const tick = useCallback(
    (f: number, long: boolean) => {
      if (!sound || document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (audio.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const d = long ? 0.05 : 0.018;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(long ? 0.034 : 0.02, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.connect(g);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety */
      }
    },
    [sound],
  );

  const seen = (x: number) => list.filter(([d]) => d <= x).length;
  const set = (to: number) => {
    const n = fit(to);
    touched.current = performance.now();
    if (n === v) return;
    // a lower, longer note when a place comes into sight or is lost
    if (seen(n) !== seen(v)) tick(520, true);
    else tick(900 + (n - lo) * 22, false);
    setV(n);
    onChange?.(n);
  };

  // the demo: the weather changes
  const shownAuto = useRef(autoplay);
  useEffect(() => {
    // switched while it is on screen: "still" settles back on `value` at once, "changes" changes now
    const switched = shownAuto.current !== autoplay;
    shownAuto.current = autoplay;
    if (switched && !autoplay) setV(fit(value));
    if (!autoplay || calm || !live) return;
    const next = () => {
      if (performance.now() - touched.current < 3000) return;
      step.current = (step.current + 1) % TOUR.length;
      setV(fit(lo + ((TOUR[step.current] - 2) / 38) * (max - lo)));
    };
    if (switched) next();
    const t = window.setInterval(next, 2300);
    return () => window.clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay, calm, live, fit, lo, max]);

  const at = (e: RPointerEvent) => {
    const r = strip.current?.getBoundingClientRect();
    if (!r) return v;
    return ((e.clientX - r.left) / r.width) * max;
  };
  const onKey = (e: RKeyboardEvent) => {
    const by = e.shiftKey ? 5 : 1;
    const to = e.key === "ArrowRight" || e.key === "ArrowUp" ? v + by : e.key === "ArrowLeft" || e.key === "ArrowDown" ? v - by : e.key === "Home" ? lo : e.key === "End" ? max : null;
    if (to === null) return;
    e.preventDefault();
    set(to);
  };

  // the strip is distance: 0 at the left edge, `max` at the right
  const pct = Math.round((v / max) * 1000) / 10;
  const far = Math.round((1 - v / max) * 100) / 100; // 0 clear, 1 thick
  const inSight = [...list].reverse().find(([d]) => d <= v);
  const said = inSight ? inSight[1] : "The water at your feet";
  return (
    <div
      ref={root}
      className="dsk-root"
      data-held={held}
      data-low={pct < 26}
      style={{ "--dsk-v": `${pct}%`, "--dsk-far": far, "--dsk-sky": PALETTES[palette] ?? PALETTES.dusk } as CSSProperties}
    >
      <style>{css}</style>
      <span className="dsk-top">
        <span className="dsk-label">{label}</span>
        <span className="dsk-label dsk-ends" aria-hidden>
          0 to {max}
        </span>
      </span>
      <span className="dsk-places" aria-hidden>
        {list.map(([d, name], i) => (
          <span key={name} className="dsk-place" data-seen={d <= v} data-last={i === list.length - 1 && d / max > 0.86} style={{ left: `${Math.round((d / max) * 1000) / 10}%` }}>
            {name.replace(/^the\s+/i, "")}
          </span>
        ))}
      </span>
      <div
        ref={strip}
        className="dsk-strip"
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={lo}
        aria-valuemax={max}
        aria-valuenow={v}
        aria-valuetext={`${v}. In sight: ${said}`}
        onKeyDown={onKey}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          setHeld(true);
          set(at(e));
        }}
        onPointerMove={(e) => held && set(at(e))}
        onPointerUp={() => setHeld(false)}
        onPointerCancel={() => setHeld(false)}
      >
        <span className="dsk-fill" />
        {list.map(([d, name]) => (
          <span key={name} className="dsk-mark" data-seen={d <= v} style={{ left: `${Math.round((d / max) * 1000) / 10}%` }} />
        ))}
        <span className="dsk-haze" />
        <span className="dsk-knob" />
        <b>{v}</b>
      </div>
      <span className="dsk-said">
        <span className="dsk-label">In sight</span>
        <span className="dsk-name" key={said}>
          {said}
        </span>
      </span>
    </div>
  );
}

const css = `
.dsk-root { display: block; width: 348px; max-width: 100%; box-sizing: border-box; color: #1b1a19; font-family: inherit; font-size: 14px; line-height: 1.15; user-select: none; -webkit-user-select: none; -webkit-font-smoothing: antialiased; }
.dsk-root *, .dsk-root *::before, .dsk-root *::after { box-sizing: border-box; }
.dsk-root span { display: block; }
.dsk-top { display: flex !important; justify-content: space-between; }
.dsk-label { font-family: ui-monospace, "SF Mono", Menlo, monospace; line-height: 1.165; font-size: 10.5px; letter-spacing: .09em; text-transform: uppercase; color: rgba(27,26,25,.62); }
.dsk-ends { color: rgba(27,26,25,.4); font-variant-numeric: tabular-nums; }
/* the places, each at its distance; out of sight they blur and fade, more the thicker the haze */
.dsk-places { position: relative; height: 31px; margin-top: 12px; }
.dsk-place { position: absolute; bottom: 0; padding: 0 0 9px 6px; border-left: 1px solid rgba(27,26,25,.5); font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 9px; line-height: 1.165; letter-spacing: .06em; text-transform: uppercase; white-space: nowrap; color: #1b1a19; transition: opacity .5s, filter .5s; }
.dsk-place[data-last="true"] { border-left: 0; border-right: 1px solid rgba(27,26,25,.5); padding: 0 6px 9px 0; transform: translateX(-100%); }
.dsk-place[data-seen="false"] { opacity: calc(.5 - var(--dsk-far) * .28); filter: blur(calc(.5px + var(--dsk-far) * 2.6px)); }
.dsk-strip { position: relative; height: 56px; border-radius: 13px; overflow: hidden; cursor: ew-resize; touch-action: none; background: var(--dsk-sky); -webkit-tap-highlight-color: transparent; }
.dsk-strip:focus-visible { outline: 2px solid #1b1a19; outline-offset: 4px; }
.dsk-fill { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,0) 60%); }
.dsk-mark { position: absolute; top: 0; height: 13px; width: 1px; background: rgba(27,26,25,.5); }
/* the haze: everything past the handle, clouded and blurred; thicker toward the far end and as the visibility drops */
.dsk-haze {
  position: absolute; top: 0; bottom: 0; left: var(--dsk-v); right: 0; pointer-events: none;
  background: linear-gradient(90deg, rgba(240,239,236,calc(.5 + var(--dsk-far) * .3)), rgba(240,239,236,calc(.74 + var(--dsk-far) * .24)));
  -webkit-backdrop-filter: blur(calc(1.5px + var(--dsk-far) * 5px)); backdrop-filter: blur(calc(1.5px + var(--dsk-far) * 5px));
  transition: left .9s cubic-bezier(.3,1.2,.4,1), background .9s;
}
.dsk-knob { position: absolute; top: 12px; bottom: 12px; left: var(--dsk-v); width: 3px; margin-left: -1.5px; border-radius: 2px; background: #1b1a19; transition: left .9s cubic-bezier(.3,1.2,.4,1), top .2s, bottom .2s; }
.dsk-root[data-held="true"] .dsk-haze { transition-duration: .1s; }
.dsk-root[data-held="true"] .dsk-knob { transition-duration: .1s, .2s, .2s; top: 8px; bottom: 8px; }
.dsk-strip b { position: absolute; left: 16px; top: 0; line-height: 56px; font-size: 26px; font-weight: 500; letter-spacing: -.03em; font-variant-numeric: tabular-nums; transition: left .3s cubic-bezier(.2,.8,.2,1); }
/* when the clear part is too short to hold the number, the number steps out past the handle */
.dsk-root[data-low="true"] .dsk-strip b { left: calc(var(--dsk-v) + 12px); }
.dsk-said { display: flex !important; align-items: baseline; gap: 12px; margin-top: 14px; }
.dsk-name { font-size: 20px; line-height: 1.15; font-weight: 300; letter-spacing: -.02em; color: #1b1a19; animation: dsk-in .4s cubic-bezier(.2,.8,.2,1) both; }
@keyframes dsk-in { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .dsk-haze, .dsk-knob, .dsk-place, .dsk-strip b { transition: none !important; }
  .dsk-name { animation: none; }
}
`;
