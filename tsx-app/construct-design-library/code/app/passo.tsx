"use client";
// Construct Design · passo. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=passo

/**
 * PASSO · iPhone app screen (Health)
 *
 * A walking app on black, three pages, each lit by one colour of light. The
 * pill at the bottom switches them (the chosen tab widens and shows its name);
 * so does a swipe, and left alone the app walks through them by itself.
 *
 *   Steps   seven tall rounded bars on a 1K to 10K scale, today's in mint.
 *           Tap a day: its bar takes the light and the card below reads that
 *           day. D / W / M changes every figure (M is the last seven weeks:
 *           the bars become one week each). Under the chart a glass card with a green
 *           to yellow aurora coming in from its left edge, the step count
 *           huge, counting, and three small figures
 *   Plan    the next walk as two big time boxes (tap the round arrow: the slot
 *           moves half an hour), the share of the plan done, and the comet: a
 *           thick orange bar with a hot blurred tail that fills to that share,
 *           the rest of the track drawn as fine hatching. "View plan" (or the
 *           dots) goes from today to the week to the month and the comet
 *           refills. Then the weather with a sun orb: a ball of glass with an
 *           orange and blue glow, a ring of ticks turning; tap it and the day
 *           goes from sunrise to sunset. Two note cards drift along the bottom
 *   Water   a glass bottle drawn in code, its water swaying, and the day's
 *           millilitres in giant blue figures that pass behind the bottle
 *           (seen through the glass they are shifted and soft). Slide to a
 *           size, press Add: the level rises, the figure counts, the blue
 *           light under the page swells
 *
 * One file, React only; Space Grotesk from Google Fonts; no pictures.
 *
 *   <Passo />
 *   <Passo name="Mara" city="Trieste" start="water" pace={0.5} />
 *
 * Props
 *   name    who the Plan page greets                           "Ines"
 *   city    the place under the temperature                    "Porto"
 *   start   the page it opens on: "steps" | "plan" | "water"   "steps"
 *   pace    how fast it plays itself; 0 never                   1
 *   sound   soft ticks on the tabs, the slider and Add          true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab reaches everything on the page in view; on the tabs the
 * arrow keys change page; on the slider the arrow keys change the size (Home
 * and End for the ends); Enter or Space presses. Reduced motion: every page
 * finished and still, figures change without counting, nothing plays itself.
 * DEMO: left alone it adds water by itself, and the bottle goes back to the
 * morning's level once it has passed the goal. Remove `selfPlay` in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type PageName = "steps" | "plan" | "water";
type Props = {
  name?: string;
  city?: string;
  start?: PageName;
  pace?: number;
  sound?: boolean;
};

const PAGES: PageName[] = ["steps", "plan", "water"];
const W = 393;
const r2 = (n: number) => Math.round(n * 100) / 100;
/* 12,345 the same on the server and in every browser */
const comma = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/* ------------------------------------------------------------------ steps */
type Mode = "D" | "W" | "M";
const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const DAY_STEPS = [6420, 4180, 5760, 8340, 7050, 3910, 5870];
const DAY_KM = [4.7, 3.1, 4.2, 6.1, 5.1, 2.9, 4.3];
const DAY_KCAL = [257, 167, 230, 334, 282, 156, 235];
const DAY_FLOORS = [7, 3, 5, 11, 8, 2, 6];
const TODAY = 6;
const WEEKS = ["W41", "W42", "W43", "W44", "W45", "W46", "W47"];
const WEEK_AVG = [5120, 6480, 4790, 7310, 6050, 5540, 5933];
const TOTALS: Record<"W" | "M", { steps: number; km: number; kcal: number; floors: number; label: string }> = {
  W: { steps: 41530, km: 30.4, kcal: 1661, floors: 42, label: "Steps this week" },
  M: { steps: 288561, km: 211, kcal: 11542, floors: 294, label: "Steps in 7 weeks" },
};
/* the chart: 10K at y 126, 1K at y 446, the bars stand on y 452 */
const CH_TOP = 126;
const CH_STEP = 35.56;
const CH_FLOOR = 452;
const barH = (v: number) => r2(CH_FLOOR - (CH_TOP + (10 - v / 1000) * CH_STEP));
const BAR_X = [48, 95, 142, 189, 236, 283, 330];

/* ------------------------------------------------------------------- plan */
const SLOTS: [string, string, string, string][] = [
  ["6:40", "PM", "7:25", "PM"],
  ["7:10", "PM", "7:55", "PM"],
  ["7:40", "PM", "8:25", "PM"],
];
const SPANS = [
  { pct: 38, of: "of today's plan", so: "Today so far", km: "2.6km", min: "34min", steps: "3,480" },
  { pct: 61, of: "of this week", so: "This week so far", km: "16.8km", min: "221min", steps: "22,700" },
  { pct: 84, of: "of November", so: "November so far", km: "92.4km", min: "1,214min", steps: "124,600" },
];
const SUN = [
  { time: "7:12 AM", word: "Sunrise", temp: 14, sky: "Clear, light wind", hum: 72, uv: 1 },
  { time: "5:14 PM", word: "Sunset", temp: 17, sky: "Thin high cloud", hum: 64, uv: 0 },
];
const NOTES = [
  { tone: "y", text: "You walk 12% further on days that start before eight." },
  { tone: "g", text: "Three more walks and October is beaten." },
  { tone: "y", text: "Tuesday was your longest day in five weeks." },
];
/* 60 ticks round the orb, every fifth a little longer */
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const a = (i / 60) * Math.PI * 2;
  const long = i % 5 === 0;
  const r0 = long ? 59 : 61.5;
  const r1 = 66;
  return { x1: r2(85 + Math.cos(a) * r0), y1: r2(85 + Math.sin(a) * r0), x2: r2(85 + Math.cos(a) * r1), y2: r2(85 + Math.sin(a) * r1), long };
});

/* ------------------------------------------------------------------ water */
const GOAL_ML = 2400;
const BASE_ML = 1320;
const SIZES = [50, 100, 150, 200, 250, 300];
const BODY_H = 346;
const levelOf = (ml: number) => r2((0.12 + 0.74 * Math.min(1, ml / GOAL_ML)) * BODY_H);
/* the water's surface: one period of a soft wave, drawn twice so it can slide */
const WAVE = (() => {
  let d = "M0 14";
  for (let x = 0; x <= 320; x += 8) d += ` L${x} ${r2(8 + Math.sin((x / 160) * Math.PI * 2) * 3.2)}`;
  return `${d} L320 14 Z`;
})();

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
          o.stop(t + d + 0.02);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* A figure that counts to its value. `replay` going up makes it count again from a little below (a page coming in). */
function useCount(target: number, calm: boolean, replay: number, ms = 900) {
  const [v, setV] = useState(target);
  const cur = useRef(target);
  const seen = useRef({ target, replay });
  useEffect(() => {
    const was = seen.current;
    seen.current = { target, replay };
    if (was.target === target && was.replay === replay) return;
    if (calm) {
      cur.current = target;
      setV(target);
      return;
    }
    const from = was.target === target ? target * 0.78 : cur.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      cur.current = from + (target - from) * e;
      setV(cur.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, replay, calm, ms]);
  return v;
}

export default function Passo({ name = "Ines", city = "Porto", start = "steps", pace = 1, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const pageEls = useRef<(HTMLElement | null)[]>([]);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [page, setPage] = useState(Math.max(0, PAGES.indexOf(start)));
  /* how many times each page has come in: restarts its entrance */
  const [came, setCame] = useState([0, 0, 0]);
  /* touched: the app stops playing itself for six seconds */
  const [held, setHeld] = useState(false);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touch = useCallback(() => {
    setHeld(true);
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = setTimeout(() => setHeld(false), 6000);
  }, []);
  useEffect(
    () => () => {
      if (holdTimer.current) clearTimeout(holdTimer.current);
    },
    [],
  );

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

  /* ---------------------------------------------------------------- pages */
  const go = useCallback((to: number) => {
    const p = ((to % 3) + 3) % 3;
    setPage((was) => {
      if (was !== p) setCame((c) => c.map((n, i) => (i === p ? n + 1 : n)));
      return p;
    });
  }, []);
  /* a new `start` after it opened: go to that page now (its own self-play carries on from there) */
  const shownStart = useRef(start);
  useEffect(() => {
    if (shownStart.current === start) return;
    shownStart.current = start;
    const i = PAGES.indexOf(start);
    if (i >= 0) go(i);
  }, [start, go]);
  /* where a page waits: the one in view at 0, the ones before it one width to the left, the ones after it one to the
     the right. So going from Water to Steps moves one width, and the page between never crosses the screen. */
  const place = (i: number, p: number) => (i === p ? 0 : i < p ? -W : W);
  const settle = useCallback((p: number) => {
    pageEls.current.forEach((el, i) => {
      if (!el) return;
      el.style.transform = `translate3d(${i === p ? 0 : i < p ? -W : W}px,0,0)`;
      el.style.visibility = "";
    });
  }, []);
  useEffect(() => settle(page), [page, settle]);

  /* a swipe: the page and its neighbour follow the finger, then settle */
  const drag = useRef<{ id: number; x: number; y: number; on: boolean; t: number } | null>(null);
  const swipeDown = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("[data-pso-own]")) return;
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, on: false, t: performance.now() };
  };
  const swipeMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = view.current;
    if (!d || !el || d.id !== e.pointerId) return;
    /* the phone may be drawn scaled down: measure the finger in the screen's own points */
    const box = root.current?.getBoundingClientRect();
    const k = box && box.width ? W / box.width : 1;
    let dx = (e.clientX - d.x) * k;
    const dy = (e.clientY - d.y) * k;
    if (!d.on) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
      d.on = true;
      touch();
      el.classList.add("pso-drag");
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* fine */
      }
    }
    if ((page === 0 && dx > 0) || (page === 2 && dx < 0)) dx *= 0.28;
    pageEls.current.forEach((pg, i) => {
      if (!pg) return;
      const near = Math.abs(i - page) <= 1;
      pg.style.visibility = near ? "visible" : "hidden";
      if (near) pg.style.transform = `translate3d(${r2((i - page) * W + dx)}px,0,0)`;
    });
  };
  const swipeUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = view.current;
    drag.current = null;
    if (!d || !el || !d.on) return;
    const box = root.current?.getBoundingClientRect();
    const k = box && box.width ? W / box.width : 1;
    const dx = (e.clientX - d.x) * k;
    const fast = Math.abs(dx) / Math.max(1, performance.now() - d.t) > 0.45;
    el.classList.remove("pso-drag");
    let to = page;
    if (dx < -70 || (fast && dx < -24)) to = Math.min(2, page + 1);
    if (dx > 70 || (fast && dx > 24)) to = Math.max(0, page - 1);
    settle(to);
    if (to !== page) {
      blip([{ f: 520, to: 760, d: 0.04, g: 0.03 }]);
      go(to);
    }
  };

  const tabKey = (e: RKeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    touch();
    const to = Math.max(0, Math.min(2, page + (e.key === "ArrowRight" ? 1 : -1)));
    if (to !== page) {
      blip([{ f: 520, to: 760, d: 0.04, g: 0.03 }]);
      go(to);
      (root.current?.querySelectorAll<HTMLElement>(".pso-tab")[to])?.focus();
    }
  };

  /* ---------------------------------------------------------------- steps */
  const [mode, setMode] = useState<Mode>("D");
  const [day, setDay] = useState(TODAY);
  const stepsTarget = mode === "D" ? DAY_STEPS[day] : TOTALS[mode].steps;
  const kmTarget = mode === "D" ? DAY_KM[day] : TOTALS[mode].km;
  const kcalTarget = mode === "D" ? DAY_KCAL[day] : TOTALS[mode].kcal;
  const floorsTarget = mode === "D" ? DAY_FLOORS[day] : TOTALS[mode].floors;
  const stepsNow = useCount(stepsTarget, calm, came[0], 1000);
  const kmNow = useCount(kmTarget, calm, came[0], 800);
  const kcalNow = useCount(kcalTarget, calm, came[0], 800);
  const floorsNow = useCount(floorsTarget, calm, came[0], 800);
  const stepsLabel = mode === "D" ? (day === TODAY ? "Steps today" : `Steps on ${DAYS[day]}`) : TOTALS[mode].label;
  const pickMode = (m: Mode) => {
    setMode(m);
    if (m === "D") setDay(TODAY);
    blip([{ f: 660, d: 0.03, g: 0.03 }]);
  };

  /* ----------------------------------------------------------------- plan */
  const [slot, setSlot] = useState(0);
  const [span, setSpan] = useState(0);
  const [sun, setSun] = useState(0);
  const pctNow = useCount(SPANS[span].pct, calm, came[1], 900);
  const tempNow = useCount(SUN[sun].temp, calm, 0, 700);

  /* ---------------------------------------------------------------- water */
  const [size, setSize] = useState(2); // index into SIZES
  const [ml, setMl] = useState(BASE_ML);
  const [pour, setPour] = useState(0); // goes up with each Add: restarts the splash
  const mlNow = useCount(ml, calm, came[2], 1100);
  const share = Math.round((Math.min(ml, GOAL_ML) / GOAL_ML) * 100);
  const shareNow = useCount(share, calm, came[2], 900);
  const add = useCallback(
    (quiet = false) => {
      setMl((v) => v + SIZES[size]);
      setPour((n) => n + 1);
      if (!quiet) blip([{ f: 300, to: 620, d: 0.06, g: 0.04 }, { f: 780, d: 0.03, g: 0.025, at: 0.07 }]);
    },
    [size, blip],
  );
  /* the self-play reads the newest `add` through this, so changing the size does not start its page over */
  const addRef = useRef(add);
  useEffect(() => {
    addRef.current = add;
  }, [add]);
  const rail = useRef<HTMLDivElement>(null);
  const sliding = useRef(false);
  const slideTo = (clientX: number) => {
    const r = rail.current?.getBoundingClientRect();
    if (!r || !r.width) return;
    const i = Math.max(0, Math.min(SIZES.length - 1, Math.round(((clientX - r.left) / r.width) * (SIZES.length - 1))));
    setSize((was) => {
      if (was !== i) blip([{ f: 900 + i * 60, d: 0.02, g: 0.025, type: "triangle" }]);
      return i;
    });
  };
  const sliderKey = (e: RKeyboardEvent) => {
    const k = e.key;
    const to = k === "ArrowRight" || k === "ArrowUp" ? size + 1 : k === "ArrowLeft" || k === "ArrowDown" ? size - 1 : k === "Home" ? 0 : k === "End" ? SIZES.length - 1 : null;
    if (to === null) return;
    e.preventDefault();
    touch();
    const i = Math.max(0, Math.min(SIZES.length - 1, to));
    if (i !== size) blip([{ f: 900 + i * 60, d: 0.02, g: 0.025, type: "triangle" }]);
    setSize(i);
  };

  /* -------------------------------------------------------------- it plays itself
     DEMO. Each page shows what it does, then the next one comes. Any touch holds it for six seconds. */
  const selfPlay = live && !calm && !held && pace > 0;
  useEffect(() => {
    if (!selfPlay) return;
    const k = 1 / Math.max(0.25, pace);
    const ts: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) => ts.push(setTimeout(fn, ms * k));
    if (page === 0) {
      at(1500, () => setDay(3));
      at(2900, () => setMode("W"));
      at(4400, () => {
        setMode("D");
        setDay(TODAY);
      });
      at(6200, () => go(1));
    } else if (page === 1) {
      at(1900, () => setSpan(1));
      at(3500, () => setSun(1));
      at(5000, () => setSlot((s) => (s + 1) % SLOTS.length));
      at(6600, () => {
        go(2);
        setSpan(0);
        setSun(0);
      });
    } else {
      at(1300, () => setSize(4));
      at(2500, () => addRef.current(true));
      at(4500, () => setSize(2));
      at(6400, () => {
        go(0);
        /* the bottle goes back to the morning once it is nearly full */
        setMl((v) => (v + 250 > GOAL_ML ? BASE_ML : v));
      });
    }
    return () => ts.forEach(clearTimeout);
  }, [selfPlay, page, pace, go]);

  const on = (i: number) => page === i;
  const tab = (i: number) => (on(i) ? 0 : -1);
  const sp = SPANS[span];
  const sn = SUN[sun];
  const level = levelOf(ml);
  const bars = mode === "M" ? WEEK_AVG : DAY_STEPS;
  const lit = (i: number) => (mode === "D" ? (i === day ? 1 : 0) : i === 6 ? 1 : 0.42);

  return (
    <div
      ref={root}
      className={`pso-root${live ? "" : " pso-off"}${calm ? " pso-calm" : ""}`}
      onPointerDownCapture={touch}
      onKeyDownCapture={touch}
    >
      <style>{css}</style>

      <div ref={view} className="pso-view" onPointerDown={swipeDown} onPointerMove={swipeMove} onPointerUp={swipeUp} onPointerCancel={swipeUp}>
        <div className="pso-track">
          {/* ============================================================ steps */}
          <section ref={(el) => void (pageEls.current[0] = el)} className="pso-page pso-steps" aria-label="Steps" aria-hidden={!on(0)} style={{ transform: `translate3d(${place(0, page)}px,0,0)` }}>
            <div className="pso-aurora" aria-hidden>
              <i />
              <i />
              <i />
            </div>
            <div className="pso-top">
              <div className="pso-topstat">
                <b>
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
                    <circle cx="8" cy="8" r="8" fill="currentColor" />
                    <path d="M8 4.4v7.2M4.4 8h7.2" stroke="#0d0d0e" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                  1,960
                </b>
                <span>Steps ahead</span>
              </div>
              <span className="pso-rule" aria-hidden />
              <div className="pso-topstat pso-up">
                <b>
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
                    <circle cx="8" cy="8" r="8" fill="currentColor" />
                    <path d="M8 11.6V4.8M5 7.6l3-3 3 3" stroke="#0d0d0e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  50%
                </b>
                <span>Up on yesterday</span>
              </div>
              <button type="button" className="pso-chip" aria-label="Water" tabIndex={tab(0)} data-pso-own onClick={() => (blip([{ f: 520, to: 760, d: 0.04, g: 0.03 }]), go(2))}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
                  <path d="M6.4 4.5h11.2l-1.2 13.8a1.8 1.8 0 0 1-1.8 1.7H9.4a1.8 1.8 0 0 1-1.8-1.7Z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M7.3 10.5h9.4l-.7 7.6a1 1 0 0 1-1 .9H9a1 1 0 0 1-1-.9Z" fill="currentColor" />
                </svg>
              </button>
            </div>

            <div className="pso-chart" key={`c${came[0]}`} data-in={came[0] > 0 ? "" : undefined}>
              <div className="pso-scale" aria-hidden>
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((k, i) => (
                  <span key={k} style={{ top: r2(CH_TOP + i * CH_STEP - 7) }}>
                    {k}K
                  </span>
                ))}
              </div>
              {bars.map((v, i) => (
                <button
                  key={i}
                  type="button"
                  className="pso-bar"
                  tabIndex={tab(0)}
                  aria-label={mode === "M" ? `${WEEKS[i]}, ${comma(v)} steps a day` : `${DAYS[i]}, ${comma(v)} steps`}
                  aria-pressed={mode === "D" && i === day}
                  style={{ left: BAR_X[i] - 8, "--h": `${barH(v)}px`, "--lit": lit(i), "--d": `${i * 55}ms` } as CSSProperties}
                  onClick={() => {
                    if (mode !== "D") setMode("D");
                    setDay(mode === "M" ? TODAY : i);
                    blip([{ f: 560 + i * 40, d: 0.03, g: 0.03 }]);
                  }}
                >
                  <i />
                  <span>{mode === "M" ? WEEKS[i] : DAYS[i]}</span>
                </button>
              ))}
            </div>

            <div className="pso-card">
              <span className="pso-rim" aria-hidden />
              <div className="pso-cardtop">
                <span className="pso-mark" aria-hidden>
                  <svg viewBox="0 0 46 28" width="46" height="28">
                    <rect x="1.5" y="1.5" width="43" height="25" rx="12.5" fill="none" stroke="#fff" strokeWidth="2.4" />
                    <rect x="11" y="9.5" width="8" height="13" rx="4" fill="#fff" transform="rotate(-24 15 16)" />
                    <rect x="26" y="5.5" width="8" height="13" rx="4" fill="#fff" transform="rotate(-24 30 12)" />
                  </svg>
                </span>
                <div className="pso-dwm" role="group" aria-label="Period" data-pso-own>
                  {(["D", "W", "M"] as Mode[]).map((m) => (
                    <button key={m} type="button" tabIndex={tab(0)} aria-pressed={mode === m} aria-label={m === "D" ? "Day" : m === "W" ? "Week" : "Seven weeks"} onClick={() => pickMode(m)}>
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              <div className="pso-big" aria-live="off">
                {comma(stepsNow)}
              </div>
              <div className="pso-biglabel">{stepsLabel}</div>
              <div className="pso-trio">
                <div>
                  <b>
                    {kmNow.toFixed(kmTarget >= 100 ? 0 : 1)}
                    <small>km</small>
                  </b>
                  <span>Distance</span>
                </div>
                <div>
                  <b>
                    {comma(kcalNow)}
                    <small>kcal</small>
                  </b>
                  <span>Burned</span>
                </div>
                <div>
                  <b>{Math.round(floorsNow)}</b>
                  <span>Floors</span>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================= plan */}
          <section ref={(el) => void (pageEls.current[1] = el)} className="pso-page pso-plan" aria-label="Plan" aria-hidden={!on(1)} style={{ transform: `translate3d(${place(1, page)}px,0,0)` }}>
            <button type="button" className="pso-chip pso-chip-r" aria-label="Steps" tabIndex={tab(1)} data-pso-own onClick={() => (blip([{ f: 520, to: 760, d: 0.04, g: 0.03 }]), go(0))}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
                <path d="M6 19v-6M11 19V9M16 19V6M20.5 19v-9" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
              </svg>
            </button>
            <p className="pso-hello">
              Good morning, <em>{name}.</em>
              <br />
              Your next <Shoe size={22} /> walk starts at
            </p>
            <div className="pso-slot">
              <div className="pso-time">
                <span key={`a${slot}`}>
                  {SLOTS[slot][0]}
                  <small>{SLOTS[slot][1]}</small>
                </span>
              </div>
              <div className="pso-time">
                <span key={`b${slot}`}>
                  {SLOTS[slot][2]}
                  <small>{SLOTS[slot][3]}</small>
                </span>
              </div>
              <button type="button" className="pso-next" aria-label="Half an hour later" tabIndex={tab(1)} data-pso-own onClick={() => (setSlot((s) => (s + 1) % SLOTS.length), blip([{ f: 700, d: 0.03, g: 0.03 }]))}>
                <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden>
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>

            <div className="pso-done">
              <b>
                {Math.round(pctNow)}% <span key={`o${span}`}>{sp.of}</span>
              </b>
              <button type="button" tabIndex={tab(1)} data-pso-own onClick={() => (setSpan((s) => (s + 1) % SPANS.length), blip([{ f: 620, to: 820, d: 0.04, g: 0.03 }]))}>
                View plan
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden>
                  <circle cx="8" cy="8" r="8" fill="currentColor" />
                  <path d="M4.6 8h6.4M8.4 5.2 11.2 8l-2.8 2.8" stroke="#0d0d0e" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                </svg>
              </button>
            </div>
            <div className="pso-so" key={`s${span}`}>
              <p>{sp.so}</p>
              <div>
                <span>
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
                    <circle cx="3.4" cy="3.6" r="1.9" fill="currentColor" />
                    <circle cx="12.6" cy="12.4" r="1.9" fill="currentColor" />
                    <path d="M5.4 3.6h5a2.2 2.2 0 0 1 0 4.4H5.6a2.2 2.2 0 0 0 0 4.4h5" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  </svg>
                  {sp.km}
                </span>
                <span>
                  <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
                    <circle cx="8" cy="8" r="7.4" fill="currentColor" />
                    <path d="M8 4.2V8l2.5 1.7" stroke="#0d0d0e" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                  </svg>
                  {sp.min}
                </span>
                <span>
                  <Shoe size={16} />
                  {sp.steps}
                </span>
              </div>
            </div>

            <div className="pso-comet" role="img" aria-label={`${sp.pct}% ${sp.of}`} style={{ "--p": sp.pct / 100 } as CSSProperties} key={`m${came[1]}`} data-in={came[1] > 0 ? "" : undefined}>
              <span className="pso-hatch" />
              <span className="pso-tail" />
              <span className="pso-core" />
            </div>
            <div className="pso-dots" data-pso-own>
              {SPANS.map((s, i) => (
                <button key={i} type="button" tabIndex={tab(1)} aria-label={s.so} aria-pressed={span === i} onClick={() => (setSpan(i), blip([{ f: 620, d: 0.03, g: 0.03 }]))} />
              ))}
            </div>

            <div className="pso-weather">
              <div className="pso-wx">
                <b>
                  {Math.round(tempNow)}
                  <small>°C</small>
                </b>
                <span className="pso-sky" key={`k${sun}`}>
                  {sn.sky}
                </span>
                <span className="pso-city">
                  <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden>
                    <path d="M12.6 1.4 1.6 6l4.6 1.8L8 12.4Z" fill="currentColor" />
                  </svg>
                  {city}
                </span>
                <div className="pso-pair">
                  <div>
                    <b>{sn.hum}%</b>
                    <span>Humidity</span>
                  </div>
                  <div>
                    <b>{sn.uv}</b>
                    <span>UV index</span>
                  </div>
                </div>
              </div>
              <button type="button" className="pso-orb" data-sun={sun} tabIndex={tab(1)} data-pso-own aria-label={`${sn.word} at ${sn.time}. Show the ${sun ? "sunrise" : "sunset"}`} onClick={() => (setSun((s) => 1 - s), blip([{ f: sun ? 520 : 380, to: sun ? 780 : 260, d: 0.05, g: 0.03 }]))}>
                <span className="pso-orb-glow" aria-hidden>
                  <i />
                  <i />
                  <i />
                </span>
                <svg className="pso-orb-ticks" viewBox="0 0 170 170" width="170" height="170" aria-hidden>
                  {TICKS.map((t, i) => (
                    <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#fff" strokeOpacity={t.long ? 0.9 : 0.5} strokeWidth={t.long ? 1.3 : 1} strokeLinecap="round" />
                  ))}
                </svg>
                <span className="pso-orb-core" key={`r${sun}`}>
                  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                    <path d="M3 18.5h18M7.2 18.5a4.8 4.8 0 0 1 9.6 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                    <path d={sun ? "M12 5v5.4M9.6 8.2 12 10.6l2.4-2.4" : "M12 10.6V5.2M9.6 7.6 12 5.2l2.4 2.4"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </svg>
                  <b>{sn.time}</b>
                  <em>{sn.word}</em>
                </span>
                <span className="pso-orb-shine" aria-hidden />
              </button>
            </div>

            <span className="pso-dash" aria-hidden />
            <div className="pso-notes" aria-label="Notes">
              <div className="pso-notes-run">
                {[...NOTES, ...NOTES].map((n, i) => (
                  <p key={i} data-tone={n.tone} aria-hidden={i >= NOTES.length}>
                    {n.text}
                  </p>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================ water */}
          <section ref={(el) => void (pageEls.current[2] = el)} className="pso-page pso-water" aria-label="Water" aria-hidden={!on(2)} style={{ transform: `translate3d(${place(2, page)}px,0,0)` }}>
            <span className="pso-sea" aria-hidden key={`g${pour}`} data-pour={pour > 0 ? "" : undefined}>
              <i />
              <i />
            </span>
            <button type="button" className="pso-close" aria-label="Back to steps" tabIndex={tab(2)} data-pso-own onClick={() => (blip([{ f: 520, to: 380, d: 0.04, g: 0.03 }]), go(0))}>
              <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden>
                <path d="M3.4 3.4l9.2 9.2M12.6 3.4l-9.2 9.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>

            <div className="pso-side">
              <b className="pso-share">{Math.round(shareNow)}%</b>
              <span>of today</span>
              <b className="pso-goal">
                {(GOAL_ML / 1000).toFixed(1)}
                <small>L</small>
              </b>
              <span>Goal</span>
            </div>

            {/* the figure, sharp, to the right of the bottle */}
            <div className="pso-ml" aria-hidden>
              <span>{Math.round(mlNow)}</span>
            </div>
            <div className="pso-unit">
              <b>ml</b>
              <span>So far today</span>
            </div>
            <p className="pso-sr" aria-live="polite">
              {ml} millilitres so far, {share}% of the goal
            </p>

            <div className="pso-bottle" aria-hidden>
              <span className="pso-cap" />
              <span className="pso-neck" />
              <div className="pso-body">
                {/* the same figure seen through the glass: shifted, wider, soft */}
                <div className="pso-ml pso-ml-in">
                  <span>{Math.round(mlNow)}</span>
                </div>
                <div className="pso-h2o" style={{ height: level }} key={`w${pour}`} data-pour={pour > 0 ? "" : undefined}>
                  <svg className="pso-wave" viewBox="0 0 320 14" width="320" height="14" preserveAspectRatio="none">
                    <path d={WAVE} />
                  </svg>
                  <svg className="pso-wave pso-wave-b" viewBox="0 0 320 14" width="320" height="14" preserveAspectRatio="none">
                    <path d={WAVE} />
                  </svg>
                </div>
                <span className="pso-glass" />
                <span className="pso-mark pso-mark-s">
                  <svg viewBox="0 0 46 28" width="30" height="18">
                    <rect x="1.5" y="1.5" width="43" height="25" rx="12.5" fill="none" stroke="#fff" strokeWidth="2.8" />
                    <rect x="11" y="9.5" width="8" height="13" rx="4" fill="#fff" transform="rotate(-24 15 16)" />
                    <rect x="26" y="5.5" width="8" height="13" rx="4" fill="#fff" transform="rotate(-24 30 12)" />
                  </svg>
                </span>
              </div>
            </div>

            <div className="pso-pourcard">
              <span className="pso-rim" aria-hidden />
              <div className="pso-amount">
                <b>
                  {SIZES[size]}
                  <small>ml</small>
                </b>
                <button type="button" aria-label="Next size" tabIndex={tab(2)} data-pso-own onClick={() => (setSize((s) => (s + 1) % SIZES.length), blip([{ f: 900, d: 0.02, g: 0.025, type: "triangle" }]))}>
                  <svg viewBox="0 0 22 16" width="22" height="16" aria-hidden>
                    <path d="M2 3.5c2.2-1.8 4-1.8 6 0s3.8 1.8 6 0 3.8-1.8 6 0M2 8c2.2-1.8 4-1.8 6 0s3.8 1.8 6 0 3.8-1.8 6 0M2 12.500c2.2-1.8 4-1.8 6 0s3.8 1.8 6 0 3.8-1.8 6 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  </svg>
                </button>
              </div>
              <div
                className="pso-slider"
                role="slider"
                tabIndex={tab(2)}
                data-pso-own
                aria-label="Size of the glass"
                aria-valuemin={SIZES[0]}
                aria-valuemax={SIZES[SIZES.length - 1]}
                aria-valuenow={SIZES[size]}
                aria-valuetext={`${SIZES[size]} millilitres`}
                style={{ "--t": r2(size / (SIZES.length - 1)) } as CSSProperties}
                onKeyDown={sliderKey}
                onPointerDown={(e) => {
                  sliding.current = true;
                  try {
                    e.currentTarget.setPointerCapture(e.pointerId);
                  } catch {
                    /* fine */
                  }
                  slideTo(e.clientX);
                }}
                onPointerMove={(e) => sliding.current && slideTo(e.clientX)}
                onPointerUp={() => (sliding.current = false)}
                onPointerCancel={() => (sliding.current = false)}
              >
                <div className="pso-rail" ref={rail}>
                  <span className="pso-fill" />
                  <span className="pso-thumb" />
                  <span className="pso-stops">
                    {SIZES.map((s) => (
                      <i key={s} />
                    ))}
                  </span>
                </div>
              </div>
              <p className="pso-hint">Had a glass? Slide to its size, then add it.</p>
              <button type="button" className="pso-add" tabIndex={tab(2)} data-pso-own onClick={() => add()}>
                Add
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* ============================================================== the tabs */}
      <div className="pso-tabs" role="tablist" aria-label="Pages" data-page={page} onKeyDown={tabKey}>
        {PAGES.map((p, i) => (
          <button
            key={p}
            type="button"
            role="tab"
            className="pso-tab"
            aria-selected={on(i)}
            tabIndex={on(i) ? 0 : -1}
            onClick={() => {
              if (!on(i)) blip([{ f: 520, to: 760, d: 0.04, g: 0.03 }]);
              go(i);
            }}
          >
            {p === "steps" ? (
              <Shoe size={29} />
            ) : p === "plan" ? (
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
                <circle cx="5.4" cy="5.6" r="2.6" fill="currentColor" />
                <circle cx="18.6" cy="18.4" r="2.6" fill="currentColor" />
                <path d="M8.4 5.6h7a3.2 3.2 0 0 1 0 6.400H8.600a3.2 3.2 0 0 0 0 6.400h7" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
                <path d="M12 2.800c3.3 3.9 6 7.1 6 10.600a6 6 0 0 1-12 0c0-3.5 2.7-6.7 6-10.600Z" fill="currentColor" />
              </svg>
            )}
            <span>{p === "steps" ? "Steps" : p === "plan" ? "Plan" : "Water"}</span>
          </button>
        ))}
      </div>

      <StatusBar />
      <span className="pso-home" aria-hidden />
    </div>
  );
}

function Shoe({ size }: { size: number }) {
  return (
    <svg className="pso-shoe" viewBox="0 0 24 24" width={size} height={size} aria-hidden>
      <path d="M3 16.2V9.800c0-.7.8-1.1 1.4-.7 1 .7 2.2.9 3.3.5l1-.4c.5-.2 1 0 1.3.4l1.8 2.600c.4.6 1 1 1.7 1.100l4.3.9c1.3.3 2.2 1.3 2.2 2Z" fill="currentColor" />
      <rect x="2" y="17.6" width="19.4" height="2.8" rx="1.4" fill="currentColor" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="pso-status" aria-hidden>
      <span className="pso-clock">9:41</span>
      <span className="pso-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.600l1.2 1.200C3.9 3.2 6.1 2.3 8.5 2.300Z" />
          <path d="M8.5 5.900c1.4 0 2.7.5 3.7 1.400l1.2-1.200C12.1 4.8 10.4 4.1 8.5 4.100s-3.6.7-4.9 2l1.2 1.200c1-.9 2.3-1.4 3.7-1.400Z" />
          <path d="M8.5 9.400c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.900c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="20" height="9" rx="2.4" />
          <path d="M26 4.500v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap');

.pso-root { position: relative; width: 393px; height: 852px; overflow: hidden; background: #0d0d0e; color: #fff; font-family: "Space Grotesk", "Avenir Next", -apple-system, system-ui, sans-serif; line-height: 1.28; letter-spacing: normal; text-align: left; box-sizing: border-box; font-feature-settings: "tnum" 1, "ss02" 1; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; --pso-mint: #45f0ae; --pso-orange: #ff5a1c; --pso-blue: #1458ff; --pso-yellow: #f3f03a; --pso-dim: rgba(255,255,255,.46); }
.pso-root *, .pso-root *::before, .pso-root *::after { box-sizing: border-box; }
:where(.pso-root) button { font: inherit; letter-spacing: inherit; color: inherit; background: none; border: 0; border-radius: 0; padding: 0; margin: 0; text-align: center; text-transform: none; cursor: pointer; -webkit-tap-highlight-color: transparent; }
/* the same with or without a reset stylesheet under it (Tailwind's preflight makes every svg a block and gives the page line-height 1.5) */
:where(.pso-root) svg { display: block; max-width: none; flex: none; }
:where(.pso-root) :is(b, em, i, small, span) { font-style: normal; }
:where(.pso-root) section { margin: 0; padding: 0; border: 0; }
.pso-root button:focus-visible, .pso-slider:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
:where(.pso-root) p { margin: 0; }
.pso-off *, .pso-off *::before, .pso-off *::after { animation-play-state: paused !important; }

.pso-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 8px 30px 0 46px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.pso-clock { font-size: 16.5px; font-weight: 600; letter-spacing: -.01em; }
.pso-sys { display: flex; align-items: center; gap: 6px; }
.pso-sys svg { fill: currentColor; display: block; }
.pso-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; pointer-events: none; }
.pso-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.pso-view { position: absolute; inset: 0; touch-action: pan-y; }
.pso-track { position: absolute; inset: 0; }
.pso-page { position: absolute; left: 0; top: 0; width: 393px; height: 852px; margin: 0; overflow: hidden; will-change: transform; transition: transform .66s cubic-bezier(.22,.94,.26,1), opacity .5s ease, visibility 0s linear .66s; }
.pso-page[aria-hidden="true"] { opacity: .55; visibility: hidden; }
.pso-page[aria-hidden="false"] { transition: transform .66s cubic-bezier(.22,.94,.26,1), opacity .5s ease, visibility 0s; }
.pso-drag .pso-page { transition: none; }

/* the small glass keys in the corners */
.pso-chip { position: absolute; right: 22px; top: 66px; width: 54px; height: 36px; border-radius: 18px; display: grid; place-items: center; background: linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.03)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2), inset 0 1px 0 rgba(255,255,255,.22); transition: transform .18s cubic-bezier(.3,1.4,.5,1), background .2s; }
.pso-chip:active { transform: scale(.93); }

/* ------------------------------------------------------------------ steps */
.pso-top { position: absolute; left: 24px; top: 70px; display: flex; align-items: flex-start; gap: 16px; }
.pso-topstat { display: grid; gap: 3px; }
.pso-topstat b { display: flex; align-items: center; gap: 6px; font-size: 18px; font-weight: 600; letter-spacing: -.01em; color: rgba(255,255,255,.5); line-height: 1; }
.pso-topstat span { font-size: 10.5px; color: rgba(255,255,255,.42); padding-left: 21px; letter-spacing: .01em; }
.pso-topstat.pso-up b { color: var(--pso-mint); }
.pso-rule { width: 1px; height: 30px; background: rgba(255,255,255,.16); margin-top: 1px; }
.pso-top .pso-chip { position: static; margin-left: 0; }
.pso-steps .pso-top { right: 22px; }
.pso-steps .pso-top .pso-chip { margin-left: auto; margin-top: -4px; }

.pso-chart { position: absolute; inset: 0 0 auto; height: 490px; pointer-events: none; }
.pso-scale span { position: absolute; left: 24px; font-size: 10.5px; font-weight: 500; color: rgba(255,255,255,.3); line-height: 14px; }
.pso-bar { position: absolute; top: 112px; width: 47px; height: 372px; pointer-events: auto; }
.pso-bar i { position: absolute; left: 8px; bottom: 32px; width: 31px; height: var(--h); border-radius: 16px; background: #222224; transition: height .7s cubic-bezier(.3,1.25,.4,1) var(--d), transform .2s cubic-bezier(.3,1.4,.5,1); transform-origin: 50% 100%; overflow: hidden; }
.pso-bar i::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(180deg, #5cf7bc, var(--pso-mint) 40%, #36e09c); opacity: var(--lit); transition: opacity .45s ease; }
.pso-bar i::before { content: ""; position: absolute; left: -14px; right: -14px; bottom: -8px; height: 60%; background: radial-gradient(60% 60% at 50% 100%, rgba(69,240,174,.5), transparent 70%); opacity: 0; }
.pso-bar span { position: absolute; left: 0; right: 0; bottom: 4px; text-align: center; font-size: 10.5px; font-weight: 500; color: rgba(255,255,255,.3); transition: color .3s; }
.pso-bar[aria-pressed="true"] span { color: rgba(255,255,255,.86); }
.pso-bar:hover i { transform: scaleY(1.025); }
.pso-bar:active i { transform: scaleY(.97); }
.pso-chart[data-in] .pso-bar i { animation: pso-grow .8s cubic-bezier(.3,1.25,.4,1) var(--d) backwards; }
@keyframes pso-grow { from { transform: scaleY(.18); } to { transform: scaleY(1); } }

/* the light behind the card: green from the left edge, yellow at the very edge */
.pso-aurora { position: absolute; left: -40px; top: 500px; width: 473px; height: 300px; pointer-events: none; filter: blur(30px) saturate(1.2); }
.pso-aurora i { position: absolute; border-radius: 50%; }
.pso-aurora i:nth-child(1) { left: -40px; top: 34px; width: 470px; height: 186px; background: radial-gradient(closest-side, rgba(70,255,176,1), rgba(34,206,150,.86) 44%, rgba(18,130,120,.42) 76%, transparent); animation: pso-drift-a 7.5s ease-in-out infinite alternate; }
.pso-aurora i:nth-child(2) { left: -40px; top: 50px; width: 170px; height: 160px; background: radial-gradient(closest-side, rgba(244,255,40,1), rgba(206,255,56,.92) 52%, rgba(120,244,96,.5) 78%, transparent); animation: pso-drift-b 6s ease-in-out infinite alternate; }
.pso-aurora i:nth-child(3) { left: 150px; top: 70px; width: 260px; height: 110px; background: radial-gradient(closest-side, rgba(20,120,130,.6), transparent); animation: pso-drift-a 9s ease-in-out infinite alternate-reverse; }
@keyframes pso-drift-a { from { transform: translate3d(-14px, 6px, 0) scale(.94, 1); } to { transform: translate3d(26px, -10px, 0) scale(1.1, 1.08); } }
@keyframes pso-drift-b { from { transform: translate3d(0, 14px, 0) scale(1, .86); opacity: .8; } to { transform: translate3d(10px, -12px, 0) scale(1.1, 1.14); opacity: 1; } }

.pso-card { position: absolute; left: 10px; right: 10px; top: 496px; bottom: 20px; border-radius: 44px; background: linear-gradient(180deg, rgba(255,255,255,.035), rgba(255,255,255,.012) 60%, rgba(10,10,11,.55)); }
.pso-rim { position: absolute; inset: 0; border-radius: inherit; padding: 1px; background: linear-gradient(135deg, rgba(255,255,255,.34), rgba(255,255,255,.08) 34%, rgba(255,255,255,.05) 70%, rgba(255,255,255,.16)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0); pointer-events: none; }
.pso-steps .pso-rim { background: linear-gradient(100deg, rgba(190,255,150,.7), rgba(120,255,200,.2) 22%, rgba(255,255,255,.07) 60%, rgba(255,255,255,.14)); }
.pso-cardtop { position: absolute; left: 22px; right: 20px; top: 26px; display: flex; align-items: center; justify-content: space-between; }
.pso-mark { display: block; line-height: 0; }
.pso-dwm { display: flex; padding: 3px; border-radius: 17px; background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
.pso-dwm button { width: 35px; height: 27px; border-radius: 14px; font-size: 12.5px; font-weight: 600; color: rgba(255,255,255,.72); transition: background .25s, color .25s, transform .18s cubic-bezier(.3,1.4,.5,1); }
.pso-dwm button[aria-pressed="true"] { background: rgba(255,255,255,.2); color: #fff; }
.pso-dwm button:active { transform: scale(.9); }
.pso-big { position: absolute; left: 22px; top: 70px; font-size: 66px; font-weight: 600; letter-spacing: -.035em; line-height: 1; text-shadow: 0 0 40px rgba(180,255,210,.25); }
.pso-biglabel { position: absolute; left: 23px; top: 142px; font-size: 15.5px; font-weight: 500; color: rgba(255,255,255,.9); }
.pso-trio { position: absolute; left: 22px; right: 22px; top: 186px; display: grid; grid-template-columns: 1.1fr 1.3fr .6fr; }
.pso-trio div:last-child { text-align: right; }
.pso-trio b { display: block; font-size: 29px; font-weight: 600; letter-spacing: -.03em; line-height: 1; }
.pso-trio small { font-size: 18px; font-weight: 600; letter-spacing: -.01em; margin-left: 1px; }
.pso-trio span { display: block; margin-top: 7px; font-size: 12.5px; color: rgba(255,255,255,.62); }

/* ------------------------------------------------------------------- tabs */
.pso-tabs { position: absolute; left: 50%; bottom: 34px; z-index: 8; transform: translateX(-50%); display: flex; gap: 2px; padding: 5px; border-radius: 36px; background: linear-gradient(180deg, rgba(48,48,50,.72), rgba(26,26,28,.78)); -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4); box-shadow: inset 0 0 0 1px rgba(255,255,255,.13), inset 0 1px 0 rgba(255,255,255,.16), 0 18px 40px -18px rgba(0,0,0,.9); }
.pso-tab { height: 56px; width: 60px; border-radius: 28px; display: flex; align-items: center; justify-content: center; gap: 9px; overflow: hidden; color: #fff; transition: width .5s cubic-bezier(.3,1.2,.4,1), background .35s, transform .18s cubic-bezier(.3,1.4,.5,1); }
.pso-tab > svg { flex: none; }
.pso-tab span { font-size: 16px; font-weight: 500; max-width: 0; opacity: 0; white-space: nowrap; transition: max-width .5s cubic-bezier(.3,1.2,.4,1), opacity .3s; }
.pso-tab[aria-selected="true"] { width: 144px; background: rgba(255,255,255,.1); box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); }
.pso-tab[aria-selected="true"] span { max-width: 70px; opacity: 1; }
.pso-tab:active { transform: scale(.94); }
.pso-shoe { transform: rotate(-18deg); }

/* ------------------------------------------------------------------- plan */
.pso-plan::before { content: ""; position: absolute; left: -60px; top: 318px; width: 380px; height: 150px; background: radial-gradient(closest-side, rgba(255,80,20,.28), transparent); filter: blur(20px); pointer-events: none; }
.pso-chip-r { top: 64px; }
.pso-hello { position: absolute; left: 24px; top: 104px; font-size: 21.5px; line-height: 31px; font-weight: 500; letter-spacing: -.012em; }
.pso-hello em { font-style: normal; font-weight: 600; color: var(--pso-yellow); }
.pso-hello .pso-shoe { display: inline-block; vertical-align: -3px; margin: 0 1px; }
.pso-slot { position: absolute; left: 22px; right: 22px; top: 178px; display: grid; grid-template-columns: 1fr 1fr; gap: 5px; }
.pso-time { height: 70px; border-radius: 24px; display: flex; align-items: baseline; justify-content: center; padding-top: 12px; font-size: 41px; font-weight: 500; letter-spacing: -.03em; background: linear-gradient(180deg, #19191a, #121213); box-shadow: inset 0 0 0 1px rgba(255,255,255,.15), inset 0 1px 0 rgba(255,255,255,.1); overflow: hidden; }
.pso-time span { display: block; animation: pso-roll .5s cubic-bezier(.3,1.2,.4,1) backwards; }
.pso-time small { font-size: 15px; font-weight: 600; letter-spacing: 0; margin-left: 2px; }
.pso-time:nth-child(2) span { animation-delay: .07s; }
@keyframes pso-roll { from { transform: translateY(9px); opacity: 0; filter: blur(3px); } to { transform: none; opacity: 1; filter: blur(0); } }
.pso-next { position: absolute; left: 50%; top: 50%; width: 22px; height: 22px; margin: -11px 0 0 -11px; border-radius: 50%; background: #fff; color: #0d0d0e; display: grid; place-items: center; box-shadow: 0 0 0 4px #0d0d0e; transition: transform .2s cubic-bezier(.3,1.5,.5,1); }
.pso-next::after { content: ""; position: absolute; inset: -11px; }
.pso-next:active { transform: scale(.82); }
.pso-done { position: absolute; left: 24px; right: 24px; top: 268px; display: flex; align-items: baseline; justify-content: space-between; }
.pso-done b { font-size: 21.5px; font-weight: 500; letter-spacing: -.012em; }
.pso-done b span { display: inline-block; animation: pso-roll .45s cubic-bezier(.3,1.2,.4,1) both; }
.pso-done button { display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 500; padding: 8px 0 8px 10px; margin: -8px 0; transition: transform .18s cubic-bezier(.3,1.4,.5,1); }
.pso-done button:active { transform: scale(.94); }
.pso-so { position: absolute; left: 24px; right: 24px; top: 308px; animation: pso-roll .45s cubic-bezier(.3,1.2,.4,1) .05s both; }
.pso-so p { font-size: 16px; font-weight: 500; }
.pso-so div { display: flex; gap: 20px; margin-top: 12px; font-size: 15px; font-weight: 500; }
.pso-so span { display: flex; align-items: center; gap: 6px; }
.pso-so .pso-shoe { margin-top: -2px; }

/* the comet: the done share as a hot bar with a blurred tail, the rest as hatching */
.pso-comet { position: absolute; left: 24px; right: 24px; top: 376px; height: 42px; --w: calc(var(--p) * 100%); }
.pso-hatch { position: absolute; inset: 0; border-radius: 0 21px 21px 0; background: repeating-linear-gradient(90deg, rgba(255,255,255,.3) 0 1px, transparent 1px 4px); -webkit-mask: linear-gradient(90deg, #000 0%, #000 78%, rgba(0,0,0,.25) 100%); mask: linear-gradient(90deg, #000 0%, #000 78%, rgba(0,0,0,.25) 100%); clip-path: inset(0 0 0 calc(var(--w) - 12px) round 21px); transition: clip-path 1.2s cubic-bezier(.3,.9,.3,1); }
.pso-tail { position: absolute; left: -44px; top: -7px; height: 56px; width: calc(var(--w) + 40px); border-radius: 28px; background: linear-gradient(90deg, rgba(255,60,6,0) 0%, rgba(255,66,8,.9) 34%, #ff5a1c 100%); filter: blur(15px); opacity: 1; transition: width 1.2s cubic-bezier(.3,.9,.3,1); }
.pso-core { position: absolute; left: 0; top: 0; height: 42px; width: var(--w); border-radius: 0 21px 21px 0; background: linear-gradient(90deg, rgba(255,86,24,0) 0%, rgba(255,86,24,.85) 30%, #ff5c1c 62%, #ff6c22 100%); -webkit-mask: linear-gradient(90deg, transparent 0, #000 62%); mask: linear-gradient(90deg, transparent 0, #000 62%); box-shadow: 0 0 28px rgba(255,90,28,.55); transition: width 1.2s cubic-bezier(.3,.9,.3,1); }
.pso-core::after { content: ""; position: absolute; right: 8px; top: 7px; width: 54px; height: 9px; border-radius: 5px; background: linear-gradient(90deg, transparent, rgba(255,196,150,.34)); filter: blur(3px); }
.pso-comet[data-in] .pso-core, .pso-comet[data-in] .pso-tail { animation: pso-fly 1.3s cubic-bezier(.25,.9,.3,1) backwards; }
@keyframes pso-fly { from { width: 0; opacity: .2; } }
.pso-dots { position: absolute; left: 0; right: 0; top: 432px; display: flex; justify-content: center; align-items: center; gap: 0; }
.pso-dots button { width: 16px; height: 22px; display: grid; place-items: center; }
.pso-dots button::before { content: ""; width: 4px; height: 4px; border-radius: 2px; background: rgba(255,255,255,.4); transition: width .4s cubic-bezier(.3,1.2,.4,1), background .3s; }
.pso-dots button[aria-pressed="true"] { width: 34px; }
.pso-dots button[aria-pressed="true"]::before { width: 26px; background: #fff; }

.pso-weather { position: absolute; left: 24px; right: 20px; top: 462px; height: 176px; }
.pso-wx b { font-weight: 500; }
.pso-wx > b { display: block; font-size: 46px; letter-spacing: -.04em; line-height: 1; }
.pso-wx > b small { font-size: 30px; letter-spacing: -.02em; margin-left: 2px; vertical-align: 9px; }
.pso-sky { display: block; margin-top: 8px; font-size: 14.5px; color: rgba(255,255,255,.5); animation: pso-roll .45s ease both; }
.pso-city { display: flex; align-items: center; gap: 8px; margin-top: 7px; font-size: 14.5px; font-weight: 500; }
.pso-pair { display: flex; gap: 22px; margin-top: 15px; }
.pso-pair b { display: block; font-size: 18px; line-height: 1; }
.pso-pair span { display: block; margin-top: 6px; font-size: 12px; color: rgba(255,255,255,.5); }

.pso-orb { position: absolute; right: 0; top: 2px; width: 170px; height: 170px; border-radius: 50%; overflow: hidden; background: radial-gradient(circle at 50% 50%, #1b1016 0, #0d0b12 68%, #17141d 100%); box-shadow: inset 0 0 0 1px rgba(255,255,255,.26), inset 0 1.5px 0 rgba(255,255,255,.34), inset 0 0 20px rgba(255,255,255,.1), 0 0 54px -6px var(--orb-halo, rgba(255,110,30,.6)), 0 0 18px -4px var(--orb-halo, rgba(255,110,30,.6)); transition: transform .25s cubic-bezier(.3,1.4,.5,1), box-shadow .9s ease; isolation: isolate; }
.pso-orb[data-sun="1"] { --orb-halo: rgba(200,60,255,.55); }
.pso-orb:active { transform: scale(.96); }
.pso-orb-glow { position: absolute; inset: -16px; filter: blur(13px); animation: pso-spin 16s linear infinite; }
.pso-orb-glow i { position: absolute; border-radius: 50%; transition: background .9s ease; }
.pso-orb-glow i:nth-child(1) { left: 62px; top: -10px; width: 176px; height: 176px; background: radial-gradient(closest-side, #ff8a24, rgba(255,98,20,.86) 48%, rgba(255,80,20,.3) 76%, transparent); }
.pso-orb-glow i:nth-child(2) { left: -30px; top: 56px; width: 176px; height: 176px; background: radial-gradient(closest-side, #2a56ff, rgba(30,66,240,.84) 48%, rgba(30,60,220,.3) 76%, transparent); }
/* the hot core: a small yellow white sun inside the orange */
.pso-orb-glow i:nth-child(3) { left: 118px; top: 40px; width: 70px; height: 70px; background: radial-gradient(closest-side, #fffbe0, rgba(255,226,130,.96) 36%, rgba(255,160,50,.5) 68%, transparent); mix-blend-mode: plus-lighter; }
.pso-orb[data-sun="1"] .pso-orb-glow i:nth-child(1) { background: radial-gradient(closest-side, #ff4a78, rgba(255,60,120,.86) 48%, rgba(255,60,120,.3) 76%, transparent); }
.pso-orb[data-sun="1"] .pso-orb-glow i:nth-child(2) { background: radial-gradient(closest-side, #6a2aff, rgba(84,36,236,.84) 48%, rgba(70,30,200,.3) 76%, transparent); }
.pso-orb[data-sun="1"] .pso-orb-glow i:nth-child(3) { background: radial-gradient(closest-side, #fff0f4, rgba(255,186,206,.96) 36%, rgba(255,90,150,.5) 68%, transparent); }
@keyframes pso-spin { to { transform: rotate(360deg); } }
.pso-orb-ticks { position: absolute; inset: 0; animation: pso-spin 40s linear infinite reverse; mix-blend-mode: overlay; opacity: .95; }
.pso-orb-core { position: absolute; left: 41px; top: 41px; width: 88px; height: 88px; border-radius: 50%; display: grid; place-content: center; justify-items: center; gap: 2px; background: radial-gradient(circle at 50% 36%, rgba(255,196,150,.66), rgba(255,140,90,.5) 62%, rgba(255,120,70,.36)); box-shadow: inset 0 1px 0 rgba(255,255,255,.5), inset 0 0 0 1px rgba(255,255,255,.16), 0 6px 20px rgba(0,0,0,.25); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); color: #fff; animation: pso-pop .5s cubic-bezier(.3,1.4,.5,1) both; }
.pso-orb[data-sun="1"] .pso-orb-core { background: radial-gradient(circle at 50% 36%, rgba(255,170,200,.6), rgba(210,110,220,.46) 62%, rgba(140,90,240,.36)); }
.pso-orb-core b { font-size: 14.5px; font-weight: 500; letter-spacing: -.01em; line-height: 1.1; margin-top: 1px; }
.pso-orb-core em { font-style: normal; font-size: 10.5px; font-weight: 500; opacity: .92; }
@keyframes pso-pop { from { transform: scale(.86); opacity: .4; } }
.pso-orb-shine { position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(46% 20% at 50% 3%, rgba(255,255,255,.3), transparent 72%), radial-gradient(60% 26% at 50% 101%, rgba(255,255,255,.1), transparent 70%); pointer-events: none; }

.pso-dash { position: absolute; left: 24px; right: 24px; top: 646px; height: 1px; background: repeating-linear-gradient(90deg, rgba(255,255,255,.3) 0 3px, transparent 3px 7px); }
.pso-notes { position: absolute; left: 0; right: 0; top: 658px; height: 62px; overflow: hidden; }
.pso-notes-run { display: flex; gap: 8px; width: max-content; padding-left: 24px; animation: pso-run 44s linear infinite; }
.pso-notes p { flex: none; width: 262px; height: 62px; border-radius: 24px; padding: 10px 18px; display: flex; align-items: center; font-size: 14.5px; line-height: 19px; font-weight: 500; letter-spacing: -.005em; color: #10100a; background: var(--pso-yellow); }
.pso-notes p[data-tone="g"] { background: #a8f6b4; }
@keyframes pso-run { to { transform: translate3d(-810px, 0, 0); } }

/* ------------------------------------------------------------------ water */
/* the light, back to front: a wide deep blue, a bloom rising behind the bottle, a bright core under the glass card */
.pso-sea { position: absolute; inset: 0; pointer-events: none; transform-origin: 56% 78%; }
.pso-sea::before { content: ""; position: absolute; left: -90px; right: -90px; top: 250px; bottom: -40px; background: radial-gradient(60% 46% at 57% 58%, rgba(10,60,255,.92) 0%, rgba(12,58,250,.6) 36%, rgba(10,44,200,.24) 64%, transparent 84%), linear-gradient(180deg, transparent 55%, rgba(6,26,140,.5) 100%); animation: pso-breathe 6s ease-in-out infinite alternate; transform-origin: 55% 70%; }
.pso-sea i { position: absolute; border-radius: 50%; }
.pso-sea i:nth-child(1) { left: -30px; top: 226px; width: 300px; height: 330px; background: radial-gradient(closest-side, rgba(46,118,255,.62), rgba(30,90,255,.3) 55%, transparent); filter: blur(26px); animation: pso-rise 7s ease-in-out infinite alternate; }
.pso-sea i:nth-child(2) { left: 40px; top: 486px; width: 330px; height: 150px; background: radial-gradient(closest-side, rgba(150,200,255,.95), rgba(64,130,255,.8) 38%, rgba(30,90,255,.3) 70%, transparent); filter: blur(22px); mix-blend-mode: plus-lighter; animation: pso-core 5s ease-in-out infinite alternate; }
@keyframes pso-rise { from { transform: translate3d(0, 14px, 0) scale(.94); opacity: .8; } to { transform: translate3d(6px, -16px, 0) scale(1.06); opacity: 1; } }
@keyframes pso-core { from { transform: scale(.9, .86); opacity: .72; } to { transform: scale(1.08, 1.1); opacity: 1; } }
.pso-sea[data-pour] { animation: pso-swell 1.6s cubic-bezier(.3,.9,.3,1) backwards; }
@keyframes pso-breathe { from { transform: scale(1); opacity: .9; } to { transform: scale(1.06, 1.04); opacity: 1; } }
@keyframes pso-swell { 0% { transform: scale(1); filter: brightness(1); } 34% { transform: scale(1.14, 1.18); filter: brightness(1.55); } 100% { transform: scale(1); filter: brightness(1); } }
.pso-close { position: absolute; right: 24px; top: 64px; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.03)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 0 rgba(255,255,255,.2); transition: transform .18s cubic-bezier(.3,1.4,.5,1); }
.pso-close:active { transform: scale(.9) rotate(-12deg); }
.pso-side { position: absolute; right: 26px; top: 118px; text-align: right; display: grid; justify-items: end; }
.pso-side span { font-size: 17px; font-weight: 500; margin-top: 6px; }
.pso-share { font-size: 42px; font-weight: 500; letter-spacing: -.03em; line-height: 1; color: var(--pso-mint); }
.pso-goal { font-size: 38px; font-weight: 500; letter-spacing: -.03em; line-height: 1; margin-top: 26px; }
.pso-goal small { font-size: 22px; margin-left: 1px; }

.pso-ml { position: absolute; left: 30px; top: 288px; height: 150px; font-size: 146px; font-weight: 700; letter-spacing: -.052em; line-height: 150px; color: #1560ff; white-space: nowrap; pointer-events: none; text-shadow: 0 0 60px rgba(30,100,255,.5); clip-path: inset(-40px -80px -40px 166px); }
.pso-unit { position: absolute; right: 26px; top: 432px; text-align: right; pointer-events: none; }
.pso-unit b { display: block; font-size: 40px; font-weight: 600; letter-spacing: -.03em; line-height: 1; color: #1e68ff; }
.pso-unit span { display: block; margin-top: 8px; font-size: 14.5px; font-weight: 500; }

.pso-bottle { position: absolute; left: 36px; top: 84px; width: 160px; height: 374px; pointer-events: none; }
.pso-cap { position: absolute; left: 22px; top: 0; width: 56px; height: 26px; border-radius: 4px 4px 1px 1px; background: repeating-linear-gradient(90deg, #262629 0 2px, #101012 2px 4px); box-shadow: inset 0 1px 0 rgba(255,255,255,.14); }
.pso-neck { position: absolute; left: 30px; top: 26px; width: 40px; height: 4px; background: #1b1b1e; }
.pso-body { position: absolute; left: 0; top: 28px; width: 160px; height: ${BODY_H}px; border-radius: 9px 9px 7px 7px; overflow: hidden; background: linear-gradient(180deg, rgba(58,58,64,.5) 0, rgba(30,30,36,.42) 22%, rgba(20,22,32,.5) 100%); isolation: isolate; }
.pso-ml-in { left: -6px; top: 176px; clip-path: none; color: #2a7bff; filter: blur(2.6px); transform: translateX(-13px) scaleX(1.07); transform-origin: 0 50%; text-shadow: none; opacity: .96; }
.pso-h2o { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(180deg, rgba(70,140,255,.34), rgba(24,84,255,.5) 55%, rgba(16,70,255,.62)); transition: height 1.25s cubic-bezier(.3,1.15,.4,1); }
/* light moving in the water: soft slanted bands, sliding back and forth */
.pso-h2o::before { content: ""; position: absolute; left: -60px; right: -60px; top: 6px; bottom: 0; background: repeating-linear-gradient(112deg, transparent 0 16px, rgba(170,214,255,.15) 22px 26px, transparent 34px 52px), repeating-linear-gradient(74deg, transparent 0 26px, rgba(140,196,255,.13) 32px 38px, transparent 46px 70px); -webkit-mask: linear-gradient(180deg, #000, rgba(0,0,0,.25)); mask: linear-gradient(180deg, #000, rgba(0,0,0,.25)); filter: blur(1.5px); mix-blend-mode: plus-lighter; animation: pso-caustic 6s ease-in-out infinite alternate; }
@keyframes pso-caustic { from { transform: translate3d(-22px, 0, 0); opacity: .55; } to { transform: translate3d(24px, 3px, 0); opacity: 1; } }
.pso-h2o[data-pour]::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 60px; background: linear-gradient(180deg, rgba(190,225,255,.5), transparent); animation: pso-flash 1.2s ease-out both; }
@keyframes pso-flash { from { opacity: 1; } to { opacity: 0; } }
.pso-wave { position: absolute; left: 0; top: -9px; width: 320px; height: 14px; fill: rgba(96,160,255,.3); animation: pso-wave 5.5s linear infinite; }
.pso-wave-b { top: -7px; fill: rgba(40,104,255,.34); animation-duration: 8s; animation-direction: reverse; }
@keyframes pso-wave { to { transform: translate3d(-160px, 0, 0); } }
.pso-glass { position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 1.5px 0 0 rgba(255,255,255,.5), inset -1.5px 0 0 rgba(255,255,255,.4), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -1px 0 rgba(160,200,255,.4), inset 12px 0 16px -10px rgba(255,255,255,.2), inset -10px 0 14px -10px rgba(255,255,255,.14); background: linear-gradient(90deg, rgba(255,255,255,.08) 0, transparent 9%, transparent 78%, rgba(255,255,255,.07) 86%, transparent 93%); }
.pso-mark-s { position: absolute; left: 16px; top: 16px; opacity: .92; }

.pso-pourcard { position: absolute; left: 10px; right: 10px; top: 522px; bottom: 20px; border-radius: 44px; background: linear-gradient(180deg, rgba(86,136,255,.26), rgba(16,40,140,.14) 46%, rgba(6,10,30,.52)); }
/* the core's light caught on the card's top edge */
.pso-water .pso-rim { background: linear-gradient(170deg, rgba(190,220,255,.9), rgba(110,160,255,.42) 16%, rgba(255,255,255,.06) 52%, rgba(120,160,255,.22)); }
.pso-amount { position: absolute; left: 22px; right: 20px; top: 18px; display: flex; align-items: center; justify-content: space-between; }
.pso-amount b { font-size: 40px; font-weight: 500; letter-spacing: -.035em; line-height: 1; }
.pso-amount small { font-size: 21px; letter-spacing: -.01em; margin-left: 1px; }
.pso-amount button { width: 52px; height: 34px; border-radius: 17px; display: grid; place-items: center; background: rgba(120,160,255,.1); box-shadow: inset 0 0 0 1px rgba(170,200,255,.28); transition: transform .18s cubic-bezier(.3,1.4,.5,1); }
.pso-amount button:active { transform: scale(.9); }
.pso-slider { position: absolute; left: 22px; right: 22px; top: 62px; height: 40px; touch-action: none; cursor: grab; border-radius: 8px; }
.pso-rail { position: absolute; left: 14px; right: 14px; top: 13px; height: 4px; border-radius: 2px; background: rgba(120,160,255,.26); }
.pso-fill { position: absolute; left: -14px; top: 0; height: 4px; width: calc(var(--t) * 100% + 14px); border-radius: 2px; background: rgba(255,255,255,.72); transition: width .34s cubic-bezier(.3,1.25,.4,1); }
.pso-thumb { position: absolute; left: calc(var(--t) * 100%); top: -9px; width: 34px; height: 22px; margin-left: -17px; border-radius: 11px; background: #fff; box-shadow: 0 2px 10px rgba(0,10,60,.5), 0 0 18px rgba(140,180,255,.5); transition: left .34s cubic-bezier(.3,1.25,.4,1), transform .18s; }
.pso-slider:active .pso-thumb { transform: scale(1.1, .92); }
.pso-stops { position: absolute; left: 0; right: 0; top: 16px; display: flex; justify-content: space-between; }
.pso-stops i { width: 3px; height: 3px; border-radius: 50%; background: rgba(150,185,255,.6); margin: 0 -1.5px; }
.pso-hint { position: absolute; left: 22px; right: 22px; top: 106px; font-size: 13.5px; color: rgba(190,205,255,.6); letter-spacing: .005em; }
.pso-add { position: absolute; left: 50%; top: 136px; width: 176px; height: 50px; margin-left: -88px; border-radius: 25px; background: #fff; color: #0b0d14; font-size: 17px; font-weight: 600; box-shadow: 0 12px 30px -10px rgba(40,100,255,.8), inset 0 -2px 0 rgba(0,0,0,.06); transition: transform .2s cubic-bezier(.3,1.5,.5,1); }
.pso-add:active { transform: scale(.94); }

.pso-calm *, .pso-calm *::before, .pso-calm *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) {
  .pso-root *, .pso-root *::before, .pso-root *::after { animation: none !important; transition: none !important; }
}
`;
