"use client";
// Construct Design · pebble-pills. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pebble-pills

/**
 * PEBBLE PILLS
 *
 * Four outlined pills, each holding a short line, lying against each other at
 * odd angles like pebbles in a hand. They are thrown in from apart and settle
 * on springs, then keep breathing a little. Point at one and it fills, and its
 * neighbours shift out of its way. Left alone, the fill walks from one to the
 * next. Use it for a handful of promises, steps or filters where one is picked.
 *
 *   <PebblePills />
 *   <PebblePills items={["Free\nreturns", "Ships in\na day", "Made to\norder", "Two year\nwarranty"]} tone="#b6e021" onPick={(i) => setTab(i)} />
 *
 * Props
 *   items    four short labels; a "\n" breaks the line            (four promises of a wallet app)
 *   tone     the fill of the picked pill                          "#ffffff"
 *   pick     which one is picked at first, 0 to 3                 1
 *   autoplay the fill walks by itself until someone points        true
 *   sound    a tiny tick when the pick changes by hand            true
 *   onPick   called with the index when one is picked by hand
 *
 * Keyboard: each pill is a button; the arrow keys move the pick along them.
 * Touch: tap a pill.
 * Reduced motion: the pills at rest, the pick still changes, nothing springs.
 * The tick is silent before a first gesture and under html[data-cd-mute="1"].
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = { items?: string[]; tone?: string; pick?: number; autoplay?: boolean; sound?: boolean; onPick?: (index: number) => void };

// where each pill rests in a 392 × 262 box: centre, size, turn
const REST = [
  { x: 268, y: 58, w: 152, h: 84, r: -27 },
  { x: 190, y: 143, w: 154, h: 86, r: 28 },
  { x: 315, y: 170, w: 160, h: 82, r: 70 },
  { x: 80, y: 200, w: 156, h: 88, r: 0 },
];

export default function PebblePills({
  items = ["Keys stay\non the phone", "Rate held\nfor 30 s", "One flat\nfee", "At your bank\nby tomorrow"],
  tone = "#ffffff",
  pick = 1,
  autoplay = true,
  sound = true,
  onPick,
}: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(Math.max(0, Math.min(3, pick)));
  const live = useRef({ active, held: 0, sound, autoplay });
  live.current.active = active; live.current.sound = sound; live.current.autoplay = autoplay;
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => { setActive(Math.max(0, Math.min(3, pick))); }, [pick]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = Array.from(el.querySelectorAll<HTMLElement>(".pbp-pill"));
    const st = REST.map((p, i) => ({ x: (p.x - 213) * 0.4 + (i % 2 ? 18 : -18), y: (p.y - 143) * 0.5 - 26, r: (i % 2 ? 1 : -1) * (14 + i * 4), vx: 0, vy: 0, vr: 0 }));
    let raf = 0, last = 0, t = 0, seen = true;
    const frame = (now: number) => {
      raf = 0;
      const dt = Math.min(0.034, last ? (now - last) / 1000 : 0.016); last = now; t += dt;
      const A = REST[live.current.active];
      st.forEach((s, i) => {
        const p = REST[i];
        let tx = Math.sin(t * 0.7 + i * 1.9) * 1.4, ty = Math.cos(t * 0.6 + i * 1.3) * 1.3, tr = Math.sin(t * 0.5 + i * 2.2) * 0.7;
        if (i !== live.current.active) {
          const dx = p.x - A.x, dy = p.y - A.y, d = Math.hypot(dx, dy) || 1;
          const f = Math.max(0, 1 - d / 220) * 8;
          tx += (dx / d) * f; ty += (dy / d) * f; tr += (dx > 0 ? 1 : -1) * f * 0.25;
        }
        s.vx += (62 * (tx - s.x) - 9.5 * s.vx) * dt; s.vy += (62 * (ty - s.y) - 9.5 * s.vy) * dt; s.vr += (46 * (tr - s.r) - 8 * s.vr) * dt;
        s.x += s.vx * dt; s.y += s.vy * dt; s.r += s.vr * dt;
        const e = els[i].style;
        e.setProperty("--dx", `${s.x.toFixed(2)}px`); e.setProperty("--dy", `${s.y.toFixed(2)}px`); e.setProperty("--dr", `${s.r.toFixed(2)}deg`);
      });
      if (seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    kick();
    const id = window.setInterval(() => {
      if (live.current.autoplay && seen && !document.hidden && performance.now() > live.current.held) setActive((a) => (a + 1) % REST.length);
    }, 2100);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); window.clearInterval(id);
      document.removeEventListener("visibilitychange", kick);
      els.forEach((e) => { e.style.removeProperty("--dx"); e.style.removeProperty("--dy"); e.style.removeProperty("--dr"); });
    };
  }, []);

  const tick = (hz: number) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
    if (nav.userActivation && !nav.userActivation.hasBeenActive) return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current || (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "sine"; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 0.6, t + 0.05);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.06);
    } catch { /* no sound is fine */ }
  };
  const choose = (i: number, quiet?: boolean) => {
    live.current.held = performance.now() + 6000;
    if (i === active) return;
    setActive(i);
    if (!quiet) tick(1250 + i * 130);
    onPick?.(i);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (active + d + REST.length) % REST.length;
    choose(n);
    box.current?.querySelectorAll<HTMLButtonElement>(".pbp-pill")[n]?.focus();
  };

  return (
    <div ref={box} className="pbp-root" role="group" aria-label="Pick one" onKeyDown={onKey} style={{ "--pbp-tone": tone } as CSSProperties}>
      <style>{css}</style>
      {REST.map((p, i) => (
        <button
          type="button"
          key={i}
          className="pbp-pill"
          data-on={i === active ? "1" : undefined}
          aria-pressed={i === active}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") choose(i); }}
          onFocus={() => choose(i, true)}
          onClick={() => choose(i)}
          style={{ left: p.x, top: p.y, width: p.w, height: p.h, "--r": `${p.r}deg` } as CSSProperties}
        >
          <span>{(items[i] ?? "").split("\n").map((l, k) => <i key={k}>{l}</i>)}</span>
        </button>
      ))}
    </div>
  );
}

const css = `
.pbp-root,.pbp-root *,.pbp-root *::before,.pbp-root *::after{box-sizing:border-box}
.pbp-root{position:relative;width:392px;height:262px;color:#fff;line-height:1.2}
.pbp-pill{position:absolute;margin:0;padding:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:inherit;background:none;cursor:pointer;border:1px solid currentColor;border-radius:60px;text-align:center;-webkit-appearance:none;appearance:none;display:grid;place-items:center;will-change:transform;-webkit-tap-highlight-color:transparent;
  --dx:0px;--dy:0px;--dr:0deg;transform:translate(-50%,-50%) translate(var(--dx),var(--dy)) rotate(calc(var(--r) + var(--dr)));transition:background .35s cubic-bezier(.2,.8,.2,1),color .35s,border-color .35s}
.pbp-pill span{display:flex;flex-direction:column;align-items:center;transform:rotate(calc((var(--r) + var(--dr)) * -1));font-size:13.5px;font-weight:500;line-height:1.2;letter-spacing:-.005em;white-space:nowrap;pointer-events:none}
.pbp-pill i{font-style:normal}
.pbp-pill[data-on]{background:var(--pbp-tone);color:#0a0a0a;border-color:var(--pbp-tone)}
.pbp-pill:focus-visible{outline:2px solid #fff;outline-offset:3px}
.pbp-pill:active span{transform:rotate(calc((var(--r) + var(--dr)) * -1)) scale(.97)}
@media (prefers-reduced-motion:reduce){.pbp-pill{transition:none}}
`;
