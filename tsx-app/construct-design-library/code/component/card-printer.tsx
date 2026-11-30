"use client";
// Construct Design · card-printer. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=card-printer

/**
 * CARD PRINTER
 *
 * Issuing a virtual card, as a small machine. The button is the printer:
 * press it and it flattens into a slot, then feeds the card out in five
 * short pushes (each one a spring that overshoots a little, with a tick),
 * until the last push pops it free into the outline that was waiting for
 * it. The last four digits emboss, a light runs across, and the slot opens
 * back into the button, now saying the card is ready. Point at the card and
 * it tilts under the pointer.
 *
 * After a few seconds the card feeds back in so the demo can be played again
 * (press the button to send it back sooner). Remove that timer in your app.
 * Left alone it prints by itself, silently.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CardPrinter holder="Mara Okafor" last4="4821" onReady={() => track("card_issued")} />
 *
 * Props
 *   holder     the name on the card                          "Mara Okafor"
 *   last4      the digits that emboss last                   "4821"
 *   brand      the word by the mark                          "Halden"
 *   expires    month / year                                  "11/29"
 *   tone       the card's colour (its ink adapts)            "#17181a"
 *   autoplay   print by itself when nobody is touching it    true
 *   sound      a tick per feed, a soft thud when it lands    true
 *   onReady    called when the card is out
 *
 * Keyboard: Space/Enter on the button. Reduced motion: no self-play; the
 * card appears in place.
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

/* --------------------------------------------------------------- self-play
   The block plays itself while it is on screen and nobody is there: no
   pointer over it, no keyboard focus inside it. It stops the instant someone
   arrives and starts again 1.5s after they leave. Never under reduced motion.
   (Mouse clicks don't count as focus, or one click would stop it for good.) */
function useAutoplay<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(true);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hover = false;
    let focus = false;
    let timer = 0;
    const engage = () => {
      clearTimeout(timer);
      setIdle(false);
    };
    const release = () => {
      clearTimeout(timer);
      if (hover || focus) return;
      timer = window.setTimeout(() => setIdle(true), 1500);
    };
    const onEnter = () => {
      hover = true;
      engage();
    };
    const onLeave = () => {
      hover = false;
      release();
    };
    const onFocusIn = (e: FocusEvent) => {
      let keyboard = true;
      try {
        keyboard = !!(e.target as Element | null)?.matches(":focus-visible");
      } catch {
        keyboard = true;
      }
      if (!keyboard) return;
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      if (!focus) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, running: enabled && visible && idle && !reduced };
}

type Props = {
  holder?: string;
  last4?: string;
  brand?: string;
  expires?: string;
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onReady?: () => void;
};

type Stage = "idle" | "printing" | "ready" | "retract";

const HIDE = 174; // px below its resting place: the card wholly inside the slot
const FEED = [136, 100, 66, 32, 0]; // where each push leaves it

// white ink on a dark card, dark ink on a light one
const inkOn = (hex: string) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#fff";
  const v = parseInt(m[1], 16);
  const l = (0.2126 * (v >> 16) + 0.7152 * ((v >> 8) & 255) + 0.0722 * (v & 255)) / 255;
  return l > 0.6 ? "#17181a" : "#fff";
};

export default function CardPrinter({
  holder = "Mara Okafor",
  last4 = "4821",
  brand = "Halden",
  expires = "11/29",
  tone = "#17181a",
  autoplay = true,
  sound = true,
  onReady,
}: Props) {
  const blip = useBlip(sound);
  const { ref, running } = useAutoplay<HTMLDivElement>(autoplay);
  const [stage, setStage] = useState<Stage>("idle");
  const stageRef = useRef<Stage>("idle");
  // The card's offset is a spring run by hand: position, speed, where it is
  // going and how stiff. Painted through a CSS variable, no re-renders.
  const sim = useRef({ y: HIDE, v: 0, to: HIDE, k: 620, c: 36 });
  const raf = useRef(0);
  const timers = useRef<number[]>([]);
  const over = useRef(false);

  const go = (s: Stage) => {
    stageRef.current = s;
    setStage(s);
  };
  const clear = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const step = (now: number) => {
      const s = sim.current;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      s.v += (-s.k * (s.y - s.to) - s.c * s.v) * dt;
      s.y += s.v * dt;
      const done = Math.abs(s.v) < 2 && Math.abs(s.y - s.to) < 0.2;
      if (done) s.y = s.to;
      ref.current?.style.setProperty("--cp-y", `${s.y.toFixed(2)}px`);
      if (!done) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [ref]);

  const print = useCallback(
    (quiet: boolean) => {
      if (stageRef.current !== "idle") return;
      clear();
      go("printing");
      if (!quiet) blip({ f: 3000, noise: true, d: 0.016, g: 0.04 });
      FEED.forEach((to, i) => {
        timers.current.push(
          window.setTimeout(
            () => {
              const lastPush = i === FEED.length - 1;
              const s = sim.current;
              s.to = to;
              // stiff, slightly underdamped pushes; the last one is loose and bouncy
              s.k = lastPush ? 300 : 640;
              s.c = lastPush ? 16 : 34;
              if (!quiet) blip({ f: 1500 + i * 160, noise: true, d: 0.024, g: 0.035 });
              run();
              if (!lastPush) return;
              timers.current.push(
                window.setTimeout(() => {
                  go("ready");
                  if (!quiet) {
                    blip({ f: 150, to: 90, d: 0.06, g: 0.05 });
                    blip({ f: 880, to: 1320, d: 0.05, g: 0.03, at: 0.05 });
                  }
                  onReady?.();
                }, 360),
              );
            },
            460 + i * 190,
          ),
        );
      });
    },
    [blip, run, onReady],
  );

  const retract = useCallback(() => {
    if (stageRef.current !== "ready") return;
    clear();
    go("retract");
    const s = sim.current;
    s.to = HIDE;
    s.k = 260;
    s.c = 30;
    timers.current.push(window.setTimeout(run, 260)); // let the slot open first
    timers.current.push(window.setTimeout(() => go("idle"), 900));
  }, [run]);

  // Out: after a few seconds the card goes back in so the demo can be played
  // again (it waits while a pointer is on the card). Remove this in your app.
  useEffect(() => {
    if (stage !== "ready") return;
    let t = 0;
    const arm = () => {
      t = window.setTimeout(() => (over.current ? arm() : retract()), 3000);
    };
    arm();
    return () => clearTimeout(t);
  }, [stage, retract]);

  // Self-play: print whenever it is idle and nobody is here.
  useEffect(() => {
    if (!running || stage !== "idle") return;
    const t = window.setTimeout(() => print(true), 1200);
    return () => clearTimeout(t);
  }, [running, stage, print]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      timers.current.forEach((t) => clearTimeout(t));
    },
    [],
  );

  const tilt = (el: HTMLElement, rx: number, ry: number) => {
    el.style.setProperty("--cp-rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--cp-ry", `${ry.toFixed(2)}deg`);
  };

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="cp" data-stage={stage} style={{ "--cp-tone": tone, "--cp-ink": inkOn(tone) } as CSSProperties}>
        <div className="cp-bay">
          <div className="cp-ghost" aria-hidden>
            <span>Your card lands here</span>
          </div>
          {/* everything below the slot's mouth is cut off: that is the printer */}
          <div className="cp-feed">
            <div
              className="cp-card"
              role="img"
              aria-label={`${brand} virtual card ending ${last4}, ${holder}`}
              aria-hidden={stage !== "ready"}
              onPointerEnter={() => {
                over.current = true;
              }}
              onPointerMove={(e) => {
                if (stageRef.current !== "ready") return;
                const r = e.currentTarget.getBoundingClientRect();
                if (!r.width) return;
                tilt(e.currentTarget, -((e.clientY - r.top) / r.height - 0.5) * 16, ((e.clientX - r.left) / r.width - 0.5) * 20);
              }}
              onPointerLeave={(e) => {
                over.current = false;
                tilt(e.currentTarget, 0, 0);
              }}
            >
              <div className="cp-face">
                <span className="cp-brand">
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
                    <circle cx="6.5" cy="9" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                    <circle cx="11.5" cy="9" r="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {brand}
                </span>
                <span className="cp-kind">Virtual</span>
                <span className="cp-chip" aria-hidden />
                <span className="cp-num">
                  <span className="cp-dots">•••• •••• ••••</span>
                  <span className="cp-last">
                    {last4.split("").map((d, i) => (
                      <i key={i} style={{ "--i": i } as CSSProperties}>
                        {d}
                      </i>
                    ))}
                  </span>
                </span>
                <span className="cp-name">{holder}</span>
                <span className="cp-exp">{expires}</span>
                <span className="cp-sheen" aria-hidden />
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="cp-slot"
          aria-label={stage === "idle" ? "Issue virtual card" : stage === "ready" ? "Card ready. Send it back" : "Printing your card"}
          onClick={() => {
            if (stageRef.current === "idle") print(false);
            else if (stageRef.current === "ready") {
              blip({ f: 2600, noise: true, d: 0.016, g: 0.035 });
              retract();
            }
          }}
        >
          <span className="cp-lab" data-show={stage === "idle"}>
            Issue virtual card
          </span>
          <span className="cp-lab" data-show={stage === "ready"}>
            <svg className="cp-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            Card ready
          </span>
          <span className="cp-led" aria-hidden />
        </button>
      </div>
    </>
  );
}

const SPRING = "cubic-bezier(.3, 1.5, .5, 1)";

const css = `
.cp {
  --cp-tone: #17181a;
  --cp-ink: #fff;
  --cp-y: ${HIDE}px;
  position: relative;
  width: 264px;
  height: 242px;
  font-family: inherit;
  color: #17181a;
  -webkit-tap-highlight-color: transparent;
}
.cp *, .cp *::before, .cp *::after { box-sizing: border-box; }

.cp-bay { position: absolute; left: 0; right: 0; top: 0; height: 170px; }
.cp-ghost {
  position: absolute;
  left: 8px; right: 8px; top: 4px;
  height: 156px;
  display: grid;
  place-items: center;
  border: 1.5px dashed rgb(0 0 0 / .17);
  border-radius: 16px;
  font-size: 13px;
  color: #8f8e8c;
  transition: opacity 260ms ease 200ms, transform 520ms ${SPRING} 200ms;
}
.cp:not([data-stage="idle"]) .cp-ghost { opacity: 0; transform: scale(.95); transition: opacity 200ms ease, transform 260ms ease; }

/* room above and to the sides (for the bounce and the shadow), none below */
.cp-feed { position: absolute; inset: 0; clip-path: inset(-90px -90px 0 -90px); }
/* once it is out, nothing is cut: its shadow falls freely */
.cp[data-stage="ready"] .cp-feed { clip-path: none; }
.cp-card {
  position: absolute;
  left: 8px; top: 4px;
  width: 248px; height: 156px;
  perspective: 700px;
  transform: translateY(var(--cp-y));
  will-change: transform;
}
.cp-face {
  position: relative;
  width: 100%; height: 100%;
  border-radius: 16px;
  overflow: hidden;
  background: var(--cp-tone);
  color: var(--cp-ink);
  transform: rotateX(var(--cp-rx, 0deg)) rotateY(var(--cp-ry, 0deg));
  transition: transform 520ms ${SPRING};
  box-shadow:
    inset 0 0 0 1px rgb(255 255 255 / .08),
    inset 0 1px 0 rgb(255 255 255 / .18),
    0 1px 2px rgb(0 0 0 / .2),
    0 22px 30px -20px rgb(0 0 0 / .55);
}
.cp-card:hover .cp-face { transition: transform 90ms linear; }
.cp-face > span { position: absolute; }
.cp-brand { left: 18px; top: 16px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 500; letter-spacing: -0.01em; }
.cp-brand svg { display: block; }
.cp-kind { right: 18px; top: 18px; font-size: 11px; letter-spacing: .04em; opacity: .6; }
.cp-chip {
  left: 18px; top: 58px;
  width: 34px; height: 26px;
  border-radius: 6px;
  background:
    linear-gradient(currentColor, currentColor) 50% 0 / 1px 100% no-repeat,
    linear-gradient(currentColor, currentColor) 0 50% / 100% 1px no-repeat,
    color-mix(in srgb, currentColor 22%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 30%, transparent);
  opacity: .8;
}
.cp-num {
  left: 18px; bottom: 38px;
  display: inline-flex; gap: 8px;
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 14px; letter-spacing: .06em;
  font-variant-numeric: tabular-nums;
}
.cp-dots { opacity: .55; }
.cp-last i { display: inline-block; font-style: normal; opacity: 0; transition: opacity 120ms ease; }
.cp[data-stage="ready"] .cp-last i { animation: cp-emboss 420ms cubic-bezier(.3, 1.8, .5, 1) calc(var(--i) * 70ms + 120ms) both; }
@keyframes cp-emboss { from { opacity: 0; transform: translateY(9px) scale(.5); } to { opacity: 1; transform: none; } }
.cp-name { left: 18px; bottom: 15px; font-size: 11px; letter-spacing: .07em; text-transform: uppercase; opacity: .62; }
.cp-exp { right: 18px; bottom: 15px; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11px; opacity: .62; }
.cp-sheen {
  inset: -30% -10%;
  background: linear-gradient(105deg, transparent 42%, rgb(255 255 255 / .22) 50%, transparent 58%);
  transform: translateX(-85%);
  pointer-events: none;
}
.cp[data-stage="ready"] .cp-sheen { animation: cp-sheen 900ms cubic-bezier(.4, 0, .2, 1) 160ms both; }
@keyframes cp-sheen { to { transform: translateX(85%); } }

/* the button IS the slot: same element, two shapes */
.cp-slot {
  position: absolute;
  z-index: 2;
  left: 50%;
  top: 190px;
  width: 212px;
  height: 52px;
  margin: 0 0 0 -106px;
  padding: 0;
  border: 0;
  border-radius: 26px;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: #17181a;
  color: #fff;
  font: inherit;
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.005em;
  cursor: pointer;
  box-shadow: 0 1px 2px rgb(0 0 0 / .1), 0 14px 26px -16px rgb(0 0 0 / .45);
  transition:
    top 480ms ${SPRING}, height 480ms ${SPRING}, width 480ms ${SPRING}, margin 480ms ${SPRING},
    border-radius 320ms ease, transform 220ms ${SPRING};
}
.cp-slot:active { transform: scale(.96); }
.cp-slot:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }
.cp[data-stage="printing"] .cp-slot,
.cp[data-stage="retract"] .cp-slot {
  top: 164px;
  width: 264px;
  height: 16px;
  margin-left: -132px;
  border-radius: 8px;
  cursor: default;
  transform: none;
}
.cp-slot::before {
  content: "";
  position: absolute;
  left: 12px; right: 22px; top: 50%;
  height: 4px; margin-top: -2px;
  border-radius: 2px;
  background: #000;
  box-shadow: 0 1px 0 rgb(255 255 255 / .14);
  opacity: 0;
  transition: opacity 160ms ease;
}
.cp-led {
  position: absolute;
  right: 8px; top: 50%;
  width: 5px; height: 5px; margin-top: -2.5px;
  border-radius: 50%;
  background: #3ddc84;
  opacity: 0;
}
.cp[data-stage="printing"] .cp-slot::before,
.cp[data-stage="retract"] .cp-slot::before { opacity: 1; transition-delay: 200ms; }
.cp[data-stage="printing"] .cp-led,
.cp[data-stage="retract"] .cp-led { animation: cp-led 380ms steps(1) 200ms infinite; }
@keyframes cp-led { 0% { opacity: 1; } 50% { opacity: .25; } }

.cp-lab {
  grid-area: 1 / 1;
  display: inline-flex; align-items: center; gap: 8px;
  white-space: nowrap;
  opacity: 0;
  transform: translateY(16px) scale(.9);
  transition: opacity 100ms ease, transform 160ms ease;
}
.cp-lab[data-show="true"] {
  opacity: 1;
  transform: none;
  transition: opacity 220ms ease 220ms, transform 480ms ${SPRING} 200ms;
}
.cp-check { display: block; flex: none; color: #3ddc84; }
.cp-check path { stroke-dasharray: 24; stroke-dashoffset: 24; }
.cp[data-stage="ready"] .cp-check path { animation: cp-draw 360ms cubic-bezier(.6, 0, .2, 1) 380ms forwards; }
@keyframes cp-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .cp-slot, .cp-lab, .cp-ghost, .cp-face { transition: opacity 120ms ease !important; }
  .cp-sheen, .cp-led { animation: none !important; }
  .cp[data-stage="ready"] .cp-last i { animation: none; opacity: 1; }
  .cp-check path { animation: none !important; stroke-dashoffset: 0; }
}
`;
