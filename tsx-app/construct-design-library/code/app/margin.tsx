"use client";
// Construct Design · margin. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=margin

/**
 * MARGIN · iPhone app screen (Productivity)
 *
 * A quiet journal that shows where the days and the attention went. Warm
 * grey paper, heavy black figures, mono labels, one orange point. Three
 * pages on one screen; a small bar at the bottom or a swipe moves between
 * them, and every page arrives with a move of its own.
 *
 *   Month     the day, huge. Under it the month as big round dots: black is
 *             a day with an entry, orange is today and breathes, grey is to
 *             come, a ring is another month. Press a dot: the dots ripple
 *             out from it, the figure rolls to that day, and the dot opens
 *             into a card with the day's first line. Press again to close.
 *             The plus opens today. Arrow keys walk the days
 *   Contexts  what the writing was about, as soft lights behind frosted
 *             glass, sized by how much was written, drifting, merging and
 *             parting. Press one: it swells to the middle, the others step
 *             back and dim, its figures appear. Press again to let go. At
 *             the foot, today as a bar code of ticks that fills, and a round
 *             dotted button that starts and stops a writing session
 *   Focus     a stepped line over dashed hour lines draws itself, a red dot
 *             riding its tip to the peak. Point at the chart (or drag, or
 *             arrow keys on it): the dot rides to that hour and says its
 *             value. "[Daily]" switches to the week and it draws again
 *
 * Left alone, the screen plays itself (silently): it presses a day, lets
 * today move on, opens a context, switches the chart, and moves to the next
 * page about every six and a half seconds. It stops for six seconds whenever
 * someone touches it.
 *
 * One file, React only; Inter Tight and IBM Plex Mono from Google Fonts; no
 * pictures.
 *
 *   <Margin />
 *   <Margin accent="#2f6bff" pace={0} start="contexts" />
 *
 * Props
 *   accent   the one point of colour (today, the tab, the session)   "#ff6417"
 *   pace     how fast it plays itself; 0 = never                     1
 *   start    the page it opens on: "month" | "contexts" | "focus"    "month"
 *   sound    a soft tick on presses                                  true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab reaches every control; arrow keys move between the days and
 * along the chart; Enter or Space presses. Reduced motion: nothing drifts,
 * rolls or draws, pages change without sliding, nothing plays by itself.
 * DEMO: the day card closes by itself when the screen is playing itself, and
 * the bar of ticks starts over when it is full. Remove both in a real app.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type PageName = "month" | "contexts" | "focus";
type Props = {
  accent?: string;
  pace?: number;
  start?: PageName;
  sound?: boolean;
};

const PAGES: PageName[] = ["month", "contexts", "focus"];
const W = 393;

/* ------------------------------------------------------------------ month
   September 2026: the 1st is a Tuesday. Weeks start on Monday, so the grid
   is 35 cells: one ring (31 Aug), the thirty days, four rings (1 to 4 Oct). */
const DAYS = 30;
const LEAD = 1;
const CELLS = 35;
const TODAY = 17;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MISSED = new Set([6, 13]); // two Sundays with nothing written
const LINES: Record<number, string> = {
  1: "New notebook. The first page is always the worst one.",
  2: "Rain until four. Finished the letter to Ines.",
  3: "Walked the long way and found the bakery again.",
  4: "Slow day. Wrote two hundred words and kept forty.",
  5: "Dinner at Marta's. Wrote the toast on a napkin.",
  7: "Up at six. The house is quieter than I thought.",
  8: "The dream about the ferry, for the third time.",
  9: "Deleted the opening. It reads better without it.",
  10: "Called Dad. He has started on the garden again.",
  11: "Nothing worked today, so I went for a swim.",
  12: "Three pages before coffee. A record.",
  14: "Train north. Wrote on my knees the whole way.",
  15: "The lake was colder than it was in June.",
  16: "Home. Unpacked the notes first, the clothes later.",
  17: "Thursday. Starting earlier than usual.",
  18: "Friday. One page, and it was the right one.",
};
const wordsOf = (d: number) => 118 + ((d * 73) % 260);
const weekdayOf = (d: number) => WEEKDAYS[(d + LEAD - 1) % 7];

/* --------------------------------------------------------------- contexts
   x, y: where it rests on the 393×852 screen; d: its diameter (how much was
   written); a to f: its own slow orbit. */
type Ctx = { name: string; hot: string; tone: string; x: number; y: number; d: number; entries: number; words: string; since: string; a: number; b: number; c: number; f: number };
const CTXS: Ctx[] = [
  { name: "LETTERS", hot: "#ff3a06", tone: "#f4572a", x: 236, y: 232, d: 232, entries: 42, words: "11,280", since: "MAY", a: 15, b: 12, c: 0.21, f: 0.4 },
  { name: "WORK NOTES", hot: "#ffbe00", tone: "#f6c62e", x: 112, y: 356, d: 176, entries: 31, words: "7,940", since: "JAN", a: 13, b: 16, c: 0.17, f: 2.1 },
  { name: "WALKS", hot: "#1faa6c", tone: "#4fb98a", x: 268, y: 446, d: 150, entries: 18, words: "3,105", since: "MAR", a: 17, b: 11, c: 0.24, f: 4.2 },
  { name: "DREAMS", hot: "#7a70f2", tone: "#9a93f0", x: 138, y: 566, d: 164, entries: 23, words: "4,460", since: "FEB", a: 12, b: 15, c: 0.19, f: 1.3 },
  { name: "FAMILY", hot: "#1580e6", tone: "#429be6", x: 286, y: 618, d: 118, entries: 9, words: "1,870", since: "AUG", a: 14, b: 10, c: 0.27, f: 3.1 },
];
const CTX_MID = { x: 196, y: 372 };
const TICKS = 62;
const TICK_START = 19;

/* ------------------------------------------------------------------ focus
   The plot is 337×300: hours (or days) run from x 24 to 326, focus from the
   foot (y 268) to the top (y 44). */
type Pt = [number, number];
const DAILY: Pt[] = [[8, 0.14], [8.8, 0.3], [9.6, 0.3], [10.67, 0.9], [11.4, 0.84], [12.6, 0.84], [13.4, 0.5], [14.2, 0.36], [15, 0.36], [15.8, 0.62], [16.6, 0.44], [18, 0.44]];
const WEEKLY: Pt[] = [[0, 0.5], [0.55, 0.5], [1, 0.68], [1.6, 0.68], [2, 0.42], [2.5, 0.42], [3, 0.9], [3.6, 0.86], [4, 0.6], [4.6, 0.6], [5, 0.3], [5.5, 0.3], [6, 0.4]];
const MODES = {
  daily: {
    pts: DAILY,
    lo: 8,
    hi: 18,
    cols: [8, 10, 12, 14, 16, 18].map((h) => [h, `${String(h).padStart(2, "0")}:00`] as [number, string]),
    foot: ["TIME", "08:00 TO 18:00"],
    stats: [
      ["Longest stretch", "1 H 52 MIN"],
      ["Peak", "10:40 TO 11:25"],
      ["Drifted most", "14:10 TO 15:00"],
      ["Written today", "1,284 WORDS"],
    ],
    say: ["You were most here at ", "10:40", " this morning."],
  },
  weekly: {
    pts: WEEKLY,
    lo: -0.35,
    hi: 6.35,
    cols: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"].map((d, i) => [i, d] as [number, string]),
    foot: ["WEEK 38", "14 TO 20 SEP"],
    stats: [
      ["Longest stretch", "2 H 31 MIN"],
      ["Best day", "THURSDAY"],
      ["Thinnest day", "SATURDAY"],
      ["Written this week", "6,902 WORDS"],
    ],
    say: ["Your best day so far was ", "Thursday", ", by a long way."],
  },
} as const;
type Mode = keyof typeof MODES;
const r2 = (n: number) => Math.round(n * 100) / 100;
const PX = (m: Mode, v: number) => r2(24 + ((v - MODES[m].lo) / (MODES[m].hi - MODES[m].lo)) * 302);
const PY = (f: number) => r2(268 - f * 224);
const pathOf = (m: Mode) => MODES[m].pts.map(([v, f], i) => `${i ? "L" : "M"}${PX(m, v)} ${PY(f)}`).join(" ");
const peakOf = (m: Mode) => MODES[m].pts.reduce((best, p, i, all) => (p[1] > all[best][1] ? i : best), 0);
const hourLabel = (m: Mode, v: number) => {
  if (m === "weekly") return ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"][Math.max(0, Math.min(6, Math.round(v)))];
  const mins = Math.round((v * 60) / 5) * 5;
  return `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
};

/* ------------------------------------------------------------------ sound
   Tiny synthesized ticks, made in the browser. Silent when `sound` is false,
   when the page sets <html data-cd-mute="1">, and until the visitor has
   touched the page. The AudioContext is created on the first sound. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 620, to = 420) => {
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
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.04, t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.045);
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/** One figure of the day. When it changes, the old one leaves upward and the new one rises into its place. */
function Roll({ v }: { v: number }) {
  const [pair, setPair] = useState({ cur: v, prev: v, k: 0 });
  if (pair.cur !== v) setPair({ cur: v, prev: pair.cur, k: pair.k + 1 });
  // The box keeps a width of its own: a "1" is narrower than a "0", and a box that followed the new figure at once
  // dragged the next figure over the one still leaving. A wider figure gets its room at once; a narrower one gives
  // it up only when the old figure has left.
  const box = useRef<HTMLSpanElement>(null);
  const now = useRef<HTMLElement>(null);
  useEffect(() => {
    const fit = () => {
      const el = box.current;
      if (!el || !now.current) return;
      const w = now.current.offsetWidth;
      el.style.transition = w >= el.offsetWidth ? "none" : "width .3s cubic-bezier(.3, .86, .3, 1) .28s";
      el.style.width = `${w}px`;
    };
    fit();
    let live = true;
    document.fonts?.ready.then(() => live && fit());
    return () => {
      live = false;
    };
  }, [pair.cur]);
  return (
    <span ref={box} className="mgn-dg" aria-hidden>
      {pair.k ? (
        <b key={`o${pair.k}`} className="mgn-out">
          {pair.prev}
        </b>
      ) : null}
      <b ref={now} key={`i${pair.k}`} className={pair.k ? "mgn-inn" : undefined}>
        {pair.cur}
      </b>
    </span>
  );
}

export default function Margin({ accent = "#ff6417", pace = 1, start = "month", sound = true }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const tick = useTick(sound);
  const root = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(Math.max(0, PAGES.indexOf(start)));
  const [enters, setEnters] = useState([0, 0, 0]); // how often each page has been entered; 0 = the first paint, everything already in place
  const [live, setLive] = useState(false); // on screen
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [held, setHeld] = useState(false); // someone touched it: the self-play waits
  const holdTimer = useRef(0);

  /* month */
  const [today, setToday] = useState(TODAY);
  const [sel, setSel] = useState<number | null>(null);
  const [cardDay, setCardDay] = useState(TODAY); // the day the card shows (it keeps it while it closes)
  const [rip, setRip] = useState({ k: 0, from: TODAY + LEAD - 1 });
  const [wave, setWave] = useState(false); // the dots are filling in after a change of page
  /* contexts */
  const [ctx, setCtx] = useState<number | null>(null);
  const [gather, setGather] = useState(0);
  const [ticks, setTicks] = useState(TICK_START);
  const [running, setRunning] = useState(false);
  /* focus */
  const [mode, setMode] = useState<Mode>("daily");
  const [draw, setDraw] = useState(0);
  const [point, setPoint] = useState<number | null>(null); // where on the line the visitor points, 0 to 1
  const [tip, setTip] = useState<{ x: number; y: number; label: string; value: number } | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setCalm(mq.matches);
    set();
    mq.addEventListener("change", set);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", set);
      window.clearTimeout(holdTimer.current);
    };
  }, []);

  // The page follows the `start` prop when it changes (a control in a gallery, a deep link).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const p = Math.max(0, PAGES.indexOf(start));
    setPage(p);
    setEnters((e) => e.map((n, i) => (i === p ? n + 1 : n)));
    setWave(p === 0);
    setSel(null);
    setCtx(null);
    if (p === 2) setDraw((n) => n + 1);
  }, [start]);

  /** A real touch: the self-play stops and starts again six seconds after the last one. */
  const touched = useCallback(() => {
    setHeld(true);
    window.clearTimeout(holdTimer.current);
    holdTimer.current = window.setTimeout(() => setHeld(false), 6000);
  }, []);

  const go = useCallback((p: number) => {
    setPage((was) => {
      if (was !== p) {
        setEnters((e) => e.map((n, i) => (i === p ? n + 1 : n)));
        setWave(p === 0);
        setSel(null);
        setCtx(null);
        setPoint(null);
        if (p === 2) setDraw((n) => n + 1);
      }
      return p;
    });
  }, []);

  /** Open a day (or, with null, close the card); the dots ripple out from `from`. */
  const pick = useCallback((d: number | null, from?: number) => {
    setSel(d);
    if (d !== null) setCardDay(d);
    setWave(false);
    const origin = d ?? from;
    if (origin !== undefined) setRip((r) => ({ k: r.k + 1, from: origin + LEAD - 1 }));
  }, []);

  /* ---------------------------------------------------------- the self-play */
  useEffect(() => {
    if (!live || calm || held || pace <= 0) return;
    const at = (ms: number, fn: () => void) => window.setTimeout(fn, ms / pace);
    const timers: number[] = [];
    if (page === 0) {
      timers.push(
        at(1000, () => pick(9)),
        at(3300, () => pick(null, 9)),
        at(4200, () => {
          setToday(TODAY + 1);
          setWave(false);
          setRip((r) => ({ k: r.k + 1, from: TODAY + LEAD }));
        }),
        at(6200, () => go(1)),
      );
    } else if (page === 1) {
      timers.push(
        at(1400, () => setCtx(0)),
        at(4000, () => setCtx(null)),
        at(6400, () => go(2)),
      );
    } else {
      timers.push(
        at(3200, () => {
          setMode("weekly");
          setDraw((n) => n + 1);
        }),
        at(6600, () => {
          setToday(TODAY);
          setMode("daily");
          go(0);
        }),
      );
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [live, calm, held, pace, page, go, pick]);

  /* ------------------------------------------------- the day's bar of ticks */
  useEffect(() => {
    if (!live || calm || page !== 1) return;
    const t = window.setInterval(() => setTicks((n) => (n >= TICKS ? TICK_START : n + 1)), running ? 360 : 950);
    return () => window.clearInterval(t);
  }, [live, calm, page, running]);

  /* ------------------------------------------------------ the lights drift */
  const blobs = useRef<(HTMLButtonElement | null)[]>([]);
  const pose = useRef(CTXS.map((c) => ({ x: c.x, y: c.y, s: 1, o: 1 })));
  const ctxRef = useRef<number | null>(null);
  const gatherAt = useRef(-10);
  useEffect(() => {
    ctxRef.current = ctx;
  }, [ctx]);
  useEffect(() => {
    if (gather) gatherAt.current = performance.now() / 1000;
  }, [gather]);
  useEffect(() => {
    const place = (t: number, k: number) => {
      const chosen = ctxRef.current;
      const pulse = Math.max(0, 1 - (t - gatherAt.current) / 0.9);
      const pull = Math.sin(pulse * Math.PI) * 0.34;
      CTXS.forEach((c, i) => {
        const p = pose.current[i];
        let tx = c.x + (calm ? 0 : Math.sin(t * c.c + c.f) * c.a + Math.sin(t * c.c * 0.43 + c.f * 2) * c.a * 0.6);
        let ty = c.y + (calm ? 0 : Math.cos(t * c.c * 0.8 + c.f) * c.b + Math.cos(t * c.c * 0.37 + c.f) * c.b * 0.5);
        let ts = 1 + (calm ? 0 : Math.sin(t * c.c * 1.3 + c.f) * 0.035);
        let to = 1;
        if (chosen === i) {
          tx = CTX_MID.x;
          ty = CTX_MID.y;
          ts = Math.min(1.55, 300 / c.d);
        } else if (chosen !== null) {
          const dx = tx - CTX_MID.x;
          const dy = ty - CTX_MID.y;
          const len = Math.hypot(dx, dy) || 1;
          tx += (dx / len) * 34;
          ty += (dy / len) * 34;
          ts = 0.8;
          to = 0.34;
        }
        tx += (CTX_MID.x - tx) * pull;
        ty += (CTX_MID.y + 60 - ty) * pull;
        p.x += (tx - p.x) * k;
        p.y += (ty - p.y) * k;
        p.s += (ts - p.s) * k;
        p.o += (to - p.o) * k;
        const el = blobs.current[i];
        if (el) {
          el.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(2)}px, 0) scale(${p.s.toFixed(3)})`;
          el.style.opacity = p.o.toFixed(3);
        }
      });
    };
    if (calm || !live || page !== 1) {
      place(0, 1);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      place(now / 1000, 1 - Math.exp(-dt * 5.2));
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [calm, live, page, ctx]);

  /* ----------------------------------------------- the line draws itself */
  const line = useRef<SVGPathElement>(null);
  const dot = useRef<SVGGElement>(null);
  const table = useRef<{ x: number; y: number }[]>([]);
  const dotAt = useRef(0);
  const pointRef = useRef<number | null>(null);
  const d = useMemo(() => pathOf(mode), [mode]);
  const peakFrac = useRef(0);
  const putRef = useRef<((f: number) => void) | null>(null);
  useEffect(() => {
    pointRef.current = point;
  }, [point]);
  useEffect(() => {
    const path = line.current;
    const mark = dot.current;
    if (!path || !mark) return;
    const total = path.getTotalLength();
    const samples = 160;
    table.current = Array.from({ length: samples + 1 }, (_, i) => {
      const p = path.getPointAtLength((i / samples) * total);
      return { x: p.x, y: p.y };
    });
    const pk = MODES[mode].pts[peakOf(mode)];
    const px = PX(mode, pk[0]);
    let best = 0;
    table.current.forEach((p, i) => {
      if (Math.abs(p.x - px) < Math.abs(table.current[best].x - px)) best = i;
    });
    peakFrac.current = best / samples;
    const put = (f: number) => {
      const p = path.getPointAtLength(Math.max(0, Math.min(1, f)) * total);
      mark.setAttribute("transform", `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)})`);
      dotAt.current = f;
    };
    putRef.current = put;
    // The first paint, reduced motion, or off the page: drawn, the dot on the peak.
    const settled = draw === 0 || calm || page !== 2 || !live;
    path.style.strokeDashoffset = settled ? "0" : "1";
    put(settled ? (pointRef.current ?? peakFrac.current) : 0);
    if (calm || page !== 2 || !live) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1700;
    const fresh = !settled;
    const loop = (now: number) => {
      const raw = fresh ? Math.min(1, Math.max(0, (now - t0) / dur)) : 1;
      const p = 1 - Math.pow(1 - raw, 2.4);
      path.style.strokeDashoffset = (1 - p).toFixed(4);
      const want = raw < 1 ? Math.min(p, peakFrac.current) : (pointRef.current ?? peakFrac.current);
      put(raw < 1 ? want : dotAt.current + (want - dotAt.current) * 0.16);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [mode, draw, calm, page, live]);

  /** Where the pointer is over the plot → a place on the line, and what it says there. */
  const pointAt = (clientX: number, box: DOMRect) => {
    const x = ((clientX - box.left) / box.width) * 337;
    const t = table.current;
    if (!t.length) return;
    let best = 0;
    for (let i = 1; i < t.length; i++) if (Math.abs(t[i].x - x) < Math.abs(t[best].x - x)) best = i;
    showPoint(best / (t.length - 1));
  };
  const showPoint = (f: number) => {
    const t = table.current;
    if (!t.length) return;
    const p = t[Math.round(Math.max(0, Math.min(1, f)) * (t.length - 1))];
    const m = MODES[mode];
    const v = m.lo + ((p.x - 24) / 302) * (m.hi - m.lo);
    setPoint(f);
    if (calm) putRef.current?.(f);
    setTip({ x: r2(p.x), y: r2(p.y), label: hourLabel(mode, v), value: Math.round(((268 - p.y) / 224) * 100) });
  };
  const leavePoint = () => {
    if (calm) putRef.current?.(peakFrac.current);
    setPoint(null);
    setTip(null);
  };

  /* -------------------------------------------------------------- a swipe */
  const drag = useRef<{ x: number; y: number; on: boolean; id: number } | null>(null);
  const swiped = useRef(0);
  const [dx, setDx] = useState(0);
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, on: false, id: e.pointerId };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    if (!g || (e.pointerType === "mouse" && e.buttons === 0)) return;
    const mx = e.clientX - g.x;
    const my = e.clientY - g.y;
    if (!g.on) {
      if (Math.abs(mx) < 10 || Math.abs(mx) < Math.abs(my) * 1.2) return;
      if ((e.target as HTMLElement).closest("[data-noswipe]")) return;
      g.on = true;
      touched();
      try {
        e.currentTarget.setPointerCapture(g.id);
      } catch {
        /* fine */
      }
    }
    const edge = (page === 0 && mx > 0) || (page === PAGES.length - 1 && mx < 0);
    setDx(edge ? mx * 0.28 : mx);
  };
  const onUp = () => {
    const g = drag.current;
    drag.current = null;
    if (!g?.on) return;
    swiped.current = performance.now();
    const move = dx;
    setDx(0);
    if (move < -64 && page < PAGES.length - 1) go(page + 1);
    else if (move > 64 && page > 0) go(page - 1);
  };
  /** A press that was really the end of a swipe is not a press. */
  const pressed = () => performance.now() - swiped.current > 260;

  /* ---------------------------------------------------------- the month */
  const shown = sel ?? today;
  const entries = today - 1 - [...MISSED].filter((m) => m < today).length;
  const totalWords = useMemo(() => {
    let n = 0;
    for (let i = 1; i < today; i++) if (!MISSED.has(i)) n += wordsOf(i);
    return n.toLocaleString("en-US");
  }, [today]);
  const card = { day: cardDay, row: Math.min(3, Math.floor((cardDay + LEAD - 1) / 7)), x: 0, y: 0 };
  card.x = ((cardDay + LEAD - 1) % 7) * 50 + 22.5;
  card.y = (Math.floor((cardDay + LEAD - 1) / 7) - card.row) * 50 + 22.5;
  const onGridKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? 7 : e.key === "ArrowUp" ? -7 : 0;
    if (!step) return;
    const from = Number((e.target as HTMLElement).dataset.day);
    if (!from) return;
    const to = Math.max(1, Math.min(DAYS, from + step));
    e.preventDefault();
    e.currentTarget.querySelector<HTMLButtonElement>(`[data-day="${to}"]`)?.focus();
  };
  const tens = Math.floor(shown / 10);
  const ones = shown % 10;
  const mins = ticks * 4;

  return (
    <div
      ref={root}
      className={`mgn-root${calm ? " mgn-calm" : ""}${live ? "" : " mgn-off"}`}
      data-page={PAGES[page]}
      style={{ "--mgn-accent": accent, "--mgn-p": page, "--mgn-dx": `${Math.round(dx)}px` } as CSSProperties}
      onPointerDownCapture={(e) => e.isTrusted && touched()}
      onKeyDownCapture={(e) => e.isTrusted && touched()}
    >
      <style>{css}</style>

      <div className={`mgn-track${dx ? " mgn-dragging" : ""}`} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        {/* ------------------------------------------------------- month */}
        <section className={`mgn-page mgn-month${page === 0 ? " mgn-here" : ""}`} style={{ "--x": Math.sign(0 - page) } as CSSProperties} aria-label="Month" aria-hidden={page !== 0} inert={page !== 0}>
          <p className="mgn-mark">
            <i />
            MARGIN
          </p>
          <button
            type="button"
            className="mgn-plus"
            aria-label="Open today's entry"
            onClick={() => {
              if (!pressed()) return;
              tick(700, 520);
              pick(sel === today ? null : today, today);
            }}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden>
              <path d="M8 2.5v11M2.5 8h11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            </svg>
          </button>

          <div className="mgn-num" aria-label={`${shown} September`}>
            <Roll v={tens} />
            <Roll v={ones} />
          </div>
          <div className="mgn-when">
            <p>
              <b>SEPTEMBER</b>
              <span>2026</span>
            </p>
            <em key={weekdayOf(shown)} className={rip.k ? "mgn-word" : undefined}>
              {weekdayOf(shown)}
            </em>
          </div>

          <div className="mgn-wk" aria-hidden>
            {["M", "T", "W", "T", "F", "S", "S"].map((l, i) => (
              <span key={i} className={i === (shown + LEAD - 1) % 7 ? "mgn-on" : undefined}>
                {l}
              </span>
            ))}
          </div>
          <div key={enters[0]} className={`mgn-grid${wave ? " mgn-wave" : rip.k ? ` mgn-rip${rip.k % 2}` : ""}`} role="group" aria-label="September 2026" onKeyDown={onGridKey}>
            {Array.from({ length: CELLS }, (_, i) => {
              const day = i - LEAD + 1;
              const col = i % 7;
              const row = Math.floor(i / 7);
              const dist = Math.hypot(col - (rip.from % 7), row - Math.floor(rip.from / 7));
              const style = { "--d": `${Math.round(dist * 46)}ms`, "--w": `${(col + row) * 38}ms` } as CSSProperties;
              if (day < 1 || day > DAYS) return <span key={i} className="mgn-dot mgn-ring" style={style} aria-hidden />;
              const kind = day === today ? "mgn-today" : day < today && !MISSED.has(day) ? "mgn-ink" : "mgn-grey";
              return (
                <button
                  key={i}
                  type="button"
                  data-day={day}
                  className={`mgn-dot ${kind}${sel === day ? " mgn-sel" : ""}`}
                  style={style}
                  aria-label={`${weekdayOf(day)} ${day} September${day === today ? ", today" : day < today && !MISSED.has(day) ? ", written" : ""}`}
                  aria-pressed={sel === day}
                  onClick={() => {
                    if (!pressed()) return;
                    tick(day === today ? 760 : 600, 430);
                    pick(sel === day ? null : day, day);
                  }}
                />
              );
            })}
            <div
              className={`mgn-card${sel !== null ? " mgn-open" : ""}`}
              style={{ top: card.row * 50 - 6, "--cx": `${card.x + 6}px`, "--cy": `${card.y + 6}px` } as CSSProperties}
              aria-live="polite"
              onClick={() => pressed() && pick(null, card.day)}
            >
              <p className="mgn-card-top">
                <span>
                  {weekdayOf(card.day).toUpperCase()} {String(card.day).padStart(2, "0")} SEP
                </span>
                <span>{LINES[card.day] && card.day <= today ? `${wordsOf(card.day)} WORDS` : card.day > today ? "TO COME" : "NO ENTRY"}</span>
              </p>
              <p className="mgn-card-line">{card.day > today ? "Not written yet." : (LINES[card.day] ?? "Nothing that day. A Sunday.")}</p>
            </div>
          </div>
          <p className="mgn-sum">
            <span>{entries} ENTRIES</span>
            <span>{totalWords} WORDS THIS MONTH</span>
          </p>
        </section>

        {/* ---------------------------------------------------- contexts */}
        <section className={`mgn-page mgn-ctxs${page === 1 ? " mgn-here" : ""}`} style={{ "--x": Math.sign(1 - page) } as CSSProperties} aria-label="Contexts" aria-hidden={page !== 1} inert={page !== 1}>
          <header className="mgn-bar">
            <span className="mgn-count">{CTXS.length} OF THEM</span>
            <h2>Contexts</h2>
            <button
              type="button"
              className="mgn-ico"
              aria-label="Gather the contexts"
              onClick={() => {
                if (!pressed()) return;
                tick(540, 360);
                setCtx(null);
                setGather((n) => n + 1);
              }}
            >
              {/* four arrows to the middle: it gathers the lights */}
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
                <path d="M3 3l4.6 4.6M7.6 4.2v3.4H4.2M17 3l-4.6 4.6M12.4 4.2v3.4h3.4M3 17l4.6-4.6M7.6 15.8v-3.4H4.2M17 17l-4.6-4.6M12.4 15.8v-3.4h3.4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </header>
          <div key={enters[1]} className={`mgn-field${enters[1] ? " mgn-bloom" : ""}`}>
            {CTXS.map((c, i) => (
              <button
                key={c.name}
                ref={(el) => {
                  blobs.current[i] = el;
                }}
                type="button"
                className={`mgn-blob${ctx === i ? " mgn-chosen" : ""}`}
                style={{ width: c.d, height: c.d, margin: -c.d / 2, "--hot": c.hot, "--tone": c.tone, transform: `translate3d(${c.x}px, ${c.y}px, 0) scale(1)`, "--i": i } as CSSProperties}
                aria-pressed={ctx === i}
                aria-label={`${c.name}, ${c.entries} entries`}
                onClick={() => {
                  if (!pressed()) return;
                  tick(ctx === i ? 420 : 560, ctx === i ? 300 : 700);
                  setCtx(ctx === i ? null : i);
                }}
              >
                <span className="mgn-glow" aria-hidden />
                <span className="mgn-core" aria-hidden />
                <span className="mgn-name">
                  {c.name}
                  <small>
                    {c.entries} ENTRIES · {c.words} WORDS
                    <br />
                    SINCE {c.since}
                  </small>
                </span>
              </button>
            ))}
          </div>
          <div className="mgn-day">
            <p>
              <b>Today</b>
              <span>
                {Math.floor(mins / 60)} H {String(mins % 60).padStart(2, "0")} {running ? "AND WRITING" : "WRITTEN"}
              </span>
            </p>
            <div className="mgn-ticks" style={{ "--n": ticks } as CSSProperties} role="img" aria-label={`${Math.round((ticks / TICKS) * 100)}% of the day`}>
              <i />
            </div>
            <button
              type="button"
              className={`mgn-go${running ? " mgn-running" : ""}`}
              aria-pressed={running}
              aria-label={running ? "Stop writing" : "Start writing"}
              onClick={() => {
                if (!pressed()) return;
                tick(running ? 380 : 660, running ? 260 : 880);
                setRunning(!running);
              }}
            >
              <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden>
                <g className="mgn-go-ring">
                  {Array.from({ length: 12 }, (_, i) => (
                    <circle key={i} cx={r2(22 + Math.cos((i / 12) * Math.PI * 2) * 13)} cy={r2(22 + Math.sin((i / 12) * Math.PI * 2) * 13)} r="1.05" />
                  ))}
                </g>
                <circle className="mgn-go-dot" cx="22" cy="22" r="3.2" />
              </svg>
            </button>
          </div>
        </section>

        {/* ------------------------------------------------------- focus */}
        <section className={`mgn-page mgn-focus${page === 2 ? " mgn-here" : ""}`} style={{ "--x": Math.sign(2 - page) } as CSSProperties} aria-label="Focus" aria-hidden={page !== 2} inert={page !== 2}>
          <svg key={`a${draw}`} className={`mgn-arcs${draw ? " mgn-arcs-in" : ""}`} viewBox="0 0 393 852" width="393" height="852" aria-hidden>
            <circle cx="-38" cy="96" r="150" pathLength={1} />
            <circle cx="-30" cy="330" r="236" pathLength={1} />
            <circle cx="96" cy="760" r="330" pathLength={1} />
          </svg>
          <header className="mgn-said">
            <p key={mode} className={draw ? "mgn-word" : undefined}>
              {MODES[mode].say[0]}
              <b>{MODES[mode].say[1]}</b>
              {MODES[mode].say[2]}
            </p>
            <div>
              <b>Thursday</b>
              <span>SEP 17 2026</span>
            </div>
          </header>
          <div
            className="mgn-plot"
            data-noswipe
            role="slider"
            tabIndex={page === 2 ? 0 : -1}
            aria-label="Focus through the day"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={tip?.value ?? Math.round(MODES[mode].pts[peakOf(mode)][1] * 100)}
            aria-valuetext={tip ? `${tip.label}, focus ${tip.value}` : "The peak"}
            onPointerMove={(e) => (e.pointerType !== "mouse" || e.buttons === 0 || e.buttons === 1) && pointAt(e.clientX, e.currentTarget.getBoundingClientRect())}
            onPointerDown={(e) => pointAt(e.clientX, e.currentTarget.getBoundingClientRect())}
            onPointerLeave={leavePoint}
            onBlur={leavePoint}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 0.04 : e.key === "ArrowLeft" ? -0.04 : 0;
              if (e.key === "Home") showPoint(0);
              else if (e.key === "End") showPoint(1);
              else if (step) showPoint((point ?? peakFrac.current) + step);
              else return;
              e.preventDefault();
            }}
          >
            <svg viewBox="0 0 337 300" width="337" height="300" aria-hidden>
              {MODES[mode].cols.map(([v, label]) => (
                <g key={label}>
                  <line className="mgn-rule" x1={PX(mode, v)} x2={PX(mode, v)} y1="30" y2="276" />
                  <text className="mgn-tx" x={PX(mode, v)} y="18" textAnchor="middle">
                    {label}
                  </text>
                </g>
              ))}
              <text className="mgn-tx" transform="translate(9 168) rotate(-90)" textAnchor="middle">
                FOCUS
              </text>
              <path ref={line} className="mgn-line" d={d} pathLength={1} />
              <circle className={`mgn-end${draw ? " mgn-end-in" : ""}`} cx={PX(mode, MODES[mode].pts[MODES[mode].pts.length - 1][0])} cy={PY(MODES[mode].pts[MODES[mode].pts.length - 1][1])} r="2.6" key={`${mode}${draw}`} />
              <g ref={dot} transform={`translate(${PX(mode, MODES[mode].pts[peakOf(mode)][0])} ${PY(MODES[mode].pts[peakOf(mode)][1])})`}>
                <circle className="mgn-halo" r="11" fill={`url(#${uid}h)`} />
                <circle className="mgn-peak" r="4.2" />
              </g>
              <defs>
                <radialGradient id={`${uid}h`}>
                  <stop offset="0" stopColor="#f0452a" stopOpacity=".5" />
                  <stop offset="1" stopColor="#f0452a" stopOpacity="0" />
                </radialGradient>
              </defs>
            </svg>
            <span className={`mgn-tip${tip ? " mgn-tip-on" : ""}`} style={tip ? ({ left: Math.max(46, Math.min(291, tip.x)), top: tip.y } as CSSProperties) : undefined}>
              {tip ? `${tip.label} · ${tip.value}` : ""}
            </span>
          </div>
          <p className="mgn-axis">
            <span>{MODES[mode].foot[0]}</span>
            <span>{MODES[mode].foot[1]}</span>
          </p>
          <dl key={`${mode}${draw}`} className={`mgn-stats${draw ? " mgn-stats-in" : ""}`}>
            {MODES[mode].stats.map(([k, v], i) => (
              <div key={k} style={{ "--i": i } as CSSProperties}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mgn-switch">
            Focus
            <button
              type="button"
              aria-label={`Showing ${mode}. Switch`}
              onClick={() => {
                if (!pressed()) return;
                tick(600, 760);
                leavePoint();
                setMode(mode === "daily" ? "weekly" : "daily");
                setDraw((n) => n + 1);
              }}
            >
              [{mode === "daily" ? "Daily" : "Weekly"}]
            </button>
          </p>
        </section>
      </div>

      {/* the paper's grain, over everything */}
      <svg className="mgn-grain" aria-hidden>
        <filter id={`${uid}g`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 0.09  0 0 0 0 0.085  0 0 0 0 0.08  0 0 0 0.5 0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${uid}g)`} />
      </svg>

      <nav className="mgn-nav" aria-label="Pages">
        {["Month", "Contexts", "Focus"].map((label, i) => (
          <button
            key={label}
            type="button"
            aria-current={page === i ? "page" : undefined}
            onClick={() => {
              tick(520 + i * 60, 400 + i * 60);
              go(i);
            }}
          >
            {label}
          </button>
        ))}
        <i aria-hidden />
      </nav>

      <div className="mgn-status" aria-hidden>
        <span className="mgn-clock">9:41</span>
        <span className="mgn-sys">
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
          <svg viewBox="0 0 27 13" width="27" height="13">
            <rect x="0.5" y="0.5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
            <rect x="2" y="2" width="20" height="9" rx="2.5" />
            <path d="M25 4.5c.9.3 1.5 1.1 1.5 2s-.6 1.7-1.5 2Z" fillOpacity=".45" />
          </svg>
        </span>
      </div>
      <span className="mgn-home" aria-hidden />
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@400;500;600;700;800;900&display=swap');

.mgn-root { --mgn-ink: #171614; --mgn-soft: #8c8881; --mgn-paper: #e5e1da; --mgn-mono: "IBM Plex Mono", ui-monospace, "SF Mono", Menlo, monospace;
  position: relative; width: 393px; height: 852px; overflow: hidden; background: var(--mgn-paper); color: var(--mgn-ink);
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-size: 16px; line-height: 1.2; font-weight: 400; letter-spacing: normal; -webkit-font-smoothing: antialiased; text-align: left;
  transition: background-color .6s ease; user-select: none; -webkit-user-select: none; touch-action: pan-y; }
.mgn-root[data-page="contexts"] { --mgn-paper: #efe7d8; }
/* its own reset, so it is the same with or without a page reset (Tailwind's preflight) under it. Inside :where(), so
   it weighs nothing: every class below wins over it */
:where(.mgn-root, .mgn-root *, .mgn-root *::before, .mgn-root *::after) { box-sizing: border-box; margin: 0; padding: 0; }
:where(.mgn-root) button { font: inherit; letter-spacing: inherit; color: inherit; background: none; border: 0; border-radius: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; appearance: none; -webkit-appearance: none; }
:where(.mgn-root) svg { display: block; max-width: none; }
:where(.mgn-root) b { font-weight: 700; }
:where(.mgn-root) :is(i, em) { font-style: normal; }
:where(.mgn-root) button:focus-visible, .mgn-plot:focus-visible { outline: 2px solid var(--mgn-ink); outline-offset: 3px; }

.mgn-track { position: absolute; inset: 0; }
/* each page waits one page width to the left or right of the screen (--x: -1, 0 or 1), so going from the last to the
   first brings the first straight in and never drags the middle one across. Only the page on screen, the one leaving
   and, during a swipe, its neighbours are drawn. */
.mgn-page { position: absolute; left: 0; top: 0; width: 393px; height: 852px; transform: translate3d(calc(var(--x) * 393px + var(--mgn-dx)), 0, 0); visibility: hidden; transition: transform .62s cubic-bezier(.22, 1, .28, 1), visibility 0s .62s; will-change: transform; }
.mgn-page.mgn-here { visibility: visible; transition: transform .62s cubic-bezier(.22, 1, .28, 1), visibility 0s; }
.mgn-dragging .mgn-page { visibility: visible; transition: none; }
/* off the screen, nothing runs */
.mgn-off *, .mgn-off *::before, .mgn-off *::after { animation-play-state: paused !important; }

/* ------------------------------------------------------------- month */
.mgn-mark { position: absolute; left: 28px; top: 74px; display: flex; align-items: center; gap: 8px; font: 500 10.5px/1 var(--mgn-mono); letter-spacing: .16em; color: var(--mgn-soft); }
.mgn-mark i { width: 6px; height: 6px; border-radius: 50%; background: var(--mgn-accent); }
.mgn-plus { position: absolute; right: 22px; top: 58px; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .2s cubic-bezier(.3, 1.4, .5, 1), background-color .2s; }
.mgn-plus::before { content: ""; position: absolute; inset: 3px; border-radius: 50%; border: 1.5px solid rgba(23, 22, 20, .16); }
.mgn-plus:active { transform: scale(.9); }
@media (hover: hover) { .mgn-plus:hover { background: rgba(23, 22, 20, .05); } }

.mgn-num { position: absolute; left: 20px; top: 150px; display: flex; font-size: 204px; font-weight: 900; letter-spacing: -.03em; line-height: .78em; height: .78em; overflow: hidden; }
.mgn-dg { position: relative; display: block; height: .78em; }
.mgn-dg b { display: block; width: max-content; height: .78em; font-weight: 900; }
/* one roll: the old figure and the new one travel together, a full line apart, on the same curve, so they never share
   the line; the box of the number clips them */
.mgn-dg .mgn-out { position: absolute; left: 0; top: 0; animation: mgn-out .56s cubic-bezier(.3, .86, .3, 1) both; }
.mgn-dg .mgn-inn { animation: mgn-inn .56s cubic-bezier(.3, .86, .3, 1) both; }
@keyframes mgn-out { to { transform: translateY(-104%); } }
@keyframes mgn-inn { from { transform: translateY(104%); } }
.mgn-when { position: absolute; left: 28px; right: 28px; top: 330px; display: flex; justify-content: space-between; align-items: flex-start; font-size: 31px; line-height: 1.02; letter-spacing: -.022em; }
.mgn-when b { display: block; font-weight: 800; }
.mgn-when p span { display: block; font-weight: 400; color: var(--mgn-soft); }
.mgn-when em { font-style: normal; font-weight: 600; color: #57534d; }
.mgn-word { animation: mgn-word .45s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes mgn-word { from { opacity: 0; transform: translateY(8px); } }

.mgn-wk { position: absolute; left: 24px; top: 424px; width: 345px; display: grid; grid-template-columns: repeat(7, 45px); column-gap: 5px; font: 500 9.5px/1 var(--mgn-mono); letter-spacing: .08em; color: rgba(23, 22, 20, .42); text-align: center; }
.mgn-wk .mgn-on { color: var(--mgn-accent); }
.mgn-grid { position: absolute; left: 24px; top: 444px; width: 345px; display: grid; grid-template-columns: repeat(7, 45px); gap: 5px; }
.mgn-dot { position: relative; width: 45px; height: 45px; border-radius: 50%; display: block; }
.mgn-dot::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: #cbc7bf; transition: background-color .45s ease, transform .3s cubic-bezier(.3, 1.4, .5, 1), box-shadow .3s; }
.mgn-ink::before { background: var(--mgn-ink); }
.mgn-today::before { background: var(--mgn-accent); animation: mgn-breathe 2.6s ease-in-out infinite; }
.mgn-ring::before { background: rgba(255, 255, 255, .26); box-shadow: inset 0 0 0 1.5px rgba(23, 22, 20, .07); }
.mgn-dot:active::before { transform: scale(.86); }
.mgn-sel::before { box-shadow: 0 0 0 3px var(--mgn-paper), 0 0 0 4.5px var(--mgn-ink); }
@media (hover: hover) { button.mgn-dot:hover::before { transform: scale(1.07); } }
@keyframes mgn-breathe { 0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--mgn-accent) 34%, transparent); } 50% { box-shadow: 0 0 0 7px color-mix(in srgb, var(--mgn-accent) 0%, transparent); } }
/* the ripple from a press: two identical animations, swapped, so it starts again each time */
.mgn-rip0 .mgn-dot { animation: mgn-rip-a .62s cubic-bezier(.3, 1.3, .5, 1) var(--d) both; }
.mgn-rip1 .mgn-dot { animation: mgn-rip-b .62s cubic-bezier(.3, 1.3, .5, 1) var(--d) both; }
@keyframes mgn-rip-a { 0% { transform: scale(1); } 34% { transform: scale(.74); } 100% { transform: scale(1); } }
@keyframes mgn-rip-b { 0% { transform: scale(1); } 34% { transform: scale(.74); } 100% { transform: scale(1); } }
/* coming back to the page: the dots fill in a wave */
.mgn-wave .mgn-dot { animation: mgn-in .7s cubic-bezier(.3, 1.35, .5, 1) var(--w) both; }
@keyframes mgn-in { from { transform: scale(0); opacity: 0; } }

.mgn-card { position: absolute; left: -6px; width: 357px; height: 107px; border-radius: 28px; background: var(--mgn-ink); color: #f4f1ea; padding: 17px 20px 0; z-index: 3; cursor: pointer;
  clip-path: circle(0px at var(--cx) var(--cy)); transition: clip-path .34s cubic-bezier(.5, 0, .8, .4), visibility 0s .34s; visibility: hidden; }
.mgn-card.mgn-open { clip-path: circle(380px at var(--cx) var(--cy)); transition: clip-path .7s cubic-bezier(.2, .85, .25, 1); visibility: visible; }
.mgn-card-top { display: flex; justify-content: space-between; font: 500 10px/1 var(--mgn-mono); letter-spacing: .12em; color: rgba(244, 241, 234, .5); }
.mgn-card-top span:first-child { color: var(--mgn-accent); }
.mgn-card-line { margin-top: 13px; font-size: 19px; font-weight: 500; line-height: 1.2; letter-spacing: -.018em; text-wrap: balance; }
.mgn-sum { position: absolute; left: 28px; right: 28px; top: 712px; display: flex; justify-content: space-between; font: 500 10px/1 var(--mgn-mono); letter-spacing: .12em; color: var(--mgn-soft); }

/* ---------------------------------------------------------- contexts */
.mgn-bar { position: absolute; left: 0; right: 0; top: 58px; height: 44px; display: flex; align-items: center; justify-content: space-between; padding: 0 22px 0 28px; z-index: 2; }
.mgn-bar h2 { position: absolute; left: 0; right: 0; text-align: center; font-size: 17px; font-weight: 700; line-height: 1.2; letter-spacing: -.02em; pointer-events: none; }
.mgn-count { font: 500 10px/1 var(--mgn-mono); letter-spacing: .14em; color: rgba(23, 22, 20, .5); }
.mgn-ico { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; transition: transform .2s cubic-bezier(.3, 1.4, .5, 1); }
.mgn-ico:active { transform: scale(.86); }
.mgn-field { position: absolute; inset: 0; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 20px), transparent); mask-image: linear-gradient(90deg, transparent, #000 20px, #000 calc(100% - 20px), transparent); }
.mgn-blob { position: absolute; left: 0; top: 0; border-radius: 50%; will-change: transform, opacity; }
.mgn-glow, .mgn-core { position: absolute; border-radius: 50%; pointer-events: none; }
.mgn-glow { inset: -38%; background: radial-gradient(circle, color-mix(in srgb, var(--tone) 62%, transparent) 0%, color-mix(in srgb, var(--tone) 34%, transparent) 34%, color-mix(in srgb, var(--tone) 0%, transparent) 68%); }
.mgn-core { inset: 2%; background: radial-gradient(circle, var(--hot) 0%, var(--hot) 9%, var(--tone) 30%, color-mix(in srgb, var(--tone) 58%, transparent) 49%, color-mix(in srgb, var(--tone) 18%, transparent) 63%, color-mix(in srgb, var(--tone) 0%, transparent) 74%); filter: blur(12px); transition: filter .5s; }
.mgn-bloom .mgn-glow, .mgn-bloom .mgn-core { animation: mgn-bloom 1.1s cubic-bezier(.2, .9, .25, 1) calc(var(--i) * 90ms) both; }
@keyframes mgn-bloom { from { transform: scale(.2); opacity: 0; } }
.mgn-name { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 190px; text-align: center; font: 500 11px/1.35 var(--mgn-mono); letter-spacing: .14em; color: rgba(23, 22, 20, .86); }
.mgn-name small { display: block; height: 0; font: 400 8.5px/1.5 var(--mgn-mono); letter-spacing: .1em; opacity: 0; transform: translateY(-3px); transition: opacity .3s, transform .4s cubic-bezier(.2, .8, .2, 1); white-space: nowrap; }
.mgn-chosen .mgn-name small { opacity: .78; transform: translateY(5px); transition-delay: .22s; }
.mgn-chosen .mgn-core { filter: blur(9px); }
.mgn-chosen { z-index: 2; }
/* a light has no edge to put a ring on: the keyboard's focus is a hairline circle inside it */
.mgn-blob:focus-visible { outline: none; }
.mgn-blob:focus-visible::after { content: ""; position: absolute; inset: 15%; border-radius: 50%; border: 1.5px solid rgba(23, 22, 20, .6); pointer-events: none; }

.mgn-day { position: absolute; left: 28px; right: 22px; top: 688px; height: 60px; }
.mgn-day p { display: flex; align-items: baseline; gap: 10px; }
.mgn-day p b { font-size: 14px; font-weight: 700; letter-spacing: -.01em; }
.mgn-day p span { font: 500 9.5px/1 var(--mgn-mono); letter-spacing: .12em; color: rgba(23, 22, 20, .5); }
.mgn-ticks { position: absolute; left: 0; top: 27px; width: 248px; height: 24px; background: repeating-linear-gradient(90deg, rgba(23, 22, 20, .13) 0 2px, transparent 2px 4px); }
.mgn-ticks i { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--n) * 4px); background: repeating-linear-gradient(90deg, var(--mgn-ink) 0 2px, transparent 2px 4px); transition: width .3s steps(2, end); }
.mgn-go { position: absolute; right: 0; top: 8px; width: 44px; height: 44px; border-radius: 50%; transition: transform .2s cubic-bezier(.3, 1.4, .5, 1); }
.mgn-go::before { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 1.5px solid rgba(23, 22, 20, .14); transition: border-color .3s; }
.mgn-go:active { transform: scale(.88); }
.mgn-go svg { display: block; fill: rgba(23, 22, 20, .5); }
.mgn-go-ring { transform-origin: 22px 22px; }
.mgn-go-dot { fill: var(--mgn-ink); transition: fill .3s; transform-origin: 22px 22px; }
.mgn-running::before { border-color: var(--mgn-accent); }
.mgn-running .mgn-go-ring { animation: mgn-turn 4s linear infinite; }
.mgn-running .mgn-go-dot { fill: var(--mgn-accent); animation: mgn-beat 1s ease-in-out infinite; }
@keyframes mgn-turn { to { transform: rotate(360deg); } }
@keyframes mgn-beat { 50% { transform: scale(1.35); } }

/* ------------------------------------------------------------- focus */
.mgn-arcs { position: absolute; inset: 0; pointer-events: none; }
.mgn-arcs circle { fill: none; stroke: rgba(23, 22, 20, .085); stroke-width: 1; stroke-dasharray: 1; stroke-dashoffset: 0; }
.mgn-arcs-in circle { animation: mgn-arc 1.8s cubic-bezier(.3, .7, .2, 1) both; }
.mgn-arcs-in circle:nth-child(2) { animation-delay: .12s; }
.mgn-arcs-in circle:nth-child(3) { animation-delay: .24s; }
@keyframes mgn-arc { from { stroke-dashoffset: 1; } }
.mgn-said { position: absolute; left: 28px; right: 28px; top: 74px; display: flex; justify-content: space-between; align-items: flex-start; }
.mgn-said p { width: 196px; font-size: 15px; line-height: 1.32; letter-spacing: -.012em; color: #3a3733; }
.mgn-said p b { font-weight: 700; color: var(--mgn-ink); }
.mgn-said div { text-align: right; }
.mgn-said div b { display: block; font-size: 19px; font-weight: 700; letter-spacing: -.02em; line-height: 1.1; }
.mgn-said div span { display: block; margin-top: 5px; font: 500 9px/1 var(--mgn-mono); letter-spacing: .14em; color: var(--mgn-soft); }
.mgn-plot { position: absolute; left: 28px; top: 178px; width: 337px; height: 300px; touch-action: none; cursor: crosshair; border-radius: 6px; }
.mgn-plot svg { display: block; width: 337px; height: 300px; overflow: visible; }
.mgn-rule { stroke: rgba(23, 22, 20, .2); stroke-width: 1; stroke-dasharray: 2 3.4; }
.mgn-tx { font: 500 8px var(--mgn-mono); letter-spacing: .1em; fill: rgba(23, 22, 20, .52); }
.mgn-line { fill: none; stroke: var(--mgn-ink); stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 0; }
.mgn-end { fill: var(--mgn-ink); }
.mgn-end-in { animation: mgn-pop .4s cubic-bezier(.3, 1.5, .5, 1) 1.5s both; }
@keyframes mgn-pop { from { transform: scale(0); } }
.mgn-end { transform-box: fill-box; transform-origin: center; }
.mgn-peak { fill: #f0452a; }
.mgn-halo { animation: mgn-halo 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
@keyframes mgn-halo { 50% { transform: scale(1.5); opacity: .55; } }
.mgn-tip { position: absolute; transform: translate(-50%, -34px) scale(.9); padding: 5px 8px 4px; border-radius: 7px; background: var(--mgn-ink); color: #f4f1ea; font: 500 9.5px/1 var(--mgn-mono); letter-spacing: .1em; white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity .16s, transform .22s cubic-bezier(.3, 1.4, .5, 1), left .12s linear, top .12s linear; }
.mgn-tip-on { opacity: 1; transform: translate(-50%, -38px) scale(1); }
.mgn-axis { position: absolute; left: 52px; right: 28px; top: 486px; display: flex; justify-content: space-between; font: 500 8px/1 var(--mgn-mono); letter-spacing: .12em; color: rgba(23, 22, 20, .52); }
.mgn-stats { position: absolute; left: 28px; right: 28px; top: 548px; display: grid; grid-template-columns: 1fr 1fr; gap: 24px 22px; }
.mgn-stats dt { font-size: 15px; font-weight: 500; letter-spacing: -.012em; }
.mgn-stats dd { margin-top: 5px; font: 500 9.5px/1 var(--mgn-mono); letter-spacing: .12em; color: rgba(23, 22, 20, .58); }
.mgn-stats-in div { animation: mgn-word .5s cubic-bezier(.2, .8, .2, 1) calc(.5s + var(--i) * 90ms) both; }
.mgn-switch { position: absolute; left: 28px; top: 694px; display: flex; align-items: center; gap: 4px; font-size: 15px; font-weight: 500; letter-spacing: -.012em; }
.mgn-switch button { min-height: 44px; padding: 0 12px; font: 500 12px/1 var(--mgn-mono); letter-spacing: .06em; border-radius: 10px; transition: background-color .2s, transform .2s cubic-bezier(.3, 1.4, .5, 1); }
.mgn-switch button:active { transform: scale(.94); }
@media (hover: hover) { .mgn-switch button:hover { background: rgba(23, 22, 20, .06); } }

/* ------------------------------------------------- the bars and grain */
.mgn-grain { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; opacity: .2; mix-blend-mode: multiply; z-index: 4; }
.mgn-nav { position: absolute; left: 50%; bottom: 36px; transform: translateX(-50%); display: grid; grid-template-columns: repeat(3, 96px); z-index: 6; }
.mgn-nav button { height: 44px; border-radius: 12px; font: 500 10px/1 var(--mgn-mono); letter-spacing: .16em; text-transform: uppercase; color: rgba(23, 22, 20, .42); transition: color .3s; }
.mgn-nav button[aria-current] { color: var(--mgn-ink); }
.mgn-nav i { position: absolute; left: 45px; bottom: 5px; width: 6px; height: 6px; border-radius: 50%; background: var(--mgn-accent); transform: translateX(calc(var(--mgn-p) * 96px)); transition: transform .62s cubic-bezier(.3, 1.25, .4, 1); }
.mgn-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; color: var(--mgn-ink); }
.mgn-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.mgn-sys { display: flex; gap: 6px; align-items: center; }
.mgn-sys svg { fill: currentColor; display: block; }
.mgn-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--mgn-ink); z-index: 9; }

.mgn-calm .mgn-page, .mgn-calm .mgn-page.mgn-here, .mgn-calm .mgn-nav i, .mgn-calm .mgn-card, .mgn-calm .mgn-card.mgn-open, .mgn-calm .mgn-ticks i { transition: none; }
.mgn-calm .mgn-dg .mgn-inn, .mgn-calm .mgn-dot, .mgn-calm .mgn-dot::before, .mgn-calm .mgn-glow, .mgn-calm .mgn-core, .mgn-calm .mgn-word, .mgn-calm .mgn-stats div, .mgn-calm .mgn-end, .mgn-calm .mgn-halo, .mgn-calm .mgn-go-ring, .mgn-calm .mgn-go-dot { animation: none; }
.mgn-calm .mgn-dg .mgn-out { display: none; }
.mgn-calm .mgn-dg { transition: none !important; }
.mgn-calm .mgn-arcs circle { animation: none; }
@media (prefers-reduced-motion: reduce) {
  .mgn-page, .mgn-page.mgn-here, .mgn-nav i, .mgn-card, .mgn-card.mgn-open, .mgn-ticks i { transition: none; }
  .mgn-dg .mgn-out { display: none; }
  .mgn-dg { transition: none !important; }
  .mgn-arcs circle { animation: none; }
  .mgn-dg .mgn-inn, .mgn-dot, .mgn-dot::before, .mgn-glow, .mgn-core, .mgn-word, .mgn-stats div, .mgn-end, .mgn-halo, .mgn-go-ring, .mgn-go-dot { animation: none; }
}
`;
