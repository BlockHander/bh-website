"use client";
// Construct Design · comet-bar. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=comet-bar

/**
 * COMET BAR
 *
 * A progress bar that flies. The done share is a thick bar of hot colour
 * with a round head; behind the head it fades into a long blurred tail and a
 * glow under it, like a comet. The share still to do is drawn as fine
 * hatching. The percent above it counts as it fills. Click it (or press
 * Enter) and it flies again from nothing. At 100% the hatching is gone and
 * the head flares. Left alone, it moves through a few values by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CometBar value={38} label="of today's plan" note="2.6 of 6.8 km" />
 *
 * Props
 *   value      the share that is done, 0 to 100                 38
 *   label      the words after the percent                      "of today's plan"
 *   note       the small line at the right                      "2.6 of 6.8 km"
 *   tone       the colour of the comet                          "#ff5a1c"
 *   height     the bar's height, in px                          42
 *   sound      a soft rising note when it is replayed           true
 *   autoplay   it moves on by itself while nobody is on it;
 *              set false in your app                            true
 *
 * It is a real progressbar (role, aria-valuenow). Keyboard: Tab to it,
 * Enter or Space replays the flight. Reduced motion: it shows the value at
 * once, nothing flies, nothing plays by itself.
 * DEMO: with `autoplay` it steps through value, +23, +46 and back. Remove it
 * in a real app and drive `value` yourself.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  value?: number;
  label?: string;
  note?: string;
  tone?: string;
  height?: number;
  sound?: boolean;
  autoplay?: boolean;
};

const clamp = (n: number) => Math.max(0, Math.min(100, n));

export default function CometBar({ value = 38, label = "of today's plan", note = "2.6 of 6.8 km", tone = "#ff5a1c", height = 42, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const [show, setShow] = useState(clamp(value)); // the share the bar is drawn at
  const [fly, setFly] = useState(0); // goes up to restart the flight
  const shown = useRef(clamp(value));
  const touched = useRef(-1e9);
  const ctx = useRef<AudioContext | null>(null);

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
      void ctx.current?.close().catch(() => {});
    };
  }, []);

  /* the value from outside */
  useEffect(() => setShow(clamp(value)), [value]);

  /* the percent counts to where the bar is going, written straight into the page */
  useEffect(() => {
    const el = num.current;
    if (!el) return;
    if (calm) {
      shown.current = show;
      el.textContent = String(Math.round(show));
      return;
    }
    const from = shown.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      const e = 1 - Math.pow(1 - k, 3);
      shown.current = from + (show - from) * e;
      el.textContent = String(Math.round(shown.current));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [show, calm, fly]);

  /* DEMO: left alone, it moves on through a few values */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const base = clamp(value);
    const stops = [base, clamp(base + 23), clamp(base + 46), 100];
    let i = 0;
    const id = setInterval(() => {
      if (performance.now() - touched.current < 6000) return;
      i = (i + 1) % stops.length;
      if (i === 0) {
        shown.current = 0;
        setFly((n) => n + 1);
      }
      setShow(stops[i]);
    }, 2600);
    return () => clearInterval(id);
  }, [autoplay, live, calm, value]);

  const replay = () => {
    touched.current = performance.now();
    shown.current = 0;
    setFly((n) => n + 1);
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (ctx.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime;
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = "sine";
      o.frequency.setValueAtTime(260, t);
      o.frequency.exponentialRampToValueAtTime(260 + show * 6, t + 0.06);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.09);
    } catch {
      /* no sound is fine */
    }
  };

  const h = Math.max(20, Math.min(64, height));
  return (
    <button
      ref={root}
      type="button"
      className={`cmb-root${live ? "" : " cmb-off"}`}
      aria-label={`${Math.round(show)}% ${label}. Replay`}
      onClick={replay}
      style={{ "--cmb-tone": tone, "--cmb-h": `${h}px`, "--cmb-p": Math.round(show) / 100 } as CSSProperties}
    >
      <style>{css}</style>
      <span className="cmb-top">
        <span className="cmb-pct">
          <span ref={num}>{Math.round(show)}</span>%<em>{label}</em>
        </span>
        <span className="cmb-note">{note}</span>
      </span>
      <span className="cmb-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(show)} data-full={show >= 100 ? "" : undefined} key={fly} data-fly={fly > 0 ? "" : undefined}>
        <span className="cmb-hatch" />
        <span className="cmb-tail" />
        <span className="cmb-core" />
        <span className="cmb-flare" />
      </span>
    </button>
  );
}

const css = `
.cmb-root { position: relative; display: block; box-sizing: border-box; width: 348px; padding: 0 0 10px; margin: 0; border: 0; border-radius: 0; background: none; color: #fff; font: inherit; line-height: 1.3; letter-spacing: normal; text-transform: none; text-align: left; cursor: pointer; -webkit-tap-highlight-color: transparent; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; }
.cmb-root *, .cmb-root *::before, .cmb-root *::after { box-sizing: border-box; }
.cmb-root:focus-visible { outline: 2px solid rgba(255,255,255,.85); outline-offset: 12px; border-radius: 14px; }
.cmb-off * { animation-play-state: paused !important; }
.cmb-top { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 20px; }
.cmb-pct { font-size: 40px; font-weight: 500; letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; }
.cmb-pct em { font-style: normal; font-size: 16px; font-weight: 500; letter-spacing: -.01em; margin-left: 8px; color: rgba(255,255,255,.9); }
.cmb-note { font-size: 13px; font-weight: 500; color: rgba(255,255,255,.5); font-variant-numeric: tabular-nums; }
.cmb-bar { position: relative; display: block; height: var(--cmb-h); --w: calc(var(--cmb-p) * 100%); transition: transform .2s cubic-bezier(.3,1.4,.5,1); }
.cmb-root:active .cmb-bar { transform: scale(.985); }
.cmb-bar > span { position: absolute; display: block; }
/* what is left to do: fine hatching, cut away where the comet is */
.cmb-hatch { inset: 0; border-radius: 0 calc(var(--cmb-h) / 2) calc(var(--cmb-h) / 2) 0; background: repeating-linear-gradient(90deg, rgba(255,255,255,.3) 0 1px, transparent 1px 4px); -webkit-mask: linear-gradient(90deg, #000 0%, #000 78%, rgba(0,0,0,.25) 100%); mask: linear-gradient(90deg, #000 0%, #000 78%, rgba(0,0,0,.25) 100%); clip-path: inset(0 0 0 calc(var(--w) - 12px) round calc(var(--cmb-h) / 2)); transition: clip-path 1.2s cubic-bezier(.3,.9,.3,1), opacity .5s; }
.cmb-bar[data-full] .cmb-hatch { opacity: 0; }
/* the tail: the same bar again, taller, blurred, starting further left */
.cmb-tail { left: -40px; top: calc(var(--cmb-h) * -.17); height: calc(var(--cmb-h) * 1.34); width: calc(var(--w) + 36px); max-width: calc(100% + 40px); border-radius: var(--cmb-h); background: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--cmb-tone), transparent 12%) 34%, var(--cmb-tone) 100%); filter: blur(15px); transition: width 1.2s cubic-bezier(.3,.9,.3,1); }
/* the head: solid at the right, fading out to the left */
.cmb-core { left: 0; top: 0; height: var(--cmb-h); width: var(--w); border-radius: 0 calc(var(--cmb-h) / 2) calc(var(--cmb-h) / 2) 0; background: linear-gradient(90deg, var(--cmb-tone) 0%, var(--cmb-tone) 62%, color-mix(in srgb, var(--cmb-tone), #ffb060 26%) 100%); -webkit-mask: linear-gradient(90deg, transparent 0, #000 62%); mask: linear-gradient(90deg, transparent 0, #000 62%); box-shadow: 0 0 28px color-mix(in srgb, var(--cmb-tone), transparent 45%); transition: width 1.2s cubic-bezier(.3,.9,.3,1); }
.cmb-bar[data-fly] .cmb-core, .cmb-bar[data-fly] .cmb-tail { animation: cmb-fly 1.3s cubic-bezier(.25,.9,.3,1) backwards; }
@keyframes cmb-fly { from { width: 0; opacity: .2; } }
/* at 100%: a flare at the head */
.cmb-flare { right: calc(var(--cmb-h) * -.4); top: 50%; width: calc(var(--cmb-h) * 2.2); height: calc(var(--cmb-h) * 2.2); margin-top: calc(var(--cmb-h) * -1.1); border-radius: 50%; background: radial-gradient(closest-side, rgba(255,240,220,.9), color-mix(in srgb, var(--cmb-tone), transparent 40%) 36%, transparent 70%); opacity: 0; transform: scale(.4); pointer-events: none; }
.cmb-bar[data-full] .cmb-flare { animation: cmb-flare 1.5s ease-out 1s both; }
@keyframes cmb-flare { 0% { opacity: 0; transform: scale(.4); } 25% { opacity: 1; transform: scale(1); } 100% { opacity: 0; transform: scale(1.25); } }
@media (prefers-reduced-motion: reduce) {
  .cmb-root *, .cmb-root *::before, .cmb-root *::after { transition: none !important; animation: none !important; }
}
`;
