"use client";
// Construct Design · action-tiles. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=action-tiles

/**
 * ACTION TILES
 *
 * The two big actions of a money app as two big dark tiles: an arrow and a
 * word each. Press one: the tile dips, its arrow shoots off along its own
 * direction (Request down and in, Withdraw up and out) and a new one comes in
 * from the opposite corner and settles with a small bounce. A short line
 * under the word says what just happened, then tucks itself away again.
 * Left alone, one of the arrows plays every few seconds.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ActionTiles onAction={(which) => (which === "request" ? request() : withdraw())} />
 *
 * Props
 *   request       the left tile's word                         "Request"
 *   withdraw      the right tile's word                        "Withdraw"
 *   requestNote   what the left tile says once pressed; the
 *                 part before the first space is set in colour "€640 link copied"
 *   withdrawNote  the same for the right tile                  "€1,200 on its way"
 *   tone          the colour of the amount in the note         "#ff7a14"
 *   radius        the tiles' corner radius, in px              42
 *   onAction      called with "request" or "withdraw" on a real press
 *   sound         a soft tap and a short rising or falling note  true
 *   autoplay      an arrow plays by itself, silently, while nobody
 *                 is on it (never calls onAction); set false in your app  true
 *
 * Keyboard: Tab to a tile, Enter or Space presses it. Reduced motion: the
 * arrow and the note change without travelling, nothing plays by itself.
 * DEMO: the note goes away by itself after two seconds; in a real app, clear
 * it when the action is done.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Tile = "request" | "withdraw";

type Props = {
  request?: string;
  withdraw?: string;
  requestNote?: string;
  withdrawNote?: string;
  tone?: string;
  radius?: number;
  onAction?: (which: Tile) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound.
   To make the block silent for good, delete this hook and its calls. */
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
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

const ARROW: Record<Tile, string> = { request: "M7 7l10 10M17 9v8H9", withdraw: "M7 17 17 7M9 7h8v8" };

export default function ActionTiles({
  request = "Request",
  withdraw = "Withdraw",
  requestNote = "€640 link copied",
  withdrawNote = "€1,200 on its way",
  tone = "#ff7a14",
  radius = 42,
  onAction,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [fly, setFly] = useState<Record<Tile, number>>({ request: 0, withdraw: 0 }); // each press remounts the arrow, so it flies again
  const [done, setDone] = useState<Tile | null>(null);
  const [dip, setDip] = useState<Tile | null>(null);
  const touched = useRef(-1e9);
  const timers = useRef<{ done?: ReturnType<typeof setTimeout>; dip?: ReturnType<typeof setTimeout> }>({});
  useEffect(() => {
    const t = timers.current;
    return () => {
      clearTimeout(t.done);
      clearTimeout(t.dip);
    };
  }, []);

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

  const press = useCallback(
    (which: Tile, quiet = false) => {
      setFly((f) => ({ ...f, [which]: f[which] + 1 }));
      setDone(which);
      if (quiet) {
        setDip(which);
        clearTimeout(timers.current.dip);
        timers.current.dip = setTimeout(() => setDip(null), 170);
      } else {
        onAction?.(which);
        blip([
          { f: 180, to: 120, d: 0.03, g: 0.05, type: "triangle" },
          { f: which === "withdraw" ? 520 : 940, to: which === "withdraw" ? 1180 : 460, d: 0.06, g: 0.03, at: 0.03 },
        ]);
      }
      clearTimeout(timers.current.done);
      timers.current.done = setTimeout(() => setDone(null), 2100); // DEMO: the note goes back by itself
    },
    [blip, onAction],
  );

  // Left alone: the tiles take turns. Silent, and it waits six seconds after any touch.
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let n = 0;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      press(n++ % 2 ? "request" : "withdraw", true);
    };
    const first = setTimeout(play, 1400);
    const id = setInterval(play, 3600);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [autoplay, live, calm, press]);

  const tiles: { id: Tile; label: string; note: string }[] = [
    { id: "request", label: request, note: requestNote },
    { id: "withdraw", label: withdraw, note: withdrawNote },
  ];

  return (
    <div
      ref={root}
      className="at-root"
      data-live={live}
      style={{ "--at-tone": tone, "--at-radius": `${radius}px` } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      {tiles.map((t) => {
        const cut = t.note.indexOf(" ");
        return (
          <button key={t.id} type="button" className="at-tile" data-done={done === t.id} data-dip={dip === t.id} onClick={() => press(t.id)}>
            <span className="at-tile-in">
              <span className="at-arrow" aria-hidden>
                <svg key={fly[t.id]} className={fly[t.id] ? "at-fly" : undefined} data-way={t.id} viewBox="0 0 24 24" width="30" height="30">
                  <path d={ARROW[t.id]} />
                </svg>
              </span>
              <span className="at-tile-label">{t.label}</span>
              <span className="at-tile-note" role="status">
                <span>
                  <b>{cut < 0 ? t.note : t.note.slice(0, cut)}</b>
                  {cut < 0 ? "" : t.note.slice(cut)}
                </span>
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

const css = `
.at-root {
  --at-tone: #ff7a14; --at-radius: 42px; --at-tile: #141414; --at-dim: #8a8a8a;
  --at-spring: cubic-bezier(.3,1.4,.5,1);
  display: grid; grid-template-columns: 1fr 1fr; gap: 9px; width: 361px; color: #fff; font-family: inherit; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.at-root[data-live="false"] * { animation-play-state: paused !important; }
.at-tile { position: relative; height: 136px; margin: 0; padding: 0; border: 0; border-radius: var(--at-radius); background: var(--at-tile); color: inherit; font: inherit; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: transform 420ms var(--at-spring), background-color 300ms; }
.at-tile:active, .at-tile[data-dip="true"] { transform: scale(.955); transition-duration: 100ms; background: #1b1b1b; }
.at-tile:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.at-tile-in { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }

/* the arrow lives in a round window: it leaves through one side and comes back through the other */
.at-arrow { display: grid; place-items: center; width: 44px; height: 44px; overflow: hidden; border-radius: 50%; margin-bottom: 2px; }
.at-arrow svg { fill: none; stroke: #fff; stroke-width: 1.45; stroke-linecap: round; stroke-linejoin: round; display: block; }
.at-fly[data-way="withdraw"] { animation: at-fly-up 620ms both; }
.at-fly[data-way="request"] { animation: at-fly-down 620ms both; }
@keyframes at-fly-up {
  0% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.5,0,.9,.4); }
  38% { transform: translate(34px, -34px); }
  38.1% { transform: translate(-34px, 34px); animation-timing-function: cubic-bezier(.2,1.5,.4,1); }
  100% { transform: translate(0, 0); }
}
@keyframes at-fly-down {
  0% { transform: translate(0, 0); animation-timing-function: cubic-bezier(.5,0,.9,.4); }
  38% { transform: translate(34px, 34px); }
  38.1% { transform: translate(-34px, -34px); animation-timing-function: cubic-bezier(.2,1.5,.4,1); }
  100% { transform: translate(0, 0); }
}

.at-tile-label { font-size: 20px; font-weight: 600; letter-spacing: -.005em; line-height: 1.2; }
/* the note opens from nothing: a grid row from 0fr to 1fr, so the word above rises to make room */
.at-tile-note { display: grid; grid-template-rows: 0fr; opacity: 0; font-size: 13px; color: var(--at-dim); white-space: nowrap; transition: grid-template-rows 420ms var(--at-spring), opacity 220ms ease; }
.at-tile-note > span { overflow: hidden; min-height: 0; padding-top: 0; }
.at-tile-note b { font-weight: 600; color: var(--at-tone); }
.at-tile[data-done="true"] .at-tile-note { grid-template-rows: 1fr; opacity: 1; }
.at-tile[data-done="true"] .at-tile-note > span { padding-top: 3px; }

@media (prefers-reduced-motion: reduce) {
  .at-fly { animation-duration: 1ms !important; }
  .at-tile, .at-tile-note { transition-duration: 1ms; }
}
`;
