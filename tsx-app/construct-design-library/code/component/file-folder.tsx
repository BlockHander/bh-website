"use client";
// Construct Design · file-folder. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=file-folder

/**
 * FILE FOLDER
 *
 * A desktop folder with three files peeking out of it: a photo, a PDF and a
 * document. Point at it (or Tab into it) and the front flap tips open while
 * the files rise out and fan apart, one after another. Click a file and it
 * lifts a little further and its name shows under the folder, the way a
 * desktop selects an icon. Move away and everything slides back inside.
 *
 * Drawn entirely in CSS (the photo is a gradient landscape), sized off the
 * folder's own width with container units, so it scales cleanly.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FileFolder tone="#3d9cf0" name="Launch kit" onOpenFile={(f) => open(f)} />
 *
 * Props
 *   tone        the folder colour                         "#3d9cf0"
 *   name        the folder's name                          "Launch kit"
 *   files       three file names: photo, PDF, document     ["Hero.jpg", "Brief.pdf", "Notes.txt"]
 *   onOpenFile  called with a file's name when it is picked
 *   sound       a papery rustle as it opens, a click on a file   true
 *   autoplay    opens and leafs through its files while nobody is near   true
 *
 * Self-play: left alone (and on screen) it opens, picks a file or two, and
 * closes again on a loop, without a sound. It stops the moment a pointer, a
 * finger or the keyboard arrives, and starts again a few seconds after they
 * leave. Pass autoplay={false} to switch it off.
 *
 * Keyboard: Tab into it and it opens; each file is a button (Space or Enter
 * picks it). Touch: tap the folder to open it, tap a file to pick it.
 * Reduced motion: it still opens, without the tilt, the fan's springs or the
 * stagger.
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


/* -------------------------------------------------------------- self-play
   Runs `step(n)` again and again while the block is on screen and nobody is
   touching it; each call returns how many ms to wait before the next one.
   A pointer, a touch or keyboard focus on the block stops it at once and
   calls `reset`; it starts over a little after they leave. Never runs under
   prefers-reduced-motion or in a hidden tab. */
function useSelfPlay(ref: { current: HTMLElement | null }, on: boolean, step: (n: number) => number, reset: () => void) {
  const fn = useRef({ step, reset });
  fn.current = { step, reset };
  useEffect(() => {
    const el = ref.current;
    if (!on || !el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let hands = false;
    let mode = 0; // 0 resting, 1 about to start, 2 playing
    let n = 0;
    let timer = 0;
    const run = () => {
      mode = 2;
      timer = window.setTimeout(run, fn.current.step(n++));
    };
    const sync = (wait: number) => {
      const ok = seen && !hands && !motion.matches && !document.hidden;
      if (ok && mode === 0) {
        mode = 1;
        n = 0;
        timer = window.setTimeout(run, wait);
      } else if (!ok && mode !== 0) {
        window.clearTimeout(timer);
        if (mode === 2) fn.current.reset();
        mode = 0;
      }
    };
    const take = () => {
      hands = true;
      sync(0);
    };
    const leave = (e: PointerEvent) => {
      hands = !!el.querySelector(":focus-visible") || el.matches(":focus-visible");
      sync(e.pointerType === "touch" ? 6000 : 2500);
    };
    const focusIn = () => {
      if (el.matches(":focus-visible") || el.querySelector(":focus-visible")) take();
    };
    const focusOut = () => {
      hands = el.matches(":hover");
      sync(2500);
    };
    const wake = () => sync(900);
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      sync(900);
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focusIn);
    el.addEventListener("focusout", focusOut);
    motion.addEventListener("change", wake);
    document.addEventListener("visibilitychange", wake);
    return () => {
      window.clearTimeout(timer);
      io.disconnect();
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focusIn);
      el.removeEventListener("focusout", focusOut);
      motion.removeEventListener("change", wake);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [on, ref]);
}

type Props = {
  tone?: string;
  name?: string;
  files?: [string, string, string];
  onOpenFile?: (name: string) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const KINDS = ["photo", "pdf", "doc"] as const;
const SCRIPT: [boolean, number, number][] = [
  [true, -1, 1150],
  [true, 0, 1000],
  [true, 2, 1000],
  [true, 1, 1100],
  [true, -1, 600],
  [false, -1, 1900],
];

export default function FileFolder({ tone = "#3d9cf0", name = "Launch kit", files = ["Hero.jpg", "Brief.pdf", "Notes.txt"], onOpenFile, sound = true, autoplay = true }: Props) {
  const blip = useBlip(sound);
  // Papers sliding out: three soft, staggered rustles, one per file.
  const rustle = () => [0, 0.045, 0.09].forEach((at, n) => blip({ f: 3400 - n * 500, noise: true, d: 0.045, g: 0.022, at }));
  const root = useRef<HTMLDivElement>(null);
  const [byHand, setPicked] = useState(-1);
  // SELF-PLAY: open, pick the photo, then the notes, put them back, close.
  // [is it open, which file is picked, ms until the next step]
  const [demo, setDemo] = useState<[boolean, number]>([false, -1]);
  useSelfPlay(
    root,
    autoplay,
    (n) => {
      const [open, pick, wait] = SCRIPT[n % SCRIPT.length];
      setDemo([open, pick]);
      return wait;
    },
    () => setDemo([false, -1]),
  );
  const picked = byHand >= 0 ? byHand : demo[1];
  // Touch has no hover: a tap on the folder opens it instead.
  const [tapped, setTapped] = useState(false);
  const light = luminance(tone) > 0.55;

  const close = () => {
    setPicked(-1);
    setTapped(false);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="ffo"
        data-open={tapped || demo[0]}
        data-picked={picked >= 0}
        style={
          {
            "--tone": tone,
            "--back": mix(tone, "#000000", 0.14),
            "--front-top": mix(tone, "#ffffff", 0.22),
            "--pill-ink": light ? "#1d1d1f" : "#ffffff",
          } as CSSProperties
        }
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") return;
          // A tap on the folder itself opens or closes it; taps on files pick them.
          if (!(e.target as Element).closest(".ffo-file")) {
            if (!tapped) rustle();
            setTapped((t) => !t);
          }
          else setTapped(true);
        }}
        onPointerEnter={(e) => e.pointerType === "mouse" && rustle()}
        onFocus={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) rustle();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse" && !e.currentTarget.contains(document.activeElement)) close();
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
        }}
      >
        <div className="ffo-box">
          <div className="ffo-back" aria-hidden />
          {KINDS.map((kind, i) => (
            <button
              key={kind}
              type="button"
              className="ffo-file"
              data-kind={kind}
              data-picked={picked === i}
              style={{ "--i": i } as CSSProperties}
              aria-pressed={byHand === i}
              aria-label={files[i]}
              onClick={() => {
                blip(byHand === i ? { f: 1800, noise: true, d: 0.016, g: 0.03 } : { f: 2600, noise: true, d: 0.018, g: 0.045 });
                setPicked(byHand === i ? -1 : i);
                if (byHand !== i) onOpenFile?.(files[i]);
              }}
            >
              <File kind={kind} />
            </button>
          ))}
          <div className="ffo-front" aria-hidden />
        </div>
        <div className="ffo-name" aria-live={byHand >= 0 ? "polite" : "off"}>
          <span key={picked} className="ffo-pill">{picked >= 0 ? files[picked] : name}</span>
        </div>
      </div>
    </>
  );
}

function File({ kind }: { kind: (typeof KINDS)[number] }) {
  if (kind === "photo")
    return (
      <span className="ffo-paper ffo-photo">
        <span className="ffo-scene">
          <span className="ffo-sun" />
          <span className="ffo-far" />
          <span className="ffo-near" />
        </span>
      </span>
    );
  if (kind === "pdf")
    return (
      <span className="ffo-paper ffo-page">
        <span className="ffo-rule" />
        <span className="ffo-lines" />
        <span className="ffo-badge">PDF</span>
      </span>
    );
  return (
    <span className="ffo-paper ffo-page ffo-doc">
      <span className="ffo-title" />
      <span className="ffo-lines" />
    </span>
  );
}

function hex(h: string) {
  return /^#[0-9a-f]{6}$/i.test(h.trim()) ? [1, 3, 5].map((i) => parseInt(h.trim().slice(i, i + 2), 16)) : null;
}
function mix(a: string, b: string, t: number) {
  const x = hex(a);
  const y = hex(b);
  if (!x || !y) return a;
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}
function luminance(c: string) {
  const x = hex(c);
  if (!x) return 0;
  const [r, g, b] = x.map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const css = `
.ffo {
  --tone: #3d9cf0;
  position: relative;
  width: clamp(190px, 44%, 270px);
  padding-top: 16%;
  container-type: inline-size;
  font-family: inherit;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}
.ffo-box { position: relative; height: 74cqw; perspective: 1100px; }

/* The back panel with its tab. */
.ffo-back {
  position: absolute; inset: 0;
  border-radius: 4cqw;
  border-top-left-radius: 0;
  background: var(--back);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.25);
  transform-origin: 50% 100%;
  transition: transform 380ms cubic-bezier(.3, 1.35, .5, 1);
}
.ffo-back::before {
  content: "";
  position: absolute;
  left: 0; bottom: 100%;
  width: 40%; height: 9cqw;
  border-radius: 3.6cqw 3.6cqw 0 0;
  background: var(--back);
}
.ffo-back::after {
  /* the slanted shoulder from the tab down to the panel */
  content: "";
  position: absolute;
  left: calc(40% - 1px); bottom: 100%;
  width: 7cqw; height: 9cqw;
  background: var(--back);
  clip-path: polygon(0 0, 18% 0, 100% 100%, 0 100%);
}

/* The front flap: tips toward you from its bottom edge. */
.ffo-front {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 84%;
  border-radius: 4cqw;
  background: linear-gradient(180deg, var(--front-top), var(--tone) 70%);
  box-shadow:
    inset 0 1.2cqw 0 rgba(255,255,255,.35),
    inset 0 -1px 0 rgba(0,0,0,.08),
    0 1px 1px rgba(0,0,0,.06),
    0 16px 28px -18px rgba(0, 0, 0, .4);
  z-index: 5;
  transform-origin: 50% 100%;
  transition: transform 380ms cubic-bezier(.3, 1.35, .5, 1);
  pointer-events: none;
}

/* The files sit between the panels, peeking over the flap. */
.ffo-file {
  --i: 0;
  position: absolute;
  left: 29%; bottom: 8%;
  width: 42%; height: 78%;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: pointer;
  transform-origin: 50% 100%;
  transform: translate(calc((var(--i) - 1) * 7cqw), calc(var(--i) * -1.4cqw)) rotate(calc((var(--i) - 1) * 4deg));
  transition: transform 300ms cubic-bezier(.4, 0, .2, 1);
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.ffo-file[data-kind="pdf"] { z-index: 1; }
.ffo-paper {
  position: absolute; inset: 0;
  display: block;
  border-radius: 2.2cqw;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.06), 0 6px 14px -8px rgba(0,0,0,.35);
  overflow: hidden;
  transition: box-shadow 260ms ease;
}
.ffo-file:focus-visible .ffo-paper { box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--tone), 0 10px 18px -8px rgba(0,0,0,.35); }

/* Open: the flap tips, the files rise and fan, left to right. */
.ffo:hover .ffo-front, .ffo:focus-within .ffo-front, .ffo[data-open="true"] .ffo-front { transform: rotateX(-24deg); }
.ffo:hover .ffo-back, .ffo:focus-within .ffo-back, .ffo[data-open="true"] .ffo-back { transform: rotateX(12deg); }
.ffo:hover .ffo-file, .ffo:focus-within .ffo-file, .ffo[data-open="true"] .ffo-file {
  transform: translate(calc((var(--i) - 1) * 23cqw), calc(-40cqw + (1 - (var(--i) - 1) * (var(--i) - 1)) * -7cqw)) rotate(calc((var(--i) - 1) * 11deg));
  transition: transform 520ms cubic-bezier(.3, 1.45, .5, 1) calc(var(--i) * 45ms);
}
/* A picked file lifts a little further and casts a longer shadow. */
.ffo .ffo-file[data-picked="true"] {
  transform: translate(calc((var(--i) - 1) * 24cqw), calc(-45cqw + (1 - (var(--i) - 1) * (var(--i) - 1)) * -7cqw)) rotate(calc((var(--i) - 1) * 7deg)) scale(1.05);
  transition: transform 360ms cubic-bezier(.3, 1.5, .5, 1);
  z-index: 2;
}
.ffo-file[data-picked="true"] .ffo-paper { box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 18px 28px -12px rgba(0,0,0,.45); }
.ffo-file:active .ffo-paper { box-shadow: 0 0 0 1px rgba(0,0,0,.08), 0 3px 8px -4px rgba(0,0,0,.4); }

/* The photo: a print with a white border, a sunset over hills. */
.ffo-photo { padding: 2.6cqw; }
.ffo-scene {
  position: absolute; inset: 2.6cqw 2.6cqw 9cqw;
  border-radius: 1cqw;
  overflow: hidden;
  background: linear-gradient(180deg, #ff6b5a 0%, #ff9a4d 52%, #ffd27a 100%);
}
.ffo-sun { position: absolute; left: 50%; top: 34%; width: 16cqw; height: 16cqw; margin-left: -8cqw; border-radius: 50%; background: #fff4c9; }
.ffo-far { position: absolute; inset: 46% -10% 0; background: #c2366b; clip-path: polygon(0 100%, 0 46%, 22% 18%, 40% 52%, 62% 6%, 84% 44%, 100% 26%, 100% 100%); }
.ffo-near { position: absolute; inset: 66% -10% 0; background: #5b1d5e; clip-path: polygon(0 100%, 0 30%, 30% 60%, 58% 8%, 100% 52%, 100% 100%); }

/* Pages: a dog-eared corner and grey text lines. */
.ffo-page::before {
  content: "";
  position: absolute; right: 0; top: 0;
  width: 11cqw; height: 11cqw;
  background: linear-gradient(225deg, #f1f1f0 50%, #dcdcdc 50%);
  border-bottom-left-radius: 1.6cqw;
}
.ffo-rule { position: absolute; left: 5cqw; right: 15cqw; top: 6cqw; height: 2.4cqw; border-radius: 1cqw; background: #e8443a; }
.ffo-title { position: absolute; left: 5cqw; right: 17cqw; top: 6cqw; height: 3.4cqw; border-radius: 1cqw; background: #2f6fec; }
.ffo-lines {
  position: absolute; left: 5cqw; right: 5cqw; top: 14cqw; bottom: 16cqw;
  background: repeating-linear-gradient(180deg, #dfe1e5 0 1.6cqw, transparent 1.6cqw 4.4cqw);
  -webkit-mask: linear-gradient(90deg, #000 70%, rgba(0,0,0,.55));
  mask: linear-gradient(90deg, #000 70%, rgba(0,0,0,.55));
}
.ffo-doc .ffo-lines { top: 13cqw; bottom: 7cqw; }
.ffo-badge {
  position: absolute; left: 5cqw; bottom: 5cqw;
  padding: 1cqw 2.4cqw;
  border-radius: 1.4cqw;
  background: #e8443a;
  color: #fff;
  font-size: 5.2cqw;
  font-weight: 600;
  letter-spacing: .02em;
  line-height: 1.1;
}

/* The name under it; a picked file's name shows in a selection pill. */
.ffo-name { display: flex; justify-content: center; margin-top: 4.5cqw; }
.ffo-pill {
  max-width: 100%;
  padding: 2px 8px;
  border-radius: 6px;
  color: #17181a;
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
  letter-spacing: -0.005em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: background-color 160ms ease, color 160ms ease;
}
/* the selection pill lands with a small spring, not a fade */
.ffo[data-picked="true"] .ffo-pill { background: var(--tone); color: var(--pill-ink); animation: ffo-pill 380ms cubic-bezier(.3, 1.6, .5, 1) both; }
@keyframes ffo-pill { from { transform: scale(.82); } to { transform: none; } }

@media (prefers-reduced-motion: reduce) {
  .ffo-front, .ffo-file, .ffo:hover .ffo-file, .ffo:focus-within .ffo-file, .ffo[data-open="true"] .ffo-file, .ffo .ffo-file[data-picked="true"] { transition: none; }
  .ffo-back { transition: none; }
  .ffo[data-picked="true"] .ffo-pill { animation: none; }
  .ffo:hover .ffo-front, .ffo:focus-within .ffo-front, .ffo[data-open="true"] .ffo-front,
  .ffo:hover .ffo-back, .ffo:focus-within .ffo-back, .ffo[data-open="true"] .ffo-back { transform: none; }
}
`;
