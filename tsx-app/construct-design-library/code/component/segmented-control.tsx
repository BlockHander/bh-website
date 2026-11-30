"use client";
// Construct Design · segmented-control. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=segmented-control

/**
 * SEGMENTED CONTROL
 *
 * Day / Week / Month / Year, with a pill that springs to whatever you pick.
 * The pill's front edge leaves first and the back one follows, so it
 * stretches a touch on a long jump and lands with a little give. The label
 * under it changes colour and weight exactly where the pill covers it (a
 * second copy of the labels, clipped to the pill), and the bold weight never
 * shifts the layout: every label reserves its bold width up front.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SegmentedControl options={["Day", "Week", "Month", "Year"]} onChange={setRange} />
 *
 * Props
 *   options       the choices                                 ["Day", "Week", "Month", "Year"]
 *   value         controlled value (leave out for uncontrolled)
 *   defaultValue  starting choice when uncontrolled           "Week"
 *   onChange      called with the chosen option
 *   tone          the pill colour (text on it picks ink or white for contrast)  "#ffffff"
 *   variant       "pill" | "underline"                        "pill"
 *   label         what the group is, for screen readers       "Time range"
 *   autoplay      walk along the options while nobody is using it   true
 *   sound         a soft tick on each pick (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: it is a radio group. Tab lands on the chosen option; arrow keys
 * move and choose (wrapping round), Home and End jump to the ends.
 * Reduced motion: the pill moves in one short, plain slide (no overshoot).
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type RefObject } from "react";

type Props = {
  options?: string[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  tone?: string;
  variant?: "pill" | "underline";
  label?: string;
  autoplay?: boolean;
  sound?: boolean;
};

// Measure before paint in the browser; plain effect on the server (no warning).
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

const useBrowserLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it
   (silently). Delete the hook and its effect to switch the demo off. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

export default function SegmentedControl({
  options = ["Day", "Week", "Month", "Year"],
  value,
  defaultValue = "Week",
  onChange,
  tone = "#ffffff",
  variant = "pill",
  label = "Time range",
  autoplay = true,
  sound = true,
}: Props) {
  const loud = useBlip(sound);
  const hush = useRef(false); // true while the idle demo plays: it makes no sound
  const blip = useCallback<typeof loud>((b) => void (hush.current || loud(b)), [loud]);
  const [inner, setInner] = useState(defaultValue);
  const current = options.includes(value ?? inner) ? (value ?? inner) : options[0];
  const root = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // THE DEMO: left alone, the pill walks along the options and back.
  const idle = useIdle(root, autoplay && value === undefined);
  hush.current = idle;
  const walk = useRef(1);
  useEffect(() => {
    if (!idle || options.length < 2) return;
    const t = window.setInterval(() => {
      setInner((cur) => {
        const i = Math.max(0, options.indexOf(cur));
        if (i + walk.current < 0 || i + walk.current >= options.length) walk.current = -walk.current;
        return options[i + walk.current];
      });
    }, 1250);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle, options.join("|")]);

  const choose = (opt: string, focus = false) => {
    if (value === undefined) setInner(opt);
    if (opt !== current) {
      onChange?.(opt);
      // a dry tick, pitched a little higher the further right you land
      blip({ f: 2600 + 260 * options.indexOf(opt), d: 0.022, g: 0.035, noise: true });
    }
    if (focus) buttons.current[options.indexOf(opt)]?.focus();
  };

  // The pill's two edges, in px from the left of the group. Each edge is its
  // own damped spring: the one in front is stiffer, so it leaves first and the
  // back one catches up (a little stretch on a long jump). Painted straight to
  // CSS variables, so a new choice mid-flight just re-aims them from wherever
  // they are, and nothing re-renders per frame.
  const sim = useRef<{ l: number; r: number; vl: number; vr: number } | null>(null);
  const raf = useRef(0);

  useBrowserLayoutEffect(() => {
    const el = root.current;
    const btn = buttons.current[options.indexOf(current)];
    if (!el || !btn) return;
    const tl = btn.offsetLeft;
    const tr = tl + btn.offsetWidth;
    const first = buttons.current[0];
    const end = buttons.current[options.length - 1];
    // The walls: the pill can bump them but never leave the track.
    const minL = first ? first.offsetLeft : tl;
    const maxR = end ? end.offsetLeft + end.offsetWidth : tr;
    const paint = (l: number, r: number) => {
      el.style.setProperty("--seg-l", `${l.toFixed(2)}px`);
      el.style.setProperty("--seg-r", `${r.toFixed(2)}px`);
    };
    cancelAnimationFrame(raf.current);
    const s = sim.current;
    if (!s) {
      // First placement: no slide in from 0.
      sim.current = { l: tl, r: tr, vl: 0, vr: 0 };
      paint(tl, tr);
      el.dataset.ready = "true";
      return;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const right = tl > s.l;
    const lead = { k: 520, c: 30 }; // springy, a small overshoot
    const tail = { k: 300, c: 26 }; // softer, so it lags
    const calm = { k: 1400, c: 75 }; // reduced motion: one short, plain slide
    const L = reduced ? calm : right ? tail : lead;
    const R = reduced ? calm : right ? lead : tail;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.024, (now - last) / 1000);
      last = now;
      s.vl += (-L.k * (s.l - tl) - L.c * s.vl) * dt;
      s.vr += (-R.k * (s.r - tr) - R.c * s.vr) * dt;
      s.l += s.vl * dt;
      s.r += s.vr * dt;
      if (s.l < minL) (s.l = minL), (s.vl = Math.max(0, s.vl));
      if (s.r > maxR) (s.r = maxR), (s.vr = Math.min(0, s.vr));
      paint(s.l, s.r);
      if (Math.abs(s.l - tl) + Math.abs(s.r - tr) > 0.1 || Math.abs(s.vl) + Math.abs(s.vr) > 2) {
        raf.current = requestAnimationFrame(step);
      } else {
        Object.assign(s, { l: tl, r: tr, vl: 0, vr: 0 });
        paint(tl, tr);
      }
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [current, options.join("|"), variant]);

  // Fonts loading or the container resizing changes the widths: snap to them.
  // (Only on a real change of size: a new observer also reports once at the
  // start, and that must not cut a slide short.)
  const chosen = useRef(0);
  chosen.current = Math.max(0, options.indexOf(current));
  useEffect(() => {
    const el = root.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    let width = el.offsetWidth;
    const ro = new ResizeObserver(() => {
      const btn = buttons.current[chosen.current];
      if (el.offsetWidth === width || !btn || !sim.current) return;
      width = el.offsetWidth;
      cancelAnimationFrame(raf.current);
      const l = btn.offsetLeft;
      const r = l + btn.offsetWidth;
      Object.assign(sim.current, { l, r, vl: 0, vr: 0 });
      el.style.setProperty("--seg-l", `${l}px`);
      el.style.setProperty("--seg-r", `${r}px`);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [options.join("|")]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = options.indexOf(current);
    const n = options.length;
    const to =
      e.key === "ArrowRight" || e.key === "ArrowDown"
        ? (i + 1) % n
        : e.key === "ArrowLeft" || e.key === "ArrowUp"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (to < 0) return;
    e.preventDefault();
    choose(options[to], true);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="seg"
        role="radiogroup"
        aria-label={label}
        data-variant={variant}
        style={{ "--tone": tone, "--on-tone": readableOn(tone), "--seg-bar": readableOn(tone) === "#fff" ? tone : "#17181a" } as CSSProperties}
      >
        <span className="seg-pill" aria-hidden />
        {options.map((opt, i) => (
          <button
            key={opt}
            ref={(b) => {
              buttons.current[i] = b;
            }}
            type="button"
            role="radio"
            aria-checked={opt === current}
            tabIndex={opt === current ? 0 : -1}
            className="seg-opt"
            onClick={() => choose(opt)}
            onKeyDown={onKeyDown}
          >
            <Text>{opt}</Text>
          </button>
        ))}
        {/* The same labels again, in the "chosen" style, clipped to the pill. */}
        <span className="seg-top" aria-hidden>
          {options.map((opt) => (
            <span key={opt} className="seg-opt">
              <Text>{opt}</Text>
            </span>
          ))}
        </span>
      </div>
    </>
  );
}

/** A label that always takes the width of its bold self, so weight never shifts layout. */
function Text({ children }: { children: string }) {
  return (
    <span className="seg-txt" data-label={children}>
      <span>{children}</span>
    </span>
  );
}

/** Ink or white, whichever reads better on the tone. */
function readableOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#fff";
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.3 ? "#17181a" : "#fff";
}

const css = `
.seg {
  --ink: #17181a;
  --seg-l: 0px;
  --seg-r: 0px;
  position: relative;
  display: inline-flex;
  padding: 4px;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.055);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.03);
  color: var(--ink);
  font-family: inherit;
  isolation: isolate;
}
.seg-opt {
  position: relative;
  display: inline-grid;
  place-items: center;
  height: 36px;
  padding: 0 18px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: #737270;
  font: inherit;
  font-size: 14px;
  font-weight: 500;
  letter-spacing: -0.005em;
  white-space: nowrap;
  cursor: pointer;
  transition: color 160ms ease;
  -webkit-tap-highlight-color: transparent;
}
.seg-opt:hover { color: var(--ink); }
.seg-opt:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }

.seg-txt { display: inline-grid; }
.seg-txt > span, .seg-txt::after { grid-area: 1 / 1; text-align: center; }
.seg-txt::after { content: attr(data-label); font-weight: 600; visibility: hidden; height: 0; overflow: hidden; }

.seg-pill {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  top: 4px;
  bottom: 4px;
  left: var(--seg-l);
  width: calc(var(--seg-r) - var(--seg-l));
  border-radius: 999px;
  background: var(--tone);
  box-shadow:
    0 0 0 0.5px rgba(0, 0, 0, 0.06),
    0 1px 2px rgba(0, 0, 0, 0.08),
    0 3px 8px -2px rgba(0, 0, 0, 0.08);
}
.seg-top {
  position: absolute;
  z-index: 2;
  inset: 0;
  display: flex;
  padding: 4px;
  pointer-events: none;
  clip-path: inset(4px calc(100% - var(--seg-r)) 4px var(--seg-l) round 999px);
}
.seg-top .seg-opt { color: var(--on-tone); font-weight: 600; }

/* Before the first measurement (server HTML, first paint): style the chosen option directly. */
.seg:not([data-ready]) .seg-top { visibility: hidden; }
.seg:not([data-ready]) .seg-pill { visibility: hidden; }
.seg:not([data-ready]) .seg-opt[aria-checked="true"] { background: var(--tone); color: var(--on-tone); font-weight: 600; }

/* Underline: no track, a hairline, and a short bar under the chosen label. */
.seg[data-variant="underline"] {
  padding: 0 4px;
  border-radius: 0;
  background: transparent;
  box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.1);
}
.seg[data-variant="underline"] .seg-opt { height: 44px; padding: 0 16px; border-radius: 10px; }
.seg[data-variant="underline"] .seg-pill {
  top: auto;
  bottom: 0;
  height: 3px;
  left: calc(var(--seg-l) + 12px);
  width: calc(var(--seg-r) - var(--seg-l) - 24px);
  border-radius: 2px 2px 0 0;
  height: 2px;
  background: var(--seg-bar);
  box-shadow: none;
}
/* the bar is thin, so the chosen label simply takes the weight (its width is reserved) */
.seg[data-variant="underline"] .seg-top { display: none; }
.seg[data-variant="underline"] .seg-opt[aria-checked="true"] { color: var(--ink); font-weight: 600; }
.seg[data-variant="underline"]:not([data-ready]) .seg-opt[aria-checked="true"] { background: transparent; box-shadow: inset 0 -2px 0 var(--seg-bar); }
`;
