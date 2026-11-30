"use client";
// Construct Design · notch-stats. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=notch-stats

/**
 * NOTCH STATS
 *
 * Stat cards cut like punched tickets: white, the two top corners chamfered,
 * a small notch bitten out of each side. A mono label with a red mark, one
 * big figure, a hairline, a two-line note and a pale glyph. They sit at
 * staggered heights. When they come on screen the figures count up, one
 * card after the other; point at a card and it lifts and counts again, its
 * glyph turning; press it and it counts with a tick. Left alone, they take
 * turns counting every few seconds.
 *
 * One file, React only. The typeface is inherited; the labels are mono.
 *
 *   <NotchStats />
 *   <NotchStats cut={22} accent="#2b6cff" items={[{ label: "Uptime", value: 99.98, suffix: "%", decimals: 2, note: "Last 90 days" }]} />
 *
 * Props
 *   items     the cards: label, value, prefix, suffix, decimals, note ("\n" breaks it)   two cards
 *   cut       the size of the corner cut, px                                               15
 *   accent    the colour of the marks                                                      "#d83a16"
 *   autoplay  the cards count again by themselves, in turn                                 true
 *   sound     a tiny tick when a card is pressed                                           true
 *   onSelect  called with the index of the card that was pressed
 *
 * Keyboard: each card is a button; Enter or Space counts it again.
 * Reduced motion: the figures stand at their values; nothing counts or lifts.
 */

import { useEffect, useRef, type CSSProperties } from "react";

type Item = { label: string; value: number; prefix?: string; suffix?: string; decimals?: number; note?: string };
type Props = {
  items?: Item[];
  cut?: number;
  accent?: string;
  autoplay?: boolean;
  sound?: boolean;
  onSelect?: (index: number) => void;
};

const ITEMS: Item[] = [
  { label: "Clients who return", value: 94, suffix: "%", note: "A second project,\nthen a third" },
  { label: "Median lift", value: 38, prefix: "+", suffix: "%", note: "In sign-ups after\na relaunch" },
];
// A count that starts a hair below zero must not read "-0" (a "+" before it made "+-0%" for a frame).
const fmt = (it: Item, v: number) => {
  const d = it.decimals ?? 0;
  const n = Math.abs(v) < 0.5 / 10 ** d ? 0 : v;
  return `${it.prefix ?? ""}${n.toFixed(d)}${it.suffix ?? ""}`;
};

const Glyph = ({ k }: { k: number }) => (
  <svg className="nch-glyph" viewBox="0 0 28 28" aria-hidden>
    {k % 4 === 0 ? <path d="M3 5l22 3-13 15-2-9z M10 14l15-6" /> : k % 4 === 1 ? <path d="M3 10h6V4h10v6h6v8h-6v6H9v-6H3z" /> : k % 4 === 2 ? <path d="M14 2v24M2 14h24M5.5 5.5l17 17M22.5 5.5l-17 17" /> : <path d="M14 3l3 6 6-2-2 6 5 4-6 2 1 6-6-3-4 5-2-6-6 0 3-5-5-4 6-2-1-6 6 2z" />}
  </svg>
);

export default function NotchStats({ items = ITEMS, cut = 15, accent = "#d83a16", autoplay = true, sound = true, onSelect }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const live = useRef({ items, autoplay, sound });
  live.current = { items, autoplay, sound };
  const count = useRef<(i: number) => void>(() => {});
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dead = false, seen = false, touched = -1e9, turn = 0, timer = 0;
    const runs = new Map<number, number>();
    /* one card counts from zero to its value, easing out, and its glyph makes a turn */
    count.current = (i: number) => {
      const it = live.current.items[i], card = el.querySelectorAll<HTMLElement>(".nch-card")[i];
      const out = card?.querySelector<HTMLElement>(".nch-n");
      if (!it || !card || !out || reduced.matches) return;
      cancelAnimationFrame(runs.get(i) ?? 0);
      card.removeAttribute("data-go");
      void card.offsetWidth;
      card.setAttribute("data-go", "");
      const t0 = performance.now();
      const step = (now: number) => {
        if (dead) return;
        // a frame's own time can be a little before t0: without the floor the count dipped below zero ("-1%")
        const t = Math.min(1, Math.max(0, (now - t0) / 1200));
        out.textContent = fmt(it, it.value * (1 - Math.pow(1 - t, 3)));
        if (t < 1) runs.set(i, requestAnimationFrame(step));
        else out.textContent = fmt(it, it.value);
      };
      runs.set(i, requestAnimationFrame(step));
    };
    const idle = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (dead) return;
        if (seen && !document.hidden && live.current.autoplay && performance.now() - touched > 5000) {
          count.current(turn % live.current.items.length);
          turn++;
        }
        idle();
      }, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      const first = !seen && e.isIntersecting;
      seen = e.isIntersecting;
      if (first) live.current.items.forEach((_, i) => window.setTimeout(() => !dead && count.current(i), 140 * i));
    }, { threshold: 0.3 });
    io.observe(el);
    const touch = () => { touched = performance.now(); };
    el.addEventListener("pointerdown", touch); el.addEventListener("pointermove", touch); el.addEventListener("keydown", touch);
    idle();
    return () => {
      dead = true;
      io.disconnect();
      window.clearTimeout(timer);
      runs.forEach((r) => cancelAnimationFrame(r));
      el.removeEventListener("pointerdown", touch); el.removeEventListener("pointermove", touch); el.removeEventListener("keydown", touch);
    };
  }, []);

  /* a new accent after it opened: the cards count once more, their marks blinking and glyphs turning in it (no tick) */
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ts = live.current.items.map((_, i) => window.setTimeout(() => count.current(i), 120 * i));
    el.setAttribute("data-lit", "");
    ts.push(window.setTimeout(() => el.removeAttribute("data-lit"), 1600));
    return () => { ts.forEach(window.clearTimeout); el.removeAttribute("data-lit"); };
  }, [accent]);

  const tick = () => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ac = (audio.current ??= new AC());
      if (ac.state === "suspended") void ac.resume();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
      o.type = "square"; o.frequency.setValueAtTime(1250, t);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.03, t + 0.003); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.05);
    } catch { /* no sound is fine */ }
  };

  return (
    <div ref={root} className="nch-root" style={{ "--nch-cut": `${cut}px`, "--nch-red": accent } as CSSProperties}>
      <style>{css}</style>
      {items.map((it, i) => (
        <button key={it.label} type="button" className="nch-card" onPointerEnter={(e) => e.pointerType === "mouse" && count.current(i)} onClick={() => { tick(); count.current(i); onSelect?.(i); }}>
          <span className="nch-face">
            <span className="nch-l"><i aria-hidden />{it.label}</span>
            <span className="nch-n">{fmt(it, it.value)}</span>
            <span className="nch-f">
              <span>{(it.note ?? "").split("\n").map((l, k) => <span key={k}>{l}</span>)}</span>
              <Glyph k={i} />
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

const css = `
.nch-root,.nch-root *,.nch-root *::before,.nch-root *::after{box-sizing:border-box}
.nch-root svg{display:block;max-width:none}
.nch-root{display:flex;align-items:flex-start;gap:10px;font-family:inherit;font-size:14px;line-height:1.2;color:#0b0c10}
.nch-card{position:relative;display:block;width:182px;height:206px;margin:0;padding:0;border:0;border-radius:0;background:none;font:inherit;letter-spacing:normal;text-transform:none;color:inherit;text-align:left;appearance:none;-webkit-appearance:none;cursor:pointer;-webkit-tap-highlight-color:transparent;
  filter:drop-shadow(0 1px 0 rgba(11,12,16,.05)) drop-shadow(0 14px 18px rgba(11,12,16,.06));transition:transform .45s cubic-bezier(.3,1.4,.5,1),filter .3s}
.nch-card:nth-of-type(even){margin-top:46px}
.nch-card:hover{transform:translateY(-6px);filter:drop-shadow(0 1px 0 rgba(11,12,16,.05)) drop-shadow(0 22px 22px rgba(11,12,16,.1))}
.nch-card:active{transform:translateY(-2px) scale(.985)}
.nch-card:focus-visible{outline:none}
.nch-card:focus-visible .nch-face{box-shadow:inset 0 0 0 2px var(--nch-red)}
.nch-face{position:absolute;inset:0;display:flex;flex-direction:column;padding:15px 16px 15px;background:#fff;
  clip-path:polygon(var(--nch-cut) 0,calc(100% - var(--nch-cut)) 0,100% var(--nch-cut),100% calc(58% - 6px),calc(100% - 6px) 58%,100% calc(58% + 6px),100% 100%,0 100%,0 calc(58% + 6px),6px 58%,0 calc(58% - 6px),0 var(--nch-cut))}
.nch-l{display:flex;align-items:center;gap:9px;padding-left:calc(var(--nch-cut) - 6px);font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:10.5px;line-height:1.3;letter-spacing:.04em;text-transform:uppercase;color:#3c3c3c;white-space:nowrap}
.nch-l i{flex:none;display:block;width:9px;height:9px;border:2.5px solid var(--nch-red)}
.nch-n{margin-top:auto;font-weight:700;font-size:46px;letter-spacing:-.045em;line-height:1;font-variant-numeric:tabular-nums}
.nch-f{margin-top:18px;padding-top:12px;border-top:1px solid rgba(11,12,16,.12);display:flex;justify-content:space-between;align-items:flex-end;font-family:ui-monospace,"SF Mono",Menlo,monospace;font-size:10px;line-height:1.45;color:#6a6a6a}
.nch-f>span{display:grid}
.nch-glyph{width:26px;height:26px;fill:none;stroke:#cfcfcf;stroke-width:1.6;stroke-linejoin:round;transition:stroke .3s}
.nch-card:hover .nch-glyph,.nch-root[data-lit] .nch-glyph{stroke:var(--nch-red)}
.nch-card[data-go] .nch-glyph{animation:nch-spin 1.2s cubic-bezier(.2,.8,.2,1)}
.nch-card[data-go] .nch-l i{animation:nch-blink 1.2s steps(1)}
@keyframes nch-spin{from{transform:rotate(-120deg)}to{transform:none}}
@keyframes nch-blink{0%,40%{background:var(--nch-red)}20%,60%,100%{background:transparent}}
@media (prefers-reduced-motion:reduce){.nch-card,.nch-glyph{transition:none}.nch-card:hover{transform:none}.nch-card[data-go] .nch-glyph,.nch-card[data-go] .nch-l i{animation:none}}
`;
