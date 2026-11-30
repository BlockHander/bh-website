"use client";
// Construct Design · slide-counter. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=slide-counter

/**
 * SLIDE COUNTER
 *
 * The quiet progress line that sits under a slider: the current slide on the
 * left ("02"), the total on the right ("09"), a hairline between, and a short
 * bright thumb riding on it. When the slide changes the digits roll like an
 * odometer (the tens a beat after the units) and the thumb travels like a
 * caterpillar: its front edge leaps ahead, the back edge catches up, so it
 * stretches as it goes and lands with a small overshoot.
 *
 * Press or drag along the line to scrub (it snaps to each slide and ticks as
 * it passes them); arrow keys step, Home and End jump. Left alone it steps
 * through the slides by itself.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SlideCounter total={9} />
 *   <SlideCounter total={6} value={i} onChange={setI} autoplay={false} />
 *
 * Props
 *   total         how many slides                                9
 *   value         the current slide, 0-based (controlled)         —
 *   defaultValue  the first slide when uncontrolled               1
 *   onChange      called with the new 0-based slide
 *   loop          next on the last slide goes back to the first   true
 *   tone          the thumb colour                                "#ffffff"
 *   autoplay      steps by itself while nobody is on it; set
 *                 false when it follows a real slider              true
 *   interval      ms between its own steps                        2400
 *   sound         a tiny tick on every change you make            true
 *   arrows        the two round previous / next buttons           true
 *
 * Keyboard: the line is a slider (role="slider"): ← ↓ previous, → ↑ next,
 * Home/End; the two buttons are ordinary buttons.
 * Reduced motion: the digits and the thumb change without travelling.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";

type Props = {
  total?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  loop?: boolean;
  tone?: string;
  autoplay?: boolean;
  interval?: number;
  sound?: boolean;
  arrows?: boolean;
};

function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 3000) => {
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
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.025);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.028, t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
        o.connect(amp).connect(a.destination);
        o.start(t);
        o.stop(t + 0.04);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/* Two odometer wheels: each is a column 0–9 moved to its digit. */
function Odometer({ value }: { value: number }) {
  const s = String(Math.max(0, Math.min(99, value))).padStart(2, "0");
  return (
    <span className="slc-odo" aria-hidden="true">
      {s.split("").map((d, i) => (
        <span key={i} className="slc-wheel">
          <span className="slc-col" style={{ transform: `translateY(${-Number(d) * 10}%)`, transitionDelay: i === 0 ? "70ms" : "0ms" }}>
            {DIGITS.map((g) => (
              <span key={g}>{g}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

const css = `
.slc {
  position: relative; width: clamp(260px, 76%, 460px); padding: 6px 0;
  display: flex; align-items: flex-end; gap: 18px;
  font-family: inherit; color: #fff; user-select: none;
  --slc-tone: #fff;
}
.slc-main { flex: 1; min-width: 0; }
.slc-btns { display: flex; gap: 6px; flex: none; transform: translateY(13px); }
.slc-btn {
  appearance: none; border: 0; cursor: pointer; display: grid; place-items: center;
  width: 30px; height: 30px; border-radius: 999px; color: #fff;
  background: rgba(10,0,0,.16); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1);
  transition: background .2s ease, transform .16s ease;
}
.slc-btn svg { width: 14px; height: 14px; }
.slc-btn:hover { background: rgba(255,255,255,.14); }
.slc-btn:active { transform: scale(.92); }
.slc-btn:disabled { opacity: .35; cursor: default; }
.slc-btn:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.slc-nums {
  display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 11px;
  font: 400 12.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .06em; font-variant-numeric: tabular-nums;
}
.slc-tot { color: rgba(255,255,255,.62); }
.slc-odo { display: inline-flex; }
.slc-wheel { display: inline-block; height: 1em; overflow: hidden; }
.slc-col { display: flex; flex-direction: column; transition: transform .62s cubic-bezier(.3,1.35,.5,1); }
.slc-col > span { display: block; height: 1em; line-height: 1em; }
.slc-hit { position: relative; height: 22px; margin: -10px 0; cursor: pointer; outline: none; touch-action: none; }
.slc-track { position: absolute; left: 0; right: 0; top: 10.5px; height: 1px; background: rgba(255,255,255,.3); }
.slc-ticks { position: absolute; inset: -3px 0; display: flex; opacity: 0; transition: opacity .25s ease; pointer-events: none; }
.slc-ticks i { flex: 1; border-right: 1px solid rgba(255,255,255,.32); }
.slc-ticks i:last-child { border-right: 0; }
.slc-hit:hover .slc-ticks, .slc-hit:focus-visible .slc-ticks, .slc[data-drag] .slc-ticks { opacity: 1; }
.slc-thumb {
  position: absolute; top: -.5px; height: 2px; border-radius: 2px; background: var(--slc-tone);
  left: calc(var(--l) / var(--n) * 100%); width: calc((var(--r) - var(--l)) / var(--n) * 100%);
  box-shadow: 0 0 10px color-mix(in srgb, var(--slc-tone) 45%, transparent);
}
.slc[data-drag] .slc-thumb { height: 3px; top: -1px; }
.slc-hit:focus-visible { outline: 2px solid rgba(255,255,255,.85); outline-offset: 4px; border-radius: 4px; }

@media (prefers-reduced-motion: reduce) {
  .slc-col { transition: none; }
}
`;

export default function SlideCounter({
  total = 9,
  value,
  defaultValue = 1,
  onChange,
  loop = true,
  tone = "#ffffff",
  autoplay = true,
  interval = 2400,
  sound = true,
  arrows = true,
}: Props) {
  const n = Math.max(2, Math.min(99, Math.round(total)));
  const [inner, setInner] = useState(() => Math.max(0, Math.min(n - 1, defaultValue)));
  const cur = value === undefined ? Math.max(0, Math.min(n - 1, inner)) : Math.max(0, Math.min(n - 1, value));
  const tick = useTick(sound);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const thumbRef = useRef<HTMLSpanElement | null>(null);
  const hitRef = useRef<HTMLDivElement | null>(null);
  const [drag, setDrag] = useState(false);
  const curRef = useRef(cur);
  curRef.current = cur;
  const edges = useRef({ l: cur, r: cur + 1, lv: 0, rv: 0, dir: 1 });
  const raf = useRef(0);
  const reduced = useRef(false);
  const visible = useRef(true);
  const lastTouch = useRef(-1e9);
  const dragging = useRef(false);
  /* the thumb's edges are written by the spring; React only paints the first frame */
  const first = useRef({ "--l": cur, "--r": cur + 1 });

  const set = useCallback(
    (next: number, user: boolean) => {
      let v = next;
      if (loop) v = ((v % n) + n) % n;
      else v = Math.max(0, Math.min(n - 1, v));
      if (v === curRef.current) return;
      if (user) {
        lastTouch.current = performance.now();
        tick(2600 + (v % 4) * 160);
      }
      if (value === undefined) setInner(v);
      onChange?.(v);
    },
    [loop, n, tick, value, onChange],
  );

  /* the caterpillar: two edge springs, the front one stiffer than the back */
  const loop$ = useCallback(() => {
    raf.current = 0;
    const e = edges.current;
    const t = curRef.current;
    const dt = 1 / 60;
    if (reduced.current) {
      e.l = t;
      e.r = t + 1;
      e.lv = e.rv = 0;
    } else {
      const front = 420, back = 150;
      const kl = e.dir < 0 ? front : back;
      const kr = e.dir > 0 ? front : back;
      e.lv += (kl * (t - e.l) - 2 * Math.sqrt(kl) * 0.72 * e.lv) * dt;
      e.rv += (kr * (t + 1 - e.r) - 2 * Math.sqrt(kr) * 0.72 * e.rv) * dt;
      e.l += e.lv * dt;
      e.r += e.rv * dt;
      if (e.r - e.l < 0.35) {
        const m = (e.l + e.r) / 2;
        e.l = m - 0.175;
        e.r = m + 0.175;
      }
    }
    const el = thumbRef.current;
    if (el) {
      el.style.setProperty("--l", String(r3(e.l)));
      el.style.setProperty("--r", String(r3(e.r)));
    }
    const done = Math.abs(e.l - t) < 0.001 && Math.abs(e.r - t - 1) < 0.001 && Math.abs(e.lv) < 0.001 && Math.abs(e.rv) < 0.001;
    if (done) {
      e.l = t;
      e.r = t + 1;
      e.lv = e.rv = 0;
      if (el) {
        el.style.setProperty("--l", String(t));
        el.style.setProperty("--r", String(t + 1));
      }
    } else if (visible.current) raf.current = requestAnimationFrame(loop$);
  }, []);

  const prevCur = useRef(cur);
  useEffect(() => {
    if (prevCur.current !== cur) {
      edges.current.dir = cur > prevCur.current ? 1 : -1;
      prevCur.current = cur;
    }
    if (!raf.current) raf.current = requestAnimationFrame(loop$);
  }, [cur, loop$]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const s = () => {
      reduced.current = mq.matches;
    };
    s();
    mq.addEventListener("change", s);
    let io: IntersectionObserver | null = null;
    if (rootRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([en]) => {
        visible.current = en.isIntersecting;
        if (en.isIntersecting && !raf.current) raf.current = requestAnimationFrame(loop$);
      });
      io.observe(rootRef.current);
    }
    return () => {
      mq.removeEventListener("change", s);
      io?.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [loop$]);

  /* self-play (remove `autoplay` when it follows a real slider) */
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      if (reduced.current || !visible.current || document.hidden || dragging.current) return;
      if (performance.now() - lastTouch.current < 6000) return;
      set(curRef.current + 1, false);
    }, Math.max(900, interval));
    return () => window.clearInterval(id);
  }, [autoplay, interval, set]);

  const at = (clientX: number) => {
    const el = hitRef.current;
    if (!el) return curRef.current;
    const b = el.getBoundingClientRect();
    return Math.max(0, Math.min(n - 1, Math.floor(((clientX - b.left) / Math.max(1, b.width)) * n)));
  };
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragging.current = true;
    setDrag(true);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* fine */
    }
    set(at(e.clientX), true);
    lastTouch.current = performance.now();
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    set(at(e.clientX), true);
  };
  const onUp = () => {
    dragging.current = false;
    setDrag(false);
    lastTouch.current = performance.now();
  };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    let t: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") t = curRef.current + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") t = curRef.current - 1;
    else if (e.key === "Home") t = 0;
    else if (e.key === "End") t = n - 1;
    if (t === null) return;
    e.preventDefault();
    set(t, true);
  };

  return (
    <div ref={rootRef} className="slc" data-drag={drag ? "" : undefined} style={{ "--slc-tone": tone } as CSSProperties}>
      <style>{css}</style>
      <div className="slc-main">
        <div className="slc-nums">
          <Odometer value={cur + 1} />
          <span className="slc-tot">{String(n).padStart(2, "0")}</span>
        </div>
        <div
          ref={hitRef}
          className="slc-hit"
          role="slider"
          tabIndex={0}
          aria-label="Slide"
          aria-valuemin={1}
          aria-valuemax={n}
          aria-valuenow={cur + 1}
          aria-valuetext={`Slide ${cur + 1} of ${n}`}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <div className="slc-track">
            <span className="slc-ticks" aria-hidden="true">
              {Array.from({ length: n }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            <span ref={thumbRef} className="slc-thumb" style={{ ...first.current, "--n": n } as CSSProperties} />
          </div>
        </div>
      </div>
      {arrows ? (
        <div className="slc-btns">
          <button type="button" className="slc-btn" aria-label="Previous slide" disabled={!loop && cur === 0} onClick={() => set(curRef.current - 1, true)}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3.5 5.5 8l4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button type="button" className="slc-btn" aria-label="Next slide" disabled={!loop && cur === n - 1} onClick={() => set(curRef.current + 1, true)}>
            <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5 10.5 8 6 12.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
        </div>
      ) : null}
    </div>
  );
}
