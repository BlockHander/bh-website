"use client";
// Construct Design · confirm-pop. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=confirm-pop

/**
 * CONFIRM POP
 *
 * A destructive button that asks "are you sure?" by dividing in two. Press
 * it and the pill pulls apart like a drop of liquid: a thread stretches
 * between the halves, snaps, and you are holding two buttons, a pale "Keep"
 * and a red "Delete". Keep (or wait, or Escape) and they snap back into one.
 * Delete and the red half swallows the other, says so, and settles back.
 * No modal, no popover, nothing to position.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ConfirmPop label="Delete project" onConfirm={() => remove(id)} />
 *
 * Props
 *   label         the button at rest                              "Delete project"
 *   confirmLabel  the half that does it                           "Delete"
 *   cancelLabel   the half that backs out                         "Keep"
 *   doneLabel     what it says once done                          "Deleted"
 *   tone          the danger colour                               "#e5484d"
 *   timeout       ms before an unanswered question closes itself  4000
 *   autoplay      asks and answers itself while idle              true
 *   sound         a pop when it divides, a click when it closes   true
 *   onConfirm     called when the red half is pressed
 *   onCancel      called when it closes without deleting
 *
 * Demo: 1.9s after "Deleted" the button goes back to rest so the next
 * visitor can try it. Delete the effect marked DEMO RESET to keep it done.
 *
 * Idle: while nobody is touching it (and it is on screen) it divides, backs
 * out, divides again and deletes, silently, and stops the moment the pointer
 * arrives. `autoplay={false}` turns that off.
 *
 * Keyboard: Enter or Space divides it and focus lands on Keep, the safe
 * half; Tab reaches Delete; Escape closes it and gives the focus back.
 * Reduced motion: the halves swap in place, no liquid, nothing plays itself.
 */

import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from "react";

type Props = {
  label?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  doneLabel?: string;
  tone?: string;
  timeout?: number;
  autoplay?: boolean;
  sound?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
};
type Phase = "rest" | "ask" | "done";

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
let audio: AudioContext | null = null;
function blip(f: number, to: number, ms = 40, gain = 0.035, at = 0) {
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
    const d = Math.min(60, ms) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, gain), t + 0.004);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = "sine";
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(to, t + d);
    o.connect(env);
    o.start(t);
    o.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the button */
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

export default function ConfirmPop({
  label = "Delete project",
  confirmLabel = "Delete",
  cancelLabel = "Keep",
  doneLabel = "Deleted",
  tone = "#e5484d",
  timeout = 4000,
  autoplay = true,
  sound = true,
  onConfirm,
  onCancel,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLButtonElement>(null);
  const keep = useRef<HTMLButtonElement>(null);
  const goo = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [phase, setPhase] = useState<Phase>("rest");
  const [press, setPress] = useState<"" | "main" | "a" | "b">("");
  const phaseRef = useRef<Phase>("rest");
  phaseRef.current = phase;

  const hasFocus = () => !!root.current && root.current.contains(document.activeElement);
  const ask = (byUser: boolean) => {
    if (phaseRef.current !== "rest") return;
    const refocus = byUser && hasFocus();
    setPhase("ask");
    if (byUser && sound) blip(240, 520, 46, 0.04);
    if (refocus) requestAnimationFrame(() => keep.current?.focus({ preventScroll: true }));
  };
  const back = (byUser: boolean) => {
    if (phaseRef.current !== "ask") return;
    const refocus = hasFocus();
    setPhase("rest");
    if (byUser) {
      if (sound) blip(520, 300, 30, 0.03);
      onCancel?.();
    }
    if (refocus) requestAnimationFrame(() => main.current?.focus({ preventScroll: true }));
  };
  const confirm = (byUser: boolean) => {
    if (phaseRef.current !== "ask") return;
    setPhase("done");
    if (byUser) {
      if (sound) {
        blip(440, 220, 50, 0.045);
        blip(180, 90, 60, 0.04, 70);
      }
      onConfirm?.();
    }
  };

  // An unanswered question closes itself (the bar on the red half is the clock).
  useEffect(() => {
    if (phase !== "ask") return;
    const t = setTimeout(() => back(false), timeout);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, timeout]);

  /* DEMO RESET: after "Deleted", go back to rest so it can be played again. */
  useEffect(() => {
    if (phase !== "done") return;
    const t = setTimeout(() => setPhase("rest"), 1900);
    return () => clearTimeout(t);
  }, [phase]);

  /* SELF-PLAY: while idle it divides, backs out, divides again and deletes,
     silently. Delete this effect (and `useIdle`) to keep it still. */
  const idle = useIdle(root, autoplay);
  const act = useRef({ ask, back, confirm });
  act.current = { ask, back, confirm };
  useEffect(() => {
    if (!idle) return;
    let t: ReturnType<typeof setTimeout>;
    const tap = (who: "main" | "a" | "b", then: () => void) => {
      setPress(who);
      t = setTimeout(() => {
        setPress("");
        then();
      }, 150);
    };
    const script: [number, () => void][] = [
      [700, () => tap("main", () => act.current.ask(false))],
      [1700, () => tap("a", () => act.current.back(false))],
      [1500, () => tap("main", () => act.current.ask(false))],
      [1500, () => tap("b", () => act.current.confirm(false))],
      [3300, () => undefined],
    ];
    let i = 0;
    const next = () => {
      const [wait, run] = script[i % script.length] ?? [1000, () => undefined];
      t = setTimeout(() => {
        run();
        i++;
        next();
      }, wait);
    };
    next();
    return () => {
      clearTimeout(t);
      setPress("");
      setPhase("rest");
    };
  }, [idle]);

  const hold = (who: "main" | "a" | "b") => ({
    onPointerDown: () => setPress(who),
    onPointerUp: () => setPress(""),
    onPointerLeave: () => setPress(""),
    onPointerCancel: () => setPress(""),
  });

  return (
    <div
      ref={root}
      className="cfp"
      data-phase={phase}
      data-press={press || undefined}
      style={{ "--cfp-tone": tone, "--cfp-timeout": `${timeout}ms` } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "Escape" && phase === "ask") {
          e.stopPropagation();
          back(true);
        }
      }}
    >
      <style>{css}</style>
      <div className="cfp-stage">
        {/* The liquid: two blobs under a blur-and-threshold filter. No text in here. */}
        <svg className="cfp-defs" width="0" height="0" aria-hidden="true" focusable="false">
          <filter id={goo} x="-10%" y="-60%" width="120%" height="220%" colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="b" />
            <feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10" />
          </filter>
        </svg>
        <div className="cfp-goo" style={{ filter: `url(#${goo})` }} aria-hidden="true">
          <i className="cfp-blob cfp-a" />
          <i className="cfp-blob cfp-b" />
        </div>

        <button ref={main} type="button" className="cfp-btn cfp-main" aria-expanded={phase === "ask"} tabIndex={phase === "rest" ? 0 : -1} onClick={() => ask(true)} {...hold("main")}>
          <svg viewBox="0 0 20 20" aria-hidden="true">
            <path d="M4.5 6h11M8 6V4.6c0-.6.4-1.1 1-1.1h2c.6 0 1 .5 1 1.1V6M6 6l.6 8.9c.1.9.8 1.6 1.7 1.6h3.4c.9 0 1.600-.7 1.700-1.600L14 6" />
          </svg>
          {label}
        </button>
        <div className="cfp-pair" role="group" aria-label={`${label}?`}>
          <button ref={keep} type="button" className="cfp-btn cfp-keep" tabIndex={phase === "ask" ? 0 : -1} onClick={() => back(true)} {...hold("a")}>
            {cancelLabel}
          </button>
          <button type="button" className="cfp-btn cfp-yes" tabIndex={phase === "ask" ? 0 : -1} onClick={() => confirm(true)} {...hold("b")}>
            <i className="cfp-clock" aria-hidden="true" />
            <span>{confirmLabel}</span>
          </button>
        </div>
        <div className="cfp-btn cfp-done" role="status">
          {phase === "done" && (
            <>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path className="cfp-tick" d="M5 10.4 8.6 14 15 6.6" pathLength={1} />
              </svg>
              {doneLabel}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const SPRING = "cubic-bezier(0.3, 1.65, 0.45, 1)";

const css = `
.cfp { width: 100%; display: grid; place-items: center; container-type: inline-size; font-family: inherit; }
.cfp-stage {
  position: relative; width: clamp(216px, 56cqi, 310px); height: clamp(56px, 14.4cqi, 78px); container-type: inline-size;
  font-size: clamp(16px, 4.2cqi, 22px); font-weight: 500; letter-spacing: -0.012em;
  /* where the two halves are, in hundredths of the stage's width */
  --cfp-ax: 0; --cfp-aw: 64; --cfp-bx: 36; --cfp-bw: 64; --cfp-ac: #17181a; --cfp-bc: #17181a;
}
.cfp[data-phase="ask"] .cfp-stage { --cfp-ax: -10; --cfp-aw: 41; --cfp-bx: 44; --cfp-bw: 66; --cfp-ac: #fff; --cfp-bc: var(--cfp-tone); }
.cfp[data-phase="done"] .cfp-stage { --cfp-ax: 30; --cfp-aw: 40; --cfp-bx: 2; --cfp-bw: 96; --cfp-ac: var(--cfp-tone); --cfp-bc: var(--cfp-tone); }
.cfp-defs { position: absolute; }
.cfp-goo { position: absolute; inset: -12px -16cqi; pointer-events: none; }
.cfp-blob {
  position: absolute; top: 12px; bottom: 12px; border-radius: 999px;
  transition: left 0.62s ${SPRING}, width 0.62s ${SPRING}, background 0.3s ease, transform 0.22s ${SPRING};
}
.cfp-a { left: calc((var(--cfp-ax) + 16) * 1cqi); width: calc(var(--cfp-aw) * 1cqi); background: var(--cfp-ac); }
.cfp-b { left: calc((var(--cfp-bx) + 16) * 1cqi); width: calc(var(--cfp-bw) * 1cqi); background: var(--cfp-bc); }
.cfp[data-press="main"] .cfp-blob { transform: scale(0.965, 0.9); }
.cfp[data-press="a"] .cfp-a, .cfp[data-press="b"] .cfp-b { transform: scale(0.94, 0.9); }

.cfp-btn {
  all: unset; box-sizing: border-box; position: absolute; top: 0; bottom: 0; display: flex; align-items: center; justify-content: center; gap: 0.5em;
  border-radius: 999px; white-space: nowrap; cursor: pointer; -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none;
  transition: opacity 0.16s ease, transform 0.5s ${SPRING}, left 0.62s ${SPRING}, width 0.62s ${SPRING}, visibility 0s linear 0.16s;
}
.cfp-btn svg { width: 1.08em; height: 1.08em; flex: none; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.cfp-btn:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }
.cfp-main { left: 0; width: 100%; color: #fff; }
.cfp-pair { display: contents; }
.cfp-keep { left: calc(var(--cfp-ax) * 1cqi); width: calc(var(--cfp-aw) * 1cqi); color: #17181a; }
.cfp-yes { left: calc(var(--cfp-bx) * 1cqi); width: calc(var(--cfp-bw) * 1cqi); color: #fff; overflow: hidden; }
.cfp-yes span { position: relative; }
.cfp-done { left: 0; width: 100%; color: #fff; cursor: default; pointer-events: none; }
.cfp-main, .cfp-keep, .cfp-yes, .cfp-done { opacity: 0; visibility: hidden; transform: scale(0.8); pointer-events: none; }
.cfp[data-phase="rest"] .cfp-main, .cfp[data-phase="ask"] .cfp-keep, .cfp[data-phase="ask"] .cfp-yes, .cfp[data-phase="done"] .cfp-done {
  opacity: 1; visibility: visible; transform: none; transition-delay: 0.12s, 0.1s, 0s, 0s, 0s;
}
.cfp[data-phase="rest"] .cfp-main, .cfp[data-phase="ask"] .cfp-keep, .cfp[data-phase="ask"] .cfp-yes { pointer-events: auto; }
.cfp[data-press="main"] .cfp-main, .cfp[data-press="a"] .cfp-keep, .cfp[data-press="b"] .cfp-yes { transform: scale(0.95); transition-delay: 0s; transition-duration: 0.12s; }

/* the clock: a darker wash that drains off the red half */
.cfp-clock { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.11); transform-origin: 100% 50%; transform: scaleX(1); }
.cfp[data-phase="ask"] .cfp-clock { transform: scaleX(0); transition: transform var(--cfp-timeout) linear 0.3s; }
.cfp-tick { stroke-dasharray: 1; stroke-dashoffset: 1; animation: cfp-draw 0.34s 0.22s cubic-bezier(0.5, 0, 0.2, 1) forwards; }
@keyframes cfp-draw { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) {
  .cfp-blob, .cfp-btn { transition: opacity 0.12s ease, background 0.12s ease, visibility 0s; }
  .cfp-tick { animation: none; stroke-dashoffset: 0; }
  .cfp[data-phase="ask"] .cfp-clock { transition: none; transform: scaleX(1); opacity: 0; }
}
`;
