"use client";
// Construct Design · recall. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=recall

/**
 * RECALL · iPhone app screen (Productivity)
 *
 * The evening screen of a voice journal. All day you talk to it; at night it
 * hands the day back as cards, one thing each, and you decide what stays.
 *
 *   the picture    of each card is a photograph set in type: a blurred copy is
 *                  the ground, and the bright parts are drawn over it as small
 *                  characters, picked by brightness. A line is always being
 *                  read: the characters under it change as it goes down.
 *                  The round key with the eye shows the real photograph
 *   the card       drag it. Left lets it go, right keeps it; it leaves with a
 *                  tilt and the next one rises from the stack. The two wide
 *                  glass keys do the same, and light up as you pull
 *   the wave key   plays the note the card was made from
 *   the counters   roll by one when a card is kept
 *   the glass bar  three tabs under one dark lozenge that stretches to the
 *                  next (Days and You are real, small screens), and a
 *                  detached key that listens for a new note
 *
 * One file, React only; Lexend and Geist Mono from Google Fonts; four
 * photographs (props, defaults in /design/apps/recall/).
 *
 *   <Recall />
 *   <Recall accent="#7fe0b0" pace={1.4} />
 *
 * Props
 *   accent     the one colour: the chosen tab, the live key      "#f0a65e"
 *   pace       how fast it plays by itself (0 = never)           1
 *   pictures   the four photographs, one per card                /design/apps/recall/*.webp
 *   sound      a tick on the tabs, two notes on a kept card      true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the deck (← lets go, → keeps), to the keys on the card, to
 * the tabs (← → move) and the listening key. Reduced motion: the characters
 * hold still, cards change place without the flight, nothing plays by itself.
 * Left alone it sorts a card every few seconds (see DEMO below) so the screen
 * is alive in a gallery: set pace={0} in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  pace?: number;
  pictures?: string[];
  sound?: boolean;
};

const PICTURES = ["/design/apps/recall/peach.webp", "/design/apps/recall/lantern.webp", "/design/apps/recall/mimosa.webp", "/design/apps/recall/sail.webp"];

type Memory = { id: number; kind: string; date: string; line: string; quote: string };
const MEMORIES: Memory[] = [
  { id: 0, kind: "Market", date: "NOV 14", line: "You bought the good peaches and didn't wait for a reason", quote: "Told Ines the stall by the fountain is back. She said bring six, and one for the walk home." },
  { id: 1, kind: "Dinner", date: "NOV 12", line: "You stayed until the lanterns were the only light left", quote: "Walked back with Tomás after the long table. He asked about Lisbon and I said yes out loud." },
  { id: 2, kind: "Walk", date: "NOV 09", line: "You took the long way home and saw the first mimosa", quote: "Note by the canal: remember this yellow in January. Call grandma, she planted one." },
  { id: 3, kind: "Sailing", date: "NOV 08", line: "You said yes to the boat before you checked the forecast", quote: "Wind picked up past the point. Dario let me hold the tiller the whole way in." },
];
const DAYS = [
  { day: "Sat 14 Nov", note: "3 kept · 1 let go", n: 4, pic: 0 },
  { day: "Thu 12 Nov", note: "5 kept", n: 5, pic: 1 },
  { day: "Mon 9 Nov", note: "2 kept · 2 let go", n: 4, pic: 2 },
  { day: "Sun 8 Nov", note: "6 kept · 1 let go", n: 7, pic: 3 },
  { day: "Fri 6 Nov", note: "4 kept", n: 4, pic: 1 },
];
const WEEK: [string, boolean][] = [["M", true], ["T", true], ["W", false], ["T", true], ["F", true], ["S", true], ["S", true]];
const TABS = ["Days", "Deck", "You"] as const;
const START = { kept: 48, threads: 312, today: 7 };

const CARD_W = 345;
const PIC = 345; // the photograph is a square as wide as the card, at its top
const PIC_H = 234; // the part of it that is set in type
const TAB_W = 82;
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

/* --------------------------------------------------------------- screen */
export default function Recall({ accent = "#f0a65e", pace = 1, pictures = PICTURES, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef(new Map<number, HTMLElement>());
  const [order, setOrder] = useState<number[]>(() => MEMORIES.map((m) => m.id));
  const [leaving, setLeaving] = useState<number | null>(null);
  const [tab, setTab] = useState(1);
  const [dir, setDir] = useState<1 | -1>(1);
  const [counts, setCounts] = useState(START);
  const [photo, setPhoto] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [listening, setListening] = useState(false);
  const [keepLocal, setKeepLocal] = useState(true);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const play = useSound(sound);

  const orderRef = useRef(order);
  const tabRef = useRef(tab);
  const busy = useRef(false);
  const lastTouch = useRef(-1e9);
  const timers = useRef<number[]>([]);
  const drag = useRef<{ id: number; x0: number; y0: number; dx: number; k: number; lastX: number; lastT: number; vx: number } | null>(null);
  useEffect(() => {
    orderRef.current = order;
  }, [order]);
  useEffect(() => {
    tabRef.current = tab;
  }, [tab]);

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

  const pic = (i: number) => pictures[i % pictures.length] ?? PICTURES[i % PICTURES.length];

  /** The top card leaves (1 keeps it, −1 lets it go) and the stack moves up one. */
  const sort = useCallback(
    (way: 1 | -1, gesture: boolean) => {
      if (busy.current) return;
      const id = orderRef.current[0];
      const el = cards.current.get(id);
      busy.current = true;
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (el) {
        el.style.transition = still ? "opacity 200ms" : "transform 470ms cubic-bezier(.32,.72,.3,1), opacity 300ms ease 130ms";
        el.style.transform = still ? "" : `translate(${way * 440}px, -30px) rotate(${way * 17}deg)`;
        el.style.opacity = "0";
        el.style.setProperty("--rc-l", way < 0 ? "1" : "0");
        el.style.setProperty("--rc-r", way > 0 ? "1" : "0");
      }
      setLeaving(id);
      setOrder((o) => [...o.slice(1), o[0]]);
      setPhoto(false);
      setPlaying(false);
      setCounts((c) => {
        if (c.today <= 1) return START; // the day is sorted: the demo starts over
        return way > 0 ? { kept: c.kept + 1, threads: c.threads + 3, today: c.today - 1 } : { ...c, today: c.today - 1 };
      });
      play(way > 0 ? [{ f: 660, d: 0.05 }, { f: 990, d: 0.06, at: 0.07 }] : [{ f: 300, to: 170, d: 0.06, g: 0.035, type: "triangle" }], gesture);
      later(() => {
        if (el) {
          el.style.transition = "none";
          el.style.transform = "";
          el.style.opacity = "";
          el.style.removeProperty("--rc-l");
          el.style.removeProperty("--rc-r");
        }
        setLeaving(null);
        busy.current = false;
        later(() => el && (el.style.transition = ""), 60);
      }, 500);
    },
    [later, play]
  );

  const choose = useCallback(
    (i: number, gesture: boolean) => {
      if (i === tabRef.current) return;
      setDir(i > tabRef.current ? 1 : -1);
      setTab(i);
      play([{ f: 1500, to: 1100, d: 0.03, g: 0.03 }], gesture);
    },
    [play]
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

  const listen = useCallback(
    (gesture: boolean) => {
      setListening((on) => {
        if (on) return false;
        later(() => {
          setListening((still) => {
            if (still) setCounts((c) => ({ ...c, today: Math.min(9, c.today + 1) }));
            return false;
          });
        }, 2800);
        return true;
      });
      play([{ f: 520, to: 880, d: 0.05 }], gesture);
    },
    [later, play]
  );

  /* DEMO: left alone, it plays itself (no sound), and stops for six seconds after any touch. */
  useEffect(() => {
    if (reduced || !visible || pace <= 0) return;
    const SCRIPT = ["keep", "wave", "keep", "go", "days", "deck", "keep", "listen", "keep", "go"] as const;
    let step = 0;
    const id = window.setInterval(() => {
      if (document.hidden || performance.now() - lastTouch.current < 6000 || drag.current) return;
      const act = SCRIPT[step++ % SCRIPT.length];
      if (act === "days") return choose(0, false);
      if (tabRef.current !== 1) return choose(1, false);
      if (act === "keep") sort(1, false);
      else if (act === "go") sort(-1, false);
      else if (act === "wave") wave(false);
      else if (act === "listen") listen(false);
    }, 3100 / pace);
    return () => window.clearInterval(id);
  }, [reduced, visible, pace, choose, sort, wave, listen]);

  const touched = () => {
    lastTouch.current = performance.now();
  };

  /* dragging the top card */
  const onDown = (e: RPointerEvent<HTMLElement>, id: number) => {
    if (busy.current || orderRef.current[0] !== id || (e.target as HTMLElement).closest("button")) return;
    const el = e.currentTarget;
    const k = (root.current?.getBoundingClientRect().width ?? 393) / 393 || 1; // the gallery draws the screen scaled down
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    drag.current = { id, x0: e.clientX, y0: e.clientY, dx: 0, k, lastX: e.clientX, lastT: e.timeStamp, vx: 0 };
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
    el.style.transform = `translate(${d.dx}px, ${dy * 0.28}px) rotate(${d.dx / 19}deg)`;
    el.style.setProperty("--rc-l", String(clamp(-d.dx / 96, 0, 1)));
    el.style.setProperty("--rc-r", String(clamp(d.dx / 96, 0, 1)));
  };
  const onUp = (e: RPointerEvent<HTMLElement>) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    const el = e.currentTarget;
    if (Math.abs(d.dx) > 96 || (Math.abs(d.vx) > 0.55 && Math.abs(d.dx) > 26)) {
      sort(d.dx > 0 ? 1 : -1, true);
      return;
    }
    el.style.transition = "";
    el.style.transform = "";
    el.style.removeProperty("--rc-l");
    el.style.removeProperty("--rc-r");
  };
  const onDeckKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "ArrowLeft") sort(-1, true);
    else if (e.key === "ArrowRight") sort(1, true);
    else return;
    e.preventDefault();
  };
  const onTabKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = clamp(tab + step, 0, TABS.length - 1);
    choose(next, true);
    (e.currentTarget.querySelectorAll("button")[next] as HTMLButtonElement | undefined)?.focus();
  };

  const deckOn = tab === 1;
  return (
    <div ref={root} className="rc-root" style={{ "--rc-accent": accent } as CSSProperties} data-listening={listening} onPointerDownCapture={touched} onKeyDownCapture={touched}>
      <style>{css}</style>
      <StatusBar />

      <dl className="rc-counts">
        {(
          [
            ["Kept", counts.kept, 0],
            ["Threads", counts.threads, 0],
            ["Today", counts.today, 2],
          ] as const
        ).map(([label, value, pad]) => (
          <div key={label}>
            <dd>
              <Roll value={value} pad={pad} />
            </dd>
            <dt>{label}</dt>
          </div>
        ))}
      </dl>

      {/* Deck */}
      <section className="rc-view rc-deckview" data-on={deckOn} aria-hidden={!deckOn}>
        <div className="rc-deck" role="group" aria-label="Today's cards. Left arrow lets the top card go, right arrow keeps it." tabIndex={deckOn ? 0 : -1} onKeyDown={onDeckKey}>
          {MEMORIES.map((m) => {
            const pos = order.indexOf(m.id);
            const top = pos === 0 && deckOn;
            const src = pic(m.id);
            return (
              <article
                key={m.id}
                ref={(el) => {
                  if (el) cards.current.set(m.id, el);
                  else cards.current.delete(m.id);
                }}
                className="rc-card"
                data-pos={Math.min(pos, 3)}
                data-leaving={leaving === m.id || undefined}
                data-photo={pos === 0 && photo}
                data-playing={pos === 0 && playing}
                aria-hidden={pos !== 0}
                onPointerDown={(e) => onDown(e, m.id)}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
              >
                <img className="rc-blur" src={src} alt="" draggable={false} />
                <img className="rc-soft" src={src} alt="" draggable={false} />
                <img className="rc-photo" src={src} alt="" draggable={false} />
                <Glyphs className="rc-glyphs" src={src} w={CARD_W} h={PIC_H} box={PIC} live={top && visible && !reduced && !photo} />
                <span className="rc-melt" aria-hidden />
                <span className="rc-chip">{m.kind}</span>
                <button type="button" className="rc-eye" tabIndex={top ? 0 : -1} aria-pressed={pos === 0 && photo} aria-label="Show the photograph" onClick={() => setPhoto((p) => !p)}>
                  <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden>
                    <path d="M1.8 10S4.9 4.6 10 4.6 18.2 10 18.2 10 15.1 15.4 10 15.4 1.8 10 1.8 10Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                    <circle cx="10" cy="10" r="2.5" fill="currentColor" />
                  </svg>
                </button>
                <div className="rc-body">
                  <p className="rc-line">
                    <span className="rc-date">{m.date}:</span>
                    {m.line}
                  </p>
                  <p className="rc-quote">{m.quote}</p>
                  <div className="rc-keys">
                    <button type="button" className="rc-key rc-no" tabIndex={top ? 0 : -1} aria-label="Let it go" onClick={() => sort(-1, true)}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
                        <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      </svg>
                    </button>
                    <button type="button" className="rc-key rc-wave" tabIndex={top ? 0 : -1} aria-pressed={pos === 0 && playing} aria-label="Play the note" onClick={() => wave(true)}>
                      <span className="rc-bars" aria-hidden>
                        <i />
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                    </button>
                    <button type="button" className="rc-key rc-yes" tabIndex={top ? 0 : -1} aria-label="Keep it" onClick={() => sort(1, true)}>
                      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
                        <path d="M3.6 10.6l4.3 4.2 8.6-9.4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                  </div>
                </div>
                <span className="rc-cover" aria-hidden />
              </article>
            );
          })}
        </div>
        <p className="rc-hint" role="status">
          {listening ? (
            <>
              <b className="rc-live" aria-hidden />
              Listening. Say what happened,
              <br />
              and it becomes tonight&rsquo;s next card
            </>
          ) : (
            <>
              Swipe left to let go, right to keep
              <br />
              tap the eye to see the photograph
            </>
          )}
        </p>
      </section>

      {/* Days */}
      <section className="rc-view rc-days" data-on={tab === 0} aria-hidden={tab !== 0}>
        <h2 className="rc-h">This week</h2>
        <ul>
          {DAYS.map((d, i) => (
            <li key={d.day} style={{ "--rc-i": i } as CSSProperties}>
              <img src={pic(d.pic)} alt="" draggable={false} />
              <span className="rc-day">
                <b>{d.day}</b>
                <small>{d.note}</small>
              </span>
              <span className="rc-n">{String(d.n).padStart(2, "0")}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* You */}
      <section className="rc-view rc-you" data-on={tab === 2} aria-hidden={tab !== 2}>
        <h2 className="rc-name">Maren Holt</h2>
        <p className="rc-since">Recalling since March · 26 days in a row</p>
        <ol className="rc-week" aria-label="This week">
          {WEEK.map(([d, on], i) => (
            <li key={i} data-on={on}>
              <i aria-hidden />
              {d}
            </li>
          ))}
        </ol>
        <ul className="rc-rows">
          <li>
            <span>Hand the day back at</span>
            <b className="rc-mono">21:30</b>
          </li>
          <li>
            <span>Voice</span>
            <b>English</b>
          </li>
          <li>
            <span>Keep notes on this iPhone only</span>
            <button type="button" className="rc-switch" role="switch" aria-checked={keepLocal} aria-label="Keep notes on this iPhone only" tabIndex={tab === 2 ? 0 : -1} onClick={() => setKeepLocal((v) => !v)}>
              <i aria-hidden />
            </button>
          </li>
        </ul>
      </section>

      {/* The glass bar */}
      <nav className="rc-bar" aria-label="Recall">
        <div className="rc-pill" role="tablist" aria-label="Sections" onKeyDown={onTabKey}>
          <span className="rc-light" aria-hidden>
            <i style={{ left: 4 + tab * TAB_W + TAB_W / 2 }} />
          </span>
          <span className="rc-loz" data-dir={dir} style={{ left: 4 + tab * TAB_W, right: 4 + (TABS.length - 1 - tab) * TAB_W }} aria-hidden />
          {TABS.map((t, i) => (
            <button key={t} type="button" role="tab" aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} className="rc-tab" onClick={() => choose(i, true)}>
              <TabIcon i={i} on={tab === i} />
              <span>{t}</span>
            </button>
          ))}
        </div>
        <button type="button" className="rc-mic" aria-pressed={listening} aria-label={listening ? "Stop listening" : "Record a note"} onClick={() => listen(true)}>
          <svg className="rc-mic-i" viewBox="0 0 24 24" width="24" height="24" aria-hidden>
            <rect x="8.6" y="2.6" width="6.8" height="11.6" rx="3.4" fill="currentColor" />
            <path d="M5.4 11.2a6.6 6.6 0 0 0 13.2 0M12 17.8v3.4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
          </svg>
          <span className="rc-bars rc-mic-bars" aria-hidden>
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
        </button>
      </nav>

      <div className="rc-home" aria-hidden />
    </div>
  );
}

/** A number whose digits roll in from below when they change. */
function Roll({ value, pad }: { value: number; pad: number }) {
  const s = String(value).padStart(pad, "0");
  return (
    <span className="rc-roll" aria-label={s}>
      {s.split("").map((d, i) => (
        <span key={`${s.length - i}:${d}`} aria-hidden>
          {d}
        </span>
      ))}
    </span>
  );
}

function TabIcon({ i, on }: { i: number; on: boolean }) {
  const fill = on ? "currentColor" : "none";
  if (i === 0)
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
        <rect x="3.8" y="5.2" width="16.4" height="15" rx="4.2" fill={fill} stroke="currentColor" strokeWidth="1.7" />
        <path d="M8.2 3.2v3.6M15.8 3.2v3.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <path d="M4.4 10.4h15.2" fill="none" stroke={on ? "#2a2a2b" : "currentColor"} strokeWidth="1.7" />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
        <path d="M7.6 4.4h8.8M6.2 7.4h11.6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
        <rect x="4" y="10.4" width="16" height="10.4" rx="3.6" fill={fill} stroke="currentColor" strokeWidth="1.7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
      <circle cx="12" cy="8" r="4" fill={fill} stroke="currentColor" strokeWidth="1.7" />
      <path d="M4.6 20.4c.9-3.6 3.8-5.6 7.4-5.6s6.5 2 7.4 5.6Z" fill={fill} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="rc-status" aria-hidden>
      <span className="rc-clock">9:41</span>
      <span className="rc-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="19" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Geist+Mono:wght@300;400&family=Lexend:wght@300;400;500&display=swap');

.rc-root {
  --rc-ground: #1b1b1c;
  --rc-ink2: rgba(255,255,255,.7);
  --rc-ink3: #7d7d80;
  --rc-glass: rgba(255,255,255,.075);
  --rc-edge: rgba(255,255,255,.17);
  --rc-spring: cubic-bezier(.3,1.4,.5,1);
  --rc-out: cubic-bezier(.2,.8,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(86% 58% at 50% 47%, #2a2a2b 0, #202021 58%, var(--rc-ground) 100%);
  color: #fff;
  font-family: "Lexend", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.rc-root, .rc-root *, .rc-root *::before, .rc-root *::after { box-sizing: border-box; }
:where(.rc-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.rc-root button:focus-visible, .rc-deck:focus-visible { outline: 2px solid var(--rc-accent); outline-offset: 3px; }
:where(.rc-root) :where(p, ul, ol, dl, dd, dt, h2) { margin: 0; padding: 0; list-style: none; font-weight: inherit; }
.rc-root img { display: block; -webkit-user-drag: none; }

.rc-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.rc-clock { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.rc-sys { display: flex; gap: 6px; align-items: center; }
.rc-sys svg { fill: currentColor; display: block; }
.rc-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: rgba(255,255,255,.55); z-index: 9; }

/* the three counters */
.rc-counts { position: absolute; top: 96px; left: 0; right: 0; display: flex; justify-content: center; gap: 12px; text-align: center; }
.rc-counts > div { width: 96px; }
.rc-counts dd { font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace; font-weight: 300; font-size: 31px; line-height: 36px; letter-spacing: -.02em; color: rgba(255,255,255,.92); }
.rc-counts dt { margin-top: 4px; font-size: 12px; line-height: 16px; font-weight: 300; color: var(--rc-ink3); letter-spacing: .01em; }
.rc-roll { display: inline-flex; overflow: hidden; height: 36px; }
.rc-roll > span { display: block; animation: rc-roll 520ms var(--rc-spring) both; }
@keyframes rc-roll { from { transform: translateY(70%); opacity: 0; filter: blur(3px); } }

/* one view at a time */
.rc-view { position: absolute; left: 0; right: 0; top: 178px; bottom: 112px; opacity: 0; transform: scale(.97) translateY(8px); pointer-events: none; transition: opacity 240ms ease, transform 420ms var(--rc-out), visibility 0s 240ms; visibility: hidden; }
.rc-view[data-on="true"] { opacity: 1; transform: none; pointer-events: auto; visibility: visible; transition: opacity 320ms ease 60ms, transform 520ms var(--rc-spring) 40ms, visibility 0s; }

/* the deck */
.rc-deck { position: absolute; left: 24px; top: 12px; width: 345px; height: 448px; border-radius: 42px; }
.rc-card {
  position: absolute; inset: 0; border-radius: 42px; overflow: hidden; isolation: isolate;
  background: #3a3331; transform-origin: 50% 100%; touch-action: pan-y; cursor: grab;
  transition: transform 560ms var(--rc-spring), opacity 300ms ease;
  box-shadow: 0 26px 46px -22px rgba(0,0,0,.7);
  will-change: transform;
}
.rc-card:active { cursor: grabbing; }
.rc-card[data-pos="0"] { z-index: 4; }
.rc-card[data-pos="1"] { z-index: 3; transform: translateY(13px) scale(.92); pointer-events: none; }
.rc-card[data-pos="2"] { z-index: 2; transform: translateY(26px) scale(.84); pointer-events: none; }
.rc-card[data-pos="3"] { z-index: 1; transform: translateY(30px) scale(.78); pointer-events: none; opacity: 0; }
.rc-card[data-leaving] { z-index: 6; pointer-events: none; }
.rc-card::after { content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: 8; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1.5px 0 rgba(255,255,255,.2); }
.rc-cover { position: absolute; inset: 0; z-index: 7; background: #343435; opacity: 0; pointer-events: none; transition: opacity 420ms ease, background-color 420ms ease; }
.rc-card[data-pos="1"] .rc-cover { opacity: 1; }
.rc-card[data-pos="2"] .rc-cover, .rc-card[data-pos="3"] .rc-cover { opacity: 1; background: #2a2a2b; }
.rc-card[data-leaving] .rc-cover { opacity: 0; transition: none; }

/* the picture, four times: its colours (the frost), its soft shapes, the photograph itself, and the type */
.rc-blur { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 100%; filter: blur(30px) saturate(1.25); transform: scale(1.3); }
.rc-soft, .rc-photo { position: absolute; left: 0; top: 0; width: ${PIC}px; height: ${PIC}px; object-fit: cover; -webkit-mask-image: linear-gradient(180deg, #000 0, #000 44%, transparent 88%); mask-image: linear-gradient(180deg, #000 0, #000 44%, transparent 88%); }
.rc-soft { filter: blur(7px) saturate(1.15); transform: scale(1.03); }
.rc-photo { opacity: 0; transition: opacity 420ms ease; }
.rc-glyphs { position: absolute; left: 0; top: 0; transition: opacity 320ms ease; -webkit-mask-image: linear-gradient(180deg, #000 0, #000 56%, transparent 90%); mask-image: linear-gradient(180deg, #000 0, #000 56%, transparent 90%); }
.rc-card[data-photo="true"] .rc-photo { opacity: 1; }
.rc-card[data-photo="true"] .rc-glyphs { opacity: 0; }
.rc-melt { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(20,14,12,.12) 0, rgba(30,20,18,0) 20%, rgba(44,30,27,.4) 46%, rgba(40,27,25,.56) 100%); }

.rc-chip { position: absolute; left: 20px; top: 20px; height: 34px; padding: 0 15px; display: flex; align-items: center; border-radius: 17px; background: rgba(32,40,48,.78); font-size: 12.5px; font-weight: 400; letter-spacing: .01em; color: rgba(255,255,255,.94); }
.rc-eye { position: absolute; right: 20px; top: 20px; width: 34px; height: 34px; border-radius: 50%; display: grid; place-items: center; background: rgba(32,40,48,.78); color: rgba(255,255,255,.9); transition: transform 380ms var(--rc-spring), background-color 200ms, color 200ms; }
:where(.rc-root) .rc-eye { display: grid; }
.rc-eye::before { content: ""; position: absolute; inset: -6px; }
.rc-eye:active { transform: scale(.88); }
.rc-eye[aria-pressed="true"] { background: #fff; color: #1b1b1c; }

.rc-body { position: absolute; left: 24px; right: 24px; bottom: 24px; }
.rc-line { font-size: 23px; line-height: 28px; font-weight: 500; letter-spacing: -.015em; text-wrap: balance; text-shadow: 0 1px 16px rgba(40,20,14,.38); }
.rc-date { display: block; }
.rc-quote { margin-top: 17px; padding-left: 12px; border-left: 2px solid rgba(255,255,255,.34); font-size: 15px; line-height: 20px; font-weight: 300; color: var(--rc-ink2); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; transition: color 300ms, border-color 300ms; }
.rc-card[data-playing="true"] .rc-quote { color: #fff; border-left-color: var(--rc-accent); }

.rc-keys { display: flex; gap: 11px; margin-top: 22px; }
.rc-key { height: 56px; flex: 1; border-radius: 28px; display: grid; place-items: center; color: #fff; background: rgba(255,255,255,.15); box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 1px rgba(255,255,255,.05); transition: transform 380ms var(--rc-spring), background-color 180ms; }
:where(.rc-root) .rc-key { display: grid; }
.rc-key:active { transform: scale(.95); }
.rc-wave { flex: 0 0 64px; }
.rc-no { background: rgba(255,255,255, calc(.15 + var(--rc-l, 0) * .3)); transform: scale(calc(1 + var(--rc-l, 0) * .05)); }
.rc-yes { background: rgba(255,255,255, calc(.15 + var(--rc-r, 0) * .3)); transform: scale(calc(1 + var(--rc-r, 0) * .05)); }
.rc-no:active, .rc-yes:active { transform: scale(.95); }

.rc-bars { display: flex; align-items: center; gap: 3px; height: 22px; }
.rc-bars i { display: block; width: 2.6px; border-radius: 2px; background: currentColor; height: 8px; }
.rc-bars i:nth-child(2), .rc-bars i:nth-child(4) { height: 15px; }
.rc-bars i:nth-child(3) { height: 22px; }
.rc-wave[aria-pressed="true"] { color: var(--rc-accent); }
.rc-wave[aria-pressed="true"] .rc-bars i, .rc-mic[aria-pressed="true"] .rc-bars i { animation: rc-level 640ms ease-in-out infinite alternate; }
.rc-bars i:nth-child(1) { animation-delay: -120ms !important; }
.rc-bars i:nth-child(2) { animation-delay: -420ms !important; }
.rc-bars i:nth-child(3) { animation-delay: -260ms !important; }
.rc-bars i:nth-child(4) { animation-delay: -560ms !important; }
.rc-bars i:nth-child(5) { animation-delay: -40ms !important; }
@keyframes rc-level { from { height: 5px; } to { height: 22px; } }

.rc-hint { position: absolute; left: 0; right: 0; top: 510px; text-align: center; font-size: 13px; line-height: 19px; font-weight: 300; color: #6f6f72; letter-spacing: .01em; }
.rc-live { display: inline-block; width: 7px; height: 7px; border-radius: 50%; margin-right: 7px; background: var(--rc-accent); animation: rc-blink 900ms ease-in-out infinite alternate; }
@keyframes rc-blink { to { opacity: .25; } }
.rc-root[data-listening="true"] .rc-hint { color: rgba(255,255,255,.72); }

/* Days */
.rc-h { padding: 14px 30px 12px; font-size: 13px; font-weight: 300; color: var(--rc-ink3); }
.rc-days ul { padding: 0 24px; display: grid; gap: 10px; }
.rc-days li { height: 76px; padding: 0 20px 0 12px; display: flex; align-items: center; gap: 14px; border-radius: 26px; background: var(--rc-glass); box-shadow: inset 0 0 0 1px rgba(255,255,255,.06); opacity: 0; transform: translateY(14px); }
.rc-days[data-on="true"] li { opacity: 1; transform: none; transition: opacity 320ms ease calc(60ms + var(--rc-i) * 45ms), transform 560ms var(--rc-spring) calc(60ms + var(--rc-i) * 45ms); }
.rc-days img { width: 52px; height: 52px; border-radius: 17px; object-fit: cover; }
.rc-day { flex: 1; display: grid; gap: 3px; }
.rc-day b { font-size: 16px; font-weight: 400; }
.rc-day small { font-size: 13px; font-weight: 300; color: var(--rc-ink3); }
.rc-n, .rc-mono { font-family: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace; font-weight: 300; }
.rc-n { font-size: 22px; color: rgba(255,255,255,.88); }

/* You */
.rc-you { padding: 22px 24px 0; text-align: center; }
.rc-name { font-size: 26px; line-height: 32px; font-weight: 500; letter-spacing: -.02em; }
.rc-since { margin-top: 6px; font-size: 13px; font-weight: 300; color: var(--rc-ink3); }
.rc-week { margin: 30px 0 30px; display: flex; justify-content: center; gap: 16px; }
.rc-week li { display: grid; justify-items: center; gap: 9px; font-family: "Geist Mono", ui-monospace, monospace; font-size: 11px; font-weight: 300; color: var(--rc-ink3); }
.rc-week i { width: 26px; height: 26px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); }
.rc-week li[data-on="true"] i { background: var(--rc-accent); box-shadow: none; }
.rc-rows { display: grid; gap: 10px; text-align: left; }
.rc-rows li { height: 62px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; border-radius: 24px; background: var(--rc-glass); box-shadow: inset 0 0 0 1px rgba(255,255,255,.06); font-size: 15px; font-weight: 300; }
.rc-rows b { font-weight: 400; color: rgba(255,255,255,.88); }
.rc-switch { position: relative; width: 50px; height: 30px; border-radius: 15px; background: rgba(255,255,255,.16); transition: background-color 220ms; }
.rc-switch::before { content: ""; position: absolute; inset: -8px 0; }
.rc-switch i { position: absolute; left: 3px; top: 3px; width: 24px; height: 24px; border-radius: 50%; background: #fff; transition: transform 420ms var(--rc-spring); }
.rc-switch[aria-checked="true"] { background: var(--rc-accent); }
.rc-switch[aria-checked="true"] i { transform: translateX(20px); }

/* the glass bar */
.rc-bar { position: absolute; left: 23px; right: 27px; bottom: 38px; height: 62px; display: flex; justify-content: space-between; z-index: 8; }
.rc-pill, .rc-mic {
  position: relative; height: 62px; border-radius: 31px;
  background: var(--rc-glass);
  -webkit-backdrop-filter: blur(18px) saturate(1.5); backdrop-filter: blur(18px) saturate(1.5);
  box-shadow: inset 0 0 0 1px var(--rc-edge), inset 0 1.5px 0 rgba(255,255,255,.1), 0 14px 30px -14px rgba(0,0,0,.6);
}
.rc-pill { width: ${TAB_W * 3 + 8}px; padding: 4px; display: flex; }
/* a soft light inside the glass, under the chosen tab */
.rc-light { position: absolute; inset: 0; border-radius: inherit; overflow: hidden; pointer-events: none; }
.rc-light i { position: absolute; top: 50%; width: 132px; height: 84px; margin: -30px 0 0 -66px; border-radius: 50%; background: radial-gradient(closest-side, var(--rc-accent), transparent); opacity: .3; filter: blur(10px); transition: left 640ms var(--rc-out); }
.rc-loz { position: absolute; top: 4px; bottom: 4px; border-radius: 27px; background: rgba(0,0,0,.26); box-shadow: inset 0 1px 0 rgba(255,255,255,.05), inset 0 0 0 1px rgba(255,255,255,.03); }
.rc-loz[data-dir="1"] { transition: right 260ms var(--rc-out), left 520ms var(--rc-spring) 70ms; }
.rc-loz[data-dir="-1"] { transition: left 260ms var(--rc-out), right 520ms var(--rc-spring) 70ms; }
.rc-tab { position: relative; z-index: 1; width: ${TAB_W}px; height: 54px; border-radius: 27px; display: grid; place-items: center; align-content: center; gap: 2px; color: rgba(255,255,255,.9); transition: color 260ms ease 80ms; }
:where(.rc-root) .rc-tab { display: grid; }
.rc-tab svg { display: block; transition: transform 460ms var(--rc-spring); }
.rc-tab span { font-size: 10.5px; line-height: 13px; font-weight: 400; letter-spacing: .01em; }
.rc-tab[aria-selected="true"] { color: var(--rc-accent); }
.rc-tab:active svg { transform: scale(.86); }
.rc-mic { width: 62px; display: grid; place-items: center; color: rgba(255,255,255,.82); transition: transform 420ms var(--rc-spring), color 200ms; }
:where(.rc-root) .rc-mic { display: grid; }
.rc-mic:active { transform: scale(.88); }
.rc-mic-i, .rc-mic-bars { grid-area: 1 / 1; transition: opacity 200ms, transform 420ms var(--rc-spring); }
.rc-mic-bars { opacity: 0; transform: scale(.6); }
.rc-mic[aria-pressed="true"] { color: var(--rc-accent); }
.rc-mic[aria-pressed="true"] .rc-mic-i { opacity: 0; transform: scale(.6); }
.rc-mic[aria-pressed="true"] .rc-mic-bars { opacity: 1; transform: none; }
.rc-mic[aria-pressed="true"]::after { content: ""; position: absolute; inset: 0; border-radius: 50%; box-shadow: 0 0 0 1.5px var(--rc-accent); animation: rc-ring 1300ms ease-out infinite; }
@keyframes rc-ring { from { opacity: .8; transform: scale(1); } to { opacity: 0; transform: scale(1.5); } }

@media (prefers-reduced-motion: reduce) {
  .rc-root *, .rc-root *::after { animation: none !important; transition-duration: 1ms !important; transition-delay: 0s !important; }
}
`;
