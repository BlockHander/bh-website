"use client";
// Construct Design · blur-contexts. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=blur-contexts

/**
 * BLUR CONTEXTS
 *
 * A panel of warm paper with categories on it as soft lights behind frosted
 * glass, each sized by how much it holds, drifting, merging where they meet. Point at one: it swells and the
 * others step back. Press it: it comes to the middle and says its figures;
 * press again to let it go. A tag cloud, a topic picker or a filter, with no
 * boxes in it.
 *
 *   <BlurContexts />
 *   <BlurContexts items={[{ name: "INBOX", color: "#f24a1d", size: 3, note: "128 UNREAD" }]} onPick={(name) => filter(name)} />
 *
 * Props
 *   items     [{ name, color, size, note }]: size is relative (the biggest
 *             gets the biggest light), note is the mono line shown when held
 *   width     the field's width, in px                         400
 *   height    the field's height, in px                        300
 *   paper     the panel's colour                               "#efe7d8"
 *   radius    the panel's corner radius, in px                 28
 *   blur      how soft the cores are, in px                    12
 *   drift     how fast they wander; 0 = still                  1
 *   selfPlay  swells one now and then while nobody touches it  true
 *   sound     a soft tick on a press                           true
 *   onPick    (name | null) => void
 *
 * Keyboard: Tab to a light, Enter or Space holds it or lets it go, Escape
 * lets it go. Reduced motion: nothing drifts, a held light changes place at
 * once, nothing plays by itself.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";

type Item = { name: string; color: string; size: number; note?: string };
type Props = {
  items?: Item[];
  width?: number;
  height?: number;
  paper?: string;
  radius?: number;
  blur?: number;
  drift?: number;
  selfPlay?: boolean;
  sound?: boolean;
  onPick?: (name: string | null) => void;
};

const ITEMS: Item[] = [
  { name: "LETTERS", color: "#f8420f", size: 11.3, note: "42 ENTRIES · 11,280 WORDS" },
  { name: "WORK NOTES", color: "#fbbf0a", size: 7.9, note: "31 ENTRIES · 7,940 WORDS" },
  { name: "WALKS", color: "#2fae74", size: 3.1, note: "18 ENTRIES · 3,105 WORDS" },
  { name: "DREAMS", color: "#847bf1", size: 4.5, note: "23 ENTRIES · 4,460 WORDS" },
  { name: "FAMILY", color: "#2488e6", size: 1.9, note: "9 ENTRIES · 1,870 WORDS" },
];
/** Where the lights rest, as shares of the field (up to seven; more wrap round). */
const SPOTS: [number, number][] = [[0.66, 0.34], [0.27, 0.36], [0.5, 0.7], [0.2, 0.76], [0.81, 0.72], [0.45, 0.2], [0.9, 0.3]];
const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** A tiny synthesized tick. Silent before a gesture and under <html data-cd-mute="1">. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number, to: number) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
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
        amp.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.055);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.07);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

export default function BlurContexts({ items = ITEMS, width = 400, height = 300, paper = "#efe7d8", radius = 28, blur = 12, drift = 1, selfPlay = true, sound = true, onPick }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const tick = useTick(sound);
  const root = useRef<HTMLDivElement>(null);
  const els = useRef<(HTMLButtonElement | null)[]>([]);
  const [held, setHeld] = useState<number | null>(null); // pressed: it stays in the middle
  const [over, setOver] = useState<number | null>(null); // under the pointer, or shown by the self-play
  const [live, setLive] = useState(false);
  const [busy, setBusy] = useState(false);
  const busyTimer = useRef(0);

  // Diameters by the square root of the size (areas compare, not widths), fitted to the field.
  const lights = useMemo(() => {
    const top = Math.max(...items.map((i) => i.size), 0.001);
    const big = Math.min(width, height) * 0.5;
    return items.map((it, i) => {
      const [sx, sy] = SPOTS[i % SPOTS.length];
      return { ...it, d: Math.round(big * (0.5 + 0.5 * Math.sqrt(it.size / top))), x: Math.round(sx * width), y: Math.round(sy * height), f: r3(i * 1.7 + 0.4), c: r3(0.19 + ((i * 37) % 9) * 0.011) };
    });
  }, [items, width, height]);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(busyTimer.current);
    };
  }, []);

  // Each light follows its target (rest, swollen, held in the middle, or stepped back) by a damped ease.
  const state = useRef({ held, over });
  useEffect(() => {
    state.current = { held, over };
  }, [held, over]);
  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pose = lights.map((l) => ({ x: l.x, y: l.y, s: 1, o: 1 }));
    const mid = { x: width / 2, y: height / 2 };
    const place = (t: number, k: number) => {
      const { held: h, over: o } = state.current;
      lights.forEach((l, i) => {
        const p = pose[i];
        const amp = calm ? 0 : Math.min(width, height) * 0.045;
        let tx = l.x + Math.sin(t * l.c * drift + l.f) * amp + Math.sin(t * l.c * 0.43 * drift + l.f * 2) * amp * 0.6;
        let ty = l.y + Math.cos(t * l.c * 0.8 * drift + l.f) * amp * 0.8;
        let ts = 1 + (calm ? 0 : Math.sin(t * l.c * 1.3 + l.f) * 0.035);
        let to = 1;
        if (h === i) {
          tx = mid.x;
          ty = mid.y;
          ts = Math.min(1.6, (Math.min(width, height) * 0.62) / l.d);
        } else if (h !== null) {
          const dx = tx - mid.x;
          const dy = ty - mid.y;
          const len = Math.hypot(dx, dy) || 1;
          tx += (dx / len) * 22;
          ty += (dy / len) * 22;
          ts = 0.8;
          to = 0.32;
        } else if (o === i) ts = 1.2;
        else if (o !== null) {
          ts = 0.9;
          to = 0.55;
        }
        p.x += (tx - p.x) * k;
        p.y += (ty - p.y) * k;
        p.s += (ts - p.s) * k;
        p.o += (to - p.o) * k;
        const el = els.current[i];
        if (el) {
          el.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) scale(${p.s.toFixed(3)})`;
          el.style.opacity = p.o.toFixed(3);
        }
      });
    };
    if (calm || !live) {
      place(0, 1);
      if (!calm) return;
      // Reduced motion: no loop, so place again whenever the choice changes.
      const again = window.setInterval(() => place(0, 1), 120);
      return () => window.clearInterval(again);
    }
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      place(now / 1000, 1 - Math.exp(-dt * 5.4));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [lights, width, height, drift, live]);

  // Left alone, one light swells, then the next.
  useEffect(() => {
    if (!selfPlay || !live || busy || held !== null || !lights.length) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = -1;
    let on = false;
    const t = window.setInterval(() => {
      on = !on;
      if (on) i = (i + 1) % lights.length;
      setOver(on ? i : null);
    }, 1500);
    return () => {
      window.clearInterval(t);
      // put back only what the self-play swelled: the light under a pointer stays
      if (on) setOver((cur) => (cur === i ? null : cur));
    };
  }, [selfPlay, live, busy, held, lights.length]);

  const touched = () => {
    setBusy(true);
    window.clearTimeout(busyTimer.current);
    busyTimer.current = window.setTimeout(() => setBusy(false), 6000);
  };
  const press = (i: number) => {
    const next = held === i ? null : i;
    tick(next === null ? 420 : 560, next === null ? 300 : 720);
    setHeld(next);
    onPick?.(next === null ? null : lights[i].name);
  };

  return (
    <div
      ref={root}
      className="blc-root"
      style={{ width, height, background: paper, borderRadius: radius, "--blc-blur": `${blur}px` } as CSSProperties}
      onPointerDownCapture={(e) => e.isTrusted && touched()}
      onPointerMove={(e) => e.isTrusted && !busy && touched()}
      onKeyDownCapture={(e) => {
        if (e.isTrusted) touched();
        if (e.key === "Escape" && held !== null) press(held);
      }}
      onPointerLeave={() => setOver(null)}
    >
      <style>{css}</style>
      {/* the paper's grain, over the lights */}
      <svg className="blc-grain" aria-hidden>
        <filter id={`${uid}g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.09  0 0 0 0 0.085  0 0 0 0 0.08  0 0 0 0.5 0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${uid}g)`} />
      </svg>
      {lights.map((l, i) => (
        <button
          key={l.name}
          ref={(el) => {
            els.current[i] = el;
          }}
          type="button"
          className={`blc-light${held === i ? " blc-held" : ""}`}
          style={{ width: l.d, height: l.d, margin: -l.d / 2, "--tone": l.color, transform: `translate3d(${l.x}px, ${l.y}px, 0) scale(1)` } as CSSProperties}
          aria-pressed={held === i}
          aria-label={l.note ? `${l.name}, ${l.note}` : l.name}
          onPointerEnter={(e) => e.pointerType === "mouse" && setOver(i)}
          onFocus={() => setOver(i)}
          onBlur={() => setOver(null)}
          onClick={() => press(i)}
        >
          <span className="blc-glow" aria-hidden />
          <span className="blc-core" aria-hidden />
          <span className="blc-name">
            {l.name}
            {l.note ? <small>{l.note}</small> : null}
          </span>
        </button>
      ))}
    </div>
  );
}

const css = `
/* its own reset, so it is the same with or without a page reset under it; inside :where(), so it weighs nothing */
:where(.blc-root, .blc-root *, .blc-root *::before, .blc-root *::after) { box-sizing: border-box; margin: 0; padding: 0; }
.blc-root { position: relative; overflow: hidden; isolation: isolate; font-family: inherit; font-size: 16px; line-height: 1.2; letter-spacing: normal; text-align: left; user-select: none; -webkit-user-select: none; }
.blc-grain { position: absolute; inset: 0; display: block; width: 100%; height: 100%; max-width: none; pointer-events: none; opacity: .2; mix-blend-mode: multiply; z-index: 3; }
.blc-light { position: absolute; left: 0; top: 0; padding: 0; border: 0; background: none; border-radius: 50%; font: inherit; color: inherit; appearance: none; -webkit-appearance: none; cursor: pointer; will-change: transform, opacity; -webkit-tap-highlight-color: transparent; }
.blc-glow, .blc-core { position: absolute; border-radius: 50%; pointer-events: none; }
.blc-glow { inset: -38%; background: radial-gradient(circle, color-mix(in srgb, var(--tone) 60%, transparent) 0%, color-mix(in srgb, var(--tone) 32%, transparent) 34%, color-mix(in srgb, var(--tone) 0%, transparent) 68%); }
/* the centre is the hottest point and the edge has no ring: the tone, then less and less of it, gone by 74% */
.blc-core { inset: 2%; background: radial-gradient(circle, var(--tone) 0%, var(--tone) 16%, color-mix(in srgb, var(--tone) 84%, transparent) 32%, color-mix(in srgb, var(--tone) 52%, transparent) 49%, color-mix(in srgb, var(--tone) 16%, transparent) 63%, color-mix(in srgb, var(--tone) 0%, transparent) 74%); filter: blur(var(--blc-blur)); }
.blc-name { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 170px; text-align: center; font: 500 10px/1.35 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .14em; color: rgba(23, 22, 20, .88); }
.blc-name small { display: block; height: 0; font: 400 7.5px/1.5 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .1em; white-space: nowrap; opacity: 0; transform: translateY(-3px); transition: opacity .3s, transform .4s cubic-bezier(.2, .8, .2, 1); }
.blc-held { z-index: 2; }
.blc-held .blc-name small { opacity: .8; transform: translateY(4px); transition-delay: .2s; }
/* a light has no edge to put a ring on: the keyboard's focus is a hairline circle inside it */
.blc-light:focus-visible { outline: none; }
.blc-light:focus-visible::after { content: ""; position: absolute; inset: 15%; border-radius: 50%; border: 1.5px solid rgba(23, 22, 20, .6); pointer-events: none; }
@media (prefers-reduced-motion: reduce) { .blc-name small { transition: none; } }
`;
