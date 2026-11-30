"use client";
// Construct Design · signature-pad. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=signature-pad

/**
 * SIGNATURE PAD
 *
 * No box, no form: a line, an ×, and you sign on it with a finger, a mouse
 * or a pen. The line behaves like ink: slow strokes come out heavy, fast
 * flicks thin to a hairline (a pen's real pressure is used when there is
 * one). Rest for a second and a Signed stamp drops on it with a knock. Then
 * the ink runs backwards, the stroke retracting into its own start, and the
 * line is clean again.
 *
 * Left alone, the pad signs itself with a saved signature, holds it, and
 * pulls it back, silently; it stops the moment you point at it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SignaturePad signer="Marta Ruiz" onSign={(png) => upload(png)} />
 *
 * Props
 *   ink       the ink colour                                  "#17181a"
 *   weight    the heaviest the line gets, px                  3.6
 *   signer    the name printed under the line                 "Marta Ruiz"
 *   stamp     the stamp's colour                              "#12a150"
 *   autoplay  sign by itself while nobody is using it         true
 *   sound     a faint scratch as you write, a knock for the stamp  true
 *   onSign    called with a PNG data URL once it is stamped
 *
 * Keyboard: focus the pad and press Enter or Space to sign with the saved
 * signature; Backspace or Esc clears. Reduced motion: no demo; the stamp
 * and the clearing happen at once.
 *
 * The demo: once stamped, the pad clears itself after 1.8s so the next
 * visitor can try (remove the timeout at the end of `seal` to keep the ink).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files). Silent
   when `sound` is false, when the page sets <html data-cd-mute="1">, and
   until the visitor has interacted with the page. The AudioContext is
   created on the first sound, not before. Delete the hook and its calls to
   make the block silent for good. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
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
        const d = Math.min(b.d ?? 0.03, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.003);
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
          bp.Q.value = 1.2;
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

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-signing demo runs on it. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

type Props = {
  ink?: string;
  weight?: number;
  signer?: string;
  stamp?: string;
  autoplay?: boolean;
  sound?: boolean;
  onSign?: (png: string) => void;
};

type Pt = { x: number; y: number; w: number };

const PAD_H = 156; // the writing area, px
const LINE_Y = 112; // where the baseline sits in it

/* The saved signature: a few pen positions per stroke, in a 300 × 120 box
   whose baseline is y = 88. It is smoothed and given ink widths below. */
const SAVED: [number, number][][] = [
  [
    [20, 86], [29, 44], [38, 20], [45, 42], [49, 80], [57, 44], [66, 24], [72, 46], [76, 84],
    [88, 62], [98, 55], [103, 68], [96, 80], [106, 77], [116, 58], [123, 69], [120, 81],
    [132, 72], [140, 54], [145, 26], [142, 60], [146, 81], [156, 70], [166, 59], [173, 71],
    [168, 81], [180, 75], [192, 58], [200, 66], [198, 79], [212, 70], [238, 52],
  ],
  [
    [58, 104], [118, 97], [196, 96], [270, 82],
  ],
];

/* Catmull-Rom through the saved positions; the ink is heavier where the pen
   positions are close together (slow) and finer where they are far apart. */
function saved(weight: number, ox: number, oy: number, k: number): Pt[][] {
  const min = Math.max(0.7, weight * 0.26);
  return SAVED.map((s) => {
    const out: Pt[] = [];
    let w = weight * 0.7;
    for (let i = 0; i < s.length - 1; i++) {
      const p0 = s[Math.max(0, i - 1)];
      const p1 = s[i];
      const p2 = s[i + 1];
      const p3 = s[Math.min(s.length - 1, i + 2)];
      const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
      const target = Math.max(min, Math.min(weight, weight / (1 + len / 26)));
      const steps = Math.max(3, Math.round(len / 4));
      for (let j = 0; j < steps; j++) {
        const t = j / steps;
        const t2 = t * t;
        const t3 = t2 * t;
        const x = 0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
        const y = 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
        w = w * 0.86 + target * 0.14;
        out.push({ x: ox + x * k, y: oy + y * k, w });
      }
    }
    const last = s[s.length - 1];
    out.push({ x: ox + last[0] * k, y: oy + last[1] * k, w: min });
    return out;
  });
}

export default function SignaturePad({
  ink = "#17181a",
  weight = 3.6,
  signer = "Marta Ruiz",
  stamp = "#12a150",
  autoplay = true,
  sound = true,
  onSign,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [hasInk, setHasInk] = useState(false);
  const [signed, setSigned] = useState(false);
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay);

  // Everything the pen knows. `shown` is how many points are drawn (the
  // demo and the clearing count it up and down); Infinity is "all of them".
  const pen = useRef({ strokes: [] as Pt[][], shown: Infinity, w: 0, h: PAD_H, raf: 0, down: false, lastT: 0, lastX: 0, lastY: 0, lw: 0, travel: 0, auto: false, still: false });
  const timers = useRef({ seal: 0, reset: 0 });
  const cb = useRef(onSign);
  cb.current = onSign;
  const inkRef = useRef(ink);
  inkRef.current = ink;

  const draw = useCallback(() => {
    const c = canvas.current;
    const g = c?.getContext("2d");
    if (!c || !g) return;
    const p = pen.current;
    const dpr = c.width / (p.w || 1);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, p.w, p.h);
    g.strokeStyle = inkRef.current;
    g.fillStyle = inkRef.current;
    g.lineCap = "round";
    g.lineJoin = "round";
    let left = p.shown;
    for (const s of p.strokes) {
      if (left <= 0) break;
      const n = Math.min(s.length, Math.floor(left));
      if (n < 1) break;
      left -= n;
      if (n === 1) {
        g.beginPath();
        g.arc(s[0].x, s[0].y, s[0].w / 2, 0, Math.PI * 2);
        g.fill();
        continue;
      }
      // a curve through the midpoints, each piece at its own width
      for (let i = 0; i < n - 1; i++) {
        const a = s[i];
        const b = s[i + 1];
        const from = i === 0 ? a : { x: (s[i - 1].x + a.x) / 2, y: (s[i - 1].y + a.y) / 2 };
        const to = i === n - 2 ? b : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        g.lineWidth = i === n - 2 ? (a.w + b.w) / 2 : a.w;
        g.beginPath();
        g.moveTo(from.x, from.y);
        if (i === 0) g.lineTo(to.x, to.y);
        else g.quadraticCurveTo(a.x, a.y, to.x, to.y);
        if (i === n - 2 && n > 2) g.lineTo(b.x, b.y);
        g.stroke();
      }
    }
  }, []);

  const count = () => pen.current.strokes.reduce((n, s) => n + s.length, 0);
  const stop = () => {
    cancelAnimationFrame(pen.current.raf);
    pen.current.raf = 0;
  };

  /* The ink runs backwards into its own start, then `then`. */
  const retract = useCallback(
    (then?: () => void) => {
      const p = pen.current;
      stop();
      const total = count();
      p.shown = Math.min(p.shown, total);
      const per = Math.max(2, Math.ceil(total / 22));
      const frame = () => {
        p.shown = p.still ? 0 : p.shown - per;
        if (p.shown <= 0) {
          p.strokes = [];
          p.shown = Infinity;
          p.raf = 0;
          draw();
          setHasInk(false);
          then?.();
          return;
        }
        draw();
        p.raf = requestAnimationFrame(frame);
      };
      p.raf = requestAnimationFrame(frame);
    },
    [draw],
  );

  /* Write the saved signature at a hand's pace, then `then`. */
  const write = useCallback(
    (then?: () => void) => {
      const p = pen.current;
      stop();
      const k = Math.min(1, (p.w - 40) / 300);
      p.strokes = saved(weight, (p.w - 300 * k) / 2 + 6 * k, LINE_Y - 92 * k, k);
      p.shown = p.still ? Infinity : 0;
      const total = count();
      const lift = p.strokes[0].length; // a beat between the two strokes
      let wait = 0;
      const frame = () => {
        if (wait > 0) wait--;
        else {
          const before = p.shown;
          p.shown = Math.min(total, p.shown + 2.4);
          if (before < lift && p.shown >= lift) {
            p.shown = lift;
            wait = 9;
          }
        }
        if (p.shown >= total) {
          p.shown = Infinity;
          p.raf = 0;
          draw();
          then?.();
          return;
        }
        draw();
        p.raf = requestAnimationFrame(frame);
      };
      p.raf = requestAnimationFrame(frame);
    },
    [draw, weight],
  );

  // Size the canvas to its box, sharp on any screen.
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const p = pen.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fit = () => {
      const w = c.offsetWidth;
      if (!w) return;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      p.w = w;
      p.h = c.offsetHeight;
      c.width = Math.round(w * dpr);
      c.height = Math.round(p.h * dpr);
      draw();
    };
    const motion = () => {
      p.still = mq.matches;
    };
    motion();
    fit();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    ro?.observe(c);
    mq.addEventListener("change", motion);
    const t = timers.current;
    return () => {
      ro?.disconnect();
      mq.removeEventListener("change", motion);
      stop();
      clearTimeout(t.seal);
      clearTimeout(t.reset);
    };
  }, [draw]);
  useEffect(() => draw(), [ink, draw]);

  // THE DEMO: sign, hold, pull the ink back, wait. Silent.
  useEffect(() => {
    if (!idle) return;
    const p = pen.current;
    let t = 0;
    let dead = false;
    const cycle = () => {
      if (dead) return;
      p.auto = true;
      setHasInk(false);
      write(() => {
        t = window.setTimeout(() => retract(() => (t = window.setTimeout(cycle, 900))), 1500);
      });
    };
    t = window.setTimeout(cycle, p.strokes.length ? 0 : 700);
    return () => {
      dead = true;
      clearTimeout(t);
      if (p.auto) {
        // the visitor arrived: hand over a clean line
        stop();
        p.strokes = [];
        p.shown = Infinity;
        p.auto = false;
        draw();
      }
    };
  }, [idle, write, retract, draw]);

  /* The stamp lands; a moment later the ink goes back and it lifts. */
  const seal = useCallback(() => {
    const c = canvas.current;
    if (!c || !count()) return;
    setSigned(true);
    blip({ f: 150, to: 62, d: 0.06, g: 0.06, at: 0.13 });
    blip({ f: 900, d: 0.03, g: 0.03, noise: true, at: 0.13 });
    try {
      cb.current?.(c.toDataURL("image/png"));
    } catch {
      /* a tainted canvas cannot be exported; the signature is still on screen */
    }
    // demo reset: clear so the next visitor can try
    clearTimeout(timers.current.reset);
    timers.current.reset = window.setTimeout(() => {
      setSigned(false);
      retract();
    }, 1800);
  }, [blip, retract]);

  const clear = () => {
    clearTimeout(timers.current.seal);
    clearTimeout(timers.current.reset);
    setSigned(false);
    if (count()) {
      blip({ f: 2400, d: 0.05, g: 0.02, noise: true });
      retract();
    }
  };

  const at = (e: ReactPointerEvent<HTMLCanvasElement>, ev: { clientX: number; clientY: number } = e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const k = pen.current.w / (r.width || 1); // the gallery may scale the stage
    return { x: (ev.clientX - r.left) * k, y: (ev.clientY - r.top) * k };
  };
  const down = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 || signed) return;
    const p = pen.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    clearTimeout(timers.current.seal);
    if (p.auto || p.raf) {
      stop();
      p.strokes = [];
      p.auto = false;
    }
    p.shown = Infinity;
    const { x, y } = at(e);
    p.down = true;
    p.lastT = e.timeStamp;
    p.lastX = x;
    p.lastY = y;
    p.lw = weight * 0.8;
    p.travel = 0;
    p.strokes.push([{ x, y, w: p.lw }]);
    setHasInk(true);
    draw();
  };
  const move = (e: ReactPointerEvent<HTMLCanvasElement>) => {
    const p = pen.current;
    if (!p.down) return;
    const stroke = p.strokes[p.strokes.length - 1];
    const native = e.nativeEvent;
    // every sample the browser collected, so fast strokes stay smooth
    const samples = typeof native.getCoalescedEvents === "function" ? native.getCoalescedEvents() : [];
    const min = Math.max(0.7, weight * 0.24);
    for (const ev of samples.length ? samples : [native]) {
      const { x, y } = at(e, ev);
      const dist = Math.hypot(x - p.lastX, y - p.lastY);
      if (dist < 1.2) continue;
      const dt = Math.max(1, ev.timeStamp - p.lastT);
      // width falls as speed rises; a pen's own pressure wins when it has one
      let target = weight / (1 + (dist / dt) * 2.6);
      if (ev.pointerType === "pen" && ev.pressure > 0) target = min + (weight - min) * ev.pressure;
      p.lw = p.lw * 0.7 + Math.max(min, Math.min(weight, target)) * 0.3;
      stroke.push({ x, y, w: p.lw });
      p.travel += dist;
      p.lastT = ev.timeStamp;
      p.lastX = x;
      p.lastY = y;
    }
    if (p.travel > 26) {
      p.travel = 0;
      blip({ f: 3200, d: 0.014, g: 0.008, noise: true });
    }
    draw();
  };
  const up = () => {
    const p = pen.current;
    if (!p.down) return;
    p.down = false;
    // a second of rest and it counts as signed (more strokes restart the wait)
    clearTimeout(timers.current.seal);
    timers.current.seal = window.setTimeout(seal, 1000);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (signed) return;
      clearTimeout(timers.current.seal);
      pen.current.auto = false;
      setHasInk(true);
      write(() => {
        timers.current.seal = window.setTimeout(seal, 350);
      });
    } else if (e.key === "Backspace" || e.key === "Escape") {
      e.preventDefault();
      clear();
    }
  };

  return (
    <div
      className="sg-root"
      ref={root}
      style={{ "--sg-ink": ink, "--sg-stamp": stamp } as CSSProperties}
      data-signed={signed || undefined}
      data-ink={hasInk || undefined}
    >
      <style>{css}</style>
      <div
        className="sg-pad"
        tabIndex={0}
        role="group"
        aria-label={`Signature of ${signer}. Draw it, or press Enter to sign with the saved signature.`}
        onKeyDown={onKey}
      >
        <canvas ref={canvas} className="sg-canvas" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
        <span className="sg-x" aria-hidden>
          <svg width="12" height="12" viewBox="0 0 12 12">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        <span className="sg-line" aria-hidden />
        <span className="sg-stamp" role="status">
          {signed && (
            <span className="sg-seal">
              <svg width="13" height="13" viewBox="0 0 14 14" aria-hidden>
                <path d="M2.6 7.4 5.7 10.4 11.4 3.9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Signed
            </span>
          )}
        </span>
      </div>
      <div className="sg-foot">
        <span className="sg-name">{signer}</span>
        <span className="sg-hint" aria-hidden>
          Sign here
        </span>
        <button type="button" className="sg-clear" tabIndex={hasInk && !signed ? 0 : -1} onClick={clear}>
          Clear
        </button>
      </div>
    </div>
  );
}

const css = `
.sg-root {
  --sg-spring: cubic-bezier(.3, 1.5, .45, 1);
  width: min(100%, 348px);
  font-family: inherit;
  color: #17181a;
  -webkit-font-smoothing: antialiased;
  text-align: left;
}
.sg-pad { position: relative; height: ${PAD_H}px; border-radius: 12px; outline: 0; }
.sg-pad:focus-visible { box-shadow: 0 0 0 2px rgba(23, 24, 26, 0.5); }
.sg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  touch-action: none;
  cursor: crosshair;
  z-index: 1;
}
.sg-line {
  position: absolute;
  left: 0;
  right: 0;
  top: ${LINE_Y}px;
  height: 1.5px;
  border-radius: 2px;
  background: rgba(23, 24, 26, 0.2);
}
.sg-x { position: absolute; left: 2px; top: ${LINE_Y - 22}px; color: #9a9a97; transition: opacity 200ms; }
.sg-root[data-ink] .sg-x { opacity: 0.45; }

/* the stamp: dropped from above, a little crooked, with a knock */
.sg-stamp { position: absolute; right: 6px; top: 14px; z-index: 2; pointer-events: none; }
.sg-seal {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  padding: 0 13px 0 11px;
  border: 2px solid var(--sg-stamp);
  border-radius: 9px;
  color: var(--sg-stamp);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  transform: rotate(-7deg);
  animation: sg-drop 520ms cubic-bezier(.2, 1.1, .3, 1) both;
}
.sg-root[data-signed] .sg-pad { animation: sg-knock 420ms cubic-bezier(.3, 1.6, .5, 1) 130ms; }

.sg-foot { position: relative; display: flex; align-items: center; height: 28px; margin-top: -30px; font-size: 13px; line-height: 16px; }
.sg-name { flex: 1; font-weight: 500; color: #5d5d5b; }
.sg-hint, .sg-clear { position: absolute; right: 0; top: 50%; translate: 0 -50%; }
.sg-hint { color: #9a9a97; transition: opacity 180ms, transform 420ms var(--sg-spring); }
.sg-root[data-ink] .sg-hint { opacity: 0; transform: translateY(6px); transition: opacity 100ms, transform 140ms; }
.sg-clear {
  z-index: 2;
  margin: 0;
  padding: 5px 10px;
  margin-right: -10px;
  border: 0;
  border-radius: 8px;
  background: none;
  font: inherit;
  font-weight: 500;
  color: #17181a;
  cursor: pointer;
  opacity: 0;
  transform: translateY(-6px);
  pointer-events: none;
  transition: opacity 100ms, transform 140ms, background 150ms;
}
.sg-root[data-ink]:not([data-signed]) .sg-clear { opacity: 1; transform: none; pointer-events: auto; transition: opacity 180ms 60ms, transform 420ms var(--sg-spring) 60ms, background 150ms; }
.sg-clear:hover { background: rgba(23, 24, 26, 0.07); }
.sg-clear:active { transform: scale(0.95); }
.sg-clear:focus-visible { outline: 2px solid #17181a; outline-offset: 1px; }

@keyframes sg-drop {
  0% { opacity: 0; transform: rotate(-16deg) scale(2); }
  42% { opacity: 1; transform: rotate(-5deg) scale(0.94); }
  70% { transform: rotate(-8deg) scale(1.03); }
  100% { opacity: 1; transform: rotate(-7deg) scale(1); }
}
@keyframes sg-knock { 0% { transform: translateY(0); } 30% { transform: translateY(3px); } 100% { transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .sg-seal, .sg-root[data-signed] .sg-pad { animation: none; }
  .sg-hint, .sg-clear { transition-duration: 1ms !important; transition-delay: 0ms !important; }
}
`;
