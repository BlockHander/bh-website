"use client";
// Construct Design · tooltip-follow. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tooltip-follow

/**
 * TOOLTIP FOLLOW
 *
 * A floating format bar with one tooltip that travels. Rest on a button and
 * the tooltip appears after a short wait; then move along the bar and the
 * same tooltip slides from button to button instead of popping each time. It
 * stretches a little with its speed, its width springs to fit the new label,
 * the label slides in from the side you came from, and its little arrow
 * trails behind on a softer spring, so it feels like one object being pulled
 * along. Leave the bar and come back quickly: it's still warm, no wait.
 * Each button has its own note, so sweeping across plays a little run.
 *
 * The buttons are real: they format the selected words under the bar. Left
 * alone, the tooltip walks the bar by itself and presses a button or two.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. Change the
 * TOOLS list for your own buttons; the tooltip measures every label itself.
 *
 *   <TooltipFollow accent="#2f6bff" delay={450} />
 *
 * Props
 *   accent    the text selection and the focus ring                 "#2f6bff"
 *   delay     the wait before the first tooltip, in ms              450
 *   tone      the tooltip: "dark" or "light"                         "dark"
 *   sample    the words under the bar                               "Churn fell to 2.1%"
 *   autoplay  walk the bar while nobody touches it                  true
 *   sound     a soft note per button as the tooltip arrives          true
 *
 * Keyboard: Tab into the toolbar, ←/→ (Home/End) move between buttons and
 * the tooltip follows focus at once; Space/Enter toggles; Esc hides the
 * tooltip. Touch: a long press shows it, a tap formats. Reduced motion: the
 * tooltip jumps from button to button with a quick fade, no stretch, and
 * nothing plays on its own.
 */

import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  accent?: string;
  delay?: number;
  tone?: "dark" | "light";
  sample?: string;
  autoplay?: boolean;
  sound?: boolean;
};

type Mark = "bold" | "italic" | "underline" | "strike" | "link" | "code" | "list" | "comment";
type Tool = { id: Mark; label: string; keys: string[]; icon: ReactNode; group: number };

const TOOLS: Tool[] = [
  { id: "bold", label: "Bold", keys: ["⌘", "B"], group: 0, icon: <path d="M5 3.2h4.1a2.6 2.6 0 0 1 .9 5.05A2.85 2.85 0 0 1 9.5 13.8H5ZM7 5v2.7h2a1.35 1.35 0 0 0 0-2.7Zm0 4.4V12h2.4a1.3 1.3 0 0 0 0-2.6Z" /> },
  { id: "italic", label: "Italic", keys: ["⌘", "I"], group: 0, icon: <path d="M7 3.2h5.2v1.7h-1.75L8.3 11.6h1.7v1.7H4.8v-1.7h1.75L8.7 4.9H7Z" /> },
  { id: "underline", label: "Underline", keys: ["⌘", "U"], group: 0, icon: <path d="M4.6 3h1.8v4.9a1.6 1.6 0 0 0 3.2 0V3h1.8v4.9a3.4 3.4 0 0 1-6.8 0ZM4 12.4h8V14H4Z" /> },
  { id: "strike", label: "Strikethrough", keys: ["⇧", "⌘", "X"], group: 0, icon: <path d="M8.1 2.8c1.7 0 2.9.8 3.3 2.1l-1.6.6c-.3-.7-.9-1.1-1.8-1.1-1 0-1.6.5-1.6 1.1 0 .4.2.7.6.9H4.7a2.6 2.6 0 0 1-.2-1C4.5 4 6 2.8 8.1 2.8ZM2.8 7.6h10.4v1.5h-2.1c.3.4.4.9.4 1.4 0 1.7-1.5 2.8-3.6 2.8-1.8 0-3.2-.9-3.6-2.4l1.6-.5c.3.9 1 1.3 2 1.3s1.8-.4 1.8-1.2c0-.6-.4-1-1.2-1.4H2.8Z" /> },
  { id: "link", label: "Link", keys: ["⌘", "K"], group: 1, icon: <path d="M6.9 9.1a.85.85 0 0 1 0-1.2l1-1a.85.85 0 0 1 1.2 1.2l-1 1a.85.85 0 0 1-1.2 0Zm-1.8 3.7a2.6 2.6 0 0 1-1.84-4.43l1.4-1.4 1.2 1.2-1.4 1.4a.9.9 0 0 0 1.27 1.27l1.4-1.4 1.2 1.2-1.4 1.4a2.6 2.6 0 0 1-1.83.76Zm4.6-3.7-1.2-1.2 1.4-1.4a.9.9 0 0 0-1.27-1.27l-1.4 1.4-1.2-1.2 1.4-1.4a2.6 2.6 0 1 1 3.67 3.67Z" /> },
  { id: "code", label: "Inline code", keys: ["⌘", "E"], group: 1, icon: <path d="m5.4 4.2 1.2 1.2L4 8l2.6 2.6-1.2 1.2L1.6 8Zm5.2 0L14.4 8l-3.8 3.8-1.2-1.2L12 8 9.4 5.4Z" /> },
  { id: "list", label: "Bulleted list", keys: ["⇧", "⌘", "8"], group: 2, icon: <path d="M2.6 3.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm3 .5h8.2v1.6H5.6Zm-3 3.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm3 .5h8.2v1.6H5.6Zm-3 3.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6Zm3 .5h8.2v1.6H5.6Z" /> },
  { id: "comment", label: "Comment", keys: ["⌥", "⌘", "M"], group: 2, icon: <path d="M3.6 2.8h8.8c.9 0 1.6.7 1.6 1.6v5.6c0 .9-.7 1.6-1.6 1.6H8.2l-3 2.4c-.4.3-.9 0-.9-.5v-1.9h-.7c-.9 0-1.6-.7-1.6-1.6V4.4c0-.9.7-1.6 1.6-1.6Zm.4 1.8v5.2h2V11l1.6-1.2H12V4.6Z" /> },
];

// A pentatonic run, low to high, one note per button.
const NOTES = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export default function TooltipFollow({ accent = "#2f6bff", delay = 450, tone = "dark", sample = "Churn fell to 2.1%", autoplay = true, sound = true }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const tipId = `${uid}-tip`;
  const reduced = useReducedMotion();
  const voice = useSound(sound);
  const quiet = useRef(false); // true while it plays itself: no sound
  const play = useCallback((notes: Parameters<typeof voice>[0]) => {
    if (!quiet.current) voice(notes);
  }, [voice]);
  const root = useRef<HTMLDivElement>(null);

  const [marks, setMarks] = useState<Record<Mark, boolean>>({ bold: false, italic: false, underline: false, strike: false, link: false, code: false, list: false, comment: false });
  const [active, setActive] = useState<number | null>(null); // the button the tooltip is on
  const [shown, setShown] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);
  const [focusIdx, setFocusIdx] = useState(0);

  const bar = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const measures = useRef<(HTMLSpanElement | null)[]>([]);
  const widths = useRef<number[]>([]);

  // The tooltip's own physics: centre x, width, and a trailing caret.
  const phys = useRef({ x: 0, vx: 0, w: 80, vw: 0, cx: 0, vcx: 0, tx: 0, tw: 80, raf: 0, placed: false });
  const timers = useRef({ show: 0, hide: 0, cool: 0 });
  const warm = useRef(false);
  const shownRef = useRef(false);
  shownRef.current = shown;

  // Measure each label once (and again when the fonts arrive).
  useLayoutEffect(() => {
    const read = () => {
      widths.current = measures.current.map((m) => (m ? Math.ceil(m.offsetWidth) : 80));
    };
    read();
    document.fonts?.ready.then(read).catch(() => {});
  }, [tone]);

  const paint = useCallback(() => {
    const el = tip.current;
    const b = bar.current;
    if (!el || !b) return;
    const p = phys.current;
    // Keep the body inside the toolbar's box; the caret still points home.
    const half = p.w / 2;
    const bx = Math.max(half + 2, Math.min(b.offsetWidth - half - 2, p.x));
    const stretch = reduced ? 0 : Math.min(0.18, Math.abs(p.vx) / 4200);
    const caret = Math.max(-half + 10, Math.min(half - 10, p.cx - bx));
    el.style.setProperty("--tf-x", `${bx.toFixed(2)}px`);
    el.style.setProperty("--tf-w", `${p.w.toFixed(2)}px`);
    el.style.setProperty("--tf-sx", (1 + stretch).toFixed(4));
    el.style.setProperty("--tf-sy", (1 - stretch * 0.45).toFixed(4));
    el.style.setProperty("--tf-caret", `${caret.toFixed(2)}px`);
  }, [reduced]);

  const run = useCallback(() => {
    const p = phys.current;
    cancelAnimationFrame(p.raf);
    let last = performance.now();
    const step = (now: number) => {
      let dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        // The body: quick and nearly critical. The caret: softer, it trails.
        p.vx += (-620 * (p.x - p.tx) - 2 * 0.82 * Math.sqrt(620) * p.vx) * h;
        p.x += p.vx * h;
        p.vw += (-700 * (p.w - p.tw) - 2 * 0.9 * Math.sqrt(700) * p.vw) * h;
        p.w += p.vw * h;
        p.vcx += (-300 * (p.cx - p.tx) - 2 * 0.5 * Math.sqrt(300) * p.vcx) * h;
        p.cx += p.vcx * h;
        dt -= h;
      }
      paint();
      const still = Math.abs(p.x - p.tx) + Math.abs(p.w - p.tw) + Math.abs(p.cx - p.tx) < 0.3 && Math.abs(p.vx) + Math.abs(p.vcx) + Math.abs(p.vw) < 3;
      if (still) {
        p.x = p.cx = p.tx;
        p.w = p.tw;
        p.vx = p.vcx = p.vw = 0;
        paint();
        return;
      }
      p.raf = requestAnimationFrame(step);
    };
    p.raf = requestAnimationFrame(step);
  }, [paint]);

  useEffect(() => {
    const p = phys.current;
    const t = timers.current;
    return () => {
      cancelAnimationFrame(p.raf);
      clearTimeout(t.show);
      clearTimeout(t.hide);
      clearTimeout(t.cool);
    };
  }, []);

  // Point the tooltip at button i. If it's already showing it travels; if
  // not, it appears there (after the wait, unless it's still warm).
  const target = useCallback(
    (i: number, instant: boolean) => {
      const b = btns.current[i];
      if (!b) return;
      const t = timers.current;
      clearTimeout(t.hide);
      clearTimeout(t.cool);
      const p = phys.current;
      const centre = b.offsetLeft + b.offsetWidth / 2;
      const w = widths.current[i] ?? 80;
      const show = () => {
        setActive((prev) => {
          if (prev !== null && prev !== i) setDir(i > prev ? 1 : -1);
          return i;
        });
        p.tx = centre;
        p.tw = w;
        if (!shownRef.current || !p.placed || reduced) {
          // Appearing: no travel, it grows in place.
          p.x = p.cx = centre;
          p.w = w;
          p.vx = p.vcx = p.vw = 0;
          p.placed = true;
          paint();
        } else {
          run();
        }
        setShown(true);
        warm.current = true;
        play([{ f: NOTES[i % NOTES.length], d: 0.045, g: 0.022, type: "sine" }]);
      };
      clearTimeout(t.show);
      if (instant || warm.current || shownRef.current) show();
      else t.show = window.setTimeout(show, delay);
    },
    [delay, paint, play, reduced, run],
  );

  const leave = useCallback(() => {
    const t = timers.current;
    clearTimeout(t.show);
    clearTimeout(t.hide);
    t.hide = window.setTimeout(() => {
      setShown(false);
      // Stays warm for a moment: come back quickly and there's no wait.
      clearTimeout(t.cool);
      t.cool = window.setTimeout(() => {
        warm.current = false;
        phys.current.placed = false;
      }, 500);
    }, 120);
  }, []);

  /* a new tone is shown at once: if the tooltip is hidden it appears on a button for a moment (silently) */
  const shownTone = useRef(tone);
  const toneT = useRef(0);
  useEffect(() => {
    if (shownTone.current === tone) return;
    shownTone.current = tone;
    if ((shownRef.current && !toneT.current) || reduced) return; // showing already: it changes on the spot
    const was = quiet.current;
    quiet.current = true;
    target(active ?? 0, true);
    quiet.current = was;
    const tx = phys.current.tx;
    window.clearTimeout(toneT.current);
    toneT.current = window.setTimeout(() => {
      toneT.current = 0;
      if (phys.current.tx === tx && !root.current?.matches(":hover")) leave();
    }, 1300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tone]);
  useEffect(() => () => window.clearTimeout(toneT.current), []);

  const toggle = (m: Mark, i: number) => {
    const on = !marks[m];
    setMarks((s) => ({ ...s, [m]: !s[m] }));
    play(on ? [{ f: NOTES[i % NOTES.length] * 1.5, d: 0.035, g: 0.03, type: "triangle" }] : [{ f: NOTES[i % NOTES.length] * 0.75, d: 0.035, g: 0.025, type: "triangle" }]);
  };

  /* ── Self-play ───────────────────────────────────────────────────────
     While nobody touches it, the tooltip walks the bar and presses a
     button or two. It stops the moment a pointer or focus arrives.
     Demo behaviour: set autoplay={false} to drop it. */
  const api = useRef({ target, leave });
  api.current = { target, leave };
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay || reduced) return;
    const walk = [0, 1, 2, 4, 5, 7, 6, 3, 1, 0];
    const press: Record<number, Mark> = { 0: "bold", 2: "underline", 5: "code", 7: "comment" };
    let run = 0, timer = 0, hands = false, seen = false;
    const wait = (ms: number) => new Promise<void>((res) => window.setTimeout(res, ms));
    const start = () => {
      window.clearTimeout(timer);
      if (hands || !seen) return;
      const me = ++run;
      const ok = () => me === run;
      quiet.current = true;
      void (async () => {
        await wait(600);
        while (ok()) {
          for (let k = 0; k < walk.length && ok(); k++) {
            const i = walk[k];
            api.current.target(i, true);
            await wait(k === 0 ? 900 : 620);
            if (!ok()) return;
            const m = press[i];
            if (m && k < walk.length - 1) {
              btns.current[i]?.setAttribute("data-tap", "");
              setMarks((s) => ({ ...s, [m]: !s[m] }));
              await wait(170);
              btns.current[i]?.removeAttribute("data-tap");
              await wait(430);
            }
          }
          if (!ok()) return;
          api.current.leave();
          await wait(1500);
        }
      })();
    };
    const stop = () => {
      run++;
      window.clearTimeout(timer);
      if (quiet.current) {
        btns.current.forEach((b) => b?.removeAttribute("data-tap"));
        api.current.leave();
      }
      quiet.current = false;
    };
    const enter = () => {
      hands = true;
      stop();
    };
    const away = () => {
      if (el.matches(":hover") || el.querySelector(":focus-visible")) return; // still here
      hands = false;
      window.clearTimeout(timer);
      timer = window.setTimeout(start, 2600);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) timer = window.setTimeout(start, 400);
      else stop();
    }, { threshold: 0.4 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", away);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", away);
    return () => {
      run++;
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", away);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", away);
    };
  }, [autoplay, reduced]);

  // Touch: a long press shows the tooltip without formatting.
  const press = useRef({ timer: 0, long: false });

  const tool = active === null ? TOOLS[0] : TOOLS[active];
  const sel = marks;

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="tf"
        data-tone={tone}
        style={{ "--tf-accent": accent } as CSSProperties}
      >
        <div className="tf-barwrap" ref={bar} onPointerLeave={leave}>
          <div
            className="tf-bar"
            role="toolbar"
            aria-label="Text formatting"
            onKeyDown={(e) => {
              let n = focusIdx;
              if (e.key === "ArrowRight") n = (focusIdx + 1) % TOOLS.length;
              else if (e.key === "ArrowLeft") n = (focusIdx - 1 + TOOLS.length) % TOOLS.length;
              else if (e.key === "Home") n = 0;
              else if (e.key === "End") n = TOOLS.length - 1;
              else if (e.key === "Escape") {
                setShown(false);
                return;
              } else return;
              e.preventDefault();
              setFocusIdx(n);
              btns.current[n]?.focus();
            }}
          >
            {TOOLS.map((t, i) => (
              <span key={t.id} className="tf-slot">
                {i > 0 && TOOLS[i - 1].group !== t.group && <span className="tf-sep" aria-hidden />}
                <button
                  ref={(el) => {
                    btns.current[i] = el;
                  }}
                  type="button"
                  className="tf-btn"
                  tabIndex={i === focusIdx ? 0 : -1}
                  aria-label={t.label}
                  aria-pressed={sel[t.id]}
                  aria-describedby={shown && active === i ? tipId : undefined}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "touch") target(i, false);
                  }}
                  onPointerDown={(e) => {
                    if (e.pointerType !== "touch") return;
                    press.current.long = false;
                    clearTimeout(press.current.timer);
                    press.current.timer = window.setTimeout(() => {
                      press.current.long = true;
                      target(i, true);
                    }, 380);
                  }}
                  onPointerUp={(e) => {
                    if (e.pointerType !== "touch") return;
                    clearTimeout(press.current.timer);
                    if (press.current.long) leave();
                  }}
                  onContextMenu={(e) => press.current.long && e.preventDefault()}
                  onFocus={(e) => {
                    setFocusIdx(i);
                    let kb = true;
                    try {
                      kb = e.currentTarget.matches(":focus-visible");
                    } catch {
                      /* old browsers: treat as keyboard */
                    }
                    if (kb) target(i, true);
                  }}
                  onBlur={(e) => {
                    if (!(e.relatedTarget instanceof Node && bar.current?.contains(e.relatedTarget))) leave();
                  }}
                  onClick={() => {
                    if (press.current.long) {
                      press.current.long = false;
                      return;
                    }
                    toggle(t.id, i);
                  }}
                >
                  <svg viewBox="0 0 16 16" aria-hidden>
                    {t.icon}
                  </svg>
                </button>
              </span>
            ))}
          </div>

          {/* the one tooltip */}
          <div ref={tip} id={tipId} role="tooltip" className="tf-tip" data-shown={shown} aria-hidden={!shown}>
            <span className="tf-caret" aria-hidden />
            <div className="tf-body">
              <span key={tool.id} className="tf-inner" data-dir={dir}>
                <span className="tf-label">{tool.label}</span>
                <span className="tf-keys" aria-hidden>
                  {tool.keys.map((k, j) => (
                    <kbd key={j}>{k}</kbd>
                  ))}
                </span>
              </span>
            </div>
          </div>

          {/* hidden twins, only to measure each label's width */}
          <div className="tf-measure" aria-hidden>
            {TOOLS.map((t, i) => (
              <span
                key={t.id}
                ref={(el) => {
                  measures.current[i] = el;
                }}
                className="tf-body tf-body-m"
              >
                <span className="tf-inner">
                  <span className="tf-label">{t.label}</span>
                  <span className="tf-keys">
                    {t.keys.map((k, j) => (
                      <kbd key={j}>{k}</kbd>
                    ))}
                  </span>
                </span>
              </span>
            ))}
          </div>
        </div>

        <p className="tf-doc" data-list={sel.list || undefined}>
          <span
            className="tf-sel"
            data-b={sel.bold || undefined}
            data-i={sel.italic || undefined}
            data-u={sel.underline || undefined}
            data-s={sel.strike || undefined}
            data-l={sel.link || undefined}
            data-c={sel.code || undefined}
            data-m={sel.comment || undefined}
          >
            {sample}
          </span>
        </p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ helpers */

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return r;
}

// A tiny synthesized sound. The AudioContext is made on first use, never
// before the page has had a click or a key, and stays silent when the page
// sets <html data-cd-mute="1">. Each note is ≤ 60 ms, peak gain ≤ 0.06.
type Note = { f: number; d?: number; g?: number; at?: number; type?: OscillatorType };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (notes: Note[]) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        if (!ctx.current) {
          const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (!AC) return;
          ctx.current = new AC();
        }
        const c = ctx.current;
        if (c.state === "suspended") void c.resume();
        const t0 = c.currentTime + 0.01;
        for (const n of notes) {
          const at = t0 + (n.at ?? 0);
          const d = Math.min(0.06, n.d ?? 0.04);
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = n.type ?? "sine";
          o.frequency.setValueAtTime(n.f, at);
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(Math.min(0.06, n.g ?? 0.04), at + 0.005);
          g.gain.exponentialRampToValueAtTime(0.0001, at + d);
          o.connect(g).connect(c.destination);
          o.start(at);
          o.stop(at + d + 0.02);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}

/* ------------------------------------------------------------------ css */

const css = `
.tf {
  --tf-ink: #17181a; --tf-mute: #737270;
  --tf-tip-bg: #17181a; --tf-tip-fg: #fff; --tf-key: rgba(255,255,255,.14); --tf-key-fg: rgba(255,255,255,.72);
  position: relative; width: max-content; max-width: 100%; box-sizing: border-box; padding-top: 46px;
  display: flex; flex-direction: column; align-items: center;
  font-family: inherit; color: var(--tf-ink); -webkit-font-smoothing: antialiased;
}
.tf[data-tone="light"] {
  --tf-tip-bg: #fff; --tf-tip-fg: #17181a; --tf-key: #f1f1f1; --tf-key-fg: #737270;
}

.tf-barwrap { position: relative; padding: 7px; border-radius: 19px; background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 1px 2px rgba(0,0,0,.05), 0 16px 32px -18px rgba(0,0,0,.28); }
.tf-bar { display: flex; align-items: center; gap: 2px; }
.tf-slot { display: contents; }
.tf-sep { width: 1px; height: 20px; margin: 0 5px; background: rgba(0,0,0,.09); flex: none; }
.tf-btn {
  all: unset; box-sizing: border-box; width: 40px; height: 40px; flex: none; border-radius: 12px; display: grid; place-items: center;
  color: #4a4a48; cursor: pointer; transition: background-color 140ms, color 140ms, transform 260ms cubic-bezier(.3,1.6,.5,1);
}
.tf-btn svg { width: 19px; height: 19px; fill: currentColor; display: block; transition: transform 260ms cubic-bezier(.3,1.6,.5,1); }
.tf-btn:hover { background: #f3f3f3; color: var(--tf-ink); }
.tf-btn:hover svg { transform: translateY(-1px) scale(1.06); }
.tf-btn:active, .tf-btn[data-tap] { transform: scale(.86, .9); transition-duration: 90ms; background: #ececec; }
.tf-btn[aria-pressed="true"] { background: var(--tf-ink); color: #fff; box-shadow: inset 0 1px 0 rgba(255,255,255,.14); }
.tf-btn[aria-pressed="true"]:hover { background: #2b2c2f; color: #fff; }
.tf-btn:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--tf-accent); }
.tf-btn { touch-action: manipulation; -webkit-touch-callout: none; user-select: none; -webkit-user-select: none; }

/* The tooltip. Centre and width come from the springs in JS. */
.tf-tip {
  --tf-x: 0px; --tf-w: 80px; --tf-sx: 1; --tf-sy: 1; --tf-caret: 0px;
  position: absolute; left: 0; bottom: calc(100% + 10px); z-index: 3; pointer-events: none;
  transform: translateX(var(--tf-x)); will-change: transform;
}
.tf-body {
  position: relative; box-sizing: border-box; height: 32px; width: var(--tf-w); margin-left: calc(var(--tf-w) / -2);
  border-radius: 10px; background: var(--tf-tip-bg); color: var(--tf-tip-fg); overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 10px 22px -10px rgba(0,0,0,.4), 0 2px 4px rgba(0,0,0,.08);
  transform: scale(var(--tf-sx), var(--tf-sy));
  transform-origin: 50% 100%;
}
.tf-tip .tf-body { opacity: 0; transform: translateY(6px) scale(.9); transition: opacity 110ms ease-out, transform 110ms ease-out; }
.tf-tip[data-shown="true"] .tf-body {
  opacity: 1; transform: scale(var(--tf-sx), var(--tf-sy));
  transition: opacity 140ms ease-out, transform 300ms cubic-bezier(.3,1.6,.5,1);
}
.tf-caret {
  position: absolute; left: var(--tf-caret); bottom: -4px; width: 10px; height: 10px; margin-left: -5px; border-radius: 2.5px;
  background: var(--tf-tip-bg); transform: rotate(45deg); opacity: 0; transition: opacity 110ms;
  box-shadow: 1px 1px 0 rgba(0,0,0,.05);
}
.tf-tip[data-shown="true"] .tf-caret { opacity: 1; transition: opacity 140ms; }
.tf-inner { display: inline-flex; align-items: center; gap: 9px; padding: 0 7px 0 12px; white-space: nowrap; font-size: 13.5px; font-weight: 500; letter-spacing: -.005em; }
.tf-tip .tf-inner { animation: tf-in 320ms cubic-bezier(.3,1.4,.5,1) both; }
.tf-tip .tf-inner[data-dir="-1"] { animation-name: tf-in-l; }
@keyframes tf-in { from { opacity: 0; transform: translateX(14px); } }
@keyframes tf-in-l { from { opacity: 0; transform: translateX(-14px); } }
.tf-keys { display: inline-flex; gap: 2px; }
.tf-keys kbd {
  font-family: inherit; font-size: 11.5px; font-weight: 500; min-width: 19px; height: 20px; box-sizing: border-box; padding: 0 4px;
  display: grid; place-items: center; border-radius: 6px; background: var(--tf-key); color: var(--tf-key-fg);
}
.tf-measure { position: absolute; left: 0; top: 0; width: 0; height: 0; overflow: hidden; visibility: hidden; pointer-events: none; display: flex; }
.tf-body-m { width: auto; margin: 0; display: inline-flex; flex: none; }

/* the words the bar is formatting */
.tf-doc { position: relative; margin: 30px 0 0; height: 44px; display: flex; align-items: center; justify-content: center; white-space: nowrap;
  font-size: 30px; line-height: 44px; font-weight: 400; letter-spacing: -0.035em; color: var(--tf-ink);
  transition: transform 320ms cubic-bezier(.3,1.5,.5,1); }
.tf-doc::before { content: ""; width: 7px; height: 7px; margin-right: 0; border-radius: 99px; background: var(--tf-ink); transform: scale(0); opacity: 0; flex: none;
  transition: transform 300ms cubic-bezier(.3,1.6,.5,1), margin-right 300ms cubic-bezier(.3,1.5,.5,1), opacity 160ms; margin-left: -7px; }
.tf-doc[data-list]::before { transform: scale(1); opacity: 1; margin-right: 12px; margin-left: 0; }
.tf-sel {
  position: relative; border-radius: 5px; padding: 0 5px;
  background: color-mix(in srgb, var(--tf-accent) 16%, transparent);
  box-shadow: 2px 0 0 var(--tf-accent), -2px 0 0 var(--tf-accent);
  transition: background-color 200ms, color 200ms, font-weight 200ms, letter-spacing 200ms;
}
.tf-sel[data-b] { font-weight: 600; }
.tf-sel[data-i] { font-style: italic; }
.tf-sel[data-u] { text-decoration-line: underline; text-decoration-thickness: 2px; text-underline-offset: 5px; }
.tf-sel[data-s] { text-decoration-line: line-through; text-decoration-thickness: 2px; }
.tf-sel[data-u][data-s] { text-decoration-line: underline line-through; }
.tf-sel[data-l] { color: var(--tf-accent); text-decoration-line: underline; text-decoration-thickness: 2px; text-decoration-color: color-mix(in srgb, var(--tf-accent) 40%, transparent); text-underline-offset: 5px; }
.tf-sel[data-c] { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 24px; letter-spacing: -0.02em; background: rgba(0,0,0,.06); }
.tf-sel[data-m] { background: #ffe58a; box-shadow: inset 0 -3px 0 #f5c400, 2px 0 0 var(--tf-accent), -2px 0 0 var(--tf-accent); }

@media (prefers-reduced-motion: reduce) {
  .tf-tip .tf-inner { animation: none; }
  .tf-tip[data-shown="true"] .tf-body, .tf-tip .tf-body { transition: opacity 100ms; transform: none; }
  .tf-btn, .tf-btn svg, .tf-doc, .tf-doc::before { transition: background-color 140ms, color 140ms; }
}
`;
