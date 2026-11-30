"use client";
// Construct Design · gloss-keys. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=gloss-keys

/**
 * GLOSS KEYS
 *
 * Four shortcut keys in a pale tray, each a small glossy object that is
 * alive: a green stopwatch whose hand sweeps, an orange note with a folded
 * corner, a pearl recorder whose bars move like a voice, a navy compass
 * whose needle sways. Press one and it sinks under the finger and answers in
 * its own way: the hand whips round, a line is written on the note, the
 * recorder starts (its bars turn red and quicken until you press it again),
 * the needle spins and finds north again. Light sits on every key the same
 * way: a highlight from the top left, a shadow gathering at its foot, a
 * coloured shadow under it.
 *
 *   <GlossKeys />
 *   <GlossKeys size={76} onPress={(key) => open(key)} />
 *
 * Props
 *   size      the side of a key, in px                              88
 *   tray      draw the pale tray behind the keys                    true
 *   sound     a soft tick, a different note for each key            true
 *   onPress   called with "timer" | "note" | "record" | "compass"
 *
 * Four real buttons: Tab between them, Enter or Space presses. The recorder
 * is a toggle (aria-pressed). Reduced motion: the objects hold still and a
 * press only sinks the key.
 * DEMO: left alone, one key presses itself every few seconds (silently),
 * and the recording stops by itself after four seconds. Remove the effect
 * marked DEMO in a real product.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Key = "timer" | "note" | "record" | "compass";
type Props = {
  size?: number;
  tray?: boolean;
  sound?: boolean;
  onPress?: (key: Key) => void;
};

const KEYS: { id: Key; label: string; note: number }[] = [
  { id: "timer", label: "Timer", note: 880 },
  { id: "note", label: "New note", note: 620 },
  { id: "record", label: "Record a note", note: 260 },
  { id: "compass", label: "Directions", note: 500 },
];
const REC = 2;

export default function GlossKeys({ size = 88, tray = true, sound = true, onPress }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [hit, setHit] = useState<number | null>(null);
  const [ghost, setGhost] = useState<number | null>(null); // the key the demo is pressing
  const [rec, setRec] = useState(false);
  const [calm, setCalm] = useState(false);
  const [live, setLive] = useState(true);
  const quiet = useRef(0);
  const turn = useRef(0);
  const audio = useRef<AudioContext | null>(null);

  const tick = useCallback(
    (f: number) => {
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
        g.gain.exponentialRampToValueAtTime(0.032, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 0.82, t + 0.05);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* sound is a nicety */
      }
    },
    [sound],
  );

  const react = useCallback((i: number) => {
    setHit(i);
    window.setTimeout(() => setHit((h) => (h === i ? null : h)), 780);
  }, []);
  const press = (i: number) => {
    quiet.current = performance.now() + 6000;
    react(i);
    if (i === REC) setRec((r) => !r);
    tick(KEYS[i].note);
    onPress?.(KEYS[i].id);
  };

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

  /* DEMO: left alone, the keys press themselves in turn; a recording ends by itself. */
  useEffect(() => {
    if (calm || !live) return;
    const id = window.setInterval(() => {
      if (performance.now() < quiet.current || document.hidden) return;
      const i = [0, 3, 1, 2][turn.current++ % 4];
      setGhost(i);
      window.setTimeout(() => setGhost((g) => (g === i ? null : g)), 170);
      react(i);
      if (i === REC) setRec(true);
    }, 2100);
    return () => window.clearInterval(id);
  }, [calm, live, react]);
  useEffect(() => {
    if (!rec) return;
    const id = window.setTimeout(() => setRec(false), 4000);
    return () => window.clearTimeout(id);
  }, [rec]);

  const cls = (i: number, name: string) => `gky-key gky-${name}${hit === i ? " gky-hit" : ""}${ghost === i ? " gky-down" : ""}`;

  return (
    <div ref={root} className={`gky${tray ? " gky-tray" : ""}${calm ? " gky-calm" : ""}${live ? "" : " gky-off"}`} style={{ "--gky-s": `${size}px` } as CSSProperties} role="group" aria-label="Shortcuts">
      <style>{css}</style>
      <button type="button" className={cls(0, "timer")} aria-label={KEYS[0].label} onClick={() => press(0)}>
        <svg viewBox="0 0 40 40" aria-hidden>
          <path d="M17.2 5.6h5.6M20 5.6v3.2M29.6 10.8l1.9-1.9" stroke="#f4fff8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="20" cy="21.5" r="12.4" fill="#f4fff8" />
          <path d="M20 12.3v2.2M29.2 21.5H27M20 30.7v-2.2M10.8 21.5H13" stroke="#0c5a43" strokeWidth="1.5" strokeLinecap="round" opacity=".55" />
          <path className="gky-hand" d="M20 21.5v-7.3" stroke="#0c5a43" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="20" cy="21.5" r="1.9" fill="#0c5a43" />
        </svg>
      </button>
      <button type="button" className={cls(1, "note")} aria-label={KEYS[1].label} onClick={() => press(1)}>
        <svg viewBox="0 0 40 40" aria-hidden>
          <path d="M12.5 7H24l6.5 6.5V30.5A2.5 2.5 0 0 1 28 33H12.5A2.5 2.5 0 0 1 10 30.5v-21A2.5 2.5 0 0 1 12.5 7Z" fill="#fffaf3" />
          <path className="gky-fold" d="M24 7v4a2.5 2.5 0 0 0 2.5 2.5h4Z" fill="#ffcfae" />
          <path d="M14.5 18.5h11M14.5 23h11" stroke="#d6452c" strokeWidth="1.8" strokeLinecap="round" opacity=".5" />
          <path className="gky-line" d="M14.5 27.5h6.5" stroke="#d6452c" strokeWidth="1.8" strokeLinecap="round" pathLength={1} />
        </svg>
      </button>
      <button type="button" className={`${cls(2, "wave")}${rec ? " gky-rec" : ""}`} aria-label={rec ? "Stop the note" : KEYS[2].label} aria-pressed={rec} onClick={() => press(2)}>
        <span className="gky-bars" aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
      <button type="button" className={cls(3, "compass")} aria-label={KEYS[3].label} onClick={() => press(3)}>
        <svg viewBox="0 0 40 40" aria-hidden>
          <circle cx="20" cy="20" r="13.2" fill="none" stroke="#e9efff" strokeWidth="1.7" opacity=".9" />
          <path d="M20 4.8v2.6M35.2 20h-2.6M20 35.2v-2.6M4.8 20h2.6" stroke="#e9efff" strokeWidth="1.7" strokeLinecap="round" opacity=".6" />
          <g className="gky-needle">
            <path d="M20 9.5 23.3 20h-6.6Z" fill="#ff5a3c" />
            <path d="M20 30.5 16.7 20h6.6Z" fill="#e9efff" />
          </g>
          <circle cx="20" cy="20" r="1.6" fill="#0c1538" />
        </svg>
      </button>
    </div>
  );
}

const css = `
.gky { --gky-s: 88px; --gky-spring: cubic-bezier(.3, 1.35, .45, 1); position: relative; display: grid; grid-template-columns: var(--gky-s) var(--gky-s); grid-auto-rows: var(--gky-s); gap: calc(var(--gky-s) * .19); width: fit-content; box-sizing: border-box; font-size: 16px; line-height: 1.2; }
.gky *, .gky *::before, .gky *::after { box-sizing: border-box; }
.gky-tray { padding: calc(var(--gky-s) * .16) calc(var(--gky-s) * .18); border-radius: calc(var(--gky-s) * .42); background: #fafafa; box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(0,0,0,.05), 0 24px 34px -28px rgba(0,0,0,.4); }
.gky-off *, .gky-off *::before, .gky-off *::after { animation-play-state: paused !important; }
.gky-key { position: relative; display: grid; place-items: center; width: var(--gky-s); height: var(--gky-s); margin: 0; padding: 0; border: 0; border-radius: 31%; font: inherit; appearance: none; -webkit-appearance: none; overflow: hidden; isolation: isolate; cursor: pointer; -webkit-tap-highlight-color: transparent; transition: transform 260ms var(--gky-spring), filter 200ms; }
.gky-key::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(70% 55% at 30% 12%, rgba(255,255,255,.5), rgba(255,255,255,0) 70%); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 calc(var(--gky-s) * -.11) calc(var(--gky-s) * .2) calc(var(--gky-s) * -.11) rgba(0,0,0,.3); pointer-events: none; transition: opacity 200ms; }
.gky-key:active, .gky-down { transform: scale(.9); filter: brightness(.94); }
.gky-key:active::after, .gky-down::after { opacity: .55; }
.gky-key:focus-visible { outline: 2.5px solid #1747ff; outline-offset: 3px; }
.gky-key svg { position: relative; display: block; max-width: none; width: 60%; height: 60%; }
.gky-timer { background: linear-gradient(145deg, #35cf98 0%, #128a66 52%, #0a5a45 100%); box-shadow: 0 calc(var(--gky-s) * .12) calc(var(--gky-s) * .2) calc(var(--gky-s) * -.14) rgba(10,110,80,.9); }
.gky-hand { transform-origin: 20px 21.5px; animation: gky-spin 9s linear infinite; }
.gky-timer.gky-hit .gky-hand { animation: gky-spin 700ms cubic-bezier(.2,.7,.2,1); }
.gky-note { background: linear-gradient(145deg, #ffb45c 0%, #ff7a45 50%, #ee4b3c 100%); box-shadow: 0 calc(var(--gky-s) * .12) calc(var(--gky-s) * .2) calc(var(--gky-s) * -.14) rgba(230,90,40,.9); }
.gky-line { stroke-dasharray: 1; stroke-dashoffset: 0; }
.gky-fold { transform-origin: 30.5px 7px; }
.gky-note.gky-hit .gky-line { animation: gky-write 620ms ease-out; }
.gky-note.gky-hit .gky-fold { animation: gky-flip 520ms var(--gky-spring); }
.gky-wave { background: radial-gradient(95% 95% at 28% 18%, #ffffff 0%, #ece8ff 42%, #b9b0e6 100%); box-shadow: 0 calc(var(--gky-s) * .12) calc(var(--gky-s) * .2) calc(var(--gky-s) * -.14) rgba(110,95,200,.85); }
.gky-bars { position: relative; display: flex; align-items: center; gap: calc(var(--gky-s) * .057); height: calc(var(--gky-s) * .43); }
.gky-bars i { --gky-h: .34; display: block; width: calc(var(--gky-s) * .064); height: calc(var(--gky-s) * .4); border-radius: calc(var(--gky-s) * .04); background: #1b1633; transform: scaleY(var(--gky-h)); animation: gky-bar 1.7s ease-in-out infinite; transition: background-color 200ms; }
.gky-bars i:nth-child(2) { --gky-h: .7; animation-delay: -1.1s; }
.gky-bars i:nth-child(3) { --gky-h: 1; animation-delay: -.5s; }
.gky-bars i:nth-child(4) { --gky-h: .52; animation-delay: -1.4s; }
.gky-bars i:nth-child(5) { --gky-h: .28; animation-delay: -.8s; }
.gky-rec .gky-bars i { background: #f0261a; animation-duration: 520ms; }
.gky-compass { background: linear-gradient(145deg, #4168dc 0%, #1a2f7a 55%, #0c1538 100%); box-shadow: 0 calc(var(--gky-s) * .12) calc(var(--gky-s) * .2) calc(var(--gky-s) * -.14) rgba(30,60,170,.9); }
.gky-needle { transform-origin: 20px 20px; transform: rotate(31deg); animation: gky-sway 3.4s ease-in-out infinite alternate; }
.gky-compass.gky-hit .gky-needle { animation: gky-seek 760ms var(--gky-spring); }
@keyframes gky-spin { to { transform: rotate(360deg); } }
@keyframes gky-write { 0% { stroke-dashoffset: 1; } 100% { stroke-dashoffset: 0; } }
@keyframes gky-flip { 0% { transform: scale(.2); } 100% { transform: scale(1); } }
@keyframes gky-bar { 0%, 100% { transform: scaleY(var(--gky-h)); } 50% { transform: scaleY(calc(1.34 - var(--gky-h))); } }
@keyframes gky-sway { 0% { transform: rotate(24deg); } 100% { transform: rotate(40deg); } }
@keyframes gky-seek { 0% { transform: rotate(-300deg); } 100% { transform: rotate(31deg); } }
.gky-calm *, .gky-calm *::before, .gky-calm *::after { animation: none !important; }
@media (prefers-reduced-motion: reduce) { .gky *, .gky *::before, .gky *::after { animation: none !important; } }
`;
