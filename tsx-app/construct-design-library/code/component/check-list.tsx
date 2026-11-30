"use client";
// Construct Design · check-list. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=check-list

/**
 * CHECK LIST
 *
 * A task list where checking a task is one stroke of a pen. The box fills,
 * the tick draws itself, and the same line keeps going: it flicks out of the
 * box and runs through the task as the strike-through, greying the words as
 * it passes. Uncheck and the pen pulls back into the box. Each tick plays a
 * note a step higher than the last, the progress bar springs forward, and
 * when the list is done the count turns into a check.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <CheckList title="Launch checklist" items={[{ label: "Write the changelog", done: true }, …]} />
 *
 * Props
 *   title     the list's name                                   "Launch checklist"
 *   items     { label, done? }[]                                five launch tasks
 *   tone      the filled boxes and the progress bar             "#17181a"
 *   doneTone  the bar and the count when everything is ticked   "#1f9d55"
 *   autoplay  ticks itself, task by task, while idle            true
 *   sound     a pen scratch and a rising note per tick          true
 *   onChange  called with the done flags after each change
 *
 * Demo: when every task is ticked, the list goes back to how it started
 * 2.2s later so the next visitor can try it. Delete the effect marked DEMO
 * RESET to keep it done.
 *
 * Idle: while nobody is touching it (and it is on screen) the pen works
 * down the list by itself, silently, and stops the moment the pointer
 * arrives. `autoplay={false}` turns that off.
 *
 * Keyboard: every row is a real checkbox: Tab between them, Space toggles.
 * Reduced motion: the tick and the strike appear at once, nothing bounces.
 */

import { useEffect, useId, useRef, useState, type CSSProperties, type RefObject } from "react";

type Item = { label: string; done?: boolean };
type Props = {
  title?: string;
  items?: Item[];
  tone?: string;
  doneTone?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (done: boolean[]) => void;
};

const DEFAULT_ITEMS: Item[] = [
  { label: "Write the changelog", done: true },
  { label: "Record the demo video", done: true },
  { label: "Update the pricing page" },
  { label: "Schedule the newsletter" },
  { label: "Tell the team in #launch" },
];

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
type Voice = { f: number; to?: number; ms?: number; gain?: number; wave?: OscillatorType; noise?: boolean; q?: number; at?: number };
let audio: AudioContext | null = null;
function voice(v: Voice) {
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
    const t = ac.currentTime + 0.004 + (v.at ?? 0) / 1000;
    const d = Math.min(60, v.ms ?? 30) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, v.gain ?? 0.03), t + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    let src: AudioScheduledSourceNode;
    if (v.noise) {
      const len = Math.ceil(ac.sampleRate * d);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
      const s = ac.createBufferSource();
      s.buffer = buf;
      const bp = ac.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = v.f;
      bp.Q.value = v.q ?? 1.4;
      s.connect(bp);
      bp.connect(env);
      src = s;
    } else {
      const o = ac.createOscillator();
      o.type = v.wave ?? "sine";
      o.frequency.setValueAtTime(v.f, t);
      if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, t + d);
      o.connect(env);
      src = o;
    }
    src.start(t);
    src.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the control */
  }
}

// A major pentatonic run: each tick lands a step higher.
const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

// One stroke, in the row's own coordinates (the box is 0–20 × 0–20, the text
// starts at x = 32): the tick, a flick up and over, then straight through the
// words at their middle.
// The whole stroke is drawn in a 20-unit box and shown S times larger, so the
// pen, the box and the words grow together.
const S = 1.3;
const GAP = 14; // px between the box and the words
const TEXT_X = (20 * S + GAP) / S;
const MID_Y = 11;
const strokeFor = (w: number) =>
  `M5 10.6 L8.7 14.2 L15.2 6.4 C18.6 2.2 23.4 ${MID_Y - 1.2} ${TEXT_X - 2} ${MID_Y} L${TEXT_X + w + 2} ${MID_Y}`;

const TICK_LEN = Math.hypot(3.7, 3.6) + Math.hypot(6.5, 7.8);

const easeOut = (t: number) => 1 - Math.pow(1 - t, 2.6);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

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

export default function CheckList({
  title = "Launch checklist",
  items = DEFAULT_ITEMS,
  tone = "#17181a",
  doneTone = "#1f9d55",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const initial = useRef(items.map((it) => !!it.done));
  const [done, setDone] = useState<boolean[]>(() => initial.current);
  const [widths, setWidths] = useState<number[]>(() => items.map((it) => it.label.length * 7.4));
  const prog = useRef<number[]>(initial.current.map((d) => (d ? 1 : 0)));
  const lens = useRef<number[]>([]);
  const raf = useRef<number[]>([]);
  const reduced = useRef(false);
  const grey = useRef<(SVGPathElement | null)[]>([]);
  const white = useRef<(SVGPathElement | null)[]>([]);
  const over = useRef<(HTMLSpanElement | null)[]>([]);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const rows = useRef<(HTMLLabelElement | null)[]>([]);
  const root = useRef<HTMLDivElement>(null);
  const live = useRef({ sound, onChange });
  live.current = { sound, onChange };

  const count = done.filter(Boolean).length;
  const all = items.length > 0 && count === items.length;

  // Paint row i with the pen p of the way along (0 = clean, 1 = struck).
  const apply = (i: number, p: number) => {
    const L = lens.current[i];
    const g = grey.current[i];
    const w = white.current[i];
    const o = over.current[i];
    if (!L || !g || !w || !o) return;
    const drawn = p * L;
    const tw = widths[i] ?? 0;
    // The flick between the box and the words is a comet tail: it is only
    // there while the pen passes, and the tick and the strike stay.
    const B = L - (tw + 4);
    const tail = Math.min(B, Math.max(TICK_LEN, drawn - 18));
    const dash = drawn <= TICK_LEN ? `${drawn} ${L * 2}` : `${TICK_LEN} ${tail - TICK_LEN} ${drawn - tail} ${L * 2}`;
    for (const el of [g, w]) {
      el.style.strokeDasharray = dash;
      el.style.strokeDashoffset = "0";
      el.style.visibility = drawn < 0.5 ? "hidden" : "visible";
    }
    const reveal = tw > 0 ? Math.min(1, Math.max(0, (drawn - (L - tw - 2)) / tw)) : 0;
    o.style.clipPath = `inset(-2px ${((1 - reveal) * 100).toFixed(2)}% -2px 0)`;
    // The black words are cut away exactly where the grey ones have appeared, so it works on any ground.
    const base = words.current[i];
    if (base) base.style.clipPath = `inset(-2px 0 -2px ${(reveal * 100).toFixed(2)}%)`;
  };

  // Measure the words so the strike is exactly as long as they are.
  useEffect(() => {
    const measure = () =>
      setWidths((old) => {
        const next = items.map((_, i) => {
          const el = words.current[i];
          return el ? Math.min(el.scrollWidth, el.clientWidth || el.scrollWidth) / S : old[i] ?? 0;
        });
        return next.every((v, i) => Math.abs(v - (old[i] ?? -1)) < 0.5) ? old : next;
      });
    measure();
    const ro = new ResizeObserver(measure);
    words.current.forEach((el) => el && ro.observe(el));
    return () => ro.disconnect();
  }, [items]);

  useEffect(() => {
    items.forEach((_, i) => {
      lens.current[i] = grey.current[i]?.getTotalLength() ?? 0;
      apply(i, prog.current[i] ?? 0);
    });
  }, [widths]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const r = raf.current;
    return () => {
      mq.removeEventListener("change", on);
      r.forEach((id) => cancelAnimationFrame(id));
    };
  }, []);

  // Move row i's pen to `to`, from wherever it is now (so it's interruptible).
  const run = (i: number, to: number) => {
    cancelAnimationFrame(raf.current[i] ?? 0);
    const from = prog.current[i] ?? 0;
    if (reduced.current) {
      prog.current[i] = to;
      apply(i, to);
      return;
    }
    const checking = to > from;
    const dur = (checking ? 720 : 340) * Math.max(0.35, Math.abs(to - from));
    const ease = checking ? easeOut : easeInOut;
    const t0 = performance.now();
    const frame = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const p = from + (to - from) * ease(t);
      prog.current[i] = p;
      apply(i, p);
      if (t < 1) raf.current[i] = requestAnimationFrame(frame);
    };
    raf.current[i] = requestAnimationFrame(frame);
  };

  const toggle = (i: number, quiet = false) => {
    const next = done.map((d, j) => (j === i ? !d : d));
    const on = next[i];
    setDone(next);
    if (!quiet) live.current.onChange?.(next);
    run(i, on ? 1 : 0);
    const n = next.filter(Boolean).length;
    if (on && !reduced.current) {
      rows.current[i]?.animate(
        [{ transform: "translateX(0)" }, { transform: "translateX(3px)", offset: 0.35 }, { transform: "translateX(0)" }],
        { duration: 420, easing: "cubic-bezier(.3,1.4,.5,1)" },
      );
    }
    if (!live.current.sound || quiet) return;
    if (on) {
      voice({ f: 2600, ms: 46, gain: 0.02, noise: true, q: 0.9 });
      voice({ f: NOTES[Math.min(NOTES.length - 1, n - 1)], ms: 55, gain: 0.03, wave: "triangle", at: 40 });
      if (n === items.length) {
        voice({ f: NOTES[Math.min(NOTES.length - 1, n + 1)], ms: 60, gain: 0.026, wave: "triangle", at: 420 });
        voice({ f: NOTES[Math.min(NOTES.length - 1, n + 3)], ms: 60, gain: 0.022, wave: "triangle", at: 510 });
      }
    } else {
      voice({ f: 420, to: 300, ms: 28, gain: 0.025 });
    }
  };

  // DEMO RESET: a finished list goes back to how it started after 2.2s.
  useEffect(() => {
    if (!all) return;
    const id = window.setTimeout(() => {
      const start = initial.current;
      setDone(start);
      start.forEach((d, i) => run(i, d ? 1 : 0));
    }, 2200);
    return () => clearTimeout(id);
  }, [all]);

  /* SELF-PLAY: while idle, tick the next open task, silently (the DEMO RESET
     above then starts the list over). Delete this effect and `useIdle` to
     keep it still. */
  const idle = useIdle(root, autoplay);
  const self = useRef({ toggle, done });
  self.current = { toggle, done };
  useEffect(() => {
    if (!idle) return;
    const step = () => {
      const next = self.current.done.findIndex((d) => !d);
      if (next >= 0) self.current.toggle(next, true);
    };
    const first = window.setTimeout(step, 500);
    const id = window.setInterval(step, 1250);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [idle]);

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="ckl"
        data-all={all}
        style={{ "--ckl-tone": tone, "--ckl-done": doneTone, "--ckl-p": items.length ? count / items.length : 0 } as CSSProperties}
      >
        <div className="ckl-head">
          <span className="ckl-title" id={`${uid}-t`}>
            {title}
          </span>
          <span className="ckl-count" aria-live="polite">
            <span className="ckl-count-n" data-show={!all}>
              {count} of {items.length}
            </span>
            <span className="ckl-count-done" data-show={all}>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden>
                <path d="M3.5 8.4 6.6 11.4 12.6 4.8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All done
            </span>
          </span>
        </div>
        <div className="ckl-bar" aria-hidden>
          <span />
        </div>

        <ul className="ckl-list" aria-labelledby={`${uid}-t`}>
          {items.map((it, i) => (
            <li key={`${i}-${it.label}`}>
              <label
                className="ckl-row"
                data-done={done[i]}
                ref={(el) => {
                  rows.current[i] = el;
                }}
              >
                <input className="ckl-input" type="checkbox" checked={done[i] ?? false} onChange={() => toggle(i)} />
                <svg className="ckl-ink" width={20 * S} height={20 * S} viewBox="0 0 20 20" aria-hidden>
                  <defs>
                    <clipPath id={`${uid}-c${i}`}>
                      <rect x="0" y="0" width="20" height="20" rx="6" />
                    </clipPath>
                  </defs>
                  <rect className="ckl-box" x="0.75" y="0.75" width="18.5" height="18.5" rx="5.6" />
                  <path
                    ref={(el) => {
                      grey.current[i] = el;
                    }}
                    className="ckl-pen ckl-pen-grey"
                    d={strokeFor(widths[i] ?? 0)}
                    style={{ visibility: initial.current[i] ? "visible" : "hidden" }}
                  />
                  <path
                    ref={(el) => {
                      white.current[i] = el;
                    }}
                    className="ckl-pen ckl-pen-white"
                    d={strokeFor(widths[i] ?? 0)}
                    clipPath={`url(#${uid}-c${i})`}
                    style={{ visibility: initial.current[i] ? "visible" : "hidden" }}
                  />
                </svg>
                <span className="ckl-text">
                  <span
                    className="ckl-words"
                    ref={(el) => {
                      words.current[i] = el;
                    }}
                  >
                    {it.label}
                  </span>
                  <span
                    className="ckl-words ckl-words-done"
                    aria-hidden
                    ref={(el) => {
                      over.current[i] = el;
                    }}
                    style={{ clipPath: initial.current[i] ? "inset(-2px 0% -2px 0)" : "inset(-2px 100% -2px 0)" }}
                  >
                    {it.label}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const css = `
.ckl {
  --ckl-ink: #17181a;
  --ckl-mute: #9b9b98;
  width: min(366px, 100%);
  padding: 0;
  font-family: inherit;
  color: var(--ckl-ink);
  -webkit-tap-highlight-color: transparent;
}
.ckl-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 10px;
}
.ckl-title { font-size: 15px; font-weight: 500; letter-spacing: -0.01em; color: #5d5d5b; }
.ckl-count {
  position: relative;
  display: grid;
  justify-items: end;
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: #737270;
}
.ckl-count > span {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: opacity 220ms ease, transform 420ms cubic-bezier(.3,1.5,.5,1);
}
.ckl-count > span[data-show="false"] { opacity: 0; transform: translateY(6px) scale(.9); }
.ckl-count-done { color: var(--ckl-done); }
.ckl-bar {
  height: 4px;
  margin: 12px 10px 10px;
  border-radius: 4px;
  background: rgba(23,24,26,.09);
  overflow: hidden;
}
.ckl-bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--ckl-tone);
  transform-origin: 0 50%;
  transform: scaleX(var(--ckl-p));
  transition: transform 620ms cubic-bezier(.3,1.25,.5,1), background-color 400ms ease;
}
.ckl[data-all="true"] .ckl-bar > span { background: var(--ckl-done); }
.ckl-list { list-style: none; margin: 0; padding: 0; }
.ckl-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  height: 46px;
  padding: 0 10px;
  border-radius: 13px;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  transition: background-color 160ms ease;
}
.ckl-row:hover { background: rgba(23,24,26,.045); }
.ckl-input {
  position: absolute;
  inset: 0;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.ckl-ink {
  position: relative;
  z-index: 1;
  flex: none;
  overflow: visible;
  pointer-events: none;
}
.ckl-box {
  fill: transparent;
  stroke: #bdbdba;
  stroke-width: 1.3;
  transform-origin: 10px 10px;
  transition: fill 160ms ease, stroke 160ms ease, transform 380ms cubic-bezier(.3,1.6,.5,1);
}
.ckl-row:hover .ckl-box { stroke: #a9a9a6; }
.ckl-row[data-done="true"] .ckl-box { fill: var(--ckl-tone); stroke: var(--ckl-tone); }
.ckl-row:active .ckl-box { transform: scale(.86); }
.ckl-input:focus-visible + .ckl-ink .ckl-box { stroke: var(--ckl-tone); stroke-width: 2; }
.ckl-input:focus-visible ~ .ckl-text { text-decoration: underline; text-decoration-color: #cfcfcc; text-underline-offset: 4px; }
.ckl-pen {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.ckl-pen-grey { stroke: #a3a3a0; stroke-width: 1.6; }
.ckl-pen-white { stroke: #fff; stroke-width: 2.1; }
.ckl-text {
  position: relative;
  min-width: 0;
  flex: 1;
  font-size: 18.5px;
  font-weight: 450;
  letter-spacing: -0.012em;
  line-height: 26px;
  height: 26px;
}
.ckl-words {
  display: block;
  max-width: 100%;
  width: max-content;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ckl-words-done {
  position: absolute;
  inset: 0 auto 0 0;
  color: var(--ckl-mute);
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .ckl-bar > span, .ckl-box, .ckl-count > span { transition: none; }
}
`;
