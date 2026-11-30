"use client";
// Construct Design · memory-card. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=memory-card

/**
 * MEMORY CARD
 *
 * A deck of memories to keep or let go. The picture on each card is a
 * photograph set in type: a blurred copy is the ground and the bright parts
 * are drawn over it as small characters, re-read line by line. Under it the
 * card melts into a warm frost of its own colours that carries the date, one
 * sentence, the note it came from, and three glass keys.
 *
 * Drag the card: left lets it go, right keeps it. It tilts with your hand,
 * the key it is heading for lights up, and past the line it flies off while
 * the next card rises out of the stack. The ✕ and ✓ keys do the same. The
 * wave key plays the note (the bars move and the quote lights). The eye
 * shows the real photograph.
 *
 * One file, React only. The pictures are props (same-origin images with a
 * bright subject; they are read on a canvas).
 *
 *   <MemoryCard onSort={(card, kept) => save(card.date, kept)} />
 *
 * Props
 *   cards     { kind, date, line, quote, src }[] (four or more)   four memories
 *   accent    the playing note and the focus ring                 "#f0a65e"
 *   auto      sorts a card every few seconds while idle           true
 *   onSort    called with (card, kept)
 *   sound     two notes on keep, a low one on let go (never on auto)   true
 *
 * Keyboard: Tab to the deck and press ← to let go, → to keep; the keys on the
 * card are real buttons. Touch: horizontal drags sort, vertical swipes still
 * scroll the page. Reduced motion: the characters hold still, cards change
 * with a fade, nothing plays by itself. Off screen everything stops.
 * Auto: it waits six seconds after your last touch (remove `auto` in a real app).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Card = { kind: string; date: string; line: string; quote: string; src: string };
type Props = {
  cards?: Card[];
  accent?: string;
  auto?: boolean;
  onSort?: (card: Card, kept: boolean) => void;
  sound?: boolean;
};

const CARDS: Card[] = [
  { kind: "Market", date: "NOV 14", line: "You bought the good peaches without a reason", quote: "Told Ines the stall by the fountain is back.", src: "/design/components/memory-card/peach.webp" },
  { kind: "Dinner", date: "NOV 12", line: "You stayed until only the lanterns were lit", quote: "Walked back with Tomás after the long table.", src: "/design/components/memory-card/lantern.webp" },
  { kind: "Walk", date: "NOV 09", line: "You took the long way and saw the first mimosa", quote: "Note by the canal: remember this yellow.", src: "/design/components/memory-card/mimosa.webp" },
  { kind: "Sailing", date: "NOV 08", line: "You said yes to the boat before the forecast", quote: "Dario let me hold the tiller the whole way in.", src: "/design/components/memory-card/sail.webp" },
];

const CARD_W = 264; // the picture is a square as wide as the card, at its top
const PIC_H = 153; // the part of it that is set in type
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/* --------------------------------------------------------------- glyphs --
   A photograph set in type. The picture is read at one sample per character
   cell; each cell gets a level from 0 (thin air, nothing drawn) to 1 (the
   brightest, warmest part of the subject), measured against the picture's
   own range so any photograph with a bright subject works. The level picks
   the character and how solid it is. Afterwards only the cells that change
   are redrawn: the rows a reading line passes over, and a few strays. */
const RAMP = ["·", ":", "-", "/", "=", "+", "*", "7", "3", "9"];
const CELL_W = 7;
const CELL_H = 9;
const GLYPH_FONT = '600 8.5px ui-monospace, "SF Mono", Menlo, monospace';
type Field = { cols: number; rows: number; lv: Float32Array; jit: Uint8Array };

function readField(img: HTMLImageElement, w: number, h: number, box: number, fy: number): Field | null {
  const cols = Math.floor(w / CELL_W);
  const rows = Math.floor(h / CELL_H);
  const c = document.createElement("canvas");
  c.width = cols;
  c.height = rows;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g || !img.naturalWidth) return null;
  // the picture covers a w × box area (object-fit: cover; fy 0 keeps its top, 1 its bottom); the type is the top h of it
  const s = Math.max(w / img.naturalWidth, box / img.naturalHeight);
  const sw = w / s;
  g.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - box / s) * fy, sw, h / s, 0, 0, cols, rows);
  let px: Uint8ClampedArray;
  try {
    px = g.getImageData(0, 0, cols, rows).data;
  } catch {
    return null; // a picture from another origin can't be read: the blurred ground stays
  }
  const n = cols * rows;
  const m = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const r = px[i * 4];
    const gr = px[i * 4 + 1];
    const b = px[i * 4 + 2];
    // brightness, pushed up where it is warm: a peach on blue cloth reads as subject, a pale sky doesn't
    m[i] = ((0.299 * r + 0.587 * gr + 0.114 * b) / 255) * 0.75 + Math.max(-0.4, (r - b) / 255) * 0.5;
  }
  const sorted = Float32Array.from(m).sort();
  const lo = sorted[Math.floor(n * 0.5)];
  const hi = sorted[Math.floor(n * 0.975)];
  const lv = new Float32Array(n);
  for (let i = 0; i < n; i++) lv[i] = clamp((m[i] - lo) / (hi - lo || 1), 0, 1);
  const jit = new Uint8Array(n);
  for (let i = 0; i < n; i++) jit[i] = (i * 7 + ((i / cols) | 0) * 13) % 3;
  return { cols, rows, lv, jit };
}

function drawCell(g: CanvasRenderingContext2D, f: Field, i: number, boost: number) {
  const x = (i % f.cols) * CELL_W;
  const y = ((i / f.cols) | 0) * CELL_H;
  g.clearRect(x, y, CELL_W, CELL_H);
  const v = f.lv[i];
  if (v < 0.07) return;
  const k = clamp(Math.round(v * (RAMP.length - 1)) + f.jit[i] - 1, 0, RAMP.length - 1);
  g.globalAlpha = Math.min(1, (0.22 + v * 0.72) * boost);
  g.fillText(RAMP[k], x + CELL_W / 2, y + CELL_H / 2 + 0.5);
}

function Glyphs({ src, w, h, box = h, fy = 0, ink = "#fffaf2", live, className }: { src: string; w: number; h: number; box?: number; fy?: number; ink?: string; live: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const field = useRef<Field | null>(null);
  const pen = useRef<CanvasRenderingContext2D | null>(null);

  // read the picture once and draw every cell
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    const g = cv.getContext("2d");
    if (!g) return;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.font = GLYPH_FONT;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = ink;
    pen.current = g;
    field.current = null;
    let dead = false;
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      if (dead) return;
      const f = readField(img, w, h, box, fy);
      if (!f) return;
      field.current = f;
      for (let i = 0; i < f.lv.length; i++) drawCell(g, f, i, 1);
    };
    img.src = src;
    return () => {
      dead = true;
      img.onload = null;
    };
  }, [src, w, h, box, fy, ink]);

  // the reading line: about eleven times a second, and only the cells it touches
  useEffect(() => {
    if (!live) return;
    const id = window.setInterval(() => {
      const f = field.current;
      const g = pen.current;
      if (!f || !g || document.hidden) return;
      const line = ((performance.now() / 5200) % 1.25) * f.rows;
      const at = Math.floor(line);
      for (let r = at - 2; r <= at + 1; r++) {
        if (r < 0 || r >= f.rows) continue;
        const boost = 1 + 0.55 * Math.max(0, 1 - Math.abs(r - line) / 1.5);
        for (let c = 0; c < f.cols; c++) {
          const i = r * f.cols + c;
          if (boost > 1) f.jit[i] = (Math.random() * 3) | 0;
          drawCell(g, f, i, boost);
        }
      }
      for (let k = 0; k < 22; k++) {
        const i = (Math.random() * f.lv.length) | 0;
        f.jit[i] = (Math.random() * 3) | 0;
        drawCell(g, f, i, 1);
      }
    }, 90);
    return () => window.clearInterval(id);
  }, [live]);

  return <canvas ref={ref} className={className} style={{ width: w, height: h }} aria-hidden />;
}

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
export default function MemoryCard({ cards = CARDS, accent = "#f0a65e", auto = true, onSort, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<number, HTMLElement>());
  const [order, setOrder] = useState<number[]>(() => cards.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const [photo, setPhoto] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [said, setSaid] = useState("");
  const play = useSound(sound);

  const orderRef = useRef(order);
  const busy = useRef(false);
  const lastTouch = useRef(-1e9);
  const timers = useRef<number[]>([]);
  const drag = useRef<{ x0: number; y0: number; dx: number; k: number; lastX: number; lastT: number; vx: number } | null>(null);
  const report = useRef(onSort);
  useEffect(() => {
    orderRef.current = order;
  }, [order]);
  useEffect(() => {
    report.current = onSort;
  }, [onSort]);
  // another set of cards: start the deck again
  useEffect(() => {
    setOrder(cards.map((_, i) => i));
  }, [cards.length]);

  const later = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
    return id;
  }, []);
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

  /** The top card leaves (1 keeps it, −1 lets it go) and the stack moves up one. */
  const sort = useCallback(
    (way: 1 | -1, gesture: boolean) => {
      if (busy.current || orderRef.current.length < 2) return;
      const id = orderRef.current[0];
      const el = els.current.get(id);
      busy.current = true;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (el) {
        el.style.transition = still ? "opacity 200ms" : "transform 470ms cubic-bezier(.32,.72,.3,1), opacity 300ms ease 130ms";
        el.style.transform = still ? "" : `translate(${way * 330}px, -22px) rotate(${way * 17}deg)`;
        el.style.opacity = "0";
        el.style.setProperty("--mmc-l", way < 0 ? "1" : "0");
        el.style.setProperty("--mmc-r", way > 0 ? "1" : "0");
      }
      setLeaving(id);
      setOrder((o) => [...o.slice(1), o[0]]);
      setPhoto(false);
      setPlaying(false);
      if (gesture) {
        setSaid(`${cards[id]?.date ?? "Card"} ${way > 0 ? "kept" : "let go"}`);
        const card = cards[id];
        if (card) report.current?.(card, way > 0);
      }
      play(way > 0 ? [{ f: 660, d: 0.05 }, { f: 990, d: 0.06, at: 0.07 }] : [{ f: 300, to: 170, d: 0.06, g: 0.035, type: "triangle" }], gesture);
      later(() => {
        if (el) {
          el.style.transition = "none";
          el.style.transform = "";
          el.style.opacity = "";
          el.style.removeProperty("--mmc-l");
          el.style.removeProperty("--mmc-r");
        }
        setLeaving(null);
        busy.current = false;
        later(() => el && (el.style.transition = ""), 60);
      }, 500);
    },
    [cards, later, play]
  );

  const wave = useCallback(
    (gesture: boolean) => {
      setPlaying((p) => {
        if (!p) later(() => setPlaying(false), 2600);
        return !p;
      });
      play([{ f: 520, to: 700, d: 0.04, g: 0.03 }], gesture);
    },
    [later, play]
  );

  /* a new accent is shown at once: the note plays (silently, nobody pressed) and the deck holds a moment */
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    if (reduced) return;
    lastTouch.current = Math.max(lastTouch.current, performance.now() - 6000 + 2600);
    if (!playingRef.current && !busy.current) wave(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accent]);

  /* AUTO: left alone, it sorts itself (no sound), and waits six seconds after any touch. */
  useEffect(() => {
    if (!auto || reduced || !visible) return;
    const SCRIPT = ["keep", "wave", "keep", "go", "keep"] as const;
    let step = 0;
    const id = window.setInterval(() => {
      if (document.hidden || performance.now() - lastTouch.current < 6000 || drag.current) return;
      const act = SCRIPT[step++ % SCRIPT.length];
      if (act === "wave") wave(false);
      else sort(act === "keep" ? 1 : -1, false);
    }, 3100);
    return () => window.clearInterval(id);
  }, [auto, reduced, visible, sort, wave]);

  const touched = () => {
    lastTouch.current = performance.now();
  };

  /* dragging the top card */
  const onDown = (e: RPointerEvent<HTMLElement>, id: number) => {
    if (busy.current || orderRef.current[0] !== id || (e.target as HTMLElement).closest("button")) return;
    const el = e.currentTarget;
    const k = el.getBoundingClientRect().width / CARD_W || 1; // a gallery may draw the block scaled down
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    drag.current = { x0: e.clientX, y0: e.clientY, dx: 0, k, lastX: e.clientX, lastT: e.timeStamp, vx: 0 };
  };
  const onMove = (e: RPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    const el = e.currentTarget;
    d.dx = (e.clientX - d.x0) / d.k;
    const dy = (e.clientY - d.y0) / d.k;
    const dt = e.timeStamp - d.lastT;
    if (dt > 0) d.vx = d.vx * 0.6 + (((e.clientX - d.lastX) / d.k) / dt) * 0.4;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    el.style.transform = `translate(${d.dx}px, ${dy * 0.28}px) rotate(${d.dx / 16}deg)`;
    el.style.setProperty("--mmc-l", String(clamp(-d.dx / 80, 0, 1)));
    el.style.setProperty("--mmc-r", String(clamp(d.dx / 80, 0, 1)));
  };
  const onUp = (e: RPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = e.currentTarget;
    if (Math.abs(d.dx) > 80 || (Math.abs(d.vx) > 0.5 && Math.abs(d.dx) > 22)) {
      sort(d.dx > 0 ? 1 : -1, true);
      return;
    }
    el.style.transition = "";
    el.style.transform = "";
    el.style.removeProperty("--mmc-l");
    el.style.removeProperty("--mmc-r");
  };
  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowLeft") sort(-1, true);
    else if (e.key === "ArrowRight") sort(1, true);
    else return;
    e.preventDefault();
  };

  return (
    <div ref={root} className="mmc" style={{ "--mmc-accent": accent } as CSSProperties} onPointerDownCapture={touched} onKeyDownCapture={touched}>
      <style>{css}</style>
      <div className="mmc-deck" role="group" aria-label="Memories. Left arrow lets the top card go, right arrow keeps it." tabIndex={0} onKeyDown={onKey}>
        {cards.map((m, id) => {
          const pos = order.indexOf(id);
          const top = pos === 0;
          return (
            <article
              key={id}
              ref={(el) => {
                if (el) els.current.set(id, el);
                else els.current.delete(id);
              }}
              className="mmc-card"
              data-pos={Math.min(pos, 3)}
              data-leaving={leaving === id || undefined}
              data-photo={top && photo}
              data-playing={top && playing}
              aria-hidden={!top}
              onPointerDown={(e) => onDown(e, id)}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
            >
              <img className="mmc-blur" src={m.src} alt="" draggable={false} />
              <img className="mmc-soft" src={m.src} alt="" draggable={false} />
              <img className="mmc-photo" src={m.src} alt="" draggable={false} />
              <Glyphs className="mmc-glyphs" src={m.src} w={CARD_W} h={PIC_H} box={CARD_W} live={top && visible && !reduced && !photo} />
              <span className="mmc-melt" aria-hidden />
              <span className="mmc-chip">{m.kind}</span>
              <button type="button" className="mmc-eye" tabIndex={top ? 0 : -1} aria-pressed={top && photo} aria-label="Show the photograph" onClick={() => setPhoto((p) => !p)}>
                <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden>
                  <path d="M1.8 10S4.9 4.6 10 4.6 18.2 10 18.2 10 15.1 15.4 10 15.4 1.8 10 1.8 10Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <circle cx="10" cy="10" r="2.5" fill="currentColor" />
                </svg>
              </button>
              <div className="mmc-body">
                <p className="mmc-line">
                  <span className="mmc-date">{m.date}:</span>
                  {m.line}
                </p>
                <p className="mmc-quote">{m.quote}</p>
                <div className="mmc-keys">
                  <button type="button" className="mmc-key mmc-no" tabIndex={top ? 0 : -1} aria-label="Let it go" onClick={() => sort(-1, true)}>
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
                      <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    </svg>
                  </button>
                  <button type="button" className="mmc-key mmc-wave" tabIndex={top ? 0 : -1} aria-pressed={top && playing} aria-label="Play the note" onClick={() => wave(true)}>
                    <span className="mmc-bars" aria-hidden>
                      <i />
                      <i />
                      <i />
                      <i />
                      <i />
                    </span>
                  </button>
                  <button type="button" className="mmc-key mmc-yes" tabIndex={top ? 0 : -1} aria-label="Keep it" onClick={() => sort(1, true)}>
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
                      <path d="M3.6 10.6l4.3 4.2 8.6-9.4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
              <span className="mmc-cover" aria-hidden />
            </article>
          );
        })}
      </div>
      <span className="mmc-said" role="status" aria-live="polite">
        {said}
      </span>
    </div>
  );
}

const css = `
.mmc {
  --mmc-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; width: ${CARD_W}px; height: 294px; color: #fff; font-family: inherit;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.mmc, .mmc *, .mmc *::before, .mmc *::after { box-sizing: border-box; }
:where(.mmc) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.mmc) p { margin: 0; }
.mmc button:focus-visible, .mmc-deck:focus-visible { outline: 2px solid var(--mmc-accent); outline-offset: 3px; }
.mmc img { display: block; -webkit-user-drag: none; }
.mmc-said { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

.mmc-deck { position: absolute; left: 0; top: 0; width: ${CARD_W}px; height: 276px; border-radius: 34px; }
.mmc-card {
  position: absolute; inset: 0; border-radius: 34px; overflow: hidden; isolation: isolate;
  background: #3a3331; transform-origin: 50% 100%; touch-action: pan-y; cursor: grab;
  transition: transform 560ms var(--mmc-spring), opacity 300ms ease;
  box-shadow: 0 22px 40px -20px rgba(0,0,0,.7);
  will-change: transform;
}
.mmc-card:active { cursor: grabbing; }
.mmc-card[data-pos="0"] { z-index: 4; }
.mmc-card[data-pos="1"] { z-index: 3; transform: translateY(9px) scale(.92); pointer-events: none; }
.mmc-card[data-pos="2"] { z-index: 2; transform: translateY(18px) scale(.84); pointer-events: none; }
.mmc-card[data-pos="3"] { z-index: 1; transform: translateY(21px) scale(.78); pointer-events: none; opacity: 0; }
.mmc-card[data-leaving] { z-index: 6; pointer-events: none; }
.mmc-card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 8; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1.5px 0 rgba(255,255,255,.2); }
.mmc-cover { position: absolute; inset: 0; z-index: 7; background: #343435; opacity: 0; pointer-events: none; transition: opacity 420ms ease, background-color 420ms ease; }
.mmc-card[data-pos="1"] .mmc-cover { opacity: 1; }
.mmc-card[data-pos="2"] .mmc-cover, .mmc-card[data-pos="3"] .mmc-cover { opacity: 1; background: #2a2a2b; }
.mmc-card[data-leaving] .mmc-cover { opacity: 0; transition: none; }

/* the picture, four times: its colours (the frost), its soft shapes, the photograph itself, and the type */
.mmc-blur { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 100%; filter: blur(24px) saturate(1.25); transform: scale(1.3); }
.mmc-soft, .mmc-photo { position: absolute; left: 0; top: 0; width: ${CARD_W}px; height: ${CARD_W}px; object-fit: cover; -webkit-mask-image: linear-gradient(180deg, #000 0, #000 44%, transparent 88%); mask-image: linear-gradient(180deg, #000 0, #000 44%, transparent 88%); }
.mmc-soft { filter: blur(5px) saturate(1.15); transform: scale(1.03); }
.mmc-photo { opacity: 0; transition: opacity 420ms ease; }
.mmc-glyphs { position: absolute; left: 0; top: 0; transition: opacity 320ms ease; -webkit-mask-image: linear-gradient(180deg, #000 0, #000 56%, transparent 90%); mask-image: linear-gradient(180deg, #000 0, #000 56%, transparent 90%); }
.mmc-card[data-photo="true"] .mmc-photo { opacity: 1; }
.mmc-card[data-photo="true"] .mmc-glyphs { opacity: 0; }
.mmc-melt { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,14,12,.12) 0, rgba(30,20,18,0) 20%, rgba(44,30,27,.4) 46%, rgba(40,27,25,.56) 100%); }

.mmc-chip { position: absolute; left: 14px; top: 14px; height: 28px; padding: 0 12px; display: flex; align-items: center; border-radius: 14px; background: rgba(32,40,48,.78); font-size: 11.5px; font-weight: 400; letter-spacing: .01em; color: rgba(255,255,255,.94); }
.mmc-eye { position: absolute; right: 14px; top: 14px; width: 28px; height: 28px; border-radius: 50%; display: grid; place-items: center; background: rgba(32,40,48,.78); color: rgba(255,255,255,.9); transition: transform 380ms var(--mmc-spring), background-color 200ms, color 200ms; }
:where(.mmc) .mmc-eye { display: grid; }
.mmc-eye::before { content: ""; position: absolute; inset: -8px; }
.mmc-eye:active { transform: scale(.88); }
.mmc-eye[aria-pressed="true"] { background: #fff; color: #1b1b1c; }

.mmc-body { position: absolute; left: 16px; right: 16px; bottom: 14px; }
.mmc-line { font-size: 17px; line-height: 21px; font-weight: 500; letter-spacing: -.015em; text-wrap: balance; text-shadow: 0 1px 16px rgba(40,20,14,.38); }
.mmc-date { display: block; }
.mmc-quote { margin-top: 10px; padding-left: 9px; border-left: 2px solid rgba(255,255,255,.34); font-size: 12.5px; line-height: 17px; font-weight: 300; color: rgba(255,255,255,.7); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color 300ms, border-color 300ms; }
.mmc-card[data-playing="true"] .mmc-quote { color: #fff; border-left-color: var(--mmc-accent); }

.mmc-keys { display: flex; gap: 8px; margin-top: 13px; }
.mmc-key { height: 44px; flex: 1; border-radius: 22px; display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.15); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 1px rgba(255,255,255,.05); transition: transform 380ms var(--mmc-spring), background-color 180ms; }
:where(.mmc) .mmc-key { display: grid; }
.mmc-wave { flex: 0 0 50px; }
.mmc-no { background: rgba(255,255,255, calc(.15 + var(--mmc-l, 0) * .3)); transform: scale(calc(1 + var(--mmc-l, 0) * .05)); }
.mmc-yes { background: rgba(255,255,255, calc(.15 + var(--mmc-r, 0) * .3)); transform: scale(calc(1 + var(--mmc-r, 0) * .05)); }
.mmc-key:active { transform: scale(.95); }

.mmc-bars { display: flex; align-items: center; gap: 2.5px; height: 18px; }
.mmc-bars i { display: block; width: 2.4px; border-radius: 2px; background: currentColor; height: 7px; }
.mmc-bars i:nth-child(2), .mmc-bars i:nth-child(4) { height: 12px; }
.mmc-bars i:nth-child(3) { height: 18px; }
.mmc-wave[aria-pressed="true"] { color: var(--mmc-accent); }
.mmc-wave[aria-pressed="true"] .mmc-bars i { animation: mmc-level 640ms ease-in-out infinite alternate; }
.mmc-bars i:nth-child(1) { animation-delay: -120ms !important; }
.mmc-bars i:nth-child(2) { animation-delay: -420ms !important; }
.mmc-bars i:nth-child(3) { animation-delay: -260ms !important; }
.mmc-bars i:nth-child(4) { animation-delay: -560ms !important; }
.mmc-bars i:nth-child(5) { animation-delay: -40ms !important; }
@keyframes mmc-level { from { height: 4px; } to { height: 18px; } }

@media (prefers-reduced-motion: reduce) {
  .mmc *, .mmc *::after { animation: none !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
}
`;
