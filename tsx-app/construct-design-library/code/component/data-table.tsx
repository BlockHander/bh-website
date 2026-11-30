"use client";
// Construct Design · data-table. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=data-table

/**
 * DATA TABLE
 *
 * A table that is also its own bar chart. Every row lies on a soft bar as
 * long as its share of the column you sorted by. Press another column and
 * the table re-ranks in front of you: the rows that climb are picked up,
 * cross over the ones that fall and land with a small bounce, top row first,
 * while every bar springs to its new length. Press the same column again and
 * the order flips. Sort by name and the bars fold away: it is a plain list.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <DataTable title="Customers" rows={[{ name: "Pellucid Health", seats: 48, mrr: 1920 }, …]} />
 *
 * Props
 *   title     the table's name (read by screen readers)        "Customers"
 *   rows      { name, seats, mrr }[]                           five customers
 *   currency  put before the money column                      "€"
 *   accent    the bar under whoever is first                   "#2563eb"
 *   autoplay  re-sorts itself, column by column, while idle    true
 *   sound     a soft shuffle when the rows trade places        true
 *   onSort    called with ("name" | "seats" | "mrr", "asc" | "desc")
 *
 * Idle: while nobody is touching it (and it is on screen) it sorts by the
 * next column every couple of seconds, silently, and stops the moment the
 * pointer arrives. `autoplay={false}` turns that off.
 *
 * Keyboard: the three headers are real buttons: Tab to one, Space or Enter
 * sorts by it, again flips the direction. `aria-sort` says which is on.
 * Reduced motion: the rows and bars change places at once.
 */

import { useEffect, useMemo, useRef, useState, type CSSProperties, type RefObject } from "react";

type Row = { name: string; seats: number; mrr: number };
type Key = "name" | "seats" | "mrr";
type Dir = "asc" | "desc";
type Props = {
  title?: string;
  rows?: Row[];
  currency?: string;
  accent?: string;
  autoplay?: boolean;
  sound?: boolean;
  onSort?: (key: Key, dir: Dir) => void;
};

const DEFAULT_ROWS: Row[] = [
  { name: "Pellucid Health", seats: 48, mrr: 1920 },
  { name: "Brightline Freight", seats: 64, mrr: 880 },
  { name: "Halden Studio", seats: 12, mrr: 1480 },
  { name: "Ortega & Vale", seats: 31, mrr: 360 },
  { name: "Northwind Labs", seats: 7, mrr: 640 },
];
const COLS: { key: Key; label: string }[] = [
  { key: "name", label: "Customer" },
  { key: "seats", label: "Seats" },
  { key: "mrr", label: "MRR" },
];
const NEXT: Record<Key, Key> = { mrr: "seats", seats: "name", name: "mrr" };
const natural = (k: Key): Dir => (k === "name" ? "asc" : "desc");

/* ── Sound ─────────────────────────────────────────────────────────────
   Two tiny synthesized taps, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
let audio: AudioContext | null = null;
function tap(f: number, at = 0, gain = 0.028) {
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
    const t = ac.currentTime + 0.004 + at / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, gain), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.034);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = "triangle";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.034);
    o.connect(env);
    o.start(t);
    o.stop(t + 0.06);
  } catch {
    /* sound is a nicety; never let it break the table */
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

const initials = (name: string) =>
  name
    .split(/[\s&]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w.charAt(0).toUpperCase())
    .join("");

export default function DataTable({
  title = "Customers",
  rows = DEFAULT_ROWS,
  currency = "€",
  accent = "#2563eb",
  autoplay = true,
  sound = true,
  onSort,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [sort, setSort] = useState<{ key: Key; dir: Dir }>({ key: "mrr", dir: "desc" });
  const [move, setMove] = useState<Record<number, "up" | "down">>({});
  const moveTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // pos[i] = the line row i sits on, for a given sort.
  const place = useMemo(
    () => (s: { key: Key; dir: Dir }) => {
      const order = rows
        .map((_, i) => i)
        .sort((a, b) => {
          const A = rows[a];
          const B = rows[b];
          if (!A || !B) return 0;
          const c = s.key === "name" ? A.name.localeCompare(B.name) : A[s.key] - B[s.key];
          return (s.dir === "asc" ? c : -c) || a - b;
        });
      const pos: number[] = [];
      order.forEach((row, line) => (pos[row] = line));
      return pos;
    },
    [rows],
  );
  const pos = useMemo(() => place(sort), [place, sort]);
  const max = useMemo(() => ({ seats: Math.max(1, ...rows.map((r) => r.seats)), mrr: Math.max(1, ...rows.map((r) => r.mrr)) }), [rows]);

  const sortRef = useRef(sort);
  sortRef.current = sort;
  const apply = (next: { key: Key; dir: Dir }, byUser: boolean) => {
    const before = place(sortRef.current);
    const after = place(next);
    const m: Record<number, "up" | "down"> = {};
    let moved = 0;
    after.forEach((line, i) => {
      const was = before[i] ?? line;
      if (line < was) m[i] = "up";
      else if (line > was) m[i] = "down";
      if (line !== was) moved++;
    });
    setMove(m);
    clearTimeout(moveTimer.current);
    // The climbing rows are put down again once they have landed.
    moveTimer.current = setTimeout(() => setMove({}), 520);
    setSort(next);
    if (byUser) {
      onSort?.(next.key, next.dir);
      if (sound && moved) {
        tap(next.dir === "desc" ? 760 : 620);
        tap(next.dir === "desc" ? 1020 : 480, 70, 0.022);
      }
    }
  };
  useEffect(() => () => clearTimeout(moveTimer.current), []);

  /* SELF-PLAY: while idle, sort by the next column, silently. Delete this
     effect (and `useIdle`) if you never want it to move by itself. */
  const idle = useIdle(root, autoplay);
  const applyRef = useRef(apply);
  applyRef.current = apply;
  useEffect(() => {
    if (!idle) return;
    const next = () => {
      const k = NEXT[sortRef.current.key];
      applyRef.current({ key: k, dir: natural(k) }, false);
    };
    const first = setTimeout(next, 600);
    const id = setInterval(next, 2300);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [idle]);

  /* a new accent is shown at once: sorted by name (no bars), it re-sorts by
     seats so the leader's bar is there (no onSort, no sound) */
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    if (sortRef.current.key === "name") applyRef.current({ key: "seats", dir: natural("seats") }, false);
  }, [accent]);

  const money = (n: number) => currency + n.toLocaleString("en-US");

  return (
    <div ref={root} className="dtb" style={{ "--dtb-accent": accent, "--dtb-n": rows.length } as CSSProperties}>
      <style>{css}</style>
      <div className="dtb-box" role="table" aria-label={title} aria-rowcount={rows.length + 1}>
        <div className="dtb-head" role="row">
          {COLS.map((c) => {
            const on = sort.key === c.key;
            return (
              <div key={c.key} role="columnheader" className="dtb-hc" aria-sort={on ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}>
                <button
                  type="button"
                  className="dtb-th"
                  data-on={on ? "" : undefined}
                  data-dir={on ? sort.dir : natural(c.key)}
                  onClick={() => apply({ key: c.key, dir: on ? (sort.dir === "asc" ? "desc" : "asc") : natural(c.key) }, true)}
                >
                  {c.label}
                  <svg viewBox="0 0 10 10" aria-hidden="true">
                    <path d="M5 1.5v7M2 5.6 5 8.6l3-3" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
        <div className="dtb-body" role="rowgroup">
          <div className="dtb-ranks" aria-hidden="true">
            {rows.map((_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          {rows.map((r, i) => {
            const line = pos[i] ?? i;
            const share = sort.key === "name" ? 0 : Math.max(0.2, r[sort.key] / max[sort.key]);
            return (
              <div
                key={i}
                role="row"
                aria-rowindex={line + 2}
                className="dtb-row"
                data-move={move[i]}
                data-first={line === 0 ? "" : undefined}
                style={{ "--dtb-i": line, "--dtb-w": share } as CSSProperties}
              >
                <div className="dtb-in">
                  <i className="dtb-bar" />
                  <span role="cell" className="dtb-name">
                    <b className="dtb-mono" aria-hidden="true">
                      {initials(r.name)}
                    </b>
                    <span>{r.name}</span>
                  </span>
                  <span role="cell" className="dtb-num" data-on={sort.key === "seats" ? "" : undefined}>
                    {r.seats}
                  </span>
                  <span role="cell" className="dtb-num" data-on={sort.key === "mrr" ? "" : undefined}>
                    {money(r.mrr)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const css = `
.dtb { width: 100%; display: grid; place-items: center; container-type: inline-size; font-family: inherit; color: #17181a; }
.dtb-box { width: clamp(300px, 84cqi, 540px); container-type: inline-size; --dtb-rh: clamp(42px, 12.4cqi, 60px); --dtb-rank: 7cqi; --dtb-cols: 1fr 16cqi 21cqi; }
.dtb-head { display: grid; grid-template-columns: var(--dtb-cols); padding: 0 3.4cqi 1.6cqi calc(var(--dtb-rank) + 3.4cqi); }
.dtb-hc { display: flex; }
.dtb-hc:not(:first-child) { justify-content: flex-end; }
.dtb-th {
  all: unset; box-sizing: border-box; display: inline-flex; align-items: center; gap: 5px; cursor: pointer;
  margin: 0 -8px; padding: 5px 8px; border-radius: 8px; font-size: clamp(12px, 3.5cqi, 14.5px); font-weight: 500; color: #8a8a88;
  transition: color 0.16s ease, background 0.16s ease, transform 0.2s cubic-bezier(0.3, 1.6, 0.5, 1); -webkit-tap-highlight-color: transparent;
}
.dtb-th:hover { color: #17181a; background: rgba(23, 24, 26, 0.05); }
.dtb-th:active { transform: scale(0.95); }
.dtb-th:focus-visible { outline: 2px solid #17181a; outline-offset: 1px; }
.dtb-th[data-on] { color: #17181a; }
.dtb-th svg { width: 10px; height: 10px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; opacity: 0; transform: scale(0.4) rotate(0deg); transition: transform 0.45s cubic-bezier(0.3, 1.7, 0.45, 1), opacity 0.15s ease; }
.dtb-th[data-on] svg { opacity: 1; transform: scale(1) rotate(0deg); }
.dtb-th[data-on][data-dir="asc"] svg { transform: scale(1) rotate(180deg); }
.dtb-body { position: relative; height: calc(var(--dtb-n) * var(--dtb-rh)); }
.dtb-ranks { position: absolute; inset: 0 auto 0 0; width: var(--dtb-rank); display: grid; grid-auto-rows: var(--dtb-rh); align-items: center; font-size: clamp(11px, 3.2cqi, 13.5px); color: #a4a4a2; font-variant-numeric: tabular-nums; }
.dtb-row {
  position: absolute; left: var(--dtb-rank); right: 0; top: 0; height: var(--dtb-rh); z-index: 1;
  transform: translateY(calc(var(--dtb-i) * var(--dtb-rh)));
  transition: transform 0.66s cubic-bezier(0.32, 1.42, 0.48, 1); transition-delay: calc(var(--dtb-i) * 45ms);
}
.dtb-row[data-move="up"] { z-index: 3; }
.dtb-row[data-move="down"] { z-index: 0; }
.dtb-in {
  position: absolute; inset: 2.5px 0; display: grid; grid-template-columns: var(--dtb-cols); align-items: center; padding: 0 3.4cqi;
  border-radius: clamp(11px, 3.4cqi, 16px); background: rgba(255, 255, 255, 0); box-shadow: 0 0 0 0 rgba(0, 0, 0, 0);
  transition: transform 0.5s cubic-bezier(0.3, 1.5, 0.5, 1), background 0.3s ease, box-shadow 0.3s ease;
}
.dtb-row[data-move="up"] .dtb-in { transform: scale(1.03); background: #fff; box-shadow: 0 12px 26px -12px rgba(0, 0, 0, 0.28), 0 0 0 1px rgba(0, 0, 0, 0.05); transition-duration: 0.16s; }
.dtb-row[data-move="down"] .dtb-in { transform: scale(0.975); transition-duration: 0.16s; }
.dtb-bar {
  position: absolute; inset: 0 auto 0 0; width: calc(var(--dtb-w) * 100%); border-radius: inherit; background: rgba(23, 24, 26, 0.06);
  transition: width 0.8s cubic-bezier(0.3, 1.45, 0.45, 1), background 0.3s ease; transition-delay: calc(var(--dtb-i) * 45ms + 60ms), 0s;
}
.dtb-row[data-first] .dtb-bar { background: color-mix(in srgb, var(--dtb-accent) 17%, transparent); }
.dtb-name { position: relative; display: flex; align-items: center; gap: 2.8cqi; min-width: 0; font-size: clamp(14px, 4.1cqi, 18px); font-weight: 500; letter-spacing: -0.012em; }
.dtb-name > span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.dtb-mono { flex: none; display: grid; place-items: center; width: 7.6cqi; height: 7.6cqi; max-width: 34px; max-height: 34px; min-width: 26px; min-height: 26px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.07); font-size: clamp(9.5px, 2.7cqi, 12px); font-weight: 500; letter-spacing: 0.02em; color: #5d5d5b; }
.dtb-num { position: relative; text-align: right; font-size: clamp(13px, 3.8cqi, 16.5px); font-weight: 400; color: #8a8a88; font-variant-numeric: tabular-nums; transition: color 0.2s ease; }
.dtb-num[data-on] { color: #17181a; font-weight: 500; }
@media (prefers-reduced-motion: reduce) {
  .dtb-row, .dtb-in, .dtb-bar, .dtb-th, .dtb-th svg { transition: none; }
}
`;
