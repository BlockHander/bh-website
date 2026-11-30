"use client";
// Construct Design · rouse. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=rouse

/**
 * ROUSE · iPhone app screen (Productivity)
 *
 * An alarm clock made of glass. A portrait lit in two colours fills the
 * screen; a thick frosted panel lies over the face and holds everything.
 *
 *   the glass      no backdrop-filter anywhere. The panel and every card carry
 *                  a second, blurred copy of the picture, lined up with the
 *                  real one behind them. The picture drifts and leans a
 *                  little to the pointer, and the frost moves with it; the
 *                  edge of the panel bends it more than the middle does, so
 *                  the glass looks thick
 *   the cards      one per alarm, swiped sideways. The round key switches it:
 *                  it springs, and the card's frost goes from bright to dim
 *                  while the time greys. Tap a card and the ruler runs to its
 *                  time
 *   the ruler      a black pill of ticks with a red needle. Drag it: it keeps
 *                  its speed, slows, and settles on five minutes. The nearest
 *                  alarm that is on takes the needle's colour
 *   the orb        a ball of glass, drawn in CSS: the two lights of the
 *                  picture upside down inside it. Press: it squashes and the
 *                  plus folds into a tick
 *   the two rows   of rings at the top are a quiet clock for the time under
 *                  the needle: hours on the first row, five-minute steps on
 *                  the second
 *   the week       under the panel: the days the chosen alarm repeats
 *
 * Left alone, the screen plays itself (silently), and stops for six seconds
 * whenever someone touches it.
 *
 * One file, React only; Inter Tight from Google Fonts; two pictures (the
 * portrait and the same picture blurred).
 *
 *   <Rouse />
 *   <Rouse accent="#2f6bff" veil={20} />
 *
 * Props
 *   accent    the needle and the next alarm's card            "#ff3d24"
 *   veil      how milky the glass is, 0 to 40 (% of white)    14
 *   portrait  the picture behind everything                   "/design/apps/rouse/portrait.webp"
 *   frost     the same picture, blurred (a 370 px wide copy
 *             blurred by 22 px is enough). Leave it out with
 *             your own portrait and the screen blurs it live  "/design/apps/rouse/frost.webp"
 *   sound     a click per five minutes, a note on a switch    true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab through the cards, their switches, the ruler and the days.
 * On the ruler, Left and Right move five minutes, Shift with them an hour,
 * Home goes back to now. Reduced motion: the picture holds still, the ruler
 * jumps instead of gliding, nothing plays by itself.
 * DEMO: the self-play puts the switches back the way they started. Remove
 * the `play` effect in a real app.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  veil?: number;
  portrait?: string;
  frost?: string;
  sound?: boolean;
};

type Alarm = { id: string; label: string; at: number; on: boolean; days: number[] };

const PORTRAIT = "/design/apps/rouse/portrait.webp";
const FROST = "/design/apps/rouse/frost.webp";
const NOW = 9 * 60 + 41; // the status bar's 9:41
const PPM = 3; // px of ruler per minute
const DAY = 1440;
const CARD = 150;
const GAP = 8;
const TOP = 244; // where the panel starts on the screen
const STOPS = [0, CARD + GAP, 283]; // where the row of cards may rest
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const ALARMS: Alarm[] = [
  { id: "standup", label: "Stand-up", at: 10 * 60 + 15, on: true, days: [1, 1, 1, 1, 1, 0, 0] },
  { id: "lunch", label: "Lunch run", at: 12 * 60 + 30, on: true, days: [1, 0, 1, 0, 1, 0, 0] },
  { id: "pickup", label: "School pickup", at: 15 * 60 + 45, on: false, days: [1, 1, 1, 1, 1, 0, 0] },
  { id: "wind", label: "Wind down", at: 22 * 60 + 30, on: true, days: [1, 1, 1, 1, 1, 1, 1] },
];

const mod = (n: number, m: number) => ((n % m) + m) % m;
/** A half-hour mark is hidden under the bright time, comes up beside it, and goes again before the pill ends. */
const fade = (px: number) => Math.max(0, Math.min(1, (px - 38) / 14, (94 - px) / 24));
const two = (n: number) => String(n).padStart(2, "0");
const clock = (min: number) => {
  const m = mod(Math.round(min), DAY);
  return `${two(Math.floor(m / 60))}:${two(m % 60)}`;
};
const short = (min: number) => {
  const m = mod(Math.round(min), DAY);
  return `${Math.floor(m / 60)}:${two(m % 60)}`;
};
const until = (at: number) => {
  const d = mod(at - NOW, DAY);
  const h = Math.floor(d / 60);
  return h ? `in ${h} h ${d % 60} min` : `in ${d} min`;
};
const repeats = (d: number[]) => {
  const s = d.join("");
  if (s === "1111111") return "Every day";
  if (s === "1111100") return "Weekdays";
  if (s === "0000011") return "Weekends";
  if (s === "0000000") return "Once";
  return `${d.filter(Boolean).length} days a week`;
};

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

/* The picture, drawn at the screen's own place wherever it is used: once
   sharp behind everything, and once blurred inside every piece of glass
   (`left`/`top` say where that piece sits on the screen). */
function Picture({ src, left = 0, top = 0, live }: { src: string; left?: number; top?: number; live?: boolean }) {
  return (
    <span className="rse-at" style={{ left: -left, top: -top }} aria-hidden>
      <span className="rse-lean">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={live ? "rse-img rse-live" : "rse-img"} src={src} alt="" draggable={false} />
      </span>
    </span>
  );
}

export default function Rouse({ accent = "#ff3d24", veil = 14, portrait = PORTRAIT, frost, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const rulerEl = useRef<HTMLDivElement>(null);
  const rowEl = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [alarms, setAlarms] = useState(ALARMS);
  const [minute, setMinute] = useState(NOW); // the whole minute under the needle
  const [scroll, setScroll] = useState(0); // where the row of cards rests
  const [pop, setPop] = useState<Record<string, number>>({});
  const [added, setAdded] = useState(false); // the orb shows a tick for a moment
  const [hit, setHit] = useState(0); // restarts the orb's squash
  const touched = useRef(-1e9);

  // The blurred copy: ours for our picture; with someone else's picture and no blurred copy, blur theirs live.
  const frostSrc = frost ?? (portrait === PORTRAIT ? FROST : portrait);
  const liveBlur = !frost && portrait !== PORTRAIT;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  /* ------------------------------------------------------------ the ruler
     One number, `pos` (minutes, not wrapped), moved by the finger, by its own
     speed, or toward a target. Each frame writes it to a CSS variable; React
     only hears about it when the whole minute changes. */
  const pos = useRef(NOW);
  const vel = useRef(0); // minutes per second
  const goal = useRef<{ to: number; from: number; t0: number; ms: number } | null>(null);
  const settle = useRef<number | null>(null);
  const raf = useRef(0);
  const last = useRef(0);
  const shown = useRef(NOW);
  const loud = useRef(false); // true while the visitor (not the self-play) moves the ruler
  const lastTick = useRef(0);

  const paint = useCallback(() => {
    rulerEl.current?.style.setProperty("--rse-o", `${(pos.current * PPM).toFixed(2)}px`);
    const m = Math.round(pos.current);
    if (m !== shown.current) {
      if (loud.current && Math.floor(m / 5) !== Math.floor(shown.current / 5)) {
        const t = performance.now();
        if (t - lastTick.current > 26) {
          lastTick.current = t;
          blip([{ f: 2300, to: 1700, d: 0.012, g: 0.02, type: "triangle" }]);
        }
      }
      shown.current = m;
      setMinute(m);
    }
  }, [blip]);

  const frame = useCallback(
    (t: number) => {
      const dt = Math.min(0.05, (t - last.current) / 1000 || 0.016);
      last.current = t;
      let more = false;
      const g = goal.current;
      if (g) {
        const k = Math.min(1, (t - g.t0) / g.ms);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        pos.current = g.from + (g.to - g.from) * e;
        if (k >= 1) goal.current = null;
        else more = true;
      } else if (settle.current !== null) {
        const d = settle.current - pos.current;
        pos.current += d * (1 - Math.exp(-13 * dt));
        if (Math.abs(d) < 0.02) {
          pos.current = settle.current;
          settle.current = null;
          loud.current = false;
        } else more = true;
      } else if (Math.abs(vel.current) > 0) {
        pos.current += vel.current * dt;
        vel.current *= Math.exp(-3.4 * dt);
        if (Math.abs(vel.current) < 14) {
          vel.current = 0;
          settle.current = Math.round(pos.current / 5) * 5; // the soft snap to five minutes
        }
        more = true;
      }
      paint();
      raf.current = more ? requestAnimationFrame(frame) : 0;
    },
    [paint],
  );
  const run = useCallback(() => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(frame);
  }, [frame]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  /** Carry the ruler to a time of day by the short way round. */
  const glide = useCallback(
    (at: number, quiet = true) => {
      const here = pos.current;
      const d = mod(at - here + DAY / 2, DAY) - DAY / 2;
      vel.current = 0;
      settle.current = null;
      loud.current = !quiet;
      if (calm) {
        pos.current = here + d;
        goal.current = null;
        paint();
        return;
      }
      goal.current = { from: here, to: here + d, t0: performance.now(), ms: Math.max(520, Math.min(1500, Math.abs(d) * 4.2)) };
      run();
    },
    [calm, paint, run],
  );

  const drag = useRef<{ x: number; pos: number; t: number; lx: number; id: number } | null>(null);
  const rulerDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    goal.current = null;
    settle.current = null;
    vel.current = 0;
    loud.current = true;
    drag.current = { x: e.clientX, pos: pos.current, t: performance.now(), lx: e.clientX, id: e.pointerId };
    e.currentTarget.dataset.held = "true";
  };
  const rulerMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const t = performance.now();
    const scale = (root.current?.getBoundingClientRect().width ?? 393) / 393; // the gallery may scale the phone
    pos.current = d.pos - (e.clientX - d.x) / scale / PPM;
    const dt = (t - d.t) / 1000;
    if (dt > 0.008) {
      const v = -((e.clientX - d.lx) / scale / PPM) / dt;
      vel.current = vel.current * 0.6 + v * 0.4;
      d.t = t;
      d.lx = e.clientX;
    }
    paint();
  };
  const rulerUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.dataset.held = "false";
    if (performance.now() - d.t > 90) vel.current = 0; // it was held still before letting go
    vel.current = Math.max(-2400, Math.min(2400, vel.current));
    if (Math.abs(vel.current) < 14 || calm) {
      vel.current = 0;
      settle.current = Math.round(pos.current / 5) * 5;
    }
    run();
  };
  const rulerKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 60 : 5;
    let to: number | null = null;
    const here = settle.current ?? Math.round(pos.current / 5) * 5; // a second press adds to the first
    if (e.key === "ArrowRight" || e.key === "ArrowUp") to = here + step;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = here - step;
    else if (e.key === "Home") {
      e.preventDefault();
      glide(NOW, false);
      return;
    }
    if (to === null) return;
    e.preventDefault();
    goal.current = null;
    vel.current = 0;
    loud.current = true;
    if (calm) {
      pos.current = to;
      paint();
      loud.current = false;
    } else {
      settle.current = to;
      run();
    }
  };

  /* ---------------------------------------------------------------- state */
  const day = mod(minute, DAY);
  // `chosen`: the alarm nearest the needle (the week below is its week). `lit`: the nearest one that is on.
  const [chosen, lit] = useMemo(() => {
    let best = 0;
    let far = Infinity;
    let bestOn = -1;
    let farOn = Infinity;
    alarms.forEach((a, i) => {
      const d = Math.abs(mod(a.at - day + DAY / 2, DAY) - DAY / 2);
      if (d < far) {
        far = d;
        best = i;
      }
      if (a.on && d < farOn) {
        farOn = d;
        bestOn = i;
      }
    });
    return [best, bestOn];
  }, [alarms, day]);

  // The row follows the chosen card.
  useEffect(() => {
    setScroll(Math.min(chosen * (CARD + GAP), STOPS[STOPS.length - 1]));
  }, [chosen]);

  const latest = useRef(alarms);
  latest.current = alarms;
  const flip = useCallback(
    (i: number, to?: boolean, quiet = false) => {
      const next = to ?? !latest.current[i].on;
      if (next === latest.current[i].on) return;
      setAlarms((list) => list.map((a, j) => (j === i ? { ...a, on: next } : a)));
      setPop((p) => ({ ...p, [ALARMS[i].id]: (p[ALARMS[i].id] ?? 0) + 1 }));
      if (!quiet) blip(next ? [{ f: 620, to: 930, d: 0.055, g: 0.04 }] : [{ f: 560, to: 350, d: 0.055, g: 0.035 }]);
    },
    [blip],
  );
  const undo = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(undo.current), []);
  const add = useCallback(
    (quiet = false) => {
      setAdded(true);
      setHit((n) => n + 1);
      clearTimeout(undo.current);
      undo.current = setTimeout(() => setAdded(false), 1700); // DEMO: back to a plus
      if (!quiet) blip([{ f: 520, to: 1040, d: 0.055, g: 0.04 }]);
    },
    [blip],
  );
  const toggleDay = (d: number) => {
    setAlarms((list) => list.map((a, j) => (j === chosen ? { ...a, days: a.days.map((v, k) => (k === d ? (v ? 0 : 1) : v)) } : a)));
    blip([{ f: 1500, d: 0.02, g: 0.025 }]);
  };

  /* ------------------------------------------------- the row of cards: swipe */
  const swipe = useRef<{ x: number; from: number; id: number; moved: boolean } | null>(null);
  const moved = useRef(false);
  const rowDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    swipe.current = { x: e.clientX, from: scroll, id: e.pointerId, moved: false };
    moved.current = false;
  };
  const rowMove = (e: RPointerEvent<HTMLDivElement>) => {
    const s = swipe.current;
    const el = rowEl.current;
    if (!s || s.id !== e.pointerId || !el) return;
    const scale = (root.current?.getBoundingClientRect().width ?? 393) / 393;
    const dx = (e.clientX - s.x) / scale;
    if (!s.moved && Math.abs(dx) < 6) return;
    if (!s.moved) {
      s.moved = true;
      moved.current = true;
      el.setPointerCapture(e.pointerId);
      el.dataset.held = "true";
    }
    let x = s.from - dx;
    const max = STOPS[STOPS.length - 1];
    if (x < 0) x = x * 0.35;
    if (x > max) x = max + (x - max) * 0.35; // it stretches a little past each end
    el.style.setProperty("--rse-x", `${x.toFixed(1)}px`);
  };
  const rowUp = (e: RPointerEvent<HTMLDivElement>) => {
    const s = swipe.current;
    const el = rowEl.current;
    swipe.current = null;
    if (!s || !el || !s.moved) return;
    el.dataset.held = "false";
    const x = parseFloat(el.style.getPropertyValue("--rse-x")) || 0;
    const to = STOPS.reduce((a, b) => (Math.abs(b - x) < Math.abs(a - x) ? b : a));
    el.style.setProperty("--rse-x", `${to}px`);
    setScroll(to);
    blip([{ f: 900, d: 0.018, g: 0.02 }]);
  };
  // React owns the resting place; the finger writes the variable directly while it drags.
  useEffect(() => {
    rowEl.current?.style.setProperty("--rse-x", `${scroll}px`);
  }, [scroll]);

  /* -------------------------------------------------------------- self-play
     Left alone: the ruler is carried to another alarm, a switch is thrown and
     put back. Silent, and it waits six seconds after any touch. */
  useEffect(() => {
    if (!live || calm) return;
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const steps: [number, () => void][] = [
      [2200, () => glide(ALARMS[1].at)],
      [1700, () => flip(2, true, true)],
      [1400, () => flip(1, false, true)],
      [1300, () => flip(1, true, true)],
      [1600, () => glide(ALARMS[3].at)],
      [2200, () => flip(2, false, true)],
      [1500, () => glide(NOW)],
      [1900, () => add(true)],
    ];
    const next = () => {
      const [wait, act] = steps[i % steps.length];
      id = setTimeout(() => {
        if (performance.now() - touched.current >= 6000 && !drag.current && !swipe.current) {
          act();
          i += 1;
        }
        next();
      }, wait);
    };
    next();
    return () => clearTimeout(id);
  }, [live, calm, glide, flip, add]);

  // The picture leans a little to the pointer; every copy of it reads the same two numbers.
  const lean = (e: RPointerEvent<HTMLDivElement>) => {
    const el = root.current;
    if (!el || e.pointerType !== "mouse" || calm) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--rse-px", Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)).toFixed(3));
    el.style.setProperty("--rse-py", Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)).toFixed(3));
  };
  const rest = () => {
    root.current?.style.setProperty("--rse-px", "0");
    root.current?.style.setProperty("--rse-py", "0");
  };

  const hour12 = Math.floor(day / 60) % 12 || 12;
  const fives = Math.floor((day % 60) / 5);
  const sel = alarms[chosen];
  const onCount = alarms.filter((a) => a.on).length;
  // the half-hour marks near the needle
  const base = Math.round(minute / 30);
  const marks = [-3, -2, -1, 0, 1, 2, 3].map((k) => (base + k) * 30);

  return (
    <div
      ref={root}
      className="rse-root"
      data-live={live}
      data-blur={liveBlur}
      style={{ "--rse-accent": accent, "--rse-veil": Math.max(0, Math.min(40, veil)) / 100 } as CSSProperties}
      onPointerMove={lean}
      onPointerLeave={rest}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <Picture src={portrait} live />
      <span className="rse-scrim" aria-hidden />
      <StatusBar />

      <header className="rse-head">
        <strong>Rouse</strong>
        <span>Thu 20 Nov</span>
      </header>

      {/* the quiet clock: hours, then five-minute steps */}
      <div className="rse-dots" role="img" aria-label={`The needle is on ${clock(minute)}`}>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={`h${i}`} data-on={i < hour12} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <i key={`m${i}`} data-on={i < fives} />
        ))}
      </div>

      <section className="rse-panel" aria-label="Alarms">
        <span className="rse-frost">
          {/* the edge of the slab bends the picture more than its middle does */}
          <span className="rse-edge">
            <Picture src={frostSrc} left={12} top={TOP} />
          </span>
          <span className="rse-mid">
            <Picture src={frostSrc} left={12} top={TOP} />
          </span>
        </span>
        <span className="rse-milk" aria-hidden />
        <span className="rse-rim" aria-hidden />

        <h1 className="rse-title">Alarms</h1>
        <p className="rse-count" role="status">
          {onCount} of {alarms.length} on
        </p>

        <div className="rse-window">
          <div ref={rowEl} className="rse-row" onPointerDown={rowDown} onPointerMove={rowMove} onPointerUp={rowUp} onPointerCancel={rowUp} onClickCapture={(e) => moved.current && (e.stopPropagation(), e.preventDefault(), (moved.current = false))}>
            {alarms.map((a, i) => (
              <article key={a.id} className="rse-card" data-on={a.on} data-next={i === lit} data-near={i === chosen} style={{ left: i * (CARD + GAP) }}>
                <span className="rse-cfrost" aria-hidden>
                  <span className="rse-back">
                    <Picture src={frostSrc} left={26 + i * (CARD + GAP)} top={TOP + 82} />
                  </span>
                </span>
                <span className="rse-ctint" aria-hidden />
                <span className="rse-crim" aria-hidden />
                <button type="button" className="rse-go" aria-label={`${a.label}, ${clock(a.at)}. Move the ruler here`} onClick={() => (glide(a.at, false), blip([{ f: 1200, d: 0.02, g: 0.025 }]))}>
                  <span className="rse-label">{a.label}</span>
                  <span className="rse-time">{clock(a.at)}</span>
                </button>
                <button type="button" className="rse-sw" aria-pressed={a.on} aria-label={`${a.label} alarm`} onClick={() => flip(i)}>
                  <span key={pop[a.id] ?? 0} className={pop[a.id] ? "rse-sw-in rse-sw-pop" : "rse-sw-in"}>
                    {a.on ? "ON" : "OFF"}
                  </span>
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="rse-bar">
          <button type="button" className="rse-key" aria-label="Back to now" onClick={() => (glide(NOW, false), blip([{ f: 1200, d: 0.02, g: 0.025 }]))}>
            <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
              <rect x="4" y="5.5" width="16" height="14" rx="3.5" />
              <path d="M8 3.5v4M16 3.5v4M8 11.5h8M8 15.2h5" />
            </svg>
          </button>

          <div
            ref={rulerEl}
            className="rse-ruler"
            role="slider"
            tabIndex={0}
            aria-label="Time"
            aria-valuemin={0}
            aria-valuemax={DAY - 1}
            aria-valuenow={day}
            aria-valuetext={clock(minute)}
            onPointerDown={rulerDown}
            onPointerMove={rulerMove}
            onPointerUp={rulerUp}
            onPointerCancel={rulerUp}
            onKeyDown={rulerKey}
          >
            <span className="rse-ticks" aria-hidden>
              <i />
            </span>
            <span className="rse-marks" aria-hidden>
              <span className="rse-strip">
                {marks.map((m) => (
                  <b key={m} style={{ left: m * PPM, opacity: fade(Math.abs(m - minute) * PPM) }}>
                    {short(m)}
                  </b>
                ))}
              </span>
            </span>
            <span className="rse-needle" aria-hidden />
            <span className="rse-now" aria-hidden>
              {short(minute)}
            </span>
          </div>

          <button type="button" className="rse-orb" aria-label="New alarm at this time" data-done={added} onClick={() => add()}>
            <span key={hit} className={hit ? "rse-ball rse-squash" : "rse-ball"}>
              {/* what the ball shows of the room: the two lights of the picture, turned over */}
              <span className="rse-orb-in" aria-hidden>
                <span className="rse-world">
                  <i className="rse-w-cool" />
                  <i className="rse-w-warm" />
                  <i className="rse-w-hot" />
                </span>
              </span>
              <span className="rse-orb-shade" aria-hidden />
              <span className="rse-orb-spec" aria-hidden />
              <span className="rse-orb-glint" aria-hidden />
              <span className="rse-glyph" aria-hidden>
                <i />
                <i />
              </span>
            </span>
          </button>
        </div>
      </section>

      <section className="rse-week" aria-label={`${sel.label} repeats`}>
        <p className="rse-week-top">
          <strong>{sel.label}</strong>
          <span>{sel.on ? `${repeats(sel.days)} · rings ${until(sel.at)}` : `${repeats(sel.days)} · off`}</span>
        </p>
        <div className="rse-days">
          {DAYS.map((d, k) => (
            <button key={k} type="button" aria-pressed={!!sel.days[k]} aria-label={DAY_NAMES[k]} onClick={() => toggleDay(k)}>
              {d}
            </button>
          ))}
        </div>
      </section>

      <span className="rse-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="rse-status" aria-hidden>
      <span className="rse-clock">9:41</span>
      <span className="rse-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.700-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;500;600;700&display=swap');

.rse-root {
  --rse-accent: #ff3d24; --rse-veil: .14; --rse-px: 0; --rse-py: 0;
  --rse-ink: #0c1613; --rse-ground: #a9c4ba;
  --rse-spring: cubic-bezier(.3,1.4,.5,1); --rse-out: cubic-bezier(.2,.8,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; background: var(--rse-ground); color: #fff;
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.rse-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.rse-root button:focus-visible, .rse-ruler:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.rse-root p, .rse-root h1 { margin: 0; padding: 0; }
.rse-root[data-live="false"] * { animation-play-state: paused !important; }

/* the picture: always laid out from the screen's top left corner, so the sharp one and every blurred copy agree */
.rse-at { position: absolute; display: block; width: 393px; height: 852px; pointer-events: none; }
.rse-lean { position: absolute; inset: 0; display: block; transform: translate3d(calc(var(--rse-px) * -7px), calc(var(--rse-py) * -4px), 0); transition: transform 600ms var(--rse-out); }
.rse-img { position: absolute; left: -26.3px; top: -38px; width: 445.3px; height: 902.3px; max-width: none; display: block; object-fit: cover; transform-origin: 50% 100%; animation: rse-drift 16s ease-in-out infinite alternate; }
@keyframes rse-drift { from { transform: translate3d(-5px, 0, 0) scale(1.012); } to { transform: translate3d(6px, 0, 0) scale(1.05); } }
.rse-root[data-blur="true"] .rse-frost .rse-img, .rse-root[data-blur="true"] .rse-cfrost .rse-img { filter: blur(26px); }

.rse-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; color: var(--rse-ink); font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.rse-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.rse-sys { display: flex; gap: 6px; align-items: center; }
.rse-sys svg { fill: currentColor; display: block; }
.rse-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

.rse-head { position: absolute; left: 24px; right: 24px; top: 64px; display: flex; align-items: baseline; justify-content: space-between; color: var(--rse-ink); }
.rse-head strong { font-size: 19px; font-weight: 700; letter-spacing: -.02em; }
.rse-head span { font-size: 14px; font-weight: 500; opacity: .55; letter-spacing: -.005em; }

/* the quiet clock */
.rse-dots { position: absolute; left: 22px; top: 108px; width: 349px; display: grid; grid-template-columns: repeat(12, 23px); gap: 7px 6.63px; }
.rse-dots i { display: block; width: 23px; height: 23px; border-radius: 50%; box-sizing: border-box; border: 1.5px solid rgba(255,255,255,.62); background: rgba(255,255,255,0); transition: background-color 380ms var(--rse-out), transform 420ms var(--rse-spring), border-color 380ms; transform: scale(.94); }
.rse-dots i[data-on="true"] { background: #fff; border-color: #fff; transform: scale(1); }

/* the panel: a blurred copy of the picture, a veil of white, a lit rim */
.rse-panel { position: absolute; left: 12px; top: ${TOP}px; width: 369px; height: 388px; border-radius: 46px; isolation: isolate;
  box-shadow: 0 34px 60px -30px rgba(4,14,11,.6), 0 3px 10px rgba(4,14,11,.14); }
.rse-frost { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; display: block; z-index: -3; }
.rse-frost { filter: saturate(1.25) brightness(1.04); }
.rse-edge, .rse-mid { position: absolute; inset: 0; display: block; }
.rse-edge { filter: brightness(1.22); }
.rse-edge .rse-lean { transform: translate3d(calc(var(--rse-px) * -11px), calc(var(--rse-py) * -7px), 0) scale(1.2); transform-origin: 196px 420px; }
.rse-mid { -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='369' height='388'><filter id='b' x='-10%25' y='-10%25' width='120%25' height='120%25'><feGaussianBlur stdDeviation='2.6'/></filter><rect x='7' y='7' width='355' height='374' rx='40' filter='url(%23b)'/></svg>") 0 0 / 100% 100% no-repeat; mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='369' height='388'><filter id='b' x='-10%25' y='-10%25' width='120%25' height='120%25'><feGaussianBlur stdDeviation='2.6'/></filter><rect x='7' y='7' width='355' height='374' rx='40' filter='url(%23b)'/></svg>") 0 0 / 100% 100% no-repeat; }
.rse-mid .rse-lean { transform: translate3d(calc(var(--rse-px) * -11px), calc(var(--rse-py) * -7px), 0) scale(1.03); transform-origin: 196px 420px; }
.rse-scrim { position: absolute; left: 0; right: 0; bottom: 0; height: 290px; pointer-events: none; background: linear-gradient(rgba(5,12,10,0), rgba(5,12,10,.5) 38%, rgba(5,12,10,.84)); }
.rse-milk { position: absolute; inset: 0; border-radius: inherit; z-index: -2; pointer-events: none;
  background: linear-gradient(160deg, rgba(255,255,255,calc(var(--rse-veil) + .08)), rgba(255,255,255,var(--rse-veil)) 45%, rgba(255,255,255,calc(var(--rse-veil) * .6)));
  box-shadow: inset 0 0 22px rgba(255,255,255,.1), inset 0 2px 3px rgba(255,255,255,.22), inset 0 -26px 36px -24px rgba(6,18,15,.36); }
.rse-milk::after { content: ""; position: absolute; inset: 0; border-radius: inherit; opacity: .2; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }
/* the rim: a hairline that is bright where the light comes from and nearly gone opposite */
.rse-rim, .rse-crim { position: absolute; inset: 0; border-radius: inherit; pointer-events: none; padding: 1.2px;
  background: linear-gradient(150deg, rgba(255,255,255,.85), rgba(255,255,255,.2) 28%, rgba(255,255,255,.06) 58%, rgba(255,255,255,.45));
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); }
.rse-rim { z-index: -1; }

.rse-title { position: absolute; left: 26px; top: 20px; font-size: 40px; font-weight: 700; letter-spacing: -.028em; line-height: 1.1; text-shadow: 0 1px 14px rgba(0,0,0,.12); }
.rse-count { position: absolute; right: 26px; top: 40px; font-size: 14px; font-weight: 500; color: rgba(255,255,255,.66); font-variant-numeric: tabular-nums; }

/* the cards */
.rse-window { position: absolute; left: 0; right: 0; top: 82px; height: 220px; overflow: hidden; border-radius: 0; }
.rse-row { position: absolute; left: 14px; top: 0; height: 220px; width: 624px; --rse-x: 0px; transform: translate3d(calc(var(--rse-x) * -1), 0, 0); transition: transform 620ms var(--rse-spring); touch-action: pan-y; }
.rse-row[data-held="true"], .rse-row[data-held="true"] .rse-back { transition: none; }
.rse-card { position: absolute; top: 0; width: 150px; height: 220px; border-radius: 36px; isolation: isolate; }
.rse-cfrost { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; display: block; z-index: -3; filter: brightness(.9) saturate(1.25); transition: filter 520ms var(--rse-out); }
/* the copy inside a card is pushed back by as much as the row has moved, so it stays on the picture */
.rse-back { position: absolute; inset: 0; display: block; transform: translate3d(var(--rse-x), 0, 0); transition: transform 620ms var(--rse-spring); }
.rse-cfrost .rse-lean { transform: translate3d(calc(var(--rse-px) * -15px), calc(var(--rse-py) * -10px), 0) scale(1.08); }
.rse-ctint { position: absolute; inset: 0; border-radius: inherit; z-index: -2; pointer-events: none; background: linear-gradient(165deg, rgba(255,255,255,.2), rgba(255,255,255,.07) 60%, rgba(255,255,255,.12)); transition: background-color 520ms var(--rse-out), opacity 520ms var(--rse-out);
  box-shadow: inset 0 0 22px rgba(255,255,255,.1), inset 0 -18px 30px -20px rgba(0,0,0,.35); }
.rse-ctint::after { content: ""; position: absolute; inset: 0; border-radius: inherit; opacity: 0; transition: opacity 520ms var(--rse-out);
  background: radial-gradient(120% 90% at 20% 8%, var(--rse-accent), color-mix(in srgb, var(--rse-accent) 55%, transparent) 62%, color-mix(in srgb, var(--rse-accent) 28%, transparent)); }
.rse-crim { z-index: -1; opacity: .8; }
.rse-card[data-on="true"][data-next="true"] .rse-cfrost { filter: brightness(1.12) saturate(1.5); }
.rse-card[data-on="true"][data-next="true"] .rse-ctint::after { opacity: .6; }
.rse-card[data-on="false"] .rse-cfrost { filter: brightness(.46) saturate(.7); }
.rse-card[data-on="false"] .rse-ctint { opacity: .35; }
.rse-card[data-on="false"][data-near="true"] .rse-crim { opacity: 1; }

.rse-go { position: absolute; inset: 0; border-radius: inherit; display: block; }
.rse-root .rse-go:focus-visible { outline-offset: -3px; }
.rse-label { position: absolute; left: 14px; right: 10px; bottom: 60px; font-size: 15.5px; font-weight: 500; letter-spacing: -.01em; color: rgba(255,255,255,.56); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color 420ms; }
.rse-time { position: absolute; left: 12px; bottom: 12px; font-size: 45px; font-weight: 300; letter-spacing: -.035em; line-height: 1; font-variant-numeric: tabular-nums; transition: color 420ms, opacity 420ms; text-shadow: 0 1px 16px rgba(0,0,0,.16); }
.rse-card[data-on="false"] .rse-time { color: rgba(255,255,255,.4); }
.rse-card[data-on="false"] .rse-label { color: rgba(255,255,255,.34); }
.rse-card[data-on="true"][data-next="true"] .rse-label { color: rgba(255,255,255,.78); }

.rse-sw { position: absolute; left: 12px; top: 12px; width: 52px; height: 52px; border-radius: 50%; z-index: 1; }
.rse-sw-in { position: absolute; inset: 0; border-radius: 50%; display: grid; place-items: center; font-size: 13px; font-weight: 700; letter-spacing: .02em; text-align: center;
  background: rgba(255,255,255,.2); box-shadow: inset 0 0 0 1px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.3); transition: background-color 420ms var(--rse-out), color 420ms, transform 160ms var(--rse-out); }
.rse-sw:active .rse-sw-in { transform: scale(.9); }
.rse-sw-pop { animation: rse-pop 520ms var(--rse-spring); }
@keyframes rse-pop { 0% { transform: scale(.78); } 100% { transform: scale(1); } }
.rse-card[data-on="true"][data-next="true"] .rse-sw-in { background: color-mix(in srgb, var(--rse-accent) 82%, #fff); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 0 rgba(255,255,255,.4), 0 6px 16px -6px var(--rse-accent); }
.rse-card[data-on="false"] .rse-sw-in { background: rgba(0,0,0,.34); color: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }

/* the bar: a glass key, the ruler, the orb */
.rse-bar { position: absolute; left: 14px; right: 14px; top: 316px; height: 58px; display: flex; gap: 10px; align-items: center; }
.rse-key { position: relative; flex: none; width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.26); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1.5px 0 rgba(255,255,255,.5), inset 0 -8px 14px -8px rgba(0,0,0,.18); transition: transform 380ms var(--rse-spring), background-color 200ms; }
.rse-key:active { transform: scale(.92); transition-duration: 110ms; background: rgba(255,255,255,.36); }
.rse-key svg { fill: none; stroke: #fff; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; display: block; }

.rse-ruler { position: relative; flex: 1; height: 58px; border-radius: 29px; background: #000; overflow: hidden; cursor: grab; touch-action: none; --rse-o: ${NOW * PPM}px;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.07), 0 10px 22px -12px rgba(0,0,0,.6); }
.rse-ruler[data-held="true"] { cursor: grabbing; }
.rse-root .rse-ruler:focus-visible { outline-offset: 3px; }
.rse-ticks, .rse-marks { position: absolute; inset: 0; display: block; pointer-events: none; }
.rse-ticks { -webkit-mask: linear-gradient(90deg, transparent 4%, #000 20%, #000 80%, transparent 96%); mask: linear-gradient(90deg, transparent 4%, #000 20%, #000 80%, transparent 96%); }
/* three sets of lines (2 minutes, 10 minutes, the hour), drawn twice: hanging from the top and standing on the bottom */
.rse-ticks i { position: absolute; left: 50%; top: 0; bottom: 0; width: 1200px; margin-left: -600px; display: block;
  --p: calc(599.5px - var(--rse-o));
  background-image:
    linear-gradient(90deg, #fff 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.85) 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 0 1px, transparent 1px),
    linear-gradient(90deg, #fff 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.85) 0 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 0 1px, transparent 1px);
  background-size: ${60 * PPM}px 15px, ${10 * PPM}px 11px, ${2 * PPM}px 6px, ${60 * PPM}px 15px, ${10 * PPM}px 11px, ${2 * PPM}px 6px;
  background-repeat: repeat-x;
  background-position: var(--p) 0, var(--p) 0, var(--p) 0, var(--p) 100%, var(--p) 100%, var(--p) 100%; }
.rse-strip { position: absolute; left: 50%; top: 0; bottom: 0; width: 0; display: block; transform: translate3d(calc(var(--rse-o) * -1), 0, 0); }
.rse-strip b { position: absolute; top: 50%; transform: translate(-50%, -50%); font-size: 13.5px; font-weight: 600; letter-spacing: -.01em; color: rgba(255,255,255,.42); font-variant-numeric: tabular-nums; white-space: nowrap; transition: opacity 140ms linear; }
.rse-needle { position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; margin-left: -1px; display: block; pointer-events: none;
  background: linear-gradient(var(--rse-accent) 0 17px, transparent 17px calc(100% - 17px), var(--rse-accent) calc(100% - 17px)); }
.rse-now { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); font-size: 14.5px; font-weight: 700; letter-spacing: -.01em; font-variant-numeric: tabular-nums; pointer-events: none; }

/* the orb: a ball of glass (font-size is its diameter, so every measure is in em). It shows the room upside
   down: the cool light where the warm one is in the picture, and the warm where the cool one is */
.rse-orb { position: relative; flex: none; width: 58px; height: 58px; border-radius: 50%; font-size: 58px; }
.rse-ball { position: absolute; inset: 0; border-radius: 50%; display: block; isolation: isolate; transform-origin: 50% 92%; transition: transform 460ms var(--rse-spring); }
.rse-orb:active .rse-ball { transform: scale(1.05, .92); transition-duration: 110ms; }
.rse-squash { animation: rse-squash 620ms var(--rse-out); }
@keyframes rse-squash { 0% { transform: scale(1.09, .86); } 38% { transform: scale(.955, 1.05); } 68% { transform: scale(1.02, .985); } 100% { transform: scale(1); } }
.rse-orb-in { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; display: block; z-index: -3; background: linear-gradient(#9fbdb2, #cfe3da 55%, #eef7f2); }
.rse-world { position: absolute; inset: -22%; display: block; transform: translate3d(calc(var(--rse-px) * -.085em), calc(var(--rse-py) * -.07em), 0) rotate(calc(var(--rse-px) * -7deg)); transition: transform 600ms var(--rse-out); }
.rse-world i { position: absolute; border-radius: 50%; display: block; }
.rse-w-cool { left: -16%; top: -10%; width: 70%; height: 96%; background: radial-gradient(closest-side, #0f8f9c 0 30%, rgba(15,143,156,.62) 64%, transparent); }
.rse-w-warm { right: -18%; top: 4%; width: 74%; height: 98%; background: radial-gradient(closest-side, #ff3d24 0 28%, rgba(255,61,36,.62) 62%, transparent); }
.rse-w-hot { left: 34%; top: 66%; width: 34%; height: 22%; background: radial-gradient(closest-side, rgba(255,250,244,.85), rgba(255,250,244,0)); }
.rse-orb-shade { position: absolute; inset: 0; border-radius: 50%; z-index: -2; pointer-events: none;
  background:
    radial-gradient(58% 40% at 60% 97%, rgba(255,255,255,.82), rgba(255,255,255,.2) 55%, transparent 72%),
    radial-gradient(circle at 34% 22%, rgba(255,255,255,.42), rgba(255,255,255,.1) 30%, transparent 50%),
    radial-gradient(closest-side, transparent 0 60%, rgba(4,26,20,.2) 80%, rgba(4,26,20,.4) 93%, rgba(255,255,255,.5) 98.5%, rgba(255,255,255,.25) 100%);
  box-shadow: inset 0 .028em .03em rgba(255,255,255,.85), inset 0 -.014em .02em rgba(255,255,255,.55), 0 .16em .26em -.14em rgba(4,18,14,.6), 0 .02em .05em rgba(4,18,14,.25); }
.rse-orb-spec { position: absolute; left: 20%; top: 9.5%; width: 36%; height: 19%; border-radius: 50%; z-index: -1; pointer-events: none;
  background: radial-gradient(closest-side, #fff 0 42%, rgba(255,255,255,.5) 72%, rgba(255,255,255,0));
  transform: translate3d(calc(var(--rse-px) * .13em), calc(var(--rse-py) * .08em), 0) rotate(calc(-30deg + var(--rse-px) * 26deg)); transition: transform 600ms var(--rse-out); }
.rse-orb-glint { position: absolute; left: 64%; top: 19%; width: 6%; height: 6%; border-radius: 50%; z-index: -1; pointer-events: none; background: radial-gradient(closest-side, #fff 0 40%, rgba(255,255,255,0)); }
.rse-glyph { position: absolute; inset: 0; display: block; filter: drop-shadow(0 .012em .03em rgba(0,0,0,.28)); }
.rse-glyph i { position: absolute; left: 33%; top: 48.2%; width: 34%; height: 3.6%; border-radius: 1em; background: #fff; transition: transform 520ms var(--rse-spring); }
.rse-glyph i:nth-child(2) { transform: rotate(90deg); }
.rse-orb[data-done="true"] .rse-glyph i:nth-child(1) { transform: translate(-.101em, .057em) rotate(45deg) scaleX(.5); }
.rse-orb[data-done="true"] .rse-glyph i:nth-child(2) { transform: translate(.057em, 0) rotate(130deg) scaleX(.9); }

/* the week */
.rse-week { position: absolute; left: 22px; right: 22px; top: 664px; }
.rse-week-top { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
.rse-week-top strong { font-size: 19px; font-weight: 700; letter-spacing: -.02em; white-space: nowrap; }
.rse-week-top span { font-size: 14px; color: rgba(255,255,255,.6); white-space: nowrap; font-variant-numeric: tabular-nums; }
.rse-days { margin-top: 16px; display: flex; justify-content: space-between; }
.rse-days button { width: 43px; height: 43px; border-radius: 50%; text-align: center; font-size: 15px; font-weight: 600; color: rgba(255,255,255,.8); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.5); transition: background-color 320ms var(--rse-out), color 320ms, transform 420ms var(--rse-spring), box-shadow 320ms; }
.rse-days button[aria-pressed="true"] { background: #fff; color: #0b0b0c; box-shadow: inset 0 0 0 1.5px #fff; }
.rse-days button:active { transform: scale(.88); transition-duration: 110ms; }

@media (prefers-reduced-motion: reduce) {
  .rse-img { animation: none !important; transform: scale(1.03); }
  .rse-lean, .rse-row, .rse-back, .rse-dots i, .rse-cfrost, .rse-ctint, .rse-ctint::after { transition-duration: 1ms !important; }
  .rse-sw-pop, .rse-squash { animation: none; }
}
`;
