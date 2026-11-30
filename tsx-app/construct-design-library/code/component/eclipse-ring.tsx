"use client";
// Construct Design · eclipse-ring. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=eclipse-ring

/**
 * ECLIPSE RING
 *
 * A black disc with a thin, bright corona behind it and one flare of light
 * that travels round its rim. Left alone the flare orbits slowly and the
 * corona breathes. Bring the pointer near: the flare leaves its orbit and
 * goes to the point of the rim nearest to you, and it grows as you come
 * closer to the edge (the box around the disc is the hover area). Inside the disc: a line, a sentence and two round
 * buttons. Press either (or Enter): the two slide together, the corona
 * flares all the way round once, and it settles again.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <EclipseRing title={["Share", "the view"]} pair={["MR", "AK"]} onJoin={() => invite()} />
 *
 * Props
 *   title     [the slanted word, the rest]                    ["Share", "the view"]
 *   text      the sentence under it                           "Bring your partner in for free."
 *   pair      the two round buttons                           ["MR", "AK"]
 *   tone      the colour of the light                         "#c9dcff"
 *   size      the disc, in px (the light needs 20% more
 *             on every side, so the box is 1.4 times this)    208
 *   orbit     seconds for one turn of the flare               14
 *   onJoin    called when the two are joined
 *   sound     a low soft tone as the corona flares            true
 *   autoplay  joins by itself now and then while nobody is
 *             near; set false in your app                     true
 *
 * The joined state resets itself after 1.7 s so the next visitor can try it
 * (remove the timeout in `join` to keep it).
 * Keyboard: Tab to either button, Enter or Space joins.
 * Reduced motion: the flare rests at the upper right, nothing turns, the
 * press changes the state without the flare.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  title?: [string, string];
  text?: string;
  pair?: [string, string];
  tone?: string;
  size?: number;
  orbit?: number;
  onJoin?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

export default function EclipseRing({
  title = ["Share", "the view"],
  text = "Bring your partner in for free.",
  pair = ["MR", "AK"],
  tone = "#c9dcff",
  size = 208,
  orbit = 14,
  onJoin,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [joined, setJoined] = useState(false);
  const live = useRef({ touch: -1e9, busy: false });
  const audio = useRef<AudioContext | null>(null);

  const tone2 = useCallback(() => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(330, ac.currentTime);
      o.frequency.exponentialRampToValueAtTime(495, ac.currentTime + 0.06);
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.05, ac.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.06);
      o.connect(g).connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + 0.07);
    } catch {}
  }, [sound]);

  const join = useCallback(
    (byHand: boolean) => {
      const L = live.current;
      if (L.busy) return;
      L.busy = true;
      if (byHand) {
        L.touch = performance.now();
        tone2();
        onJoin?.();
      }
      setJoined(true);
      // Demo: it lets go again so the next visitor can press it.
      window.setTimeout(() => {
        setJoined(false);
        L.busy = false;
      }, 1700);
    },
    [onJoin, tone2],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const L = live.current;
    let raf = 0, on = false, dead = false, last = 0;
    let ang = 38, near = 0, tAng: number | null = null, tNear = 0, nextAuto = performance.now() + 4200;
    const frame = (now: number) => {
      raf = 0;
      if (dead) return;
      const dt = Math.min(64, now - (last || now));
      last = now;
      if (tAng === null) ang += (360 / (orbit * 1000)) * dt;
      else {
        const d = ((tAng - ang + 540) % 360) - 180;
        ang += d * Math.min(1, dt * 0.009);
      }
      near += (tNear - near) * Math.min(1, dt * 0.008);
      el.style.setProperty("--a", (((ang % 360) + 360) % 360).toFixed(2) + "deg");
      el.style.setProperty("--n", near.toFixed(3));
      if (autoplay && now > nextAuto && now - L.touch > 6000) {
        nextAuto = now + 7200;
        join(false);
      }
      if (on) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      el.classList.toggle("ecr-paused", !on);
      last = 0;
      if (on && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(el);
    const move = (e: PointerEvent) => {
      const disc = el.querySelector<HTMLElement>(".ecr-disc");
      if (!disc) return;
      const r = disc.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      // 0deg is the top of the disc, clockwise.
      tAng = (Math.atan2(dx, -dy) * 180) / Math.PI;
      const rim = Math.abs(Math.hypot(dx, dy) - r.width / 2) / (r.width / 2);
      tNear = Math.max(0, 1 - rim * 1.6);
      L.touch = performance.now();
    };
    const leave = () => {
      tAng = null;
      tNear = 0;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [orbit, autoplay, join]);

  const vars = { "--c": tone, "--s": `${size}px` } as CSSProperties;
  return (
    <div ref={root} className="ecr-root" data-joined={joined ? "1" : "0"} style={vars}>
      <style>{css}</style>
      <i className="ecr-halo" aria-hidden />
      <i className="ecr-corona" aria-hidden />
      <i className="ecr-orbit" aria-hidden>
        <i />
      </i>
      <div className="ecr-disc">
        <p className="ecr-title">
          <em>{title[0]}</em> {title[1]}
        </p>
        <p className="ecr-text">{text}</p>
        <span className="ecr-pair">
          <button type="button" onClick={() => join(true)} aria-pressed={joined} aria-label={`Join ${pair[0]} and ${pair[1]}`}>
            {pair[0]}
          </button>
          <i aria-hidden>
            <svg viewBox="0 0 16 16">
              <path d="M6.6 9.4a2.6 2.6 0 0 0 3.7 0l2-2a2.6 2.6 0 0 0-3.7-3.7l-.6.6M9.4 6.6a2.6 2.6 0 0 0-3.7 0l-2 2a2.6 2.6 0 0 0 3.7 3.7l.6-.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            </svg>
          </i>
          <button type="button" onClick={() => join(true)} aria-pressed={joined} aria-label={`Join ${pair[0]} and ${pair[1]}`}>
            {pair[1]}
          </button>
        </span>
      </div>
    </div>
  );
}

const css = `
.ecr-root{--a:38deg;--n:0;box-sizing:border-box;position:relative;margin:0;padding:0;line-height:1.3;text-align:left;width:calc(var(--s) * 1.4);height:calc(var(--s) * 1.4);color:#fff;font-family:inherit;-webkit-font-smoothing:antialiased}
.ecr-root *,.ecr-root *::before,.ecr-root *::after{box-sizing:border-box}
.ecr-root>i{position:absolute;display:block;border-radius:50%;pointer-events:none}
.ecr-paused *,.ecr-paused *::before,.ecr-paused *::after{animation-play-state:paused!important}
.ecr-halo{inset:calc(var(--s) * -.01);background:radial-gradient(closest-side,transparent 68%,color-mix(in srgb,var(--c) 24%,transparent) 73%,color-mix(in srgb,var(--c) 9%,transparent) 84%,transparent 98%);animation:ecr-breathe 6s ease-in-out infinite}
@keyframes ecr-breathe{0%,100%{opacity:.7;transform:scale(1)}50%{opacity:1;transform:scale(1.04)}}
.ecr-corona{inset:calc(var(--s) * .155);background:conic-gradient(from 20deg,color-mix(in srgb,var(--c) 96%,transparent),color-mix(in srgb,var(--c) 34%,transparent) 14%,color-mix(in srgb,var(--c) 82%,transparent) 27%,color-mix(in srgb,var(--c) 28%,transparent) 42%,color-mix(in srgb,var(--c) 96%,transparent) 55%,color-mix(in srgb,var(--c) 30%,transparent) 70%,color-mix(in srgb,var(--c) 78%,transparent) 84%,color-mix(in srgb,var(--c) 96%,transparent));filter:blur(calc(var(--s) * .027));animation:ecr-turn 46s linear infinite;transition:filter .8s ease,scale 1.1s cubic-bezier(.2,.8,.2,1)}
@keyframes ecr-turn{to{transform:rotate(360deg)}}
.ecr-orbit{inset:calc(var(--s) * .2 - 1px);transform:rotate(var(--a))}
.ecr-orbit i{position:absolute;display:block;left:50%;top:calc(var(--s) * -.03);width:calc(var(--s) * .3);height:calc(var(--s) * .07);margin-left:calc(var(--s) * -.15);border-radius:50%;background:radial-gradient(closest-side,#fff,color-mix(in srgb,var(--c) 85%,transparent) 26%,color-mix(in srgb,var(--c) 30%,transparent) 58%,transparent);filter:blur(1.2px);transform:scale(calc(1 + var(--n) * .55));transition:opacity .6s}
.ecr-orbit i::before{content:"";position:absolute;left:50%;top:50%;width:calc(var(--s) * .044);height:calc(var(--s) * .044);margin:calc(var(--s) * -.022) 0 0 calc(var(--s) * -.022);border-radius:50%;background:#fff;box-shadow:0 0 calc(var(--s) * .036) calc(var(--s) * .016) rgba(255,255,255,.9),0 0 calc(var(--s) * .12) calc(var(--s) * .045) color-mix(in srgb,var(--c) 60%,transparent)}
.ecr-orbit i::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--s) * .5);height:calc(var(--s) * .5);margin:calc(var(--s) * -.25) 0 0 calc(var(--s) * -.25);border-radius:50%;background:radial-gradient(closest-side,color-mix(in srgb,var(--c) 34%,transparent),transparent);opacity:calc(.8 + var(--n) * .2)}
.ecr-disc{position:absolute;inset:calc(var(--s) * .2);border-radius:50%;background:#000;box-shadow:0 0 0 1px color-mix(in srgb,var(--c) 55%,transparent),0 0 3px 1px color-mix(in srgb,var(--c) 60%,transparent);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 calc(var(--s) * .12)}
.ecr-root p{margin:0}
.ecr-title{font-size:calc(var(--s) * .094);font-weight:500;letter-spacing:-.03em;line-height:1.05}
.ecr-title em{font-style:italic;font-weight:400}
.ecr-text{margin-top:calc(var(--s) * .034)!important;font-size:max(11px,calc(var(--s) * .054));line-height:1.4;color:rgba(255,255,255,.62);text-wrap:balance}
.ecr-pair{margin-top:calc(var(--s) * .066);display:flex;align-items:center;gap:2px;padding:4px;border-radius:30px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1)}
.ecr-pair button{font:inherit;margin:0;-webkit-appearance:none;appearance:none;line-height:1;text-transform:none;width:34px;height:34px;border-radius:50%;padding:0;background:none;cursor:pointer;font-size:10.5px;font-weight:600;letter-spacing:.05em;border:1px solid color-mix(in srgb,var(--c) 75%,transparent);color:color-mix(in srgb,var(--c) 70%,#fff);transition:translate .5s cubic-bezier(.3,1.4,.5,1),background-color .4s,box-shadow .6s,scale .15s;-webkit-tap-highlight-color:transparent}
.ecr-pair button:hover{background:color-mix(in srgb,var(--c) 14%,transparent)}
.ecr-pair button:active{scale:.94}
.ecr-pair button:focus-visible{outline:2px solid var(--c);outline-offset:3px}
.ecr-pair i{width:26px;height:26px;display:grid;place-items:center;color:rgba(255,255,255,.75);transition:scale .5s cubic-bezier(.3,1.4,.5,1),opacity .3s}
.ecr-pair svg{width:14px;height:14px;display:block;max-width:none}
.ecr-root[data-joined="1"] .ecr-pair button:first-child{translate:12px 0}
.ecr-root[data-joined="1"] .ecr-pair button:last-child{translate:-12px 0}
.ecr-root[data-joined="1"] .ecr-pair button{background:color-mix(in srgb,var(--c) 22%,transparent);box-shadow:0 0 18px color-mix(in srgb,var(--c) 50%,transparent)}
.ecr-root[data-joined="1"] .ecr-pair i{scale:.4;opacity:0}
.ecr-root[data-joined="1"] .ecr-corona{filter:blur(calc(var(--s) * .05)) brightness(1.55);scale:1.09}
.ecr-root[data-joined="1"] .ecr-orbit i{opacity:.35}
@media (prefers-reduced-motion:reduce){
  .ecr-root *,.ecr-root *::before,.ecr-root *::after{animation:none!important;transition:none!important}
}
`;
