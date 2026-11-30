"use client";
// Construct Design · year-ring. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=year-ring

/**
 * YEAR RING
 *
 * A year of riding, scrubbed by the scroll. The ring is twelve arcs, one a
 * month, each as thick as the distance ridden in it, so the ring is the
 * chart. Scroll and the months fill in clockwise while the number in the
 * middle counts the distance up to that day; each month that closes gives a
 * small kick outward and the line under the number says what it added.
 * Scroll back and the year runs backwards.
 *
 * It owns its scroll: the block is a small scroll area (wheel, touch and keys
 * all work) and nothing listens to the page. Left alone it plays the year,
 * back and forth, and stops the moment a pointer, a finger or a key arrives.
 *
 * One file, React only. It fills its parent: give the parent a size.
 *
 *   <div style={{ height: 420 }}>
 *     <YearRing months={[212, 180, 264, 318, 402, 455, 498, 430, 366, 290, 204, 151]} unit="km" />
 *   </div>
 *
 * Props
 *   months    twelve numbers, January first (kilometres)        a rider's 2026
 *   year      the year in the corner                            2026
 *   label     the small name, top left                          "Tempo"
 *   accent    the filled arcs                                    "#17181a"
 *   unit      "km" | "mi" (the numbers are converted)           "km"
 *   autoplay  play the year while nobody is there               true
 *   onMonth   called with the month (0–11) the scroll is in
 *   sound     a soft tick as each month closes, rising through the year (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: focus it, then ↑/↓ (a tenth), Space/PageDown (half), Home/End.
 * Reduced motion: no autoplay, no lag, no kick; the ring still follows your scroll.
 */

import { useCallback, useEffect, useMemo, useRef, type CSSProperties } from "react";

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

/* ----------------------------------------------------------- scroll drive
   The block owns a small scroll area, and everything in it is drawn from how
   far that area is scrolled (0 → 1). This hook reads the position once a
   frame and hands it to `frame`. While nobody is there it scrolls the area
   itself, slowly, back and forth, so the block shows what it does; a pointer,
   a wheel, a finger or a key stops that at once, and it starts again 1.8s
   after they leave. With `stops` it also settles on a stop when a scroll
   ends (the next one in the direction you were going, once you are a fifth
   of the way there), and the arrow keys walk from stop to stop.
   No window listeners: it only ever looks at its own two elements. */
type Frame = { p: number; dt: number; user: boolean; reduced: boolean };
type Drive = { auto: boolean; stops?: number; leg?: number; hold?: number; frame: (f: Frame) => void };
function useScrollDrive({ auto, stops = 0, leg = 5200, hold = 900, frame }: Drive) {
  const root = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const cb = useRef(frame);
  cb.current = frame;
  const go = useRef<(top: number) => void>(() => {});

  useEffect(() => {
    const el = root.current;
    const sc = scroller.current;
    if (!el || !sc) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const n = Math.max(2, stops); // the demo walks these; with no stops, just the two ends
    let visible = typeof IntersectionObserver === "undefined";
    let hover = false;
    let focus = false;
    let touching = false;
    let lastUser = -1e9; //   the last time a person moved it
    let person = false; //    a person has the scroll (until the demo takes it back)
    let glide: number | null = null; // a position we are easing to (a stop, a key press)
    let gy = 0;
    let mine = -10; //        the last position we set ourselves
    let rest = 0; //          the stop it last rested on
    let demo: { from: number; to: number; t: number; dur: number; wait: number; i: number; dir: number } | null = null;
    let raf = 0;
    let last = performance.now();
    const max = () => Math.max(1, sc.scrollHeight - sc.clientHeight);
    const put = (y: number) => {
      sc.scrollTop = y;
      mine = sc.scrollTop;
    };
    const take = () => {
      lastUser = performance.now();
      if (!person && stops > 1) rest = Math.round((sc.scrollTop / max()) * (stops - 1));
      person = true;
      demo = null;
    };
    go.current = (top) => {
      take();
      gy = sc.scrollTop;
      glide = Math.min(max(), Math.max(0, top));
      if (stops > 1) rest = Math.round((glide / max()) * (stops - 1));
    };

    const onWheel = () => {
      take();
      glide = null;
    };
    const onTouchStart = () => {
      touching = true;
      take();
      glide = null;
    };
    const onTouchEnd = () => {
      touching = false;
      lastUser = performance.now();
    };
    const onScroll = () => {
      if (person && Math.abs(sc.scrollTop - mine) > 1.5) lastUser = performance.now();
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hover = true;
      take();
    };
    const onLeave = () => {
      hover = false;
      lastUser = performance.now();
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
      take();
    };
    const onFocusOut = () => {
      focus = false;
      lastUser = performance.now();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.target !== sc && (e.key === " " || e.key === "Enter")) return; // a button inside keeps its keys
      const m = max();
      const y = glide ?? sc.scrollTop;
      const fwd = e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && !e.shiftKey);
      const back = e.key === "ArrowUp" || e.key === "ArrowLeft" || e.key === "PageUp" || (e.key === " " && e.shiftKey);
      let to: number | null = null;
      if (e.key === "Home") to = 0;
      else if (e.key === "End") to = m;
      else if (fwd || back) {
        const d = fwd ? 1 : -1;
        if (stops > 1) to = ((Math.min(stops - 1, Math.max(0, Math.round((y / m) * (stops - 1)) + d))) / (stops - 1)) * m;
        else to = y + d * m * (e.key.length > 1 && !e.key.startsWith("Arrow") ? 0.5 : e.key === " " ? 0.5 : 0.1);
      }
      if (to === null) return;
      e.preventDefault();
      go.current(to);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible) return;
      const m = max();
      const reduced = mq.matches;
      const idle = !hover && !focus && !touching && now - lastUser > 1800;
      if (auto && !reduced && idle) {
        if (!demo) {
          // take over from wherever it was left
          person = false;
          glide = null;
          const y = sc.scrollTop;
          const dir = y >= m - 2 ? -1 : 1;
          const i = dir === 1 ? Math.min(n - 1, Math.floor((y / m) * (n - 1) + 0.02) + 1) : n - 2;
          const to = (i / (n - 1)) * m;
          demo = { from: y, to, t: 0, wait: 0.4, i, dir, dur: Math.max(0.4, ((leg / 1000) * Math.abs(to - y)) / (m / (n - 1))) };
        }
        const d = demo;
        if (d.wait > 0) d.wait -= dt;
        else {
          d.t = Math.min(1, d.t + dt / d.dur);
          put(d.from + (d.to - d.from) * (0.5 - 0.5 * Math.cos(Math.PI * d.t)));
          if (d.t >= 1) {
            const dir = d.i + d.dir > n - 1 || d.i + d.dir < 0 ? -d.dir : d.dir;
            const i = d.i + dir;
            demo = { from: d.to, to: (i / (n - 1)) * m, t: 0, dur: leg / 1000, wait: hold / 1000, i, dir };
          }
        }
      } else {
        demo = null;
        if (glide !== null) {
          gy += (glide - gy) * (1 - Math.exp(-dt * 13));
          if (Math.abs(glide - gy) < 0.6) {
            gy = glide;
            glide = null;
          }
          put(gy);
        } else if (stops > 1 && person && !touching && now - lastUser > 150) {
          const at = (sc.scrollTop / m) * (stops - 1);
          if (at > rest + 0.2) rest = Math.max(rest + 1, Math.round(at));
          else if (at < rest - 0.2) rest = Math.min(rest - 1, Math.round(at));
          rest = Math.min(stops - 1, Math.max(0, rest));
          const near = (rest / (stops - 1)) * m;
          if (Math.abs(near - sc.scrollTop) > 1) {
            gy = sc.scrollTop;
            glide = near;
          }
        }
      }
      cb.current({ p: Math.min(1, Math.max(0, sc.scrollTop / m)), dt, user: person, reduced });
    };

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting), { threshold: 0.15 });
      io.observe(el);
    }
    sc.addEventListener("wheel", onWheel, { passive: true });
    sc.addEventListener("touchstart", onTouchStart, { passive: true });
    sc.addEventListener("touchend", onTouchEnd, { passive: true });
    sc.addEventListener("touchcancel", onTouchEnd, { passive: true });
    sc.addEventListener("scroll", onScroll, { passive: true });
    sc.addEventListener("keydown", onKey);
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      sc.removeEventListener("wheel", onWheel);
      sc.removeEventListener("touchstart", onTouchStart);
      sc.removeEventListener("touchend", onTouchEnd);
      sc.removeEventListener("touchcancel", onTouchEnd);
      sc.removeEventListener("scroll", onScroll);
      sc.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, [auto, stops, leg, hold]);

  return { root, scroller, go };
}

/** A spring, stepped in small slices so a slow frame can't blow it up. */
type Spring = { x: number; v: number };
function spring(s: Spring, to: number, dt: number, k: number, c: number) {
  const steps = Math.max(1, Math.ceil(dt / 0.008));
  const h = dt / steps;
  for (let i = 0; i < steps; i++) {
    s.v += (-k * (s.x - to) - c * s.v) * h;
    s.x += s.v * h;
  }
}
const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

type Props = {
  months?: number[];
  year?: number;
  label?: string;
  accent?: string;
  unit?: "km" | "mi";
  autoplay?: boolean;
  onMonth?: (month: number) => void;
  sound?: boolean;
};

const MONTHS = [212, 180, 264, 318, 402, 455, 498, 430, 366, 290, 204, 151];
const NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const R = 80; // the ring's radius, in a 240-wide drawing
const GAP = 2.4; // degrees left open on each side of an arc

const pt = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [Math.round(Math.cos(a) * r * 100) / 100, Math.round(Math.sin(a) * r * 100) / 100];
};
const arc = (i: number) => {
  const [x0, y0] = pt(i * 30 + GAP, R);
  const [x1, y1] = pt((i + 1) * 30 - GAP, R);
  return `M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}`;
};

export default function YearRing({
  months = MONTHS,
  year = 2026,
  label = "Tempo",
  accent = "#17181a",
  unit = "km",
  autoplay = true,
  onMonth,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const data = useMemo(() => {
    const k = unit === "mi" ? 0.621371 : 1;
    const v = Array.from({ length: 12 }, (_, i) => Math.round((months[i] ?? 0) * k));
    const peak = Math.max(1, ...v);
    return { v, widths: v.map((n) => Math.round((4.5 + 12.5 * (n / peak)) * 10) / 10) };
  }, [months, unit]);

  const fills = useRef<(SVGPathElement | null)[]>([]);
  const num = useRef<HTMLSpanElement>(null);
  const sub = useRef<HTMLSpanElement>(null);
  const knob = useRef<SVGGElement>(null);
  const st = useRef({ x: 0, v: 0, shown: -1, f: [] as number[], pop: new Array<number>(12).fill(0), month: -1, text: "", data });
  if (st.current.data !== data) {
    st.current.data = data;
    st.current.shown = -1; // new numbers: paint again
    st.current.month = -1;
  }

  const { root, scroller } = useScrollDrive({
    auto: autoplay,
    leg: 7600,
    hold: 1300,
    frame: ({ p, dt, user, reduced }) => {
      const s = st.current;
      const to = p * 12;
      if (reduced) {
        s.x = to;
        s.v = 0;
      } else spring(s, to, dt, 110, 15.5);
      let popping = false;
      for (let i = 0; i < 12; i++) {
        if (s.pop[i] > 0.002) {
          s.pop[i] *= Math.exp(-dt * 6.5);
          popping = true;
          const el = fills.current[i];
          if (el) el.style.transform = s.pop[i] > 0.002 ? `scale(${(1 + s.pop[i] * 0.055).toFixed(4)})` : "";
        }
      }
      if (Math.abs(s.x - s.shown) < 0.0004 && !popping) return;
      s.shown = s.x;
      const x = clamp(s.x, 0, 12);
      let total = 0;
      for (let i = 0; i < 12; i++) {
        const f = Math.round(clamp(x - i) * 500) / 500;
        total += data.v[i] * f;
        if (f === s.f[i]) continue;
        // a month has just closed: kick it outward, tick
        if (f >= 1 && s.f[i] !== undefined && s.f[i] < 1 && !reduced) {
          s.pop[i] = 1;
          if (user) blip({ f: 700 + i * 55, to: 900 + i * 55, d: 0.034, g: 0.034, type: "triangle" });
        }
        s.f[i] = f;
        fills.current[i]?.setAttribute("stroke-dasharray", `${f} 1`);
      }
      const text = Math.round(total).toLocaleString("en-US");
      if (text !== s.text) {
        s.text = text;
        if (num.current) num.current.textContent = text;
      }
      if (knob.current) knob.current.style.transform = `rotate(${(clamp(s.x, 0, 12) * 30).toFixed(2)}deg)`;
      const month = Math.min(11, Math.floor(clamp(p * 12, 0, 11.999)));
      if (month !== s.month) {
        s.month = month;
        if (sub.current) sub.current.textContent = `${NAMES[month]} · +${data.v[month]} ${unit}`;
        root.current?.style.setProperty("--m", String(month));
        if (user) onMonth?.(month);
      }
      root.current?.style.setProperty("--p", clamp(p).toFixed(3));
    },
  });

  const all = data.v.reduce((a, b) => a + b, 0);

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="yrr" style={{ "--yrr-accent": accent } as CSSProperties}>
        <div
          ref={scroller}
          className="yrr-scroll"
          tabIndex={0}
          role="group"
          aria-label={`${label}, ${year}: ${all.toLocaleString("en-US")} ${unit} ridden. Scroll to go through the year month by month.`}
        >
          <div className="yrr-pin">
            <span className="yrr-corner yrr-tl">
              <b>{label}</b>
              <span>Year in review</span>
            </span>
            <span className="yrr-corner yrr-tr">{year}</span>
            <span className="yrr-corner yrr-bl" aria-hidden>
              Scroll
              <svg width="10" height="12" viewBox="0 0 10 12">
                <path d="M5 1v9M1.5 6.8 5 10.3l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>

            <div className="yrr-dial">
              <svg viewBox="-106 -106 212 212" aria-hidden>
                {data.widths.map((w, i) => (
                  <path key={`t${i}`} className="yrr-track" d={arc(i)} strokeWidth={w} />
                ))}
                {data.widths.map((w, i) => (
                  <path
                    key={`f${i}`}
                    ref={(el) => {
                      fills.current[i] = el;
                    }}
                    className="yrr-fill"
                    d={arc(i)}
                    strokeWidth={w}
                    pathLength={1}
                    strokeDasharray="0 1"
                  />
                ))}
                {NAMES.map((m, i) => {
                  const [x, y] = pt(i * 30 + 15, R + 18);
                  return (
                    <text key={m} className="yrr-letter" x={x} y={y} data-i={i}>
                      {m[0]}
                    </text>
                  );
                })}
                <g ref={knob} className="yrr-knob">
                  <circle cx="0" cy={-R} r="4.6" />
                </g>
              </svg>
              <div className="yrr-mid" aria-hidden>
                <span className="yrr-num">
                  <span ref={num}>0</span>
                  <i>{unit}</i>
                </span>
                <span ref={sub} className="yrr-sub">
                  {NAMES[0]} · +{data.v[0]} {unit}
                </span>
              </div>
            </div>
          </div>
          <div className="yrr-run" aria-hidden />
        </div>
      </div>
    </>
  );
}

const css = `
.yrr {
  --yrr-accent: #17181a;
  --p: 0; --m: 0;
  position: relative;
  box-sizing: border-box;
  width: 100%; height: 100%;
  min-width: 280px; min-height: 300px;
  container-type: size;
  color: #17181a;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.yrr *, .yrr *::before, .yrr *::after { box-sizing: border-box; }
.yrr svg { display: block; flex: none; }

/* the scroll area: the ring is pinned, the empty run below it is the travel */
.yrr-scroll {
  position: absolute; inset: 0;
  overflow-x: hidden; overflow-y: auto;
  scrollbar-width: none;
  outline: none;
}
.yrr-scroll::-webkit-scrollbar { display: none; }
.yrr-scroll:focus-visible { box-shadow: inset 0 0 0 2px #17181a; border-radius: 14px; }
.yrr-pin { position: sticky; top: 0; height: 100%; display: grid; place-items: center; overflow: hidden; }
.yrr-run { height: 320%; }

.yrr-corner {
  position: absolute;
  display: inline-flex; align-items: center; gap: 7px;
  font-size: 12.5px; line-height: 1; color: #737270;
}
.yrr-corner b { font-weight: 500; color: #17181a; }
.yrr-tl { left: clamp(22px, 6cqw, 40px); top: clamp(18px, 5.6cqh, 34px); }
.yrr-tr { right: clamp(22px, 6cqw, 40px); top: clamp(18px, 5.6cqh, 34px); font: 500 11.5px/1 ui-monospace, "SF Mono", Menlo, monospace; color: #17181a; }
.yrr-bl { left: clamp(22px, 6cqw, 40px); bottom: clamp(18px, 5.6cqh, 34px); gap: 5px; font-size: 11.5px; opacity: calc(1 - var(--p) * 7); }
.yrr-bl svg { animation: yrr-nudge 1.6s cubic-bezier(.5, 0, .3, 1) infinite; }
@keyframes yrr-nudge { 0%, 100% { transform: translateY(-1.5px); } 50% { transform: translateY(1.5px); } }

.yrr-dial { position: relative; width: min(90cqh, 70cqw); aspect-ratio: 1; }
.yrr-dial svg { width: 100%; height: 100%; overflow: visible; }
/* twelve arcs; each one's thickness is that month's distance */
.yrr-track { fill: none; stroke: #e2e2e0; }
.yrr-fill { fill: none; stroke: var(--yrr-accent); transform-origin: 0 0; }
.yrr-letter {
  font: 500 7.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  text-anchor: middle; dominant-baseline: central;
  fill: #b4b3b0;
}
.yrr-knob { transform-origin: 0 0; }
.yrr-knob circle { fill: #fff; stroke: #17181a; stroke-width: 2.2; }

.yrr-mid {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  gap: clamp(5px, 1.8cqh, 10px);
  padding-top: 1cqh;
  text-align: center;
}
.yrr-num {
  position: relative;
  font-size: clamp(34px, min(14.5cqh, 11cqw), 80px);
  line-height: .9; font-weight: 500; letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
}
/* the unit hangs off the number, so the number itself stays dead centre */
.yrr-num i { position: absolute; left: 100%; bottom: .08em; margin-left: .35em; font-style: normal; font-size: .28em; line-height: 1; letter-spacing: -0.01em; color: #737270; }
.yrr-sub {
  font-size: clamp(11.5px, 3.3cqh, 14.5px); line-height: 1;
  color: #737270;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .yrr-bl svg { animation: none; }
}
`;
