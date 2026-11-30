"use client";
// Construct Design · envelope. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=envelope

/**
 * ENVELOPE
 *
 * A matte envelope with a card inside. Point at it: the flap folds back in
 * 3D (you see its lining as it turns), the envelope settles down a touch and
 * the card rises out with a small overshoot, a short line under the sender
 * drawing itself in. Move away and the card slips back in before the flap
 * closes over it, so the two never cross. A soft paper sound on each.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <Envelope message="You're in. Welcome to Construct." from="Tobia" />
 *
 * Props
 *   message   the line on the letter                   "You're in. Welcome to Construct."
 *   from      the signature                            "Tobia"
 *   heading   the small print at the top of the letter "Construct · 23 Oct"
 *   tone      the envelope colour                      "#1b1b1d"
 *   label     what a screen reader hears               "Open the letter"
 *   sound     a paper slide when it opens and closes   true
 *   autoplay  opens and closes by itself while nobody is near   true
 *
 * Self-play: left alone (and on screen) it opens, shows the letter and closes
 * again on a loop, without a sound. It stops the moment a pointer, a finger
 * or the keyboard arrives, and starts again a few seconds after they leave.
 * Pass autoplay={false} to switch it off.
 *
 * Keyboard: Tab to it and it opens; Enter or Space closes and opens it again.
 * Touch: tap to open, tap again to close. Reduced motion: it opens and closes
 * with a quick fade of the letter, no flip and no bounce.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* -------------------------------------------------------------- self-play
   Runs `step(n)` again and again while the block is on screen and nobody is
   touching it; each call returns how many ms to wait before the next one.
   A pointer, a touch or keyboard focus on the block stops it at once and
   calls `reset`; it starts over a little after they leave. Never runs under
   prefers-reduced-motion or in a hidden tab. */
function useSelfPlay(ref: { current: HTMLElement | null }, on: boolean, step: (n: number) => number, reset: () => void) {
  const fn = useRef({ step, reset });
  fn.current = { step, reset };
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let hands = false;
    let mode = 0; // 0 resting, 1 about to start, 2 playing
    let n = 0;
    let timer = 0;
    const run = () => {
      mode = 2;
      timer = window.setTimeout(run, fn.current.step(n++));
    };
    const sync = (wait: number) => {
      const ok = seen && !hands && !motion.matches && !document.hidden;
      if (ok && mode === 0) {
        mode = 1;
        n = 0;
        timer = window.setTimeout(run, wait);
      } else if (!ok && mode !== 0) {
        window.clearTimeout(timer);
        if (mode === 2) fn.current.reset();
        mode = 0;
      }
    };
    const take = () => {
      hands = true;
      sync(0);
    };
    const leave = (e: PointerEvent) => {
      hands = !!el.querySelector(":focus-visible") || el.matches(":focus-visible");
      sync(e.pointerType === "touch" ? 6000 : 2500);
    };
    const focusIn = () => {
      if (el.matches(":focus-visible") || el.querySelector(":focus-visible")) take();
    };
    const focusOut = () => {
      hands = el.matches(":hover");
      sync(2500);
    };
    const wake = () => sync(900);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync(900);
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focusIn);
    el.addEventListener("focusout", focusOut);
    motion.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focusIn);
      el.removeEventListener("focusout", focusOut);
      motion.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [on, ref]);
}

type Props = {
  message?: string;
  from?: string;
  heading?: string;
  tone?: string;
  label?: string;
  sound?: boolean;
  autoplay?: boolean;
};

export default function Envelope({
  message = "You're in. Welcome to Construct.",
  from = "Tobia",
  heading = "Construct · 23 Oct",
  tone = "#1b1b1d",
  label = "Open the letter",
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLButtonElement>(null);
  const [byHand, setOpenState] = useState(false);
  // SELF-PLAY: it opens itself, holds the letter up, and closes. Silent (the
  // paper sounds live in setOpen, which only a person reaches).
  const [demo, setDemo] = useState(false);
  useSelfPlay(
    root,
    autoplay,
    (n) => {
      setDemo(n % 2 === 0);
      return n % 2 === 0 ? 2700 : 2000;
    },
    () => setDemo(false),
  );
  const open = byHand || demo;
  // Every open and close goes through here, so each gets its paper sound:
  // opening, the flap's soft flick then the card sliding up; closing, shorter.
  const now = useRef(false);
  const setOpen = (next: boolean | ((o: boolean) => boolean)) => {
    const o = now.current;
    const v = typeof next === "function" ? next(o) : next;
    if (v === o) return;
    now.current = v;
    if (v) {
      blip({ f: 2400, noise: true, d: 0.025, g: 0.03 });
      blip({ f: 1200, to: 3200, noise: true, d: 0.06, g: 0.022, at: 0.2 });
    } else blip({ f: 2600, to: 1200, noise: true, d: 0.04, g: 0.02 });
    setOpenState(v);
  };
  // Becomes true the first time it opens, so the closing choreography never
  // plays on page load.
  const [opened, setOpened] = useState(false);
  if (open && !opened) setOpened(true);
  // How the last press started, so a mouse click doesn't fight the hover.
  const pointer = useRef<string>("mouse");

  return (
    <>
      <style>{css}</style>
      <button
        ref={root}
        type="button"
        className="env"
        data-open={open}
        data-opened={opened || undefined}
        aria-expanded={byHand}
        aria-label={byHand ? `${label}: ${message} From ${from}.` : label}
        style={{ "--tone": tone } as CSSProperties}
        onPointerEnter={(e) => e.pointerType !== "touch" && setOpen(true)}
        onPointerLeave={(e) => {
          if (e.pointerType === "touch") return;
          // Keep it open for keyboard users who are still focused on it.
          if (!e.currentTarget.matches(":focus-visible")) setOpen(false);
        }}
        onPointerDown={(e) => (pointer.current = e.pointerType)}
        onFocus={(e) => e.currentTarget.matches(":focus-visible") && setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          // A tap toggles it; so do Enter and Space (a click with no pointer).
          if (e.detail === 0 || pointer.current === "touch") setOpen((o) => !o);
          pointer.current = "mouse";
        }}
      >
        <span className="env-shadow" aria-hidden />
        <span className="env-body" aria-hidden>
          {/* The inside of the envelope, seen through the open top. */}
          <span className="env-back" />

          {/* The letter sits between the back and the front pocket. */}
          <span className="env-letter">
            <span className="env-head">{heading}</span>
            <span className="env-msg">{message}</span>
            <span className="env-sign">
              <span className="env-rule" />
              <span>{from}</span>
            </span>
          </span>

          {/* The front pocket: three folded panels, a V left open at the top. */}
          <svg className="env-front" viewBox="0 0 264 172" preserveAspectRatio="none">
            <path className="env-side" d="M0 0 L122 76 Q132 84 142 76 L264 0 V172 H0 Z" />
            <path className="env-fold-l" d="M0 0 L123 77 Q135 84 123 91 L0 172 Z" />
            <path className="env-fold-r" d="M264 0 L141 77 Q129 84 141 91 L264 172 Z" />
            <path className="env-bottom" d="M0 172 L121 99 Q132 92 143 99 L264 172 Z" />
            <path className="env-crease" d="M1 171.5 L121 99 Q132 92 143 99 L263 171.5" />
            <path className="env-lip" d="M0 0.5 L122 76.5 Q132 84.5 142 76.5 L264 0.5" />
          </svg>

          {/* The flap: two faces back to back, so turning it shows its lining.
              They swap at the exact moment the flap is edge-on (keyframes
              below), which works the same in every engine; backface-visibility
              does not in Safari. */}
          <span className="env-flap">
            <span className="env-face env-face-out">
              <svg viewBox="0 0 264 92" preserveAspectRatio="none">
                <path d="M0 0 H264 L142 80 Q132 87 122 80 Z" />
              </svg>
              <span className="env-seal">
                {/* a small blind-embossed disc, not a wax seal */}
                <svg width="22" height="22" viewBox="0 0 22 22">
                  <circle className="env-seal-edge" cx="11" cy="11" r="10.5" />
                  <circle className="env-seal-dot" cx="11" cy="11" r="3" />
                </svg>
              </span>
            </span>
            {/* Drawn upside down: it is turned over once more on its own axis. */}
            <span className="env-face env-face-in">
              <svg viewBox="0 0 264 92" preserveAspectRatio="none">
                <path d="M0 92 H264 L142 12 Q132 5 122 12 Z" />
                <path className="env-lining" d="M16 92 H248 L140 22 Q132 16 124 22 Z" />
              </svg>
            </span>
          </span>
          <span className="env-sheen" />
        </span>
      </button>
    </>
  );
}

const css = `
.env {
  --tone: #1b1b1d;
  --ink: #17181a;
  --paper: #ffffff;
  --lift: cubic-bezier(.3, 1.35, .5, 1);
  --fold: cubic-bezier(.55, .05, .25, 1);
  position: relative;
  display: block;
  width: 264px;
  height: 172px;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  border-radius: 10px;
  /* open, the letter stands 70px above the envelope: this keeps the opened
     envelope (not the closed one) centred in whatever holds it */
  margin-top: 32px;
}
.env:focus-visible { outline: none; }
.env:focus-visible .env-body { outline: 2px solid var(--tone); outline-offset: 6px; }

.env-body {
  position: absolute; inset: 0;
  display: block;
  border-radius: 8px;
  transition: transform 300ms var(--fold) 120ms;
}
.env[data-open="true"] .env-body { transform: translateY(26px); transition: transform 520ms var(--lift) 120ms; }

/* The shadow on the table: tighter and darker as the envelope settles. */
.env-shadow {
  position: absolute; left: 6%; right: 6%; bottom: -16px; height: 26px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(0, 0, 0, 0.22), transparent);
  filter: blur(5px);
  opacity: .7;
  transform: translateY(0) scaleX(.96);
  transition: transform 300ms var(--fold) 120ms, opacity 300ms ease 120ms;
}
.env[data-open="true"] .env-shadow {
  opacity: 1;
  transform: translateY(24px) scaleX(1.04);
  transition: transform 520ms var(--lift) 120ms, opacity 400ms ease 120ms;
}

.env-back {
  position: absolute; inset: 0;
  border-radius: 7px;
  background: color-mix(in srgb, var(--tone) 80%, #000);
  box-shadow: inset 0 14px 18px -10px rgba(0, 0, 0, 0.4);
}

/* The letter. Closed it hides behind the pocket; open it rises 104px. */
.env-letter {
  position: absolute; left: 16px; right: 16px; top: 8px; height: 160px;
  box-sizing: border-box; /* without it the padding makes the card 14px taller and it shows under the envelope */
  display: flex; flex-direction: column; align-items: flex-start;
  padding: 14px 16px 0;
  border-radius: 6px;
  background: var(--paper);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.06), 0 6px 14px -8px rgba(0, 0, 0, 0.3);
  color: var(--ink);
  text-align: left;
  transform: translateY(0) rotate(0deg);
  transition: transform 260ms cubic-bezier(.5, 0, .9, .6);
}
.env[data-open="true"] .env-letter {
  transform: translateY(-104px);
  transition: transform 640ms var(--lift) 230ms;
}
.env-head {
  font: 500 9.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: #8a8987;
  white-space: nowrap;
}
.env-msg {
  margin-top: 14px;
  max-width: 196px;
  font-size: 16px;
  line-height: 1.25;
  font-weight: 500;
  letter-spacing: -0.018em;
  text-wrap: balance;
}
.env-sign {
  position: relative;
  margin-top: 12px;
  display: flex; align-items: center; gap: 8px;
  font-size: 12px; font-weight: 400;
  color: #737270;
}
/* a short hairline that draws in before the sender's name */
.env-rule { width: 18px; height: 1px; background: currentColor; transform: scaleX(0); transform-origin: 0 50%; transition: transform 160ms ease; }
.env[data-open="true"] .env-rule { transform: none; transition: transform 420ms cubic-bezier(.6, 0, .3, 1) 640ms; }

/* The front pocket. */
.env-front { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.env-side { fill: var(--tone); }
.env-fold-l { fill: color-mix(in srgb, var(--tone) 94%, #000); }
.env-fold-r { fill: color-mix(in srgb, var(--tone) 90%, #000); }
.env-bottom { fill: color-mix(in srgb, var(--tone) 94%, #fff); }
.env-crease { fill: none; stroke: rgba(255,255,255,.12); stroke-width: 1; }
.env-lip { fill: none; stroke: color-mix(in srgb, var(--tone) 75%, #fff); stroke-width: 1; opacity: .4; }
.env-front { border-radius: 7px; overflow: hidden; }

/* The flap. Closed it sits on top of everything; once it has turned past
   90° it drops behind the letter (z-index flips halfway through the turn). */
.env-flap {
  position: absolute; left: 0; right: 0; top: 0; height: 92px;
  border-radius: 7px 7px 0 0;
  z-index: 4;
  transform-origin: 50% 0;
  transform-style: preserve-3d;
  transform: perspective(640px) rotateX(0deg);
  transition: transform 380ms var(--fold) 170ms;
}
.env[data-open="true"] .env-flap {
  z-index: 0;
  transform: perspective(640px) rotateX(180deg);
  transition: transform 460ms var(--fold);
  animation: env-flap-down 460ms both;
}
/* Closing (only after it has been opened once, so nothing plays on load):
   it stays behind the letter until it is past upright again. */
.env[data-open="false"][data-opened] .env-flap { animation: env-flap-up 560ms both; }
@keyframes env-flap-down { 0%, 44.9% { z-index: 4; } 45%, 100% { z-index: 0; } }
@keyframes env-flap-up { 0%, 60.9% { z-index: 0; } 61%, 100% { z-index: 4; } }
/* Opening, the turn passes upright at about 45%; closing (after its 170ms
   delay), at about 61%. */
@keyframes env-show-1st { 0%, 44.9% { opacity: 1; } 45%, 100% { opacity: 0; } }
@keyframes env-show-2nd { 0%, 44.9% { opacity: 0; } 45%, 100% { opacity: 1; } }
@keyframes env-hide-late { 0%, 60.9% { opacity: 1; } 61%, 100% { opacity: 0; } }
@keyframes env-show-late { 0%, 60.9% { opacity: 0; } 61%, 100% { opacity: 1; } }
.env-letter { z-index: 1; }
.env-back { z-index: 0; }
.env-front { z-index: 2; }

.env-face {
  position: absolute; inset: 0;
  display: block;
}
/* Closed: the outside shows. Open: the lining. While it turns, the keyframes
   swap them (and the flap's z-index) when it passes upright. */
.env-face-in { opacity: 0; }
.env[data-open="true"] .env-face-in { opacity: 1; animation: env-show-2nd 460ms both; }
.env[data-open="true"] .env-face-out { opacity: 0; animation: env-show-1st 460ms both; }
.env[data-open="false"][data-opened] .env-face-in { animation: env-hide-late 560ms both; }
.env[data-open="false"][data-opened] .env-face-out { animation: env-show-late 560ms both; }
.env-face > svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; overflow: hidden; }
/* round the two corners at the hinge, like the envelope under it */
.env-face-out > svg { border-radius: 7px 7px 0 0; }
.env-face-in > svg { border-radius: 0 0 7px 7px; }
.env-face-out { transform: translateZ(0.5px); }
.env-face-out > svg > path { fill: color-mix(in srgb, var(--tone) 96%, #fff); }
.env-face-out > svg { filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.18)); overflow: visible; }
.env-face-in { transform: rotateX(180deg) translateZ(0.5px); }
.env-face-in > svg > path { fill: color-mix(in srgb, var(--tone) 82%, #000); }
/* the lining: a fine grey stripe, like good stationery */
.env-face-in .env-lining { fill: color-mix(in srgb, var(--tone) 12%, #e9e9e7); }

/* The seal rides on the flap's outer face (and turns away with it). */
.env-seal {
  position: absolute; left: 50%; top: 70px;
  width: 22px; height: 22px; margin-left: -11px;
}
.env-seal svg { display: block; overflow: visible; }
.env-seal-edge { fill: color-mix(in srgb, var(--tone) 90%, #fff); stroke: rgba(255, 255, 255, 0.14); stroke-width: 1; }
.env-seal-dot { fill: color-mix(in srgb, var(--tone) 70%, #fff); }

/* A soft light from the top left, over the whole paper. */
.env-sheen {
  position: absolute; inset: 0; z-index: 5;
  border-radius: 7px;
  pointer-events: none;
  background: linear-gradient(160deg, rgba(255,255,255,.08), rgba(255,255,255,0) 45%, rgba(0,0,0,.04));
}

@media (hover: hover) {
  .env:not([data-open="true"]):hover .env-seal { transform: scale(1.08); }
}
.env-seal { transition: transform 300ms var(--lift); }

@media (prefers-reduced-motion: reduce) {
  .env-body, .env-shadow, .env[data-open="true"] .env-body, .env[data-open="true"] .env-shadow,
  .env-flap, .env[data-open="true"] .env-flap, .env-seal,
  .env-rule, .env[data-open="true"] .env-rule { transition: none; }
  .env[data-open="true"] .env-flap, .env[data-open="false"][data-opened] .env-flap,
  .env[data-open] .env-face { animation: none !important; }
  /* The letter fades in where it ends up, and fades out before it drops. */
  .env-letter { opacity: 0; transition: opacity 140ms ease, transform 0s 140ms; }
  .env[data-open="true"] .env-letter { opacity: 1; transform: translateY(-104px); transition: opacity 180ms ease; }
}
`;
