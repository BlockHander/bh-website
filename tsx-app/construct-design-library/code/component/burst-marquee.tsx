"use client";
// Construct Design · burst-marquee. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=burst-marquee

/**
 * BURST MARQUEE
 *
 * A band of heavy capitals running sideways, a twelve-ray burst between each
 * pair of words. The bursts are geared to the band: they turn exactly as far
 * as the words travel, so when the band slows they wind down with it, and
 * when it turns round they spin back. Point at the band and it slows to a
 * crawl; the word under the pointer stays bright and the others dim. Press
 * (or Enter, Space) and the band flicks round and runs the other way. Left
 * alone it runs, and turns round by itself now and then.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BurstMarquee words={["Website design", "Brand strategy", "Real results"]} speed={90} />
 *
 * Props
 *   words     the words in the band                                   five services
 *   speed     how fast it runs, in px a second                        70
 *   tone      the colour of the bursts                                "#b6c8da"
 *   band      the colour of the band itself                           "#0a0d1e"
 *   onPick    called with the word that was pressed
 *   sound     a tick when the band turns round                        true
 *   autoplay  turns round by itself while nobody is on it;
 *             set false in your app                                   true
 *
 * It fills the width it is given. Keyboard: Tab to the band, Enter or Space
 * turns it round, ← and → set its direction.
 * Reduced motion: the band holds still; the words can still be read.
 */

import { useCallback, useEffect, useRef, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  words?: string[];
  speed?: number;
  tone?: string;
  band?: string;
  onPick?: (word: string) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick. Silent when `sound` is false, when the page is
   muted (html[data-cd-mute="1"]) and until the visitor has touched the page.
   To make the block silent for good, delete this hook and its calls. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f: number) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime, o = a.createOscillator(), g = a.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        o.connect(g).connect(a.destination);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound, no harm */
      }
    },
    [on],
  );
}

const WORDS = ["Identity", "Art direction", "Film & motion", "Packaging", "Type design"];
const RAYS = Array.from({ length: 12 }, (_, i) => i * 30);
const COPIES = [0, 1, 2, 3];

export default function BurstMarquee({
  words = WORDS,
  speed = 70,
  tone = "#b6c8da",
  band = "#0a0d1e",
  onPick,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tick = useTick(sound);
  const live = useRef({ speed, autoplay });
  live.current = { speed, autoplay };
  const turn = useRef<(dir?: 1 | -1) => void>(() => {});

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const track = el.querySelector<HTMLElement>(".bmq-track");
    if (!track) return;
    let x = 0, turned = 0, dir = 1, v = 1, slow = 1, over = false, idle = 0;
    turn.current = (d) => { dir = d ?? (dir > 0 ? -1 : 1); idle = 0; };
    const frame = (dt: number) => {
      const L = live.current, s = dt / 1000;
      // the speed chases its direction with a little overshoot, so a turn reads as a flick
      v += (dir * 1.0 - v) * (1 - Math.exp(-dt / 260));
      slow += ((over ? 0.14 : 1) - slow) * (1 - Math.exp(-dt / 300));
      const half = track.scrollWidth / COPIES.length * 2 || 1;
      const step = v * slow * L.speed * s;
      x = (((x + step) % half) + half) % half;
      turned = (turned + (step / 94) * 360) % 360;
      track.style.transform = `translate3d(${(-x).toFixed(2)}px,0,0)`;
      // geared: a burst of 30px turns once every 94px of travel
      el.style.setProperty("--bmq-a", `${turned.toFixed(1)}deg`);
      if (L.autoplay && !over) { idle += s; if (idle > 7.5) { idle = 0; dir = dir > 0 ? -1 : 1; } }
    };
    let raf = 0, prev = 0, seen = true;
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      frame(dt);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const go = () => { if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop); };
    const enter = (e: PointerEvent) => { if (e.pointerType === "mouse") { over = true; idle = 0; } };
    const leave = () => { over = false; };
    el.addEventListener("pointerenter", enter); el.addEventListener("pointerleave", leave);
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); });
    io.observe(el);
    document.addEventListener("visibilitychange", go);
    reduced.addEventListener?.("change", go);
    go();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", go);
      reduced.removeEventListener?.("change", go);
      el.removeEventListener("pointerenter", enter); el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const flip = (word?: string) => { turn.current(); tick(1180); if (word) onPick?.(word); };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); turn.current(1); tick(1180); }
    else if (e.key === "ArrowRight") { e.preventDefault(); turn.current(-1); tick(1180); }
  };

  return (
    <div
      ref={root}
      className="bmq-root"
      role="button"
      tabIndex={0}
      aria-label={`${words.join(", ")}. Press to turn the band round.`}
      style={{ "--bmq-tone": tone, "--bmq-band": band } as CSSProperties}
      onKeyDown={onKey}
      onClick={(e) => flip((e.target as HTMLElement).closest<HTMLElement>(".bmq-word")?.dataset.word)}
    >
      <style>{css}</style>
      <div className="bmq-track" aria-hidden="true">
        {COPIES.map((k) =>
          words.map((w) => (
            <span key={`${k}-${w}`} className="bmq-item">
              <span className="bmq-word" data-word={w}>{w}</span>
              <svg className="bmq-burst" viewBox="0 0 40 40">
                {RAYS.map((a) => <path key={a} d="M20 3.2 21.7 12.4h-3.4Z" transform={`rotate(${a} 20 20)`} />)}
              </svg>
            </span>
          )),
        )}
      </div>
    </div>
  );
}

const css = `
.bmq-root,.bmq-root *,.bmq-root *::before,.bmq-root *::after{box-sizing:border-box}
.bmq-root svg{max-width:none}
.bmq-root{--bmq-a:0deg;position:relative;line-height:1;letter-spacing:normal;display:flex;align-items:center;width:100%;height:84px;overflow:hidden;cursor:pointer;user-select:none;-webkit-user-select:none;
  background:var(--bmq-band,#0a0d1e);color:#fff;font:inherit;-webkit-tap-highlight-color:transparent}
.bmq-root:focus-visible{outline:2px solid #9cc3ff;outline-offset:-2px}
.bmq-root::before,.bmq-root::after{content:"";position:absolute;top:0;bottom:0;width:64px;z-index:1;pointer-events:none}
.bmq-root::before{left:0;background:linear-gradient(90deg,var(--bmq-band,#0a0d1e),transparent)}
.bmq-root::after{right:0;background:linear-gradient(270deg,var(--bmq-band,#0a0d1e),transparent)}
.bmq-track{display:flex;flex:none;will-change:transform}
.bmq-item{display:flex;align-items:center;flex:none}
.bmq-word{font-weight:500;font-size:26px;line-height:1;letter-spacing:-.045em;text-transform:uppercase;white-space:nowrap;transition:opacity .35s ease,transform .2s cubic-bezier(.3,1.4,.5,1)}
.bmq-burst{width:30px;height:30px;margin:0 28px;flex:none;fill:var(--bmq-tone,#b6c8da);transform:rotate(var(--bmq-a));will-change:transform}
@media (hover:hover){
  .bmq-root:hover .bmq-word{opacity:.38}
  .bmq-root:hover .bmq-word:hover{opacity:1}
}
.bmq-word:active{transform:scale(.97)}
`;
