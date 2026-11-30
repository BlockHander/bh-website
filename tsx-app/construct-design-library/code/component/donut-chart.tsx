"use client";
// Construct Design · donut-chart. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=donut-chart

/**
 * DONUT CHART
 *
 * A donut you spin like a dial. There is no legend to read across to: the
 * slice under the notch at the top is the one you are looking at. It lights
 * up in its colour, thickens and lifts out of the ring, and the middle rolls
 * to its amount and share. Drag the ring and it turns under your finger;
 * let go and it keeps the speed you gave it, then springs onto the nearest
 * slice with a little overshoot. Click a slice and the ring brings it up.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DonutChart title="Spent in October" data={[{ label: "Rent", value: 1850 }, …]} />
 *
 * Props
 *   title     what the chart is (read by screen readers)        "Spent in October"
 *   data      { label, value, color? }[]                        six spending categories
 *   currency  put before every amount                           "€"
 *   palette   "colour": the lit slice wears its own colour;
 *             "mono": it wears `tone`                           "colour"
 *   tone      the lit slice in mono                             "#17181a"
 *   autoplay  turns by itself, slice by slice, while idle       true
 *   sound     a detent tick as each slice passes the notch      true
 *   onSelect  called with the index of the slice at the notch
 *
 * Idle: while nobody is touching it (and it is on screen) the ring steps to
 * the next slice every couple of seconds, silently. It stops the moment the
 * pointer arrives. `autoplay={false}` turns that off.
 *
 * Keyboard: it is one slider: Tab to it, arrows step through the slices,
 * Home and End jump to the first and last.
 * Reduced motion: the ring jumps to the slice, the number changes at once,
 * nothing plays by itself.
 */

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

type Slice = { label: string; value: number; color?: string };
type Props = {
  title?: string;
  data?: Slice[];
  currency?: string;
  palette?: "colour" | "mono";
  tone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onSelect?: (index: number) => void;
};

const DEFAULT_DATA: Slice[] = [
  { label: "Rent", value: 1850, color: "#2f6bff" },
  { label: "Shopping", value: 920, color: "#ff4d6d" },
  { label: "Groceries", value: 742, color: "#12a150" },
  { label: "Dining out", value: 486, color: "#f5b400" },
  { label: "Transport", value: 318, color: "#00a9c0" },
  { label: "Subscriptions", value: 214, color: "#17181a" },
];
const FALLBACK = ["#2f6bff", "#ff4d6d", "#12a150", "#f5b400", "#00a9c0", "#17181a"];

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized tick, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
let audio: AudioContext | null = null;
function tick(f: number, gain = 0.03) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    if (!audio) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    const ac = audio;
    if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + 0.004;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, gain), t + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.022);
    o.connect(env);
    o.start(t);
    o.stop(t + 0.05);
  } catch {
    /* sound is a nicety; never let it break the chart */
  }
}

/* ── Idle ──────────────────────────────────────────────────────────────
   True while the component is on screen and nobody is pointing at it or
   has keyboard focus in it. The self-play runs only then. */
function useIdle(ref: RefObject<HTMLElement | null>, enabled: boolean): boolean {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    let over = false;
    let focus = false;
    let t: ReturnType<typeof setTimeout> | undefined;
    const sync = (delay: number) => {
      clearTimeout(t);
      if (seen && !over && !focus) t = setTimeout(() => setIdle(true), delay);
      else setIdle(false);
    };
    const io = new IntersectionObserver(
      (entries) => {
        seen = entries.some((e) => e.isIntersecting);
        sync(900);
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    const enter = () => {
      if (over) return;
      over = true;
      sync(0);
    };
    const leave = () => {
      over = false;
      sync(2400);
    };
    const fin = (e: FocusEvent) => {
      if (!(e.target instanceof Element) || !e.target.matches(":focus-visible")) return;
      focus = true;
      sync(0);
    };
    const fout = () => {
      focus = false;
      sync(2400);
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    return () => {
      clearTimeout(t);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

// The ring, in the SVG's own units.
const VB = 260;
const C = VB / 2;
const R = 94;
const W = 13; // resting thickness
const W_ON = 21; // the lit slice
const LIFT = 4; // how far the lit slice moves out of the ring
const GAP = 2.4; // degrees of air between two slices
const CAP = ((W / 2 / R) * 180) / Math.PI; // a round cap, in degrees

const mod = (n: number, m: number) => ((n % m) + m) % m;
const pt = (deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + R * Math.cos(a), C + R * Math.sin(a)] as const;
};

export default function DonutChart({
  title = "Spent in October",
  data = DEFAULT_DATA,
  currency = "€",
  palette = "colour",
  tone = "#17181a",
  autoplay = true,
  sound = true,
  onSelect,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGGElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  // Each slice: where it starts, ends and centres (degrees, 0 = top, clockwise).
  const { slices, total } = useMemo(() => {
    const sum = data.reduce((s, d) => s + Math.max(0, d.value), 0) || 1;
    let at = 0;
    const out = data.map((d, i) => {
      const span = (Math.max(0, d.value) / sum) * 360;
      const a0 = at;
      at += span;
      const pad = Math.min(span / 2 - 0.2, GAP / 2 + CAP);
      const s = a0 + pad;
      const e = a0 + span - pad;
      const [x0, y0] = pt(s);
      const [x1, y1] = pt(e);
      const mid = a0 + span / 2;
      const rad = ((mid - 90) * Math.PI) / 180;
      return {
        ...d,
        a0,
        a1: a0 + span,
        mid,
        share: d.value / sum,
        color: d.color ?? FALLBACK[i % FALLBACK.length] ?? "#17181a",
        d: `M${x0.toFixed(2)} ${y0.toFixed(2)} A${R} ${R} 0 ${e - s > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`,
        ox: Math.cos(rad) * LIFT,
        oy: Math.sin(rad) * LIFT,
      };
    });
    return { slices: out, total: sum };
  }, [data]);

  const fmt = useCallback((n: number) => currency + Math.round(n).toLocaleString("en-US"), [currency]);

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const firstMid = slices[0]?.mid ?? 0;
  const firstText = useRef(fmt(slices[0]?.value ?? 0)); // React never rewrites the number: the tween owns it

  // The ring's angle lives outside React: a spring writes it every frame.
  const sim = useRef({ x: -firstMid, v: 0, target: -firstMid, raf: 0, last: 0, dragging: false });
  const shown = useRef(slices[0]?.value ?? 0);
  const numRaf = useRef(0);
  const userRef = useRef(false); // was the last move a person? (sound only then)

  const sliceAt = useCallback(
    (rot: number) => {
      const a = mod(-rot, 360);
      const i = slices.findIndex((s) => a >= s.a0 && a < s.a1);
      return i < 0 ? 0 : i;
    },
    [slices],
  );

  const paint = useCallback(() => {
    const s = sim.current;
    ring.current?.setAttribute("transform", `rotate(${s.x.toFixed(2)} ${C} ${C})`);
    const i = sliceAt(s.x);
    if (i !== activeRef.current) {
      activeRef.current = i;
      setActive(i);
      if (sound && userRef.current) tick(1500 + Math.min(900, Math.abs(s.v) * 0.9));
    }
  }, [sliceAt, sound]);

  const settle = useCallback(() => {
    const s = sim.current;
    cancelAnimationFrame(s.raf);
    const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      s.x = s.target;
      s.v = 0;
      paint();
      return;
    }
    s.last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(32, now - s.last) / 1000;
      s.last = now;
      // A spring a little short of critical: it overshoots the slice once and comes back.
      const acc = -130 * (s.x - s.target) - 14.5 * s.v;
      s.v += acc * dt;
      s.x += s.v * dt;
      if (Math.abs(s.x - s.target) < 0.05 && Math.abs(s.v) < 1) {
        s.x = s.target;
        s.v = 0;
        paint();
        return;
      }
      paint();
      s.raf = requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }, [paint]);

  /** Bring slice i under the notch, by the shortest way round from `from`. */
  const goTo = useCallback(
    (i: number, from?: number) => {
      const s = sim.current;
      const mid = slices[i]?.mid ?? 0;
      const base = from ?? s.x;
      s.target = -mid + 360 * Math.round((base + mid) / 360);
      settle();
    },
    [slices, settle],
  );

  // The middle rolls to the lit slice's amount.
  useEffect(() => {
    const to = slices[active]?.value ?? 0;
    const from = shown.current;
    onSelect?.(active);
    cancelAnimationFrame(numRaf.current);
    const el = num.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      shown.current = to;
      el.textContent = fmt(to);
      return;
    }
    const t0 = performance.now();
    const roll = (now: number) => {
      const p = Math.min(1, (now - t0) / 460);
      const e = 1 - Math.pow(1 - p, 4);
      shown.current = from + (to - from) * e;
      el.textContent = fmt(shown.current);
      if (p < 1) numRaf.current = requestAnimationFrame(roll);
    };
    numRaf.current = requestAnimationFrame(roll);
    return () => cancelAnimationFrame(numRaf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, slices, fmt]);

  useEffect(() => {
    const s = sim.current;
    return () => cancelAnimationFrame(s.raf);
  }, []);

  /* SELF-PLAY: while idle, step to the next slice, silently. Delete this
     effect (and `useIdle`) if you never want it to move by itself. */
  const idle = useIdle(root, autoplay);
  useEffect(() => {
    if (!idle) return;
    userRef.current = false;
    const next = () => goTo((activeRef.current + 1) % Math.max(1, slices.length));
    const first = setTimeout(next, 500);
    const id = setInterval(next, 1900);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [idle, goTo, slices.length]);

  /* ── Dragging the ring ── */
  const drag = useRef({ id: -1, ang: 0, moved: 0, t: 0, x: 0, y: 0 });
  const angleOf = (e: { clientX: number; clientY: number }) => {
    const r = svg.current?.getBoundingClientRect();
    if (!r) return { deg: 0, dist: 0 };
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    return { deg: (Math.atan2(dx, -dy) * 180) / Math.PI, dist: (Math.hypot(dx, dy) / (r.width / 2)) * C };
  };
  const onDown = (e: ReactPointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    const { deg, dist } = angleOf(e);
    if (dist < R - 36 || dist > R + 32) return; // only the ring is a handle
    e.currentTarget.setPointerCapture(e.pointerId);
    const s = sim.current;
    cancelAnimationFrame(s.raf);
    s.v = 0;
    s.dragging = true;
    userRef.current = true;
    drag.current = { id: e.pointerId, ang: deg, moved: 0, t: performance.now(), x: e.clientX, y: e.clientY };
  };
  const onMove = (e: ReactPointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const { deg } = angleOf(e);
    const delta = mod(deg - d.ang + 180, 360) - 180;
    const now = performance.now();
    const dt = Math.max(1, now - d.t) / 1000;
    const s = sim.current;
    s.x += delta;
    s.v = s.v * 0.6 + (delta / dt) * 0.4; // degrees a second, smoothed
    d.ang = deg;
    d.t = now;
    d.moved += Math.hypot(e.clientX - d.x, e.clientY - d.y);
    d.x = e.clientX;
    d.y = e.clientY;
    paint();
  };
  const onUp = (e: ReactPointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    d.id = -1;
    const s = sim.current;
    s.dragging = false;
    if (d.moved < 5) {
      // A click: bring the slice that was clicked up to the notch.
      const { deg } = angleOf(e);
      s.v = 0;
      goTo(sliceAt(-(deg - s.x)));
      return;
    }
    if (performance.now() - d.t > 90) s.v = 0; // held still before letting go
    s.v = Math.max(-1400, Math.min(1400, s.v));
    // Where the throw would carry it, then the slice that would be on top there.
    const landing = s.x + s.v * 0.22;
    goTo(sliceAt(landing), landing);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const n = slices.length;
    let i = activeRef.current;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") i = (i + 1) % n;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") i = (i - 1 + n) % n;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    else return;
    e.preventDefault();
    userRef.current = true;
    goTo(i);
  };

  const cur = slices[active] ?? slices[0];
  const lit = (color: string) => (palette === "mono" ? tone : color);

  return (
    <div ref={root} className="dnt" style={{ "--dnt-lit": cur ? lit(cur.color) : tone } as CSSProperties}>
      <style>{css}</style>
      <div
        className="dnt-dial"
        role="slider"
        tabIndex={0}
        aria-label={title}
        aria-valuemin={1}
        aria-valuemax={slices.length}
        aria-valuenow={active + 1}
        aria-valuetext={cur ? `${cur.label}, ${fmt(cur.value)}, ${Math.round(cur.share * 100)}% of ${fmt(total)}` : ""}
        onKeyDown={onKey}
      >
        <svg
          ref={svg}
          className="dnt-svg"
          viewBox={`0 0 ${VB} ${VB}`}
          aria-hidden="true"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <path className="dnt-notch" d={`M${C - 6.5} 5.5 h13 a2 2 0 0 1 1.6 3.2 l-6.5 8.2 a2 2 0 0 1 -3.2 0 l-6.5 -8.2 a2 2 0 0 1 1.6 -3.2 z`} />
          <g ref={ring} transform={`rotate(${(-firstMid).toFixed(2)} ${C} ${C})`}>
            {slices.map((s, i) => (
              <path
                key={i}
                className="dnt-slice"
                data-on={i === active ? "" : undefined}
                d={s.d}
                style={{ "--dnt-c": lit(s.color), "--dnt-ox": `${s.ox.toFixed(2)}px`, "--dnt-oy": `${s.oy.toFixed(2)}px` } as CSSProperties}
              />
            ))}
          </g>
        </svg>
        <div className="dnt-mid" aria-hidden="true">
          <span className="dnt-label" key={active}>
            <i className="dnt-dot" />
            {cur?.label}
          </span>
          <span className="dnt-num" ref={num} suppressHydrationWarning>
            {firstText.current}
          </span>
          <span className="dnt-share" key={`s${active}`}>
            {cur ? Math.round(cur.share * 100) : 0}% of {fmt(total)}
          </span>
        </div>
      </div>
    </div>
  );
}

const css = `
.dnt { width: 100%; display: grid; place-items: center; container-type: inline-size; font-family: inherit; color: #17181a; }
.dnt-dial { position: relative; width: clamp(240px, 60cqi, 390px); aspect-ratio: 1; container-type: inline-size; border-radius: 50%; outline: none; -webkit-tap-highlight-color: transparent; }
.dnt-dial:focus-visible { box-shadow: 0 0 0 2px #f1f1f1, 0 0 0 4px #17181a; }
.dnt-svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; touch-action: none; cursor: grab; user-select: none; -webkit-user-select: none; }
.dnt-svg:active { cursor: grabbing; }
.dnt-notch { fill: #17181a; }
.dnt-slice {
  fill: none; stroke: rgba(23, 24, 26, 0.15); stroke-width: ${W}; stroke-linecap: round;
  transition: stroke-width 0.5s cubic-bezier(0.3, 1.7, 0.45, 1), transform 0.5s cubic-bezier(0.3, 1.7, 0.45, 1), stroke 0.22s ease;
}
.dnt-slice[data-on] { stroke: var(--dnt-c); stroke-width: ${W_ON}; transform: translate(var(--dnt-ox), var(--dnt-oy)); transition-duration: 0.42s, 0.42s, 0.12s; }
.dnt-mid { position: absolute; inset: 0; display: grid; place-content: center; justify-items: center; gap: 1.6cqi; pointer-events: none; text-align: center; }
.dnt-label { display: inline-flex; align-items: center; gap: 2.2cqi; font-size: clamp(12px, 5.2cqi, 17px); font-weight: 500; color: #5d5d5b; letter-spacing: -0.005em; animation: dnt-in 0.4s cubic-bezier(0.3, 1.5, 0.5, 1) both; }
.dnt-dot { width: 2.9cqi; height: 2.9cqi; border-radius: 50%; background: var(--dnt-lit); }
.dnt-num { font-size: clamp(30px, 14.6cqi, 54px); line-height: 1; font-weight: 500; letter-spacing: -0.035em; font-variant-numeric: tabular-nums; }
.dnt-share { font-size: clamp(11px, 4.5cqi, 15px); color: #8a8a88; font-variant-numeric: tabular-nums; animation: dnt-in 0.4s 0.04s cubic-bezier(0.3, 1.5, 0.5, 1) both; }
@keyframes dnt-in { from { opacity: 0; transform: translateY(0.5em); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .dnt-slice { transition: stroke 0.15s ease; }
  .dnt-label, .dnt-share { animation: none; }
}
`;
