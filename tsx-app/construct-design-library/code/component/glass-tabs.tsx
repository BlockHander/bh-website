"use client";
// Construct Design · glass-tabs. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glass-tabs

/**
 * GLASS TABS
 *
 * A floating tab bar made of glass: one pill with three tabs (an icon over a
 * small label) and a round key standing apart from it. The chosen tab sits in
 * a darker lozenge. Choose another and the lozenge's front edge leaves first
 * while the back follows and lands with a little overshoot, so it stretches
 * across and settles; the icon fills and turns the accent with its label.
 * The round key squeezes under your thumb and listens for a moment: its
 * icon becomes a live level and a ring leaves it.
 *
 * One file, React only. Put it over anything: the glass blurs what is behind.
 *
 *   <GlassTabs onChange={(i) => setTab(i)} onAction={() => record()} />
 *
 * Props
 *   labels     the three tab names                         ["Days", "Deck", "You"]
 *   initial    the tab chosen at first (0–2)               1
 *   accent     the chosen tab and the live key             "#f0a65e"
 *   auto       steps through the tabs while idle           true
 *   onChange   called with the tab's index
 *   onAction   called when the round key is pressed
 *   sound      a tick on a tab, a blip on the key (never on auto)   true
 *
 * The three icons (calendar, deck, person) and the microphone are inline SVG:
 * swap the paths in `TabIcon` for your own.
 * Keyboard: Tab to the bar, ← → move between tabs, Tab again to the key.
 * Reduced motion: the lozenge changes place without the stretch, nothing
 * moves by itself. Off screen it stops.
 * Auto: it waits six seconds after your last touch (remove `auto` in a real app).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

type Props = {
  labels?: [string, string, string];
  initial?: 0 | 1 | 2;
  accent?: string;
  auto?: boolean;
  onChange?: (index: number) => void;
  onAction?: () => void;
  sound?: boolean;
};

const LABELS: [string, string, string] = ["Days", "Deck", "You"];
const TAB_W = 82;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* ---------------------------------------------------------------- sound --
   Tiny synthesized sounds. Silent until the first real gesture and whenever
   the page is muted (html[data-cd-mute="1"]). */
type Tone = { f: number; to?: number; d?: number; g?: number; at?: number; type?: OscillatorType };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (tones: Tone[], gesture: boolean) => {
      if (!enabled || !gesture || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of tones) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.045);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        const o = ac.createOscillator();
        o.type = s.type ?? "sine";
        o.frequency.setValueAtTime(s.f, t0);
        if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
        o.connect(g);
        o.start(t0);
        o.stop(t0 + d + 0.01);
      }
    },
    [enabled]
  );
}

/* ------------------------------------------------------------ component */
export default function GlassTabs({ labels = LABELS, initial = 1, accent = "#f0a65e", auto = true, onChange, onAction, sound = true }: Props) {
  const root = useRef<HTMLElement>(null);
  const [tab, setTab] = useState<number>(initial);
  const [dir, setDir] = useState<1 | -1>(1);
  const [listening, setListening] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const play = useSound(sound);
  const tabRef = useRef(tab);
  const lastTouch = useRef(-1e9);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    tabRef.current = tab;
  }, [tab]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => setReduced(mq.matches);
    set();
    mq.addEventListener("change", set);
    const el = root.current;
    const io = el ? new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 }) : null;
    if (el && io) io.observe(el);
    return () => {
      mq.removeEventListener("change", set);
      io?.disconnect();
    };
  }, []);

  const choose = useCallback(
    (i: number, gesture: boolean) => {
      if (i === tabRef.current) return;
      setDir(i > tabRef.current ? 1 : -1);
      setTab(i);
      if (gesture) onChange?.(i);
      play([{ f: 1500, to: 1100, d: 0.03, g: 0.03 }], gesture);
    },
    [onChange, play]
  );

  const listen = useCallback(
    (gesture: boolean) => {
      setListening((on) => {
        if (on) return false;
        timers.current.push(window.setTimeout(() => setListening(false), 2800));
        return true;
      });
      if (gesture) onAction?.();
      play([{ f: 520, to: 880, d: 0.05 }], gesture);
    },
    [onAction, play]
  );

  /* AUTO: left alone, it steps through the tabs (no sound), and waits six seconds after any touch. */
  useEffect(() => {
    if (!auto || reduced || !visible) return;
    const SCRIPT = [2, 1, 0, 1, -1] as const; // −1: the round key
    let step = 0;
    const id = window.setInterval(() => {
      if (document.hidden || performance.now() - lastTouch.current < 6000) return;
      const act = SCRIPT[step++ % SCRIPT.length];
      if (act < 0) listen(false);
      else choose(act, false);
    }, 2300);
    return () => window.clearInterval(id);
  }, [auto, reduced, visible, choose, listen]);

  const touched = () => {
    lastTouch.current = performance.now();
  };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = clamp(tab + step, 0, labels.length - 1);
    choose(next, true);
    (e.currentTarget.querySelectorAll("button")[next] as HTMLButtonElement | undefined)?.focus();
  };

  return (
    <nav ref={root} className="gtb" style={{ "--gtb-accent": accent } as CSSProperties} aria-label="Sections" onPointerDownCapture={touched} onKeyDownCapture={touched}>
      <style>{css}</style>
      <div className="gtb-pill" role="tablist" aria-label="Sections" onKeyDown={onKey}>
        <span className="gtb-light" aria-hidden>
          <i style={{ left: 4 + tab * TAB_W + TAB_W / 2 }} />
        </span>
        <span className="gtb-loz" data-dir={dir} style={{ left: 4 + tab * TAB_W, right: 4 + (labels.length - 1 - tab) * TAB_W }} aria-hidden />
        {labels.map((t, i) => (
          <button key={i} type="button" role="tab" aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} className="gtb-tab" onClick={() => choose(i, true)}>
            <TabIcon i={i} on={tab === i} />
            <span>{t}</span>
          </button>
        ))}
      </div>
      <button type="button" className="gtb-mic" aria-pressed={listening} aria-label={listening ? "Stop listening" : "Record a note"} onClick={() => listen(true)}>
        <svg className="gtb-mic-i" viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <rect x="8.6" y="2.6" width="6.8" height="11.6" rx="3.4" fill="currentColor" />
          <path d="M5.4 11.2a6.6 6.6 0 0 0 13.2 0M12 17.8v3.4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
        <span className="gtb-bars" aria-hidden>
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      </button>
    </nav>
  );
}

function TabIcon({ i, on }: { i: number; on: boolean }) {
  const fill = on ? "currentColor" : "none";
  if (i === 0)
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
        <rect x="3.8" y="5.2" width="16.4" height="15" rx="4.2" fill={fill} stroke="currentColor" strokeWidth="1.7" />
        <path d="M8.2 3.2v3.6M15.8 3.2v3.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M4.4 10.4h15.2" fill="none" stroke={on ? "#2a2a2b" : "currentColor"} strokeWidth="1.7" />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
        <path d="M7.6 4.4h8.8M6.2 7.4h11.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="4" y="10.4" width="16" height="10.4" rx="3.6" fill={fill} stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
      <circle cx="12" cy="8" r="4" fill={fill} stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.6 20.4c.9-3.6 3.8-5.6 7.4-5.6s6.5 2 7.4 5.6Z" fill={fill} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

const css = `
.gtb {
  --gtb-glass: rgba(255,255,255,.075);
  --gtb-edge: rgba(255,255,255,.17);
  --gtb-spring: cubic-bezier(.3,1.4,.5,1);
  --gtb-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 343px; height: 62px; display: flex; justify-content: space-between;
  color: #fff; font-family: inherit; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.gtb, .gtb *, .gtb *::before, .gtb *::after { box-sizing: border-box; }
:where(.gtb) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.gtb button:focus-visible { outline: 2px solid var(--gtb-accent); outline-offset: 3px; }
.gtb-pill, .gtb-mic {
  position: relative; height: 62px; border-radius: 31px;
  background: var(--gtb-glass);
  -webkit-backdrop-filter: blur(18px) saturate(1.5); backdrop-filter: blur(18px) saturate(1.5);
  box-shadow: inset 0 0 0 1px var(--gtb-edge), inset 0 1.5px 0 rgba(255,255,255,.1), 0 14px 30px -14px rgba(0,0,0,.6);
}
.gtb-pill { width: ${TAB_W * 3 + 8}px; padding: 4px; display: flex; }
/* a soft light inside the glass, under the chosen tab */
.gtb-light { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.gtb-light i { position: absolute; top: 50%; width: 132px; height: 84px; margin: -30px 0 0 -66px; border-radius: 50%; background: radial-gradient(closest-side, var(--gtb-accent), transparent); opacity: .3; filter: blur(10px); transition: left 640ms var(--gtb-out); }
.gtb-loz { position: absolute; top: 4px; bottom: 4px; border-radius: 27px; background: rgba(0,0,0,.26); box-shadow: inset 0 1px 0 rgba(255,255,255,.05), inset 0 0 0 1px rgba(255,255,255,.03); }
/* the front edge leaves first; the back follows and overshoots a little as it lands */
.gtb-loz[data-dir="1"] { transition: right 260ms var(--gtb-out), left 520ms var(--gtb-spring) 70ms; }
.gtb-loz[data-dir="-1"] { transition: left 260ms var(--gtb-out), right 520ms var(--gtb-spring) 70ms; }
.gtb-tab { position: relative; z-index: 1; width: ${TAB_W}px; height: 54px; border-radius: 27px; display: grid; place-items: center; align-content: center; gap: 2px; color: rgba(255,255,255,.9); transition: color 260ms ease 80ms; }
:where(.gtb) .gtb-tab { display: grid; }
.gtb-tab svg { display: block; transition: transform 460ms var(--gtb-spring); }
.gtb-tab span { font-size: 10.5px; line-height: 13px; font-weight: 400; letter-spacing: .01em; }
.gtb-tab[aria-selected="true"] { color: var(--gtb-accent); }
.gtb-tab:active svg { transform: scale(.86); }
.gtb-mic { width: 62px; display: grid; place-items: center; color: rgba(255,255,255,.82); transition: transform 420ms var(--gtb-spring), color 200ms; }
:where(.gtb) .gtb-mic { display: grid; }
.gtb-mic:active { transform: scale(.88); }
.gtb-mic-i, .gtb-bars { grid-area: 1 / 1; transition: opacity 200ms, transform 420ms var(--gtb-spring); }
.gtb-bars { display: flex; align-items: center; gap: 3px; height: 22px; opacity: 0; transform: scale(.6); }
.gtb-bars i { display: block; width: 2.6px; border-radius: 2px; background: currentColor; height: 8px; }
.gtb-bars i:nth-child(2), .gtb-bars i:nth-child(4) { height: 15px; }
.gtb-bars i:nth-child(3) { height: 22px; }
.gtb-mic[aria-pressed="true"] { color: var(--gtb-accent); }
.gtb-mic[aria-pressed="true"] .gtb-mic-i { opacity: 0; transform: scale(.6); }
.gtb-mic[aria-pressed="true"] .gtb-bars { opacity: 1; transform: none; }
.gtb-mic[aria-pressed="true"] .gtb-bars i { animation: gtb-level 640ms ease-in-out infinite alternate; }
.gtb-bars i:nth-child(1) { animation-delay: -120ms !important; }
.gtb-bars i:nth-child(2) { animation-delay: -420ms !important; }
.gtb-bars i:nth-child(3) { animation-delay: -260ms !important; }
.gtb-bars i:nth-child(4) { animation-delay: -560ms !important; }
.gtb-bars i:nth-child(5) { animation-delay: -40ms !important; }
@keyframes gtb-level { from { height: 5px; } to { height: 22px; } }
.gtb-mic[aria-pressed="true"]::after { content: ""; position: absolute; inset: 0; border-radius: 50%; box-shadow: 0 0 0 1.5px var(--gtb-accent); animation: gtb-ring 1300ms ease-out infinite; }
@keyframes gtb-ring { from { opacity: .8; transform: scale(1); } to { opacity: 0; transform: scale(1.5); } }

@media (prefers-reduced-motion: reduce) {
  .gtb *, .gtb *::after { animation: none !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
}
`;
