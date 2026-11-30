"use client";
// Construct Design · side-reel. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=side-reel

/**
 * SIDE REEL
 *
 * You scroll down; the reel runs sideways. Six posters of tonight's night
 * trains sit on a rail, and the scroll pulls the rail across with weight: it
 * lags a touch, then catches up and overshoots, and while it moves the
 * posters lean into the direction of travel, the way a strap swings on a
 * train. Inside each poster the sun and the hills slide at their own speeds,
 * so the picture has depth. When a scroll ends between two posters the reel
 * settles on the nearer one.
 *
 * It owns its scroll: the block is a small scroll area (wheel, touch and keys
 * all work) and nothing listens to the page. Left alone it rides itself, back
 * and forth, and stops the moment a pointer, a finger or a key arrives.
 *
 * One file, React only. It fills its parent: give the parent a size.
 *
 *   <div style={{ height: 420 }}>
 *     <SideReel accent="#ffd23f" onPick={(i) => open(routes[i])} />
 *   </div>
 *
 * Props
 *   routes    the posters: { from, to, dep, arr, price, sky, low, land, sun }[]   six night trains
 *   label     the small name, top left                          "Sleeper"
 *   note      the grey words beside it                          "Leaving tonight"
 *   accent    the marker on the rail and the price              "#ffd23f"
 *   lean      how far the posters lean at full speed, degrees   8
 *   reverse   run the reel the other way                        false
 *   autoplay  ride itself while nobody is there                 true
 *   onPick    called with the index of the poster in the middle
 *   sound     a soft tick as each poster passes the middle (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: focus it, then ↑/↓ or ←/→ walk poster by poster, Home/End the ends.
 * Reduced motion: no autoplay, no lag or lean; the reel still follows your scroll.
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

type Route = { from: string; to: string; dep: string; arr: string; price: number; sky: string; low: string; land: string; sun: string };
type Props = {
  routes?: Route[];
  label?: string;
  note?: string;
  accent?: string;
  lean?: number;
  reverse?: boolean;
  autoplay?: boolean;
  onPick?: (index: number) => void;
  sound?: boolean;
};

const ROUTES: Route[] = [
  { from: "Lisbon", to: "Madrid", dep: "21:34", arr: "08:10", price: 49, sky: "#f2603c", low: "#ffc98f", land: "#3a1830", sun: "#fff1cf" },
  { from: "Paris", to: "Vienna", dep: "19:58", arr: "10:02", price: 79, sky: "#1c2a66", low: "#e8798a", land: "#111838", sun: "#ffd9b8" },
  { from: "Berlin", to: "Stockholm", dep: "18:41", arr: "09:15", price: 69, sky: "#0b3344", low: "#62d2c4", land: "#062029", sun: "#ecfff7" },
  { from: "Zürich", to: "Zagreb", dep: "20:40", arr: "10:39", price: 59, sky: "#e9a92c", low: "#f8e9b2", land: "#54360f", sun: "#ffffff" },
  { from: "Brussels", to: "Prague", dep: "19:22", arr: "10:56", price: 64, sky: "#12402f", low: "#bcd97c", land: "#0a2219", sun: "#f6ffd9" },
  { from: "Milan", to: "Palermo", dep: "20:10", arr: "15:43", price: 89, sky: "#d4343a", low: "#ffb056", land: "#4d101f", sun: "#fff0d2" },
];

// where the sun hangs on each poster (% across, % down), so no two are the same picture
const SUNS = [
  [50, 40],
  [33, 33],
  [64, 44],
  [42, 30],
  [58, 37],
  [38, 43],
];

export default function SideReel({
  routes = ROUTES,
  label = "Sleeper",
  note = "Leaving tonight",
  accent = "#ffd23f",
  lean = 8,
  reverse = false,
  autoplay = true,
  onPick,
  sound = true,
}: Props) {
  const blip = useBlip(sound);
  const n = routes.length;
  const cards = useRef<(HTMLElement | null)[]>([]);
  const st = useRef({ x: 0, v: 0, shown: -1, mid: 0, tilt: 0, rev: reverse });
  const [mid, setMid] = useState(0);
  /* a new lean is shown at once: the posters get a small push and swing with it */
  const shownLean = useRef(lean);
  useEffect(() => {
    if (shownLean.current === lean) return;
    shownLean.current = lean;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const s = st.current, way = s.x > (n - 1) / 2 ? -1 : 1;
    s.v += way * 2.5;
    s.tilt = way * lean; // at full lean at once, then it swings back as the push dies
  }, [lean, n]);

  const { root, scroller } = useScrollDrive({
    auto: autoplay,
    stops: n,
    leg: 1250,
    hold: 800,
    frame: ({ p, dt, user, reduced }) => {
      const s = st.current;
      const to = p * (n - 1);
      if (reduced) {
        s.x = to;
        s.v = 0;
      } else spring(s, to, dt, 150, 17);
      // the lean follows the speed, eased so it swings rather than snaps
      const want = reduced ? 0 : clamp(s.v / 5, -1, 1) * lean;
      s.tilt += (want - s.tilt) * (1 - Math.exp(-dt * 12));
      if (Math.abs(s.x - s.shown) < 0.0002 && Math.abs(s.tilt) < 0.01 && s.rev === reverse) return;
      s.shown = s.x;
      s.rev = reverse;
      const el = root.current;
      if (el) {
        el.style.setProperty("--x", s.x.toFixed(4));
        el.style.setProperty("--tilt", ((reverse ? 1 : -1) * s.tilt).toFixed(3));
      }
      for (let i = 0; i < n; i++) {
        const c = cards.current[i];
        if (!c) continue;
        const o = (i - s.x) * (reverse ? -1 : 1); // how many posters from the middle
        const far = Math.min(1.6, Math.abs(o));
        c.style.setProperty("--o", o.toFixed(4));
        c.style.setProperty("--s", (1 - far * 0.085).toFixed(4));
        c.style.setProperty("--dim", (Math.min(1, far) * 0.5).toFixed(3));
      }
      const now = clamp(Math.round(s.x), 0, n - 1);
      if (now !== s.mid) {
        if (user) blip({ f: 2100 + now * 60, noise: true, d: 0.02, g: 0.04 });
        s.mid = now;
        setMid(now);
        if (user) onPick?.(now);
      }
    },
  });

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="sdr" style={{ "--sdr-accent": accent, "--n": Math.max(1, n - 1), "--dir": reverse ? -1 : 1 } as CSSProperties}>
        <div ref={scroller} className="sdr-scroll" tabIndex={0} role="group" aria-label={`${label}: ${note}. ${n} trains, scroll to move along them.`}>
          <div className="sdr-pin">
            <div className="sdr-head">
              <span className="sdr-name">
                <b>{label}</b>
                <span>{note}</span>
              </span>
              <span className="sdr-count" aria-hidden>
                <span key={mid} className="sdr-count-n">
                  {String(mid + 1).padStart(2, "0")}
                </span>
                <i>/ {String(n).padStart(2, "0")}</i>
              </span>
            </div>

            <ol className="sdr-reel">
              {routes.map((r, i) => (
                <li
                  key={i}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  className="sdr-card"
                  aria-current={i === mid ? "true" : undefined}
                  style={
                    {
                      "--o": i,
                      "--s": 1 - Math.min(1.6, i) * 0.085,
                      "--dim": Math.min(1, i) * 0.5,
                      "--sky": r.sky,
                      "--low": r.low,
                      "--land": r.land,
                      "--sun": r.sun,
                      "--sx": SUNS[i % SUNS.length][0],
                      "--sy": SUNS[i % SUNS.length][1],
                    } as CSSProperties
                  }
                >
                  <span className="sdr-art" aria-hidden>
                    <i className="sdr-sun" />
                    <i className="sdr-hill" />
                    <i className="sdr-train" />
                    <i className="sdr-ground" />
                  </span>
                  <span className="sdr-time">
                    {r.dep}
                    <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden>
                      <path d="M0 4h10M7 1l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    {r.arr}
                  </span>
                  <span className="sdr-route">
                    <span>{r.from}</span>
                    <span>{r.to}</span>
                  </span>
                  <span className="sdr-price">from €{r.price}</span>
                </li>
              ))}
            </ol>

            <div className="sdr-rail" aria-hidden>
              <span className="sdr-ticks">
                {routes.map((_, i) => (
                  <i key={i} data-on={i === mid} />
                ))}
                <b className="sdr-mark" />
              </span>
              <span className="sdr-hint">
                Scroll
                <svg width="10" height="12" viewBox="0 0 10 12">
                  <path d="M5 1v9M1.5 6.8 5 10.3l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </div>
          <div className="sdr-run" style={{ height: `${(n - 1) * 62}%` }} aria-hidden />
        </div>
      </div>
    </>
  );
}

const css = `
.sdr {
  --sdr-accent: #ffd23f;
  --x: 0; --tilt: 0; --n: 5; --dir: 1;
  --pad: clamp(22px, 6cqw, 40px);
  position: relative;
  box-sizing: border-box;
  width: 100%; height: 100%;
  min-width: 280px; min-height: 300px;
  container-type: size;
  background: #101012;
  color: #f2f2f0;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.sdr *, .sdr *::before, .sdr *::after { box-sizing: border-box; }
.sdr svg { display: block; flex: none; }

/* the scroll area: the reel is pinned, the empty run below it is the travel */
.sdr-scroll {
  position: absolute; inset: 0;
  overflow-x: hidden; overflow-y: auto;
  scrollbar-width: none;
  outline: none;
}
.sdr-scroll::-webkit-scrollbar { display: none; }
.sdr-scroll:focus-visible { box-shadow: inset 0 0 0 2px var(--sdr-accent); border-radius: 14px; }
.sdr-pin { position: sticky; top: 0; height: 100%; overflow: hidden; }

.sdr-head, .sdr-rail {
  position: absolute; left: clamp(22px, 6cqw, 40px); right: clamp(22px, 6cqw, 40px);
  display: flex; align-items: center; justify-content: space-between;
  font-size: 12.5px; line-height: 1;
}
.sdr-head { top: clamp(16px, 5.4cqh, 32px); }
.sdr-name { display: flex; gap: 7px; color: #8a8a90; }
.sdr-name b { font-weight: 500; color: #f2f2f0; }
.sdr-count {
  display: inline-flex; gap: 4px; overflow: hidden;
  font: 500 11.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
}
.sdr-count i { font-style: normal; color: #6d6d73; }
.sdr-count-n { display: inline-block; animation: sdr-roll 360ms cubic-bezier(.3, 1.5, .5, 1); }
@keyframes sdr-roll { from { transform: translateY(90%); opacity: 0; } }

/* the reel. --h is a poster's height; every poster sits in the middle and is
   pushed --o posters to the side, so the scroll only has to move one number */
.sdr-reel {
  --h: 60cqh; --w: calc(var(--h) * .76); --gap: clamp(10px, 2.6cqw, 18px);
  /* the poster in the middle is not always in the middle: the reel starts
     against the left edge and ends against the right, so it is never half empty */
  --shift: calc((var(--x) / var(--n) - .5) * var(--dir) * (100cqw - var(--w) - 2 * var(--pad)));
  position: absolute; left: 0; right: 0; top: 50%;
  height: var(--h);
  margin: calc(var(--h) / -2 - 1cqh) 0 0; padding: 0; list-style: none;
  -webkit-mask: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%);
  mask: linear-gradient(90deg, transparent 0, #000 5%, #000 95%, transparent 100%);
}
.sdr-card {
  --o: 0; --s: 1; --dim: 0;
  position: absolute; left: 50%; top: 0;
  width: var(--w); height: var(--h);
  margin-left: calc(var(--w) / -2);
  border-radius: clamp(12px, 4cqh, 20px);
  overflow: hidden;
  background: linear-gradient(var(--sky), var(--low) 74%);
  color: #fff;
  transform-origin: 50% 100%;
  transform: translateX(calc(var(--shift) + var(--o) * (var(--w) + var(--gap)))) skewX(calc(var(--tilt) * 1deg)) scale(var(--s));
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / .08);
  will-change: transform;
}
.sdr-card::after {
  content: ""; position: absolute; inset: 0;
  background: #101012; opacity: var(--dim);
  pointer-events: none;
}

/* the picture: a low sun, a hill, a lit train, the dark ground. Each slides
   by its own share of --o, so the poster has depth as it crosses */
.sdr-art { position: absolute; inset: 0; }
.sdr-art i { position: absolute; display: block; }
.sdr-sun {
  left: calc(var(--sx, 50) * 1%); top: calc(var(--sy, 40) * 1%);
  width: 34%; aspect-ratio: 1; border-radius: 50%;
  margin: -17% 0 0 -17%;
  background: var(--sun);
  box-shadow: 0 0 0 calc(var(--h) * .05) color-mix(in srgb, var(--sun) 16%, transparent), 0 0 calc(var(--h) * .3) color-mix(in srgb, var(--sun) 50%, transparent);
  transform: translateX(calc(var(--o) * -34%));
}
.sdr-hill {
  left: -40%; right: -40%; bottom: 30%; height: 32%;
  background:
    radial-gradient(60% 100% at 24% 100%, color-mix(in srgb, var(--land) 72%, var(--low)) 99%, transparent 100%),
    radial-gradient(52% 78% at 76% 100%, color-mix(in srgb, var(--land) 72%, var(--low)) 99%, transparent 100%);
  transform: translateX(calc(var(--o) * -9%));
}
.sdr-ground {
  left: 0; right: 0; bottom: 0; height: 38%;
  background: var(--land);
}
.sdr-train {
  left: -30%; right: -30%; bottom: 38%; height: max(2px, calc(var(--h) * .012));
  z-index: 1;
  background: repeating-linear-gradient(90deg, var(--sun) 0 4px, transparent 4px 7px, var(--sun) 7px 11px, transparent 11px 14px, var(--sun) 14px 18px, transparent 18px 24px);
  -webkit-mask: linear-gradient(90deg, transparent 30%, #000 36%, #000 66%, transparent 67%);
  mask: linear-gradient(90deg, transparent 30%, #000 36%, #000 66%, transparent 67%);
  transform: translateX(calc(var(--o) * 22%));
  opacity: .95;
}

.sdr-time {
  position: absolute; left: 0; top: 0;
  display: flex; align-items: center; gap: 5px;
  padding: clamp(10px, 3.4cqh, 16px) clamp(11px, 3.4cqh, 16px);
  font: 500 clamp(10px, 2.9cqh, 12.5px)/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
}
.sdr-time svg { opacity: .75; }
.sdr-route {
  position: absolute; left: 0; right: 0; bottom: 0;
  display: flex; flex-direction: column;
  padding: 0 clamp(11px, 3.4cqh, 16px) clamp(25px, 8.2cqh, 40px);
  font-size: clamp(16px, 5.7cqh, 28px);
  line-height: 1.02; font-weight: 500; letter-spacing: -0.03em;
}
.sdr-route span:first-child { opacity: .62; }
.sdr-price {
  position: absolute; left: 0; bottom: 0;
  padding: 0 clamp(11px, 3.4cqh, 16px) clamp(10px, 3.4cqh, 16px);
  font-size: clamp(10.5px, 3.1cqh, 13px); line-height: 1;
  color: var(--sdr-accent);
  font-variant-numeric: tabular-nums;
}

/* the rail: one tick a train, and a marker that rides with the reel */
.sdr-rail { bottom: clamp(14px, 4.8cqh, 30px); color: #8a8a90; font-size: 11.5px; }
.sdr-ticks {
  position: relative;
  display: flex; align-items: center; justify-content: space-between;
  width: clamp(96px, 30cqw, 170px); height: 12px;
}
.sdr-ticks i { width: 2px; height: 6px; border-radius: 2px; background: #3a3a3f; transition: background-color 200ms ease, height 260ms cubic-bezier(.3, 1.6, .5, 1); }
.sdr-ticks i[data-on="true"] { background: #f2f2f0; height: 10px; }
.sdr-mark {
  position: absolute; left: 0; bottom: -5px;
  width: 2px; height: 2px; border-radius: 50%;
  margin-left: 0;
  background: var(--sdr-accent);
  box-shadow: 0 0 0 1.5px var(--sdr-accent);
  transform: translateX(calc(var(--x) / var(--n) * (clamp(96px, 30cqw, 170px) - 2px)));
}
.sdr-hint { display: inline-flex; align-items: center; gap: 5px; opacity: clamp(.0, calc(1 - var(--x) * 1.4), 1); }
.sdr-hint svg { animation: sdr-nudge 1.6s cubic-bezier(.5, 0, .3, 1) infinite; }
@keyframes sdr-nudge { 0%, 100% { transform: translateY(-1.5px); } 50% { transform: translateY(1.5px); } }

@media (prefers-reduced-motion: reduce) {
  .sdr-hint svg, .sdr-count-n { animation: none; }
  .sdr-ticks i { transition: none; }
}
`;
