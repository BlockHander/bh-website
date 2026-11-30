"use client";
// Construct Design · shift-heatmap. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=shift-heatmap

/**
 * SHIFT HEATMAP
 *
 * A staffing card for a restaurant or any service: an hour-by-day grid of how busy it is, in three steps
 * (Calm in grey, Busy in a pale mix of the accent, Rush in the full accent), on a soft light card. The
 * sample shows lunch and dinner peaks and a busier weekend. A Weekly, Daily switch flips between the week
 * (one row per day) and one day's roles (Floor, Bar, Kitchen, Host). A footer adds up the hours in each step.
 *
 * Point at a cell and a dark tooltip says the row, the time, its step and how many people it needs. Click a
 * cell to step it (Calm, Busy, Rush), or drag to paint the same step across hours; cells pop in with a
 * little spring. Left alone it fills the grid column by column, holds, then switches to the other view and
 * fills again. Up to 480px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ShiftHeatmap title="Floor cover" day="Friday" onChange={(view, levels) => save(view, levels)} />
 *   <ShiftHeatmap start={7} hours={10} density="half" accent="#2f6fe4" rounding={3} autoplay={false} />
 *
 * Props
 *   title     the card's name                                       "Floor cover"
 *   days      the rows of the week view                             ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
 *   roles     the rows of the day view (roles on one day)           ["Floor", "Bar", "Kitchen", "Host"]
 *   day       the day the day view shows                            "Friday"
 *   start     the first hour, 24h                                   11
 *   hours     how many hours across                                 12
 *   accent    the rush colour; busy and                             "#e4472b"
 *             the legend are mixed from it
 *   density   "hour" columns or "half" (half-hour) columns          "hour"
 *   rounding  corner radius of a cell, px                           6
 *   staff     people needed per step, calm,                         [4, 7, 10]
 *             busy, rush, for the tooltip
 *   view      which view shows first: "week" or "day"               "week"
 *   autoplay  fills the grid and swaps views                        true
 *             by itself while nobody touches
 *   sound     a soft tick on each change                            true
 *             (only after a first click)
 *   onChange  called with the view and the full grid                none
 *             of levels (0, 1, 2) after each edit
 *
 * Keys: the grid is focusable; the arrow keys move a cursor, Enter or Space steps the cell, Escape lets go.
 * Reduced motion: no autoplay, the grid shows whole and cells change without the pop.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

/* feel, tuned by hand */
const COL_MS = 150; // autoplay: one column every 150 ms
const HOLD_MS = 2600; // then it holds the full grid
const PAUSE_MS = 6000; // any input pauses the autoplay this long

type Level = 0 | 1 | 2;
type View = "week" | "day";
export type ShiftHeatmapProps = {
  title?: string;
  /** Rows of the week view. */
  days?: string[];
  /** Rows of the day view (roles on one day). */
  roles?: string[];
  /** The day the day view shows. */
  day?: string;
  /** First hour (24h) and how many hours. */
  start?: number;
  hours?: number;
  /** The rush colour; busy and the legend are mixed from it. */
  accent?: string;
  /** "hour" columns or "half" (half-hour) columns. */
  density?: "hour" | "half";
  /** Corner radius of a cell, px. */
  rounding?: number;
  /** People needed per step, for the tooltip. */
  staff?: [number, number, number];
  view?: View;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (view: View, levels: Level[][]) => void;
};

const LABEL: Record<Level, string> = { 0: "Calm", 1: "Busy", 2: "Rush" };
const HOUR_F = [0.35, 0.92, 1, 0.62, 0.26, 0.2, 0.42, 0.82, 1, 0.97, 0.66, 0.32];
const DAY_F = [0.55, 0.6, 0.72, 0.86, 1.16, 1.26, 0.94];
const ROLE_F = [1.05, 0.8, 0.95, 0.6];

/** A believable service: lunch and dinner peaks, a busier weekend. */
function pattern(rows: number, cols: number, perHour: number, start: number, weights: number[]): Level[][] {
  const out: Level[][] = [];
  for (let r = 0; r < rows; r++) {
    const row: Level[] = [];
    for (let c = 0; c < cols; c++) {
      const h = Math.floor(c / perHour) + start - 11;
      const f = HOUR_F[Math.max(0, Math.min(HOUR_F.length - 1, h))];
      const n = 0.9 + 0.2 * (((r * 31 + c * 17) % 13) / 12);
      const v = 140 * (weights[r % weights.length] ?? 1) * f * n;
      row.push(v < 70 ? 0 : v < 128 ? 1 : 2);
    }
    out.push(row);
  }
  return out;
}
const hourName = (h: number) => {
  const x = ((h % 24) + 24) % 24;
  return x === 0 ? "12am" : x < 12 ? `${x}am` : x === 12 ? "12pm" : `${x - 12}pm`;
};

export default function ShiftHeatmap({
  title = "Floor cover",
  days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  roles = ["Floor", "Bar", "Kitchen", "Host"],
  day = "Friday",
  start = 11,
  hours = 12,
  accent = "#e4472b",
  density = "hour",
  rounding = 6,
  staff = [4, 7, 10],
  view: initialView = "week",
  autoplay = true,
  sound = true,
  onChange,
}: ShiftHeatmapProps) {
  const per = density === "half" ? 2 : 1;
  const cols = hours * per;
  const [view, setView] = useState<View>(initialView);
  const rowsFor = (v: View) => (v === "week" ? days : roles);
  const target = useMemo(
    () => ({ week: pattern(days.length, cols, per, start, DAY_F), day: pattern(roles.length, cols, per, start, ROLE_F) }),
    [days.length, roles.length, cols, per, start],
  );
  const [grid, setGrid] = useState<{ week: Level[][]; day: Level[][] }>(target);
  const gridRef = useRef(grid);
  gridRef.current = grid;
  const [shown, setShown] = useState(cols); // autoplay: how many columns are drawn
  const [hov, setHov] = useState<[number, number] | null>(null);
  const [kbd, setKbd] = useState<[number, number] | null>(null);
  const [head, setHead] = useState<[number, number] | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const cellsRef = useRef<HTMLDivElement>(null);
  const live = useRef({ sound, onChange, view, autoplay });
  live.current = { sound, onChange, view, autoplay };
  const held = useRef(-1e9);
  const paint = useRef<{ level: Level; seen: Set<string> } | null>(null);
  const audio = useRef<AudioContext | null>(null);

  // a new shape (density, hours, rows) starts from the pattern again
  useEffect(() => {
    setGrid(target);
    setShown(cols);
  }, [target, cols]);
  useEffect(() => setView(initialView), [initialView]);

  const blip = useCallback((freq: number) => {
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
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  }, []);
  useEffect(() => () => void audio.current?.close(), []);

  /* autoplay: draw the grid column by column, hold, then the other view; only on screen, never while hidden */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(cols);
      setHead(null);
      return;
    }
    let vis = false;
    let timer = 0;
    let dead = false;
    let col = Math.round(cols * 0.45); // the first frame is already half a week
    setShown(col);
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const step = () => {
      if (dead) return;
      if (!vis || document.hidden || performance.now() - held.current < PAUSE_MS) {
        timer = window.setTimeout(step, 400);
        return;
      }
      if (col < cols) {
        col++;
        setShown(col);
        const rows = rowsFor(live.current.view).length;
        let best = 0;
        const m = gridRef.current[live.current.view];
        for (let r = 0; r < rows; r++) if ((m[r]?.[col - 1] ?? 0) > (m[best]?.[col - 1] ?? 0)) best = r;
        setHead([best, col - 1]);
        timer = window.setTimeout(step, col === cols ? HOLD_MS : COL_MS);
      } else {
        // switch view, start from an empty grid, fill again
        setHead(null);
        setView((v) => (v === "week" ? "day" : "week"));
        setGrid(target);
        col = 0;
        setShown(0);
        timer = window.setTimeout(step, 520);
      }
    };
    timer = window.setTimeout(step, 700);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [autoplay, cols, target]); // eslint-disable-line react-hooks/exhaustive-deps

  const rows = rowsFor(view);
  const levels = grid[view];
  const touch = () => {
    held.current = performance.now();
    setShown(cols);
    setHead(null);
  };
  const setCell = (r: number, c: number, lv: Level) => {
    setGrid((g) => {
      const m = g[view].map((row) => row.slice());
      if (!m[r] || m[r][c] === lv) return g;
      m[r][c] = lv;
      const next = { ...g, [view]: m };
      live.current.onChange?.(view, m);
      return next;
    });
  };
  const cellAt = (x: number, y: number): [number, number] | null => {
    const hit = document.elementFromPoint(x, y) as HTMLElement | null;
    const d = hit?.closest<HTMLElement>("[data-rc]")?.dataset.rc;
    if (!d) return null;
    const [r, c] = d.split("-").map(Number);
    return [r, c];
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rc = cellAt(e.clientX, e.clientY);
    if (!rc) return;
    touch();
    const lv = (((levels[rc[0]]?.[rc[1]] ?? 0) + 1) % 3) as Level;
    paint.current = { level: lv, seen: new Set([rc.join("-")]) };
    cellsRef.current?.setPointerCapture(e.pointerId);
    setCell(rc[0], rc[1], lv);
    setHov(rc);
    blip(900 + lv * 350);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const rc = cellAt(e.clientX, e.clientY);
    if (e.pointerType === "mouse" || paint.current) setHov(rc);
    const p = paint.current;
    if (!p || !rc) return;
    const k = rc.join("-");
    if (p.seen.has(k)) return;
    p.seen.add(k);
    setCell(rc[0], rc[1], p.level);
    blip(900 + p.level * 350);
  };
  const onUp = () => {
    paint.current = null;
  };
  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    let [r, c] = kbd ?? [0, 0];
    if (e.key === "ArrowRight") c = Math.min(cols - 1, c + 1);
    else if (e.key === "ArrowLeft") c = Math.max(0, c - 1);
    else if (e.key === "ArrowDown") r = Math.min(rows.length - 1, r + 1);
    else if (e.key === "ArrowUp") r = Math.max(0, r - 1);
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      touch();
      const lv = (((levels[r]?.[c] ?? 0) + 1) % 3) as Level;
      setCell(r, c, lv);
      blip(900 + lv * 350);
      setKbd([r, c]);
      return;
    } else if (e.key === "Escape") {
      setKbd(null);
      return;
    } else return;
    e.preventDefault();
    touch();
    setKbd([r, c]);
  };
  const switchTo = (v: View) => {
    if (v === view) return;
    touch();
    blip(v === "day" ? 1500 : 1150);
    setView(v);
  };

  const at = hov ?? kbd ?? head;
  const lvAt = at ? (levels[at[0]]?.[at[1]] ?? 0) : 0;
  const tipX = at ? (at[1] + 0.5) / cols : 0.5;
  const low = at ? at[0] < 2 : false;
  const tipY = at ? (low ? (at[0] + 1) / rows.length : at[0] / rows.length) : 0;
  const counts = [0, 0, 0];
  levels.forEach((row) => row.forEach((v, c) => c < shown && counts[v]++));
  const toH = (n: number) => `${(n / per).toLocaleString("en-US", { maximumFractionDigits: 1 })}h`;
  const time = (c: number) => {
    const h = start + Math.floor(c / per);
    return per === 2 && c % 2 ? `${hourName(h).replace(/(am|pm)/, ":30$1")}` : hourName(h);
  };

  return (
    <div ref={rootRef} className="shm-root" style={{ "--shm-hot": accent, "--shm-r": `${rounding}px`, "--shm-c": cols, "--shm-h": hours, "--shm-n": rows.length } as CSSProperties}>
      <style>{CSS}</style>
      <div className="shm-top">
        <div className="shm-t">
          <b>{title}</b>
          <span>{view === "week" ? "This week, by hour" : `${day}, by role`}</span>
        </div>
        <div className="shm-seg" role="radiogroup" aria-label="View">
          {(["week", "day"] as View[]).map((v) => (
            <button key={v} type="button" role="radio" aria-checked={view === v} className={view === v ? "on" : undefined} onClick={() => switchTo(v)}>
              {v === "week" ? "Weekly" : "Daily"}
            </button>
          ))}
          <i style={{ transform: `translateX(${view === "day" ? 100 : 0}%)` }} aria-hidden="true" />
        </div>
      </div>
      <div className="shm-grid">
        <div className="shm-rows" aria-hidden="true">
          {rows.map((r) => (
            <span key={r}>{r}</span>
          ))}
        </div>
        <div
          ref={cellsRef}
          key={view}
          className="shm-cells"
          role="grid"
          aria-label={`${title}, ${view === "week" ? "week" : day}. Arrow keys move, Enter changes the step, or drag to paint.`}
          tabIndex={0}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => !paint.current && setHov(null)}
          onKeyDown={onKey}
          onBlur={() => setKbd(null)}
        >
          {levels.map((row, r) =>
            row.map((lv, c) => (
              <span
                key={`${r}-${c}`}
                data-rc={`${r}-${c}`}
                className={`shm-c l${lv}${c < shown ? " on" : ""}${at && at[0] === r && at[1] === c ? " at" : ""}`}
                style={{ "--d": `${r * 28}ms` } as CSSProperties}
              />
            )),
          )}
          <div
            className={`shm-tip${at ? " show" : ""}${low ? " lo" : ""}${tipX < 0.22 ? " l" : tipX > 0.78 ? " r" : ""}`}
            style={{ left: `${tipX * 100}%`, top: `${tipY * 100}%` }}
            aria-live="polite"
          >
            {at && (
              <>
                <b>
                  {rows[at[0]]} · {time(at[1])}
                  <em className={`l${lvAt}`}>{LABEL[lvAt as Level]}</em>
                </b>
                <span>{staff[lvAt]} people needed</span>
              </>
            )}
          </div>
        </div>
        <div className="shm-cols" aria-hidden="true">
          {Array.from({ length: hours }, (_, i) => (
            <span key={i}>{i % 3 === 0 ? hourName(start + i) : ""}</span>
          ))}
        </div>
      </div>
      <div className="shm-foot" aria-live="polite">
        {([2, 1, 0] as Level[]).map((l) => (
          <span key={l}>
            <i className={`l${l}`} />
            {LABEL[l]}
            <b>{toH(counts[l])}</b>
          </span>
        ))}
      </div>
    </div>
  );
}

const CSS = `
.shm-root{--shm-busy:color-mix(in oklab,var(--shm-hot) 40%,#fdf1ee);--shm-cell:#e2e1de;
  position:relative;container-type:inline-size;width:min(calc(100% - 36px),480px);padding:14px 15px 12px;border-radius:22px;background:#f6f6f5;color:#1a1918;
  font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:13px;line-height:1.25;-webkit-font-smoothing:antialiased;
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 18px 36px -24px rgba(40,34,28,.4);user-select:none;-webkit-user-select:none}
.shm-root *,.shm-root *::before,.shm-root *::after{box-sizing:border-box}
.shm-root button{font:inherit;color:inherit;border:0;background:none;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none}
.shm-top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.shm-t{display:grid;gap:2px;min-width:0}
.shm-t b{font-size:15px;font-weight:500;letter-spacing:-.02em}
.shm-t span{font-size:11px;color:#7b7772;white-space:nowrap}
.shm-seg{position:relative;flex:none;display:grid;grid-template-columns:1fr 1fr;padding:3px;border-radius:20px;background:#e6e5e2}
.shm-seg button{position:relative;z-index:1;height:26px;padding:0 12px;border-radius:20px;font-size:11.5px;font-weight:500;color:#7b7772;transition:color .25s;text-align:center}
.shm-seg button.on{color:#1a1918}
.shm-seg button:focus-visible{outline:2px solid var(--shm-hot);outline-offset:1px}
.shm-seg i{position:absolute;left:3px;top:3px;bottom:3px;width:calc(50% - 3px);border-radius:20px;background:#fff;box-shadow:0 1px 3px rgba(26,25,24,.14);transition:transform .45s cubic-bezier(.3,1.35,.4,1)}
.shm-grid{display:grid;grid-template-columns:auto 1fr;column-gap:8px;margin-top:12px}
.shm-rows{display:grid;grid-template-rows:repeat(var(--shm-n),1fr);row-gap:3px}
.shm-rows span{align-self:center;font-size:10.5px;font-weight:500;color:#5f5b57;text-align:right;white-space:nowrap}
.shm-cells{position:relative;display:grid;grid-template-columns:repeat(var(--shm-c),1fr);grid-auto-rows:calc((150px - (var(--shm-n) - 1) * 3px) / var(--shm-n));gap:3px;touch-action:none;cursor:crosshair;border-radius:4px;outline-offset:4px;animation:shm-in .4s ease both}
.shm-cells:focus-visible{outline:2px solid var(--shm-hot)}
@keyframes shm-in{from{opacity:.2}}
.shm-c{position:relative;border-radius:var(--shm-r);background:var(--shm-cell)}
.shm-c::after{content:"";position:absolute;inset:0;border-radius:inherit;opacity:0;transform:scale(.3);transition:opacity .25s,transform .55s cubic-bezier(.3,1.6,.45,1);transition-delay:var(--d)}
.shm-c.l1::after{background:var(--shm-busy)}
.shm-c.l2::after{background:var(--shm-hot)}
.shm-c.on::after{opacity:1;transform:none}
.shm-c.at{z-index:2}
.shm-c.at::before{content:"";position:absolute;inset:-3px;border-radius:calc(var(--shm-r) + 3px);border:1.5px solid #1a1918;z-index:3}
.shm-cols{grid-column:2;display:grid;grid-template-columns:repeat(var(--shm-h),1fr);margin-top:6px}
.shm-cols span{font-size:9.5px;color:#8a8580;white-space:nowrap;font-variant-numeric:tabular-nums}
.shm-tip{position:absolute;z-index:5;pointer-events:none;display:grid;gap:2px;padding:7px 9px 8px;border-radius:10px;background:#171615;color:#fff;font-size:11px;white-space:nowrap;
  box-shadow:0 10px 20px -10px rgba(0,0,0,.5);transform:translate(-50%,calc(-100% - 8px));opacity:0;transition:opacity .15s}
.shm-tip.show{opacity:1}
.shm-tip.lo{transform:translate(-50%,8px)}
.shm-tip.l{transform:translate(-14%,calc(-100% - 8px))}
.shm-tip.r{transform:translate(-86%,calc(-100% - 8px))}
.shm-tip.lo.l{transform:translate(-14%,8px)}
.shm-tip.lo.r{transform:translate(-86%,8px)}
.shm-tip b{display:flex;align-items:center;gap:8px;font-weight:500}
.shm-tip em{font-style:normal;font-size:10px;padding:1px 7px;border-radius:9px;background:#3a3735}
.shm-tip em.l1{background:var(--shm-busy);color:#1a1918}
.shm-tip em.l2{background:var(--shm-hot)}
.shm-tip span{opacity:.62}
.shm-foot{display:flex;gap:14px;margin-top:10px;padding-top:9px;border-top:1px solid rgba(26,25,24,.08);font-size:11px;color:#5f5b57}
.shm-foot span{display:flex;align-items:center;gap:6px}
.shm-foot b{font-weight:600;color:#1a1918;font-variant-numeric:tabular-nums}
.shm-foot i{width:10px;height:10px;border-radius:3px;background:var(--shm-cell)}
.shm-foot i.l1{background:var(--shm-busy)}
.shm-foot i.l2{background:var(--shm-hot)}
@media (prefers-reduced-motion:reduce){.shm-c::after,.shm-seg i,.shm-seg button,.shm-tip{transition:none}.shm-cells{animation:none}}
`;
