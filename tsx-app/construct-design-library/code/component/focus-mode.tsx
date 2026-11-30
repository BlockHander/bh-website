"use client";
// Construct Design · focus-mode. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=focus-mode

/**
 * FOCUS
 *
 * The Focus widget: a dark, finely grained card with a moon, a big "On",
 * and a switch. Turn it on and moonlight rises in the corner, breathing and
 * drifting slowly; the moon wakes with a soft light inside it, the switch
 * fills, the words roll over ("Off" to "On") and it makes a small two-step
 * click. Turn it off and it all settles back into the dark.
 *
 * Left alone it plays by itself, flipping on and off every few seconds.
 * A pointer over it (or focus inside) stops the demo where it is; it picks
 * up again 1.5s after you leave.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FocusMode />
 *   <FocusMode until="18:30" quiet={4} onChange={(on) => setFocus(on)} />
 *
 * Props
 *   label           the label at the top                         "Focus"
 *   until           when it ends, shown under "On"               "12:00"
 *   quiet           how many apps it silences                    6
 *   defaultOn       starts on                                    true
 *   accent          the main light, the moon and the switch      "#e8ecef"
 *   second          the glow's second, cooler light              "#7d8a96"
 *   autoplay        play the demo on its own when nobody's on it true
 *   onChange(on)    called when the person flips it
 *   sound           a soft click when the person flips it        true
 *
 * Keyboard: Tab to the switch, Space or Enter flips it (role="switch").
 * Reduced motion: no autoplay, no breathing or drifting; it changes with a quick fade.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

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


type Props = {
  label?: string;
  until?: string;
  quiet?: number;
  defaultOn?: boolean;
  accent?: string;
  second?: string;
  autoplay?: boolean;
  onChange?: (on: boolean) => void;
  sound?: boolean;
};

export default function FocusMode({
  label = "Focus",
  until = "12:00",
  quiet = 6,
  defaultOn = true,
  accent = "#e8ecef",
  second = "#7d8a96",
  autoplay = true,
  onChange,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const active = useAutoplay(root, autoplay);
  const [on, setOn] = useState(defaultOn);

  // The demo: flip every few seconds (on stays a little longer than off).
  useEffect(() => {
    if (!active) return;
    const t = window.setTimeout(() => setOn((v) => !v), on ? 3400 : 2400);
    return () => window.clearTimeout(t);
  }, [active, on]);

  /* a new second light is shown at once: off, the light comes on for a moment in it
     (no click, no onChange: nobody flipped it); the demo, or the dark, takes over again after */
  const shownSecond = useRef(second);
  const live = useRef({ on, active });
  live.current = { on, active };
  const lent = useRef(0);
  useEffect(() => {
    if (shownSecond.current === second) return;
    shownSecond.current = second;
    if ((live.current.on && !lent.current) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setOn(true);
    window.clearTimeout(lent.current);
    lent.current = live.current.active ? 0 : window.setTimeout(() => ((lent.current = 0), setOn(false)), 2600);
  }, [second]);
  useEffect(() => () => window.clearTimeout(lent.current), []);

  const flip = () => {
    window.clearTimeout(lent.current);
    lent.current = 0;
    const next = !on;
    // Two quick ticks: rising when it turns on, falling when it turns off.
    blip({ f: 2800, noise: true, d: 0.014, g: 0.04 });
    blip({ f: next ? 880 : 520, to: next ? 1240 : 380, d: 0.045, g: 0.03, at: 0.03 });
    setOn(next);
    onChange?.(next);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="fm"
        data-on={on || undefined}
        style={{ "--fm-accent": accent, "--fm-second": second } as CSSProperties}
        onClick={(e) => {
          // The whole card is a big target; the switch handles its own clicks.
          if (!(e.target as HTMLElement).closest(".fm-switch")) flip();
        }}
      >
        <span className="fm-glow" aria-hidden>
          <span className="fm-glow-in fm-glow-a" />
          <span className="fm-glow-in fm-glow-b" />
        </span>
        <span className="fm-grain" aria-hidden />
        <div className="fm-head">
          <span className="fm-dot" aria-hidden />
          {label}
        </div>
        <span className="fm-tile" aria-hidden>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19.5 14.2A7.5 7.5 0 0 1 9.8 4.5a7.5 7.5 0 1 0 9.7 9.7z" />
          </svg>
        </span>
        <div className="fm-state" aria-hidden>
          <span className="fm-roll fm-big">
            <span className="fm-w" data-show={on}>On</span>
            <span className="fm-w" data-show={!on}>Off</span>
          </span>
          <span className="fm-roll fm-sub">
            <span className="fm-w" data-show={on}>
              Until {until} · {quiet} apps quiet
            </span>
            <span className="fm-w" data-show={!on}>Notifications on</span>
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={`${label}${on ? `, until ${until}, ${quiet} apps quiet` : ""}`}
          className="fm-switch"
          onClick={flip}
        >
          <span className="fm-knob" />
        </button>
      </div>
    </>
  );
}

/**
 * True while the demo may run: on screen, no pointer over it, no focus
 * inside, and no reduced-motion preference. Resumes 1.5s after you leave.
 */
function useAutoplay(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let hover = false;
    let focus = false;
    let timer = 0;
    const update = (delay = 0) => {
      window.clearTimeout(timer);
      const ok = enabled && visible && !hover && !focus && !mq.matches;
      if (!ok || !delay) setActive(ok);
      else timer = window.setTimeout(() => setActive(true), delay);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => { hover = true; update(); };
    const leave = () => { hover = false; update(1500); };
    const fin = () => { focus = true; update(); };
    const fout = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      focus = false;
      update(1500);
    };
    const motion = () => update();
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", motion);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", motion);
    };
  }, [ref, enabled]);
  return active;
}

// A very fine film grain for the dark surface: SVG noise as a data URI,
// light specks at a few percent so the black reads as matte, not flat.
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 2.2 0 0 0 -.7'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)'/%3E%3C/svg%3E")`;

const css = `
.fm {
  --fm-spring: cubic-bezier(.3, 1.45, .5, 1);
  position: relative;
  box-sizing: border-box;
  display: flex; flex-direction: column; align-items: flex-start;
  width: 280px; max-width: 100%;
  height: 292px;
  padding: 22px 24px 24px;
  border-radius: 28px;
  background: linear-gradient(160deg, #19191b 0%, #111112 55%, #0c0c0d 100%);
  color: #fff;
  font-family: inherit;
  overflow: hidden;
  isolation: isolate;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .06),
    0 0 0 1px rgb(0 0 0 / .05),
    0 1px 2px rgb(0 0 0 / .06),
    0 14px 34px -14px rgb(0 0 0 / .34);
  transition: box-shadow 600ms ease;
}
.fm[data-on] {
  box-shadow:
    inset 0 1px 0 rgb(255 255 255 / .08),
    0 0 0 1px rgb(0 0 0 / .05),
    0 1px 2px rgb(0 0 0 / .06),
    0 16px 38px -16px rgb(0 0 0 / .4);
}

/* The grain, over the light so the glow is grained too. */
.fm-grain {
  position: absolute; inset: 0; z-index: -1;
  background-image: ${GRAIN};
  background-size: 160px 160px;
  opacity: .06;
  pointer-events: none;
}

/* The aurora: two soft lights in the top-right corner, the main colour and
   a second one, each breathing and drifting on its own slow loop so they
   never line up the same way twice. Off, only a faint ember of it remains. */
.fm-glow {
  position: absolute; z-index: -2; inset: 0;
  pointer-events: none;
  opacity: .14;
  transform: scale(.7);
  transform-origin: 85% 10%;
  transition: opacity 500ms ease, transform 700ms cubic-bezier(.4, 0, .2, 1);
}
.fm[data-on] .fm-glow {
  opacity: 1; transform: none;
  transition: opacity 900ms ease, transform 1200ms cubic-bezier(.2, .8, .2, 1);
}
.fm-glow-in {
  position: absolute; border-radius: 50%;
  animation-play-state: paused;
}
.fm[data-on] .fm-glow-in { animation-play-state: running; }
.fm-glow-a {
  width: 380px; height: 380px;
  right: -140px; top: -160px;
  background: radial-gradient(closest-side,
    color-mix(in srgb, var(--fm-accent) 34%, transparent),
    color-mix(in srgb, var(--fm-accent) 12%, transparent) 45%,
    color-mix(in srgb, var(--fm-accent) 0%, transparent));
  animation: fm-drift-a 11s ease-in-out infinite;
}
.fm-glow-b {
  width: 330px; height: 330px;
  left: -20px; top: -185px;
  background: radial-gradient(closest-side,
    color-mix(in srgb, var(--fm-second) 40%, transparent),
    color-mix(in srgb, var(--fm-second) 14%, transparent) 48%,
    color-mix(in srgb, var(--fm-second) 0%, transparent));
  mix-blend-mode: screen;
  animation: fm-drift-b 14s ease-in-out infinite;
}
@keyframes fm-drift-a {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: .85; }
  50% { transform: translate(-18px, 14px) scale(1.1); opacity: 1; }
}
@keyframes fm-drift-b {
  0%, 100% { transform: translate(0, 0) scale(1); opacity: .7; }
  33% { transform: translate(-22px, 16px) scale(1.12); opacity: 1; }
  66% { transform: translate(18px, 26px) scale(.94); opacity: .8; }
}

.fm-head {
  display: flex; align-items: center; gap: 9px;
  font-size: 13px; line-height: 1; color: #8e8e91;
}
.fm-dot {
  width: 6px; height: 6px; border-radius: 50%; flex: none;
  background: #4a4a4d;
  transition: background-color 400ms ease, box-shadow 400ms ease;
}
.fm[data-on] .fm-dot {
  background: var(--fm-accent);
  box-shadow: 0 0 8px 1px color-mix(in srgb, var(--fm-accent) 70%, transparent);
}

/* The moon tile. Off: dim and tipped back. On: lit from inside with a soft
   violet light, and upright. */
.fm-tile {
  position: relative;
  display: grid; place-items: center;
  width: 56px; height: 56px; margin-top: 28px;
  border-radius: 50%;
  background: #1c1c1e;
  color: #5c5c62;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .05);
  transition: color 400ms ease, box-shadow 500ms ease;
}
.fm-tile::before {
  content: "";
  position: absolute; inset: 0; border-radius: inherit;
  background: radial-gradient(circle at 34% 30%,
    color-mix(in srgb, var(--fm-accent) 30%, #2a2a2d) 0%,
    color-mix(in srgb, var(--fm-accent) 10%, #1e1e20) 55%,
    #1b1b1d 100%);
  opacity: 0;
  transition: opacity 500ms ease;
}
.fm-tile svg {
  position: relative;
  display: block;
  transform: rotate(-35deg) scale(.86);
  transition: transform 420ms cubic-bezier(.4, 0, .2, 1), filter 500ms ease;
}
.fm[data-on] .fm-tile {
  color: #fff;
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / .1),
    inset 0 -6px 14px -6px color-mix(in srgb, var(--fm-accent) 35%, transparent),
    0 0 26px -6px color-mix(in srgb, var(--fm-accent) 40%, transparent),
    0 6px 18px -8px rgb(0 0 0 / .6);
}
.fm[data-on] .fm-tile::before { opacity: 1; }
.fm[data-on] .fm-tile svg {
  transform: rotate(0deg);
  filter: drop-shadow(0 0 5px color-mix(in srgb, #fff 40%, var(--fm-accent)));
  transition: transform 700ms var(--fm-spring), filter 500ms ease;
}

/* The words: both versions stacked in one window, like a two-word wheel:
   "On" lives above, "Off" below, and the window rolls between them. */
.fm-state { display: grid; gap: 8px; margin-top: auto; }
.fm-roll { display: grid; overflow: hidden; }
.fm-big {
  height: 46px;
  font-size: 44px; font-weight: 400; line-height: 46px; letter-spacing: -0.045em;
}
.fm-sub { height: 16px; font-size: 12.5px; line-height: 16px; color: #98989b; white-space: nowrap; }
.fm-w {
  grid-area: 1 / 1;
  transform: translateY(-100%); opacity: 0;
  transition: transform 260ms cubic-bezier(.4, 0, 1, 1), opacity 180ms ease;
}
.fm-w[data-show="true"] {
  transform: none; opacity: 1;
  transition: transform 520ms var(--fm-spring) 70ms, opacity 240ms ease 70ms;
}
.fm-w[data-show="false"]:last-child { transform: translateY(100%); }

/* The switch: grey off, the light colour on, with a dark knob riding it. */
.fm-switch {
  position: relative; flex: none;
  width: 54px; height: 32px; margin-top: 18px;
  padding: 0; border: 0; border-radius: 99px;
  background: #34343a;
  box-shadow: inset 0 1px 2px rgb(0 0 0 / .35);
  cursor: pointer;
  isolation: isolate;
  transition: box-shadow 300ms ease;
  -webkit-tap-highlight-color: transparent;
}
.fm-switch::before {
  content: "";
  position: absolute; inset: 0; z-index: -1; border-radius: inherit;
  background: var(--fm-accent);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .3);
  opacity: 0;
  transition: opacity 300ms ease;
}
.fm-switch[aria-checked="true"] {
  box-shadow: 0 0 16px -6px color-mix(in srgb, var(--fm-accent) 60%, transparent);
}
.fm-switch[aria-checked="true"]::before { opacity: 1; }
.fm-switch:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.fm-knob {
  position: absolute; top: 3px; left: 3px;
  width: 26px; height: 26px; border-radius: 99px;
  background: #fff;
  box-shadow: 0 2px 6px rgb(0 0 0 / .3), 0 0 0 .5px rgb(0 0 0 / .04);
  transition: transform 460ms var(--fm-spring), width 220ms var(--fm-spring), background-color 240ms ease;
}
.fm-switch[aria-checked="true"] .fm-knob { transform: translateX(22px); background: #141415; box-shadow: 0 1px 3px rgb(0 0 0 / .35); }
/* Pressed: the knob stretches toward where it's going, like iOS. */
.fm-switch:active .fm-knob { width: 32px; }
.fm-switch[aria-checked="true"]:active .fm-knob { transform: translateX(16px); }

@media (prefers-reduced-motion: reduce) {
  .fm-glow, .fm[data-on] .fm-glow { transform: none; transition: opacity 200ms ease; }
  .fm-glow-in { animation: none; }
  .fm-tile svg, .fm[data-on] .fm-tile svg, .fm-knob { transition: none; }
  .fm-w, .fm-w[data-show="true"] { transform: none; transition: opacity 160ms ease; }
  .fm-w[data-show="false"]:last-child { transform: none; }
}
`;
