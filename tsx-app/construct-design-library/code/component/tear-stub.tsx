"use client";
// Construct Design · tear-stub. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tear-stub

/**
 * TEAR STUB
 *
 * A ticket you confirm the way you would at the door: by tearing it. Drag
 * the coloured stub and it hinges away from the top, the perforation
 * ticking hole by hole under your hand. Let go early and it swings back on
 * a loose spring. Pull past the line, or flick it, and it rips free: the
 * stub drops and tumbles with the speed you gave it, the ticket recoils,
 * slides to the middle and takes a stamp.
 *
 * After a moment a fresh stub slides in and clicks on, so the demo can be
 * played again (remove that timer in your app). Left alone it tears itself,
 * silently, and swings back the moment a pointer arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TearStub from="Lisbon" to="Porto" seat="14C" onConfirm={() => book()} />
 *
 * Props
 *   from, to   the route                                     "Lisbon", "Porto"
 *   when       the line above it                             "Sat 21 Nov · IC 523"
 *   departs    departure time                                "08:40"
 *   seat       the seat, on both halves                      "14C"
 *   tone       the stub's colour (its ink adapts)            "#ffd60a"
 *   autoplay   tear itself when nobody is touching it        true
 *   sound      a tick per perforation, a rip, a stamp        true
 *   onConfirm  called once, when the stub comes off
 *
 * Keyboard: focus the stub; → or ↓ tears a little more, ← mends it,
 * Enter or Space tears it off. Reduced motion: no self-play; the stub is
 * simply removed.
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
  from?: string;
  to?: string;
  when?: string;
  departs?: string;
  seat?: string;
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onConfirm?: () => void;
};

type Mode = "rest" | "drag" | "spring" | "fly" | "gone" | "return";

const PULL = 120; // px of drag that tears it all the way
const HOLES = 9;

const inkOn = (hex: string) => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#fff";
  const v = parseInt(m[1], 16);
  const l = (0.2126 * (v >> 16) + 0.7152 * ((v >> 8) & 255) + 0.0722 * (v & 255)) / 255;
  return l > 0.6 ? "#17181a" : "#fff";
};

export default function TearStub({
  from = "Lisbon",
  to = "Porto",
  when = "Sat 21 Nov · IC 523",
  departs = "08:40",
  seat = "14C",
  tone = "#ffd60a",
  autoplay = true,
  sound = true,
  onConfirm,
}: Props) {
  const blip = useBlip(sound);
  const { ref, running } = useAutoplay<HTMLDivElement>(autoplay);
  const [torn, setTorn] = useState(false);
  const [held, setHeld] = useState(false);
  // t: how far the tear has run, 0 → 1. Everything else is the loose stub.
  const S = useRef({ t: 0, tv: 0, goal: 0, k: 190, c: 11, x: 0, y: 0, r: 0, o: 1, vx: 0, vy: 0, vr: 0, age: 0, hole: 0, quiet: false, mode: "rest" as Mode });
  const grab = useRef({ x: 0, y: 0, last: 0 });
  const raf = useRef(0);
  const live = useRef({ blip, onConfirm });
  live.current = { blip, onConfirm };

  const paint = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const s = S.current;
    el.style.setProperty("--ts-t", s.t.toFixed(4));
    el.style.setProperty("--ts-x", `${s.x.toFixed(1)}px`);
    el.style.setProperty("--ts-y", `${s.y.toFixed(1)}px`);
    el.style.setProperty("--ts-r", `${s.r.toFixed(1)}deg`);
    el.style.setProperty("--ts-o", s.o.toFixed(3));
  }, [ref]);

  // one tick each time the tear passes a hole in the perforation
  const holes = useCallback(() => {
    const s = S.current;
    const h = Math.floor(Math.min(1, Math.max(0, s.t)) * HOLES);
    if (h > s.hole && !s.quiet) live.current.blip({ f: 2300 + h * 90, noise: true, d: 0.014, g: 0.028 });
    s.hole = h;
  }, []);

  const rip = useCallback(() => {
    const s = S.current;
    s.mode = "fly";
    s.age = 0;
    s.t = 1;
    s.vx = 150 + Math.min(420, Math.max(0, s.tv) * 70); // it leaves with the speed you tore it at
    s.vy = -210;
    s.vr = 150 + Math.min(260, Math.max(0, s.tv) * 40);
    if (!s.quiet) {
      live.current.blip({ f: 900, noise: true, d: 0.06, g: 0.055 });
      live.current.blip({ f: 3200, noise: true, d: 0.02, g: 0.04, at: 0.01 });
      live.current.blip({ f: 150, to: 95, d: 0.06, g: 0.05, at: 0.42 }); // the stamp
    }
    setTorn(true);
    setHeld(false);
    live.current.onConfirm?.();
  }, []);

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    let last = performance.now();
    const step = (now: number) => {
      const s = S.current;
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      if (s.mode === "spring") {
        s.tv += (-s.k * (s.t - s.goal) - s.c * s.tv) * dt;
        s.t += s.tv * dt;
        holes();
        if (s.goal >= 1 && s.t >= 1) rip();
        else if (Math.abs(s.tv) < 0.01 && Math.abs(s.t - s.goal) < 0.002) {
          s.t = s.goal;
          s.tv = 0;
          s.mode = "rest";
        }
      } else if (s.mode === "fly") {
        s.age += dt;
        s.vy += 1700 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.r += s.vr * dt;
        s.o = Math.max(0, 1 - Math.max(0, s.age - 0.22) / 0.3);
        if (s.age > 0.6) s.mode = "gone";
      } else if (s.mode === "return") {
        s.vx += (-240 * s.x - 19 * s.vx) * dt;
        s.x += s.vx * dt;
        s.o = Math.min(1, s.o + dt * 6);
        if (Math.abs(s.vx) < 3 && Math.abs(s.x) < 0.3) {
          s.x = 0;
          s.o = 1;
          s.mode = "rest";
        }
      }
      paint();
      if (s.mode === "spring" || s.mode === "fly" || s.mode === "return") raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint, holes, rip]);

  const springTo = useCallback(
    (goal: number, k: number, c: number) => {
      const s = S.current;
      s.goal = goal;
      s.k = k;
      s.c = c;
      s.mode = "spring";
      run();
    },
    [run],
  );

  // Torn: a new stub slides in after a moment, so the demo can be played
  // again. In your app, remove this and keep the ticket confirmed.
  useEffect(() => {
    if (!torn) return;
    const t = window.setTimeout(() => {
      const s = S.current;
      Object.assign(s, { t: 0, tv: 0, x: 96, y: 0, r: 0, o: 0, vx: 0, hole: 0, mode: "return" as Mode });
      setTorn(false);
      run();
    }, 2700);
    return () => clearTimeout(t);
  }, [torn, run]);

  // Self-play: tear it slowly. If someone arrives mid-tear, swing back.
  useEffect(() => {
    if (!running || torn) return;
    const t = window.setTimeout(() => {
      const s = S.current;
      if (s.mode !== "rest") return;
      s.quiet = true;
      springTo(1.25, 9, 4.5);
    }, 1500);
    return () => {
      clearTimeout(t);
      const s = S.current;
      if (s.mode === "spring" && s.quiet && s.goal >= 1) springTo(0, 190, 11);
    };
  }, [running, torn, springTo]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const busy = () => S.current.mode === "fly" || S.current.mode === "gone" || S.current.mode === "return";

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="ts" data-torn={torn} data-held={held} style={{ "--ts-tone": tone, "--ts-ink": inkOn(tone) } as CSSProperties}>
        <div className="ts-ticket">
          <div className="ts-main-wrap">
            <div className="ts-main">
              <span className="ts-when">{when}</span>
              <span className="ts-route">
                {from}
                <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M1 6h17M13.500 1.500L18 6l-4.500 4.500" />
                </svg>
                {to}
              </span>
              <span className="ts-facts">
                <span>
                  <small>Departs</small>
                  {departs}
                </span>
                <span>
                  <small>Seat</small>
                  {seat}
                </span>
              </span>
              <span className="ts-stamp" aria-hidden>
                Confirmed
              </span>
            </div>
          </div>

          <div className="ts-stub-wrap">
            <button
              type="button"
              className="ts-stub"
              disabled={torn}
              aria-label={`Tear the stub to confirm your seat, ${seat}`}
              onPointerDown={(e) => {
                if (e.button !== 0 || busy()) return;
                const s = S.current;
                e.currentTarget.setPointerCapture(e.pointerId);
                cancelAnimationFrame(raf.current);
                s.mode = "drag";
                s.quiet = false;
                s.tv = 0;
                grab.current = { x: e.clientX - s.t * PULL, y: e.clientY, last: e.timeStamp };
                setHeld(true);
                blip({ f: 2800, noise: true, d: 0.014, g: 0.03 });
              }}
              onPointerMove={(e) => {
                const s = S.current;
                if (s.mode !== "drag") return;
                const g = grab.current;
                // sideways tears it; pulling down helps; pushing back is resisted
                const raw = (e.clientX - g.x + Math.max(0, e.clientY - g.y) * 0.5) / PULL;
                const t = raw < 0 ? raw * 0.15 : raw;
                const dt = Math.max(1, e.timeStamp - g.last) / 1000;
                s.tv = s.tv * 0.6 + ((t - s.t) / dt) * 0.4;
                s.t = t;
                g.last = e.timeStamp;
                holes();
                if (s.t >= 1) {
                  rip();
                  run();
                } else paint();
              }}
              onPointerUp={(e) => {
                const s = S.current;
                if (s.mode !== "drag") return;
                setHeld(false);
                if (e.timeStamp - grab.current.last > 90) s.tv = 0; // held still before letting go: no flick
                // far enough, or flicked: it finishes the tear. Otherwise it swings back.
                if (s.t > 0.55 || s.tv > 2.2) springTo(1.3, 320, 24);
                else springTo(0, 190, 11);
              }}
              onPointerCancel={() => {
                if (S.current.mode !== "drag") return;
                setHeld(false);
                springTo(0, 190, 11);
              }}
              onKeyDown={(e) => {
                if (busy()) return;
                const s = S.current;
                const base = s.mode === "spring" ? s.goal : s.t;
                let goal: number | null = null;
                if (e.key === "Enter" || e.key === " ") goal = 1.3;
                else if (e.key === "ArrowRight" || e.key === "ArrowDown") goal = base + 0.25 >= 0.99 ? 1.3 : base + 0.25;
                else if (e.key === "ArrowLeft" || e.key === "ArrowUp") goal = Math.max(0, Math.min(0.75, base) - 0.25);
                if (goal === null) return;
                e.preventDefault();
                s.quiet = false;
                if (goal >= 1) springTo(goal, 260, 24);
                else springTo(goal, 260, 22);
              }}
            >
              <span className="ts-seat">
                <small>Seat</small>
                {seat}
              </span>
              <span className="ts-bars" aria-hidden />
            </button>
          </div>
        </div>

        <p className="ts-note" role="status">
          <span data-show={!torn}>Tear the stub to confirm</span>
          <span data-show={torn}>
            Booked. See you on board, seat {seat}
          </span>
        </p>
      </div>
    </>
  );
}

const SPRING = "cubic-bezier(.3, 1.6, .45, 1)";

const css = `
.ts {
  --ts-tone: #ffd60a;
  --ts-ink: #17181a;
  --ts-t: 0;
  --ts-x: 0px;
  --ts-y: 0px;
  --ts-r: 0deg;
  --ts-o: 1;
  display: grid;
  justify-items: center;
  gap: 20px;
  width: 348px;
  max-width: 100%;
  font-family: inherit;
  color: #17181a;
  -webkit-tap-highlight-color: transparent;
}
.ts *, .ts *::before, .ts *::after { box-sizing: border-box; }
.ts-ticket { position: relative; display: flex; width: 348px; height: 150px; }

/* The shadow sits on a wrapper, because the paper itself is cut by a mask:
   a row of half-holes down the edge where the two parts meet. */
.ts-main-wrap, .ts-stub-wrap { filter: drop-shadow(0 1px 1px rgb(0 0 0 / .07)) drop-shadow(0 14px 14px rgb(0 0 0 / .09)); }
.ts-main-wrap { flex: none; width: 252px; transition: transform 620ms ${SPRING}; }
.ts[data-torn="true"] .ts-main-wrap { transform: translateX(48px); animation: ts-recoil 420ms cubic-bezier(.3, 1.8, .5, 1); }
@keyframes ts-recoil { 0% { rotate: 0deg; } 30% { rotate: -2.400deg; } 100% { rotate: 0deg; } }
.ts-main {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 150px;
  padding: 18px 22px 18px 22px;
  border-radius: 18px 0 0 18px;
  background: #fff;
  -webkit-mask: radial-gradient(circle 4.500px at 100% 50%, transparent 97%, #000) 0 0 / 100% 16.670px;
  mask: radial-gradient(circle 4.500px at 100% 50%, transparent 97%, #000) 0 0 / 100% 16.670px;
}
.ts-when { font-size: 12px; line-height: 16px; color: #737270; font-variant-numeric: tabular-nums; }
.ts-route { display: flex; align-items: center; gap: 10px; margin-top: 8px; font-size: 26px; line-height: 30px; font-weight: 500; letter-spacing: -0.03em; white-space: nowrap; }
.ts-route svg { display: block; flex: none; color: #a3a2a0; }
.ts-facts { display: flex; gap: 22px; margin-top: auto; font-size: 15px; line-height: 18px; font-weight: 500; font-variant-numeric: tabular-nums; }
.ts-facts span { display: grid; gap: 2px; }
.ts-facts small, .ts-seat small { font-size: 10px; line-height: 12px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase; opacity: .5; }

.ts-stamp {
  position: absolute;
  right: 18px; bottom: 17px;
  padding: 5px 8px 4px;
  border: 1.5px solid #1f8a5b;
  border-radius: 7px;
  color: #1f8a5b;
  font-size: 10px; line-height: 12px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase;
  opacity: 0;
  transform: rotate(-9deg) scale(2);
  transition: opacity 120ms ease, transform 160ms ease;
}
.ts[data-torn="true"] .ts-stamp { opacity: 1; transform: rotate(-9deg) scale(1); transition: opacity 90ms ease 400ms, transform 300ms cubic-bezier(.3, 1.9, .5, 1) 400ms; }

/* The stub hinges on its bottom-left corner, so the tear opens from the top.
   Once it is off, x / y / r carry it away. */
.ts-stub-wrap {
  flex: none;
  width: 96px;
  opacity: var(--ts-o);
  transform-origin: 0 100%;
  transform: translate(var(--ts-x), var(--ts-y)) rotate(calc(var(--ts-t) * 19deg + var(--ts-r)));
  will-change: transform;
}
.ts-stub {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 96px; height: 150px;
  margin: 0;
  padding: 18px 16px 18px 20px;
  border: 0;
  border-radius: 0 18px 18px 0;
  background: var(--ts-tone);
  color: var(--ts-ink);
  font: inherit;
  text-align: left;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  outline: none;
  -webkit-mask: radial-gradient(circle 4.500px at 0 50%, transparent 97%, #000) 0 0 / 100% 16.670px;
  mask: radial-gradient(circle 4.500px at 0 50%, transparent 97%, #000) 0 0 / 100% 16.670px;
}
.ts[data-held="true"] .ts-stub { cursor: grabbing; }
.ts-stub:disabled { cursor: default; color: var(--ts-ink); }
.ts-stub:focus-visible::after { content: ""; position: absolute; inset: 5px 5px 5px 9px; border: 2px solid var(--ts-ink); border-radius: 13px; }
.ts-seat { display: grid; gap: 2px; font-size: 22px; line-height: 26px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.ts-bars {
  width: 60px; height: 36px;
  margin-top: auto;
  background: repeating-linear-gradient(90deg, currentColor 0 2px, transparent 2px 4px, currentColor 4px 5px, transparent 5px 8px, currentColor 8px 11px, transparent 11px 13px);
  opacity: .88;
}

.ts-note { position: relative; width: 100%; height: 18px; margin: 0; font-size: 13px; line-height: 18px; color: #737270; text-align: center; }
.ts-note span { position: absolute; inset: 0; white-space: nowrap; opacity: 0; transform: translateY(7px); transition: opacity 120ms ease, transform 200ms ease; }
.ts-note span[data-show="true"] { opacity: 1; transform: none; transition: opacity 240ms ease 260ms, transform 460ms cubic-bezier(.3, 1.45, .45, 1) 260ms; }

@media (prefers-reduced-motion: reduce) {
  .ts-main-wrap, .ts-stamp, .ts-note span { transition: opacity 120ms ease !important; animation: none !important; }
  .ts[data-torn="true"] .ts-stamp { transform: rotate(-9deg); }
}
`;
