"use client";
// Construct Design · glass-orb. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glass-orb

/**
 * GLASS ORB
 *
 * A round "add" button made as a ball of glass. Two coloured lights fall on
 * the backdrop, and the ball shows them the way glass does: upside down and
 * the wrong way round, with a bright window of light on top and a pool of
 * light thrown into its own shadow. Bring the pointer near: the highlight
 * leans toward it and the colours inside slide the other way. Press it: the
 * ball squashes, and the plus folds into a tick, then back.
 *
 * Everything is drawn in CSS: no picture, no canvas, no backdrop-filter.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <GlassOrb label="New alarm" onPress={() => addAlarm()} />
 *
 * Props
 *   warm      the first light                                 "#ff3d24"
 *   cool      the second light                                "#0f8f9c"
 *   size      the ball's diameter, in px                      160
 *   label     what the button does, for screen readers        "New alarm"
 *   onPress   called when it is pressed
 *   sound     a soft rising note on the press                 true
 *   autoplay  the highlight wanders and the ball presses
 *             itself now and then, silently, while nobody is
 *             on it; set false in your app                    true
 *
 * Keyboard: Tab to it, Enter or Space presses. Reduced motion: the light
 * holds still, the plus changes to the tick without the squash, nothing
 * plays by itself.
 * DEMO: the tick goes back to a plus after 1.7 seconds so the next visitor
 * can press it. Remove that timer if your button should stay done.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  warm?: string;
  cool?: string;
  size?: number;
  label?: string;
  onPress?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* ------------------------------------------------------------------ sound
   One tiny synthesized note, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first press.
   To make the block silent for good, delete this hook and its call. */
function useNote(on: boolean) {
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
      const amp = a.createGain();
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.058);
      amp.connect(a.destination);
      const o = a.createOscillator();
      o.frequency.setValueAtTime(520, t);
      o.frequency.exponentialRampToValueAtTime(1040, t + 0.055);
      o.connect(amp);
      o.start(t);
      o.stop(t + 0.07);
    } catch {
      /* sound is a nicety; never let it break the block */
    }
  }, [on]);
}

export default function GlassOrb({ warm = "#ff3d24", cool = "#0f8f9c", size = 160, label = "New alarm", onPress, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const note = useNote(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [done, setDone] = useState(false);
  const [hit, setHit] = useState(0); // restarts the squash
  const touched = useRef(-1e9);
  const aim = useRef<{ x: number; y: number } | null>(null); // where the pointer is, -1 to 1; null when it is away
  const back = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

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
      clearTimeout(back.current);
    };
  }, []);

  /* The light: two numbers, -1 to 1, eased toward the pointer, or along a slow
     loop when nobody is there. Everything that leans reads them from CSS. */
  useEffect(() => {
    const el = root.current;
    if (!el || !live || calm) return;
    let id = 0;
    let x = 0;
    let y = 0;
    let last = performance.now();
    const t0 = last;
    const loop = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const s = (t - t0) / 1000;
      const to = aim.current ?? (autoplay ? { x: Math.sin(s * 0.62) * 0.7, y: Math.cos(s * 0.47) * 0.45 - 0.1 } : { x: 0, y: 0 });
      const k = 1 - Math.exp(-(aim.current ? 9 : 3) * dt);
      x += (to.x - x) * k;
      y += (to.y - y) * k;
      el.style.setProperty("--gob-x", x.toFixed(3));
      el.style.setProperty("--gob-y", y.toFixed(3));
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [live, calm, autoplay]);

  const press = useCallback(
    (quiet = false) => {
      setDone(true);
      setHit((n) => n + 1);
      clearTimeout(back.current);
      back.current = setTimeout(() => setDone(false), 1700); // DEMO: back to a plus
      if (quiet) return;
      note();
      onPress?.();
    },
    [note, onPress],
  );

  // Left alone: it presses itself now and then. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const id = setInterval(() => performance.now() - touched.current >= 6000 && !aim.current && press(true), 4600);
    return () => clearInterval(id);
  }, [autoplay, live, calm, press]);

  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    aim.current = { x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)), y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)) };
  };

  return (
    <div
      ref={root}
      className="gob-root"
      data-live={live}
      style={{ "--gob-s": `${size}px`, "--gob-warm": warm, "--gob-cool": cool } as CSSProperties}
      onPointerMove={move}
      onPointerLeave={() => (aim.current = null)}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      {/* the two lights on the backdrop */}
      <span className="gob-spill gob-spill-warm" aria-hidden />
      <span className="gob-spill gob-spill-cool" aria-hidden />
      <span className="gob-ground" aria-hidden>
        <i />
      </span>
      <button type="button" className="gob-orb" aria-label={label} data-done={done} onClick={() => press()}>
        <span key={hit} className={hit ? "gob-ball gob-squash" : "gob-ball"}>
          {/* what the ball shows of the room: the same two lights, turned over */}
          <span className="gob-in" aria-hidden>
            <span className="gob-world">
              <i className="gob-w-cool" />
              <i className="gob-w-warm" />
              <i className="gob-w-hot" />
            </span>
          </span>
          <span className="gob-shade" aria-hidden />
          <span className="gob-spec" aria-hidden />
          <span className="gob-glint" aria-hidden />
          <span className="gob-glyph" aria-hidden>
            <i />
            <i />
          </span>
        </span>
      </button>
    </div>
  );
}

const css = `
.gob-root {
  --gob-s: 160px; --gob-warm: #ff3d24; --gob-cool: #0f8f9c; --gob-x: 0; --gob-y: 0;
  --gob-spring: cubic-bezier(.3,1.4,.5,1); --gob-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 340px; height: 260px; display: grid; place-items: center; font-family: inherit;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}

/* two soft pools of coloured light on the backdrop, one from each side */
.gob-spill { position: absolute; top: 50%; width: 250px; height: 250px; margin-top: -132px; border-radius: 50%; pointer-events: none; opacity: .34; }
.gob-spill-warm { left: -52px; background: radial-gradient(closest-side, color-mix(in srgb, var(--gob-warm) 50%, #ffe1d2), color-mix(in srgb, color-mix(in srgb, var(--gob-warm) 50%, #ffe1d2) 40%, transparent) 55%, transparent); transform: translate3d(calc(var(--gob-x) * 6px), calc(var(--gob-y) * 4px), 0); }
.gob-spill-cool { right: -52px; background: radial-gradient(closest-side, color-mix(in srgb, var(--gob-cool) 85%, transparent), color-mix(in srgb, var(--gob-cool) 32%, transparent) 55%, transparent); transform: translate3d(calc(var(--gob-x) * 6px), calc(var(--gob-y) * 4px), 0); }

/* the shadow under the ball, and inside it the pool of light the ball throws */
.gob-ground { position: absolute; left: 50%; top: 50%; width: var(--gob-s); height: var(--gob-s); margin: calc(var(--gob-s) * -.5) 0 0 calc(var(--gob-s) * -.5); font-size: var(--gob-s); pointer-events: none; }
.gob-ground::before { content: ""; position: absolute; left: -4%; right: -4%; top: 74%; height: 44%; border-radius: 50%; background: radial-gradient(closest-side, rgba(6,30,23,.62), rgba(6,30,23,.26) 52%, transparent); filter: blur(.05em); transform: translate3d(calc(var(--gob-x) * -.05em), 0, 0); }
.gob-ground i { position: absolute; left: 20%; right: 20%; top: 97%; height: 13%; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,255,255,.9), rgba(255,244,236,.45) 50%, transparent); filter: blur(.022em); transform: translate3d(calc(var(--gob-x) * -.1em), 0, 0); opacity: .9; }

.gob-orb { position: relative; width: var(--gob-s); height: var(--gob-s); margin: 0; padding: 0; border: 0; border-radius: 50%; background: none; cursor: pointer; font-size: var(--gob-s); color: #fff; -webkit-tap-highlight-color: transparent; outline: none; }
.gob-orb:focus-visible { outline: 2px solid #0c1613; outline-offset: 5px; }
.gob-ball { position: absolute; inset: 0; border-radius: 50%; display: block; isolation: isolate; transform-origin: 50% 92%; transition: transform 460ms var(--gob-spring); }
.gob-orb:active .gob-ball { transform: scale(1.05, .92); transition-duration: 110ms; }
.gob-squash { animation: gob-squash 620ms var(--gob-out); }
@keyframes gob-squash { 0% { transform: scale(1.09, .86); } 38% { transform: scale(.955, 1.05); } 68% { transform: scale(1.02, .985); } 100% { transform: scale(1); } }

/* inside: the room upside down. The pale backdrop is brightest at the bottom, the cool light sits where the warm
   one is outside and the warm where the cool one is, and all of it slides against the pointer */
.gob-in { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; display: block; z-index: -3; background: linear-gradient(#9fbdb2, #cfe3da 55%, #eef7f2); }
.gob-world { position: absolute; inset: -22%; display: block; transform: translate3d(calc(var(--gob-x) * -.085em), calc(var(--gob-y) * -.07em), 0) rotate(calc(var(--gob-x) * -7deg)); }
.gob-world i { position: absolute; border-radius: 50%; display: block; }
.gob-w-cool { left: -16%; top: -10%; width: 70%; height: 96%; background: radial-gradient(closest-side, var(--gob-cool) 0 30%, color-mix(in srgb, var(--gob-cool) 62%, transparent) 64%, transparent); }
.gob-w-warm { right: -18%; top: 4%; width: 74%; height: 98%; background: radial-gradient(closest-side, var(--gob-warm) 0 28%, color-mix(in srgb, var(--gob-warm) 62%, transparent) 62%, transparent); }
.gob-w-hot { left: 34%; top: 66%; width: 34%; height: 22%; background: radial-gradient(closest-side, rgba(255,250,244,.85), rgba(255,250,244,0)); }

/* the body of the ball: a soft light from the top left, a dark band inside the rim, the rim itself catching
   light, and a bright crescent at the bottom where light leaves the far side */
.gob-shade { position: absolute; inset: 0; border-radius: 50%; z-index: -2; pointer-events: none;
  background:
    radial-gradient(58% 40% at 60% 97%, rgba(255,255,255,.82), rgba(255,255,255,.2) 55%, transparent 72%),
    radial-gradient(circle at 34% 22%, rgba(255,255,255,.42), rgba(255,255,255,.1) 30%, transparent 50%),
    radial-gradient(closest-side, transparent 0 60%, rgba(4,26,20,.2) 80%, rgba(4,26,20,.4) 93%, rgba(255,255,255,.5) 98.5%, rgba(255,255,255,.25) 100%);
  box-shadow: inset 0 .028em .03em rgba(255,255,255,.85), inset 0 -.014em .02em rgba(255,255,255,.55), 0 .16em .26em -.14em rgba(4,18,14,.6), 0 .02em .05em rgba(4,18,14,.25); }
/* the window of light on top: it leans toward the pointer */
.gob-spec { position: absolute; left: 20%; top: 9.5%; width: 36%; height: 19%; border-radius: 50%; z-index: -1; pointer-events: none;
  background: radial-gradient(closest-side, #fff 0 42%, rgba(255,255,255,.5) 72%, rgba(255,255,255,0));
  transform: translate3d(calc(var(--gob-x) * .13em), calc(var(--gob-y) * .08em), 0) rotate(calc(-30deg + var(--gob-x) * 26deg)); }
.gob-glint { position: absolute; left: 64%; top: 19%; width: 6%; height: 6%; border-radius: 50%; z-index: -1; pointer-events: none; background: radial-gradient(closest-side, #fff 0 40%, rgba(255,255,255,0)); transform: translate3d(calc(var(--gob-x) * .09em), calc(var(--gob-y) * .06em), 0); }

/* the plus, made of two bars that fold into a tick */
.gob-glyph { position: absolute; inset: 0; display: block; filter: drop-shadow(0 .012em .03em rgba(0,0,0,.28)); }
.gob-glyph i { position: absolute; left: 33%; top: 48.2%; width: 34%; height: 3.6%; border-radius: 1em; background: #fff; transition: transform 520ms var(--gob-spring); }
.gob-glyph i:nth-child(2) { transform: rotate(90deg); }
.gob-orb[data-done="true"] .gob-glyph i:nth-child(1) { transform: translate(-.101em, .057em) rotate(45deg) scaleX(.5); }
.gob-orb[data-done="true"] .gob-glyph i:nth-child(2) { transform: translate(.057em, 0) rotate(130deg) scaleX(.9); }

@media (prefers-reduced-motion: reduce) {
  .gob-squash { animation: none; }
  .gob-ball, .gob-glyph i { transition-duration: 1ms; }
}
`;
