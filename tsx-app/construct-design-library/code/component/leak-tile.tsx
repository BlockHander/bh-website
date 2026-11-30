"use client";
// Construct Design · leak-tile. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=leak-tile

/**
 * LEAK TILE
 *
 * A home-screen tile for what comes next: a deep slab of colour with a light
 * leak in its corner, a big thin time, and a timeline of fine ticks running
 * along its foot. The leak is a real second light: it drifts by itself and
 * comes to the pointer when you move over the tile. Press it and the
 * timeline runs on to the event after: the time rolls digit by digit, the
 * countdown under it changes.
 *
 *   <LeakTile />
 *   <LeakTile tone="violet" events={[{ name: "Flight to Lisbon", time: "14:05", away: "in 3 h 10" }]} />
 *
 * Props
 *   title    the tile's name, top left                         "Agenda"
 *   events   what comes next, in order: { name, time, away }   three meetings
 *   tone     "blue" | "violet" | "teal"                        "blue"
 *   pace     how often it moves on by itself; 0 = never        1
 *   sound    a soft tick on a press                            true
 *   onNext   called with the index of the event now shown
 *
 * It is one button: Enter or Space moves on. Reduced motion: the leak and
 * the ticks hold still, the time changes without rolling, nothing plays by
 * itself.
 * DEMO: left alone it moves on every few seconds; pass pace={0} to stop that.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Event = { name: string; time: string; away: string };
type Tone = "blue" | "violet" | "teal";
type Props = {
  title?: string;
  events?: Event[];
  tone?: Tone;
  pace?: number;
  sound?: boolean;
  onNext?: (index: number) => void;
};

const EVENTS: Event[] = [
  { name: "Stand-up", time: "10:10", away: "in 29 min" },
  { name: "Design review", time: "11:30", away: "in 1 h 49" },
  { name: "Lunch, Ines", time: "13:00", away: "in 3 h 19" },
];
const TONES: Record<Tone, CSSProperties> = {
  blue: { "--lkt-a": "#0b1bb0", "--lkt-b": "#0f3cf0", "--lkt-c": "#1c86ff", "--lkt-d": "#2cc3f4", "--lkt-foot": "4,16,170", "--lkt-glow": "12,40,200" } as CSSProperties,
  violet: { "--lkt-a": "#2a0b8c", "--lkt-b": "#5a1ee6", "--lkt-c": "#9a4dff", "--lkt-d": "#f08bd6", "--lkt-foot": "46,8,150", "--lkt-glow": "90,30,220" } as CSSProperties,
  teal: { "--lkt-a": "#03403f", "--lkt-b": "#067a70", "--lkt-c": "#12b89a", "--lkt-d": "#8fe8b0", "--lkt-foot": "2,60,62", "--lkt-glow": "6,120,110" } as CSSProperties,
};
const r2 = (n: number) => Math.round(n * 100) / 100;
/* the timeline: fine ticks, a few bright ones. Fixed, so the server and the browser draw the same. */
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const bright = i % 9 === 4 || i === 31;
  return { h: bright ? 46 : 18 + ((i * 37) % 15), o: bright ? 0.95 : r2(0.22 + ((i * 53) % 10) * 0.035) };
});

export default function LeakTile({ title = "Agenda", events = EVENTS, tone = "blue", pace = 1, sound = true, onNext }: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const leak = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState(0);
  const [skips, setSkips] = useState(0);
  const [near, setNear] = useState(false);
  const [calm, setCalm] = useState(false);
  const [live, setLive] = useState(true);
  const quiet = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const list = events.length ? events : EVENTS;
  const ev = list[at % list.length];

  const tick = useCallback(() => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (audio.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      const t = a.currentTime;
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.frequency.setValueAtTime(540, t);
      o.frequency.exponentialRampToValueAtTime(720, t + 0.045);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* sound is a nicety */
    }
  }, [sound]);

  const next = useCallback(
    (byHand: boolean) => {
      setSkips((n) => n + 1);
      setAt((n) => {
        const to = (n + 1) % list.length;
        onNext?.(to);
        return to;
      });
      if (byHand) {
        quiet.current = performance.now() + 6000;
        tick();
      }
    },
    [list.length, onNext, tick],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setCalm(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", on);
      void audio.current?.close().catch(() => {});
    };
  }, []);

  /* DEMO: left alone, it moves on to the next event. Remove this effect in a real product. */
  useEffect(() => {
    if (calm || !live || !(pace > 0) || list.length < 2) return;
    const id = window.setInterval(() => {
      if (performance.now() < quiet.current || document.hidden) return;
      next(false);
    }, 3800 / Math.max(0.4, pace));
    return () => window.clearInterval(id);
  }, [calm, list.length, live, next, pace]);

  return (
    <button
      ref={root}
      type="button"
      className={`lkt${near ? " lkt-near" : ""}${calm ? " lkt-calm" : ""}${live ? "" : " lkt-off"}`}
      style={TONES[tone] ?? TONES.blue}
      aria-label={`${title}. Coming up: ${ev.name} at ${ev.time}, ${ev.away}. Press for the one after.`}
      onClick={() => next(true)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse" || calm) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (!r.width || !leak.current) return;
        // the light comes to the pointer; written straight to the element, no render
        leak.current.style.transform = `translate3d(${r2(((e.clientX - r.left) / r.width) * 244 - 110)}px,${r2(((e.clientY - r.top) / r.height) * 232 - 82)}px,0) scale(1.1)`;
        if (!near) setNear(true);
      }}
      onPointerLeave={() => {
        if (leak.current) leak.current.style.transform = "";
        setNear(false);
      }}
    >
      <style>{css}</style>
      <span className="lkt-leakbox" aria-hidden>
        <span ref={leak} className="lkt-leak" />
      </span>
      <span className="lkt-shade" aria-hidden />
      <span className="lkt-top">
        <b>{title}</b>
        <i aria-hidden />
      </span>
      <span className={skips ? "lkt-next lkt-moved" : "lkt-next"} key={ev.name}>
        {ev.name}
      </span>
      <span className={skips ? "lkt-time lkt-moved" : "lkt-time"} key={ev.time} aria-hidden>
        {ev.time.split("").map((ch, i) => (
          <span key={i} style={{ animationDelay: `${i * 34}ms` }}>
            {ch}
          </span>
        ))}
      </span>
      <span className={skips ? "lkt-away lkt-moved" : "lkt-away"} key={ev.away}>
        {ev.away}
      </span>
      <span className="lkt-ticks" aria-hidden>
        {/* four presses are one whole loop of the ticks, so after eight the run can start again unseen */}
        <span className={skips % 8 === 0 ? "lkt-run lkt-snap" : "lkt-run"} style={{ transform: `translate3d(${-(skips % 8) * 97.5}px,0,0)` }}>
          <span className="lkt-loop">
            {[0, 1, 2, 3].map((k) => TICKS.map((t, i) => <i key={`${k}-${i}`} style={{ height: t.h, opacity: t.o }} />))}
          </span>
        </span>
      </span>
    </button>
  );
}

const css = `
.lkt {
  --lkt-a: #0b1bb0; --lkt-b: #0f3cf0; --lkt-c: #1c86ff; --lkt-d: #2cc3f4; --lkt-foot: 4,16,170; --lkt-glow: 12,40,200;
  position: relative; display: block; width: 244px; height: 232px; margin: 0; padding: 0; border: 0; border-radius: 36px; overflow: hidden; isolation: isolate;
  font: inherit; font-size: 16px; line-height: 1.2; font-weight: 400; letter-spacing: normal; text-transform: none; box-sizing: border-box; appearance: none; -webkit-appearance: none; color: #fff; text-align: left; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
  background: linear-gradient(162deg, var(--lkt-a) 0%, var(--lkt-b) 38%, var(--lkt-c) 70%, var(--lkt-d) 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.42), inset 0 0 0 1px rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.12), 0 26px 36px -22px rgba(var(--lkt-glow),.8);
  transition: transform 260ms cubic-bezier(.3,1.35,.45,1);
}
.lkt *, .lkt *::before, .lkt *::after { box-sizing: border-box; }
.lkt :is(b, i, em) { font-style: normal; }
.lkt:active { transform: scale(.97); }
.lkt:focus-visible { outline: 2.5px solid #1747ff; outline-offset: 4px; }
.lkt-off *, .lkt-off *::before { animation-play-state: paused !important; }
.lkt-leakbox { position: absolute; inset: 0; z-index: -1; filter: blur(17px); animation: lkt-drift 11s ease-in-out infinite alternate; }
.lkt-near .lkt-leakbox { animation-play-state: paused; }
.lkt-leak { position: absolute; left: -62px; top: -78px; width: 268px; height: 200px; border-radius: 50%;
  background: radial-gradient(60% 60% at 42% 40%, #2a0612 0%, #b01c1a 26%, #f07a1c 44%, #ecd23a 56%, #35c486 68%, rgba(40,150,255,0) 84%);
  transition: transform 700ms cubic-bezier(.2,.8,.2,1); }
.lkt-near .lkt-leak { transition-duration: 380ms; }
.lkt-shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(var(--lkt-foot),0) 46%, rgba(var(--lkt-foot),.74) 100%); }
.lkt-top { position: absolute; left: 18px; right: 16px; top: 16px; display: flex; justify-content: space-between; align-items: center; }
.lkt-top b { font-size: 17px; line-height: 21px; font-weight: 700; letter-spacing: -.015em; text-shadow: 0 1px 8px rgba(0,0,40,.35); }
.lkt-top i { display: block; flex: none; width: 22px; height: 22px; border-radius: 50%; border: 3px solid rgba(255,255,255,.5); }
.lkt-next { position: absolute; left: 18px; top: 84px; font-size: 13.5px; line-height: 17px; font-weight: 600; color: rgba(255,255,255,.86); white-space: nowrap; }
.lkt-time { position: absolute; left: 15px; top: 100px; display: flex; font-size: 60px; line-height: 64px; font-weight: 300; letter-spacing: -.035em; font-variant-numeric: tabular-nums; }
.lkt-time span { display: block; }
/* the name, the time and the countdown move in only when they change, never on the first paint */
.lkt-time.lkt-moved span { animation: lkt-roll 460ms cubic-bezier(.3,1.35,.45,1) both; }
.lkt-next.lkt-moved { animation: lkt-in 360ms ease both; }
.lkt-away.lkt-moved { animation: lkt-in 420ms ease both; }
.lkt-away { position: absolute; right: 16px; top: 84px; font-size: 13.5px; line-height: 17px; font-weight: 600; color: rgba(255,255,255,.86); font-variant-numeric: tabular-nums; }
.lkt-ticks { position: absolute; left: 0; right: 0; bottom: 0; height: 54px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.lkt-run { position: absolute; left: 0; bottom: 0; height: 100%; transition: transform 900ms cubic-bezier(.2,.8,.2,1); }
.lkt-snap { transition: none; }
.lkt-loop { display: flex; align-items: flex-end; gap: 4.500px; height: 100%; animation: lkt-run 38s linear infinite; }
.lkt-loop i { display: block; flex: none; width: 2px; background: #fff; border-radius: 1px 1px 0 0; }
@keyframes lkt-drift { 0% { transform: translate3d(0,0,0) rotate(0deg) scale(1); } 100% { transform: translate3d(44px,22px,0) rotate(22deg) scale(1.16); } }
@keyframes lkt-in { 0% { opacity: 0; transform: translateY(4px); } 100% { opacity: 1; transform: none; } }
@keyframes lkt-roll { 0% { opacity: 0; transform: translateY(46%); } 100% { opacity: 1; transform: none; } }
@keyframes lkt-run { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(-390px,0,0); } }
.lkt-calm *, .lkt-calm *::before { animation: none !important; }
.lkt-calm .lkt-run, .lkt-calm .lkt-leak { transition: none; }
@media (prefers-reduced-motion: reduce) { .lkt *, .lkt *::before { animation: none !important; } .lkt-run, .lkt-leak { transition: none; } }
`;
