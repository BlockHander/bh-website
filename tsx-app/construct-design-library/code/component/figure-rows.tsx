"use client";
// Construct Design · figure-rows. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=figure-rows

/**
 * FIGURE ROWS
 *
 * The numbers a company is proud of, set like a title page: three rows
 * divided by hairlines, each a large light serif figure on the left (the
 * middle one in italic) with a short label and one sentence beside it. When
 * the block comes into view the figures count up from zero, one row after
 * the other, a line of light draws along each hairline and a soft glow sits
 * behind each number as it lands. Press a row and it counts again.
 *
 *   <FigureRows />
 *   <FigureRows accent="#1f5eff" rows={[{ value: 12, suffix: "k", label: "Members", line: "…" }]} />
 *
 * Props
 *   rows      value, pad (leading zeros), suffix, label, line        three
 *   accent    the colour of the suffix and of the light              "#ff5a45"
 *   duration  how long one figure takes to count, in ms              1500
 *   replay    counts again by itself every few seconds while in view true
 *   sound     a tiny tick when a figure lands after you pressed it   true
 *
 * Colour: the text takes `color` from where you put it (it is drawn here on
 * near black); only the accent is its own.
 * Type: the figures are set in Newsreader (loaded from Google Fonts in the
 * CSS); without it they fall back to Georgia and keep their size.
 * Size: 392px wide by default, about 258px tall with three rows; it scales
 * down with its box.
 * Keyboard: each row is a button; Enter or Space counts it again.
 * Reduced motion: the final numbers, no counting.
 */

import { useEffect, useRef, type CSSProperties } from "react";

type Row = { value: number; pad?: number; suffix?: string; label: string; line: string };
type Props = { rows?: Row[]; accent?: string; duration?: number; replay?: boolean; sound?: boolean };

const ROWS: Row[] = [
  { value: 9, pad: 2, suffix: "+", label: "Years at the table", line: "Long enough to know which shortcuts are real." },
  { value: 140, suffix: "+", label: "Things shipped", line: "Brands, sites, apps and films, first version to platform." },
  { value: 23, label: "Different trades", line: "What we learn in one we carry into the next." },
];
const fmt = (n: number, w = 0) => String(n).padStart(w, "0");
const eo = (x: number) => 1 - Math.pow(1 - x, 3);

export default function FigureRows({ rows = ROWS, accent = "#ff5a45", duration = 1500, replay = true, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const again = useRef<(i: number) => void>(() => {});
  const live = useRef({ rows, duration, replay, sound });
  live.current = { rows, duration, replay, sound };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nums = () => el.querySelectorAll<HTMLElement>(".fgr-n");
    const rowsEl = () => el.querySelectorAll<HTMLElement>(".fgr-row");
    let ac: AudioContext | null = null;
    const tick = () => {
      if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ac = ac || new AC();
        const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(980, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.04, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* no sound is fine */
      }
    };
    /* each row: when it started counting (ms), whether a press started it */
    const start: number[] = [], pressed: boolean[] = [], landed: boolean[] = [];
    let raf = 0, seen = false, lastRun = 0;
    const run = (now: number) => {
      lastRun = now;
      live.current.rows.forEach((_, i) => { start[i] = now + 120 + i * 220; pressed[i] = false; landed[i] = false; });
      rowsEl().forEach((r) => { r.classList.remove("fgr-in"); void r.offsetWidth; });
      kick();
    };
    const frame = (now: number) => {
      raf = 0;
      const L = live.current;
      let busy = false;
      nums().forEach((n, i) => {
        const row = L.rows[i];
        if (!row) return;
        const t0 = start[i];
        const k = reduced.matches || t0 === undefined ? 1 : Math.max(0, Math.min(1, Math.max(0, (now - t0) / Math.max(200, L.duration))));
        const txt = fmt(Math.round(row.value * eo(k)), row.pad || 0);
        if (n.textContent !== txt) n.textContent = txt;
        const r = rowsEl()[i];
        if (r && t0 !== undefined && now >= t0 - 100) r.classList.add("fgr-in");
        if (k >= 1 && !landed[i]) { landed[i] = true; r?.classList.add("fgr-done"); if (pressed[i]) tick(); }
        if (k < 1) { busy = true; r?.classList.remove("fgr-done"); }
      });
      /* by itself again, every few seconds */
      if (!busy && L.replay && seen && !reduced.matches && now - lastRun > Math.max(200, L.duration) + 5200) { run(now); return; }
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (reduced.matches) {
        rowsEl().forEach((r) => r.classList.add("fgr-in", "fgr-done"));
        nums().forEach((n, i) => { const row = live.current.rows[i]; if (row) n.textContent = fmt(row.value, row.pad || 0); });
        return;
      }
      if (!raf && seen && !document.hidden) raf = requestAnimationFrame(frame);
    };
    again.current = (i: number) => {
      if (reduced.matches) return;
      const now = performance.now();
      start[i] = now;
      pressed[i] = true;
      landed[i] = false;
      lastRun = now;
      const r = rowsEl()[i];
      if (r) { r.classList.remove("fgr-in", "fgr-done"); void r.offsetWidth; }
      kick();
    };
    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([e]) => {
            const was = seen;
            seen = e.isIntersecting;
            if (seen && !was) run(performance.now());
          }, { threshold: 0.3 })
        : null;
    if (io) io.observe(el);
    else { seen = true; run(performance.now()); }
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    if (reduced.matches) kick();
    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
      ac?.close().catch(() => {});
    };
  }, []);

  return (
    <div ref={root} className="fgr-root" style={{ "--fgr-accent": accent } as CSSProperties}>
      <style>{css}</style>
      {rows.map((r, i) => (
        <button type="button" key={i} className="fgr-row fgr-in fgr-done" onClick={() => again.current(i)} aria-label={`${fmt(r.value, r.pad || 0)}${r.suffix || ""} ${r.label}. ${r.line}`}>
          <span className="fgr-v" aria-hidden="true">
            <span className="fgr-n">{fmt(r.value, r.pad || 0)}</span>
            {r.suffix ? <i>{r.suffix}</i> : null}
          </span>
          <span className="fgr-txt" aria-hidden="true">
            <b>{r.label}</b>
            <span>{r.line}</span>
          </span>
        </button>
      ))}
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300;1,6..72,300&display=swap");
.fgr-root{container-type:inline-size;width:min(392px,100%);font-family:inherit;font-size:14px;line-height:1.2;font-weight:400;text-align:left;-webkit-font-smoothing:antialiased}
.fgr-root,.fgr-root *,.fgr-root *::before,.fgr-root *::after{box-sizing:border-box}
.fgr-row{position:relative;display:grid;grid-template-columns:42cqi 1fr;column-gap:5cqi;align-items:center;width:100%;margin:0;padding:4.2cqi 0;border:0;border-radius:0;background:none;color:inherit;font:inherit;line-height:1.2;text-align:left;appearance:none;-webkit-appearance:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.fgr-row::before{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:currentColor;opacity:.12}
.fgr-row:first-of-type::before{display:none}
/* a line of light draws along the hairline as the row begins */
.fgr-row::after{content:"";position:absolute;left:0;right:0;top:0;height:1px;background:linear-gradient(90deg,transparent,var(--fgr-accent) 35%,#fff 50%,var(--fgr-accent) 65%,transparent);transform:scaleX(0);opacity:0}
.fgr-row:first-of-type::after{display:none}
.fgr-row.fgr-in::after{animation:fgr-line 1.5s cubic-bezier(.2,.7,.2,1) both}
@keyframes fgr-line{0%{transform:scaleX(0);opacity:0}30%{opacity:1}100%{transform:scaleX(1);opacity:0}}
.fgr-row:focus-visible{outline:2px solid var(--fgr-accent);outline-offset:2px;border-radius:4px}
.fgr-v{position:relative;justify-self:end;display:block;font-family:"Newsreader",Georgia,"Times New Roman",serif;font-weight:300;font-size:15.4cqi;line-height:.86;letter-spacing:-.045em;font-variation-settings:"opsz" 72;font-variant-numeric:tabular-nums lining-nums;white-space:nowrap;
  transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.fgr-row:nth-of-type(2) .fgr-v{font-style:italic}
.fgr-row:active .fgr-v{transform:scale(.97);transition-duration:.1s}
.fgr-v::before{content:"";position:absolute;left:50%;top:50%;width:150%;height:150%;translate:-50% -50%;border-radius:50%;background:radial-gradient(closest-side,var(--fgr-accent),transparent);opacity:0;pointer-events:none;transition:opacity 1.4s ease}
.fgr-row.fgr-done .fgr-v::before{opacity:.2}
.fgr-n{position:relative}
.fgr-v i{position:relative;font-style:normal;margin-left:.05em;color:var(--fgr-accent)}
.fgr-txt{display:block;opacity:0;transform:translate3d(0,1.6cqi,0);transition:opacity .7s ease .15s,transform .8s cubic-bezier(.2,.7,.2,1) .15s}
.fgr-row.fgr-in .fgr-txt{opacity:1;transform:none}
.fgr-txt b{display:block;font-size:max(12px,3.45cqi);line-height:1.2;font-weight:500;letter-spacing:-.01em}
.fgr-txt span{display:block;margin-top:1.1cqi;font-size:max(10.5px,2.85cqi);line-height:1.4;opacity:.52}
@media (prefers-reduced-motion:reduce){
  .fgr-row.fgr-in::after{animation:none}
  .fgr-v,.fgr-v::before,.fgr-txt{transition:none}
}
`;
