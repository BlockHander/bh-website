"use client";
// Construct Design · inline-alert. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=inline-alert

/**
 * INLINE ALERT
 *
 * One banner that deals with itself. It arrives as a solid bar of its
 * colour: red for a failed payment, amber for a limit, blue for news. Press
 * its action and the button works for a beat, then green floods across the
 * bar from the left, the "!" turns into a drawn check and the words roll
 * over to the good news. A moment later the whole bar pulls itself into its
 * own icon, a single dot, which pops and opens again as the next alert in
 * line. Dismiss one with × and the dot drops off the page; on touch, flick
 * the bar sideways and it leaves at the speed you threw it.
 *
 * As a demo it goes round its alerts for ever, and plays itself when nobody
 * is on it (stop both by removing the AUTOPLAY effect and the `% n` in next()).
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The alerts
 * are plain data (tone, title, body, action, and what it says once resolved).
 *
 *   <InlineAlert onAction={(id) => fix(id)} onDismiss={(id) => hide(id)} />
 *
 * Props
 *   alerts     the queue                                            3 billing alerts
 *   swipe      dismiss by flicking the bar sideways                 true
 *   autoplay   resolve and dismiss by itself while nobody is on it  true
 *   sound      a click on the action, two rising notes when it resolves,
 *              a low drop on dismiss (never from autoplay; silent under
 *              <html data-cd-mute="1">)                             true
 *   onAction   called with the alert's id when its action is pressed
 *   onDismiss  called with the alert's id when it is dismissed
 *
 * Keyboard: the action and × are buttons; Escape inside the bar dismisses.
 * The text is a polite live region. Reduced motion: no autoplay; the bar
 * changes colour and words with a short fade and never collapses.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Tone = "error" | "warning" | "info";
type Alert = { id: string; tone: Tone; title: string; body: string; action: string; then: { title: string; body: string } };

type Props = {
  alerts?: Alert[];
  swipe?: boolean;
  autoplay?: boolean;
  sound?: boolean;
  onAction?: (id: string) => void;
  onDismiss?: (id: string) => void;
};

const ALERTS: Alert[] = [
  { id: "card", tone: "error", title: "Payment failed", body: "Visa •• 4242 declined", action: "Update card", then: { title: "Card updated", body: "We retry the charge tonight" } },
  { id: "minutes", tone: "warning", title: "92% of minutes used", body: "Resets in 6 days", action: "Upgrade", then: { title: "You're on Pro", body: "3,000 build minutes added" } },
  { id: "export", tone: "info", title: "CSV export is here", body: "One click, any invoice", action: "Try it", then: { title: "Export ready", body: "invoices.csv, 48 rows" } },
];

// bar colour, text colour on it
const TONES: Record<Tone | "success", [string, string]> = {
  error: ["#e5484d", "#fff"],
  warning: ["#ffb224", "#2a1b00"],
  info: ["#0a66ff", "#fff"],
  success: ["#1f9d5b", "#fff"],
};

/* The life of one alert:
   in → (action) work → done → out (pulls into its dot) → pop (the dot is the next alert) → in
   in → (×) drop (dot falls away)                        → pop → in
   in → (flick) fling (leaves sideways)                  → pop → in            */
type Phase = "in" | "work" | "done" | "out" | "drop" | "fling" | "pop";
const AFTER: Partial<Record<Phase, [number, Phase | "next"]>> = {
  work: [700, "done"],
  done: [1700, "out"],
  out: [430, "next"],
  drop: [640, "next"],
  fling: [300, "next"],
  pop: [330, "in"],
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

export default function InlineAlert({ alerts = ALERTS, swipe = true, autoplay = true, sound = true, onAction, onDismiss }: Props) {
  const blip = useBlip(sound);
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const n = Math.max(1, alerts.length);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("in");
  const idle = useIdle(root, autoplay);
  const alert = alerts[index % n] ?? ALERTS[0];
  const resolved = phase === "done" || phase === "out";
  const [bg, ink] = TONES[alert.tone];

  // the phase machine: every phase but "in" ends by itself
  useEffect(() => {
    const step = AFTER[phase];
    if (!step) return;
    const [ms, to] = step;
    const t = window.setTimeout(() => {
      if (to === "next") {
        const el = bar.current;
        if (el) el.style.transform = "";
        setIndex((i) => (i + 1) % n);
        setPhase("pop");
      } else setPhase(to);
    }, ms);
    return () => clearTimeout(t);
  }, [phase, n]);

  const act = useCallback(
    (quiet?: boolean) => {
      if (phase !== "in") return;
      setPhase("work");
      if (quiet) return;
      blip({ f: 3000, noise: true, d: 0.018, g: 0.04 });
      blip({ f: 660, to: 880, d: 0.05, g: 0.035, at: 0.7 });
      blip({ f: 990, to: 1320, d: 0.06, g: 0.035, at: 0.79 });
      onAction?.(alert.id);
    },
    [phase, blip, onAction, alert.id],
  );

  const dismiss = useCallback(
    (quiet?: boolean) => {
      if (phase !== "in" && phase !== "done") return;
      setPhase("drop");
      if (quiet) return;
      blip({ f: 420, to: 150, d: 0.06, g: 0.04, at: 0.22 });
      onDismiss?.(alert.id);
    },
    [phase, blip, onDismiss, alert.id],
  );

  // AUTOPLAY: resolve two, dismiss the third, for ever. Never makes a sound
  // and never calls onAction / onDismiss.
  useEffect(() => {
    if (!idle || phase !== "in") return;
    const t = window.setTimeout(() => (index % 3 === 2 ? dismiss(true) : act(true)), 1500);
    return () => clearTimeout(t);
  }, [idle, phase, index, act, dismiss]);

  /* ---------------------------------------------------------------- flick
     Drag the bar sideways; it follows the finger. Let go fast or far and it
     leaves in that direction at that speed; otherwise it springs back. */
  const drag = useRef<{ id: number; x0: number; x: number; t: number; v: number } | null>(null);
  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!swipe || phase !== "in" || (e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, x0: e.clientX, x: e.clientX, t: e.timeStamp, v: 0 };
    e.currentTarget.dataset.drag = "1";
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dt = Math.max(1, e.timeStamp - d.t);
    d.v = 0.6 * d.v + 0.4 * ((e.clientX - d.x) / dt);
    d.x = e.clientX;
    d.t = e.timeStamp;
    const dx = d.x - d.x0;
    e.currentTarget.style.transform = `translateX(${dx}px) rotate(${dx * 0.018}deg)`;
  };
  const up = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    const el = e.currentTarget;
    delete el.dataset.drag;
    const dx = d.x - d.x0;
    if (Math.abs(dx) > 110 || Math.abs(d.v) > 0.55) {
      const dir = (Math.abs(d.v) > 0.2 ? d.v : dx) > 0 ? 1 : -1;
      // faster throw, shorter exit
      el.style.setProperty("--out", `${Math.round(Math.max(160, Math.min(300, 220 / Math.max(0.6, Math.abs(d.v)))))}ms`);
      el.style.transform = `translateX(${dir * 480}px) rotate(${dir * 9}deg)`;
      setPhase("fling");
      blip({ f: 1800, noise: true, d: 0.05, g: 0.03 });
      onDismiss?.(alert.id);
    } else el.style.transform = "";
  };

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="ial" style={{ "--bg": bg, "--ink": ink, "--ok": TONES.success[0] } as CSSProperties}>
        <div
          ref={bar}
          className="ial-bar"
          data-phase={phase}
          data-resolved={resolved}
          role="group"
          aria-label={resolved ? alert.then.title : alert.title}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={(e) => {
            if (e.key === "Escape") dismiss();
          }}
        >
          <span className="ial-wash" aria-hidden />
          <span className="ial-icon" aria-hidden>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <g className="ial-mark">{alert.tone === "info" ? <path d="M10 9.200v5M10 5.600v.01" /> : <path d="M10 5v5.800M10 14.400v.01" />}</g>
              <path className="ial-check" d="M5.200 10.400l3.300 3.300 6.300-7" />
            </svg>
          </span>
          <span className="ial-text" role="status" aria-live="polite">
            <span className="ial-roll ial-title">
              <span data-on={!resolved}>{alert.title}</span>
              <span data-on={resolved} aria-hidden={!resolved}>{alert.then.title}</span>
            </span>
            <span className="ial-roll ial-body">
              <span data-on={!resolved}>{alert.body}</span>
              <span data-on={resolved} aria-hidden={!resolved}>{alert.then.body}</span>
            </span>
          </span>
          <button type="button" className="ial-act" tabIndex={phase === "in" ? 0 : -1} aria-busy={phase === "work"} onClick={() => act()}>
            <span className="ial-act-label">{alert.action}</span>
            <span className="ial-spin" aria-hidden />
          </button>
          <button type="button" className="ial-x" aria-label="Dismiss" tabIndex={phase === "in" || phase === "done" ? 0 : -1} onClick={() => dismiss()}>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
              <path d="M2.500 2.500l7 7M9.500 2.500l-7 7" />
            </svg>
          </button>
        </div>
        <div className="ial-queue" aria-hidden>
          {alerts.map((a, i) => (
            <i key={a.id} data-on={i === index % n} />
          ))}
        </div>
      </div>
    </>
  );
}

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. Comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 2500);
    };
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    if (io) io.observe(el);
    else seen = true;
    const enter = () => { over = true; clearTimeout(t); update(); };
    const exit = () => { over = false; later(); };
    const fin = () => { focused = true; clearTimeout(t); update(); };
    const fout = (e: FocusEvent) => { focused = el.contains(e.relatedTarget as Node | null); later(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}

const css = `
.ial {
  --spring: cubic-bezier(.3, 1.5, .5, 1);
  position: relative;
  display: grid; justify-items: center; gap: 16px;
  width: 384px; max-width: 100%;
  padding: 22px 0 0;
  font-family: inherit;
  color: var(--ink);
  -webkit-tap-highlight-color: transparent;
}

/* THE BAR. Its width is the whole trick: 384px open, 64px (its own icon) closed. */
.ial-bar {
  position: relative; isolation: isolate; overflow: hidden;
  display: flex; align-items: center; gap: 12px;
  box-sizing: border-box;
  width: 384px; max-width: 100%; height: 64px;
  padding: 0 12px;
  border-radius: 22px;
  background: var(--bg);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .22), inset 0 0 0 1px rgba(0, 0, 0, .06), 0 14px 26px -16px color-mix(in srgb, var(--bg) 80%, #000);
  touch-action: pan-y;
  transition: width 620ms var(--spring), border-radius 400ms ease, transform 520ms var(--spring), background-color 260ms ease, opacity 200ms ease;
}
.ial-bar[data-drag] { transition: none; cursor: grabbing; }
.ial-bar[data-phase="out"], .ial-bar[data-phase="drop"], .ial-bar[data-phase="pop"] {
  width: 64px; border-radius: 32px;
  transition: width 400ms cubic-bezier(.5, -0.2, .3, 1), border-radius 300ms ease, background-color 260ms ease;
}
.ial-bar[data-phase="pop"] { animation: ial-pop 330ms cubic-bezier(.3, 1.6, .5, 1); }
.ial-bar[data-phase="drop"] { animation: ial-fall 360ms 280ms cubic-bezier(.6, 0, 1, .7) forwards; }
.ial-bar[data-phase="fling"] { opacity: 0; transition: transform var(--out, 240ms) cubic-bezier(.2, .6, .4, 1), opacity var(--out, 240ms) ease-in; }
@keyframes ial-pop { 0% { transform: scale(.5); } 100% { transform: scale(1); } }
@keyframes ial-fall { to { transform: translateY(150px) scale(.7); opacity: 0; } }

/* green floods in from the left, over the bar's own colour */
.ial-wash {
  position: absolute; inset: 0; z-index: -1;
  background: var(--ok);
  opacity: 0;
  clip-path: inset(0 100% 0 0);
  transition: opacity 240ms ease, clip-path 0s 240ms;
}
.ial-bar[data-resolved="true"] .ial-wash { opacity: 1; clip-path: inset(0 0 0 0); transition: clip-path 560ms cubic-bezier(.6, 0, .2, 1); }
.ial-bar[data-resolved="true"] { color: #fff; }

.ial-icon {
  flex: none; display: grid; place-items: center;
  width: 40px; height: 40px; border-radius: 50%;
  background: #fff;
  color: var(--bg);
  transition: color 300ms ease 200ms;
}
.ial-bar[data-resolved="true"] .ial-icon { color: var(--ok); }
.ial-icon svg { display: block; }
.ial-mark { transform-origin: 10px 10px; transition: transform 380ms var(--spring), opacity 160ms ease; }
.ial-check { stroke-dasharray: 15; stroke-dashoffset: 15; transition: stroke-dashoffset 0s 300ms; }
.ial-bar[data-resolved="true"] .ial-mark { transform: rotate(120deg) scale(.2); opacity: 0; transition: transform 260ms cubic-bezier(.5, 0, .9, .4), opacity 200ms ease; }
.ial-bar[data-resolved="true"] .ial-check { stroke-dashoffset: 0; transition: stroke-dashoffset 380ms cubic-bezier(.6, 0, .2, 1) 260ms; }

.ial-text { flex: 1; min-width: 0; display: grid; gap: 5px; transition: opacity 160ms ease; }
.ial-roll { display: grid; overflow: hidden; }
.ial-roll > span {
  grid-area: 1 / 1;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  padding: 1px 0;
  opacity: 0; transform: translateY(110%);
  transition: transform 220ms cubic-bezier(.5, 0, 1, .6), opacity 140ms ease;
}
.ial-roll > span:first-child { transform: translateY(-110%); }
.ial-roll > span[data-on="true"] { opacity: 1; transform: none; transition: transform 520ms var(--spring) 220ms, opacity 200ms ease 220ms; }
.ial-body > span[data-on="true"] { transition-delay: 290ms; }
.ial-title { font-size: 14.5px; font-weight: 500; line-height: 1.1; letter-spacing: -0.012em; }
.ial-body { font-size: 12.5px; font-weight: 400; line-height: 1.1; opacity: .82; }

.ial-act {
  position: relative; flex: none;
  display: grid; place-items: center;
  height: 34px; max-width: 140px; padding: 0 14px;
  border: 0; border-radius: 17px;
  background: #fff; color: #17181a;
  font: inherit; font-size: 13px; font-weight: 500; letter-spacing: -0.005em; white-space: nowrap;
  cursor: pointer;
  transition: transform 260ms var(--spring), max-width 460ms var(--spring), padding 460ms var(--spring), margin 460ms var(--spring), opacity 160ms ease;
}
.ial-act:active { transform: scale(.95); }
.ial-act-label { transition: opacity 140ms ease, transform 260ms var(--spring); }
.ial-spin {
  position: absolute; width: 14px; height: 14px; border-radius: 50%;
  border: 2px solid rgba(23, 24, 26, .16); border-top-color: #17181a;
  opacity: 0; transform: scale(.4);
  transition: opacity 140ms ease, transform 300ms var(--spring);
}
.ial-bar[data-phase="work"] .ial-act-label { opacity: 0; transform: scale(.8); }
.ial-bar[data-phase="work"] .ial-spin { opacity: 1; transform: none; animation: ial-turn 620ms linear infinite; }
@keyframes ial-turn { to { rotate: 360deg; } }
/* once it's resolved there is nothing left to press: the button folds away and the words get the room */
.ial-bar[data-resolved="true"] .ial-act { max-width: 0; padding: 0; margin-left: -12px; opacity: 0; pointer-events: none; overflow: hidden; }

.ial-x {
  flex: none; display: grid; place-items: center;
  width: 28px; height: 28px; padding: 0;
  border: 0; border-radius: 50%;
  background: transparent; color: inherit;
  opacity: .7; cursor: pointer;
  transition: opacity 140ms ease, background-color 140ms ease, transform 260ms var(--spring);
}
.ial-x:hover { opacity: 1; background: rgba(255, 255, 255, .2); }
.ial-x:active { transform: scale(.88); }
.ial-x svg { display: block; }
.ial-act:focus-visible, .ial-x:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.ial-act:focus-visible { outline-color: #fff; }

/* closed: only the icon is left */
.ial-bar[data-phase="out"] > :not(.ial-icon):not(.ial-wash),
.ial-bar[data-phase="drop"] > :not(.ial-icon):not(.ial-wash),
.ial-bar[data-phase="pop"] > :not(.ial-icon):not(.ial-wash) { opacity: 0; pointer-events: none; transition: opacity 110ms ease; }
.ial-bar[data-phase="in"] > .ial-text, .ial-bar[data-phase="in"] > .ial-act, .ial-bar[data-phase="in"] > .ial-x { transition-delay: 160ms; }

/* how many are waiting, and which one this is */
.ial-queue { display: flex; gap: 5px; height: 6px; }
.ial-queue i { display: block; width: 6px; height: 6px; border-radius: 3px; background: rgba(0, 0, 0, .14); transition: width 460ms var(--spring), background-color 240ms ease; }
.ial-queue i[data-on="true"] { width: 18px; background: #17181a; }

@media (prefers-reduced-motion: reduce) {
  .ial-bar, .ial-bar[data-phase] { width: 384px; border-radius: 22px; animation: none; transition: opacity 160ms ease, background-color 160ms ease; }
  .ial-bar[data-phase="out"], .ial-bar[data-phase="drop"], .ial-bar[data-phase="fling"] { opacity: 0; }
  .ial-wash, .ial-bar[data-resolved="true"] .ial-wash { clip-path: none; transition: opacity 160ms ease; }
  .ial-roll > span, .ial-roll > span:first-child, .ial-roll > span[data-on="true"] { transform: none; transition: opacity 160ms ease; }
  .ial-mark, .ial-check, .ial-act, .ial-queue i, .ial-spin { transition: opacity 160ms ease; }
}
`;
