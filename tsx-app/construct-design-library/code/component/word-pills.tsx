"use client";
// Construct Design · word-pills. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=word-pills

/**
 * WORD PILLS
 *
 * A sentence in four big pills, two by two: a pale one, a bronze one, a
 * black one that holds a long arrow, a blue-grey one. Every few seconds the words change:
 * the old word leaves upwards, the new one rises from below with a small
 * overshoot, and the arrow slides in again from the left. Point at a pill
 * and it grows while its neighbours give way. Click any of them (or use the
 * arrow keys) for the next sentence.
 *
 * Use it as the loud line of a landing page, a manifesto, or a "what we do"
 * row; each pill is a real button, so it can also be four links.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <WordPills />
 *   <WordPills words={[["We", "Design", "Banks"], ["We", "Build", "Apps"]]} interval={3000} onChange={(i) => track(i)} />
 *
 * Props
 *   words     the sentences: [first, second, last] each         four sentences
 *   accent    the colour of the second pill (it deepens to the right)   "#d98d42"
 *   interval  ms between sentences                               2400
 *   autoplay  changes by itself while nobody is on it            true
 *   sound     a tick when you change the sentence                true
 *   onChange  called with the index of the sentence on show
 *   onPick    called with the pill (0 to 3) and the sentence when one is pressed
 *
 * Keyboard: Tab to a pill; Enter or Space, Arrow Right or Left change the sentence.
 * Reduced motion: the words swap without travelling, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  words?: [string, string, string][];
  accent?: string;
  interval?: number;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (index: number) => void;
  onPick?: (pill: number, index: number) => void;
};

const WORDS: [string, string, string][] = [
  ["We", "Cut", "Noise"],
  ["We", "Find", "The point"],
  ["We", "Ship", "Sooner"],
  ["You", "Own", "It all"],
];

/** Words in one place: the one that is on, the one that just left (it goes up), the rest wait below. */
function Stack({ items, at }: { items: string[]; at: number }) {
  const n = Math.max(1, items.length);
  const out = (at - 1 + n) % n;
  return (
    <span className="wdp-stack">
      {items.map((s, i) => (
        <span key={i} className={i === at ? "wdp-on" : i === out && n > 1 ? "wdp-out" : "wdp-wait"} aria-hidden={i !== at}>
          {s}
        </span>
      ))}
    </span>
  );
}

export default function WordPills({ words = WORDS, accent = "#d98d42", interval = 2400, autoplay = true, sound = true, onChange, onPick }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const n = Math.max(1, words.length);
  const [turn, setTurn] = useState(0);
  const at = ((turn % n) + n) % n;
  const live = useRef({ sound, onChange });
  live.current = { sound, onChange };
  const held = useRef(-1e9);
  const over = useRef(false);

  const audio = useRef<AudioContext | null>(null);
  const tick = useCallback(() => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = (audio.current ??= new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "triangle"; o.frequency.setValueAtTime(1500, t); o.frequency.exponentialRampToValueAtTime(820, t + 0.045);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.06);
    } catch {
      /* sound is a nicety; never let it break the block */
    }
  }, []);
  useEffect(() => () => { void audio.current?.close(); }, []);

  useEffect(() => { live.current.onChange?.(at); }, [at]);

  /* by itself: only on screen, never under the pointer, and not for 6 s after a hand changed it */
  useEffect(() => {
    const el = root.current;
    if (!autoplay || !el || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!seen || document.hidden || over.current || performance.now() - held.current < 6000) return;
      setTurn((v) => v + 1);
    }, Math.max(900, interval));
    return () => { io.disconnect(); window.clearInterval(id); };
  }, [autoplay, interval, n]);

  const go = (d: number, pill?: number) => {
    held.current = performance.now();
    setTurn((v) => v + d);
    tick();
    if (pill !== undefined) onPick?.(pill, at);
  };
  const onKey = (e: RKeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(-1); }
  };
  const col = (i: number) => words.map((s) => s[i]);

  return (
    <div
      ref={root}
      className="wdp-root"
      style={{ "--wdp-accent": accent } as CSSProperties}
      role="group"
      aria-label={words[at]?.join(" ")}
      onKeyDown={onKey}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") over.current = true; }}
      onPointerLeave={() => { over.current = false; }}
    >
      <style>{css}</style>
      <button type="button" className="wdp-pill wdp-a" onClick={() => go(1, 0)}><Stack items={col(0)} at={at} /></button>
      <button type="button" className="wdp-pill wdp-b" onClick={() => go(1, 1)}><Stack items={col(1)} at={at} /></button>
      <button type="button" className="wdp-pill wdp-c" aria-label="Next sentence" onClick={() => go(1, 2)}>
        <span key={turn} className="wdp-arrow">
          <svg viewBox="0 0 96 36" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 18h88M76 4l15 14-15 14" /></svg>
        </span>
      </button>
      <button type="button" className="wdp-pill wdp-d" onClick={() => go(1, 3)}><Stack items={col(2)} at={at} /></button>
    </div>
  );
}

const css = `
.wdp-root{box-sizing:border-box;display:flex;flex-wrap:wrap;width:min(100%,400px);font-size:16px;line-height:1.2;font-family:inherit;-webkit-font-smoothing:antialiased}
.wdp-root *,.wdp-root *::before,.wdp-root *::after{box-sizing:border-box}
.wdp-pill{position:relative;flex:1 1 40%;min-width:0;height:100px;border:0;margin:0;padding:0;border-radius:50px;display:grid;place-items:center;overflow:hidden;cursor:pointer;-webkit-appearance:none;appearance:none;
  font:inherit;font-size:31px;font-weight:500;letter-spacing:-.05em;line-height:1.2;text-transform:none;-webkit-tap-highlight-color:transparent;
  transition:flex-grow .6s cubic-bezier(.3,1.3,.4,1),transform .2s ease}
.wdp-pill:hover{flex-grow:1.7}
.wdp-pill:active{transform:scale(.975)}
.wdp-pill:focus-visible{outline:2px solid #131316;outline-offset:3px;z-index:1}
.wdp-a{background:#fff;color:#131316;box-shadow:inset 0 -10px 18px -10px rgba(19,19,22,.08),inset 0 0 0 1px rgba(19,19,22,.04)}
.wdp-b{background:linear-gradient(100deg,var(--wdp-accent,#d98d42) 0%,color-mix(in srgb,var(--wdp-accent,#d98d42) 62%,#3a1408) 52%,color-mix(in srgb,var(--wdp-accent,#d98d42) 30%,#3a1408) 100%);color:color-mix(in srgb,var(--wdp-accent,#d98d42) 45%,#fff5e6)}
.wdp-c{background:#050506;color:#fff}
.wdp-d{background:#dde1e6;color:#aab1bb}
.wdp-stack{display:inline-grid}
.wdp-stack>span{display:block;grid-area:1/1;white-space:nowrap;text-align:center;transition:transform .62s cubic-bezier(.3,1.25,.4,1),opacity .36s ease}
.wdp-stack>.wdp-out{opacity:0;transform:translateY(-70%)}
.wdp-stack>.wdp-wait{opacity:0;transform:translateY(70%);transition:none}
.wdp-arrow{display:block;width:74px;animation:wdp-in .8s cubic-bezier(.3,1.2,.4,1) both}
.wdp-arrow svg{display:block;width:100%;max-width:none;height:auto;overflow:visible}
.wdp-c:hover .wdp-arrow svg{animation:wdp-nudge .9s cubic-bezier(.4,0,.2,1) infinite}
@keyframes wdp-in{0%{transform:translateX(-150px);opacity:0}100%{transform:none;opacity:1}}
@keyframes wdp-nudge{50%{transform:translateX(7px)}}
@media (prefers-reduced-motion:reduce){
  .wdp-pill,.wdp-stack>span{transition:none}
  .wdp-arrow,.wdp-c:hover .wdp-arrow svg{animation:none}
}
`;
