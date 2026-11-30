"use client";
// Construct Design · file-hatch. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=file-hatch

/**
 * FILE HATCH
 *
 * A download that ends as the file. The button closes into a small disc
 * whose rim is its own progress (it starts fast, hesitates near two thirds
 * like a real connection, then finishes); at 100 the disc opens out into
 * the document itself: its tag, its title, a little chart that grows and
 * the first lines of text. One element all the way through, resized on a
 * spring that overshoots. Press it mid-download and it cancels, folding
 * straight back into the button from wherever it was.
 *
 * Once open it closes again after a moment so the demo can be played again
 * (or press the page). Remove that timer in your app, and drive the
 * progress from your own request instead of the clock. Left alone it
 * downloads by itself, silently.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FileHatch label="Download report" file="Q3 report" onOpen={() => openPdf()} />
 *
 * Props
 *   label      what the button says                          "Download report"
 *   size       shown small beside it                         "4.2 MB"
 *   file       the document's title                          "Q3 report"
 *   meta       the line under the title                      "Halden Studio · 12 pages"
 *   duration   how long the download takes, in ms            2200
 *   accent     the rim, the tall bar in the chart            "#2f6bff"
 *   autoplay   download by itself when nobody is touching it true
 *   sound      a click, three rising ticks, a paper pop      true
 *   onOpen     called when the file opens
 *
 * Keyboard: it is one button; Space/Enter starts, cancels or closes.
 * Reduced motion: no self-play, the shapes change without a bounce.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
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
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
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

/* --------------------------------------------------------------- self-play
   The block plays itself while it is on screen and nobody is there: no
   pointer over it, no keyboard focus inside it. It stops the instant someone
   arrives and starts again 1.5s after they leave. Never under reduced motion.
   (Mouse clicks don't count as focus, or one click would stop it for good.) */
function useAutoplay<T extends HTMLElement>(enabled: boolean) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(true);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hover = false;
    let focus = false;
    let timer = 0;
    const engage = () => {
      clearTimeout(timer);
      setIdle(false);
    };
    const release = () => {
      clearTimeout(timer);
      if (hover || focus) return;
      timer = window.setTimeout(() => setIdle(true), 1500);
    };
    const onEnter = () => {
      hover = true;
      engage();
    };
    const onLeave = () => {
      hover = false;
      release();
    };
    const onFocusIn = (e: FocusEvent) => {
      let keyboard = true;
      try {
        keyboard = !!(e.target as Element | null)?.matches(":focus-visible");
      } catch {
        keyboard = true;
      }
      if (!keyboard) return;
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      if (!focus) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, running: enabled && visible && idle && !reduced };
}

type Props = {
  label?: string;
  size?: string;
  file?: string;
  meta?: string;
  duration?: number;
  accent?: string;
  autoplay?: boolean;
  sound?: boolean;
  onOpen?: () => void;
};

type Stage = "idle" | "loading" | "open";

const BARS = [0.42, 0.58, 0.5, 0.74, 1, 0.82];

// A believable download: quick off the line, a stall near two thirds, a run home.
const curve = (t: number) => {
  if (t < 0.5) return 0.62 * (1 - Math.pow(1 - t / 0.5, 2.2));
  if (t < 0.66) return 0.62 + 0.04 * ((t - 0.5) / 0.16);
  const u = (t - 0.66) / 0.34;
  return 0.66 + 0.34 * (u * u * (3 - 2 * u));
};

export default function FileHatch({
  label = "Download report",
  size = "4.2 MB",
  file = "Q3 report",
  meta = "Halden Studio · 12 pages",
  duration = 2200,
  accent = "#2f6bff",
  autoplay = true,
  sound = true,
  onOpen,
}: Props) {
  const blip = useBlip(sound);
  const { ref, running } = useAutoplay<HTMLDivElement>(autoplay);
  const [stage, setStage] = useState<Stage>("idle");
  const [pct, setPct] = useState(0);
  const quiet = useRef(false);

  // The clock stands in for the network: swap this effect for your request's
  // progress events and call setPct / setStage("open") from them.
  useEffect(() => {
    if (stage !== "loading") return;
    let raf = 0;
    let quarter = 0;
    const t0 = performance.now();
    const ms = Math.max(400, Number(duration) || 2200);
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / ms);
      const p = curve(t);
      setPct(Math.round(p * 100));
      const q = Math.floor(p * 4);
      if (q > quarter && q < 4 && !quiet.current) blip({ f: 620 + q * 150, d: 0.03, g: 0.028, type: "triangle" });
      quarter = Math.max(quarter, q);
      if (t >= 1) {
        if (!quiet.current) {
          blip({ f: 1300, noise: true, d: 0.05, g: 0.05 });
          blip({ f: 740, to: 1180, d: 0.06, g: 0.035, at: 0.02 });
        }
        setStage("open");
        onOpen?.();
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [stage, duration, blip, onOpen]);

  // Open: close again after a moment so the demo can be played again.
  // In your app, remove this.
  useEffect(() => {
    if (stage !== "open") return;
    const t = window.setTimeout(() => setStage("idle"), 2800);
    return () => clearTimeout(t);
  }, [stage]);

  // Self-play: start a download whenever it is idle and nobody is here.
  useEffect(() => {
    if (!running || stage !== "idle") return;
    const t = window.setTimeout(() => {
      quiet.current = true;
      setPct(0);
      setStage("loading");
    }, 1300);
    return () => clearTimeout(t);
  }, [running, stage]);

  // Someone arrives while it is downloading by itself: fold back to the
  // button at once, so their first press starts a download of their own.
  useEffect(() => {
    if (!running && quiet.current) setStage((s) => (s === "loading" ? "idle" : s));
  }, [running]);

  const press = useCallback(() => {
    quiet.current = false;
    if (stage === "idle") {
      blip({ f: 3000, noise: true, d: 0.016, g: 0.04 });
      setPct(0);
      setStage("loading");
    } else if (stage === "loading") {
      blip({ f: 520, to: 300, d: 0.05, g: 0.035 }); // cancelled: a falling note
      setStage("idle");
    } else {
      blip({ f: 2400, noise: true, d: 0.016, g: 0.03 });
      setStage("idle");
    }
  }, [stage, blip]);

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="fh" data-stage={stage} style={{ "--fh-accent": accent, "--fh-p": pct / 100 } as CSSProperties}>
        <button
          type="button"
          className="fh-shell"
          onClick={press}
          aria-label={stage === "idle" ? `${label}, ${size}` : stage === "loading" ? `Downloading, ${pct}%. Press to cancel.` : `${file} is open. Press to close.`}
        >
          <span className="fh-layer fh-label" aria-hidden>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />
            </svg>
            {label}
            <span className="fh-size">{size}</span>
          </span>

          <span className="fh-layer fh-ring" aria-hidden>
            <svg viewBox="0 0 72 72">
              <circle className="fh-track" cx="36" cy="36" r="30" />
              <circle className="fh-arc" cx="36" cy="36" r="30" pathLength={1} />
            </svg>
            <span className="fh-pct">
              {pct}
              <small>%</small>
            </span>
          </span>

          <span className="fh-layer fh-page" aria-hidden>
            <span className="fh-top">
              <span className="fh-tag">PDF</span>
              <span className="fh-done">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {size}
              </span>
            </span>
            <span className="fh-title">{file}</span>
            <span className="fh-meta">{meta}</span>
            <span className="fh-chart">
              {BARS.map((h, i) => (
                <i key={i} style={{ "--h": h, "--i": i } as CSSProperties} />
              ))}
            </span>
            <span className="fh-lines">
              <i style={{ "--w": "100%", "--i": 0 } as CSSProperties} />
              <i style={{ "--w": "88%", "--i": 1 } as CSSProperties} />
              <i style={{ "--w": "56%", "--i": 2 } as CSSProperties} />
            </span>
          </span>
        </button>
      </div>
    </>
  );
}

const SPRING = "cubic-bezier(.3, 1.45, .45, 1)";

const css = `
.fh {
  --fh-accent: #2f6bff;
  --fh-p: 0;
  display: grid;
  place-items: center;
  width: 250px;
  height: 252px;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.fh *, .fh *::before, .fh *::after { box-sizing: border-box; }

/* one element: a pill, then a disc, then a page */
.fh-shell {
  position: relative;
  width: 236px;
  height: 52px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 26px;
  overflow: hidden;
  isolation: isolate;
  background: #17181a;
  color: #fff;
  font: inherit;
  cursor: pointer;
  box-shadow: 0 1px 2px rgb(0 0 0 / .1), 0 14px 26px -16px rgb(0 0 0 / .45);
  transition:
    width 560ms ${SPRING}, height 560ms ${SPRING}, border-radius 460ms ease,
    background-color 170ms ease, box-shadow 320ms ease, transform 240ms ${SPRING};
}
.fh-shell:active { transform: scale(.96); }
.fh-shell:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }
.fh[data-stage="loading"] .fh-shell { width: 84px; height: 84px; border-radius: 42px; }
.fh[data-stage="open"] .fh-shell {
  width: 196px;
  height: 248px;
  border-radius: 18px;
  background: #fff;
  color: #17181a;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .06), 0 1px 2px rgb(0 0 0 / .05), 0 30px 44px -28px rgb(0 0 0 / .4);
  animation: fh-land 700ms ${SPRING} both;
}
@keyframes fh-land { 0% { rotate: 0deg; } 35% { rotate: -3.500deg; } 70% { rotate: 1.200deg; } 100% { rotate: 0deg; } }

.fh-layer {
  position: absolute;
  inset: 0;
  opacity: 0;
  transform: scale(.8);
  pointer-events: none;
  transition: opacity 110ms ease, transform 200ms ease;
}
.fh[data-stage="idle"] .fh-label,
.fh[data-stage="loading"] .fh-ring,
.fh[data-stage="open"] .fh-page {
  opacity: 1;
  transform: none;
  transition: opacity 220ms ease 150ms, transform 480ms ${SPRING} 130ms;
}

.fh-label { display: flex; align-items: center; justify-content: center; gap: 9px; white-space: nowrap; font-size: 15px; font-weight: 500; letter-spacing: -0.005em; }
.fh-label svg { display: block; flex: none; }
.fh-size { font-weight: 400; opacity: .55; font-variant-numeric: tabular-nums; }

.fh-ring { display: grid; place-items: center; }
.fh-ring svg { position: absolute; inset: 0; display: block; width: 100%; height: 100%; transform: rotate(-90deg); }
.fh-ring circle { fill: none; stroke-width: 3.500; }
.fh-track { stroke: rgb(255 255 255 / .16); }
.fh-arc { stroke: #fff; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: calc(1 - var(--fh-p)); }
.fh-pct { position: relative; font-size: 21px; font-weight: 500; letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.fh-pct small { font-size: 11px; font-weight: 500; opacity: .6; margin-left: 1px; }

.fh-page { display: flex; flex-direction: column; align-items: stretch; padding: 16px 16px 18px; text-align: left; }
.fh-top { display: flex; align-items: center; justify-content: space-between; }
.fh-tag { padding: 3px 7px; border-radius: 6px; background: #e5484d; color: #fff; font-size: 10px; line-height: 12px; font-weight: 600; letter-spacing: .06em; }
.fh-done { display: inline-flex; align-items: center; gap: 4px; font-size: 11px; color: #737270; font-variant-numeric: tabular-nums; }
.fh-done svg { display: block; color: #1f8a5b; }
.fh-title { margin-top: 14px; font-size: 17px; line-height: 22px; font-weight: 500; letter-spacing: -0.015em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fh-meta { margin-top: 1px; font-size: 11px; line-height: 15px; color: #8a8987; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.fh-chart { display: flex; align-items: flex-end; gap: 6px; height: 74px; margin-top: 14px; padding-bottom: 1px; border-bottom: 1px solid rgb(0 0 0 / .08); }
.fh-chart i {
  flex: 1;
  height: calc(var(--h) * 100%);
  border-radius: 4px 4px 0 0;
  background: #e4e4e2;
  transform: scaleY(0);
  transform-origin: 50% 100%;
}
.fh-chart i:nth-child(5) { background: var(--fh-accent); }
.fh-lines { display: grid; gap: 7px; margin-top: 14px; }
.fh-lines i { display: block; width: var(--w); height: 5px; border-radius: 3px; background: #ececea; transform: scaleX(0); transform-origin: 0 50%; }
.fh[data-stage="open"] .fh-chart i { animation: fh-grow 620ms cubic-bezier(.3, 1.6, .5, 1) calc(var(--i) * 50ms + 300ms) both; }
.fh[data-stage="open"] .fh-lines i { animation: fh-rule 520ms cubic-bezier(.3, 1.2, .5, 1) calc(var(--i) * 70ms + 520ms) both; }
@keyframes fh-grow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes fh-rule { from { transform: scaleX(0); } to { transform: scaleX(1); } }

@media (prefers-reduced-motion: reduce) {
  .fh-shell, .fh-layer { transition: opacity 120ms ease !important; animation: none !important; }
  .fh[data-stage="open"] .fh-chart i, .fh[data-stage="open"] .fh-lines i { animation: none; transform: none; }
}
`;
