"use client";
// Construct Design · name-rail. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=name-rail

/**
 * NAME RAIL
 *
 * Navigation as a line of names. The one in the middle is where you are:
 * bright and larger. Its neighbours wait dim on either side and the next ones
 * are cut off by the edges, so it is plain there is more. Swipe the rail, tap
 * a name or use the arrow keys and the whole line slides until that name is
 * in the middle, where it grows as the last one shrinks. It goes round: after
 * the last name comes the first. Under the rail sits a dark bar with three
 * keys drawn in dots: back one, home (it springs and takes you to the first
 * name) and on one.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <NameRail />
 *   <NameRail names={["Today", "Week", "Month", "Year"]} start={0} onChange={(i, name) => show(name)} />
 *
 * Props
 *   names     the things on the rail (three or more)        ["Lamp", "Fireplace", "Kettle", "Bath", "Blinds"]
 *   start     the one in the middle at first, also "home"   1
 *   tone      the colour of the home key and the chosen name   "#ffffff"
 *   spacing   px from one name to the next                  92
 *   onChange  (index: number, name: string) => void
 *   sound     a soft tap as a name lands                    true
 *   autoplay  slides to the next name every few seconds while nobody is on it   true
 *
 * Keyboard: Tab to the rail, ← → move one name, Home goes home. The three
 * keys are buttons. Reduced motion: the rail jumps, nothing slides by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Props = {
  names?: string[];
  start?: number;
  tone?: string;
  spacing?: number;
  onChange?: (index: number, name: string) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const NAMES = ["Lamp", "Fireplace", "Kettle", "Bath", "Blinds"];
const mod = (n: number, m: number) => ((n % m) + m) % m;
const r2 = (n: number) => Math.round(n * 100) / 100;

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
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the component */
      }
    },
    [on],
  );
}

export default function NameRail({ names = NAMES, start = 1, tone = "#ffffff", spacing = 92, onChange, sound = true, autoplay = true }: Props) {
  const list = names.length ? names : NAMES;
  const n = list.length;
  const home = mod(Math.round(start), n);
  const gap = Math.max(60, spacing);
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [at, setAt] = useState(home); // a place on the rail; it only ever counts on or back, so the rail can go round
  const [pull, setPull] = useState(0); // the rail under a finger, in px
  const [hop, setHop] = useState(0); // counts presses of the home key, to replay its spring
  const [down, setDown] = useState<"" | "back" | "home" | "on">("");
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const busy = useRef(false);
  const swipe = useRef<{ id: number; x: number; moved: boolean } | null>(null);
  const atNow = useRef(home);
  atNow.current = at;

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

  const go = useCallback(
    (by: number, quiet = false) => {
      if (!by) return;
      const to = atNow.current + by;
      atNow.current = to;
      setAt(to);
      if (!quiet) {
        onChange?.(mod(to, n), list[mod(to, n)]);
        blip([{ f: 210, to: 150, d: 0.04, g: 0.045, type: "triangle" }, { f: 1250, d: 0.014, g: 0.02, at: 0.02 }]);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [blip, onChange, n, list.join("|")],
  );
  /** The shortest way round to the home name. */
  const goHome = useCallback(() => {
    const here = mod(atNow.current, n);
    let by = home - here;
    if (by > n / 2) by -= n;
    if (by < -n / 2) by += n;
    setHop((h) => h + 1);
    if (by) go(by);
    else blip([{ f: 170, to: 110, d: 0.04, g: 0.05, type: "triangle" }]);
  }, [go, blip, home, n]);

  /* by itself, while nobody is on it */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let k = 0;
    const id = setInterval(() => {
      if (busy.current) return;
      go(k++ % 5 === 3 ? -1 : 1, true);
    }, 2500);
    return () => clearInterval(id);
  }, [autoplay, live, calm, go]);

  /* the keyboard moved the rail: the focus goes with the name that is now in the middle */
  const follow = useRef(false);
  useEffect(() => {
    if (!follow.current) return;
    follow.current = false;
    root.current?.querySelector<HTMLElement>('.nmr-name[aria-selected="true"]')?.focus();
  }, [at]);

  const scaleOf = (el: HTMLElement) => el.getBoundingClientRect().width / el.offsetWidth || 1; // the gallery may scale the tile
  const railDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    swipe.current = { id: e.pointerId, x: e.clientX, moved: false };
  };
  const railMove = (e: RPointerEvent<HTMLDivElement>) => {
    const g = swipe.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = (e.clientX - g.x) / scaleOf(e.currentTarget);
    if (Math.abs(dx) > 6) g.moved = true;
    if (g.moved) setPull(Math.max(-gap * 1.6, Math.min(gap * 1.6, dx)));
  };
  const railUp = (e: RPointerEvent<HTMLDivElement>) => {
    const g = swipe.current;
    if (!g || g.id !== e.pointerId) return;
    swipe.current = null;
    const k = scaleOf(e.currentTarget);
    const dx = (e.clientX - g.x) / k;
    setPull(0);
    if (!g.moved) {
      // a tap: the name under the finger comes to the middle
      const r = e.currentTarget.getBoundingClientRect();
      return go(Math.round((e.clientX - (r.left + r.width / 2)) / k / gap));
    }
    if (Math.abs(dx) > gap * 0.3) go(-Math.sign(dx) * Math.max(1, Math.round(Math.abs(dx) / gap)));
  };
  const press = (which: "back" | "home" | "on") => {
    setDown(which);
    setTimeout(() => setDown(""), 180);
  };

  const slots = [-3, -2, -1, 0, 1, 2, 3].map((d) => at + d);

  return (
    <div
      ref={root}
      className="nmr-root"
      data-live={live}
      style={{ "--nmr-tone": tone } as CSSProperties}
      onPointerEnter={() => (busy.current = true)}
      onPointerLeave={() => (busy.current = false)}
      onFocus={() => (busy.current = true)}
      onBlur={() => (busy.current = false)}
    >
      <style>{css}</style>
      <div
        className="nmr-rail"
        role="tablist"
        aria-label="Things"
        onPointerDown={railDown}
        onPointerMove={railMove}
        onPointerUp={railUp}
        onPointerCancel={() => {
          swipe.current = null;
          setPull(0);
        }}
        onKeyDown={(e) => {
          if (e.key !== "Home" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
          e.preventDefault();
          follow.current = true;
          if (e.key === "Home") goHome();
          else go(e.key === "ArrowRight" ? 1 : -1);
        }}
      >
        <div className="nmr-track" data-held={pull !== 0} style={{ transform: `translateX(${r2(-at * gap + pull)}px)` }}>
          {slots.map((k) => (
            <button
              key={k}
              type="button"
              role="tab"
              className="nmr-name"
              aria-selected={k === at}
              tabIndex={k === at ? 0 : -1}
              style={{ left: k * gap, width: gap, marginLeft: -gap / 2 }}
              onClick={(e) => {
                if (e.detail !== 0) return; // a finger is handled by the rail; this is the keyboard
                follow.current = true;
                go(k - at);
              }}
            >
              <span>{list[mod(k, n)]}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="nmr-bar">
        <button
          type="button"
          className="nmr-key"
          data-down={down === "back"}
          aria-label="Back one"
          onClick={() => {
            press("back");
            go(-1);
          }}
        >
          <svg viewBox="0 0 34 14" width="34" height="14" aria-hidden>
            {[0, 1, 2, 3, 4].map((c) => [0, 1].map((r) => <circle key={`${c}-${r}`} cx={3 + c * 7} cy={3.5 + r * 7} r="2.5" />))}
          </svg>
        </button>
        <button
          type="button"
          className="nmr-key nmr-home"
          data-down={down === "home"}
          aria-label={`Home: ${list[home]}`}
          onClick={() => {
            press("home");
            goHome();
          }}
        >
          <svg key={hop} data-hop={hop > 0} viewBox="0 0 48 44" width="48" height="44" aria-hidden>
            <path d="M24 3.500C30.600 3.500 45 26.500 45 33.500 45 39.500 38.500 41.500 24 41.500S3 39.500 3 33.500C3 26.500 17.400 3.500 24 3.500Z" />
          </svg>
        </button>
        <button
          type="button"
          className="nmr-key"
          data-down={down === "on"}
          aria-label="On one"
          onClick={() => {
            press("on");
            go(1);
          }}
        >
          <svg viewBox="0 0 34 34" width="34" height="34" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <circle key={`h${i}`} cx={3 + i * 7} cy="17" r="2.5" />
            ))}
            {[0, 1, 3, 4].map((i) => (
              <circle key={`v${i}`} cx="17" cy={3 + i * 7} r="2.5" />
            ))}
          </svg>
        </button>
      </div>
    </div>
  );
}

const css = `
.nmr-root { --nmr-tone: #fff; --nmr-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: 372px; display: grid; gap: 4px; color: #fff; font: inherit; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.nmr-root *, .nmr-root *::before, .nmr-root *::after { box-sizing: border-box; }
.nmr-key, .nmr-name { font: inherit; color: inherit; margin: 0; padding: 0; border: 0; background: none; cursor: pointer; }
.nmr-root :focus-visible { outline: 2px solid var(--nmr-tone); outline-offset: 3px; border-radius: 12px; }

/* ---- the rail: the names stand one gap apart on a track; the track slides, the one in the middle grows */
.nmr-rail { position: relative; height: 72px; overflow: hidden; touch-action: pan-y; cursor: grab;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%); mask-image: linear-gradient(90deg, transparent 0, #000 10%, #000 90%, transparent 100%); }
.nmr-rail:active { cursor: grabbing; }
.nmr-track { position: absolute; left: 50%; top: 0; height: 100%; width: 0; transition: transform 620ms var(--nmr-spring); }
.nmr-track[data-held="true"] { transition: none; }
.nmr-name { position: absolute; top: 0; height: 100%; display: grid; place-items: center; font-size: 15.5px; font-weight: 400; letter-spacing: -.003em; color: #7b7b7b; white-space: nowrap; }
.nmr-name span { display: block; transition: transform 520ms var(--nmr-spring), color 300ms ease; }
.nmr-name[aria-selected="true"] span { transform: scale(1.3); color: var(--nmr-tone); }
.nmr-root .nmr-name:focus-visible { outline-offset: -14px; }

/* ---- the bar */
.nmr-bar { height: 90px; border-radius: 34px; background: #1c1c1c; box-shadow: inset 0 0 0 1px rgba(255,255,255,.05); display: flex; align-items: center; justify-content: space-between; padding: 0 22px; }
.nmr-key { width: 72px; height: 64px; display: grid; place-items: center; border-radius: 22px; color: #fff; transition: transform 380ms var(--nmr-spring); }
.nmr-key svg { display: block; fill: currentColor; }
.nmr-key[data-down="true"], .nmr-key:active { transform: scale(.88); transition-duration: 90ms; }
.nmr-home { color: var(--nmr-tone); }
.nmr-home svg[data-hop="true"] { animation: nmr-hop 620ms var(--nmr-spring); transform-origin: 50% 90%; }
@keyframes nmr-hop { 0% { transform: scale(1.12, .78) translateY(4px); } 45% { transform: scale(.92, 1.14) translateY(-5px); } 100% { transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .nmr-track, .nmr-name span, .nmr-key { transition-duration: 1ms !important; }
  .nmr-home svg[data-hop="true"] { animation: none; }
}
`;
