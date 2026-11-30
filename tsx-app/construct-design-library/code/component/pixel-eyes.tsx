"use client";
// Construct Design · pixel-eyes. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pixel-eyes

/**
 * PIXEL EYES
 *
 * A field of pale squares with a pair of eyes set in lit ones: the face of a
 * voice assistant, a companion, a device that listens. They blink, look
 * around, and look at the pointer. Press and hold anywhere on the field and
 * they become a level meter, as if you were talking to it; let go and it
 * squints for a moment, then answers with wide eyes and a mouth that moves.
 * Each square switches on or off by itself, in a quick stagger: the shape is
 * never faded as one picture.
 *
 *   <PixelEyes />
 *   <PixelEyes accent="#1747ff" cell={20} onTalk={(talking) => …} />
 *
 * Props
 *   accent   the colour of the lit squares                      "#ff1a0a"
 *   cell     the side of a square, in px (14 across, 10 down)    23
 *   pace     how often it listens by itself; 0 = never           1
 *   sound    a soft tick when you press and when you let go      true
 *   onTalk   called with true when a hold starts, false when it ends
 *
 * It is one button. Keyboard: hold Space or Enter. Reduced motion: the eyes
 * are open and still; a hold shows one still meter, the answer one still face.
 * DEMO: left alone it listens and answers by itself every few seconds, and
 * stops doing so for six seconds after a touch. Pass pace={0} to turn that off.
 */

import { memo, useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  accent?: string;
  cell?: number;
  pace?: number;
  sound?: boolean;
  onTalk?: (talking: boolean) => void;
};

const COLS = 14;
const ROWS = 10;
const CELLS = COLS * ROWS;
type Mode = "idle" | "listen" | "think" | "speak";

const EYE = [6, 15, 15, 15, 15, 6]; // four wide: .XX. is 6, XXXX is 15
const EYE_SMALL = [6, 15, 15, 6];
const put = (bm: Uint8Array, c: number, r: number) => {
  if (c >= 0 && c < COLS && r >= 0 && r < ROWS) bm[r * COLS + c] = 1;
};
/* open: 3 = the whole eye, 2 and 1 = closing, 0 = a line */
function drawEyes(bm: Uint8Array, dx: number, dy: number, open: number) {
  const from = open === 3 ? 0 : open === 2 ? 1 : open === 1 ? 2 : 3;
  const to = open === 3 ? 5 : open === 2 ? 4 : 3;
  for (const ox of [2, 8])
    for (let r = from; r <= to; r++) {
      const mask = open === 3 ? EYE[r] : 15;
      for (let c = 0; c < 4; c++) if (mask & (8 >> c)) put(bm, ox + c + dx, 2 + r + dy);
    }
}
function drawMeter(bm: Uint8Array, t: number) {
  for (let c = 0; c < COLS; c++) {
    const env = Math.pow(Math.sin((Math.PI * (c + 0.5)) / COLS), 0.7);
    const lv = Math.abs(Math.sin(t * 0.011 + c * 0.9) * Math.sin(t * 0.0047 + c * 2.3));
    const h = Math.max(1, Math.round(env * (1.2 + 7 * lv)));
    const top = 5 - Math.ceil(h / 2);
    for (let k = 0; k < h; k++) put(bm, c, top + k);
  }
}
function drawSpeak(bm: Uint8Array, t: number) {
  for (const ox of [2, 8])
    EYE_SMALL.forEach((mask, r) => {
      for (let c = 0; c < 4; c++) if (mask & (8 >> c)) put(bm, ox + c, 1 + r);
    });
  const ENV = [0.5, 0.85, 1, 1, 0.85, 0.5];
  for (let i = 0; i < 6; i++) {
    const lv = Math.abs(Math.sin(t * 0.012 + i * 1.7) * Math.sin(t * 0.0043 + i));
    const h = Math.max(1, Math.round(ENV[i] * (1 + 2.4 * lv)));
    const top = 7 - Math.floor(h / 2);
    for (let k = 0; k < h; k++) put(bm, 4 + i, top + k);
  }
}
const WANDER: [number, number][] = [[0, 0], [1, 0], [0, 0], [-1, 0], [0, 0], [0, -1], [1, -1], [0, 0], [-1, 1], [0, 0]];
const IDLE = (() => {
  const bm = new Uint8Array(CELLS);
  drawEyes(bm, 0, 0, 3);
  return bm;
})();

/* The squares. Drawn once; after that the loop switches each one by hand. */
const Field = memo(function Field({ cells }: { cells: { current: (HTMLSpanElement | null)[] } }) {
  return (
    <span className="pxe-field" aria-hidden>
      {Array.from({ length: CELLS }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            cells.current[i] = el;
          }}
          className={IDLE[i] ? "pxe-c pxe-on" : "pxe-c"}
        />
      ))}
    </span>
  );
});

export default function PixelEyes({ accent = "#ff1a0a", cell = 23, pace = 1, sound = true, onTalk }: Props) {
  const root = useRef<HTMLButtonElement>(null);
  const cells = useRef<(HTMLSpanElement | null)[]>([]);
  const [mode, setModeState] = useState<Mode>("idle");
  const [calm, setCalm] = useState(false);
  const [live, setLive] = useState(true);
  const modeRef = useRef<Mode>("idle");
  const look = useRef<{ x: number; y: number; at: number } | null>(null);
  const timers = useRef<number[]>([]);
  const holding = useRef(false);
  const quiet = useRef(0);
  const nextAt = useRef(0);
  const audio = useRef<AudioContext | null>(null);

  const setMode = useCallback((m: Mode) => {
    modeRef.current = m;
    setModeState(m);
  }, []);
  const later = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  const stop = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);

  /* a tiny synthesized tick: silent before a gesture and when the page is muted */
  const tick = useCallback(
    (f: number, to: number) => {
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
        g.gain.exponentialRampToValueAtTime(0.03, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(to, t + 0.045);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.06);
      } catch {
        /* sound is a nicety */
      }
    },
    [sound],
  );

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setCalm(mq.matches);
    on();
    mq.addEventListener("change", on);
    nextAt.current = performance.now() + 4200;
    return () => {
      io.disconnect();
      mq.removeEventListener("change", on);
      stop();
      void audio.current?.close().catch(() => {});
    };
  }, [stop]);

  /* the loop that decides which squares are lit */
  useEffect(() => {
    if (calm || !live) return;
    const planned = new Uint8Array(CELLS);
    for (let i = 0; i < CELLS; i++) planned[i] = cells.current[i]?.classList.contains("pxe-on") ? 1 : 0;
    const due = new Float64Array(CELLS).fill(-1);
    const bm = new Uint8Array(CELLS);
    let raf = 0;
    let last = 0;
    // time runs from the first frame, so the first shape drawn is the one already on the screen (eyes open, looking ahead)
    let lastMode: Mode = modeRef.current;
    let since = 0;
    let t0 = -1;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      for (let i = 0; i < CELLS; i++)
        if (due[i] >= 0 && now >= due[i]) {
          due[i] = -1;
          cells.current[i]?.classList.toggle("pxe-on", planned[i] === 1);
        }
      if (now - last < 33) return;
      last = now;
      if (t0 < 0) t0 = since = now;
      const m = modeRef.current;
      const sweep = m !== lastMode;
      if (sweep) since = now;
      lastMode = m;
      bm.fill(0);
      if (m === "listen") drawMeter(bm, now);
      else if (m === "speak") drawSpeak(bm, now);
      else if (m === "think") {
        const dx = [-1, 0, 1, 0][Math.floor((now - since) / 170) % 4];
        for (const ox of [2, 8]) for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) put(bm, ox + c + dx, 4 + r);
      } else {
        let dx = 0;
        let dy = 0;
        const l = look.current;
        if (l && now - l.at < 1600) {
          dx = Math.max(-1, Math.min(1, Math.round((l.x - 0.5) * 2.6)));
          dy = Math.max(-1, Math.min(1, Math.round((l.y - 0.5) * 2.4)));
        } else [dx, dy] = WANDER[Math.floor((now - t0) / 1300) % WANDER.length];
        const b = (now - t0 + 1700) % 3400;
        drawEyes(bm, dx, dy, b < 270 ? [2, 1, 0, 0, 1, 2][Math.floor(b / 45)] : 3);
      }
      for (let i = 0; i < CELLS; i++) {
        if (bm[i] === planned[i]) continue;
        planned[i] = bm[i];
        // a change of shape runs through the field in a quick stagger; inside a shape, squares answer at once
        due[i] = sweep ? now + ((i % COLS) + Math.floor(i / COLS) * 0.6) * 9 : now;
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [calm, live]);

  /* reduced motion: each state is one still shape */
  useEffect(() => {
    if (!calm) return;
    const bm = new Uint8Array(CELLS);
    if (mode === "listen") drawMeter(bm, 1234);
    else if (mode === "speak") drawSpeak(bm, 700);
    else drawEyes(bm, 0, 0, mode === "think" ? 1 : 3);
    for (let i = 0; i < CELLS; i++) cells.current[i]?.classList.toggle("pxe-on", bm[i] === 1);
  }, [calm, mode]);

  const answer = useCallback(() => {
    setMode("think");
    later(620, () => {
      setMode("speak");
      later(1700, () => {
        setMode("idle");
        nextAt.current = performance.now() + 3600 / Math.max(0.4, pace || 1);
      });
    });
  }, [later, pace, setMode]);
  const down = useCallback(() => {
    if (holding.current) return;
    holding.current = true;
    quiet.current = performance.now() + 6000;
    stop();
    setMode("listen");
    tick(760, 520);
    onTalk?.(true);
  }, [onTalk, setMode, stop, tick]);
  const up = useCallback(() => {
    if (!holding.current) return;
    holding.current = false;
    quiet.current = performance.now() + 6000;
    tick(520, 760);
    onTalk?.(false);
    answer();
  }, [answer, onTalk, tick]);

  /* DEMO: left alone, it listens and answers by itself. Remove this effect in a real product. */
  useEffect(() => {
    if (calm || !live || !(pace > 0)) return;
    const id = window.setInterval(() => {
      const now = performance.now();
      if (holding.current || modeRef.current !== "idle" || now < quiet.current || now < nextAt.current || document.hidden) return;
      setMode("listen");
      later(1500, answer);
    }, 250);
    return () => window.clearInterval(id);
  }, [answer, calm, later, live, pace, setMode]);

  return (
    <button
      ref={root}
      type="button"
      className={`pxe pxe-${mode}${calm ? " pxe-calm" : ""}`}
      style={{ "--pxe-accent": accent, "--pxe-cell": `${cell}px` } as CSSProperties}
      aria-label="Hold to talk"
      aria-pressed={mode === "listen"}
      onPointerDown={(e) => {
        if (e.button > 0) return;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          /* fine without it */
        }
        down();
      }}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        if (r.width) look.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, at: performance.now() };
      }}
      onPointerLeave={() => {
        look.current = null;
      }}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          down();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") up();
      }}
      onBlur={up}
    >
      <style>{css}</style>
      <Field cells={cells} />
    </button>
  );
}

const css = `
.pxe {
  --pxe-accent: #ff1a0a; --pxe-cell: 23px;
  position: relative; display: block; box-sizing: border-box; margin: 0; padding: 0; border: 0; background: none; font: inherit; font-size: 16px; line-height: 1.2; color: inherit; appearance: none; -webkit-appearance: none;
  cursor: pointer; touch-action: none; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent;
  border-radius: calc(var(--pxe-cell) * .3);
}
.pxe *, .pxe *::before, .pxe *::after { box-sizing: border-box; }
.pxe:focus-visible { outline: 2.5px solid #1747ff; outline-offset: 6px; }
.pxe-field { display: grid; grid-template-columns: repeat(14, var(--pxe-cell)); grid-auto-rows: var(--pxe-cell); gap: calc(var(--pxe-cell) * .11); }
.pxe-c { display: block; border-radius: calc(var(--pxe-cell) * .22); background: #e6e6e5; box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 1px 0 #f6f6f5;
  transition: background-color 80ms linear, box-shadow 160ms linear, transform 180ms cubic-bezier(.3,1.35,.45,1); }
.pxe-on { position: relative; z-index: 1; background: var(--pxe-accent); transform: scale(1.03);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(0,0,0,.12), 0 0 0 .5px var(--pxe-accent), 0 0 16px color-mix(in srgb, var(--pxe-accent) 34%, transparent); }
.pxe-listen .pxe-on { box-shadow: inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(0,0,0,.12), 0 0 0 .5px var(--pxe-accent), 0 0 24px color-mix(in srgb, var(--pxe-accent) 48%, transparent); }
.pxe-calm .pxe-c { transition: none; }
@media (prefers-reduced-motion: reduce) { .pxe-c { transition: none; } }
`;
