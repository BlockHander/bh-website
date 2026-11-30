"use client";
// Construct Design · receipt. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=receipt

/**
 * RECEIPT
 *
 * A till receipt coming up out of a counter printer. Press Print and the
 * last receipt tears off and lifts away, then a fresh one feeds up out of the
 * slot a line at a time, in little jerks like a thermal printer: the shop,
 * the items, the total, and last the barcode.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <Receipt store="Bean & Barley" items={[["Flat white", 4.2], ["Oat cookie", 2.8]]} />
 *
 * Props
 *   store     the shop's name at the top                   "Bean & Barley"
 *   items     [name, price][]                              three café items
 *   tax       tax rate, 0.08 = 8%                          0.08
 *   currency  the symbol before the total                  "$"
 *   speed     milliseconds per printed line                110
 *   tone      the printer's button and light               "#2ee6a6"
 *   onPrinted called when a receipt has finished printing
 *   autoplay   print the next receipt while nobody is using it   true
 *   sound     a paper rip on Print, then the thermal head's short buzz per line
 *             (silent under <html data-cd-mute="1">)          true
 *
 * Keyboard: Print is a real button (Enter or Space). Screen readers hear
 * "Printing" and then "Receipt printed". Reduced motion: no feed or tear,
 * the new receipt fades in whole.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";

type Props = {
  store?: string;
  items?: [string, number][];
  tax?: number;
  currency?: string;
  speed?: number;
  tone?: string;
  onPrinted?: () => void;
  autoplay?: boolean;
  sound?: boolean;
};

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


type Phase = "idle" | "tearing" | "printing";

const CAFE: [string, number][] = [
  ["Flat white", 4.2],
  ["Oat cookie", 2.8],
  ["Sparkling water", 2.5],
];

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

export default function Receipt({
  store = "Bean & Barley",
  items = CAFE,
  tax = 0.08,
  currency = "$",
  speed = 110,
  tone = "#2ee6a6",
  onPrinted,
  autoplay = true,
  sound = true,
}: Props) {
  const loud = useBlip(sound);
  const hush = useRef(false); // true while the idle demo plays: it makes no sound
  const blip = useCallback<typeof loud>((b) => void (hush.current || loud(b)), [loud]);
  const [phase, setPhase] = useState<Phase>("idle");
  const [run, setRun] = useState(0); // a new receipt each print: no. 0418, 0419…
  const paper = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const reduced = useRef(false);

  const sub = items.reduce((s, [, p]) => s + p, 0);
  const vat = Math.round(sub * tax * 100) / 100;
  const total = sub + vat;
  const no = String(418 + run).padStart(4, "0");
  const time = `${String(9 + Math.floor((41 + run * 3) / 60)).padStart(2, "0")}:${String((41 + run * 3) % 60).padStart(2, "0")}`;

  const clear = () => {
    timers.current.forEach((t) => clearTimeout(t));
    timers.current = [];
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return clear;
  }, []);

  // THE DEMO: left alone, it tears the receipt off and prints the next one.
  const box = useRef<HTMLDivElement>(null);
  const idle = useIdle(box, autoplay);
  hush.current = idle;
  useEffect(() => {
    if (!idle || phase !== "idle") return;
    const t = window.setTimeout(() => print(), 2400);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle, phase]);

  const armed = useRef(false);
  const print = () => {
    if (phase !== "idle") return;
    clear();
    armed.current = true;
    blip({ f: 3800, d: 0.05, g: 0.03, noise: true });
    setPhase("tearing");
    later(() => {
      setRun((r) => r + 1); // the old paper unmounts; the new one starts inside the slot
      setPhase("printing");
    }, reduced.current ? 160 : 300);
  };

  // Feed the paper out line by line: each step moves it down to the bottom
  // of the next line, then pauses, the way a thermal head prints.
  useEffect(() => {
    if (phase !== "printing") return;
    const el = paper.current;
    if (!el) return;
    const h = el.offsetHeight;
    const stops = Array.from(el.querySelectorAll<HTMLElement>("[data-line]")).map((l) => l.offsetTop + l.offsetHeight + 3);
    stops.push(h);
    // --off pushes the paper back down into the printer; px is how much is out.
    const feed = (px: number) => el.style.setProperty("--off", `${Math.round(h - px)}px`);
    const finish = () => {
      armed.current = false;
      setPhase("idle");
      onPrinted?.();
    };
    if (reduced.current) {
      feed(h);
      later(finish, 200);
      return;
    }
    feed(0);
    let t = 120; // the printer wakes up
    stops.forEach((s, i) => {
      later(() => {
        feed(s);
        // the head's buzz, a touch lower each line (only for a print someone asked for)
        if (armed.current) blip({ f: 1400 - i * 30, d: 0.04, g: 0.022, noise: true });
      }, t);
      t += i === stops.length - 1 ? 0 : speed;
    });
    later(finish, t + 220);
  }, [phase, run]); // one print per run; speed and items are read when it starts

  return (
    <>
      <style>{css}</style>
      <div className="rcp" ref={box} data-phase={phase} style={{ "--rcp-tone": tone, "--rcp-step": `${Math.min(140, speed * 0.8)}ms` } as CSSProperties}>
        <div className="rcp-well">
          <div className="rcp-shadow">
            <div className="rcp-paper" ref={paper} key={run} aria-label={`Receipt ${no}`} role="group">
              <div className="rcp-head" data-line>
                <strong>{store}</strong>
              </div>
              <div className="rcp-meta" data-line>
                <span>No. {no}</span>
                <span>23 Oct · {time}</span>
              </div>
              <hr className="rcp-rule" />
              {items.map(([name, price]) => (
                <div className="rcp-row" key={name} data-line>
                  <span>{name}</span>
                  <span className="rcp-num">{price.toFixed(2)}</span>
                </div>
              ))}
              <hr className="rcp-rule" />
              <div className="rcp-row rcp-dim" data-line>
                <span>Tax {Math.round(tax * 1000) / 10}%</span>
                <span className="rcp-num">{vat.toFixed(2)}</span>
              </div>
              <div className="rcp-row rcp-total" data-line>
                <span>Total</span>
                <span className="rcp-num">
                  {currency}
                  {total.toFixed(2)}
                </span>
              </div>
              <div className="rcp-code" data-line>
                <Barcode seed={run + 7} />
                <span className="rcp-num">4 018240 {no}0 7</span>
              </div>
            </div>
          </div>
        </div>

        <div className="rcp-printer">
          <span className="rcp-led" aria-hidden />
          <span className="rcp-slot" aria-hidden />
          <button type="button" className="rcp-btn" onClick={print} aria-disabled={phase !== "idle"}>
            {phase === "idle" ? "Print" : "Printing"}
          </button>
        </div>

        <span className="rcp-sr" role="status" aria-live="polite">
          {phase === "printing" ? "Printing" : run > 0 ? "Receipt printed" : ""}
        </span>
      </div>
    </>
  );
}

/** Bars from a tiny seeded generator: the same seed draws the same code. */
function Barcode({ seed }: { seed: number }) {
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const bars: [number, number][] = [];
  let x = 0;
  const guard = () => {
    bars.push([x, 1.2], [x + 2.4, 1.2]);
    x += 4.8;
  };
  guard();
  while (x < 132) {
    const w = 0.8 + Math.floor(rnd() * 3) * 0.8;
    bars.push([x, w]);
    x += w + 0.8 + Math.floor(rnd() * 3) * 0.8;
  }
  x = Math.max(x, 134);
  guard();
  return (
    <svg className="rcp-bars" width="140" height="28" viewBox={`0 0 ${x - 1.2} 28`} preserveAspectRatio="none" aria-hidden>
      {bars.map(([bx, w], i) => (
        <rect key={i} x={bx} y="0" width={w} height="28" fill="currentColor" />
      ))}
    </svg>
  );
}

const css = `
.rcp {
  --paper: #fcfcf8;
  --ink: #232529;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 244px;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
}
.rcp-sr {
  position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0;
  overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0;
}

/* The printer: a dark body with a slot, a status light and the button. */
.rcp-printer {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 48px;
  border-radius: 10px 10px 14px 14px;
  background: linear-gradient(180deg, #2a2c31, #1b1c20);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    inset 0 -1px 0 rgba(0, 0, 0, 0.5),
    0 1px 2px rgba(0, 0, 0, 0.25),
    0 10px 22px -12px rgba(0, 0, 0, 0.55);
}
.rcp-slot {
  position: absolute; left: 18px; right: 18px; top: 5px; height: 5px;
  border-radius: 3px;
  background: #050506;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.9), 0 1px 0 rgba(255, 255, 255, 0.08);
}
.rcp-led {
  position: absolute; left: 18px; top: 24px;
  width: 7px; height: 7px; border-radius: 50%;
  background: var(--rcp-tone);
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.35), 0 0 10px var(--rcp-tone);
}
.rcp[data-phase="printing"] .rcp-led { animation: rcp-blink 420ms steps(2, jump-none) infinite; }
@keyframes rcp-blink { 50% { opacity: 0.25; box-shadow: 0 0 0 2px rgba(0,0,0,.35); } }

.rcp-btn {
  position: absolute; right: 10px; top: 17px;
  height: 22px; min-width: 74px; padding: 0 11px;
  border: 0; border-radius: 999px;
  background: var(--rcp-tone);
  color: #04261a;
  font: inherit; font-size: 11.5px; font-weight: 600; letter-spacing: 0.01em; line-height: 1;
  cursor: pointer;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -1px 0 rgba(0, 0, 0, 0.18), 0 1px 2px rgba(0, 0, 0, 0.4);
  transition: transform 300ms cubic-bezier(.3, 1.5, .5, 1), filter 200ms ease;
}
.rcp-btn:active { transform: scale(0.93); transition-duration: 90ms; }
.rcp-btn[aria-disabled="true"] { cursor: default; filter: saturate(0.4) brightness(0.8); }
.rcp-btn:focus-visible { outline: 2px solid var(--rcp-tone); outline-offset: 3px; }

/* The paper lives above the slot: clipped at the bottom edge only, so it
   can feed up and be pulled away. The well is as tall as the receipt, so
   nothing around it moves while it prints. */
.rcp-well {
  position: relative;
  z-index: 1;
  margin-bottom: -7px;
  width: 196px;
  clip-path: inset(-120px -40px 0 -40px);
}
.rcp-shadow { filter: drop-shadow(0 1px 1px rgba(0,0,0,.08)) drop-shadow(0 10px 14px rgba(20,22,26,.14)); }
.rcp-paper {
  --off: 0px;
  padding: 15px 16px 19px;
  background:
    linear-gradient(0deg, rgba(0,0,0,.1), rgba(0,0,0,0) 16px),
    var(--paper);
  color: var(--ink);
  font-size: 11px;
  line-height: 1;
  transform: translateY(var(--off));
  transition: transform var(--rcp-step) cubic-bezier(.2, .8, .3, 1);
  /* the torn edge (where the last receipt came off): 10px teeth cut with a conic mask */
  -webkit-mask:
    linear-gradient(#000 0 0) bottom / 100% calc(100% - 6px) no-repeat,
    conic-gradient(from -45deg at 50% 100%, #000 90deg, #0000 0) top / 10px 6px repeat-x;
  mask:
    linear-gradient(#000 0 0) bottom / 100% calc(100% - 6px) no-repeat,
    conic-gradient(from -45deg at 50% 100%, #000 90deg, #0000 0) top / 10px 6px repeat-x;
}
/* a fresh receipt starts all the way inside the printer */
.rcp[data-phase="printing"] .rcp-paper { --off: 100%; }

/* Tearing: the old receipt is pulled up and away, faster than it came. */
.rcp[data-phase="tearing"] .rcp-shadow {
  transform: translate(10px, -40px) rotate(6deg);
  opacity: 0;
  transition: transform 300ms cubic-bezier(.5, 0, .9, .5), opacity 260ms ease 40ms;
}

.rcp-head { text-align: center; font-size: 13px; font-weight: 600; letter-spacing: 0.02em; padding-bottom: 7px; }
.rcp-meta, .rcp-row { display: flex; justify-content: space-between; gap: 10px; }
.rcp-meta {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 9.5px; opacity: 0.6; padding-bottom: 2px;
}
.rcp-row { padding: 3.5px 0; white-space: nowrap; }
.rcp-num { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-variant-numeric: tabular-nums; }
.rcp-dim { opacity: 0.6; }
.rcp-total { font-size: 13px; font-weight: 600; padding-top: 6px; }
.rcp-total .rcp-num { font-weight: 600; }
.rcp-rule {
  height: 0; margin: 8px 0; border: 0;
  border-top: 1.5px dashed color-mix(in srgb, var(--ink) 35%, transparent);
}
.rcp-code {
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  padding-top: 10px;
}
.rcp-code .rcp-num { font-size: 8.5px; letter-spacing: 0.14em; opacity: 0.7; }
.rcp-bars { display: block; }

@media (prefers-reduced-motion: reduce) {
  .rcp-paper { transition: none; }
  .rcp[data-phase="printing"] .rcp-paper { animation: rcp-fade 220ms ease; }
  .rcp[data-phase="tearing"] .rcp-shadow { transform: none; transition: opacity 150ms ease; }
  .rcp[data-phase="printing"] .rcp-led { animation: none; }
}
@keyframes rcp-fade { from { opacity: 0; } }
`;
