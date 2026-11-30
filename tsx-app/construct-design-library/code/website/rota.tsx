"use client";
// Construct Design · rota. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=rota

/**
 * ROTA · website (a hero and four sections)
 *
 * A landing page for Rota, shift scheduling for restaurant groups, in light grey with one heat colour (a
 * tomato red) for the rush cells, the chips and the buttons. It loads two Google Fonts: Geist and Geist Mono.
 * The hero is the product: under the headline "Every shift covered before the doors open." sits a full
 * dashboard that runs a week by itself. It has pill tabs, three stat cards (one with a glowing photo) whose
 * numbers count and drift, a heat grid of service hours that fills a fortnight column by column, a split bar
 * of the week filled, a stacked checklist whose card flies to the back when every task is ticked, a timeline
 * with an event sliding day to day, and a count of who is on the floor. A small label above it flips the
 * board between light and dark mode.
 *
 * Then: "Who is short", the heat large for one venue, where each dashed gap is offered to the people free
 * to cover it and fills when one says yes (tabs switch between four venues); the same board after close, in
 * dark mode; pricing with a Monthly, Yearly switch and three plans; and a warm closing scene, "Doors at six.
 * Rota done by five.", with the buttons. Point at any heat cell for its covers and who is on.
 *
 * Every part plays by itself and pauses for a few seconds after you touch it. With tour on, the page scrolls
 * itself from section to section and back to the top inside its own frame, and stops when you scroll.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The photos are your own images.
 *
 *   <Rota />
 *   <Rota flow tour={false} heat="#2f6fe4" mode="dark" onCta={(which) => (which === "demo" ? book() : signUp())} />
 *
 * Props
 *   brand     the name in the nav, the                              "Rota"
 *             boards, the copy and the footer
 *   headline  the hero headline, two lines                          ["Every shift covered", "before the doors open."]
 *   lede      the paragraph beside the headline                     "Rota plans the floor and the kitchen for ..."
 *   cta       the main button label, also on the priced plans       "Start a free rota"
 *   heat      the one colour for rush cells, chips and              "#e4472b"
 *             buttons; its pink and cream are mixed from it
 *   mode      the hero board in "light" or "dark" mode              "light"
 *   images    the folder that holds glow.webp,                      "/design/websites/rota/"
 *             face-1.webp and face-2.webp
 *   autoplay  the boards and the "who is                            true
 *             short" story play by themselves
 *   tour      the page scrolls itself through                       true
 *             its sections inside its frame
 *   flow      the page flows in your document                       false
 *             instead of its own scroll box
 *   sound     a soft tick on clicks (only after a first click)      true
 *   onCta     called with "start", "demo", or a plan                none
 *             name ("One venue", "Group", "Estate")
 *
 * Keys: the heat grids are focusable; the arrow keys move a cursor over the cells, Enter or Space fills a gap
 * in "who is short", Escape lets go. The checklist tasks are checkbox buttons. Reduced motion: the page shows
 * its finished, still state, nothing plays or scrolls by itself and nothing animates.
 */
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, ReactNode, RefObject } from "react";

/* ------------------------------------------------------------------ feel (tuned by hand) */
const BEAT_MS = 1200; // the board's clock: one change on screen every beat
const STORY_MS = 1300; // the "who is short" story
const COUNT_MS = 1300; // a number counting in when its section arrives
const ROLL_MS = 700; // a number moving to a new value

/* ------------------------------------------------------------------ types */
type Job = (now: number) => boolean;
type Env = { add: (j: Job) => () => void; still: boolean; root: () => Element | null; blip: (f?: number) => void; img: (n: string) => string; brand: string };
type Task = [string, string];
type TaskList = { title: string; items: Task[] };
type Stat = { label: string; kind: "drift" | "tasks" | "fixed"; base: number; step?: number; fmt: Fmt; chip: string; icon: IconKey; glow?: boolean };
type BoardCopy = {
  date: string;
  scope: string;
  stats: Stat[];
  heatTitle: string;
  heatChip: string;
  heatRows: string[];
  heatFlip?: boolean;
  fillTitle: string;
  fill: [number, number, number];
  fillLabels: [string, string, string];
  lists: TaskList[];
  tlTitle: string;
  tlChip: string;
  tlDays: string[];
  tlRows: string[];
  event: string;
  floorLabel: string;
  floorBase: number;
  floorChip: string;
  floorSub: string;
};
type Fmt = "int" | "pct1" | "eur" | "pct";
type IconKey = "plate" | "clock" | "pct" | "coin" | "search" | "bell" | "chev" | "check" | "sun" | "moon" | "arrow" | "people" | "swap" | "send";

export type RotaProps = {
  brand?: string;
  headline?: [string, string];
  lede?: string;
  cta?: string;
  /** The heat: one colour makes the rush cells, the chips and the buttons; its pink and cream are mixed from it. */
  heat?: string;
  /** The hero board in light or dark mode (the little label above it switches it too). */
  mode?: "light" | "dark";
  /** Folder of glow.webp, face-1.webp, face-2.webp. */
  images?: string;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: (which: string) => void;
};

/* ------------------------------------------------------------------ content */
const TABS = ["Today", "Rota", "Venues", "People", "Payroll"];
const DAY = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const CREW = ["Ines", "Marco", "Sade", "Tomás", "Priya", "Jun", "Oskar", "Leah", "Bea", "Kofi", "Nadia", "Rui", "Elif", "Sam"];
// Floor heat, a fortnight, four service hours (top row latest): 0 calm, 1 busy, 2 rush.
const HEAT14 = [
  [0, 0, 0, 1, 2, 2, 1, 0, 0, 1, 1, 2, 2, 0],
  [0, 1, 1, 2, 2, 2, 1, 1, 0, 1, 2, 2, 2, 1],
  [1, 1, 0, 1, 1, 2, 2, 1, 1, 0, 1, 1, 2, 2],
  [0, 1, 0, 0, 1, 1, 2, 0, 1, 0, 0, 1, 1, 2],
];
const FRESH = [true, false, false, false, false];

const LIGHT: BoardCopy = {
  date: "Friday, 27 November",
  scope: "All 4 venues",
  stats: [
    { label: "Covers tonight", kind: "drift", base: 1248, step: 4, fmt: "int", chip: "+12.4%", icon: "plate", glow: true },
    { label: "Open shifts", kind: "tasks", base: 7, fmt: "int", chip: "-3 today", icon: "clock" },
    { label: "Labour to sales", kind: "fixed", base: 24.6, fmt: "pct1", chip: "target 26%", icon: "pct" },
  ],
  heatTitle: "Floor heat",
  heatChip: "Fortnight",
  heatRows: ["9pm", "8pm", "1pm", "12pm"],
  fillTitle: "Week filled",
  fill: [62, 24, 9],
  fillLabels: ["Confirmed", "Swapped", "Open"],
  lists: [
    {
      title: "Before Friday service",
      items: [
        ["Post the 7pm pass shift", "Canal St · 3 can cover"],
        ["Approve Marco's swap with Jun", "Market Hall · Sat lunch"],
        ["Add a runner for the private 40", "Harbour · 8pm"],
        ["Confirm two closers", "Old Town · till 1am"],
        ["Send tomorrow's rota", "All venues · by 6pm"],
      ],
    },
    {
      title: "Saturday brunch",
      items: [
        ["Open two brunch slots", "Canal St · 10am"],
        ["Call in a second barista", "Market Hall · 9am"],
        ["Move Kofi to the floor", "Harbour · 11am"],
        ["Read out the allergen notes", "All venues · 9:45am"],
        ["Lock the brunch rota", "All venues · by 8pm"],
      ],
    },
    {
      title: "Sunday close",
      items: [
        ["Split the week's tips", "By hours worked"],
        ["Approve 14 timesheets", "Payroll · Monday"],
        ["Ask Leah about the late finish", "Old Town · 1:20am"],
        ["Publish next week's rota", "212 people"],
        ["Thank the Harbour team", "Best week in March"],
      ],
    },
  ],
  tlTitle: "Events this week",
  tlChip: "Weekly",
  tlDays: ["Mon 23", "Tue 24", "Wed 25", "Thu 26", "Fri 27", "Sat 28", "Sun 29"],
  tlRows: ["5pm", "7pm", "9:30pm"],
  event: "Private dinner · 40",
  floorLabel: "On the floor now",
  floorBase: 86,
  floorChip: "+4",
  floorSub: "across 4 venues",
};

const DARK: BoardCopy = {
  ...LIGHT,
  date: "Saturday, 28 November · 23:40",
  stats: [
    { label: "Covers today", kind: "drift", base: 1512, step: 3, fmt: "int", chip: "+8.1%", icon: "plate", glow: true },
    { label: "Shifts closing", kind: "tasks", base: 18, fmt: "int", chip: "by 1am", icon: "clock" },
    { label: "Tips to split", kind: "fixed", base: 3940, fmt: "eur", chip: "by hours", icon: "coin" },
  ],
  heatTitle: "Late heat",
  heatChip: "Fortnight",
  heatRows: ["11pm", "10pm", "9pm", "8pm"],
  heatFlip: true,
  fillTitle: "Close-out done",
  fill: [58, 21, 12],
  fillLabels: ["Closed", "Handed over", "Still open"],
  lists: [
    {
      title: "Close-out, Canal St",
      items: [
        ["Count the tills", "2 drawers · 23:30"],
        ["Split tips by hours worked", "€1,180 · 11 people"],
        ["Log Oskar's late finish", "Cab note · 00:40"],
        ["Send Sunday's rota", "Canal St · 19 people"],
        ["Lock the walk-in", "Temp logged · 3°C"],
      ],
    },
    {
      title: "Close-out, Harbour",
      items: [
        ["Count the tills", "3 drawers · 23:50"],
        ["Hand the keys to Nadia", "Opens at 9am"],
        ["Note the broken glass washer", "Engineer Monday"],
        ["Split tips by hours worked", "€1,410 · 13 people"],
        ["Set the alarm", "Code changed Friday"],
      ],
    },
  ],
  tlTitle: "After close",
  tlChip: "Tonight",
  tlDays: ["22:00", "23:00", "00:00", "01:00", "02:00", "03:00", "04:00"],
  tlRows: ["Bar", "Kitchen", "Floor"],
  event: "Deep clean · 4",
  floorLabel: "Still on the floor",
  floorBase: 23,
  floorChip: "-12",
  floorSub: "going home by 1am",
};

type Gap = { d: number; h: number; role: string; need: number; have: number; offered: string[]; taker: string };
const HOURS = ["11am", "12pm", "1pm", "2pm", "3pm", "4pm", "5pm", "6pm", "7pm", "8pm", "9pm", "10pm"];
const VENUES: { name: string; scale: number; gaps: Gap[] }[] = [
  {
    name: "Canal St",
    scale: 132,
    gaps: [
      { d: 4, h: 9, role: "2 servers", need: 9, have: 7, offered: ["Ines", "Marco", "Leah"], taker: "Ines" },
      { d: 5, h: 2, role: "1 bartender", need: 3, have: 2, offered: ["Jun", "Kofi"], taker: "Kofi" },
      { d: 6, h: 1, role: "1 runner", need: 4, have: 3, offered: ["Bea", "Rui", "Sam"], taker: "Bea" },
    ],
  },
  {
    name: "Market Hall",
    scale: 116,
    gaps: [
      { d: 3, h: 8, role: "1 chef de partie", need: 5, have: 4, offered: ["Tomás", "Priya"], taker: "Priya" },
      { d: 4, h: 8, role: "2 servers", need: 8, have: 6, offered: ["Sade", "Elif", "Oskar"], taker: "Sade" },
      { d: 5, h: 9, role: "1 host", need: 2, have: 1, offered: ["Nadia", "Leah"], taker: "Nadia" },
    ],
  },
  {
    name: "Harbour",
    scale: 148,
    gaps: [
      { d: 4, h: 10, role: "1 sommelier", need: 2, have: 1, offered: ["Rui", "Marco"], taker: "Rui" },
      { d: 5, h: 8, role: "2 runners", need: 6, have: 4, offered: ["Bea", "Jun", "Sam"], taker: "Jun" },
      { d: 6, h: 2, role: "1 grill chef", need: 3, have: 2, offered: ["Kofi", "Tomás"], taker: "Tomás" },
    ],
  },
  {
    name: "Old Town",
    scale: 104,
    gaps: [
      { d: 2, h: 9, role: "1 server", need: 5, have: 4, offered: ["Elif", "Oskar"], taker: "Elif" },
      { d: 4, h: 9, role: "1 bartender", need: 3, have: 2, offered: ["Leah", "Priya"], taker: "Leah" },
      { d: 5, h: 1, role: "1 pot wash", need: 2, have: 1, offered: ["Sam", "Nadia"], taker: "Sam" },
    ],
  },
];
const HOUR_F = [0.35, 0.92, 1, 0.62, 0.26, 0.2, 0.42, 0.82, 1, 0.97, 0.66, 0.32];
const DAY_F = [0.55, 0.6, 0.72, 0.86, 1.16, 1.26, 0.94];

/* ------------------------------------------------------------------ helpers */
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const format = (f: Fmt, n: number) =>
  f === "pct1" ? `${n.toFixed(1)}%` : f === "pct" ? `${Math.round(n)}%` : f === "eur" ? `€${Math.round(n).toLocaleString("en-US")}` : Math.round(n).toLocaleString("en-US");
const who = (seed: number, on: number) => {
  const names = [0, 1, 2].map((i) => CREW[(seed + i * 5) % CREW.length]);
  return `${names.join(", ")}${on > 3 ? ` +${on - 3}` : ""}`;
};

const EnvCtx = createContext<Env>({ add: () => () => {}, still: false, root: () => null, blip: () => {}, img: (n) => n, brand: "Rota" });

/** A clock that only runs while its element is on screen, the tab is visible and nobody touched it in the last 6 s. */
function useBeat(ref: RefObject<HTMLElement | null>, ms: number, on: boolean) {
  const env = useContext(EnvCtx);
  const [beat, setBeat] = useState(0);
  const [seen, setSeen] = useState(false);
  const hold = useRef(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let vis = false;
    let timer = 0;
    let dead = false;
    const io = new IntersectionObserver(
      ([e]) => {
        vis = e.isIntersecting;
        if (vis) setSeen(true);
      },
      { root: env.root(), threshold: 0.25 },
    );
    io.observe(el);
    const tick = () => {
      if (dead) return;
      if (vis && on && !env.still && !document.hidden && performance.now() > hold.current) setBeat((b) => b + 1);
      timer = window.setTimeout(tick, ms);
    };
    timer = window.setTimeout(tick, ms);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [on, ms, env]);
  const poke = useCallback(() => {
    hold.current = performance.now() + 6000;
  }, []);
  return { beat, seen, poke };
}

/** A figure that counts in when its section is first seen and rolls to each new value. Text written on the node, not state. */
function Num({ v, f = "int", seen }: { v: number; f?: Fmt; seen: boolean }) {
  const env = useContext(EnvCtx);
  const ref = useRef<HTMLSpanElement>(null);
  const prev = useRef<number | null>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !seen) return;
    const from = prev.current ?? 0;
    prev.current = v;
    if (env.still || from === v) {
      el.textContent = format(f, v);
      return;
    }
    const dur = from === 0 ? COUNT_MS : ROLL_MS;
    let t0 = -1;
    let dead = false;
    el.textContent = format(f, from);
    const stop = env.add((now) => {
      if (dead) return false;
      if (t0 < 0) t0 = now;
      const k = clamp((now - t0) / dur);
      el.textContent = format(f, from + (v - from) * easeOut(k));
      return k < 1;
    });
    return () => {
      dead = true;
      stop();
      el.textContent = format(f, v);
    };
  }, [v, seen, f, env]);
  return <span ref={ref} className="rta-num" dangerouslySetInnerHTML={{ __html: format(f, v) }} />;
}

/* ------------------------------------------------------------------ icons */
function Icon({ k }: { k: IconKey }) {
  const p: Record<IconKey, ReactNode> = {
    plate: (
      <>
        <circle cx="8" cy="8" r="5.6" />
        <circle cx="8" cy="8" r="2.8" />
      </>
    ),
    clock: (
      <>
        <circle cx="8" cy="8" r="5.6" />
        <path d="M8 5v3.3l2.1 1.3" />
      </>
    ),
    pct: (
      <>
        <path d="M4.4 11.6l7.2-7.2" />
        <circle cx="5" cy="5" r="1.4" />
        <circle cx="11" cy="11" r="1.4" />
      </>
    ),
    coin: (
      <>
        <circle cx="8" cy="8" r="5.6" />
        <path d="M9.9 6.1a2.2 2.2 0 1 0 0 3.8M5.4 7.3h3.4M5.4 8.8h3.4" />
      </>
    ),
    search: (
      <>
        <circle cx="7.2" cy="7.2" r="4.2" />
        <path d="M10.3 10.3 13 13" />
      </>
    ),
    bell: <path d="M4.2 11V7.6a3.8 3.8 0 0 1 7.6 0V11l1 1.1H3.2zM6.7 13.5a1.4 1.4 0 0 0 2.6 0" />,
    chev: <path d="M5 6.5 8 9.5l3-3" />,
    check: <path d="M4.4 8.4 6.9 10.8l4.7-5.4" />,
    sun: (
      <>
        <circle cx="8" cy="8" r="2.9" />
        <path d="M8 1.6v1.6M8 12.8v1.6M1.6 8h1.6M12.8 8h1.6M3.5 3.5l1.1 1.1M11.4 11.4l1.1 1.1M3.5 12.5l1.1-1.1M11.4 4.6l1.1-1.1" />
      </>
    ),
    moon: <path d="M12.6 9.6A5.2 5.2 0 1 1 6.4 3.4a4.1 4.1 0 0 0 6.2 6.2z" />,
    arrow: <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />,
    people: (
      <>
        <circle cx="8" cy="5.4" r="2.4" />
        <path d="M3.4 13.2a4.6 4.6 0 0 1 9.2 0" />
      </>
    ),
    swap: <path d="M3.5 5.5h8.5l-2.2-2.2M12.5 10.5H4l2.2 2.2" />,
    send: <path d="M2.8 7.6 13.2 3l-4 10.2-1.8-4.1zM7.4 9.1l5.8-6.1" />,
  };
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p[k]}
    </svg>
  );
}
function Mark() {
  return (
    <svg className="rta-mark" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2a10 10 0 1 0 10 10H12z" fill="currentColor" />
      <path d="M14 1.2A10.4 10.4 0 0 1 22.8 10H14z" fill="var(--hot)" />
    </svg>
  );
}

/* ------------------------------------------------------------------ the heat grid (hero, dark board, who is short) */
type CellInfo = { title: string; line: string; who: string; flag?: string; good?: boolean };
function HeatGrid({
  rows,
  cols,
  levels,
  filled,
  info,
  pin,
  marks,
  done,
  onPick,
  kind,
  label,
}: {
  rows: string[];
  cols?: string[];
  levels: number[][];
  filled: number;
  info: (r: number, c: number) => CellInfo;
  pin: [number, number] | null;
  marks?: string[];
  done?: string[];
  onPick?: (r: number, c: number) => void;
  kind: "sm" | "lg";
  label: string;
}) {
  const [hov, setHov] = useState<[number, number] | null>(null);
  const [kbd, setKbd] = useState<[number, number] | null>(null);
  const R = rows.length;
  const C = levels[0]?.length ?? 0;
  const at = hov ?? kbd ?? pin;
  const t = at ? info(at[0], at[1]) : null;
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    let [r, c] = kbd ?? pin ?? [0, 0];
    if (e.key === "ArrowRight") c = Math.min(C - 1, c + 1);
    else if (e.key === "ArrowLeft") c = Math.max(0, c - 1);
    else if (e.key === "ArrowDown") r = Math.min(R - 1, r + 1);
    else if (e.key === "ArrowUp") r = Math.max(0, r - 1);
    else if ((e.key === "Enter" || e.key === " ") && onPick) {
      e.preventDefault();
      onPick(r, c);
      return;
    } else if (e.key === "Escape") {
      setKbd(null);
      return;
    } else return;
    e.preventDefault();
    setKbd([r, c]);
  };
  const x = at ? (at[1] + 0.5) / C : 0.5;
  const low = at ? at[0] === 0 : false;
  const y = at ? (low ? (at[0] + 1) / R : at[0] / R) : 0;
  return (
    <div className={`rta-hm rta-hm-${kind}`} style={{ "--R": R, "--C": C } as CSSProperties}>
      <div className="rta-hm-rows" aria-hidden="true">
        {rows.map((r) => (
          <span key={r}>{r}</span>
        ))}
      </div>
      <div
        className="rta-hm-cells"
        role="group"
        tabIndex={0}
        aria-label={`${label}. Arrow keys move between hours${onPick ? ", Enter fills a gap" : ""}.`}
        onKeyDown={onKey}
        onBlur={() => setKbd(null)}
        onPointerLeave={() => setHov(null)}
      >
        {levels.map((row, r) =>
          row.map((lv, c) => {
            const id = `${r}-${c}`;
            const m = marks?.includes(id);
            const d = done?.includes(id);
            const cls = `rta-c l${lv}${c < filled ? " on" : ""}${m ? (d ? " sh fx" : " sh") : ""}${at && at[0] === r && at[1] === c ? " at" : ""}`;
            return (
              <span
                key={id}
                className={cls}
                style={{ "--d": `${(r * 40) % 120}ms` } as CSSProperties}
                onPointerEnter={(e) => e.pointerType === "mouse" && setHov([r, c])}
                onClick={() => {
                  setHov([r, c]);
                  onPick?.(r, c);
                }}
              />
            );
          }),
        )}
        <div
          className={`rta-tip${t ? " show" : ""}${low ? " lo" : ""}${x < 0.2 ? " l" : x > 0.8 ? " r" : ""}`}
          style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
          aria-live="polite"
        >
          {t && (
            <>
              <b>
                {t.title}
                {t.flag && <em className={t.good ? "ok" : undefined}>{t.flag}</em>}
              </b>
              <span>{t.line}</span>
              <small>{t.who}</small>
            </>
          )}
        </div>
      </div>
      {cols && (
        <div className="rta-hm-cols" aria-hidden="true">
          {cols.map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ the board */
function Board({ copy, theme, autoplay }: { copy: BoardCopy; theme: "light" | "dark"; autoplay: boolean }) {
  const env = useContext(EnvCtx);
  const ref = useRef<HTMLDivElement>(null);
  const { beat, seen, poke } = useBeat(ref, BEAT_MS, autoplay);
  const [cyc, setCyc] = useState(0);
  const [done, setDone] = useState<boolean[]>(FRESH);
  // the checklist ticks on every other beat; a full card flies to the back and the next comes forward
  useEffect(() => {
    if (!beat || beat % 2) return;
    if (done.every(Boolean)) {
      setCyc((c) => c + 1);
      setDone(FRESH);
    } else {
      const i = done.indexOf(false);
      setDone((d) => d.map((x, j) => x || j === i));
    }
  }, [beat]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = (i: number) => {
    poke();
    env.blip(done[i] ? 900 : 1500);
    setDone((d) => d.map((x, j) => (j === i ? !x : x)));
  };
  const nd = done.filter(Boolean).length;
  const L = copy.lists.length;
  const levels = copy.heatFlip ? HEAT14.map((r, i) => HEAT14[(i + 1) % 4].map((v, c) => HEAT14[i][(c + 3) % 14] || v)) : HEAT14;
  // the fortnight fills column by column, holds when full, then starts again
  const phase = (beat + 5) % 20;
  const filled = env.still ? 14 : Math.min(14, phase);
  const head = filled - 1;
  let pin: [number, number] | null = null;
  if (!env.still && phase >= 1 && phase <= 14) {
    let best = 0;
    for (let r = 0; r < 4; r++) if (levels[r][head] > levels[best][head]) best = r;
    pin = [best, head];
  }
  const info = (r: number, c: number): CellInfo => {
    const lv = levels[r][c];
    const covers = [34, 78, 128][lv] + ((r * 7 + c * 13) % 19);
    const on = Math.max(3, Math.round(covers / 10.5));
    const short = lv === 2 && (r + c) % 4 === 0;
    return { title: `${DAY[c % 7]} ${16 + c} Nov · ${copy.heatRows[r]}`, line: `${covers} covers · ${on} on`, who: who(r * 5 + c * 3, on), flag: short ? "1 short" : undefined };
  };
  const col = env.still ? 4 : (Math.floor(beat / 3) + 4) % 7;
  const drift = [0, 1, 3, 2, 4, 3, 5, 4];
  const floor = copy.floorBase + (env.still ? 0 : drift[Math.floor(beat / 2) % 8]);
  const fill = [copy.fill[0] + nd, copy.fill[1], Math.max(0, copy.fill[2] - nd)];
  const statV = (s: Stat) => (s.kind === "drift" ? s.base + (s.step ?? 1) * (env.still ? 0 : Math.floor(beat / 2) % 9) : s.kind === "tasks" ? s.base - nd : s.base);
  const split = [0.33, 0.26, 0.24, 0.17];
  return (
    <div ref={ref} className={`rta-bd rta-bd-${theme}`} role="region" aria-label={`${env.brand} dashboard, ${theme} mode`}>
      <div className="rta-bd-top">
        <span className="rta-bd-logo">
          <Mark />
          {env.brand}
        </span>
        <span className="rta-bd-tabs" aria-hidden="true">
          {TABS.map((t, i) => (
            <span key={t} className={i === 0 ? "on" : undefined}>
              {t}
            </span>
          ))}
        </span>
        <span className="rta-bd-tools" aria-hidden="true">
          <i>
            <Icon k="search" />
          </i>
          <i className="dot">
            <Icon k="bell" />
          </i>
          <img src={env.img("face-1.webp")} alt="" width={400} height={400} loading="lazy" decoding="async" />
        </span>
      </div>
      <div className="rta-bd-ov">
        <h3>Overview</h3>
        <span className="rta-chip">{copy.date}</span>
        <span className="rta-bd-scope">
          {copy.scope}
          <Icon k="chev" />
        </span>
      </div>
      <div className="rta-bd-grid">
        {copy.stats.map((s, i) => (
          <div key={s.label} className={`rta-cd rta-st${s.glow ? " glow" : ""}`} style={{ gridColumn: i + 1 }}>
            {s.glow && <img className="rta-st-img" src={env.img("glow.webp")} alt="" width={900} height={900} decoding="async" fetchPriority={theme === "light" ? "high" : "auto"} />}
            <span className="rta-st-chip">{s.chip}</span>
            <span className="rta-st-ic">
              <Icon k={s.icon} />
            </span>
            <span className="rta-st-l">{s.label}</span>
            <span className="rta-st-n">
              <Num v={statV(s)} f={s.fmt} seen={seen} />
            </span>
            <span className="rta-dash" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>
        ))}
        <div className="rta-cd rta-heat">
          <div className="rta-cd-h">
            <b>{copy.heatTitle}</b>
            <span className="rta-sel">
              {copy.heatChip}
              <Icon k="chev" />
            </span>
          </div>
          <HeatGrid rows={copy.heatRows} levels={levels} filled={filled} info={info} pin={pin} kind="sm" label={`${copy.heatTitle}, a fortnight by service hour`} />
        </div>
        <div className="rta-cd rta-tl">
          <div className="rta-cd-h">
            <b>{copy.tlTitle}</b>
            <span className="rta-sel">
              {copy.tlChip}
              <Icon k="chev" />
            </span>
          </div>
          <div className="rta-tl-b">
            <div className="rta-tl-rows" aria-hidden="true">
              <span />
              {copy.tlRows.map((r) => (
                <span key={r}>{r}</span>
              ))}
            </div>
            <div className="rta-tl-track">
              <div className="rta-tl-days" aria-hidden="true">
                {copy.tlDays.map((d, i) => (
                  <span key={d} className={i === col ? "on" : undefined}>
                    {d}
                  </span>
                ))}
              </div>
              <div className="rta-tl-lane">
                <span className="rta-tl-now" aria-hidden="true" />
                <span className="rta-tl-line" aria-hidden="true" />
                <div className="rta-ev" style={{ "--c": col } as CSSProperties}>
                  <span className="rta-ev-p" aria-label={`${copy.event}, ${copy.tlDays[col]}`}>
                    {copy.event}
                    <span className="rta-ev-f" aria-hidden="true">
                      <img src={env.img("face-1.webp")} alt="" width={400} height={400} loading="lazy" decoding="async" />
                      <img src={env.img("face-2.webp")} alt="" width={400} height={400} loading="lazy" decoding="async" />
                      <em>+3</em>
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="rta-cd rta-fill">
          <div className="rta-fill-h">
            <b>{copy.fillTitle}</b>
            <span>
              <Num v={fill[0] + fill[1]} f="pct" seen={seen} />
            </span>
          </div>
          <div className="rta-fill-bar" style={{ gridTemplateColumns: `${copy.fill[0] + 3}fr ${copy.fill[1]}fr ${Math.max(6, copy.fill[2])}fr` }}>
            {fill.map((v, i) => (
              <span key={i} className={`s${i}`} title={copy.fillLabels[i]}>
                <b>{v}%</b>
                <i />
              </span>
            ))}
          </div>
          <div className="rta-stk">
            {[cyc - 1, cyc, cyc + 1, cyc + 2].map((k) => {
              const slot = k - cyc;
              const list = copy.lists[((k % L) + L) % L];
              const front = slot === 0;
              return (
                <div key={k} className={`rta-sc s${slot < 0 ? "x" : slot}`} aria-hidden={!front}>
                  <div className="rta-sc-h">
                    <b>{list.title}</b>
                    <span>
                      {front ? nd : list.items.length}/{list.items.length}
                    </span>
                  </div>
                  <ul>
                    {list.items.map(([title, sub], i) => {
                      const on = front ? done[i] : slot < 0;
                      return (
                        <li key={i}>
                          <button type="button" role="checkbox" aria-checked={on} tabIndex={front ? 0 : -1} onClick={() => front && toggle(i)}>
                            <span>
                              <b>{title}</b>
                              <small>{sub}</small>
                            </span>
                            <i className={on ? "rta-ck on" : "rta-ck"}>
                              <Icon k="check" />
                            </i>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
        <div className="rta-cd rta-floor">
          <div className="rta-cd-h">
            <b>{copy.floorLabel}</b>
            <span className="rta-pill">{copy.floorChip}</span>
          </div>
          <div className="rta-floor-b">
            <div>
              <span className="rta-floor-n">
                <Num v={floor} seen={seen} />
              </span>
              <small>{copy.floorSub}</small>
            </div>
            <span className="rta-floor-bars" aria-hidden="true">
              {split.map((s, i) => (
                <i key={i} style={{ transform: `scaleY(${clamp((s * floor) / (0.33 * (copy.floorBase + 5)), 0.15, 1).toFixed(3)})` }} />
              ))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ who is short */
function Short({ autoplay }: { autoplay: boolean }) {
  const env = useContext(EnvCtx);
  const ref = useRef<HTMLElement>(null);
  const { beat, poke } = useBeat(ref, STORY_MS, autoplay);
  const [v, setV] = useState(0);
  const [stage, setStage] = useState(0);
  const [fill, setFill] = useState([false, false, false]);
  const [act, setAct] = useState(0);
  // offered, taken, next gap, taken... hold, next venue
  useEffect(() => {
    if (!beat) return;
    const s = stage + 1;
    if (s >= 9) {
      setV((x) => (x + 1) % VENUES.length);
      setFill([false, false, false]);
      setAct(0);
      setStage(0);
      return;
    }
    if (s % 2 === 1) {
      const i = (s - 1) / 2;
      if (i < 3) setFill((f) => f.map((x, j) => x || j === i));
    } else if (s / 2 < 3) setAct(s / 2);
    setStage(s);
  }, [beat]); // eslint-disable-line react-hooks/exhaustive-deps
  const venue = VENUES[v];
  const data = useMemo(() => {
    const lv: number[][] = [];
    const cv: number[][] = [];
    for (let d = 0; d < 7; d++) {
      lv.push([]);
      cv.push([]);
      for (let h = 0; h < 12; h++) {
        const n = 0.9 + 0.2 * (((d * 31 + h * 17 + v * 11) % 13) / 12);
        const c = Math.round(venue.scale * DAY_F[d] * HOUR_F[h] * n);
        cv[d].push(c);
        lv[d].push(c < 70 ? 0 : c < 130 ? 1 : 2);
      }
    }
    for (const g of venue.gaps) lv[g.d][g.h] = 2;
    return { lv, cv };
  }, [v, venue]);
  const marks = venue.gaps.map((g) => `${g.d}-${g.h}`);
  const doneIds = venue.gaps.filter((_, i) => fill[i]).map((g) => `${g.d}-${g.h}`);
  const pick = (i: number) => {
    poke();
    env.blip(1500);
    setAct(i);
    setFill((f) => f.map((x, j) => x || j === i));
    setStage(Math.max(stage, i * 2 + 1));
  };
  const info = (d: number, h: number): CellInfo => {
    const c = data.cv[d][h];
    const on = Math.max(2, Math.round(c / 11) + 1);
    const gi = venue.gaps.findIndex((g) => g.d === d && g.h === h);
    const g = venue.gaps[gi];
    if (g)
      return fill[gi]
        ? { title: `${DAY[d]} · ${HOURS[h]}`, line: `${g.need} of ${g.need} on · ${c} covers`, who: `${g.taker} took it from the offer`, flag: "Filled", good: true }
        : { title: `${DAY[d]} · ${HOURS[h]}`, line: `Need ${g.need}, have ${g.have} · ${c} covers`, who: `Offered to ${g.offered.join(", ")}`, flag: `${g.role} short` };
    return { title: `${DAY[d]} · ${HOURS[h]}`, line: `${c} covers · ${on} on`, who: who(d * 3 + h * 2 + v, on) };
  };
  const nf = fill.filter(Boolean).length;
  const g = venue.gaps[act];
  return (
    <section ref={ref} className="rta-short" data-stop="0" aria-label="Who is short">
      <div className="rta-short-t">
        <span className="rta-lbl rta-rv">02 · Who is short</span>
        <h2 className="rta-h2 rta-rv">
          See who is short
          <br />
          <span>before Friday does.</span>
        </h2>
        <p className="rta-p rta-rv">
          {env.brand} reads tonight's bookings against the rota, hour by hour. A dashed cell is a gap. It goes out to the people who are free and
          qualified, and the first yes fills it.
        </p>
        <p className="rta-sum rta-rv" aria-live="polite">
          This week at <b>{venue.name}</b>: {3 - nf} {3 - nf === 1 ? "gap" : "gaps"} left, {venue.gaps.reduce((a, x) => a + x.offered.length, 0)} people asked, 0
          group chats.
        </p>
        <ul className="rta-gaps rta-rv">
          {venue.gaps.map((x, i) => {
            const st = fill[i] ? "done" : act === i ? "act" : "open";
            return (
              <li key={`${v}-${i}`}>
                <button type="button" className={`rta-gap ${st}`} onClick={() => pick(i)} aria-pressed={fill[i]}>
                  <span className="rta-gap-w">
                    <b>{DAY[x.d]}</b>
                    {HOURS[x.h]}
                  </span>
                  <span className="rta-gap-m">
                    <b>{x.role} short</b>
                    <small>{fill[i] ? `${x.taker} took it · ${x.need} of ${x.need} on` : act === i ? `Offered to ${x.offered.join(", ")}` : `${x.offered.length} people can cover`}</small>
                  </span>
                  <span className="rta-gap-f" aria-hidden="true">
                    {(fill[i] ? [x.taker] : x.offered.slice(0, 2)).map((n) => (
                      <i key={n}>{n[0]}</i>
                    ))}
                  </span>
                  <span className="rta-gap-s">{fill[i] ? "Filled" : act === i ? "Offered" : "Open"}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="rta-short-c rta-rv">
        <div className="rta-short-h">
          <div className="rta-venues" role="tablist" aria-label="Venue">
            {VENUES.map((x, i) => (
              <button
                key={x.name}
                type="button"
                role="tab"
                aria-selected={i === v}
                className={i === v ? "on" : undefined}
                onClick={() => {
                  poke();
                  env.blip(1200);
                  setV(i);
                  setFill([false, false, false]);
                  setAct(0);
                  setStage(0);
                }}
              >
                {x.name}
              </button>
            ))}
          </div>
          <span className="rta-sel">
            This week
            <Icon k="chev" />
          </span>
        </div>
        <HeatGrid
          rows={DAY}
          cols={["11", "12", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]}
          levels={data.lv}
          filled={12}
          info={info}
          pin={env.still ? null : [g.d, g.h]}
          marks={marks}
          done={doneIds}
          onPick={(d, h) => {
            const i = venue.gaps.findIndex((x) => x.d === d && x.h === h);
            if (i >= 0) pick(i);
          }}
          kind="lg"
          label={`Covers by hour at ${venue.name}, Monday to Sunday, 11am to 10pm`}
        />
        <div className="rta-legend" aria-hidden="true">
          <span>
            <i className="l0" />
            Calm<small>under 70 covers an hour</small>
          </span>
          <span>
            <i className="l1" />
            Busy<small>70 to 130</small>
          </span>
          <span>
            <i className="l2" />
            Rush<small>130 and up</small>
          </span>
          <span>
            <i className="sh" />
            Short<small>a gap on the rota</small>
          </span>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ the page */
export default function Rota({
  brand = "Rota",
  headline = ["Every shift covered", "before the doors open."],
  lede = "Rota plans the floor and the kitchen for restaurant groups. Covers come in from your bookings, shifts go out to the people who want them, and you see who is short before service.",
  cta = "Start a free rota",
  heat = "#e4472b",
  mode = "light",
  images = "/design/websites/rota/",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: RotaProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [still, setStill] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(mode);
  const [yearly, setYearly] = useState(false);
  const [priceSeen, setPriceSeen] = useState(false);
  useEffect(() => setTheme(mode), [mode]);
  const live = useRef({ sound });
  live.current = { sound };

  /* one requestAnimationFrame loop for the whole page: numbers that count and the tour's glide */
  const jobs = useRef(new Set<Job>());
  const raf = useRef(0);
  const add = useCallback((j: Job) => {
    jobs.current.add(j);
    if (!raf.current) {
      const loop = (t: number) => {
        raf.current = 0;
        jobs.current.forEach((job) => {
          if (!job(t)) jobs.current.delete(job);
        });
        if (jobs.current.size) raf.current = requestAnimationFrame(loop);
      };
      raf.current = requestAnimationFrame(loop);
    }
    return () => {
      jobs.current.delete(j);
    };
  }, []);
  const audio = useRef<AudioContext | null>(null);
  const blip = useCallback((freq = 1400) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current ?? (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* no sound, no problem */
    }
  }, []);
  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      jobs.current.clear();
      void audio.current?.close();
    },
    [],
  );

  // reduced motion: the finished, still state
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const env = useMemo<Env>(
    () => ({ add, still, root: () => (flow ? null : scrollRef.current), blip, img: (n: string) => images.replace(/\/?$/, "/") + n, brand }),
    [add, still, flow, blip, images, brand],
  );

  /* reveals: what is on screen at mount stays; the rest rises in when its box scrolls into view */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || still) return;
    const sc = flow ? null : scrollRef.current;
    const els = Array.from(root.querySelectorAll<HTMLElement>(".rta-rv"));
    const box = sc ? sc.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.top < box.bottom && r.bottom > box.top) el.classList.add("rta-in");
    }
    setArmed(true);
    const io = new IntersectionObserver(
      (list) => {
        for (const e of list)
          if (e.isIntersecting) {
            e.target.classList.add("rta-in");
            io.unobserve(e.target);
          }
      },
      { root: sc, threshold: 0.12 },
    );
    els.forEach((el) => io.observe(el));
    const pr = root.querySelector(".rta-pr");
    const io2 = new IntersectionObserver(([e]) => e.isIntersecting && setPriceSeen(true), { root: sc, threshold: 0.3 });
    if (pr) io2.observe(pr);
    return () => {
      io.disconnect();
      io2.disconnect();
    };
  }, [flow, still]);

  /* the tour: rest on the hero, glide to each [data-stop], rest, and from the end back to the top */
  useEffect(() => {
    const root = rootRef.current;
    const sc = scrollRef.current;
    if (!tour || flow || still || !root || !sc) return;
    let stops: number[] = [0];
    const measure = () => {
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight);
      const top = sc.getBoundingClientRect().top;
      const list = [0];
      sc.querySelectorAll<HTMLElement>("[data-stop]").forEach((el) => {
        const y = Math.round(clamp(el.getBoundingClientRect().top - top + sc.scrollTop - Number(el.dataset.stop || 0) * sc.clientHeight, 0, max));
        if (y - list[list.length - 1] > sc.clientHeight * 0.3) list.push(y);
      });
      if (max - list[list.length - 1] > sc.clientHeight * 0.25) list.push(max);
      stops = list;
    };
    let timer = 0;
    let vis = false;
    let dead = false;
    let holdUntil = 0;
    let gliding: (() => void) | null = null;
    const rest = () => {
      const i = stops.findIndex((s) => Math.abs(s - sc.scrollTop) < 12);
      return i === 0 ? 6200 : i === stops.length - 1 ? 3800 : 4400;
    };
    const schedule = (wait?: number) => {
      window.clearTimeout(timer);
      if (dead || !vis) return;
      timer = window.setTimeout(go, wait ?? Math.max(rest(), holdUntil - performance.now()));
    };
    const go = () => {
      if (dead || !vis) return;
      if (document.hidden || performance.now() < holdUntil) return schedule(900);
      measure();
      const from = sc.scrollTop;
      const next = stops.find((s) => s > from + 8);
      const to = next ?? 0;
      const dur = next === undefined ? 1700 : clamp(900 + Math.abs(to - from) * 0.45, 1100, 1600);
      let t0 = -1;
      gliding = add((now) => {
        if (dead) return false;
        if (t0 < 0) t0 = now;
        const k = clamp((now - t0) / dur);
        sc.scrollTop = from + (to - from) * easeInOut(k);
        if (k >= 1) {
          gliding = null;
          schedule();
          return false;
        }
        return true;
      });
    };
    const stop = () => {
      holdUntil = performance.now() + 8000;
      if (gliding) {
        gliding();
        gliding = null;
      }
      schedule(8000);
    };
    const evs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    evs.forEach((e) => root.addEventListener(e, stop, { passive: true }));
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis) schedule();
      else window.clearTimeout(timer);
    });
    io.observe(root);
    const onVis = () => !document.hidden && schedule(1200);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      gliding?.();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      evs.forEach((e) => root.removeEventListener(e, stop));
    };
  }, [tour, flow, still, add]);

  const plans = [
    { name: "One venue", m: 49, y: 42, unit: "a month", line: "The rota, swaps and floor heat for one kitchen and one floor.", pts: ["Up to 40 people", "Swaps with your approval", "Heat from your bookings"] },
    { name: "Group", m: 36, y: 31, unit: "a venue, a month", line: "Every venue on one rota, with people shared between them.", pts: ["2 to 12 venues", "Staff shared across venues", "Labour to sales, live", "Tips split by hours"], hot: true },
    { name: "Estate", m: 0, y: 0, unit: "", line: "Thirteen venues and up, payroll exports and a person who knows kitchens.", pts: ["Payroll and POS exports", "Your own onboarding", "A named contact"] },
  ];

  return (
    <EnvCtx.Provider value={env}>
      <div
        ref={rootRef}
        className={`rta-root${flow ? " rta-flow" : ""}${armed ? " rta-armed" : ""}`}
        style={{ "--hot": heat } as CSSProperties}
      >
        <style>{CSS}</style>
        <div ref={scrollRef} className="rta-scroll" data-design-scroll="">
          {/* ------------------------------------------------ hero */}
          <section className="rta-hero" aria-label={`${brand}: shift scheduling for restaurant groups`}>
            <div className="rta-hero-bg" aria-hidden="true" />
            <header className="rta-nav">
              <span className="rta-brand">
                <Mark />
                {brand}
              </span>
              <nav className="rta-links" aria-label="Site">
                {["Product", "Restaurants", "Pricing", "Changelog"].map((l) => (
                  <button key={l} type="button">
                    {l}
                  </button>
                ))}
              </nav>
              <span className="rta-nav-r">
                <button type="button" className="rta-login">
                  Log in
                </button>
                <button type="button" className="rta-btn rta-btn-ink" onClick={() => onCta?.("demo")}>
                  Book a demo
                </button>
              </span>
            </header>
            <div className="rta-head">
              <h1 className="rta-h1">
                <span>{headline[0]}</span>
                <span>{headline[1]}</span>
              </h1>
              <div className="rta-head-r">
                <p className="rta-lede">{lede}</p>
                <div className="rta-cta">
                  <button type="button" className="rta-btn rta-btn-hot" onClick={() => onCta?.("start")}>
                    {cta}
                    <i>
                      <Icon k="arrow" />
                    </i>
                  </button>
                  <small>Free for 30 days, every venue</small>
                </div>
              </div>
            </div>
            <div className={`rta-stage rta-stage-${theme}`}>
              <button
                type="button"
                className="rta-mode"
                aria-pressed={theme === "dark"}
                onClick={() => {
                  blip(theme === "light" ? 900 : 1500);
                  setTheme((t) => (t === "light" ? "dark" : "light"));
                }}
              >
                <i>
                  <Icon k={theme === "light" ? "sun" : "moon"} />
                </i>
                {theme === "light" ? "Light mode" : "Dark mode"}
              </button>
              <Board copy={theme === "light" ? LIGHT : DARK} theme={theme} autoplay={autoplay} />
            </div>
          </section>

          {/* ------------------------------------------------ who is short */}
          <Short autoplay={autoplay} />

          {/* ------------------------------------------------ after close, in dark mode */}
          <section className="rta-dk" data-stop="0" aria-label="After close">
            <div className="rta-dk-t">
              <span className="rta-lbl rta-rv">03 · After close</span>
              <h2 className="rta-h2 rta-rv">
                Close-out at 1am
                <br />
                <span>looks like this.</span>
              </h2>
              <p className="rta-p rta-rv">
                The same board after the last table, in dark mode for a dark pass. Tills, tips split by the hours people really worked, and Sunday's rota
                sent before anyone finds their coat.
              </p>
              <ul className="rta-dk-pts rta-rv">
                <li>
                  <i>
                    <Icon k="coin" />
                  </i>
                  <span>
                    <b>Tips by the hour</b>Every euro split by time on the floor, not by who asked loudest.
                  </span>
                </li>
                <li>
                  <i>
                    <Icon k="send" />
                  </i>
                  <span>
                    <b>Tomorrow, sent tonight</b>The rota goes out at close, so nobody texts at 9am.
                  </span>
                </li>
                <li>
                  <i>
                    <Icon k="moon" />
                  </i>
                  <span>
                    <b>Late finishes logged</b>Past 1am, a cab note is written for whoever closes.
                  </span>
                </li>
              </ul>
            </div>
            <div className="rta-dk-b rta-rv">
              <span className="rta-mode rta-mode-dk" aria-hidden="true">
                <i>
                  <Icon k="moon" />
                </i>
                Dark mode
              </span>
              <Board copy={DARK} theme="dark" autoplay={autoplay} />
            </div>
          </section>

          {/* ------------------------------------------------ pricing */}
          <section className="rta-pr" data-stop="0" aria-label="Pricing">
            <div className="rta-pr-h">
              <div>
                <span className="rta-lbl rta-rv">04 · Pricing</span>
                <h2 className="rta-h2 rta-rv">
                  One price per venue.
                  <br />
                  <span>Everyone on the rota is free.</span>
                </h2>
              </div>
              <div className="rta-seg rta-rv" role="radiogroup" aria-label="Billing">
                {[false, true].map((y) => (
                  <button
                    key={String(y)}
                    type="button"
                    role="radio"
                    aria-checked={yearly === y}
                    className={yearly === y ? "on" : undefined}
                    onClick={() => {
                      blip(y ? 1500 : 1100);
                      setYearly(y);
                    }}
                  >
                    {y ? (
                      <>
                        Yearly <em>-15%</em>
                      </>
                    ) : (
                      "Monthly"
                    )}
                  </button>
                ))}
                <span className="rta-seg-k" style={{ transform: `translateX(${yearly ? 100 : 0}%)` }} aria-hidden="true" />
              </div>
            </div>
            <div className="rta-pr-g">
              {plans.map((p, i) => (
                <div key={p.name} className={`rta-plan rta-rv${p.hot ? " hot" : ""}`} style={{ "--i": i } as CSSProperties}>
                  <div className="rta-plan-h">
                    <b>{p.name}</b>
                    {p.hot && <span className="rta-pill">Most groups</span>}
                  </div>
                  <div className="rta-plan-p">
                    {p.m ? (
                      <>
                        <span className="rta-plan-n">
                          <Num v={yearly ? p.y : p.m} f="eur" seen={priceSeen} />
                        </span>
                        <small>{p.unit}</small>
                      </>
                    ) : (
                      <span className="rta-plan-n">Let's talk</span>
                    )}
                  </div>
                  <p>{p.line}</p>
                  <ul>
                    {p.pts.map((x) => (
                      <li key={x}>
                        <Icon k="check" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <button type="button" className={`rta-btn ${p.hot ? "rta-btn-hot" : "rta-btn-line"}`} onClick={() => onCta?.(p.name)}>
                    {p.m ? cta : "Talk to us"}
                    <i>
                      <Icon k="arrow" />
                    </i>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* ------------------------------------------------ closing scene */}
          <section className="rta-end" data-stop="0" aria-label="Start">
            <div className="rta-end-p rta-rv">
              <img className="rta-end-img" src={env.img("glow.webp")} alt="" width={900} height={900} loading="lazy" decoding="async" />
              <div className="rta-end-c">
                <span className="rta-lbl">Friday, 5:12pm</span>
                <h2>
                  Doors at six.
                  <br />
                  Rota done by five.
                </h2>
                <div className="rta-end-a">
                  <button type="button" className="rta-btn rta-btn-hot" onClick={() => onCta?.("start")}>
                    {cta}
                    <i>
                      <Icon k="arrow" />
                    </i>
                  </button>
                  <button type="button" className="rta-btn rta-btn-glass" onClick={() => onCta?.("demo")}>
                    Book a 20 minute demo
                  </button>
                </div>
              </div>
              <div className="rta-end-card" aria-hidden="true">
                <span className="rta-ck on">
                  <Icon k="check" />
                </span>
                <span>
                  <b>Friday rota sent</b>
                  <small>212 people · 4 venues · 0 gaps</small>
                </span>
              </div>
            </div>
            <footer className="rta-foot">
              <span className="rta-brand">
                <Mark />
                {brand}
              </span>
              <span>Shift scheduling for restaurant groups</span>
              <span>© 2026 {brand} Labs</span>
            </footer>
          </section>
        </div>
      </div>
    </EnvCtx.Provider>
  );
}

/* ------------------------------------------------------------------ styles */
const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap");
.rta-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);
  --pink:color-mix(in oklab,var(--hot) 42%,#fdf1ee);--cream:color-mix(in oklab,var(--hot) 14%,#fff6ea);
  --ground:#e3e2df;--paper:#f2ede6;--ink:#1a1918;--ink2:#6f6b67;--rule:rgba(26,25,24,.09);
  background:var(--ground);color:var(--ink);color-scheme:light;font-family:"Geist",ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;
  font-size:16px;line-height:1.25;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
.rta-root *,.rta-root *::before,.rta-root *::after{box-sizing:border-box}
.rta-root :where(button){font:inherit;letter-spacing:inherit;color:inherit;border:0;border-radius:0;background:none;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;text-align:inherit}
.rta-root :where(p,h1,h2,h3,ul,li){margin:0;padding:0;list-style:none;font-size:inherit;font-weight:inherit}
.rta-root :where(svg,img){display:block;max-width:none}
.rta-root button:focus-visible,.rta-root [tabindex]:focus-visible{outline:2px solid var(--hot);outline-offset:2px}
.rta-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.rta-scroll::-webkit-scrollbar{display:none}
.rta-root.rta-flow{height:auto;overflow:visible}
.rta-flow .rta-scroll{position:static;overflow:visible}
.rta-num{font-variant-numeric:tabular-nums}
.rta-rv{transition:opacity .8s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
.rta-armed .rta-rv:not(.rta-in){opacity:0;transform:translateY(2.2cqi)}
.rta-lbl{display:inline-block;font-family:"Geist Mono",ui-monospace,"SF Mono",Menlo,monospace;font-size:.74cqi;font-weight:500;letter-spacing:.08em;text-transform:uppercase;color:var(--ink2)}
.rta-h2{font-size:3.3cqi;line-height:1;letter-spacing:-.05em;font-weight:500;margin-top:1.3cqi}
.rta-h2 span{color:var(--ink2)}
.rta-p{margin-top:1.5cqi;font-size:1.02cqi;line-height:1.5;color:var(--ink2);max-width:30cqi}
.rta-btn{display:inline-flex;align-items:center;gap:.9cqi;height:3cqi;padding:0 .4cqi 0 1.4cqi;border-radius:3cqi;font-size:.95cqi;font-weight:500;letter-spacing:-.01em;white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.5,.5,1)}
.rta-btn:hover{transform:translateY(-.12cqi)}
.rta-btn:active{transform:scale(.97)}
.rta-btn i{width:2.2cqi;height:2.2cqi;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--hot)}
.rta-btn i svg{width:1.1cqi;height:1.1cqi}
.rta-btn-hot{background:var(--hot);color:#fff}
.rta-btn-ink{background:var(--ink);color:#fff;padding:0 1.4cqi;height:2.6cqi;font-size:.86cqi}
.rta-btn-line{background:transparent;box-shadow:inset 0 0 0 1px rgba(26,25,24,.18)}
.rta-btn-line i{background:var(--ink);color:#fff}
.rta-btn-glass{background:rgba(255,255,255,.14);color:#fff;padding:0 1.4cqi;box-shadow:inset 0 0 0 1px rgba(255,255,255,.28)}
.rta-pill{display:inline-flex;align-items:center;height:1.55em;padding:0 .7em;border-radius:1em;background:var(--hot);color:#fff;font-size:.6em;font-weight:500;white-space:nowrap}
.rta-mark{width:1.25em;height:1.25em;flex:none}

/* ------------------------------------------------ hero */
.rta-hero{position:relative;min-height:100%;padding:1.5cqi 6.9cqi 3.2cqi;overflow:hidden}
.rta-flow .rta-hero{min-height:100svh}
.rta-hero-bg{position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,#e9e8e6 0%,#e2e1de 55%,#dddcd9 100%)}
.rta-hero-bg::before{content:"";position:absolute;right:-12%;top:-38%;width:70%;height:95%;border-radius:50%;
  background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,255,255,.55) 45%,rgba(255,255,255,0));animation:rta-breathe 9s ease-in-out infinite alternate}
.rta-hero-bg::after{content:"";position:absolute;left:-10%;bottom:-30%;width:55%;height:70%;border-radius:50%;
  background:radial-gradient(closest-side,color-mix(in oklab,var(--hot) 16%,transparent),transparent);opacity:.7}
@keyframes rta-breathe{from{transform:translate(0,0) scale(1);opacity:.85}to{transform:translate(-6%,8%) scale(1.12);opacity:1}}
.rta-nav{display:flex;align-items:center;height:2.8cqi;gap:2cqi}
.rta-brand{display:inline-flex;align-items:center;gap:.5em;font-size:1.45cqi;font-weight:600;letter-spacing:-.045em}
.rta-links{display:flex;gap:2.2cqi;margin-left:4cqi;font-size:.9cqi;color:var(--ink2)}
.rta-links button:hover,.rta-login:hover{color:var(--ink)}
.rta-nav-r{margin-left:auto;display:flex;align-items:center;gap:1.6cqi;font-size:.9cqi}
.rta-head{display:grid;grid-template-columns:1fr 28cqi;align-items:end;gap:4cqi;margin-top:2.3cqi}
.rta-h1{font-size:3.6cqi;line-height:.98;letter-spacing:-.055em;font-weight:500}
.rta-h1 span{display:block}
.rta-h1 span+span{color:var(--ink2)}
.rta-lede{font-size:.95cqi;line-height:1.45;color:var(--ink2)}
.rta-cta{display:flex;align-items:center;gap:1.2cqi;margin-top:1.2cqi}
.rta-cta small{font-family:"Geist Mono",ui-monospace,monospace;font-size:.68cqi;letter-spacing:.04em;text-transform:uppercase;color:var(--ink2)}
.rta-stage{position:relative;margin-top:2.2cqi;display:flex;justify-content:center}
.rta-mode{position:absolute;z-index:4;left:50%;top:0;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:.5cqi;height:2.2cqi;padding:0 1cqi 0 .3cqi;border-radius:2cqi;
  background:#fbfbfa;color:var(--ink);font-family:"Geist Mono",ui-monospace,monospace;font-size:.7cqi;font-weight:500;letter-spacing:.1em;text-transform:uppercase;
  box-shadow:0 .4cqi 1.2cqi -.4cqi rgba(26,25,24,.25),inset 0 0 0 1px rgba(26,25,24,.06);transition:background-color .4s,color .4s}
.rta-mode i{width:1.6cqi;height:1.6cqi;border-radius:50%;display:grid;place-items:center;background:var(--hot);color:#fff}
.rta-mode i svg{width:1cqi;height:1cqi}
.rta-stage-dark .rta-mode{background:#24211f;color:#f2efea}

/* ------------------------------------------------ the board (all in em: 1em is 1cqi at 1440) */
.rta-bd{--bd:#ebeae8;--card:#f5f5f4;--cell:#dcdbd9;--tx:#1a1918;--tx2:#7b7772;--chip:#e2e1de;--line:rgba(26,25,24,.08);--ghost:rgba(255,255,255,.7);
  --sk:#171615;--skt:#fff;--skt2:#8b8682;--skv:#fff;--ckb:#3a3735;--tipb:#171615;--tipt:#fff;
  position:relative;isolation:isolate;font-size:1cqi;width:86em;padding:1.3em 1.4em 1.4em;border-radius:1.9em;background:var(--bd);color:var(--tx);
  box-shadow:0 2.4em 4em -2.4em rgba(40,34,28,.35),0 .1em 0 rgba(255,255,255,.8) inset;transition:background-color .5s,color .5s}
.rta-bd-dark{--bd:#191715;--card:#22201d;--cell:#2e2b28;--tx:#f2efea;--tx2:#948d86;--chip:#2c2926;--line:rgba(255,255,255,.07);--ghost:rgba(255,255,255,.05);
  --sk:#efebe5;--skt:#1a1918;--skt2:#7b7772;--skv:#000;--ckb:#d9d4cd;--tipb:#f2efea;--tipt:#1a1918;
  box-shadow:0 2.4em 4em -2em rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.05) inset}
.rta-bd-top{display:flex;align-items:center;gap:1.4em;height:2.6em}
.rta-bd-logo{display:flex;align-items:center;gap:.4em;font-size:1.3em;font-weight:500;letter-spacing:-.05em}
.rta-bd-tabs{display:flex;gap:.2em;padding:.25em;border-radius:2em;background:var(--card);font-size:.76em;color:var(--tx2);overflow:hidden}
.rta-bd-tabs span{padding:.55em 1.15em;border-radius:2em;white-space:nowrap}
.rta-bd-tabs .on{color:var(--hot);background:var(--bd)}
.rta-bd-tools{margin-left:auto;display:flex;align-items:center;gap:.6em}
.rta-bd-tools i{position:relative;width:2.3em;height:2.3em;border-radius:50%;display:grid;place-items:center;background:var(--card)}
.rta-bd-tools i svg{width:1.05em;height:1.05em}
.rta-bd-tools .dot::after{content:"";position:absolute;top:.05em;right:.15em;width:.55em;height:.55em;border-radius:50%;background:var(--hot)}
.rta-bd-tools img{width:2.3em;height:2.3em;border-radius:50%;object-fit:cover;box-shadow:0 0 0 .15em var(--card)}
.rta-bd-ov{display:flex;align-items:center;gap:.8em;height:2.2em;margin:.9em 0 1em .1em}
.rta-bd-ov h3{font-size:1.55em;letter-spacing:-.045em;font-weight:400}
.rta-chip{font-size:.62em;padding:.45em .8em;border-radius:.6em;background:var(--card);color:var(--tx2);white-space:nowrap}
.rta-bd-scope{margin-left:auto;display:flex;align-items:center;gap:.3em;font-size:.7em;color:var(--tx2)}
.rta-bd-scope svg{width:1.1em;height:1.1em}
.rta-bd-grid{display:grid;grid-template-columns:repeat(3,1fr) 1.62fr;grid-template-rows:8.8em 13em 9.2em;gap:.8em}
.rta-cd{position:relative;border-radius:1.15em;background:var(--card);padding:1em 1.15em}
.rta-cd::before{content:"";position:absolute;z-index:-1;top:-.5em;left:22%;width:40%;height:2em;border-radius:.9em;background:var(--ghost)}
.rta-cd-h{display:flex;align-items:center;justify-content:space-between;height:1.9em}
.rta-cd-h b{font-size:1.05em;font-weight:400;letter-spacing:-.035em}
.rta-sel{display:inline-flex;align-items:center;gap:.25em;height:2.1em;padding:0 .75em;border-radius:.6em;background:var(--bd);font-size:.66em;color:var(--tx)}
.rta-sel svg{width:1.2em;height:1.2em}
/* stat cards */
.rta-st{grid-row:1;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden}
.rta-st::before{display:none}
.rta-st-chip{position:absolute;top:.95em;right:.95em;font-size:.6em;padding:.35em .75em;border-radius:1em;background:var(--bd);color:var(--tx2)}
.rta-st-ic{width:1.6em;height:1.6em;border-radius:.42em;display:grid;place-items:center;background:var(--tx);color:var(--bd);margin-bottom:.45em}
.rta-st-ic svg{width:1em;height:1em}
.rta-st-l{font-size:1.02em;letter-spacing:-.035em}
.rta-st-n{margin-top:.55em;font-size:1.42em;font-weight:600;letter-spacing:-.03em}
.rta-dash{position:absolute;right:1em;bottom:1.25em;display:flex;gap:.18em}
.rta-dash i{width:.95em;height:.32em;border-radius:1em;background:var(--hot)}
.rta-dash i:nth-child(2){background:var(--pink)}
.rta-dash i:nth-child(3){background:var(--cream)}
.rta-st.glow{color:#fff;background:#2a140c}
.rta-st-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:0;animation:rta-push 9s ease-in-out infinite alternate}
.rta-st.glow::after{content:"";position:absolute;inset:0;z-index:0;background:linear-gradient(180deg,rgba(20,10,6,0) 30%,rgba(20,10,6,.55))}
.rta-st.glow>*:not(img){position:relative;z-index:1}
.rta-st.glow .rta-st-chip{position:absolute;background:color-mix(in oklab,var(--hot) 70%,transparent);color:#fff}
.rta-st.glow .rta-st-ic{background:#141210;color:#fff}
.rta-st.glow .rta-dash{position:absolute}
.rta-st.glow .rta-dash i:nth-child(3){background:#fff}
@keyframes rta-push{from{transform:scale(1)}to{transform:scale(1.12) translate(-2%,2%)}}
/* heat */
.rta-heat{grid-row:2;grid-column:1 / 4}
.rta-hm{position:relative;display:grid;grid-template-columns:auto 1fr;column-gap:.8em;--ch:1.8em;--g:.34em;--rr:.42em;margin-top:.45em}
.rta-hm-rows{display:grid;grid-template-rows:repeat(var(--R),var(--ch));row-gap:var(--g)}
.rta-hm-rows span{align-self:center;font-size:.64em;font-weight:500;color:var(--tx);text-align:right}
.rta-hm-cells{position:relative;display:grid;grid-template-columns:repeat(var(--C),1fr);grid-auto-rows:var(--ch);gap:var(--g);outline-offset:4px;border-radius:.4em}
.rta-hm-cols{grid-column:2;display:grid;grid-template-columns:repeat(var(--C),1fr);gap:var(--g);margin-top:.5em}
.rta-hm-cols span{font-size:.62em;color:var(--tx2);text-align:center;font-family:"Geist Mono",ui-monospace,monospace}
.rta-c{position:relative;border-radius:var(--rr);background:var(--cell)}
.rta-c::after{content:"";position:absolute;inset:0;border-radius:inherit;opacity:0;transform:scale(.35);transition:opacity .3s,transform .6s cubic-bezier(.3,1.55,.45,1);transition-delay:var(--d)}
.rta-c.l1::after{background:var(--pink)}
.rta-c.l2::after{background:var(--hot)}
.rta-c.on::after{opacity:1;transform:none}
.rta-c.at{z-index:2}
.rta-c.at::after{box-shadow:0 0 0 .16em var(--card),0 0 0 .3em var(--tx)}
.rta-c.l0.at::after{opacity:1;transform:none;background:var(--cell)}
.rta-c.sh::before{content:"";position:absolute;z-index:3;inset:-.22em;border-radius:calc(var(--rr) + .2em);border:.13em dashed var(--tx);transition:opacity .35s,transform .5s cubic-bezier(.3,1.5,.45,1)}
.rta-c.sh.fx::before{opacity:0;transform:scale(1.25)}
.rta-c.sh.at:not(.fx)::before{border-style:solid;animation:rta-ring 1.3s ease-in-out infinite}
@keyframes rta-ring{50%{opacity:.35}}
.rta-tip{position:absolute;z-index:6;pointer-events:none;display:grid;gap:.25em;min-width:13em;padding:.65em .8em .7em;border-radius:.75em;background:var(--tipb);color:var(--tipt);
  font-size:.7em;line-height:1.25;box-shadow:0 1em 2em -.8em rgba(0,0,0,.45);transform:translate(-50%,calc(-100% - .7em));opacity:0;transition:opacity .2s}
.rta-tip.show{opacity:1}
.rta-tip.lo{transform:translate(-50%,.7em)}
.rta-tip.l{transform:translate(-12%,calc(-100% - .7em))}
.rta-tip.r{transform:translate(-88%,calc(-100% - .7em))}
.rta-tip.lo.l{transform:translate(-12%,.7em)}
.rta-tip.lo.r{transform:translate(-88%,.7em)}
.rta-tip b{display:flex;align-items:center;justify-content:space-between;gap:.8em;font-weight:500;white-space:nowrap}
.rta-tip em{font-style:normal;font-size:.86em;padding:.15em .55em;border-radius:1em;background:var(--hot);color:#fff}
.rta-tip em.ok{background:#2f8f5b}
.rta-tip span{opacity:.85;white-space:nowrap}
.rta-tip small{font-size:.9em;opacity:.6;white-space:nowrap}
/* timeline */
.rta-tl{grid-row:3;grid-column:1 / 4}
.rta-tl-b{display:grid;grid-template-columns:3.2em 1fr;margin-top:.2em}
.rta-tl-rows{display:grid;grid-template-rows:1.6em repeat(3,1.55em);color:var(--tx2)}
.rta-tl-rows span{font-size:.62em}
.rta-tl-rows span{align-self:center}
.rta-tl-track{position:relative}
.rta-tl-days{display:grid;grid-template-columns:repeat(7,1fr);height:1.6em;align-items:center}
.rta-tl-days span{font-size:.62em;color:var(--tx2);text-align:center;transition:color .3s}
.rta-tl-days .on{color:var(--tx);font-weight:600}
.rta-tl-lane{position:relative;height:4.65em;overflow:hidden;background:repeating-linear-gradient(90deg,transparent 0,transparent calc(100%/7 - 1px),var(--line) calc(100%/7 - 1px),var(--line) calc(100%/7))}
.rta-tl-line{position:absolute;left:0;right:0;top:50%;height:1px;background:var(--tx2);opacity:.45}
.rta-tl-line::before{content:"";position:absolute;left:0;top:-.22em;width:.45em;height:.45em;border-radius:50%;background:var(--tx)}
.rta-tl-now{position:absolute;inset:0;animation:rta-now 21s linear infinite}
.rta-tl-now::before{content:"";position:absolute;left:0;top:0;bottom:0;width:1px;background:var(--hot);opacity:.55}
@keyframes rta-now{from{transform:translateX(0)}to{transform:translateX(100%)}}
.rta-ev{position:absolute;left:0;top:50%;width:calc(100%/7);height:0;transform:translateX(calc(var(--c) * 100%));transition:transform 1s cubic-bezier(.3,1.2,.4,1)}
.rta-ev-p{position:absolute;left:50%;top:0;transform:translate(-50%,-50%);display:flex;align-items:center;gap:.5em;height:1.85em;padding:0 .25em 0 .8em;border-radius:1em;
  background:var(--hot);color:#fff;font-size:.66em;white-space:nowrap;box-shadow:0 .5em 1em -.5em color-mix(in oklab,var(--hot) 80%,transparent)}
.rta-ev-f{display:flex;align-items:center}
.rta-ev-f img{width:1.45em;height:1.45em;border-radius:50%;object-fit:cover;box-shadow:0 0 0 .12em var(--hot)}
.rta-ev-f img+img{margin-left:-.45em}
.rta-ev-f em{font-style:normal;margin-left:.2em;height:1.45em;min-width:1.45em;padding:0 .35em;border-radius:1em;display:grid;place-items:center;background:#fff;color:var(--hot);font-size:.85em;font-weight:600}
/* week filled + the stack */
.rta-fill{grid-column:4;grid-row:1 / 3;display:flex;flex-direction:column}
.rta-fill-h{display:flex;align-items:baseline;justify-content:space-between;padding-top:.2em}
.rta-fill-h b{font-size:1.1em;font-weight:400;letter-spacing:-.035em}
.rta-fill-h>span{font-size:1.35em;font-weight:600;letter-spacing:-.03em}
.rta-fill-bar{display:grid;gap:.3em;margin-top:.7em}
.rta-fill-bar span{display:flex;flex-direction:column;gap:.35em;min-width:0}
.rta-fill-bar b{font-size:.7em;font-weight:500;font-variant-numeric:tabular-nums}
.rta-fill-bar i{display:block;height:2.6em;border-radius:.55em;background:var(--hot);transform-origin:0 50%;animation:rta-grow .9s cubic-bezier(.2,.8,.2,1) both}
.rta-fill-bar .s1 i{background:var(--pink);animation-delay:.12s}
.rta-fill-bar .s2 i{background:var(--cream);animation-delay:.24s}
@keyframes rta-grow{from{transform:scaleX(.08)}}
.rta-stk{position:relative;flex:1;margin-top:1.1em}
.rta-sc{position:absolute;left:0;right:0;top:0;height:calc(100% - 1.5em);border-radius:1.15em;background:var(--sk);color:var(--skt);padding:.95em 1.1em;transform-origin:50% 0;
  transition:transform .8s cubic-bezier(.3,1.2,.4,1),opacity .45s}
.rta-sc::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--skv);opacity:0;transition:opacity .5s;pointer-events:none}
.rta-sc.s0{transform:translateY(1.5em);z-index:3}
.rta-sc.s1{transform:translateY(.75em) scale(.93);z-index:2}
.rta-sc.s1::after{opacity:.2}
.rta-sc.s2{transform:scale(.86);z-index:1;animation:rta-in .7s cubic-bezier(.2,.8,.2,1) both}
.rta-sc.s2::after{opacity:.36}
.rta-sc.sx{transform:translateY(-.6em) scale(.8);opacity:0;z-index:0;pointer-events:none}
.rta-sc>*{opacity:0;transition:opacity .3s}
.rta-sc.s0>*{opacity:1;transition-delay:.18s}
@keyframes rta-in{from{opacity:0}}
.rta-sc-h{display:flex;align-items:center;justify-content:space-between;height:1.9em}
.rta-sc-h b{font-size:1.05em;font-weight:400;letter-spacing:-.035em}
.rta-sc-h span{font-size:.6em;font-weight:600;padding:.3em .75em;border-radius:1em;background:color-mix(in oklab,var(--hot) 75%,#000);color:#fff;font-variant-numeric:tabular-nums}
.rta-sc ul{margin-top:.35em}
.rta-sc li button{display:flex;align-items:center;justify-content:space-between;width:100%;height:1.62em;gap:.6em;border-radius:.4em}
.rta-sc li span{display:grid;min-width:0}
.rta-sc li b{font-size:.66em;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rta-sc li small{font-size:.52em;color:var(--skt2);white-space:nowrap}
.rta-ck{flex:none;width:1.25em;height:1.25em;border-radius:50%;display:grid;place-items:center;background:var(--ckb);color:color-mix(in oklab,var(--skt2) 70%,transparent)}
.rta-ck svg{width:.85em;height:.85em;stroke-width:2.2}
.rta-ck.on{background:var(--hot);color:#fff;animation:rta-pop .55s cubic-bezier(.3,1.7,.45,1)}
@keyframes rta-pop{from{transform:scale(.5)}}
/* on the floor */
.rta-floor{grid-column:4;grid-row:3}
.rta-floor-b{display:flex;align-items:flex-end;justify-content:space-between;margin-top:.6em;padding-top:.8em;border-top:1px solid var(--line)}
.rta-floor-n{display:block;font-size:1.9em;font-weight:500;letter-spacing:-.04em}
.rta-floor-b small{font-size:.62em;color:var(--tx2)}
.rta-floor-bars{display:flex;align-items:flex-end;gap:.35em;height:3.2em}
.rta-floor-bars i{width:1.3em;height:100%;border-radius:.35em;background:var(--hot);transform-origin:50% 100%;transition:transform .8s cubic-bezier(.3,1.3,.4,1)}
.rta-floor-bars i:nth-child(2){background:var(--pink)}
.rta-floor-bars i:nth-child(3){background:var(--cream)}
.rta-floor-bars i:nth-child(4){background:var(--cell)}

/* ------------------------------------------------ who is short */
.rta-short{position:relative;z-index:1;margin-top:-2.4cqi;padding:7.6cqi 6.9cqi 8cqi;background:var(--paper);border-radius:2.8cqi 2.8cqi 0 0;
  box-shadow:0 -1.6cqi 3.2cqi -1.6cqi rgba(40,34,28,.22);display:grid;grid-template-columns:31cqi 1fr;gap:4.6cqi;align-items:start}
.rta-sum{margin-top:2.2cqi;font-size:.92cqi;color:var(--ink)}
.rta-gaps{margin-top:1.2cqi;display:grid;gap:.6cqi}
.rta-gap{display:grid;grid-template-columns:4.6cqi 1fr auto auto;align-items:center;gap:1cqi;width:100%;padding:.8cqi .9cqi;border-radius:1.1cqi;background:#fbf9f6;
  box-shadow:inset 0 0 0 1px rgba(26,25,24,.05);transition:transform .45s cubic-bezier(.3,1.4,.5,1),box-shadow .3s}
.rta-gap:hover{transform:translateX(.3cqi)}
.rta-gap.act{box-shadow:inset 0 0 0 1.5px var(--ink)}
.rta-gap-w{display:grid;font-size:.78cqi;color:var(--ink2);font-family:"Geist Mono",ui-monospace,monospace}
.rta-gap-w b{font-family:"Geist",ui-sans-serif,system-ui,sans-serif;font-size:1.25cqi;font-weight:500;color:var(--ink);letter-spacing:-.03em}
.rta-gap-m{display:grid;gap:.15cqi;min-width:0}
.rta-gap-m b{font-size:.95cqi;font-weight:500;letter-spacing:-.02em}
.rta-gap-m small{font-size:.74cqi;color:var(--ink2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rta-gap.done .rta-gap-m b{color:var(--ink2);text-decoration:line-through;text-decoration-thickness:1px}
.rta-gap-f{display:flex}
.rta-gap-f i{width:1.9cqi;height:1.9cqi;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:.78cqi;font-weight:600;background:var(--pink);color:var(--ink);box-shadow:0 0 0 2px #fbf9f6}
.rta-gap-f i+i{margin-left:-.6cqi;background:var(--cream)}
.rta-gap.done .rta-gap-f i{background:#dcefe3;color:#1f6b42}
.rta-gap-s{min-width:5cqi;text-align:center;font-size:.7cqi;font-weight:500;padding:.35cqi .7cqi;border-radius:1cqi;background:var(--ground);color:var(--ink2);transition:background-color .3s,color .3s}
.rta-gap.act .rta-gap-s{background:var(--hot);color:#fff}
.rta-gap.done .rta-gap-s{background:#dcefe3;color:#1f6b42}
.rta-short-c{--card:#fbf9f6;--cell:#e6e1da;--tx:#1a1918;--tx2:#7b7772;--bd:#efeae3;--tipb:#171615;--tipt:#fff;
  font-size:1cqi;border-radius:2em;background:var(--card);padding:1.6em 1.8em 1.5em;box-shadow:0 2em 3.6em -2.4em rgba(40,34,28,.35)}
.rta-short-h{display:flex;align-items:center;justify-content:space-between;margin-bottom:1em}
.rta-venues{display:flex;gap:.2em;padding:.25em;border-radius:2em;background:var(--bd)}
.rta-venues button{font-size:.8em;padding:.6em 1.1em;border-radius:2em;color:var(--tx2);transition:background-color .3s,color .3s}
.rta-venues .on{background:var(--card);color:var(--hot);box-shadow:0 .1em .4em rgba(26,25,24,.08)}
.rta-hm-lg{--ch:2.7em;--g:.38em;--rr:.55em;margin-top:.4em}
.rta-hm-lg .rta-hm-rows span{font-size:.72em}
.rta-legend{display:flex;gap:2em;margin-top:1.3em;padding-top:1.1em;border-top:1px solid rgba(26,25,24,.08);font-size:.76em}
.rta-legend span{display:flex;align-items:center;gap:.55em;font-weight:500}
.rta-legend small{font-weight:400;color:var(--tx2)}
.rta-legend i{width:1.3em;height:1.3em;border-radius:.35em;background:var(--cell)}
.rta-legend .l1{background:var(--pink)}
.rta-legend .l2{background:var(--hot)}
.rta-legend .sh{background:none;border:.12em dashed var(--tx)}

/* ------------------------------------------------ dark */
.rta-dk{position:relative;overflow:hidden;background:#141210;color:#f2efea;padding:7.4cqi 0 6.4cqi 6.9cqi;display:grid;grid-template-columns:29cqi 1fr;gap:4.4cqi;align-items:center}
.rta-dk::before{content:"";position:absolute;right:-10%;top:-20%;width:70%;height:90%;border-radius:50%;background:radial-gradient(closest-side,color-mix(in oklab,var(--hot) 22%,transparent),transparent);pointer-events:none}
.rta-dk .rta-lbl,.rta-dk .rta-h2 span,.rta-dk .rta-p{color:#958e88}
.rta-dk-pts{margin-top:2.4cqi;display:grid;gap:1.3cqi}
.rta-dk-pts li{display:flex;gap:1cqi;align-items:flex-start}
.rta-dk-pts i{flex:none;width:2.2cqi;height:2.2cqi;border-radius:.6cqi;display:grid;place-items:center;background:#24211e;color:var(--hot)}
.rta-dk-pts i svg{width:1.1cqi;height:1.1cqi}
.rta-dk-pts span{display:grid;gap:.25cqi;font-size:.86cqi;line-height:1.4;color:#958e88}
.rta-dk-pts b{font-size:1cqi;font-weight:500;color:#f2efea}
.rta-dk-b{position:relative;padding-top:1cqi}
.rta-dk-b .rta-bd{font-size:.74cqi}
.rta-mode-dk{left:30cqi;top:1cqi;background:#24211f;color:#f2efea;cursor:default}

/* ------------------------------------------------ pricing */
.rta-pr{position:relative;padding:7.6cqi 6.9cqi 3cqi;background:var(--ground)}
.rta-pr-h{display:flex;align-items:flex-end;justify-content:space-between}
.rta-seg{position:relative;display:grid;grid-template-columns:1fr 1fr;padding:.3cqi;border-radius:2cqi;background:#d6d5d2}
.rta-seg button{position:relative;z-index:1;height:2.4cqi;padding:0 1.5cqi;font-size:.86cqi;font-weight:500;color:var(--ink2);transition:color .3s;text-align:center}
.rta-seg button.on{color:var(--ink)}
.rta-seg em{font-style:normal;color:var(--hot)}
.rta-seg-k{position:absolute;left:.3cqi;top:.3cqi;bottom:.3cqi;width:calc(50% - .3cqi);border-radius:2cqi;background:#fbfbfa;box-shadow:0 .2cqi .6cqi rgba(26,25,24,.12);transition:transform .5s cubic-bezier(.3,1.3,.4,1)}
.rta-pr-g{display:grid;grid-template-columns:repeat(3,1fr);gap:1.1cqi;margin-top:3cqi}
.rta-plan{display:flex;flex-direction:column;padding:1.9cqi 2cqi 2cqi;border-radius:1.9cqi;background:#f5f5f4;transition-delay:calc(var(--i) * 90ms)}
.rta-plan.hot{background:#171615;color:#f2efea}
.rta-plan-h{display:flex;align-items:center;justify-content:space-between;font-size:1.15cqi}
.rta-plan-h b{font-weight:500;letter-spacing:-.03em}
.rta-plan-h .rta-pill{font-size:.72cqi}
.rta-plan-p{display:flex;align-items:baseline;gap:.7cqi;margin-top:2.4cqi}
.rta-plan-n{font-size:3.6cqi;font-weight:500;letter-spacing:-.055em;line-height:1}
.rta-plan.hot .rta-plan-n{color:var(--hot)}
.rta-plan-p small{font-size:.82cqi;color:var(--ink2)}
.rta-plan.hot .rta-plan-p small,.rta-plan.hot p,.rta-plan.hot li{color:#a7a09a}
.rta-plan p{margin-top:1cqi;font-size:.9cqi;line-height:1.45;color:var(--ink2);min-height:2.7em}
.rta-plan ul{margin:1.5cqi 0 2cqi;padding-top:1.3cqi;border-top:1px solid var(--rule);display:grid;gap:.7cqi}
.rta-plan.hot ul{border-color:rgba(255,255,255,.1)}
.rta-plan li{display:flex;align-items:center;gap:.6cqi;font-size:.86cqi}
.rta-plan li svg{width:1.05cqi;height:1.05cqi;color:var(--hot);stroke-width:2.2}
.rta-plan .rta-btn{margin-top:auto;align-self:flex-start}

/* ------------------------------------------------ closing */
.rta-end{padding:1.2cqi 6.9cqi 0;background:var(--ground)}
.rta-end-p{position:relative;height:34cqi;border-radius:2.4cqi;overflow:hidden;background:#1b0d07;color:#fff;isolation:isolate}
.rta-end-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;animation:rta-push 12s ease-in-out infinite alternate}
.rta-end-p::after{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(90deg,rgba(14,7,4,.72),rgba(14,7,4,.1) 70%)}
.rta-end-c{position:absolute;left:4cqi;bottom:4cqi}
.rta-end-c .rta-lbl{color:rgba(255,255,255,.7)}
.rta-end-c h2{margin-top:1.2cqi;font-size:5.6cqi;line-height:.95;letter-spacing:-.06em;font-weight:500}
.rta-end-a{display:flex;gap:.8cqi;margin-top:2.4cqi}
.rta-end-a .rta-btn{height:3.2cqi}
.rta-end-card{position:absolute;right:4cqi;top:4cqi;display:flex;align-items:center;gap:.9cqi;padding:1cqi 1.4cqi 1cqi 1cqi;border-radius:1.4cqi;background:rgba(23,22,21,.82);font-size:1cqi;
  animation:rta-float 5s ease-in-out infinite alternate}
.rta-end-card .rta-ck{width:2.2cqi;height:2.2cqi}
.rta-end-card .rta-ck svg{width:1.3cqi;height:1.3cqi}
.rta-end-card span{display:grid;gap:.2cqi}
.rta-end-card b{font-weight:500;font-size:.98cqi}
.rta-end-card small{font-size:.76cqi;color:#a7a09a}
@keyframes rta-float{to{transform:translateY(-.8cqi)}}
.rta-foot{display:flex;align-items:center;justify-content:space-between;gap:2cqi;height:6.4cqi;font-size:.82cqi;color:var(--ink2)}
.rta-foot .rta-brand{font-size:1.1cqi;color:var(--ink)}

/* ------------------------------------------------ the phone: recomposed, not stacked */
@container (max-width:760px){
  .rta-lbl{font-size:2.7cqi}
  .rta-h2{font-size:9.2cqi;margin-top:3cqi}
  .rta-p{font-size:3.7cqi;max-width:none;margin-top:4cqi}
  .rta-btn{height:11.5cqi;font-size:3.7cqi;gap:3cqi;padding:0 1.4cqi 0 5cqi;border-radius:8cqi}
  .rta-btn i{width:8.6cqi;height:8.6cqi}
  .rta-btn i svg{width:4cqi;height:4cqi}
  .rta-btn-ink{height:9cqi;font-size:3.3cqi;padding:0 4cqi}
  .rta-hero{padding:5cqi 4.1cqi 8cqi}
  .rta-nav{height:9cqi}
  .rta-brand{font-size:5.2cqi}
  .rta-links,.rta-login{display:none}
  .rta-head{grid-template-columns:1fr;gap:4cqi;margin-top:8cqi}
  .rta-h1{font-size:10.4cqi}
  .rta-lede{font-size:3.8cqi}
  .rta-cta{flex-direction:column;align-items:flex-start;gap:3cqi;margin-top:5cqi}
  .rta-cta small{font-size:2.6cqi}
  .rta-stage{margin-top:9cqi}
  .rta-mode{height:8cqi;font-size:2.6cqi;gap:2cqi;padding:0 3.4cqi 0 1.1cqi;border-radius:6cqi}
  .rta-mode i{width:6cqi;height:6cqi}
  .rta-mode i svg{width:3.6cqi;height:3.6cqi}
  .rta-bd,.rta-dk-b .rta-bd{font-size:3.3cqi;width:100%;padding:1.5em 1em 1em;border-radius:1.6em}
  .rta-bd-tabs span:nth-child(n+3){display:none}
  .rta-bd-tools i:first-child{display:none}
  .rta-bd-ov{flex-wrap:wrap;height:auto}
  .rta-bd-scope{display:none}
  .rta-bd-grid{grid-template-columns:1fr 1fr;grid-template-rows:none;grid-auto-rows:auto}
  .rta-st{grid-column:auto !important;grid-row:auto;height:8.6em}
  .rta-st.glow{grid-column:1 / 3 !important}
  .rta-heat,.rta-tl,.rta-fill,.rta-floor{grid-column:1 / 3;grid-row:auto}
  .rta-hm{--ch:1.7em;--g:.22em;--rr:.32em}
  .rta-fill{height:23em}
  .rta-tl-days span{font-size:.5em}
  .rta-ev-p{font-size:.6em}
  .rta-short{grid-template-columns:1fr;gap:7cqi;padding:12cqi 4.1cqi 12cqi;margin-top:-4cqi;border-radius:7cqi 7cqi 0 0}
  .rta-sum{font-size:3.5cqi;margin-top:5cqi}
  .rta-gaps{gap:2cqi;margin-top:4cqi}
  .rta-gap{grid-template-columns:14cqi 1fr auto;gap:3cqi;padding:3cqi;border-radius:4cqi}
  .rta-gap-f{display:none}
  .rta-gap-w{font-size:2.8cqi}
  .rta-gap-w b{font-size:4.2cqi}
  .rta-gap-m b{font-size:3.6cqi}
  .rta-gap-m small{font-size:2.9cqi}
  .rta-gap-s{font-size:2.7cqi;min-width:15cqi;padding:1.2cqi 2cqi;border-radius:4cqi}
  .rta-short-c{font-size:2.9cqi;padding:1.2em 1em}
  .rta-short-h{flex-direction:column;align-items:stretch;gap:.8em}
  .rta-short-h .rta-sel{display:none}
  .rta-venues button{flex:1;padding:.6em .3em;text-align:center;white-space:nowrap}
  .rta-hm-lg{--ch:2.2em;--g:.26em;--rr:.4em}
  .rta-legend{flex-wrap:wrap;gap:.9em 1.4em}
  .rta-legend small{display:none}
  .rta-dk{grid-template-columns:1fr;padding:14cqi 4.1cqi;gap:8cqi}
  .rta-dk-pts{gap:4cqi;margin-top:6cqi}
  .rta-dk-pts li{gap:3.4cqi}
  .rta-dk-pts i{width:8cqi;height:8cqi;border-radius:2.2cqi}
  .rta-dk-pts i svg{width:4cqi;height:4cqi}
  .rta-dk-pts span{font-size:3.3cqi}
  .rta-dk-pts b{font-size:3.8cqi}
  .rta-dk-b{padding-top:0}
  .rta-mode-dk{left:50%;top:0}
  .rta-pr{padding:14cqi 4.1cqi 6cqi}
  .rta-pr-h{flex-direction:column;align-items:flex-start;gap:6cqi}
  .rta-seg{border-radius:8cqi;padding:1cqi}
  .rta-seg button{height:9cqi;font-size:3.4cqi;padding:0 5cqi}
  .rta-seg-k{left:1cqi;top:1cqi;bottom:1cqi;width:calc(50% - 1cqi);border-radius:8cqi}
  .rta-pr-g{grid-template-columns:1fr;gap:3cqi;margin-top:7cqi}
  .rta-plan{padding:6cqi;border-radius:6cqi}
  .rta-plan-h{font-size:4.4cqi}
  .rta-plan-h .rta-pill{font-size:2.7cqi}
  .rta-plan-p{margin-top:5cqi;gap:2cqi}
  .rta-plan-n{font-size:12cqi}
  .rta-plan-p small{font-size:3.2cqi}
  .rta-plan p{font-size:3.5cqi;margin-top:3cqi}
  .rta-plan ul{margin:5cqi 0 6cqi;padding-top:4cqi;gap:2.4cqi}
  .rta-plan li{font-size:3.4cqi;gap:2cqi}
  .rta-plan li svg{width:4cqi;height:4cqi}
  .rta-end{padding:4cqi 4.1cqi 0}
  .rta-end-p{height:150cqi;border-radius:7cqi}
  .rta-end-p::after{background:linear-gradient(180deg,rgba(14,7,4,.1),rgba(14,7,4,.75) 70%)}
  .rta-end-c{left:6cqi;right:6cqi;bottom:7cqi}
  .rta-end-c h2{font-size:13.5cqi;margin-top:3cqi}
  .rta-end-a{flex-direction:column;align-items:flex-start;gap:2.4cqi;margin-top:6cqi}
  .rta-end-a .rta-btn{height:11.5cqi}
  .rta-end-card{left:6cqi;right:auto;top:6cqi;font-size:3.4cqi;gap:3cqi;padding:3cqi 4.4cqi 3cqi 3cqi;border-radius:4.4cqi}
  .rta-end-card .rta-ck{width:8cqi;height:8cqi}
  .rta-end-card .rta-ck svg{width:4.4cqi;height:4.4cqi}
  .rta-end-card b{font-size:3.5cqi}
  .rta-end-card small{font-size:2.8cqi}
  .rta-foot{flex-direction:column;align-items:flex-start;justify-content:center;gap:2cqi;height:auto;padding:8cqi 0;font-size:3cqi}
  .rta-foot .rta-brand{font-size:5cqi}
}
@media (prefers-reduced-motion:reduce){
  .rta-rv,.rta-c::after,.rta-c.sh::before,.rta-sc,.rta-sc>*,.rta-ev,.rta-btn,.rta-floor-bars i,.rta-seg-k,.rta-gap{transition:none}
  .rta-hero-bg::before,.rta-st-img,.rta-end-img,.rta-tl-now,.rta-end-card,.rta-fill-bar i,.rta-sc.s2,.rta-ck.on,.rta-c.sh.at::before{animation:none}
}
`;
