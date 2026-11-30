"use client";
// Construct Design · murmur. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=murmur

/**
 * MURMUR · iPhone app screen (Productivity)
 *
 * A voice assistant that lives on the home screen. Two pages, one design.
 *
 *   Ask      a field of pale squares with a pair of eyes set in lit ones.
 *            They blink, look around and follow a pointer. Hold the yellow
 *            pill and they become a level meter while your words are written
 *            under them; let go and it squints, thinks, and answers with
 *            wide eyes and a mouth that moves. Every square switches on or
 *            off by itself, in a quick stagger; the shape never fades as one.
 *            The keyboard key types a request instead, the camera key runs a
 *            scan line down the field. Under the field: the agenda tile (a
 *            deep blue slab with a light leak that drifts and a timeline of
 *            fine ticks; press it for the event after) and four glossy
 *            shortcut keys (a timer, a note, a voice recorder, a compass),
 *            each a small object that answers a press.
 *   Glance   four readings on tiles of soft colour, each figure set in small
 *            black dots that switch as it changes, each with its own gauge.
 *            Press a tile for a new reading. Hold one (or press Arrange) and the
 *            tiles wiggle: drag one over another and they trade places; the
 *            tick keeps the order; Cancel or Escape puts it back.
 *
 * Swipe sideways (or the two marks above the bottom keys, or the arrow keys
 * on them) to change page. Left alone the screen plays itself, silently: it
 * asks, answers, slides to Glance, takes readings, reorders two tiles and
 * comes back. It stops for six seconds whenever someone touches it.
 *
 * One file, React only; Inter Tight from Google Fonts; two small portraits.
 *
 *   <Murmur />
 *   <Murmur accent="#1747ff" start="glance" pace={0.75} />
 *
 * Props
 *   accent    the colour of the lit squares                         "#ff1a0a"
 *   start     the page it opens on: "ask" | "glance"                "ask"
 *   pace      how fast it plays by itself; 0 = never                1
 *   sound     soft ticks on presses and page changes               true
 *   avatarA   the first portrait in the header        /design/apps/murmur/ines.webp
 *   avatarB   the second portrait                     /design/apps/murmur/teo.webp
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab through everything; Space or Enter held on the pill is a
 * hold; Enter on a tile takes a reading; while arranging the arrow keys move the
 * focused tile; arrow keys on the page marks change page.
 * Reduced motion: the eyes are open and still, pages change without a slide,
 * figures change without a stagger, nothing plays by itself.
 * DEMO: answers are canned, and the tile order the screen makes by itself is
 * kept only for the visit. Wire `ask()` to your assistant in a real app.
 */

import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  start?: "ask" | "glance";
  pace?: number;
  sound?: boolean;
  avatarA?: string;
  avatarB?: string;
};

/* ------------------------------------------------------------- the field */
const COLS = 14;
const ROWS = 16;
const CELLS = COLS * ROWS;
type Mode = "idle" | "listen" | "type" | "scan" | "think" | "speak";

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
      for (let c = 0; c < 4; c++) if (mask & (8 >> c)) put(bm, ox + c + dx, 4 + r + dy);
    }
}
function drawMeter(bm: Uint8Array, t: number) {
  for (let c = 0; c < COLS; c++) {
    const env = Math.pow(Math.sin((Math.PI * (c + 0.5)) / COLS), 0.7);
    const lv = Math.abs(Math.sin(t * 0.011 + c * 0.9) * Math.sin(t * 0.0047 + c * 2.3));
    const h = Math.max(1, Math.round(env * (1.2 + 9 * lv)));
    const top = 7 - Math.ceil(h / 2);
    for (let k = 0; k < h; k++) put(bm, c, top + k);
  }
}
function drawSpeak(bm: Uint8Array, t: number) {
  for (const ox of [2, 8]) EYE_SMALL.forEach((mask, r) => {
    for (let c = 0; c < 4; c++) if (mask & (8 >> c)) put(bm, ox + c, 3 + r);
  });
  const ENV = [0.5, 0.85, 1, 1, 0.85, 0.5];
  for (let i = 0; i < 6; i++) {
    const lv = Math.abs(Math.sin(t * 0.012 + i * 1.7) * Math.sin(t * 0.0043 + i));
    const h = Math.max(1, Math.round(ENV[i] * (1 + 3 * lv)));
    const top = 10 - Math.floor(h / 2);
    for (let k = 0; k < h; k++) put(bm, 4 + i, top + k);
  }
}
const WANDER: [number, number][] = [[0, 0], [1, 0], [0, 0], [-1, 0], [0, 0], [0, -1], [1, -1], [0, 0], [-1, 1], [0, 0]];
const IDLE = (() => {
  const bm = new Uint8Array(CELLS);
  drawEyes(bm, 0, 0, 3);
  return bm;
})();

/* The squares. Drawn once; after that the driver switches each one by hand. */
const Field = memo(function Field({ cells }: { cells: { current: (HTMLSpanElement | null)[] } }) {
  return (
    <div className="mmr-field" aria-hidden>
      {Array.from({ length: CELLS }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            cells.current[i] = el;
          }}
          className={IDLE[i] ? "mmr-c mmr-on" : "mmr-c"}
        />
      ))}
    </div>
  );
});

/* ------------------------------------------------------------ what it says */
type Talk = { q: string; a: string; mins?: number };
const TALKS: Talk[] = [
  { q: "What's next today?", a: "Stand-up is next, then you're clear until two." },
  { q: "Push stand-up ten minutes.", a: "Done. Stand-up moves to 10:20.", mins: 620 },
  { q: "How did I sleep?", a: "Seven hours ten. Deep sleep was up twelve percent." },
  { q: "Move stand-up back to 10:10.", a: "Back at 10:10.", mins: 610 },
  { q: "Remind me to call Ines at four.", a: "Set for 4:00. I'll ring once." },
];
const TYPED: Talk = { q: "table for two, friday", a: "Friday, 8:15 at Lume. Held for two." };
const SEEN: Talk = { q: "Looking.", a: "That's a pothos. Water it once a week." };
const words = (s: string) => s.split(" ").map((w, i, all) => (i < all.length - 1 ? `${w} ` : w));

const EVENTS = [
  { name: "Stand-up", mins: 610 },
  { name: "Design review", mins: 690 },
  { name: "Lunch, Ines", mins: 780 },
];
const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const r2 = (n: number) => Math.round(n * 100) / 100;

/* the agenda's timeline: fine ticks, a few bright ones. Fixed, so the server and the browser draw the same. */
const TICKS = Array.from({ length: 60 }, (_, i) => {
  const bright = i % 9 === 4 || i === 31;
  return { h: bright ? 38 : 16 + ((i * 37) % 13), o: bright ? 0.95 : r2(0.22 + ((i * 53) % 10) * 0.035) };
});

/* ----------------------------------------------------------- dot figures */
/* five rows of four dots a digit */
const DIGIT = [
  "11111001100110011111",
  "00100110001000100111",
  "11110001111110001111",
  "11110001011100011111",
  "10011001111100010001",
  "11111000111100011111",
  "11111000111110011111",
  "11110001001001000100",
  "11111001111110011111",
  "11111001111100011111",
].map((s) => s.split("").map(Number));

function Dots({ value, unit }: { value: number; unit?: string }) {
  const s = String(Math.max(0, Math.min(99, Math.round(value)))).padStart(2, "0");
  return (
    <span className="mmr-dots" role="img" aria-label={`${Number(s)}${unit ?? ""}`}>
      {[0, 1].map((d) => (
        <span key={d} className="mmr-digit">
          {DIGIT[Number(s[d])].map((on, i) => (
            <i key={i} className={on ? "mmr-d mmr-d-on" : "mmr-d"} style={{ transitionDelay: `${(i % 4) * 22 + Math.floor(i / 4) * 16 + d * 40}ms` }} />
          ))}
        </span>
      ))}
      {unit ? <b className="mmr-unit">{unit}</b> : null}
    </span>
  );
}

/* --------------------------------------------------------------- readings */
type Gauge = "scale" | "ring" | "beads" | "meter";
const READ: { a: string; b: string; unit?: string; foot: string; vals: number[]; gauge: Gauge; tone: string }[] = [
  { a: "Air", b: "outside", unit: "°", foot: "Clear", vals: [18, 19, 17, 21], gauge: "scale", tone: "air" },
  { a: "Rest", b: "last night", unit: "%", foot: "Deep", vals: [82, 84, 79, 88], gauge: "ring", tone: "sleep" },
  { a: "Focus", b: "this hour", foot: "Steady", vals: [46, 52, 38, 57], gauge: "beads", tone: "focus" },
  { a: "Energy", b: "today", foot: "Bright", vals: [71, 64, 76, 69], gauge: "meter", tone: "voice" },
];
const SLOT: [number, number][] = [
  [14, 128],
  [201, 128],
  [14, 342],
  [201, 342],
];
const TW = 178;
const TH = 206;
const BEADS = Array.from({ length: 48 }, (_, i) => {
  const a = (i / 48) * Math.PI * 2 - Math.PI / 2;
  return { x: r2(50 + Math.cos(a) * 44), y: r2(50 + Math.sin(a) * 44) };
});
const METER = Array.from({ length: 31 }, (_, i) => r2(9 + 15 * Math.exp(-((i - 15) * (i - 15)) / 40) + ((i * 7) % 4)));

/* ------------------------------------------------------------------ sound
   Tiny synthesized ticks. Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has touched the page. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

type Cap = { q: string[]; a: string[]; qn: number; an: number; on: boolean; typed: boolean };
const NO_CAP: Cap = { q: [], a: [], qn: 0, an: 0, on: false, typed: false };

export default function Murmur({
  accent = "#ff1a0a",
  start = "ask",
  pace = 1,
  sound = true,
  avatarA = "/design/apps/murmur/ines.webp",
  avatarB = "/design/apps/murmur/teo.webp",
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const fieldBox = useRef<HTMLDivElement>(null);
  const cells = useRef<(HTMLSpanElement | null)[]>([]);
  const blip = useBlip(sound);

  const [page, setPage] = useState(start === "glance" ? 1 : 0);
  const [drag, setDrag] = useState<number | null>(null);
  const [mode, setModeState] = useState<Mode>("idle");
  const [cap, setCap] = useState<Cap>(NO_CAP);
  const [held, setHeld] = useState(false);
  const [mins, setMins] = useState(610);
  const [event, setEvent] = useState(0);
  const [skips, setSkips] = useState(0);
  const [hit, setHit] = useState<number | null>(null); // the shortcut key that was just pressed
  const [rec, setRec] = useState(false);
  const [rolled, setRolled] = useState(false); // the agenda has changed since it was first drawn
  const [order, setOrder] = useState([0, 1, 2, 3]); // order[slot] = tile
  const [edit, setEdit] = useState(false);
  const [vi, setVi] = useState([0, 0, 0, 0]);
  const [lift, setLift] = useState<{ tile: number; x: number; y: number } | null>(null);
  const [calm, setCalm] = useState(false);
  const [live, setLive] = useState(true);

  /* what the driver and the timers read without waiting for a render */
  const modeRef = useRef<Mode>("idle");
  const modeAt = useRef(0);
  const pageRef = useRef(page);
  const editRef = useRef(false);
  const orderRef = useRef(order);
  const saved = useRef(order);
  const look = useRef<{ x: number; y: number; at: number } | null>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);
  const auto = useRef(false);
  const quiet = useRef(0);
  const nextAt = useRef(0);
  const did = useRef({ asked: 0, read: false, edited: false });
  const talk = useRef(0);
  const swap = useRef(0);
  const down = useRef<{ x: number; y: number; id: number; swipe: boolean; moved: boolean } | null>(null);
  const press = useRef<{ tile: number; x: number; y: number; timer: number; dragging: boolean } | null>(null);
  const typedChars = useRef(0);
  const marks = useRef<(HTMLButtonElement | null)[]>([]);
  const heldTalk = useRef<{ t: Talk; until: number } | null>(null);
  const swipedAt = useRef(0);

  const setMode = useCallback((m: Mode) => {
    modeRef.current = m;
    modeAt.current = typeof performance === "undefined" ? 0 : performance.now();
    setModeState(m);
  }, []);
  useEffect(() => {
    pageRef.current = page;
  }, [page]);
  useEffect(() => {
    editRef.current = edit;
  }, [edit]);
  useEffect(() => {
    orderRef.current = order;
  }, [order]);

  const speed = Math.max(0.4, Math.min(2.5, pace || 1));
  const later = useCallback((ms: number, fn: () => void) => {
    const id = window.setTimeout(fn, ms);
    timers.current.push(id);
  }, []);
  const stopFlow = useCallback(() => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }, []);
  useEffect(() => stopFlow, [stopFlow]);

  /* ---- reduced motion, and only while it is on screen */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setCalm(mq.matches);
    on();
    mq.addEventListener("change", on);
    nextAt.current = performance.now() + 4200; // the first seconds are the screen at rest (and its poster)
    return () => {
      io.disconnect();
      mq.removeEventListener("change", on);
    };
  }, []);

  /* ---- the field's driver: one loop that decides which squares are lit */
  useEffect(() => {
    if (calm || !live) return;
    const planned = new Uint8Array(CELLS);
    for (let i = 0; i < CELLS; i++) planned[i] = cells.current[i]?.classList.contains("mmr-on") ? 1 : 0;
    const due = new Float64Array(CELLS).fill(-1);
    const bm = new Uint8Array(CELLS);
    let raf = 0;
    let last = 0;
    // time runs from the first frame, so the first shape drawn is the one already on the screen (eyes open, looking ahead)
    let lastMode: Mode = modeRef.current;
    let t0 = -1;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      // squares whose moment has come
      for (let i = 0; i < CELLS; i++)
        if (due[i] >= 0 && now >= due[i]) {
          due[i] = -1;
          cells.current[i]?.classList.toggle("mmr-on", planned[i] === 1);
        }
      if (now - last < 33) return;
      last = now;
      if (t0 < 0) t0 = now;
      if (pageRef.current !== 0) return;
      const m = modeRef.current;
      const t = now - modeAt.current;
      bm.fill(0);
      if (m === "listen") drawMeter(bm, now);
      else if (m === "speak") drawSpeak(bm, now);
      else if (m === "think") {
        const dx = [-1, 0, 1, 0][Math.floor(t / 170) % 4];
        for (const ox of [2, 8]) for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) put(bm, ox + c + dx, 6 + r);
      } else if (m === "type") {
        const dx = Math.max(-1, Math.min(1, Math.round((typedChars.current / 21) * 2 - 1)));
        drawEyes(bm, dx, 1, 3);
      } else if (m === "scan") {
        drawEyes(bm, 0, 0, 3);
        const row = Math.floor(t / 42) % (ROWS + 2);
        for (let c = 0; c < COLS; c++) put(bm, c, row);
      } else {
        let dx = 0;
        let dy = 0;
        const l = look.current;
        if (l && now - l.at < 1600) {
          dx = Math.max(-1, Math.min(1, Math.round((l.x - 0.5) * 2.6)));
          dy = Math.max(-1, Math.min(1, Math.round((l.y - 0.42) * 2.2)));
        } else [dx, dy] = WANDER[Math.floor((now - t0) / 1300) % WANDER.length];
        const b = (now - t0 + 1700) % 3400;
        const open = b < 270 ? [2, 1, 0, 0, 1, 2][Math.floor(b / 45)] : 3;
        drawEyes(bm, dx, dy, open);
      }
      const sweep = m !== lastMode;
      lastMode = m;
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

  /* ---- with reduced motion there is no loop: each state is one still shape */
  useEffect(() => {
    if (!calm) return;
    const bm = new Uint8Array(CELLS);
    if (mode === "listen") drawMeter(bm, 1234);
    else if (mode === "speak") drawSpeak(bm, 700);
    else drawEyes(bm, 0, mode === "type" ? 1 : 0, mode === "think" ? 1 : 3);
    for (let i = 0; i < CELLS; i++) cells.current[i]?.classList.toggle("mmr-on", bm[i] === 1);
  }, [calm, mode]);

  /* ---- asking: listen (or type, or look), think, speak */
  const answer = useCallback(
    (t: Talk) => {
      setMode("think");
      later(680, () => {
        setMode("speak");
        const n = words(t.a).length;
        for (let i = 1; i <= n; i++)
          later(i * 95, () => {
            setCap((c) => ({ ...c, an: i }));
            if (i === 2 && t.mins) {
              setRolled(true);
              setEvent(0);
              setMins(t.mins);
            }
          });
        later(n * 95 + 1000, () => {
          setMode("idle");
          busy.current = false;
          auto.current = false;
          nextAt.current = performance.now() + 1500 / speed;
          later(3200, () => setCap((c) => ({ ...c, on: false })));
        });
      });
    },
    [later, setMode, speed],
  );
  const ask = useCallback(
    (how: "auto" | "hold" | "type" | "look") => {
      stopFlow();
      busy.current = true;
      auto.current = how === "auto";
      const t = how === "type" ? TYPED : how === "look" ? SEEN : TALKS[talk.current++ % TALKS.length];
      const q = how === "type" ? t.q.split("") : how === "look" ? [t.q] : words(t.q);
      setCap({ q, a: words(t.a), qn: how === "look" ? 1 : 0, an: 0, on: true, typed: how === "type" });
      typedChars.current = 0;
      setMode(how === "type" ? "type" : how === "look" ? "scan" : "listen");
      if (how === "look") return void later(1500, () => answer(t));
      const step = how === "type" ? 62 : 250;
      for (let i = 1; i <= q.length; i++)
        later(i * step, () => {
          typedChars.current = i;
          setCap((c) => ({ ...c, qn: i }));
        });
      // a hold is answered when the finger lifts (release, below); the others when the words are in
      if (how !== "hold") later(q.length * step + 420, () => answer(t));
      else heldTalk.current = { t, until: performance.now() + q.length * step + 200 };
    },
    [answer, later, setMode, stopFlow],
  );
  const release = useCallback(() => {
    const h = heldTalk.current;
    if (!h) return;
    heldTalk.current = null;
    setHeld(false);
    blip([{ f: 520, to: 760, d: 0.04, g: 0.03 }]);
    // let go early: the rest of the words land at once, then it thinks
    const wait = Math.max(0, Math.min(500, h.until - performance.now()));
    later(wait, () => {
      stopFlow();
      setCap((c) => ({ ...c, qn: c.q.length }));
      answer(h.t);
    });
  }, [answer, blip, later, stopFlow]);
  const hold = useCallback(() => {
    if (heldTalk.current) return;
    setHeld(true);
    blip([{ f: 760, to: 520, d: 0.04, g: 0.03 }]);
    ask("hold");
  }, [ask, blip]);

  /* ---- pages */
  const go = useCallback(
    (p: number, quietly = false) => {
      const to = Math.max(0, Math.min(1, p));
      if (to === pageRef.current) return;
      pageRef.current = to;
      setPage(to);
      did.current = { asked: 0, read: false, edited: false };
      nextAt.current = performance.now() + 1500 / speed;
      if (!quietly) blip([{ f: 340, to: 460, d: 0.045, g: 0.025 }]);
    },
    [blip, speed],
  );

  /* ---- Glance: readings and the order of the tiles */
  const read = useCallback((tile: number) => setVi((v) => v.map((x, i) => (i === tile ? x + 1 : x))), []);
  const readAll = useCallback(() => {
    for (let s = 0; s < 4; s++) later(s * 130, () => read(orderRef.current[s]));
  }, [later, read]);
  const trade = useCallback((a: number, b: number) => {
    setOrder((o) => {
      const n = o.slice();
      [n[a], n[b]] = [n[b], n[a]];
      orderRef.current = n;
      return n;
    });
  }, []);
  const startEdit = useCallback(() => {
    saved.current = orderRef.current;
    editRef.current = true;
    setEdit(true);
  }, []);
  const endEdit = useCallback((keep: boolean) => {
    if (!keep) {
      orderRef.current = saved.current;
      setOrder(saved.current);
    }
    editRef.current = false;
    setEdit(false);
    setLift(null);
  }, []);

  /* ---- anything a visitor does stops the show for six seconds */
  const touched = useCallback(() => {
    quiet.current = performance.now() + 6000;
    if (auto.current) {
      stopFlow();
      auto.current = false;
      busy.current = false;
      if (modeRef.current !== "idle") setMode("idle");
      setCap((c) => ({ ...c, on: false }));
      if (editRef.current) endEdit(true);
    }
  }, [endEdit, setMode, stopFlow]);

  /* ---- a new `start` after it opened: stop the show a moment and go to that page (no sound) */
  const shownStart = useRef(start);
  useEffect(() => {
    if (shownStart.current === start) return;
    shownStart.current = start;
    touched();
    go(start === "glance" ? 1 : 0, true);
  }, [start, go, touched]);

  /* ---- the show: one small director that decides what happens next */
  useEffect(() => {
    if (calm || !live || !(pace > 0)) return;
    const id = window.setInterval(() => {
      const now = performance.now();
      if (now < quiet.current || busy.current || now < nextAt.current || document.hidden) return;
      if (down.current || press.current || heldTalk.current || editRef.current) return;
      const d = did.current;
      if (pageRef.current === 0) {
        if (d.asked < 1) {
          d.asked++;
          ask("auto");
        } else go(1, true);
        return;
      }
      if (!d.read) {
        d.read = true;
        readAll();
        nextAt.current = now + 1700 / speed;
      } else if (!d.edited) {
        d.edited = true;
        busy.current = true;
        auto.current = true;
        startEdit();
        const pair = [
          [0, 1],
          [1, 3],
          [2, 3],
          [0, 2],
        ][swap.current++ % 4];
        later(750, () => trade(pair[0], pair[1]));
        later(1900, () => {
          endEdit(true);
          busy.current = false;
          auto.current = false;
          nextAt.current = performance.now() + 1300 / speed;
        });
      } else go(0, true);
    }, 200);
    return () => window.clearInterval(id);
  }, [ask, calm, endEdit, go, later, live, pace, readAll, speed, startEdit, trade]);

  /* ---- pointer: the eyes follow it; a sideways drag changes page */
  const scale = () => (root.current ? root.current.getBoundingClientRect().width / 393 || 1 : 1);
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const f = fieldBox.current;
    if (f && pageRef.current === 0) {
      const r = f.getBoundingClientRect();
      if (r.width) look.current = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, at: performance.now() };
    }
    const d = down.current;
    if (!d || d.id !== e.pointerId || press.current?.dragging || heldTalk.current) return;
    const dx = (e.clientX - d.x) / scale();
    const dy = (e.clientY - d.y) / scale();
    if (!d.swipe && Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      d.swipe = true;
      d.moved = true;
      if (press.current) {
        window.clearTimeout(press.current.timer);
        press.current = null;
      }
      try {
        root.current?.setPointerCapture(e.pointerId);
      } catch {
        /* the pointer is already gone */
      }
    }
    if (d.swipe) {
      const edge = (pageRef.current === 0 && dx > 0) || (pageRef.current === 1 && dx < 0);
      setDrag(edge ? dx * 0.25 : dx);
    }
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = down.current;
    if (!d || d.id !== e.pointerId) return;
    down.current = null;
    if (d.swipe) {
      const dx = (e.clientX - d.x) / scale();
      swipedAt.current = performance.now();
      setDrag(null);
      if (dx < -64) go(1);
      else if (dx > 64) go(0);
    }
  };

  /* ---- a tile: press = a reading, hold = Edit and it comes with the finger */
  const tileDown = (tile: number) => (e: RPointerEvent<HTMLButtonElement>) => {
    if (e.button > 0) return;
    const startDrag = () => {
      const p = press.current;
      if (!p) return;
      p.dragging = true;
      if (!editRef.current) {
        startEdit();
        blip([{ f: 300, to: 420, d: 0.05, g: 0.03 }]);
      }
      setLift({ tile, x: 0, y: 0 });
    };
    press.current = { tile, x: e.clientX, y: e.clientY, dragging: false, timer: window.setTimeout(startDrag, editRef.current ? 110 : 430) };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* fine without it */
    }
  };
  const tileMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    if (!p) return;
    const k = scale();
    const dx = (e.clientX - p.x) / k;
    const dy = (e.clientY - p.y) / k;
    if (!p.dragging) {
      if (Math.hypot(dx, dy) > 9) {
        window.clearTimeout(p.timer);
        if (editRef.current) {
          p.dragging = true;
          setLift({ tile: p.tile, x: dx, y: dy });
        } else press.current = null; // it was a swipe or a slip, not a press
      }
      return;
    }
    e.stopPropagation();
    // where its middle is now, and whose place that is
    const from = orderRef.current.indexOf(p.tile);
    const cx = SLOT[from][0] + TW / 2 + dx;
    const cy = SLOT[from][1] + TH / 2 + dy;
    let to = from;
    let best = Infinity;
    SLOT.forEach(([sx, sy], s) => {
      const dist = Math.hypot(sx + TW / 2 - cx, sy + TH / 2 - cy);
      if (dist < best) {
        best = dist;
        to = s;
      }
    });
    if (to !== from) {
      // the tile under it moves to the place it left; the finger's offset is kept by moving the origin too
      p.x += (SLOT[to][0] - SLOT[from][0]) * k;
      p.y += (SLOT[to][1] - SLOT[from][1]) * k;
      trade(from, to);
      blip([{ f: 420, d: 0.03, g: 0.025 }]);
      setLift({ tile: p.tile, x: (e.clientX - p.x) / k, y: (e.clientY - p.y) / k });
    } else setLift({ tile: p.tile, x: dx, y: dy });
  };
  const tileUp = (tile: number) => () => {
    const p = press.current;
    if (!p) return;
    window.clearTimeout(p.timer);
    press.current = null;
    if (p.dragging) return setLift(null);
    if (down.current?.swipe) return;
    if (!editRef.current) {
      read(tile);
      blip([{ f: 660, d: 0.03, g: 0.03 }]);
    }
  };
  const tileKey = (tile: number) => (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!editRef.current) read(tile);
      return;
    }
    if (!editRef.current) return;
    const from = orderRef.current.indexOf(tile);
    const to = e.key === "ArrowRight" && from % 2 === 0 ? from + 1 : e.key === "ArrowLeft" && from % 2 === 1 ? from - 1 : e.key === "ArrowDown" && from < 2 ? from + 2 : e.key === "ArrowUp" && from > 1 ? from - 2 : -1;
    if (to < 0) return;
    e.preventDefault();
    trade(from, to);
  };

  const shortcut = (i: number) => {
    setHit(i);
    if (i === 2) setRec((r) => !r);
    blip([{ f: [880, 620, 260, 500][i], to: i === 0 ? 1100 : undefined, d: 0.04, g: 0.03 }]);
    window.setTimeout(() => setHit((h) => (h === i ? null : h)), 700);
  };

  const ev = EVENTS[event];
  const time = clock(event === 0 ? mins : ev.mins);
  const x = -page * 393 + (drag ?? 0);
  const state = mode === "listen" ? "Listening" : mode === "think" ? "Thinking" : mode === "speak" ? "Murmur" : mode === "type" ? "Typing" : mode === "scan" ? "Looking" : "";

  return (
    <div
      ref={root}
      className={`mmr${calm ? " mmr-calm" : ""}${live ? "" : " mmr-off"}`}
      style={{ "--mmr-accent": accent } as CSSProperties}
      onPointerDownCapture={(e) => {
        touched();
        if (e.button > 0) return;
        down.current = { x: e.clientX, y: e.clientY, id: e.pointerId, swipe: false, moved: false };
      }}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={() => {
        look.current = null;
      }}
      onKeyDownCapture={(e) => {
        touched();
        if (e.key === "Escape" && editRef.current) endEdit(false);
      }}
      onClickCapture={(e) => {
        // a swipe that ended on a button is not a press of it
        if (performance.now() - swipedAt.current < 350) {
          e.stopPropagation();
          e.preventDefault();
        }
      }}
    >
      <style>{css}</style>

      <div className={`mmr-pages${drag === null ? "" : " mmr-dragging"}`} style={{ transform: `translate3d(${r2(x)}px,0,0)` }}>
        {/* ------------------------------------------------------------ Ask */}
        <section className="mmr-page" aria-label="Ask" aria-hidden={page !== 0} inert={page !== 0 || undefined}>
          <h1 className="mmr-title">Ask</h1>
          <div className="mmr-faces" aria-label="Shared with Ines and Teo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarA} alt="" width={30} height={30} draggable={false} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={avatarB} alt="" width={30} height={30} draggable={false} />
          </div>

          <div ref={fieldBox} className={`mmr-fieldbox mmr-m-${mode}`}>
            <Field cells={cells} />
            <div className={`mmr-cap${cap.on ? " mmr-cap-on" : ""}`} aria-live="polite">
              <p className={`mmr-q${cap.typed ? " mmr-q-typed" : ""}`}>
                {cap.typed
                  ? cap.q.slice(0, cap.qn).join("")
                  : cap.q.map((w, i) => (
                      <span key={i} className={i < cap.qn ? "mmr-w mmr-w-on" : "mmr-w"}>
                        {w}
                      </span>
                    ))}
              </p>
              <p className="mmr-a">
                {cap.a.map((w, i) => (
                  <span key={i} className={i < cap.an ? "mmr-w mmr-w-on" : "mmr-w"}>
                    {w}
                  </span>
                ))}
              </p>
            </div>
            <span className={`mmr-state${state ? " mmr-state-on" : ""}`} aria-hidden>
              <i />
              {state || "Murmur"}
            </span>
          </div>

          <button
            type="button"
            className="mmr-agenda"
            aria-label={`Agenda. Coming up: ${ev.name} at ${time}. Press for the one after.`}
            onClick={() => {
              setRolled(true);
              setEvent((n) => (n + 1) % EVENTS.length);
              setSkips((n) => n + 1);
              blip([{ f: 540, to: 700, d: 0.04, g: 0.03 }]);
            }}
          >
            <span className="mmr-leak" aria-hidden />
            <span className="mmr-agenda-shade" aria-hidden />
            <span className="mmr-agenda-top">
              <b>Agenda</b>
              <i aria-hidden />
            </span>
            <span className={rolled ? "mmr-next mmr-moved" : "mmr-next"} key={ev.name}>
              {ev.name}
            </span>
            <span className={rolled ? "mmr-time mmr-moved" : "mmr-time"} key={time} aria-hidden>
              {time.split("").map((ch, i) => (
                <span key={i} style={{ animationDelay: `${i * 34}ms` }}>
                  {ch}
                </span>
              ))}
            </span>
            <span className="mmr-ticks" aria-hidden>
              {/* four presses are one whole loop of the ticks, so after eight the run can start again unseen */}
              <span className={skips % 8 === 0 ? "mmr-ticks-run mmr-snap" : "mmr-ticks-run"} style={{ transform: `translate3d(${-(skips % 8) * 75}px,0,0)` }}>
                <span className="mmr-ticks-loop">
                  {[0, 1, 2, 3].map((k) => TICKS.map((t, i) => <i key={`${k}-${i}`} style={{ height: t.h, opacity: t.o }} />))}
                </span>
              </span>
            </span>
          </button>

          <div className="mmr-keys">
            <button type="button" className={`mmr-key mmr-k-timer${hit === 0 ? " mmr-hit" : ""}`} aria-label="Timer" onClick={() => shortcut(0)}>
              <svg viewBox="0 0 40 40" width="42" height="42" aria-hidden>
                <path d="M17.2 5.6h5.6M20 5.6v3.2M29.6 10.8l1.9-1.9" stroke="#f4fff8" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="20" cy="21.5" r="12.4" fill="#f4fff8" />
                <path d="M20 12.3v2.2M29.2 21.5H27M20 30.7v-2.2M10.8 21.5H13" stroke="#0c5a43" strokeWidth="1.5" strokeLinecap="round" opacity=".55" />
                <path className="mmr-hand" d="M20 21.5v-7.3" stroke="#0c5a43" strokeWidth="2.4" strokeLinecap="round" />
                <circle cx="20" cy="21.5" r="1.9" fill="#0c5a43" />
              </svg>
            </button>
            <button type="button" className={`mmr-key mmr-k-note${hit === 1 ? " mmr-hit" : ""}`} aria-label="New note" onClick={() => shortcut(1)}>
              <svg viewBox="0 0 40 40" width="42" height="42" aria-hidden>
                <path d="M12.5 7H24l6.5 6.5V30.5A2.5 2.5 0 0 1 28 33H12.5A2.5 2.5 0 0 1 10 30.5v-21A2.5 2.5 0 0 1 12.5 7Z" fill="#fffaf3" />
                <path className="mmr-fold" d="M24 7v4a2.5 2.5 0 0 0 2.5 2.5h4Z" fill="#ffcfae" />
                <path d="M14.5 18.5h11M14.5 23h11" stroke="#d6452c" strokeWidth="1.8" strokeLinecap="round" opacity=".5" />
                <path className="mmr-line" d="M14.5 27.5h6.5" stroke="#d6452c" strokeWidth="1.8" strokeLinecap="round" pathLength={1} />
              </svg>
            </button>
            <button type="button" className={`mmr-key mmr-k-wave${hit === 2 ? " mmr-hit" : ""}${rec ? " mmr-rec" : ""}`} aria-label={rec ? "Stop the note" : "Record a note"} aria-pressed={rec} onClick={() => shortcut(2)}>
              <span className="mmr-wave" aria-hidden>
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
            <button type="button" className={`mmr-key mmr-k-compass${hit === 3 ? " mmr-hit" : ""}`} aria-label="Directions" onClick={() => shortcut(3)}>
              <svg viewBox="0 0 40 40" width="42" height="42" aria-hidden>
                <circle cx="20" cy="20" r="13.2" fill="none" stroke="#e9efff" strokeWidth="1.7" opacity=".9" />
                <path d="M20 4.8v2.6M35.2 20h-2.6M20 35.2v-2.6M4.8 20h2.6" stroke="#e9efff" strokeWidth="1.7" strokeLinecap="round" opacity=".6" />
                <g className="mmr-needle">
                  <path d="M20 9.5 23.3 20h-6.6Z" fill="#ff5a3c" />
                  <path d="M20 30.5 16.7 20h6.6Z" fill="#e9efff" />
                </g>
                <circle cx="20" cy="20" r="1.6" fill="#0c1538" />
              </svg>
            </button>
          </div>

          <div className="mmr-bar">
            <button type="button" className="mmr-round" aria-label="Type instead" onClick={() => (blip([{ f: 600, d: 0.03, g: 0.03 }]), ask("type"))}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                <rect x="3" y="6" width="18" height="12" rx="3" fill="#111" />
                <g fill="#fff">
                  <rect x="6" y="9" width="2" height="2" rx=".5" />
                  <rect x="9.3" y="9" width="2" height="2" rx=".5" />
                  <rect x="12.7" y="9" width="2" height="2" rx=".5" />
                  <rect x="16" y="9" width="2" height="2" rx=".5" />
                  <rect x="7.5" y="13.2" width="9" height="2" rx=".8" />
                </g>
              </svg>
            </button>
            <button
              type="button"
              className={`mmr-pill${held ? " mmr-held" : ""}`}
              aria-label="Hold to talk"
              aria-pressed={held}
              onPointerDown={(e) => {
                if (e.button > 0) return;
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  /* fine without it */
                }
                hold();
              }}
              onPointerUp={release}
              onPointerCancel={release}
              onKeyDown={(e) => {
                if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                  e.preventDefault();
                  hold();
                }
              }}
              onKeyUp={(e) => {
                if (e.key === " " || e.key === "Enter") release();
              }}
              onBlur={release}
            >
              <span className="mmr-grille" aria-hidden />
              <span className="mmr-ripple" aria-hidden />
            </button>
            <button type="button" className="mmr-round" aria-label="Show it something" onClick={() => (blip([{ f: 900, to: 500, d: 0.05, g: 0.03 }]), ask("look"))}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
                <rect x="4" y="4" width="16" height="16" rx="5" fill="#111" />
                <circle cx="12" cy="12" r="3.6" fill="none" stroke="#fff" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
        </section>

        {/* --------------------------------------------------------- Glance */}
        <section className={`mmr-page${edit ? " mmr-editing" : ""}`} aria-label="Glance" aria-hidden={page !== 1} inert={page !== 1 || undefined}>
          <h1 className="mmr-title">Glance</h1>
          {READ.map((t, tile) => {
            const slot = order.indexOf(tile);
            const up = lift?.tile === tile;
            const v = t.vals[vi[tile] % t.vals.length];
            const k = (v - Math.min(...t.vals)) / (Math.max(...t.vals) - Math.min(...t.vals));
            return (
              <button
                key={tile}
                type="button"
                className={`mmr-tile mmr-t-${t.tone}${up ? " mmr-up" : ""}`}
                style={{ transform: `translate3d(${r2(SLOT[slot][0] + (up ? lift.x : 0))}px,${r2(SLOT[slot][1] + (up ? lift.y : 0))}px,0)`, "--mmr-i": tile } as CSSProperties}
                aria-label={`${t.a} ${t.b}: ${v}${t.unit ?? ""}, ${t.foot}.${edit ? " Arrow keys move it." : " Press for a new reading."}`}
                onPointerDown={tileDown(tile)}
                onPointerMove={tileMove}
                onPointerUp={tileUp(tile)}
                onPointerCancel={tileUp(tile)}
                onKeyDown={tileKey(tile)}
              >
                <span className="mmr-wig">
                  <span className="mmr-wash" aria-hidden>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="mmr-veil" aria-hidden />
                  <span className="mmr-lab">
                    <b>{t.a}</b>
                    <em>{t.b}</em>
                  </span>
                  <span className="mmr-fig">
                    {t.gauge === "ring" ? (
                      <span className="mmr-ring" aria-hidden>
                        <i style={{ transform: `rotate(${r2(-60 + k * 200)}deg)` }} />
                      </span>
                    ) : null}
                    {t.gauge === "beads" ? (
                      <svg className="mmr-beads" viewBox="0 0 100 100" aria-hidden>
                        {BEADS.map((b, i) => (
                          <circle key={i} cx={b.x} cy={b.y} r={0.9} className={Math.abs(i - Math.round(4 + k * 10)) < 3 ? "mmr-bead-on" : undefined} />
                        ))}
                      </svg>
                    ) : null}
                    <Dots value={v} unit={t.unit} />
                  </span>
                  {t.gauge === "scale" ? (
                    <span className="mmr-scale" aria-hidden>
                      <span style={{ transform: `translate3d(${r2(-k * 26)}px,0,0)` }}>
                        {Array.from({ length: 41 }, (_, i) => (
                          <i key={i} className={i % 5 === 0 ? "mmr-s5" : undefined} />
                        ))}
                      </span>
                      <b />
                    </span>
                  ) : null}
                  {t.gauge === "meter" ? (
                    <span className="mmr-meter" aria-hidden>
                      {METER.map((h, i) => (
                        <i key={i} style={{ height: h }} />
                      ))}
                      <b style={{ transform: `translate3d(${r2(18 + k * 104)}px,0,0)` }} />
                    </span>
                  ) : null}
                  <span className="mmr-foot">{t.foot}</span>
                </span>
              </button>
            );
          })}
          <p className="mmr-hint">{edit ? "Drag a tile onto another. The tick keeps it." : "Hold a tile, or press Arrange, to move it."}</p>

          <div className="mmr-bar mmr-bar2">
            <button
              type="button"
              className="mmr-edit"
              aria-pressed={edit}
              onClick={() => {
                blip([{ f: edit ? 420 : 500, to: edit ? 300 : undefined, d: 0.04, g: 0.03 }]);
                if (edit) endEdit(false);
                else startEdit();
              }}
            >
              {edit ? "Cancel" : "Arrange"}
            </button>
            <button
              type="button"
              className={edit ? "mmr-round mmr-done" : "mmr-round"}
              aria-label={edit ? "Keep this order" : "Take new readings"}
              onClick={() => {
                blip([{ f: 620, to: 880, d: 0.045, g: 0.03 }]);
                if (edit) endEdit(true);
                else readAll();
              }}
            >
              {edit ? (
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
                  <path d="M6 12.5l4.2 4.2L18 8.6" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="21" height="21" aria-hidden>
                  <path d="M18.5 12a6.5 6.5 0 1 1-2.1-4.8" fill="none" stroke="#111" strokeWidth="2.3" strokeLinecap="round" />
                  <path d="M17.2 3.6v4h-4" fill="none" stroke="#111" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </div>
        </section>
      </div>

      {/* ------------------------------------------------ over both pages */}
      <div
        className="mmr-marks"
        role="tablist"
        aria-label="Pages"
        onKeyDown={(e) => {
          const to = e.key === "ArrowRight" || e.key === "End" ? 1 : e.key === "ArrowLeft" || e.key === "Home" ? 0 : -1;
          if (to < 0) return;
          e.preventDefault();
          go(to);
          marks.current[to]?.focus();
        }}
      >
        {["Ask", "Glance"].map((name, i) => (
          <button key={name} ref={(el) => { marks.current[i] = el; }} type="button" role="tab" aria-selected={page === i} aria-label={name} tabIndex={page === i ? 0 : -1} className={page === i ? "mmr-mark mmr-mark-on" : "mmr-mark"} onClick={() => go(i)}>
            <i />
          </button>
        ))}
      </div>

      <div className="mmr-status" aria-hidden>
        <b>9:41</b>
        <span>
          <svg width="18" height="12" viewBox="0 0 18 12">
            <rect x="0" y="8" width="3" height="4" rx="1" />
            <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
            <rect x="10" y="3" width="3" height="9" rx="1" />
            <rect x="15" y="0" width="3" height="12" rx="1" />
          </svg>
          <svg width="17" height="12" viewBox="0 0 17 12">
            <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.1-1.2A10.6 10.6 0 0 0 8.5.6C5.700.6 3.100 1.700 1.100 3.600l1.100 1.200a9 9 0 0 1 6.300-2.500Z" />
            <path d="M8.5 6c1.400 0 2.700.5 3.700 1.400l1.100-1.200a7.100 7.100 0 0 0-9.600 0l1.100 1.200c1-.9 2.300-1.400 3.700-1.400Z" />
            <path d="M8.5 9.500c-.7 0-1.300.3-1.800.7l1.800 1.800 1.800-1.800c-.5-.4-1.100-.7-1.800-.7Z" />
          </svg>
          <svg width="27" height="13" viewBox="0 0 27 13">
            <rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" opacity=".4" />
            <rect x="2" y="2" width="20" height="9" rx="2.5" />
            <path d="M25 4.500v4c.8-.3 1.500-1.100 1.500-2s-.7-1.700-1.500-2Z" opacity=".45" />
          </svg>
        </span>
      </div>
      <span className="mmr-home" aria-hidden />
    </div>
  );
}

const css = `
@import url("https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700;800&display=swap");

.mmr {
  --mmr-accent: #ff1a0a;
  --mmr-ink: #0b0b0c;
  --mmr-spring: cubic-bezier(.3, 1.35, .45, 1);
  position: relative; width: 393px; height: 852px; overflow: hidden;
  background: #f1f1f1; color: var(--mmr-ink);
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif;
  font-size: 16px; line-height: 1.2; font-weight: 400; letter-spacing: normal; text-align: left; box-sizing: border-box;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
  touch-action: pan-y;
}
.mmr *, .mmr *::before, .mmr *::after { box-sizing: border-box; }
:where(.mmr) button { font: inherit; letter-spacing: inherit; text-transform: none; color: inherit; border: 0; border-radius: 0; padding: 0; margin: 0; background: none; cursor: pointer; appearance: none; -webkit-appearance: none; -webkit-tap-highlight-color: transparent; }
:where(.mmr) :is(h1, p) { margin: 0; padding: 0; font-size: inherit; font-weight: inherit; }
:where(.mmr) :is(b, i, em) { font-style: normal; font-weight: inherit; }
:where(.mmr) :is(svg, img) { display: block; max-width: none; }
.mmr button:focus-visible { outline: 2.5px solid #1747ff; outline-offset: 3px; }
.mmr-off *, .mmr-off *::before, .mmr-off *::after { animation-play-state: paused !important; }

.mmr-pages { position: absolute; left: 0; top: 0; width: 786px; height: 852px; display: flex; transition: transform 620ms cubic-bezier(.32, 1.12, .42, 1); will-change: transform; }
.mmr-dragging { transition: none; }
.mmr-page { position: relative; width: 393px; height: 852px; flex: none; }
.mmr-title { position: absolute; left: 20px; top: 70px; margin: 0; padding: 0; font-size: 35px; line-height: 40px; font-weight: 800; letter-spacing: -.035em; }

/* ---- status bar, home indicator, page marks */
.mmr-status { position: absolute; left: 0; right: 0; top: 0; height: 54px; pointer-events: none; }
.mmr-status b { position: absolute; left: 51px; top: 19px; font-size: 16.5px; line-height: 20px; font-weight: 600; letter-spacing: -.01em; font-family: -apple-system, "SF Pro Text", "Inter Tight", system-ui, sans-serif; }
.mmr-status span { position: absolute; right: 30px; top: 22px; display: flex; gap: 6px; align-items: center; }
.mmr-status svg { fill: currentColor; display: block; }
.mmr-home { position: absolute; left: 50%; bottom: 8px; width: 138px; height: 5px; margin-left: -69px; border-radius: 3px; background: #0b0b0c; pointer-events: none; }
.mmr-marks { position: absolute; left: 50%; top: 731px; transform: translateX(-50%); display: flex; align-items: center; }
.mmr-mark { border-radius: 8px; height: 22px; padding: 0 3px !important; display: grid; place-items: center; }
.mmr-mark i { display: block; width: 6px; height: 6px; border-radius: 3px; background: #c9c9c9; transition: width 420ms var(--mmr-spring), background-color 200ms; }
.mmr-mark-on i { width: 18px; background: #0b0b0c; }

/* ---- header faces */
.mmr-faces { position: absolute; right: 18px; top: 76px; display: flex; }
.mmr-faces img { display: block; max-width: none; width: 30px; height: 30px; border-radius: 50%; object-fit: cover; background: #d8d8d8; box-shadow: 0 0 0 2px #f1f1f1; }
.mmr-faces img + img { margin-left: -9px; }

/* ---- the field */
.mmr-fieldbox { position: absolute; left: 19px; top: 124px; width: 355px; height: 406px; }
.mmr-field { display: grid; grid-template-columns: repeat(14, 23px); grid-auto-rows: 23px; gap: 2.5px; }
.mmr-c { display: block; border-radius: 5px; background: #ebebeb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.75), inset 0 1px 0 #fafafa; transition: background-color 80ms linear, box-shadow 160ms linear, transform 180ms var(--mmr-spring); }
.mmr-on { position: relative; z-index: 1; background: var(--mmr-accent); transform: scale(1.03);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(0,0,0,.12), 0 0 0 .5px var(--mmr-accent), 0 0 16px color-mix(in srgb, var(--mmr-accent) 34%, transparent); }
.mmr-m-listen .mmr-on { box-shadow: inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(0,0,0,.12), 0 0 0 .5px var(--mmr-accent), 0 0 22px color-mix(in srgb, var(--mmr-accent) 46%, transparent); }

.mmr-cap { position: absolute; left: 6px; right: 6px; top: 314px; text-align: center; opacity: 0; transition: opacity 500ms ease; pointer-events: none; }
.mmr-cap-on { opacity: 1; transition-duration: 160ms; }
.mmr-q { margin: 0; padding: 0; min-height: 20px; font-size: 15px; line-height: 20px; font-weight: 500; letter-spacing: -.01em; color: #8b8b8b; white-space: pre-wrap; }
.mmr-q-typed { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 13.5px; letter-spacing: 0; }
.mmr-q-typed::after { content: ""; display: inline-block; width: 1.5px; height: 15px; margin-left: 2px; vertical-align: -2px; background: #0b0b0c; animation: mmr-caret 900ms steps(2) infinite; }
.mmr-a { margin: 5px 0 0; padding: 0; font-size: 20px; line-height: 24px; font-weight: 600; letter-spacing: -.03em; white-space: pre-wrap; text-wrap: balance; }
.mmr-w { opacity: 0; transition: opacity 180ms ease; }
.mmr-w-on { opacity: 1; }
.mmr-state { position: absolute; left: 50%; top: 4px; transform: translate(-50%, -4px); display: flex; align-items: center; gap: 6px; height: 22px; line-height: 14px; padding: 0 9px 0 8px; border-radius: 11px; background: rgba(255,255,255,.9); box-shadow: 0 1px 2px rgba(0,0,0,.08); font-size: 11.5px; font-weight: 600; letter-spacing: .01em; opacity: 0; transition: opacity 220ms ease, transform 320ms var(--mmr-spring); z-index: 2; pointer-events: none; }
.mmr-state i { display: block; flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--mmr-accent); animation: mmr-pulse 900ms ease-in-out infinite; }
.mmr-state-on { opacity: 1; transform: translate(-50%, 0); }

/* ---- the agenda tile */
.mmr-agenda { position: absolute; left: 14px; top: 548px; width: 182px; height: 174px; border-radius: 28px; overflow: hidden; text-align: left; color: #fff;
  background: linear-gradient(162deg, #0b1bb0 0%, #0f3cf0 38%, #1c86ff 70%, #2cc3f4 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.4), inset 0 0 0 1px rgba(255,255,255,.08), 0 1px 2px rgba(0,0,0,.1), 0 16px 26px -18px rgba(12,40,200,.75);
  transition: transform 260ms var(--mmr-spring); isolation: isolate; }
.mmr-agenda:active { transform: scale(.97); }
.mmr-leak { position: absolute; left: -46px; top: -58px; width: 200px; height: 150px; border-radius: 50%; filter: blur(13px); z-index: -1;
  background: radial-gradient(60% 60% at 42% 40%, #2a0612 0%, #b01c1a 26%, #f07a1c 44%, #ecd23a 56%, #35c486 68%, rgba(40,150,255,0) 84%);
  animation: mmr-leak 11s ease-in-out infinite alternate; }
.mmr-agenda-shade { position: absolute; inset: 0; z-index: -1; background: linear-gradient(180deg, rgba(0,0,60,0) 46%, rgba(4,16,170,.72) 100%); }
.mmr-agenda-top { position: absolute; left: 13px; right: 12px; top: 12px; display: flex; justify-content: space-between; align-items: center; }
.mmr-agenda-top b { font-size: 14px; line-height: 17px; font-weight: 700; letter-spacing: -.01em; text-shadow: 0 1px 6px rgba(0,0,40,.35); }
.mmr-agenda-top i { display: block; flex: none; width: 13px; height: 13px; border-radius: 50%; border: 2.5px solid rgba(255,255,255,.5); }
.mmr-next { position: absolute; left: 13px; top: 63px; font-size: 11.5px; line-height: 14px; font-weight: 600; color: rgba(255,255,255,.82); letter-spacing: 0; white-space: nowrap; }
.mmr-next.mmr-moved { animation: mmr-in 360ms ease both; }
.mmr-time { position: absolute; left: 11px; top: 77px; display: flex; font-size: 45px; line-height: 48px; font-weight: 300; letter-spacing: -.035em; font-variant-numeric: tabular-nums; }
.mmr-time span { display: block; }
.mmr-time.mmr-moved span { animation: mmr-roll 460ms var(--mmr-spring) both; }
.mmr-ticks { position: absolute; left: 0; right: 0; bottom: 0; height: 44px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.mmr-ticks-run { position: absolute; left: 0; bottom: 0; height: 100%; transition: transform 900ms cubic-bezier(.2,.8,.2,1); }
.mmr-snap { transition: none; }
.mmr-ticks-loop { display: flex; align-items: flex-end; gap: 3.500px; height: 100%; animation: mmr-run 34s linear infinite; }
.mmr-ticks-loop i { display: block; flex: none; width: 1.5px; background: #fff; border-radius: 1px 1px 0 0; }

/* ---- the four shortcut keys: a timer, a note, a voice recorder, a compass */
.mmr-keys { position: absolute; left: 202px; top: 548px; width: 177px; height: 174px; padding: 10.5px 12px; border-radius: 28px; background: #f8f8f8; box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(0,0,0,.04); display: grid; grid-template-columns: 70px 70px; grid-auto-rows: 70px; gap: 13px; }
.mmr-key { position: relative; width: 70px; height: 70px; border-radius: 22px; display: grid; place-items: center; overflow: hidden; transition: transform 260ms var(--mmr-spring); isolation: isolate; }
.mmr-key::after { content: ""; position: absolute; inset: 0; border-radius: inherit; background: radial-gradient(70% 55% at 30% 12%, rgba(255,255,255,.5), rgba(255,255,255,0) 70%); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -8px 14px -8px rgba(0,0,0,.3); pointer-events: none; }
.mmr-key:active { transform: scale(.92); }
.mmr-key svg { position: relative; display: block; }
.mmr-k-timer { background: linear-gradient(145deg, #35cf98 0%, #128a66 52%, #0a5a45 100%); box-shadow: 0 8px 14px -10px rgba(10,110,80,.9); }
.mmr-hand { transform-origin: 20px 21.5px; animation: mmr-spin 9s linear infinite; }
.mmr-k-timer.mmr-hit .mmr-hand { animation: mmr-spin 700ms cubic-bezier(.2,.7,.2,1); }
.mmr-k-note { background: linear-gradient(145deg, #ffb45c 0%, #ff7a45 50%, #ee4b3c 100%); box-shadow: 0 8px 14px -10px rgba(230,90,40,.9); }
.mmr-line { stroke-dasharray: 1; stroke-dashoffset: 0; }
.mmr-fold { transform-origin: 30.5px 7px; }
.mmr-k-note.mmr-hit .mmr-line { animation: mmr-write 620ms ease-out; }
.mmr-k-note.mmr-hit .mmr-fold { animation: mmr-flip 520ms var(--mmr-spring); }
.mmr-k-wave { background: radial-gradient(95% 95% at 28% 18%, #ffffff 0%, #ece8ff 42%, #b9b0e6 100%); box-shadow: 0 8px 14px -10px rgba(110,95,200,.85); }
.mmr-wave { position: relative; display: flex; align-items: center; gap: 4px; height: 30px; }
.mmr-wave i { --mmr-s: .34; display: block; width: 4.5px; height: 28px; border-radius: 3px; background: #1b1633; transform: scaleY(var(--mmr-s)); animation: mmr-bar 1.7s ease-in-out infinite; transition: background-color 200ms; }
.mmr-wave i:nth-child(2) { --mmr-s: .7; animation-delay: -1.1s; }
.mmr-wave i:nth-child(3) { --mmr-s: 1; animation-delay: -.5s; }
.mmr-wave i:nth-child(4) { --mmr-s: .52; animation-delay: -1.4s; }
.mmr-wave i:nth-child(5) { --mmr-s: .28; animation-delay: -.8s; }
.mmr-rec .mmr-wave i { background: #f0261a; animation-duration: 520ms; }
.mmr-k-compass { background: linear-gradient(145deg, #4168dc 0%, #1a2f7a 55%, #0c1538 100%); box-shadow: 0 8px 14px -10px rgba(30,60,170,.9); }
.mmr-needle { transform-origin: 20px 20px; transform: rotate(31deg); animation: mmr-sway 3.4s ease-in-out infinite alternate; }
.mmr-k-compass.mmr-hit .mmr-needle { animation: mmr-seek 760ms var(--mmr-spring); }

/* ---- the bottom keys */
.mmr-bar { position: absolute; left: 20px; right: 20px; top: 756px; height: 56px; display: flex; align-items: center; justify-content: space-between; }
.mmr-round { width: 54px; height: 54px; border-radius: 50%; background: #fff !important; display: grid !important; place-items: center; box-shadow: inset 0 1px 0 #fff, 0 1px 2px rgba(0,0,0,.08), 0 10px 18px -12px rgba(0,0,0,.35); transition: transform 240ms var(--mmr-spring); }
.mmr-round:active { transform: scale(.9); }
.mmr-pill { position: relative; width: 124px; height: 54px; border-radius: 27px; overflow: hidden; touch-action: none;
  background: radial-gradient(120% 90% at 50% 0%, #fbff7a 0%, #f0fb1e 46%, #dcec00 100%) !important;
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.8), inset 0 -7px 10px -6px rgba(110,120,0,.55), inset 0 0 0 1px rgba(150,160,0,.28), 0 0 0 4px rgba(226,240,0,.16), 0 12px 20px -12px rgba(160,175,0,.95);
  transition: transform 300ms var(--mmr-spring), width 300ms var(--mmr-spring), box-shadow 240ms; }
.mmr-grille { position: absolute; inset: 0; background-image: radial-gradient(circle, rgba(74,84,0,.72) .9px, rgba(74,84,0,0) 1.3px); background-size: 4.500px 4.500px; background-position: center;
  -webkit-mask-image: radial-gradient(ellipse 34% 52% at 50% 50%, #000 34%, transparent 100%); mask-image: radial-gradient(ellipse 34% 52% at 50% 50%, #000 34%, transparent 100%); transition: transform 300ms var(--mmr-spring); }
.mmr-ripple { position: absolute; left: 50%; top: 50%; width: 30px; height: 30px; margin: -15px; border-radius: 50%; border: 2px solid rgba(80,90,0,.4); opacity: 0; }
.mmr-held { transform: scale(.955); width: 150px; box-shadow: inset 0 3px 8px rgba(110,120,0,.5), inset 0 0 0 1px rgba(150,160,0,.4), 0 0 0 8px rgba(226,240,0,.24), 0 12px 24px -10px rgba(160,175,0,1); }
.mmr-held .mmr-grille { transform: scale(1.5, 1.2); animation: mmr-throb 520ms ease-in-out infinite alternate; }
.mmr-held .mmr-ripple { animation: mmr-ripple 900ms ease-out infinite; }

/* ---- Glance: the tiles */
.mmr-tile { position: absolute; left: 0; top: 0; width: 178px; height: 206px; border-radius: 26px; text-align: left; transition: transform 520ms var(--mmr-spring); touch-action: pan-y; }
.mmr-editing .mmr-tile { touch-action: none; }
.mmr-wig { position: absolute; inset: 0; display: block; border-radius: 26px; overflow: hidden; background: #fbfbfb; isolation: isolate;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.05), 0 18px 26px -22px rgba(30,40,80,.5); transition: transform 300ms var(--mmr-spring), box-shadow 300ms; }
.mmr-tile:active .mmr-wig { transform: scale(.975); }
.mmr-editing .mmr-wig { animation: mmr-wiggle 300ms ease-in-out infinite alternate; animation-delay: calc(var(--mmr-i) * -110ms); }
.mmr-up { z-index: 5; transition: none; }
.mmr-up .mmr-wig { animation: none; transform: scale(1.05) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 4px rgba(0,0,0,.08), 0 30px 40px -18px rgba(20,30,70,.55); }
.mmr-wash { position: absolute; inset: 0; z-index: -2; filter: blur(22px); transform: translateZ(0); }
.mmr-wash i { position: absolute; border-radius: 50%; animation: mmr-drift 13s ease-in-out infinite alternate; }
.mmr-wash i:nth-child(2) { animation-duration: 17s; animation-direction: alternate-reverse; }
.mmr-wash i:nth-child(3) { animation-duration: 21s; }
.mmr-veil { position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.72) 24%, rgba(255,255,255,.18) 52%, rgba(255,255,255,0) 70%); }
.mmr-t-air .mmr-wash { background: #b9c8ef; }
.mmr-t-air .mmr-wash i:nth-child(1) { left: -30px; top: -34px; width: 130px; height: 120px; background: #3fbf97; }
.mmr-t-air .mmr-wash i:nth-child(2) { left: 46px; top: -10px; width: 120px; height: 110px; background: #7d9df6; }
.mmr-t-air .mmr-wash i:nth-child(3) { left: 112px; top: 18px; width: 100px; height: 120px; background: #f8ab82; }
.mmr-t-sleep .mmr-wash { background: #3b6fe0; }
.mmr-t-sleep .mmr-wash i:nth-child(1) { left: -30px; top: -50px; width: 240px; height: 120px; background: #0a2378; }
.mmr-t-sleep .mmr-wash i:nth-child(2) { left: 70px; top: 30px; width: 130px; height: 100px; background: #2c5bd2; }
.mmr-t-sleep .mmr-wash i:nth-child(3) { left: -20px; top: 70px; width: 120px; height: 90px; background: #9fc0f7; }
.mmr-t-focus .mmr-wash { background: #e9ebef; }
.mmr-t-focus .mmr-wash i:nth-child(1) { left: 90px; top: -40px; width: 120px; height: 100px; background: #6a6f7c; }
.mmr-t-focus .mmr-wash i:nth-child(2) { left: -30px; top: -20px; width: 110px; height: 90px; background: #cfd6e4; }
.mmr-t-focus .mmr-wash i:nth-child(3) { left: 100px; top: 60px; width: 90px; height: 80px; background: #b8c2d4; }
.mmr-t-voice .mmr-wash { background: #c3d0e6; }
.mmr-t-voice .mmr-wash i:nth-child(1) { left: -30px; top: 60px; width: 110px; height: 70px; background: #3b78f2; }
.mmr-t-voice .mmr-wash i:nth-child(2) { left: 40px; top: 70px; width: 100px; height: 60px; background: #59c98a; }
.mmr-t-voice .mmr-wash i:nth-child(3) { left: 104px; top: 70px; width: 100px; height: 64px; background: #f2dc4a; }
.mmr-lab { position: absolute; left: 15px; top: 14px; display: block; font-size: 15px; line-height: 16px; font-weight: 700; letter-spacing: -.02em; }
.mmr-lab b, .mmr-lab em { display: block; font-weight: 700; font-style: normal; line-height: 16px; }
.mmr-lab em { color: rgba(11,11,12,.42); }
.mmr-t-sleep .mmr-lab { color: #fff; }
.mmr-t-sleep .mmr-lab em { color: rgba(255,255,255,.6); }
.mmr-foot { position: absolute; left: 15px; bottom: 13px; font-size: 13px; line-height: 16px; font-weight: 500; color: #8a8a8a; letter-spacing: -.01em; }
.mmr-fig { position: absolute; left: 0; right: 0; top: 62px; height: 70px; display: grid; place-items: center; }
.mmr-t-sleep .mmr-fig, .mmr-t-focus .mmr-fig { top: 72px; }
.mmr-dots { position: relative; display: flex; gap: 5px; }
.mmr-digit { display: grid; grid-template-columns: repeat(4, 4.500px); grid-auto-rows: 4.500px; gap: 1.500px; }
.mmr-d { display: block; border-radius: 50%; background: #0b0b0c; opacity: 0; transform: scale(.3); transition: opacity 150ms linear, transform 260ms var(--mmr-spring); }
.mmr-d-on { opacity: 1; transform: none; }
.mmr-unit { position: absolute; left: 100%; top: -6px; margin-left: 3px; font-size: 13px; font-weight: 600; line-height: 13px; }
.mmr-ring { position: absolute; left: 50%; top: 50%; width: 104px; height: 104px; margin: -52px; border-radius: 50%; border: 1px solid rgba(255,255,255,.62); box-shadow: inset 0 0 18px rgba(255,255,255,.14); }
.mmr-ring i { position: absolute; inset: -1px; display: block; transition: transform 900ms var(--mmr-spring); }
.mmr-ring i::after { content: ""; position: absolute; left: 50%; top: -4px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: #f1f000; box-shadow: 0 0 10px 2px rgba(241,240,0,.75), inset 0 0 0 1px rgba(255,255,255,.5); }
.mmr-beads { position: absolute; left: 50%; top: 50%; width: 112px; height: 112px; margin: -56px; overflow: visible; }
.mmr-beads circle { fill: rgba(11,11,12,.26); transition: fill 300ms, r 300ms; }
.mmr-beads .mmr-bead-on { fill: #d9cf00; r: 1.700px; }
.mmr-scale { position: absolute; left: 14px; right: 14px; top: 132px; height: 20px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent); mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent); }
.mmr-scale > span { position: absolute; left: -6px; top: 0; height: 100%; display: flex; align-items: center; gap: 3.500px; transition: transform 800ms var(--mmr-spring); }
.mmr-scale i { display: block; flex: none; width: 1px; height: 9px; background: rgba(11,11,12,.3); }
.mmr-scale .mmr-s5 { height: 15px; background: rgba(11,11,12,.42); }
.mmr-scale b { position: absolute; left: 50%; top: 0; width: 2.500px; height: 20px; margin-left: -1.250px; border-radius: 2px; background: #e6dc00; box-shadow: 0 0 8px rgba(230,220,0,.8); }
.mmr-meter { position: absolute; left: 14px; right: 14px; top: 122px; height: 34px; display: flex; align-items: center; justify-content: space-between; }
.mmr-meter i { display: block; flex: none; width: 1px; background: rgba(11,11,12,.34); }
.mmr-meter b { position: absolute; left: 0; top: -4px; width: 7px; height: 42px; margin-left: -3.500px; border-left: 2.500px solid #e6dc00; border-right: 2.500px solid #e6dc00; filter: drop-shadow(0 0 5px rgba(230,220,0,.8)); transition: transform 800ms var(--mmr-spring); }
.mmr-hint { position: absolute; left: 0; right: 0; top: 592px; margin: 0; padding: 0; text-align: center; font-size: 13px; line-height: 16px; font-weight: 500; color: #a3a3a3; letter-spacing: -.01em; }
.mmr-edit { height: 46px; padding: 0 22px; border-radius: 23px; background: #e3e3e3; font-size: 15px; line-height: 18px; font-weight: 600; color: #2c2c2c; letter-spacing: -.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,.7); transition: transform 240ms var(--mmr-spring), background-color 200ms, color 200ms; }
.mmr-edit:active { transform: scale(.94); }
.mmr-done { background: #0b0b0c !important; box-shadow: 0 10px 18px -12px rgba(0,0,0,.6); }

@keyframes mmr-caret { 0% { opacity: 1; } 100% { opacity: 0; } }
@keyframes mmr-pulse { 0%, 100% { opacity: .35; transform: scale(.8); } 50% { opacity: 1; transform: scale(1); } }
@keyframes mmr-leak { 0% { transform: translate3d(0,0,0) rotate(0deg) scale(1); } 100% { transform: translate3d(34px,16px,0) rotate(24deg) scale(1.18); } }
@keyframes mmr-in { 0% { opacity: 0; transform: translateY(4px); } 100% { opacity: 1; transform: none; } }
@keyframes mmr-roll { 0% { opacity: 0; transform: translateY(46%); } 100% { opacity: 1; transform: none; } }
@keyframes mmr-run { 0% { transform: translate3d(0,0,0); } 100% { transform: translate3d(-300px,0,0); } }
@keyframes mmr-spin { to { transform: rotate(360deg); } }
@keyframes mmr-write { 0% { stroke-dashoffset: 1; } 100% { stroke-dashoffset: 0; } }
@keyframes mmr-flip { 0% { transform: scale(.2); } 100% { transform: scale(1); } }
@keyframes mmr-bar { 0%, 100% { transform: scaleY(var(--mmr-s)); } 50% { transform: scaleY(calc(1.34 - var(--mmr-s))); } }
@keyframes mmr-sway { 0% { transform: rotate(24deg); } 100% { transform: rotate(40deg); } }
@keyframes mmr-seek { 0% { transform: rotate(-300deg); } 100% { transform: rotate(31deg); } }
@keyframes mmr-throb { 0% { opacity: .7; } 100% { opacity: 1; } }
@keyframes mmr-ripple { 0% { transform: scale(.4); opacity: .7; } 100% { transform: scale(5.4, 2.2); opacity: 0; } }
@keyframes mmr-wiggle { 0% { transform: rotate(-1.150deg); } 100% { transform: rotate(1.150deg); } }
@keyframes mmr-drift { 0% { transform: translate3d(0,0,0) scale(1); } 100% { transform: translate3d(16px,12px,0) scale(1.14); } }

.mmr-calm .mmr-pages, .mmr-calm .mmr-tile, .mmr-calm .mmr-c, .mmr-calm .mmr-d { transition: none; }
.mmr-calm *, .mmr-calm *::before, .mmr-calm *::after { animation: none !important; }
@media (prefers-reduced-motion: reduce) {
  .mmr *, .mmr *::before, .mmr *::after { animation: none !important; }
  .mmr-pages, .mmr-tile, .mmr-c, .mmr-d { transition: none; }
}
`;
