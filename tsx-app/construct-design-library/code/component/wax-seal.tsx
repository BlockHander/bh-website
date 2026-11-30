"use client";
// Construct Design · wax-seal. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=wax-seal

/**
 * WAX SEAL
 *
 * A checkbox for the things you put your name to. Press and a die comes down
 * on a drop of wax; the longer you hold, the more wax squeezes out from under
 * it, every part of the edge on its own spring. Let go and the die lifts off
 * a seal with a tick pressed into it, still wobbling. Press a seal and it
 * cracks in two and falls away.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <WaxSeal label="I agree to the terms" defaultChecked={false} idle={false} onChange={setAgreed} />
 *
 * Props
 *   label           what you are sealing                         "I agree to the terms"
 *   hint            the quieter line while it is open            "Press and hold to seal"
 *   sealedHint      the quieter line once sealed                 "Sealed. Press to break it"
 *   checked         controlled value (leave out for uncontrolled)
 *   defaultChecked  starting value when uncontrolled             true
 *   onChange        called with the new value
 *   tone            the colour of the wax                        "#c9243f"
 *   hold            how long a full squeeze takes, in ms         900
 *   sound           a thud as the die lands, a sticky click as it lifts, a snap when it breaks  true
 *   idle            seals and breaks itself while nobody touches it (turn off in a product)     true
 *
 * Keyboard: Tab to it, hold Space or Enter to press, let go to seal; press
 * again to break. It is a real button with role="checkbox".
 * Reduced motion: the wax takes its shape at once, nothing wobbles.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties } from "react";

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

/* ------------------------------------------------------------- idle self-play
   While nobody is touching the block (and it is on screen) `play` runs every
   `every` ms, so a tile in a gallery shows what it does. The pointer arriving,
   or keyboard focus, stops it at once (`stop`). It never calls onChange and
   never makes a sound. In a real product pass idle={false}, or delete this. */
function useIdle(
  root: { current: HTMLElement | null },
  on: boolean,
  every: number,
  play: (n: number) => void,
  stop: () => void,
) {
  const fn = useRef({ play, stop });
  useEffect(() => {
    fn.current = { play, stop };
  });
  useEffect(() => {
    const el = root.current;
    if (!on || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = true;
    let hot = false;
    let n = 0;
    let timer = 0;
    const io = new IntersectionObserver((e) => (seen = e[0]?.isIntersecting ?? true));
    io.observe(el);
    const loop = () => {
      if (seen && !hot && !document.hidden) fn.current.play(n++);
      timer = window.setTimeout(loop, every);
    };
    const enter = () => {
      hot = true;
      clearTimeout(timer);
      fn.current.stop();
    };
    const leave = () => {
      hot = false;
      clearTimeout(timer);
      timer = window.setTimeout(loop, 2400);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    timer = window.setTimeout(loop, 1100);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
    };
  }, [root, on, every]);
}

type Props = {
  label?: string;
  hint?: string;
  sealedHint?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (checked: boolean) => void;
  tone?: string;
  hold?: number;
  sound?: boolean;
  idle?: boolean;
};

type Mode = "empty" | "down" | "sealed" | "broken";

// The edge of the wax: N points round a circle, each with its own reach and
// its own stiffness. Fixed numbers, not Math.random(), so the server and the
// browser draw the same seal.
const N = 28;
const RUN = Array.from({ length: N }, (_, i) => 0.5 + 0.5 * Math.sin(i * 2.4 + 1.3) * Math.cos(i * 0.9 + 0.4));
const UNDER = 40; // radius while it is still hidden under the die
const goal = (i: number, spread: number) => 47.5 + spread * (4 + RUN[i]! * 17);

// A closed, smooth curve through the points (Catmull-Rom, written as béziers).
function shape(r: number[]) {
  const p = r.map((ri, i) => {
    const a = (i / N) * Math.PI * 2;
    return [100 + ri * Math.cos(a), 100 + ri * Math.sin(a)] as const;
  });
  const at = (i: number) => p[(i + N) % N]!;
  let d = `M${at(0)[0].toFixed(1)} ${at(0)[1].toFixed(1)}`;
  for (let i = 0; i < N; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d + "Z";
}

const TICK = "M81 101.5l12.5 12.5L120 86";

export default function WaxSeal({
  label = "I agree to the terms",
  hint = "Press and hold to seal",
  sealedHint = "Sealed. Press to break it",
  checked,
  defaultChecked = true,
  onChange,
  tone = "#c9243f",
  hold = 900,
  sound = true,
  idle = true,
}: Props) {
  const blip = useBlip(sound);
  const quiet = useRef(false); // true while it is playing by itself
  const uid = "wxs" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const [inner, setInner] = useState(defaultChecked);
  const on = checked ?? inner;
  const [mode, setMode] = useState<Mode>(on ? "sealed" : "empty");
  const root = useRef<HTMLButtonElement>(null);
  const edge = useRef<SVGPathElement>(null);
  const bitA = useRef<SVGGElement>(null);
  const bitB = useRef<SVGGElement>(null);
  const [s] = useState(() => ({
    mode: (on ? "sealed" : "empty") as Mode,
    r: RUN.map((_, i) => (on ? goal(i, 0.55) : UNDER)),
    v: RUN.map(() => 0),
    spread: 0.55,
    t0: 0,
    bt: 0,
    bits: [
      { x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0 },
      { x: 0, y: 0, a: 0, vx: 0, vy: 0, va: 0 },
    ],
    demo: 0,
  }));
  const [d0] = useState(() => shape(s.r));
  const run = useRef(() => {});

  const say = useCallback((b: Blip) => void (quiet.current || blip(b)), [blip]);

  useEffect(() => {
    let raf = 0;
    let last = 0;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      let busy = false;
      if (s.mode === "down") {
        // The squeeze: a quick tap leaves a tidy seal, a long hold a wide one.
        s.spread = Math.min(1, 0.18 + (now - s.t0) / hold);
        busy = true;
      }
      if (s.mode === "broken") {
        // Two halves under gravity, turning as they go.
        s.bt += dt;
        [bitA.current, bitB.current].forEach((el, k) => {
          const b = s.bits[k]!;
          b.vy += 1700 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.a += b.va * dt;
          el?.setAttribute("transform", `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.a.toFixed(1)} 100 100)`);
          if (el) el.style.opacity = Math.max(0, 1 - s.bt / 0.46).toFixed(2);
        });
        if (s.bt > 0.5 || calm) {
          s.mode = "empty";
          s.r.fill(UNDER);
          s.v.fill(0);
          setMode("empty");
          edge.current?.setAttribute("d", shape(s.r));
        } else busy = true;
      } else {
        // Every point of the edge is a spring toward where the wax should reach.
        for (let i = 0; i < N; i++) {
          const to = s.mode === "empty" ? UNDER : goal(i, s.spread);
          if (calm) {
            s.r[i] = to;
            s.v[i] = 0;
            continue;
          }
          s.v[i] = s.v[i]! + (-(230 + RUN[i]! * 150) * (s.r[i]! - to) - 12 * s.v[i]!) * dt;
          s.r[i] = s.r[i]! + s.v[i]! * dt;
          if (Math.abs(s.v[i]!) > 0.4 || Math.abs(s.r[i]! - to) > 0.05) busy = true;
        }
        edge.current?.setAttribute("d", shape(s.r));
      }
      raf = busy ? requestAnimationFrame(tick) : 0;
    };
    run.current = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    run.current();
    return () => {
      cancelAnimationFrame(raf);
      raf = 0;
      run.current = () => {};
    };
  }, [hold, s]);

  const set = (next: boolean) => {
    if (checked === undefined) setInner(next);
    if (!quiet.current) onChange?.(next);
  };

  const crack = useCallback(() => {
    s.mode = "broken";
    s.bt = 0;
    s.bits = [
      { x: 0, y: 0, a: 0, vx: -64, vy: -150, va: -170 },
      { x: 0, y: 0, a: 0, vx: 76, vy: -105, va: 210 },
    ];
    setMode("broken");
    say({ f: 3400, noise: true, d: 0.025, g: 0.055 });
    say({ f: 900, noise: true, d: 0.05, g: 0.04, at: 0.03 });
    run.current();
  }, [s, say]);

  const down = () => {
    if (s.mode === "broken" || s.mode === "down") return;
    if (s.mode === "sealed") {
      crack();
      set(false);
      return;
    }
    s.mode = "down";
    s.t0 = performance.now();
    s.spread = 0.18;
    setMode("down");
    say({ f: 180, to: 110, d: 0.05, g: 0.05 });
    run.current();
  };

  const up = () => {
    if (s.mode !== "down") return;
    s.mode = "sealed";
    setMode("sealed");
    // The die lifting lets the wax go: a kick outward, more where it ran further.
    for (let i = 0; i < N; i++) s.v[i] = s.v[i]! + (26 + 64 * RUN[i]!) * (0.5 + s.spread);
    say({ f: 2600, noise: true, d: 0.03, g: 0.04 });
    say({ f: 620, to: 480, d: 0.05, g: 0.03, at: 0.02 });
    set(true);
    run.current();
  };

  // A controlled parent changed the value: follow it.
  useEffect(() => {
    if (on && s.mode === "empty") {
      s.mode = "sealed";
      s.spread = 0.55;
      setMode("sealed");
      run.current();
    } else if (!on && s.mode === "sealed") crack();
  }, [on, s, crack]);

  // Idle: break the seal, then make a new one. Resets so the next visitor can try.
  useIdle(
    root,
    idle,
    1500,
    (n) => {
      quiet.current = true;
      if (n % 3 === 1 && s.mode === "sealed") down();
      if (n % 3 === 2 && s.mode === "empty") {
        down();
        s.demo = window.setTimeout(up, 520);
      }
    },
    () => {
      clearTimeout(s.demo);
      if (quiet.current) up();
      quiet.current = false;
    },
  );
  useEffect(() => () => clearTimeout(s.demo), [s]);

  const wax = (
    <>
      <use href={`#${uid}e`} fill={tone} />
      <use href={`#${uid}e`} fill={`url(#${uid}s)`} />
      {/* pressed in: each groove is dark on the side the light comes from */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="99.1" cy="99.1" r="35.5" stroke="rgba(0,0,0,.26)" strokeWidth="2.2" />
        <circle cx="100.9" cy="100.9" r="35.5" stroke="rgba(255,255,255,.3)" strokeWidth="1.5" />
        <path d={TICK} transform="translate(-1 -1)" stroke="rgba(0,0,0,.32)" strokeWidth="7.4" />
        <path d={TICK} transform="translate(1 1)" stroke="rgba(255,255,255,.36)" strokeWidth="7.4" />
        <path d={TICK} stroke={tone} strokeWidth="6.4" />
        <path d={TICK} stroke="rgba(0,0,0,.12)" strokeWidth="6.4" />
      </g>
    </>
  );

  return (
    <>
      <style>{css}</style>
      <button
        ref={root}
        type="button"
        role="checkbox"
        aria-checked={on}
        className="wxs"
        data-mode={mode}
        style={{ "--tone": tone } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          quiet.current = false;
          down();
        }}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            quiet.current = false;
            down();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === " " || e.key === "Enter") up();
        }}
        onBlur={up}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg className="wxs-svg" viewBox="0 0 200 200" aria-hidden>
          <defs>
            <path id={`${uid}e`} ref={edge} d={d0} />
            <radialGradient id={`${uid}s`} cx="34%" cy="26%" r="82%">
              <stop offset="0" stopColor="#fff" stopOpacity=".36" />
              <stop offset=".42" stopColor="#fff" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity=".32" />
            </radialGradient>
            <radialGradient id={`${uid}d`} cx="38%" cy="30%" r="80%">
              <stop offset="0" stopColor="#4b4c50" />
              <stop offset="1" stopColor="#141516" />
            </radialGradient>
            <clipPath id={`${uid}a`}>
              <polygon points="-60,-60 104,-60 104,40 95,62 108,88 93,112 105,138 98,260 -60,260" />
            </clipPath>
            <clipPath id={`${uid}b`}>
              <polygon points="104,-60 260,-60 260,260 98,260 105,138 93,112 108,88 95,62 104,40" />
            </clipPath>
          </defs>
          {/* where the seal goes */}
          <g className="wxs-well" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="100" cy="100" r="47" strokeWidth="1.6" strokeDasharray="1 7" />
            <path d={TICK} strokeWidth="6" />
          </g>
          <g className="wxs-wax wxs-whole">{wax}</g>
          <g className="wxs-wax wxs-bit" ref={bitA}>
            <g clipPath={`url(#${uid}a)`}>{wax}</g>
          </g>
          <g className="wxs-wax wxs-bit" ref={bitB}>
            <g clipPath={`url(#${uid}b)`}>{wax}</g>
          </g>
          {/* the die, seen from above: it only exists while you press */}
          <g className="wxs-die">
            <circle cx="100" cy="100" r="47.5" fill={`url(#${uid}d)`} />
            <circle cx="100" cy="100" r="41" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="1" />
            <circle cx="100" cy="100" r="25" fill={`url(#${uid}d)`} stroke="rgba(0,0,0,.45)" strokeWidth="1.5" />
            <circle cx="100" cy="100" r="18" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
          </g>
        </svg>
        <span className="wxs-text">
          <span className="wxs-label">{label}</span>
          <span className="wxs-hint" key={on ? "y" : "n"}>
            {on ? sealedHint : hint}
          </span>
        </span>
      </button>
    </>
  );
}

const css = `
.wxs {
  display: inline-grid;
  justify-items: center;
  gap: 10px;
  margin: 0;
  padding: 6px 18px 10px;
  border: 0;
  border-radius: 24px;
  background: none;
  color: #17181a;
  font-family: inherit;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
  touch-action: none;
}
.wxs:focus-visible { outline: 2px solid var(--tone); outline-offset: 2px; }
.wxs-svg { display: block; width: 184px; height: 184px; overflow: visible; }

.wxs-well { stroke: rgba(0, 0, 0, 0.2); }
.wxs-well path { stroke: rgba(0, 0, 0, 0.09); }

.wxs-wax { filter: drop-shadow(0 1.5px 1.2px rgba(0, 0, 0, 0.26)) drop-shadow(0 7px 9px rgba(0, 0, 0, 0.13)); }
.wxs-whole, .wxs-bit { display: none; }
.wxs[data-mode="down"] .wxs-whole, .wxs[data-mode="sealed"] .wxs-whole { display: inline; }
.wxs[data-mode="broken"] .wxs-bit { display: inline; }

/* The die drops fast and lifts off slowly, growing as it comes toward you. */
.wxs-die {
  transform-origin: 100px 100px;
  transform: scale(1.5);
  opacity: 0;
  pointer-events: none;
  transition: transform 420ms cubic-bezier(.3, 1.3, .5, 1), opacity 220ms ease 60ms;
}
.wxs[data-mode="down"] .wxs-die {
  transform: scale(1);
  opacity: 1;
  transition: transform 110ms cubic-bezier(.6, 0, .9, .5), opacity 50ms linear;
}

.wxs-text { display: grid; justify-items: center; gap: 3px; }
.wxs-label { font-size: 15px; font-weight: 500; letter-spacing: -0.01em; line-height: 1.25; }
.wxs-hint { font-size: 13px; line-height: 1.3; color: #737270; animation: wxs-in 320ms cubic-bezier(.3, 1.3, .5, 1); }
@keyframes wxs-in { from { opacity: 0; transform: translateY(5px); } }

@media (prefers-reduced-motion: reduce) {
  .wxs-die, .wxs[data-mode="down"] .wxs-die { transition: opacity 100ms linear; transform: none; }
  .wxs-hint { animation: none; }
}
`;
