"use client";
// Construct Design · flow-index. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=flow-index

/**
 * FLOW INDEX
 *
 * A table of contents whose marker is liquid. The page scrolls on the right;
 * on the left one dark pill marks where you are. It does not jump from entry
 * to entry: as a section runs out the pill pours into the next one, its
 * leading edge going first and its tail catching up a beat later, so for a
 * moment it is stretched across both. Where the pill covers a label the
 * label turns white, exactly at the pill's edge. Press an entry and the page
 * glides there, the pill stretching the whole way.
 *
 * It owns its scroll: the right-hand column is a real scroll area (wheel,
 * touch and keys all work) and nothing listens to the page. Left alone it
 * reads itself, down and back, and stops the moment a pointer, a finger or a
 * key arrives.
 *
 * One file, React only. It fills its parent: give the parent a size.
 *
 *   <div style={{ height: 420 }}>
 *     <FlowIndex sections={[{ title: "Quickstart", body: "…", code: "npm i @tally/node" }]} />
 *   </div>
 *
 * Props
 *   sections  the page: { title, body, code }[]                 five sections of an API's docs
 *   label     the name above the index                          "Tally API"
 *   accent    the pill                                           "#17181a"
 *   stretch   how far the tail lags behind the leading edge, 0–100   60
 *   autoplay  read itself while nobody is there                 true
 *   onSection called with the index of the section being read
 *   sound     a soft tick when the pill lands on a new entry (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: Tab to an entry and press Enter to go there; focus the page and
 * use ↑/↓, Space/PageDown, Home/End.
 * Reduced motion: no autoplay and no stretch; the pill still follows your scroll.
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
  /* a glide that is nobody's: no tick, no onSection, and the demo takes over again after it */
  const show = useRef<(top: number) => void>(() => {});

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
    show.current = (top) => {
      if (mq.matches) return;
      lastUser = performance.now();
      person = false;
      demo = null;
      gy = sc.scrollTop;
      glide = Math.min(max(), Math.max(0, top));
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

  return { root, scroller, go, show };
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

type Section = { title: string; body: string; code: string };
type Props = {
  sections?: Section[];
  label?: string;
  accent?: string;
  stretch?: number;
  autoplay?: boolean;
  onSection?: (index: number) => void;
  sound?: boolean;
};

const SECTIONS: Section[] = [
  { title: "Quickstart", body: "Install the SDK and take your first payment in under five minutes. Test keys work straight away; nothing is charged until you switch to live.", code: "npm i @tally/node" },
  { title: "Authentication", body: "Every request carries your secret key. Keep it on your server, never in the browser, and rotate it from the dashboard without downtime.", code: "Authorization: Bearer sk_live_…" },
  { title: "Webhooks", body: "We call your endpoint when a charge settles, fails or is refunded. A missed call is retried for three days, backing off each time.", code: "POST /hooks/tally  charge.settled" },
  { title: "Rate limits", body: "A hundred requests a second for each key. Go over and you get a 429 with a Retry-After header telling you how long to wait.", code: "429  Retry-After: 2" },
  { title: "Errors", body: "Errors come back as JSON, with a code you can switch on and a message you can show a customer as it is.", code: "{ \"code\": \"card_declined\" }" },
];

export default function FlowIndex({ sections = SECTIONS, label = "Tally API", accent = "#17181a", stretch = 60, autoplay = true, onSection, sound = true }: Props) {
  const blip = useBlip(sound);
  const n = sections.length;
  const list = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);
  const secs = useRef<(HTMLElement | null)[]>([]);
  const st = useRef({ a: { x: 0, v: 0 }, b: { x: 0, v: 0 }, ready: false, last: 0, dir: 1, at: 0, clip: "" });
  const [at, setAt] = useState(0);

  // Where the reading line is, as a fraction of the sections: 2.4 = 40% into the third.
  const place = (sc: HTMLDivElement, p: number) => {
    const first = secs.current[0];
    if (!first) return 0;
    const y = sc.scrollTop + p * sc.clientHeight * 0.82; // the line slides down the page as you near the end
    let i = 0;
    for (let k = 1; k < n; k++) if ((secs.current[k]?.offsetTop ?? 1e9) - first.offsetTop <= y) i = k;
    const top = (secs.current[i]?.offsetTop ?? 0) - first.offsetTop;
    const next = i + 1 < n ? (secs.current[i + 1]?.offsetTop ?? top + 1) - first.offsetTop : top + (secs.current[i]?.offsetHeight ?? 1);
    const f = clamp((y - top) / Math.max(1, next - top));
    // the pill rests on an entry for most of its section, then pours into the next
    const pour = clamp((f - 0.5) / 0.5);
    return Math.min(n - 1, i + pour * pour * (3 - 2 * pour));
  };

  const { root, scroller, go, show } = useScrollDrive({
    auto: autoplay,
    leg: 9000,
    hold: 1200,
    frame: ({ p, dt, user, reduced }) => {
      const sc = scroller.current;
      const first = items.current[0];
      const second = items.current[1] ?? first;
      if (!sc || !first || !second || !pill.current) return;
      const s = st.current;
      const row = second.offsetTop - first.offsetTop || first.offsetHeight;
      const h = first.offsetHeight;
      const f = place(sc, p);
      const top = first.offsetTop + f * row;
      if (!s.ready) {
        s.a.x = top;
        s.b.x = top + h;
        s.last = top;
        s.ready = true;
      }
      if (Math.abs(top - s.last) > 0.01) s.dir = top > s.last ? 1 : -1;
      s.last = top;
      if (reduced) {
        s.a = { x: top, v: 0 };
        s.b = { x: top + h, v: 0 };
      } else {
        // the edge that leads is stiff, the one that trails is soft: that is the stretch
        const lag = 1 - clamp(stretch / 100) * 0.86;
        const lead = 520;
        const trail = lead * lag;
        const kA = s.dir > 0 ? trail : lead;
        const kB = s.dir > 0 ? lead : trail;
        spring(s.a, top, dt, kA, 2 * Math.sqrt(kA) * 0.74);
        spring(s.b, top + h, dt, kB, 2 * Math.sqrt(kB) * 0.74);
      }
      const a = Math.min(s.a.x, s.b.x - 10);
      const total = list.current?.offsetHeight ?? 0;
      const clip = `inset(${a.toFixed(2)}px 0 ${(total - s.b.x).toFixed(2)}px 0 round 9px)`;
      if (clip !== s.clip) {
        s.clip = clip;
        pill.current.style.clipPath = clip;
      }
      const now = Math.round(f);
      if (now !== s.at) {
        if (user) blip({ f: 1700, noise: true, d: 0.022, g: 0.038 });
        s.at = now;
        setAt(now);
        if (user) onSection?.(now);
      }
    },
  });

  // the scroll top that puts the pill exactly on entry i (undoing the sliding reading line)
  const topOf = (i: number) => {
    const sc = scroller.current;
    const first = secs.current[0];
    const target = secs.current[i];
    if (!sc || !first || !target) return null;
    const max = Math.max(1, sc.scrollHeight - sc.clientHeight);
    return (target.offsetTop - first.offsetTop + 2) / (1 + (sc.clientHeight * 0.82) / max);
  };
  const jump = (i: number) => {
    const to = topOf(i);
    if (to === null) return;
    blip({ f: 2400, noise: true, d: 0.018, g: 0.04 });
    go.current(to);
  };

  /* a new stretch is shown at once: the pill pours into the next entry with it */
  const shownStretch = useRef(stretch);
  useEffect(() => {
    if (shownStretch.current === stretch) return;
    shownStretch.current = stretch;
    const t = window.setTimeout(() => {
      const i = st.current.at;
      const to = topOf(i < n - 1 ? i + 1 : i - 1);
      if (to !== null) show.current(to);
    }, 120);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stretch]);

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="fli" style={{ "--fli-accent": accent } as CSSProperties}>
        <div className="fli-in">
        <nav className="fli-toc" aria-label="On this page">
          <span className="fli-brand">
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
              <path d="M2 3.5h10M2 7h10M2 10.5h6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            {label}
          </span>
          <div ref={list} className="fli-list">
            {sections.map((s, i) => (
              <button
                key={i}
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                className="fli-item"
                aria-current={i === at ? "location" : undefined}
                onClick={(e) => {
                  e.stopPropagation();
                  jump(i);
                }}
              >
                {s.title}
              </button>
            ))}
            {/* the pill: the same list again, white on dark, cut down to the pill's shape */}
            <div ref={pill} className="fli-pill" aria-hidden>
              {sections.map((s, i) => (
                <span key={i} className="fli-item">
                  {s.title}
                </span>
              ))}
            </div>
          </div>
          <span className="fli-foot">v2 · updated today</span>
        </nav>

        <div ref={scroller} className="fli-scroll" tabIndex={0} role="region" aria-label={`${label} documentation`}>
          {sections.map((s, i) => (
            <section
              key={i}
              ref={(el) => {
                secs.current[i] = el;
              }}
              className="fli-sec"
              data-on={i === at}
            >
              <span className="fli-num">{String(i + 1).padStart(2, "0")}</span>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
              <code>{s.code}</code>
            </section>
          ))}
        </div>
        </div>
      </div>
    </>
  );
}

const css = `
.fli {
  --fli-accent: #17181a;
  position: relative;
  box-sizing: border-box;
  width: 100%; height: 100%;
  min-width: 300px; min-height: 300px;
  container-type: size;
  color: #17181a;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.fli-in {
  height: 100%;
  display: grid;
  grid-template-columns: clamp(118px, 29cqw, 190px) minmax(0, 1fr);
  gap: clamp(16px, 5cqw, 40px);
  padding: clamp(20px, 6.4cqh, 40px) clamp(18px, 5cqw, 40px);
}
.fli *, .fli *::before, .fli *::after { box-sizing: border-box; }
.fli svg { display: block; flex: none; }

/* ------------------------------------------------------------- the index */
.fli-toc { display: flex; flex-direction: column; min-height: 0; }
.fli-brand {
  display: flex; align-items: center; gap: 7px;
  padding: 0 0 clamp(12px, 4.2cqh, 22px) 10px;
  font-size: 12.5px; line-height: 1; font-weight: 500;
}
.fli-list { position: relative; display: flex; flex-direction: column; gap: 2px; }
.fli-item {
  display: flex; align-items: center;
  height: clamp(29px, 8.6cqh, 38px);
  padding: 0 10px;
  border: 0; border-radius: 9px;
  background: none;
  color: #8b8a87;
  font: inherit; font-size: clamp(13px, 3.9cqh, 15px); font-weight: 500; line-height: 1;
  letter-spacing: -0.005em;
  text-align: left; white-space: nowrap;
  cursor: pointer;
  transition: color 160ms ease;
}
.fli-item:hover { color: #17181a; }
.fli-item:focus-visible { outline: 2px solid var(--fli-accent); outline-offset: 1px; }
/* the same list, dark with white labels, clipped to where the pill is:
   a label turns white exactly where the pill's edge crosses it */
.fli-pill {
  position: absolute; inset: 0;
  display: flex; flex-direction: column; gap: 2px;
  background: var(--fli-accent);
  clip-path: inset(0 0 calc(100% - clamp(29px, 8.6cqh, 38px)) 0 round 9px);
  pointer-events: none;
  will-change: clip-path;
}
.fli-pill .fli-item { color: #fff; }
.fli-foot { margin-top: auto; padding-left: 10px; font-size: 11.5px; line-height: 1; color: #a3a29f; }

/* --------------------------------------------------------------- the page */
.fli-scroll {
  position: relative;
  min-height: 0;
  overflow-x: hidden; overflow-y: auto;
  scrollbar-width: none;
  outline: none;
  padding: clamp(4px, 2cqh, 14px) 2px 22cqh 0;
  -webkit-mask: linear-gradient(transparent 0, #000 9%, #000 84%, transparent 100%);
  mask: linear-gradient(transparent 0, #000 9%, #000 84%, transparent 100%);
}
.fli-scroll::-webkit-scrollbar { display: none; }
.fli-scroll:focus-visible { box-shadow: inset 2px 0 0 var(--fli-accent); }
.fli-sec {
  display: flex; flex-direction: column; align-items: flex-start;
  min-height: 58cqh;
  padding: clamp(10px, 3.4cqh, 20px) 0 clamp(18px, 6cqh, 36px);
  transition: opacity 260ms ease;
  opacity: .42;
}
.fli-sec[data-on="true"] { opacity: 1; }
.fli-num { font: 500 11px/1 ui-monospace, "SF Mono", Menlo, monospace; color: #a3a29f; font-variant-numeric: tabular-nums; }
.fli-sec h4 {
  margin: clamp(7px, 2.4cqh, 12px) 0 clamp(6px, 2.2cqh, 12px);
  font-size: clamp(19px, min(6.2cqh, 5.2cqw), 30px); line-height: 1.05; font-weight: 500; letter-spacing: -0.03em;
}
.fli-sec p {
  margin: 0;
  max-width: 34em;
  font-size: clamp(12.5px, 3.7cqh, 15px); line-height: 1.45;
  color: #5d5c5a;
  text-wrap: pretty;
}
.fli-sec code {
  margin-top: clamp(9px, 3cqh, 16px);
  max-width: 100%;
  padding: 7px 9px; border-radius: 7px;
  background: #fff;
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / .07);
  font: 11.5px/1.2 ui-monospace, "SF Mono", Menlo, monospace;
  color: #17181a;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}

@media (prefers-reduced-motion: reduce) {
  .fli-item, .fli-sec { transition: none; }
}
`;
