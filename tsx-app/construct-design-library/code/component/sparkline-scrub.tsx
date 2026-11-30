"use client";
// Construct Design · sparkline-scrub. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=sparkline-scrub

/**
 * PRICE CHART
 *
 * A month of price history, the way a trading app shows it. Move across the
 * chart and a crosshair and dot ride the line, the big number becomes the
 * price at that moment (with its date and the change since the start), and
 * the line ahead of you fades, so the past reads as the past. Leave and it
 * slides back to now, where a dot pulses on the latest price.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. Swap
 * PRICES and the date helper for your own data.
 *
 *   <PriceChart name="Bitcoin" ticker="BTC" tone="#00b35f" />
 *
 * Props
 *   name     the asset                                  "Bitcoin"
 *   ticker   its symbol                                 "BTC"
 *   tone     the line, the fill and a gain              "#00b35f"
 *   loss     the colour of a loss                       "#ff4d2e"
 *   autoplay   glide along the line while nobody is using it   true
 *   sound    a fine tick per point as you scrub, pitched by the price there
 *            (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: the chart is a slider over time. Left/Right step six hours,
 * Shift + arrow a day, Home/End jump to the ends, Escape goes back to now.
 * Touch: drag sideways along the chart; lift to go back to now.
 * Reduced motion: the line doesn't draw itself in and nothing glides.
 */

import { useCallback, useRef, useEffect, useId, useMemo, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Props = {
  name?: string;
  ticker?: string;
  tone?: string;
  loss?: string;
  autoplay?: boolean;
  sound?: boolean;
};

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


/* ------------------------------------------------------------ the data */

// 120 prices, one every six hours, from Sep 24 to Oct 23. Made by a seeded
// random walk, so the server and the browser draw exactly the same line.
const PRICES = (() => {
  let a = 1217;
  const rnd = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const raw: number[] = [];
  let p = 61900;
  let m = 0;
  for (let i = 0; i < 120; i++) {
    m = m * 0.8 + (rnd() - 0.5) * 0.012; // a little momentum, like a real tape
    p *= 1 + m;
    raw.push(p);
  }
  // Tilt it so the month ends 3.74% up.
  const want = 1.0374 / (raw[raw.length - 1] / raw[0]);
  return raw.map((v, i) => Math.round(v * (1 + (want - 1) * (i / (raw.length - 1))) * 100) / 100);
})();

const MONTHS = ["Sep", "Oct", "Nov"];
const DAYS_IN = [30, 31, 30];
function when(i: number) {
  let day = 24 + Math.floor(i / 4);
  let m = 0;
  while (day > DAYS_IN[m]) day -= DAYS_IN[m++];
  const h = (i % 4) * 6;
  const hour = h === 0 ? "12 AM" : h === 12 ? "12 PM" : h < 12 ? `${h} AM` : `${h - 12} PM`;
  return `${MONTHS[m]} ${day}, ${hour}`;
}

/* ------------------------------------------------------------ geometry */

const W = 300;
const H = 132;
const PAD_T = 14;
const PAD_B = 10;
const LAST = PRICES.length - 1;

const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it
   (silently). Delete the hook and its effect to switch the demo off. */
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
      t = window.setTimeout(update, 1800);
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

export default function PriceChart({ name = "Bitcoin", ticker = "BTC", tone = "#00b35f", loss = "#ff4d2e", autoplay = true, sound = true }: Props) {
  const loud = useBlip(sound);
  const hush = useRef(false); // true while the idle demo plays: it makes no sound
  const blip = useCallback<typeof loud>((b) => void (hush.current || loud(b)), [loud]);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const [at, setAt] = useState<number | null>(null); // the scrubbed point, null = now
  const [drawn, setDrawn] = useState(false);

  // THE DEMO: left alone, the crosshair glides back through the month and
  // returns to now, the price and the date following it.
  const box = useRef<HTMLDivElement>(null);
  const idle = useIdle(box, autoplay);
  hush.current = idle;
  useEffect(() => {
    if (!idle) return;
    let raf = 0;
    let t0 = 0;
    let last = -1;
    const frame = (now: number) => {
      if (!t0) t0 = now + 700;
      const t = Math.max(0, now - t0) / 6200; // one trip there and back
      const u = 0.5 + 0.5 * Math.cos(t * Math.PI * 2); // 1 (now) → 0 (a month ago) → 1
      const at = Math.round(LAST * (0.04 + 0.96 * u));
      if (at !== last) {
        last = at;
        setAt(at >= LAST ? null : at);
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      setAt(null);
    };
  }, [idle]);

  useEffect(() => {
    const r = requestAnimationFrame(() => setDrawn(true));
    return () => cancelAnimationFrame(r);
  }, []);

  const geo = useMemo(() => {
    const lo = Math.min(...PRICES);
    const hi = Math.max(...PRICES);
    const x = (i: number) => (i / LAST) * W;
    const y = (v: number) => PAD_T + (1 - (v - lo) / (hi - lo)) * (H - PAD_T - PAD_B);
    const pts = PRICES.map((v, i) => [x(i), y(v)] as const);
    const line = pts.map(([px, py], i) => `${i ? "L" : "M"}${px.toFixed(1)} ${py.toFixed(1)}`).join("");
    const area = `${line}L${W} ${H}L0 ${H}Z`;
    return { pts, line, area, open: y(PRICES[0]) };
  }, []);

  const i = at ?? LAST;
  const price = PRICES[i];
  const diff = price - PRICES[0];
  const pct = (diff / PRICES[0]) * 100;
  const up = diff >= 0;
  const [cx, cy] = geo.pts[i];

  // one quiet tick per point, pitched by the price there; thinned so a fast scrub purrs
  const lastTick = useRef(0);
  const tick = (k: number) => {
    const t = performance.now();
    if (t - lastTick.current < 28) return;
    lastTick.current = t;
    const lo = Math.min(...PRICES);
    const hi = Math.max(...PRICES);
    blip({ f: 1800 + ((PRICES[k] - lo) / (hi - lo || 1)) * 1800, d: 0.012, g: 0.022, noise: true });
  };

  const pick = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const k = Math.min(LAST, Math.max(0, Math.round(((e.clientX - r.left) / r.width) * LAST)));
    if (k !== at) tick(k);
    setAt(k);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 4 : 1;
    const from = at ?? LAST;
    let next: number | null = from;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") next = Math.min(LAST, from + step);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") next = Math.max(0, from - step);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = LAST;
    else if (e.key === "Escape") next = null;
    else return;
    e.preventDefault();
    if (next !== null && next !== at) tick(next);
    setAt(next === LAST ? null : next);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={box}
        className="pch"
        data-scrub={at !== null}
        data-drawn={drawn}
        style={{ "--tone": tone, "--loss": loss, "--cx": `${cx}px`, "--cy": `${cy}px` } as CSSProperties}
      >
        <div className="pch-head">
          <div className="pch-asset">
            <span className="pch-coin" aria-hidden>
              {ticker.slice(0, 1)}
            </span>
            <span className="pch-name">{name}</span>
            <span className="pch-ticker">{ticker}</span>
          </div>
          <div className="pch-price" aria-live="off">
            {money(price)}
          </div>
          <div className="pch-meta">
            <span className="pch-change" data-up={up}>
              <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden>
                <path d="M5 1.5 9 8.5H1z" fill="currentColor" />
              </svg>
              {money(Math.abs(diff))} ({Math.abs(pct).toFixed(2)}%)
            </span>
            <span className="pch-when">{at === null ? "Past month" : when(i)}</span>
          </div>
        </div>

        <div
          className="pch-plot"
          role="slider"
          tabIndex={0}
          aria-label={`${name} price, past month`}
          aria-valuemin={0}
          aria-valuemax={LAST}
          aria-valuenow={i}
          aria-valuetext={`${at === null ? "Now" : when(i)}: ${money(price)}, ${up ? "up" : "down"} ${Math.abs(pct).toFixed(2)} percent`}
          onPointerMove={pick}
          onPointerDown={pick}
          onPointerLeave={() => setAt(null)}
          onPointerUp={(e) => e.pointerType !== "mouse" && setAt(null)}
          onPointerCancel={() => setAt(null)}
          onKeyDown={onKey}
          onBlur={() => setAt(null)}
        >
          {/* the whole month, faded: what shows ahead of the cursor */}
          <svg className="pch-svg pch-ghost" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
            <line className="pch-open" x1="0" x2={W} y1={geo.open} y2={geo.open} />
            <path className="pch-line" d={geo.line} />
          </svg>
          {/* the same month in full colour, cut off at the cursor */}
          <div className="pch-past">
            <svg className="pch-svg" width={W} height={H} viewBox={`0 0 ${W} ${H}`} aria-hidden>
              <defs>
                <linearGradient id={`${uid}-fill`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor={tone} stopOpacity=".2" />
                  <stop offset="1" stopColor={tone} stopOpacity="0" />
                </linearGradient>
              </defs>
              <path className="pch-area" d={geo.area} fill={`url(#${uid}-fill)`} />
              <path className="pch-line pch-ink" d={geo.line} pathLength={1} />
            </svg>
          </div>
          <span className="pch-cross" aria-hidden />
          <span className="pch-dot" aria-hidden />
        </div>
      </div>
    </>
  );
}

const css = `
.pch {
  --tone: #00b35f;
  --loss: #ff4d2e;
  --ink: #0d1110;
  --glide: 420ms cubic-bezier(.2, .9, .25, 1);
  position: relative;
  box-sizing: border-box;
  width: 348px;
  padding: 0;
  color: var(--ink);
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
}
.pch-head { display: grid; gap: 6px; margin-bottom: 18px; }
.pch-asset { display: flex; align-items: center; gap: 8px; height: 22px; }
.pch-coin {
  display: grid; place-items: center;
  width: 22px; height: 22px; border-radius: 99px;
  background: var(--ink); color: #fff;
  font-size: 11.5px; font-weight: 600;
}
.pch-name { font-size: 13.5px; font-weight: 600; letter-spacing: -.005em; }
.pch-ticker {
  font: 600 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .06em;
  color: rgb(13 17 16 / .42);
}
.pch-price {
  font-size: 32px; font-weight: 550; line-height: 1.05;
  letter-spacing: -.03em;
  font-variant-numeric: tabular-nums;
}
.pch-meta { display: flex; align-items: center; gap: 10px; height: 18px; white-space: nowrap; }
.pch-change {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 13px; font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: var(--tone);
}
.pch-change[data-up="false"] { color: var(--loss); }
.pch-change svg { display: block; flex: none; transition: transform 260ms cubic-bezier(.3, 1.4, .5, 1); }
.pch-change[data-up="false"] svg { transform: rotate(180deg); }
.pch-when { font-size: 13px; font-weight: 500; color: rgb(13 17 16 / .45); font-variant-numeric: tabular-nums; }

.pch-plot {
  position: relative;
  width: ${W}px;
  height: ${H}px;
  cursor: crosshair;
  touch-action: pan-y;
  outline: none;
  border-radius: 6px;
}
.pch-plot:focus-visible { outline: 2px solid var(--tone); outline-offset: 6px; border-radius: 8px; }
.pch-svg { position: absolute; left: 0; top: 0; display: block; overflow: visible; }
.pch-line { fill: none; stroke-width: 2.2; stroke-linejoin: round; stroke-linecap: round; }
.pch-ghost .pch-line { stroke: rgb(13 17 16 / .14); }
.pch-open { stroke: rgb(13 17 16 / .22); stroke-width: 1.2; stroke-dasharray: 1.5 4; stroke-linecap: round; }
.pch-ink { stroke: var(--tone); }

/* the past: full colour up to the cursor, cut with a straight edge */
.pch-past {
  position: absolute; inset: 0 -4px -4px 0;
  clip-path: inset(-12px 0 0 0);
  transition: clip-path var(--glide);
}
.pch[data-scrub="true"] .pch-past {
  clip-path: inset(-12px calc(100% - var(--cx) - 4px) 0 0);
  transition: clip-path 60ms linear;
}

/* first paint: the line draws itself in, then the fill fades up */
.pch-ink { stroke-dasharray: 1; stroke-dashoffset: 1; }
.pch-area { opacity: 0; }
.pch[data-drawn="true"] .pch-ink { stroke-dashoffset: 0; transition: stroke-dashoffset 1100ms cubic-bezier(.45, 0, .15, 1) 80ms; }
.pch[data-drawn="true"] .pch-area { opacity: 1; transition: opacity 600ms ease 700ms; }

.pch-cross {
  position: absolute; top: 0; bottom: 0; left: 0;
  width: 1px;
  background: rgb(13 17 16 / .28);
  transform: translateX(var(--cx));
  opacity: 0;
  transition: opacity 140ms ease, transform var(--glide);
  pointer-events: none;
}
.pch-dot {
  position: absolute; left: -5px; top: -5px;
  width: 10px; height: 10px; border-radius: 99px;
  background: var(--tone);
  box-shadow: 0 0 0 2.5px #fff, 0 1px 4px rgb(13 17 16 / .3);
  transform: translate(var(--cx), var(--cy));
  transition: transform var(--glide);
  pointer-events: none;
  opacity: 0;
}
.pch[data-drawn="true"] .pch-dot { opacity: 1; transition: transform var(--glide), opacity 200ms ease 1100ms; }
/* at rest the latest price breathes */
.pch-dot::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit;
  background: var(--tone);
  animation: pch-pulse 2s cubic-bezier(.2, .6, .3, 1) infinite;
}
@keyframes pch-pulse { 0% { transform: scale(1); opacity: .5; } 80%, 100% { transform: scale(3.2); opacity: 0; } }
.pch[data-scrub="true"] .pch-dot::after { animation: none; opacity: 0; }
.pch[data-scrub="true"] .pch-cross { opacity: 1; transition: opacity 140ms ease; }
.pch[data-scrub="true"] .pch-dot { transition: none; }
.pch[data-scrub="true"] .pch-cross { transform: translateX(var(--cx)); }

@media (prefers-reduced-motion: reduce) {
  .pch-ink, .pch[data-drawn="true"] .pch-ink { stroke-dashoffset: 0; transition: none; }
  .pch-area, .pch[data-drawn="true"] .pch-area { opacity: 1; transition: none; }
  .pch-past, .pch[data-scrub="true"] .pch-past, .pch-cross, .pch-dot, .pch[data-drawn="true"] .pch-dot { transition: none; }
  .pch-dot { opacity: 1; }
  .pch-dot::after { animation: none; opacity: 0; }
}
`;
