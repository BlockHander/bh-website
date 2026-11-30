"use client";
// Construct Design · agenda. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=agenda

/**
 * DAY AGENDA
 *
 * The day is a drum. Its rim carries the hours as ticks and the events as
 * coloured bands, and it turns under a needle that never moves. Whatever is
 * under the needle is read out large above it: the time, the event, how long
 * is left. Drag the drum to wind through the day; throw it and it keeps your
 * speed, ticks past the quarter hours, and springs onto the nearest one with
 * a little overshoot. The needle leans with the speed, like a pawl on a
 * ratchet. Click anywhere on the rim and the drum brings that time up.
 *
 * Left alone it winds from event to event by itself, silently; it stops the
 * moment you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <Agenda day="Wed 18 Nov" start="10:20" events={[{ title: "Design review", start: "10:00", end: "11:00", color: "#ff3d7f" }, …]} />
 *
 * Props
 *   day       the small line on top                              "Wed 18 Nov"
 *   events    { title, start, end, color }[] ("HH:MM", 24h)      six events
 *   start     the time under the needle at first                 "10:20"
 *   from, to  the first and last hour on the drum                7, 21
 *   clock     "24" | "12"                                        "24"
 *   needle    the needle's colour                                "#17181a"
 *   ink       text and ticks                                     "#17181a"
 *   autoplay  wind by itself while nobody is using it            true
 *   sound     a tick per quarter hour, a tock on each event      true
 *   onChange  called with the minute of the day and the event under the needle (or null)
 *
 * Keyboard: it is one slider. ← → wind a quarter hour, Page Up / Page Down
 * an hour, ↑ ↓ jump to the previous / next event, Home and End to the ends.
 * Reduced motion: the drum jumps to the time, nothing plays by itself.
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

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick, made in the browser (no audio files). Silent when
   `sound` is false, when the page sets <html data-cd-mute="1">, and until
   the visitor has interacted with the page. The AudioContext is created on
   the first sound, not before. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it. */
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

type Event = { title: string; start: string; end: string; color: string };
type Props = {
  day?: string;
  events?: Event[];
  start?: string;
  from?: number;
  to?: number;
  clock?: "24" | "12";
  needle?: string;
  ink?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (minute: number, event: Event | null) => void;
};

const DEFAULT_EVENTS: Event[] = [
  { title: "Standup", start: "09:00", end: "09:30", color: "#2f6bff" },
  { title: "Design review", start: "10:00", end: "11:00", color: "#ff3d7f" },
  { title: "Lunch with Ines", start: "12:30", end: "13:30", color: "#1f9d55" },
  { title: "Pricing call", start: "14:00", end: "14:45", color: "#2f6bff" },
  { title: "Deep work", start: "15:30", end: "17:30", color: "#17181a" },
  { title: "Run by the river", start: "18:30", end: "19:15", color: "#ffd60a" },
];

const DRUM_H = 104; //            the rim, px
const EDGE = (80 * Math.PI) / 180; // how far round the drum you can see, each side
const SPAN = 300; //              minutes across the visible rim
const PER_MIN = EDGE / (SPAN / 2); // radians the drum turns per minute
const LIM = Math.PI / 2 - 0.02;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const toMin = (s: string) => {
  const [h, m] = s.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};
const pad = (v: number) => String(v).padStart(2, "0");
/** White or ink, whichever reads on this colour. */
const inkOn = (hex: string) => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16) / 255);
  return 0.299 * r + 0.587 * g + 0.114 * b > 0.66 ? "#17181a" : "#fff";
};
const pill = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
};

export default function Agenda({
  day = "Wed 18 Nov",
  events = DEFAULT_EVENTS,
  start = "10:20",
  from = 7,
  to = 21,
  clock = "24",
  needle = "#17181a",
  ink = "#17181a",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hand = useRef<HTMLSpanElement>(null);
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay);

  const lo = from * 60;
  const hi = to * 60;
  const evs = useMemo(
    () => events.map((e) => ({ ...e, s: toMin(e.start), e: toMin(e.end) })).sort((a, b) => a.s - b.s),
    [events],
  );
  const first = clamp(toMin(start), lo, hi);
  const [min, setMin] = useState(first);
  const shown = useRef(first);

  // The drum: where it is (minutes), how fast it turns (minutes / second), where it is going.
  const m = useRef(first);
  const v = useRef(0);
  const goal = useRef(first);
  const mode = useRef<"rest" | "drag" | "spring">("rest");
  const spring = useRef({ k: 120, c: 15 });
  const quiet = useRef(true);
  const pawl = useRef({ a: 0, v: 0 }); // the needle's lean, degrees
  const grow = useRef<number[]>([]);
  const geo = useRef({ w: 0, dpr: 1, font: "sans-serif" });
  const raf = useRef(0);
  const last = useRef(0);
  const lastTick = useRef(0);
  const live = useRef({ evs, lo, hi, clock, ink, onChange });
  live.current = { evs, lo, hi, clock, ink, onChange };

  const label = (t: number, c = clock) => {
    const h = Math.floor(t / 60);
    const mm = Math.round(t - h * 60);
    return c === "12" ? `${h % 12 || 12}:${pad(mm)}` : `${pad(h)}:${pad(mm)}`;
  };
  const at = (t: number) => live.current.evs.findIndex((e) => t >= e.s && t < e.e);
  const pxPerMin = () => (geo.current.w / 2 / Math.sin(EDGE)) * PER_MIN;
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const draw = () => {
    const cv = canvas.current;
    const g = cv?.getContext("2d");
    const { w, dpr, font } = geo.current;
    if (!cv || !g || !w) return;
    const L = live.current;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, w, DRUM_H);
    const cx = w / 2;
    const R = cx / Math.sin(EDGE);
    g.textAlign = "center";
    g.textBaseline = "middle";
    // the hours: ticks that crowd together as the rim turns away
    for (let t = L.lo; t <= L.hi; t += 15) {
      const th = (t - m.current) * PER_MIN;
      if (Math.abs(th) > LIM) continue;
      const x = cx + R * Math.sin(th);
      const c = Math.cos(th);
      const hour = t % 60 === 0;
      const lit = Math.pow(c, 1.4);
      g.fillStyle = L.ink;
      g.globalAlpha = lit * (hour ? 0.85 : 0.3);
      pill(g, x - 0.75, 26, 1.5, hour ? 20 : t % 30 === 0 ? 12 : 7, 0.75);
      g.fill();
      if (hour) {
        g.save();
        g.translate(x, 10);
        g.scale(Math.max(0.2, c), 1);
        g.globalAlpha = lit * 0.62;
        g.font = `500 13px ${font}`;
        g.fillText(L.clock === "12" ? `${(t / 60) % 12 || 12}${t < 720 ? "am" : "pm"}` : pad(t / 60), 0, 0);
        g.restore();
      }
    }
    // the events: bands on the rim; the one under the needle stands taller
    L.evs.forEach((e, i) => {
      const a = clamp((e.s - m.current) * PER_MIN, -LIM, LIM);
      const b = clamp((e.e - m.current) * PER_MIN, -LIM, LIM);
      const x0 = cx + R * Math.sin(a) + 1.5;
      const x1 = cx + R * Math.sin(b) - 1.5;
      if (x1 - x0 < 1.5) return;
      const on = grow.current[i] ?? 0;
      const hgt = 20 + 14 * on;
      const lit = Math.pow(Math.cos((a + b) / 2), 1.2);
      g.globalAlpha = lit * (0.8 + 0.2 * on);
      g.fillStyle = e.color;
      pill(g, x0, 76 - hgt / 2, x1 - x0, hgt, Math.min(8 + 4 * on, (x1 - x0) / 2));
      g.fill();
      g.font = `500 12px ${font}`;
      if (x1 - x0 > g.measureText(e.title).width + 12) {
        g.globalAlpha = lit * (0.75 + 0.25 * on);
        g.fillStyle = inkOn(e.color);
        g.fillText(e.title, (x0 + x1) / 2, 76.5);
      }
    });
    g.globalAlpha = 1;
  };

  const frame = (now: number) => {
    const dt = Math.min(0.032, (now - last.current) / 1000 || 0.016);
    last.current = now;
    const L = live.current;
    const before = m.current;
    let alive = false;
    if (mode.current === "spring") {
      if (reduced()) {
        m.current = goal.current;
        v.current = 0;
        mode.current = "rest";
      } else {
        const { k, c } = spring.current;
        for (let i = 0; i < 2; i++) {
          v.current += (-k * (m.current - goal.current) - c * v.current) * (dt / 2);
          m.current += v.current * (dt / 2);
        }
        if (Math.abs(m.current - goal.current) < 0.04 && Math.abs(v.current) < 0.5) {
          m.current = goal.current;
          v.current = 0;
          mode.current = "rest";
        } else alive = true;
      }
    } else if (mode.current === "drag") {
      v.current *= 0.84;
      alive = true;
    }
    // a quarter hour went under the needle: it kicks, and ticks
    const dir = Math.sign(m.current - before);
    if (dir && Math.floor(m.current / 15) !== Math.floor(before / 15)) {
      pawl.current.v -= dir * 70;
      if (!quiet.current && now - lastTick.current > 30) {
        lastTick.current = now;
        blip({ f: 1650, d: 0.012, g: 0.014, type: "triangle" });
      }
    }
    const cur = at(m.current);
    if (cur >= 0 && cur !== at(before) && !quiet.current) blip({ f: 560, to: 840, d: 0.045, g: 0.04 });
    // the needle leans with the speed and springs back
    const p = pawl.current;
    const lean = clamp(-v.current * pxPerMin() * 0.009, -13, 13);
    p.v += (-420 * (p.a - lean) - 19 * p.v) * dt;
    p.a += p.v * dt;
    if (Math.abs(p.a) < 0.04 && Math.abs(p.v) < 0.4 && lean === 0) p.a = p.v = 0;
    else alive = true;
    if (hand.current) hand.current.style.transform = `rotate(${p.a.toFixed(2)}deg)`;
    L.evs.forEach((_, i) => {
      const on = i === cur ? 1 : 0;
      const g0 = grow.current[i] ?? on;
      const g1 = g0 + (on - g0) * Math.min(1, dt * 13);
      grow.current[i] = Math.abs(on - g1) < 0.01 ? on : g1;
      if (grow.current[i] !== on) alive = true;
    });
    draw();
    const r = clamp(Math.round(m.current), L.lo, L.hi);
    if (r !== shown.current) {
      shown.current = r;
      setMin(r);
      if (!quiet.current) L.onChange?.(r, L.evs[at(r)] ?? null);
    }
    raf.current = alive ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(frame);
  };
  /** Wind the drum to minute t. */
  const go = (t: number, soft = false) => {
    goal.current = clamp(t, lo, hi);
    quiet.current = soft;
    spring.current = soft ? { k: 34, c: 8.6 } : { k: 120, c: 15 };
    mode.current = "spring";
    kick();
  };

  // Size the canvas to the block, and draw the first frame.
  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const fit = () => {
      const w = el.clientWidth;
      const dpr = Math.min(3, window.devicePixelRatio || 1);
      geo.current = { w, dpr, font: getComputedStyle(el).fontFamily || "sans-serif" };
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(DRUM_H * dpr);
      grow.current = live.current.evs.map((_, i) => (i === at(m.current) ? 1 : 0));
      draw();
    };
    fit();
    const ro = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fit);
    ro?.observe(el);
    let gone = false;
    void document.fonts?.ready.then(() => !gone && draw());
    return () => {
      gone = true;
      ro?.disconnect();
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    grow.current = evs.map((_, i) => (i === at(m.current) ? 1 : 0));
    draw();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [evs, clock, ink, lo, hi]);
  useEffect(() => {
    go(toMin(start), true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  // Idle: wind to the middle of the next event; after the last one, all the way back.
  useEffect(() => {
    if (!idle || evs.length === 0) return;
    const id = window.setInterval(() => {
      const stops = evs.map((e) => Math.round((e.s + e.e) / 2 / 5) * 5);
      go(stops.find((s) => s > goal.current + 1) ?? stops[0], true);
    }, 2500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle, evs]);

  const drag = useRef<{ x: number; m0: number; moved: number; onRim: boolean; trail: { t: number; m: number }[] } | null>(null);
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const cv = canvas.current?.getBoundingClientRect();
    drag.current = { x: e.clientX, m0: m.current, moved: 0, onRim: !!cv && e.clientY >= cv.top, trail: [{ t: e.timeStamp, m: m.current }] };
    mode.current = "drag";
    quiet.current = false;
    v.current = 0;
    kick();
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    let t = d.m0 - (e.clientX - d.x) / pxPerMin();
    if (t < lo) t = lo - (lo - t) * 0.3; // past the ends it resists
    if (t > hi) t = hi + (t - hi) * 0.3;
    const prev = d.trail[d.trail.length - 1];
    v.current = (t - m.current) / (Math.max(1, e.timeStamp - prev.t) / 1000);
    m.current = t;
    d.moved = Math.max(d.moved, Math.abs(e.clientX - d.x));
    d.trail.push({ t: e.timeStamp, m: t });
    if (d.trail.length > 8) d.trail.shift();
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (d.moved < 5) {
      // a click on the rim: bring that time under the needle
      const r = root.current!.getBoundingClientRect();
      const R = r.width / 2 / Math.sin(EDGE);
      const th = Math.asin(clamp((e.clientX - r.left - r.width / 2) / R, -1, 1));
      v.current = 0;
      go(d.onRim ? Math.round((m.current + th / PER_MIN) / 5) * 5 : Math.round(m.current / 5) * 5);
      return;
    }
    // the throw: speed over the last ~90ms; it lands on the quarter hour that speed carries it to
    const end = d.trail[d.trail.length - 1];
    const from0 = d.trail.find((s) => e.timeStamp - s.t < 90) ?? end;
    const stale = e.timeStamp - end.t > 80;
    v.current = stale ? 0 : clamp((end.m - from0.m) / (Math.max(16, end.t - from0.t) / 1000), -2600, 2600);
    go(Math.round((m.current + v.current * 0.24) / 15) * 15);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const here = goal.current;
    let t: number | null = null;
    if (e.key === "ArrowRight") t = Math.floor(here / 15) * 15 + 15;
    else if (e.key === "ArrowLeft") t = Math.ceil(here / 15) * 15 - 15;
    else if (e.key === "PageUp") t = here + 60;
    else if (e.key === "PageDown") t = here - 60;
    else if (e.key === "Home") t = lo;
    else if (e.key === "End") t = hi;
    else if (e.key === "ArrowDown") t = evs.find((x) => x.s > here)?.s ?? here;
    else if (e.key === "ArrowUp") t = [...evs].reverse().find((x) => x.s < here)?.s ?? here;
    if (t === null) return;
    e.preventDefault();
    go(t);
  };

  const cur = evs.findIndex((e) => min >= e.s && min < e.e);
  const ev = cur >= 0 ? evs[cur] : null;
  const next = evs.find((e) => e.s > min);
  const span = (d: number) => (d >= 60 ? `${Math.floor(d / 60)} h${d % 60 ? ` ${d % 60} min` : ""}` : `${d} min`);
  const title = ev ? ev.title : next ? `Free until ${label(next.s)}` : "Free";
  const meta = ev
    ? `${label(ev.s)} – ${label(ev.e)} · ${span(ev.e - min)} left`
    : next
      ? `Then ${next.title} · in ${span(next.s - min)}`
      : "Nothing else today";

  return (
    <div
      ref={root}
      className="ag-root"
      role="slider"
      tabIndex={0}
      aria-label={`Agenda, ${day}`}
      aria-orientation="horizontal"
      aria-valuemin={lo}
      aria-valuemax={hi}
      aria-valuenow={min}
      aria-valuetext={`${label(min)}${clock === "12" ? (min < 720 ? " am" : " pm") : ""}, ${title}`}
      style={{ "--ag-ink": ink, "--ag-needle": needle } as CSSProperties}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onKeyDown={onKey}
    >
      <style>{css}</style>
      <p className="ag-day">{day}</p>
      <p className="ag-time">
        {label(min)}
        {clock === "12" && <span className="ag-ampm">{min < 720 ? "am" : "pm"}</span>}
      </p>
      <p className="ag-title" data-free={!ev || undefined}>
        <span key={cur >= 0 ? cur : `f${next?.s ?? "x"}`} className="ag-title-in">
          {ev && <i className="ag-dot" style={{ background: ev.color }} />}
          {title}
        </span>
      </p>
      <p className="ag-meta">{meta}</p>
      <div className="ag-drum">
        <canvas ref={canvas} className="ag-canvas" aria-hidden />
      </div>
      <span ref={hand} className="ag-needle" aria-hidden />
    </div>
  );
}

const css = `
.ag-root {
  position: relative;
  width: min(100%, 540px);
  min-width: 280px;
  font-family: inherit;
  color: var(--ag-ink);
  text-align: center;
  cursor: grab;
  touch-action: pan-y;
  outline: 0;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
.ag-root:active { cursor: grabbing; }
.ag-day { margin: 0; font-size: 13px; font-weight: 500; line-height: 18px; opacity: 0.5; }
.ag-time {
  margin: 2px 0 0;
  font-size: 62px;
  font-weight: 500;
  line-height: 62px;
  letter-spacing: -0.035em;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum";
}
.ag-ampm { margin-left: 4px; font-size: 18px; font-weight: 500; letter-spacing: 0; opacity: 0.5; }
.ag-title {
  margin: 6px 0 0;
  height: 32px;
  overflow: hidden;
  font-size: 22px;
  font-weight: 500;
  line-height: 32px;
  letter-spacing: -0.015em;
  white-space: nowrap;
}
.ag-title[data-free] { opacity: 0.45; }
.ag-title-in { display: inline-flex; align-items: center; gap: 9px; animation: ag-roll 420ms cubic-bezier(.3, 1.45, .5, 1); }
@keyframes ag-roll { from { transform: translateY(26px); opacity: 0; } }
.ag-dot { width: 10px; height: 10px; border-radius: 50%; flex: none; }
.ag-meta {
  margin: 0;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  opacity: 0.55;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.ag-drum { height: ${DRUM_H}px; margin-top: 30px; }
.ag-canvas {
  display: block;
  width: 100%;
  height: ${DRUM_H}px;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent);
}
/* the needle: fixed, hung from a pin above the rim */
.ag-needle {
  position: absolute;
  left: calc(50% - 1px);
  bottom: ${DRUM_H - 54}px;
  width: 2px;
  height: 72px;
  border-radius: 1px;
  background: var(--ag-needle);
  transform-origin: 50% 4px;
  pointer-events: none;
}
.ag-needle::before {
  content: "";
  position: absolute;
  left: -3px;
  top: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--ag-needle);
}
.ag-root:focus-visible .ag-needle::before { outline: 2px solid var(--ag-needle); outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .ag-title-in { animation: none; }
}
`;
