"use client";
// Construct Design · task-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=task-stack

/**
 * TASK STACK
 *
 * A dark checklist card with two ghost cards peeking above it, each a little smaller and paler. The front
 * card has a title, a counter pill ("2/5") and five tasks, each with a small note under it ("Canal St · 3 can
 * cover") and a round check on the right, plus a thin progress line along the bottom.
 *
 * Tick a task: the check fills with the accent on a spring, a line strikes through the task, the counter
 * rolls up and the progress line grows. When the last one is done the counter lights, the card holds a beat
 * and flies to the back, and the next ghost comes forward with its own list. Left alone it works through
 * the lists by itself. Up to 360px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <TaskStack onToggle={(list, item, done) => save(list, item, done)} onComplete={(list) => console.log(list)} />
 *   <TaskStack theme="light" accent="#2f6fe4" start={0} lists={[{ title: "Launch", items: [{ title: "Ship it" }] }]} />
 *
 * Props
 *   lists       the cards, each { title, items: [{ title, note? }] }         three sample rota lists, five tasks each
 *   accent      the tick, the counter and the progress line                  "#e4472b"
 *   theme       "dark" card on a light ground, or a cream "light" card       "dark"
 *   start       how many items start ticked on each card                     1
 *   autoplay    ticks through the lists by itself while nobody touches it    true
 *   sound       a soft tick on each check (only after a first click)         true
 *   onToggle    called with the list index, the                              none
 *               item index and its new state
 *   onComplete  called with the list index when its card flies back          none
 *
 * Keys: every task is a checkbox button; Tab moves through them, Enter or Space ticks. Reduced motion: no
 * autoplay, checks and cards change without springing or flying.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

/* feel, tuned by hand */
const TICK_MS = 1100; // autoplay: one tick
const DONE_HOLD_MS = 1300; // the finished card holds before it flies back
const PAUSE_MS = 6000; // any input pauses the autoplay this long

export type TaskList = { title: string; items: { title: string; note?: string }[] };
export type TaskStackProps = {
  lists?: TaskList[];
  /** The tick, the counter and the progress line. */
  accent?: string;
  /** A dark card on a light ground, or a cream card. */
  theme?: "dark" | "light";
  /** How many items start ticked on each card. */
  start?: number;
  autoplay?: boolean;
  sound?: boolean;
  onToggle?: (list: number, item: number, done: boolean) => void;
  onComplete?: (list: number) => void;
};

const LISTS: TaskList[] = [
  {
    title: "Before Friday service",
    items: [
      { title: "Post the 7pm pass shift", note: "Canal St · 3 can cover" },
      { title: "Approve Marco's swap with Jun", note: "Market Hall · Sat lunch" },
      { title: "Add a runner for the private 40", note: "Harbour · 8pm" },
      { title: "Confirm two closers", note: "Old Town · till 1am" },
      { title: "Send tomorrow's rota", note: "All venues · by 6pm" },
    ],
  },
  {
    title: "Saturday brunch",
    items: [
      { title: "Open two brunch slots", note: "Canal St · 10am" },
      { title: "Call in a second barista", note: "Market Hall · 9am" },
      { title: "Move Kofi to the floor", note: "Harbour · 11am" },
      { title: "Read out the allergen notes", note: "All venues · 9:45am" },
      { title: "Lock the brunch rota", note: "All venues · by 8pm" },
    ],
  },
  {
    title: "Sunday close",
    items: [
      { title: "Split the week's tips", note: "By hours worked" },
      { title: "Approve 14 timesheets", note: "Payroll · Monday" },
      { title: "Ask Leah about the late finish", note: "Old Town · 1:20am" },
      { title: "Publish next week's rota", note: "212 people" },
      { title: "Thank the Harbour team", note: "Best week this year" },
    ],
  },
];

const fresh = (n: number, start: number) => Array.from({ length: n }, (_, i) => i < start);

export default function TaskStack({ lists = LISTS, accent = "#e4472b", theme = "dark", start = 1, autoplay = true, sound = true, onToggle, onComplete }: TaskStackProps) {
  const L = Math.max(1, lists.length);
  const [cyc, setCyc] = useState(0);
  const cur = ((cyc % L) + L) % L;
  const [done, setDone] = useState<boolean[]>(() => fresh(lists[0]?.items.length ?? 0, start));
  const rootRef = useRef<HTMLDivElement>(null);
  const held = useRef(-1e9);
  const live = useRef({ done, cyc, lists, sound, onComplete, start });
  live.current = { done, cyc, lists, sound, onComplete, start };
  const audio = useRef<AudioContext | null>(null);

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
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  }, []);
  useEffect(() => () => void audio.current?.close(), []);

  const next = useCallback(() => {
    const { cyc: c, lists: ls, start: s, onComplete: done } = live.current;
    done?.(((c % ls.length) + ls.length) % ls.length);
    const n = c + 1;
    setCyc(n);
    setDone(fresh(ls[((n % ls.length) + ls.length) % ls.length]?.items.length ?? 0, s));
  }, []);

  /* autoplay: tick, tick, hold the finished card, fly it back; only on screen, never while hidden */
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let vis = false;
    let timer = 0;
    let dead = false;
    const io = new IntersectionObserver(([e]) => (vis = e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    const step = () => {
      if (dead) return;
      if (!vis || document.hidden || performance.now() - held.current < PAUSE_MS) {
        timer = window.setTimeout(step, 400);
        return;
      }
      const d = live.current.done;
      const i = d.indexOf(false);
      if (i < 0) {
        next();
        timer = window.setTimeout(step, TICK_MS + 300);
        return;
      }
      setDone(d.map((x, j) => x || j === i));
      timer = window.setTimeout(step, d.filter((x) => !x).length === 1 ? DONE_HOLD_MS : TICK_MS);
    };
    timer = window.setTimeout(step, 900);
    return () => {
      dead = true;
      window.clearTimeout(timer);
      io.disconnect();
    };
  }, [autoplay, next]);

  // when a person ticks the last item, the card holds a beat and flies back by itself
  const flyTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(flyTimer.current), []);
  const toggle = (i: number) => {
    held.current = performance.now();
    const on = !done[i];
    const nd = done.map((x, j) => (j === i ? on : x));
    setDone(nd);
    onToggle?.(cur, i, on);
    blip(on ? 1200 + nd.filter(Boolean).length * 120 : 800);
    window.clearTimeout(flyTimer.current);
    if (nd.every(Boolean)) flyTimer.current = window.setTimeout(next, DONE_HOLD_MS);
  };

  const n = done.length;
  const k = done.filter(Boolean).length;
  const all = k === n && n > 0;
  return (
    <div ref={rootRef} className={`tks-root tks-${theme}`} style={{ "--tks-hot": accent } as CSSProperties}>
      <style>{CSS}</style>
      <div className="tks-stack">
        {[cyc - 1, cyc, cyc + 1, cyc + 2].map((key) => {
          const slot = key - cyc;
          const li = ((key % L) + L) % L;
          const list = lists[li];
          if (!list) return null;
          const front = slot === 0;
          return (
            <section key={key} className={`tks-card s${slot < 0 ? "x" : slot}${front && all ? " all" : ""}`} aria-hidden={!front} aria-label={front ? list.title : undefined}>
              <header className="tks-h">
                <b>{list.title}</b>
                <span className="tks-n" aria-live={front ? "polite" : undefined}>
                  <span key={front ? k : -1} className="tks-k">
                    {front ? k : slot < 0 ? list.items.length : Math.min(start, list.items.length)}
                  </span>
                  /{list.items.length}
                </span>
              </header>
              <ul>
                {list.items.map((it, i) => {
                  const on = front ? !!done[i] : slot < 0;
                  return (
                    <li key={i}>
                      <button type="button" role="checkbox" aria-checked={on} tabIndex={front ? 0 : -1} className={on ? "on" : undefined} onClick={() => front && toggle(i)}>
                        <span className="tks-t">
                          <b>
                            {it.title}
                            <i aria-hidden="true" />
                          </b>
                          {it.note && <small>{it.note}</small>}
                        </span>
                        <span className="tks-ck" aria-hidden="true">
                          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4.4 8.4 6.9 10.8l4.7-5.4" />
                          </svg>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <span className="tks-bar" aria-hidden="true">
                <i style={{ transform: `scaleX(${front && n ? k / n : 0})` }} />
              </span>
            </section>
          );
        })}
      </div>
    </div>
  );
}

const CSS = `
.tks-root{--tks-card:#171615;--tks-tx:#f4f1ec;--tks-tx2:#8b8682;--tks-ckb:#34312f;--tks-ckc:#6b6662;--tks-lift:#fff;--tks-g1:.2;--tks-g2:.36;
  position:relative;container-type:inline-size;width:min(calc(100% - 48px),360px);font-family:ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;font-size:13px;line-height:1.25;
  -webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}
.tks-light{--tks-card:#fbf8f3;--tks-tx:#1a1918;--tks-tx2:#857f79;--tks-ckb:#ebe6df;--tks-ckc:#b7b0a8;--tks-lift:#5b4f45;--tks-g1:.1;--tks-g2:.2}
.tks-root *,.tks-root *::before,.tks-root *::after{box-sizing:border-box}
.tks-root button{font:inherit;color:inherit;border:0;background:none;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;text-align:left}
.tks-root ul{list-style:none;margin:0;padding:0}
.tks-stack{position:relative;height:280px}
.tks-card{position:absolute;left:0;right:0;top:0;height:254px;padding:15px 16px 0;border-radius:20px;background:var(--tks-card);color:var(--tks-tx);overflow:hidden;
  transform-origin:50% 0;box-shadow:0 18px 34px -20px rgba(20,16,12,.55);transition:transform .8s cubic-bezier(.3,1.2,.4,1),opacity .45s}
.tks-card::after{content:"";position:absolute;inset:0;border-radius:inherit;background:var(--tks-lift);opacity:0;transition:opacity .5s;pointer-events:none}
.tks-card.s0{transform:translateY(26px);z-index:3}
.tks-card.s1{transform:translateY(13px) scale(.93);z-index:2}
.tks-card.s1::after{opacity:var(--tks-g1)}
.tks-card.s2{transform:scale(.86);z-index:1;animation:tks-in .7s cubic-bezier(.2,.8,.2,1) both}
.tks-card.s2::after{opacity:var(--tks-g2)}
.tks-card.sx{transform:translateY(-14px) scale(.78) rotate(-2deg);opacity:0;z-index:0;pointer-events:none}
.tks-card>*{opacity:0;transition:opacity .3s}
.tks-card.s0>*{opacity:1;transition-delay:.2s}
@keyframes tks-in{from{opacity:0}}
.tks-h{display:flex;align-items:center;justify-content:space-between;height:26px}
.tks-h b{font-size:16px;font-weight:400;letter-spacing:-.025em}
.tks-n{display:inline-flex;align-items:center;height:20px;padding:0 9px;border-radius:12px;background:color-mix(in oklab,var(--tks-hot) 78%,#000);color:#fff;font-size:11px;font-weight:600;font-variant-numeric:tabular-nums;transition:background-color .3s}
.tks-card.all .tks-n{background:var(--tks-hot)}
.tks-k{display:inline-block;animation:tks-roll .45s cubic-bezier(.3,1.5,.45,1)}
@keyframes tks-roll{from{transform:translateY(-70%);opacity:0}}
.tks-card ul{margin-top:8px}
.tks-card li button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;height:37px;border-radius:9px}
.tks-card li button:focus-visible{outline:2px solid var(--tks-hot);outline-offset:1px}
.tks-t{display:grid;gap:2px;min-width:0}
.tks-t b{position:relative;justify-self:start;max-width:100%;font-size:12.5px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:opacity .3s}
.tks-t b i{position:absolute;left:0;right:0;top:55%;height:1.5px;background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .45s cubic-bezier(.2,.8,.2,1)}
.tks-t small{font-size:10.5px;color:var(--tks-tx2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tks-card li .on .tks-t b{opacity:.55}
.tks-card li .on .tks-t b i{transform:scaleX(1)}
.tks-ck{flex:none;position:relative;width:21px;height:21px;border-radius:50%;display:grid;place-items:center;background:var(--tks-ckb);color:var(--tks-ckc);transition:transform .2s}
.tks-ck::before{content:"";position:absolute;inset:0;border-radius:50%;background:var(--tks-hot);transform:scale(0);transition:transform .5s cubic-bezier(.3,1.7,.45,1)}
.tks-ck svg{position:relative;width:13px;height:13px;transition:color .2s}
.tks-card li .on .tks-ck::before{transform:scale(1)}
.tks-card li .on .tks-ck{color:#fff}
.tks-card li button:hover .tks-ck{transform:scale(1.1)}
.tks-card li button:active .tks-ck{transform:scale(.88)}
.tks-bar{position:absolute;left:16px;right:16px;bottom:10px;height:2px;border-radius:2px;background:color-mix(in oklab,var(--tks-tx) 10%,transparent);overflow:hidden}
.tks-bar i{display:block;height:100%;background:var(--tks-hot);transform-origin:0 50%;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
@media (prefers-reduced-motion:reduce){.tks-card,.tks-card>*,.tks-card::after,.tks-ck,.tks-ck::before,.tks-t b i,.tks-bar i{transition:none}.tks-card.s2,.tks-k{animation:none}}
`;
