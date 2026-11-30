"use client";
// Construct Design · halo. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=halo

/**
 * HALO · iPhone app screen (Productivity)
 *
 * The home screen of an assistant, as a wheel of glass marbles. Each marble
 * holds one part of your day and has its own aura (red into magenta, lime
 * into yellow, ice into navy, smoke). The marble that reaches the top of the
 * wheel opens into a card filled with the same light.
 *
 *   turn the wheel    drag it and it turns with your finger; let go and it
 *                     keeps turning, slows, and falls into the nearest notch.
 *                     While it turns the card folds down to a name; when it
 *                     lands the card opens and its dot-matrix figures light up
 *                     dot by dot. Tap a marble and the wheel brings it up
 *   use the card      the meeting counts down live; tick the reminder and the
 *                     next one takes its place; Focus starts and stops its
 *                     timer; Tasks counts one more done
 *   hold to speak     hold the bright pill: its dot-matrix meter follows your
 *                     voice, the big marble swells, the card writes what it
 *                     hears. Let go and the wheel spins round to Reminders
 *                     with the new one on top
 *
 * One file, React only; Figtree from Google Fonts; no pictures (every aura
 * is layered radial gradients under a grain, the digits are a 5×7 dot map).
 *
 *   <Halo />
 *   <Halo tone="#ff2d6f" />
 *
 * Props
 *   tone     the colour of the pill and of the assistant's own light   "#1f3dff"
 *   sound    a tick per notch, a click when it lands, blips to speak   true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the wheel (← → turn it one notch), to any marble (Enter
 * brings it up), the card's button, and the pill (hold Space to speak).
 * Reduced motion: the wheel jumps to its notch and nothing drifts.
 * Left alone the wheel moves on one notch every few seconds so a gallery
 * visitor finds it alive: remove the `rest` timer in the loop in a real app.
 */

import { memo, useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  tone?: string;
  sound?: boolean;
};

/* ------------------------------------------------------------ the marbles */
type Item = { id: string; name: string; c: string; m: string; e: string; ink: boolean; icon: string; act: string; actLabel: string };
const ITEMS: Item[] = [
  { id: "meeting", name: "Next up", c: "#ff4a1c", m: "#ff1f8e", e: "#1c0618", ink: false, icon: "M4 8.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM15 10.7l5-2.9v8.4l-5-2.9", act: "M7.5 16.5 16.5 7.5M9 7.5h7.5V15", actLabel: "Join the call" },
  { id: "reminder", name: "Reminders", c: "#c8ff14", m: "#ffe62e", e: "#f6ffd0", ink: true, icon: "M6.5 16.5v-5.2a5.5 5.5 0 0 1 11 0v5.2l1.5 1.8H5ZM10 20.4a2.2 2.2 0 0 0 4 0", act: "m6.5 12.5 3.8 3.8 7.2-8.3", actLabel: "Mark as done" },
  { id: "note", name: "Pinned", c: "#22ffa6", m: "#00b3a4", e: "#042624", ink: false, icon: "M6 4.5h8.5L18 8v11.5H6ZM14 4.5v4h4M9 12.2h6M9 15.6h4", act: "M5.5 18.5l.9-3.9L16.6 4.4l3 3L9.4 17.6Z", actLabel: "Edit the note" },
  { id: "inbox", name: "Inbox", c: "#18e0ff", m: "#7df7d0", e: "#e8fffb", ink: true, icon: "M4 6.5h16v11H4ZM4.5 7.2l7.5 6 7.5-6", act: "M7.5 16.5 16.5 7.5M9 7.5h7.5V15", actLabel: "Open the inbox" },
  { id: "trip", name: "Trip", c: "#8af4ff", m: "#2a5cff", e: "#070c2e", ink: false, icon: "M4 8.5A1.5 1.5 0 0 1 5.5 7h13A1.5 1.5 0 0 1 20 8.5v1.7a1.8 1.8 0 0 0 0 3.6v1.7a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 15.5v-1.7a1.8 1.8 0 0 0 0-3.6ZM14.5 7v10", act: "M7.5 16.5 16.5 7.5M9 7.5h7.5V15", actLabel: "Show the ticket" },
  { id: "tasks", name: "Tasks", c: "#ff7a14", m: "#ffc61a", e: "#fff4d2", ink: true, icon: "m4.5 7.6 1.8 1.8 3-3.3M12.5 7.6h7M4.5 15.6l1.8 1.8 3-3.3M12.5 15.6h7", act: "M12 5.5v13M5.5 12h13", actLabel: "Count one more done" },
  { id: "focus", name: "Focus", c: "#ffffff", m: "#9aa0b4", e: "#101116", ink: false, icon: "M12 6.5a7 7 0 1 1 0 14 7 7 0 0 1 0-14ZM12 10v3.6l2.4 1.5M10 3.5h4", act: "M8.5 6v12l9.5-6Z", actLabel: "Start or stop the timer" },
  { id: "home", name: "Home", c: "#ff3d9a", m: "#ffa3d4", e: "#fff0f8", ink: true, icon: "M4.5 11.2 12 4.7l7.5 6.5M6.5 9.7V19h11V9.7M10 19v-5h4v5", act: "M12 4.5v7M7.6 6.9a7 7 0 1 0 8.8 0", actLabel: "Turn the heating on or off" },
];
const N = ITEMS.length;
const NOTCH = 360 / N;
const IDX = (id: string) => ITEMS.findIndex((i) => i.id === id);

type Reminder = { at: string; what: string; note: string };
const REMINDERS: Reminder[] = [
  { at: "16:00", what: "Call the framer about the oak", note: "Today · alert 15 min before" },
  { at: "18:30", what: "Pick up the prints on Rua do Norte", note: "Today · on the way home" },
  { at: "08:15", what: "Send Inês the revised quote", note: "Tomorrow · before stand-up" },
];
// What it hears when you hold the pill, and the reminder that makes.
const SAID: { words: string; add: Reminder }[] = [
  { words: "Remind me to send Kofi the deck at three.", add: { at: "15:00", what: "Send Kofi the deck", note: "Today · added by voice" } },
  { words: "Remind me to water the fig at six.", add: { at: "18:00", what: "Water the fig", note: "Today · added by voice" } },
  { words: "Remind me to book the van at noon tomorrow.", add: { at: "12:00", what: "Book the van for Friday", note: "Tomorrow · added by voice" } },
];

/* ------------------------------------------------------------ geometry */
const CX = 196.5, CY = 578, R = 176;
const TAU = Math.PI * 2;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const mod = (n: number, m: number) => ((n % m) + m) % m;
const wob = (x: number) => Math.sin(x * 1.7 + 1.3) * 0.5 + Math.sin(x * 3.1 + 4.1) * 0.3 + Math.sin(x * 5.3 + 0.7) * 0.2;
const pad = (n: number) => String(n).padStart(2, "0");
const lum = (hex: string) => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.padEnd(6, "0");
  const n = parseInt(f.slice(0, 6), 16);
  if (Number.isNaN(n)) return 0;
  return (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
};

/* ------------------------------------------------------------ the dot-matrix face (5×7) */
const GLYPH: Record<string, string[]> = {
  "0": [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  "2": [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  "3": [".###.", "#...#", "....#", "..##.", "....#", "#...#", ".###."],
  "4": ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  "5": ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  "6": [".###.", "#...#", "#....", "####.", "#...#", "#...#", ".###."],
  "7": ["#####", "....#", "...#.", "..#..", "..#..", "..#..", "..#.."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "#...#", ".###."],
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
  ":": [".", ".", "#", ".", "#", ".", "."],
  "/": ["..#", "..#", ".#.", ".#.", ".#.", "#..", "#.."],
  "°": [".#.", "#.#", ".#.", "...", "...", "...", "..."],
};
const Dots = memo(function Dots({ text, pitch, label, lit = true }: { text: string; pitch: number; label: string; lit?: boolean }) {
  return (
    <span className="hl-dm" role="img" aria-label={label} style={{ "--hl-p": `${pitch}px` } as CSSProperties}>
      {text.split("").map((ch, gi) => {
        const g = GLYPH[ch] ?? GLYPH[" "];
        const w = g[0].length;
        return (
          <span key={gi} className="hl-g" style={{ gridTemplateColumns: `repeat(${w}, var(--hl-p))` }}>
            {g.flatMap((row, r) => row.split("").map((c, x) => <i key={r * w + x} data-on={lit && c === "#"} style={{ "--hl-d": `${(x + r) * 14 + (lit ? gi * 26 : 0)}ms` } as CSSProperties} />))}
          </span>
        );
      })}
    </span>
  );
});

type Mode = "rest" | "drag" | "free" | "snap";
type Talk = "off" | "on" | "sent";

export default function Halo({ tone = "#1f3dff", sound = true }: Props) {
  const [sel, setSel] = useState(0);
  const [open, setOpen] = useState(true);
  const [left, setLeft] = useState(12 * 60 + 48); // seconds to the meeting
  const [list, setList] = useState<Reminder[]>(REMINDERS);
  const [done, setDone] = useState(5);
  const [focus, setFocus] = useState({ on: false, left: 25 * 60 });
  const [heat, setHeat] = useState(true);
  const [talk, setTalk] = useState<Talk>("off");
  const [heard, setHeard] = useState(0);
  const [say, setSay] = useState(0);
  const play = useSound(sound);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  const root = useRef<HTMLDivElement>(null);
  const orbs = useRef<(HTMLButtonElement | null)[]>([]);
  const ticks = useRef<SVGGElement>(null);
  const meter = useRef<HTMLCanvasElement>(null);
  const iris = useRef<HTMLCanvasElement>(null);
  const big = useRef<HTMLDivElement>(null);
  const live = useRef({ a: 0, v: 0, mode: "rest" as Mode, goal: 0, notch: 0, rest: 0, last: 0, lastT: 0, moved: 0, down: { x: 0, y: 0 }, held: false, energy: 0, kick: 0, px: 0, py: 0, ink: lum(tone) > 0.62 });

  const item = ITEMS[sel];
  const said = SAID[say % SAID.length];
  const words = said.words.split(" ");

  useEffect(() => {
    live.current.ink = lum(tone) > 0.62;
  }, [tone]);

  // the meeting counts down, and Focus too once it is started
  useEffect(() => {
    const id = window.setInterval(() => {
      setLeft((s) => (s > 0 ? s - 1 : 48 * 60));
      setFocus((f) => (f.on ? { on: f.left > 1, left: f.left > 1 ? f.left - 1 : 25 * 60 } : f));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  /* ------------------------------------------------------------ one loop: the wheel, the meter, the big marble */
  const place = useCallback((a: number) => {
    for (let i = 0; i < N; i++) {
      const el = orbs.current[i];
      if (!el) continue;
      const deg = i * NOTCH + a;
      const rad = (deg * Math.PI) / 180;
      const off = Math.abs(mod(deg + 180, 360) - 180);
      const near = clamp(1 - off / NOTCH, 0, 1);
      // the marble at the foot of the wheel dips under the pill
      el.style.opacity = clamp((Math.abs(mod(deg, 360) - 180) - 14) / 24, 0, 1).toFixed(3);
      el.style.transform = `translate(${(Math.sin(rad) * R).toFixed(2)}px, ${(-Math.cos(rad) * R).toFixed(2)}px) scale(${(1 + 0.17 * near * near * (3 - 2 * near)).toFixed(3)})`;
    }
    if (ticks.current) ticks.current.style.transform = `rotate(${a.toFixed(2)}deg)`;
  }, []);

  useEffect(() => {
    const mc = meter.current, ic = iris.current;
    const mx = mc?.getContext("2d"), ix = ic?.getContext("2d");
    if (!mc || !mx || !ic || !ix) return;
    const dpr = Math.min(3, window.devicePixelRatio || 2);
    const MW = 96, MH = 30, COLS = 16, ROWS = 5, IR = 148;
    mc.width = MW * dpr;
    mc.height = MH * dpr;
    ic.width = IR * dpr;
    ic.height = IR * dpr;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const L = live.current;
    const cols = new Float32Array(COLS);
    let time = 0, prev = 0, raf = 0, visible = true, level = 0;
    L.rest = performance.now() + 5200;
    place(L.a);

    const land = (now: number) => {
      L.a = L.goal;
      L.v = 0;
      L.mode = "rest";
      L.rest = Math.max(L.rest, now + 5600);
      setOpen(true);
      play({ f: 240, to: 150, d: 0.05, g: 0.05 }, false);
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      if (!reduced) time += dt;

      // the wheel
      if (L.mode === "free") {
        L.v *= Math.exp(-dt * 2.3);
        L.a += L.v * dt;
        if (Math.abs(L.v) < 150) {
          L.mode = "snap";
          L.goal = Math.round((L.a + L.v * 0.12) / NOTCH) * NOTCH;
        }
      } else if (L.mode === "snap") {
        if (reduced) land(now);
        else {
          L.v += ((L.goal - L.a) * 150 - L.v * 15.5) * dt;
          L.a += L.v * dt;
          if (Math.abs(L.goal - L.a) < 0.3 && Math.abs(L.v) < 8) land(now);
        }
      } else if (L.mode === "rest" && !reduced && !L.held && now > L.rest) {
        // demo: left alone, it moves on by itself
        L.goal = L.a - NOTCH;
        L.mode = "snap";
        L.rest = now + 6400;
        setOpen(false);
      }
      const notch = Math.round(L.a / NOTCH);
      if (notch !== L.notch) {
        L.notch = notch;
        setSel(mod(-notch, N));
        if (L.mode !== "rest") play({ f: 1900, d: 0.014, g: 0.035, noise: true }, false);
      }
      if (L.mode !== "rest") place(L.a);

      // the voice: syllables while the pill is held, plus whatever the finger adds
      L.energy *= Math.exp(-dt * 3);
      const syll = Math.max(0, Math.sin(time * 9.1) * 0.5 + Math.sin(time * 14.3 + 1) * 0.3 + Math.sin(time * 3.3 + 2) * 0.35 + 0.3);
      const want = L.held ? clamp(syll * 0.75 + L.energy * 0.6, 0.08, 1) : 0;
      level += (want - level) * (1 - Math.exp(-dt * (want > level ? 26 : 9)));
      L.kick *= Math.exp(-dt * 5.5);
      if (big.current) big.current.style.setProperty("--hl-level", (level + L.kick * 0.9).toFixed(3));

      // the pill's meter: 16 columns of 5 dots
      mx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mx.clearRect(0, 0, MW, MH);
      const ink = L.ink ? "13,14,18" : "255,255,255";
      for (let c = 0; c < COLS; c++) {
        const idle = 0.5 + 0.5 * Math.sin(time * 2.2 - c * 0.55);
        const loud = level * (0.35 + 0.65 * (0.5 + 0.5 * wob(c * 0.9 + time * 7))) * (0.55 + 0.45 * Math.sin((c / (COLS - 1)) * Math.PI));
        const target = L.held ? loud * 2.6 : idle * 0.42;
        cols[c] += (target - cols[c]) * (1 - Math.exp(-dt * 20));
        for (let r = 0; r < ROWS; r++) {
          const far = Math.abs(r - 2); // rows light from the middle outwards
          const on = clamp(cols[c] - far + 0.55, 0, 1);
          mx.fillStyle = `rgba(${ink},${0.2 + 0.8 * on})`;
          mx.beginPath();
          mx.arc(3 + c * 6, 3 + r * 6, 1.25 + on * 1.1, 0, TAU);
          mx.fill();
        }
      }

      // the big marble: a ring of dots that breathes, and opens with the voice
      ix.setTransform(dpr, 0, 0, dpr, 0, 0);
      ix.clearRect(0, 0, IR, IR);
      const DOTS = 40;
      for (let ring = 0; ring < 3; ring++) {
        for (let i = 0; i < DOTS; i++) {
          const a = (i / DOTS) * TAU + ring * 0.08 + time * (0.1 - ring * 0.05);
          const wave = 0.5 + 0.5 * Math.sin(i * 0.47 * (ring + 1) - time * (1.3 + ring * 0.4));
          const voice = level * (0.4 + 0.6 * (0.5 + 0.5 * wob(i * 0.6 + ring + time * 6)));
          const rr = 33 + ring * 8.5 + voice * (6 + ring * 5);
          const size = 0.7 + (ring === 1 ? 0.5 : 0.2) + wave * 0.5 + voice * 1.5;
          ix.fillStyle = `rgba(13,14,18,${clamp(0.18 + wave * 0.34 + voice * 0.6 - ring * 0.05, 0, 0.95)})`;
          ix.beginPath();
          ix.arc(IR / 2 + Math.sin(a) * rr, IR / 2 - Math.cos(a) * rr, size, 0, TAU);
          ix.fill();
        }
      }
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      prev = 0;
    });
    io.observe(mc);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [place, play]);

  /* ------------------------------------------------------------ the wheel in the hand */
  const at = (e: { clientX: number; clientY: number }) => {
    const b = root.current?.getBoundingClientRect();
    const s = b ? b.width / 393 || 1 : 1;
    return { x: b ? (e.clientX - b.left) / s : 0, y: b ? (e.clientY - b.top) / s : 0 };
  };
  const angle = (p: { x: number; y: number }) => (Math.atan2(p.x - CX, CY - p.y) * 180) / Math.PI;
  const bring = (i: number, turns = 0) => {
    const L = live.current;
    const want = -i * NOTCH;
    L.goal = want + 360 * Math.round((L.a - want) / 360) - 360 * turns;
    if (Math.abs(L.goal - L.a) < 0.5) return;
    L.mode = "snap";
    L.rest = performance.now() + 9000;
    setOpen(false);
  };
  const wheelDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const L = live.current, p = at(e);
    L.mode = "drag";
    L.v = 0;
    L.moved = 0;
    L.down = p;
    L.last = angle(p);
    L.lastT = e.timeStamp;
  };
  const wheelMove = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== "drag") return;
    const p = at(e);
    if (Math.hypot(p.x - CX, p.y - CY) < 26) return; // too close to the hub to mean anything
    const a = angle(p);
    const d = mod(a - L.last + 180, 360) - 180;
    const dt = Math.max(8, e.timeStamp - L.lastT) / 1000;
    L.moved += Math.abs(d);
    L.a += d;
    L.v = L.v * 0.5 + (d / dt) * 0.5;
    L.last = a;
    L.lastT = e.timeStamp;
    if (L.moved > 3 && open) setOpen(false);
    place(L.a);
  };
  const wheelUp = (e: RPointerEvent<HTMLDivElement>) => {
    const L = live.current;
    if (L.mode !== "drag") return;
    L.rest = performance.now() + 10000;
    if (L.moved < 3) {
      // a tap: bring the marble under the finger to the top
      const p = at(e);
      const d = Math.hypot(p.x - CX, p.y - CY);
      L.mode = "rest";
      if (Math.abs(d - R) < 50) {
        bring(mod(Math.round((angle(p) - L.a) / NOTCH), N));
        play({ f: 620, d: 0.03, g: 0.035 });
      } else if (d < 74) pulse();
      else if (!open) {
        L.goal = Math.round(L.a / NOTCH) * NOTCH;
        L.mode = "snap";
      }
      return;
    }
    if (e.timeStamp - L.lastT > 90) L.v = 0;
    L.v = clamp(L.v, -1500, 1500);
    L.mode = "free";
  };
  const wheelKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const by = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!by) return;
    e.preventDefault();
    bring(mod(sel + by, N));
  };
  const pulse = () => {
    live.current.kick = 1;
    play([{ f: 520, d: 0.04, g: 0.035 }, { f: 780, d: 0.04, g: 0.03, at: 0.06 }]);
  };

  /* ------------------------------------------------------------ hold to speak */
  useEffect(() => {
    if (talk === "on" && heard < words.length) {
      const id = window.setTimeout(() => setHeard((h) => h + 1), 190);
      return () => window.clearTimeout(id);
    }
    if (talk === "sent") {
      const id = window.setTimeout(() => {
        setList((l) => [said.add, ...l].slice(0, 5));
        setSay((n) => n + 1);
        setTalk("off");
        setHeard(0);
        bring(IDX("reminder"), 1);
        play([{ f: 784, d: 0.05, g: 0.04 }, { f: 1175, d: 0.06, g: 0.04, at: 0.09 }], false);
      }, 620);
      return () => window.clearTimeout(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [talk, heard]);
  const speakStart = () => {
    const L = live.current;
    if (L.held || talk === "sent") return;
    L.held = true;
    L.energy = 0.7;
    L.rest = performance.now() + 12000;
    setHeard(0);
    setTalk("on");
    play({ f: 520, to: 880, d: 0.05, g: 0.045 });
  };
  const speakEnd = () => {
    const L = live.current;
    if (!L.held) return;
    L.held = false;
    L.rest = performance.now() + 9000;
    if (heard < 3) {
      setTalk("off");
      setHeard(0);
      play({ f: 300, to: 210, d: 0.05, g: 0.035 });
    } else {
      setHeard(words.length);
      setTalk("sent");
      play([{ f: 880, d: 0.045, g: 0.04 }, { f: 660, d: 0.05, g: 0.035, at: 0.07 }]);
    }
  };
  const speakMove = (e: RPointerEvent<HTMLButtonElement>) => {
    const L = live.current;
    if (!L.held) return;
    L.energy = Math.min(1, L.energy + Math.hypot(e.clientX - L.px, e.clientY - L.py) / 60);
    L.px = e.clientX;
    L.py = e.clientY;
  };

  /* ------------------------------------------------------------ what the card's button does */
  const act = () => {
    live.current.rest = performance.now() + 10000;
    if (item.id === "reminder") {
      setList((l) => (l.length > 1 ? l.slice(1) : REMINDERS));
      play([{ f: 880, d: 0.04, g: 0.04 }, { f: 1320, d: 0.05, g: 0.04, at: 0.06 }]);
    } else if (item.id === "focus") {
      setFocus((f) => ({ ...f, on: !f.on }));
      play({ f: focus.on ? 520 : 700, to: focus.on ? 330 : 1040, d: 0.05, g: 0.04 });
    } else if (item.id === "tasks") {
      setDone((d) => (d >= 8 ? 5 : d + 1));
      play({ f: 1400, d: 0.03, g: 0.04 });
    } else if (item.id === "home") {
      setHeat((h) => !h);
      play({ f: heat ? 420 : 640, d: 0.04, g: 0.04 });
    } else play({ f: 1500, d: 0.016, g: 0.03, noise: true });
  };

  /* ------------------------------------------------------------ what the card says */
  const r0 = list[0];
  const view: Record<string, { kicker: string; big: string; title: string; meta: string; p: number; body?: string }> = {
    meeting: { kicker: "Starts in", big: `${pad(Math.floor(left / 60))}:${pad(left % 60)}`, title: "Pricing review", meta: "10:30 · Sala 2 · Inês, Kofi and 2 more", p: 1 - left / 3600 },
    reminder: { kicker: `${list.length} waiting`, big: r0.at, title: r0.what, meta: r0.note, p: (parseInt(r0.at, 10) + parseInt(r0.at.slice(3), 10) / 60) / 24 },
    note: { kicker: "Edited yesterday, 18:20", big: "", title: "", meta: "Spring run · 3 lines", p: 0, body: "Linen, not cotton, for the spring run. Ask Marta for swatches by Friday." },
    inbox: { kicker: "Unread", big: "04", title: "Marta Ferri: the swatches are in", meta: "and 3 more since 08:00", p: 4 / 12 },
    trip: { kicker: "Leaves at", big: "17:42", title: "Lisbon Oriente to Porto", meta: "Platform 4 · seat 12A · on time", p: 17.7 / 24 },
    tasks: { kicker: "Done today", big: `${done}/8`, title: done >= 8 ? "All eight, nothing left" : "Next: ship the lookbook", meta: done >= 8 ? "Clear until tomorrow" : `${8 - done} left · 1 overdue`, p: done / 8 },
    focus: { kicker: focus.on ? "Running" : "Ready", big: `${pad(Math.floor(focus.left / 60))}:${pad(focus.left % 60)}`, title: "Deep work, no calls", meta: focus.on ? "Calls and pings held until it ends" : "Starts when you press play", p: 1 - focus.left / 1500 },
    home: { kicker: "Living room", big: heat ? "21°" : "18°", title: heat ? "Heating holds at 21" : "Heating is off", meta: "Front door locked · 2 lights on", p: heat ? 0.62 : 0.42 },
  };
  const v = view[item.id];
  const count: Record<string, number> = { reminder: list.length, inbox: 4, tasks: 8 - done };
  const listening = talk !== "off";
  const full = open || listening;
  const pillInk = lum(tone) > 0.62;

  return (
    <div
      ref={root}
      className="hl-root"
      data-talk={talk}
      style={{ "--hl-tone": tone, "--hl-on-tone": pillInk ? "#0d0e12" : "#fff", "--hl-c": listening ? tone : item.c, "--hl-m": listening ? "#ffffff" : item.m, "--hl-e": listening ? "#0d0e16" : item.e } as CSSProperties}
      onPointerDownCapture={() => play([])}
      onKeyDownCapture={() => play([])}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="hl-head">
        <b>Halo</b>
        <span>Tue 18 Nov · 8 live</span>
      </header>

      {/* the card: the marble at the top of the wheel, opened */}
      <section className="hl-card" data-open={full} data-ink={listening ? false : item.ink} aria-live="polite">
        <i className="hl-glow hl-glow-m" />
        <i className="hl-glow hl-glow-c" />
        <div className="hl-card-head">
          <p>
            <b key={listening ? "l" : item.id}>{listening ? "Listening" : item.name}</b>
            <span key={listening ? "ls" : `${item.id}k`}>{listening ? (talk === "sent" ? "Adding a reminder" : "Let go to send") : v.kicker}</span>
          </p>
          <button type="button" className="hl-act" aria-label={item.actLabel} data-on={item.id === "focus" && focus.on} data-away={listening} onClick={act} tabIndex={full && !listening ? 0 : -1}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d={item.id === "focus" && focus.on ? "M8 6h2.8v12H8zM13.2 6H16v12h-2.8z" : item.act} />
            </svg>
          </button>
        </div>
        <div className="hl-card-body" key={listening ? "listen" : item.id}>
          {listening ? (
            <p className="hl-said">
              {words.slice(0, heard).map((w, i) => (
                <span key={i}>{w} </span>
              ))}
              <i className="hl-caret" />
            </p>
          ) : v.body ? (
            <>
              <p className="hl-note">{v.body}</p>
              <p className="hl-meta">{v.meta}</p>
            </>
          ) : (
            <>
              <Dots text={v.big} pitch={8} label={v.big} lit={open} />
              <div className="hl-rule" style={{ "--hl-x": `${clamp(v.p, 0, 1) * 100}%` } as CSSProperties}>
                <i />
              </div>
              <p className="hl-title" key={v.title}>
                {v.title}
              </p>
              <p className="hl-meta">{v.meta}</p>
            </>
          )}
        </div>
      </section>
      <i className="hl-stem" data-open={full} aria-hidden />

      {/* the wheel */}
      <div className="hl-wheel" role="group" tabIndex={0} aria-label={`Your day, ${N} parts. ${item.name} is open`} onPointerDown={wheelDown} onPointerMove={wheelMove} onPointerUp={wheelUp} onPointerCancel={wheelUp} onKeyDown={wheelKey}>
        <svg className="hl-ring" viewBox="-130 -130 260 260" aria-hidden>
          <g ref={ticks}>
            {Array.from({ length: 120 }, (_, i) => {
              const a = (i / 120) * TAU, bigTick = i % 15 === 0;
              return <line key={i} x1={Math.sin(a) * 100} y1={-Math.cos(a) * 100} x2={Math.sin(a) * (bigTick ? 112 : 106)} y2={-Math.cos(a) * (bigTick ? 112 : 106)} data-big={bigTick} />;
            })}
          </g>
        </svg>
        <div ref={big} className="hl-big">
          <i className="hl-glow hl-glow-m" />
          <i className="hl-glow hl-glow-c" />
          <canvas ref={iris} aria-hidden />
        </div>
        {ITEMS.map((it, i) => (
          <button
            key={it.id}
            ref={(el) => {
              orbs.current[i] = el;
            }}
            type="button"
            className="hl-orb"
            data-top={i === sel && open}
            data-ink={it.ink}
            aria-label={`${it.name}${count[it.id] ? `, ${count[it.id]}` : ""}`}
            aria-current={i === sel}
            style={{ transform: `translate(${(Math.sin((i * NOTCH * Math.PI) / 180) * R).toFixed(2)}px, ${(-Math.cos((i * NOTCH * Math.PI) / 180) * R).toFixed(2)}px) scale(${i === 0 ? "1.170" : "1.000"})`, opacity: i === N / 2 ? 0 : 1, "--hl-oc": it.c, "--hl-om": it.m, "--hl-oe": it.e, "--hl-spin": `${13 + ((i * 5) % 9)}s` } as CSSProperties}
            onClick={(e) => {
              if (e.detail === 0) bring(i);
            }}
          >
            <i className="hl-orb-in" />
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d={it.icon} />
            </svg>
            {count[it.id] ? (
              <b className="hl-count" key={count[it.id]}>
                {count[it.id]}
              </b>
            ) : null}
          </button>
        ))}
      </div>

      <svg className="hl-grain" aria-hidden>
        <filter id={`${uid}g`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${uid}g)`} />
      </svg>

      <nav className="hl-bar" aria-label="Controls">
        <button type="button" className="hl-glass hl-round" aria-label="Type instead" onClick={() => play({ f: 1500, d: 0.016, g: 0.03, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <rect x="3.5" y="6.5" width="17" height="11" rx="3" />
            <path d="M7.2 10.2h.01M10.4 10.2h.01M13.6 10.2h.01M16.8 10.2h.01M8.5 13.8h7" />
          </svg>
        </button>
        <button
          type="button"
          className="hl-pill"
          aria-label="Hold to speak"
          aria-pressed={talk === "on"}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            live.current.px = e.clientX;
            live.current.py = e.clientY;
            speakStart();
          }}
          onPointerMove={speakMove}
          onPointerUp={speakEnd}
          onPointerCancel={speakEnd}
          onBlur={speakEnd}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              speakStart();
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") {
              e.preventDefault();
              speakEnd();
            }
          }}
        >
          <svg viewBox="0 0 20 20" aria-hidden>
            <rect x="7" y="2.5" width="6" height="10" rx="3" />
            <path d="M4.2 9.6a5.8 5.8 0 0 0 11.6 0M10 15.4v2.4" />
          </svg>
          <canvas ref={meter} aria-hidden />
        </button>
        <button type="button" className="hl-glass hl-round" aria-label="Next part of the day" onClick={() => { bring(mod(sel + 1, N)); play({ f: 620, d: 0.03, g: 0.035 }); }}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5.5 12a6.5 6.5 0 0 1 11.3-4.4M18.5 12a6.5 6.5 0 0 1-11.3 4.4M17 4v4h-4M7 20v-4h4" />
          </svg>
        </button>
      </nav>
      <div className="hl-home" aria-hidden />
    </div>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; noise?: boolean; at?: number };
// Tiny synthesized sounds. Silent until the first gesture and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[], gesture = true) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = s.f;
          bp.Q.value = 1.2;
          src.connect(bp).connect(g);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(g);
          o.start(t0);
          o.stop(t0 + d + 0.01);
        }
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="hl-status" aria-hidden>
      <span className="hl-time">9:41</span>
      <span className="hl-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Figtree:wght@400..7&display=swap');

.hl-root {
  --hl-ink: #0d0e12;
  --hl-ink2: rgba(13,14,18,.58);
  --hl-ground: #f4f4f6;
  --hl-spring: cubic-bezier(.3,1.45,.5,1);
  position: relative; overflow: hidden; isolation: isolate; width: 393px; height: 852px;
  background: radial-gradient(circle 300px at 50% ${CY}px, #ffffff 0, #f7f7f9 55%, var(--hl-ground) 100%);
  color: var(--hl-ink);
  font-family: "Figtree", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.hl-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.hl-root button:focus-visible, .hl-wheel:focus-visible { outline: 2px solid var(--hl-tone); outline-offset: 3px; }
.hl-root p { margin: 0; }

.hl-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.hl-time { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.hl-sys { display: flex; gap: 6px; align-items: center; }
.hl-sys svg { fill: currentColor; display: block; }
.hl-grain { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 6; opacity: .5; mix-blend-mode: overlay; pointer-events: none; }

.hl-head { position: absolute; z-index: 3; top: 60px; left: 26px; right: 26px; display: flex; justify-content: space-between; align-items: baseline; }
.hl-head b { font-size: 19px; font-weight: 700; letter-spacing: -.03em; }
.hl-head span { font-size: 13.5px; font-weight: 500; color: var(--hl-ink2); font-variant-numeric: tabular-nums; }

/* an aura: two soft lights over the marble's own edge colour */
.hl-glow { position: absolute; z-index: -1; border-radius: 50%; background: radial-gradient(circle closest-side, currentColor 0, currentColor 18%, transparent 100%); filter: blur(14px); pointer-events: none; transition: color .55s linear; }
.hl-glow-c { color: var(--hl-c); }
.hl-glow-m { color: var(--hl-m); }

/* the card */
.hl-card { position: absolute; z-index: 4; left: 24px; right: 24px; bottom: 512px; height: 82px; border-radius: 41px; overflow: hidden; isolation: isolate; color: #fff;
  background: var(--hl-e); transition: height .62s var(--hl-spring), border-radius .5s ease, background-color .55s linear, color .3s linear, transform .5s var(--hl-spring);
  transform: scale(.94); transform-origin: 50% 100%;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1.5px 0 rgba(255,255,255,.4), 0 2px 3px rgba(13,14,18,.06), 0 30px 46px -26px rgba(13,14,30,.6); }
.hl-card[data-open="true"] { height: 250px; border-radius: 40px; transform: none; }
.hl-card[data-ink="true"] { color: var(--hl-ink); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8), inset 0 1.5px 0 #fff, 0 2px 3px rgba(13,14,18,.04), 0 30px 46px -28px rgba(13,14,30,.4); }
.hl-card .hl-glow-m { left: -90px; bottom: -150px; width: 420px; height: 400px; animation: hl-drift 12s ease-in-out infinite alternate; }
.hl-card .hl-glow-c { right: -70px; top: -90px; width: 300px; height: 300px; animation: hl-drift 9s ease-in-out infinite alternate-reverse; }
@keyframes hl-drift { from { translate: -14px -8px; scale: .96; } to { translate: 18px 12px; scale: 1.06; } }
.hl-card-head { position: absolute; left: 24px; right: 18px; top: 18px; height: 46px; display: flex; align-items: center; justify-content: space-between; }
.hl-card-head p { display: flex; flex-direction: column; gap: 1px; }
.hl-card-head b { font-size: 19px; line-height: 23px; font-weight: 700; letter-spacing: -.025em; animation: hl-in .4s var(--hl-spring) both; }
.hl-card-head span { font-size: 13.5px; line-height: 17px; font-weight: 500; opacity: .72; font-variant-numeric: tabular-nums; animation: hl-in .4s var(--hl-spring) .04s both; }
@keyframes hl-in { from { opacity: 0; transform: translateY(7px); filter: blur(3px); } }
.hl-act { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.2); -webkit-backdrop-filter: blur(14px) saturate(1.6); backdrop-filter: blur(14px) saturate(1.6);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.34), inset 0 1.5px 0 rgba(255,255,255,.5); transition: transform .34s var(--hl-spring), background .25s, opacity .2s; }
.hl-card[data-ink="true"] .hl-act { background: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8), inset 0 1.5px 0 #fff, 0 6px 14px -8px rgba(13,14,18,.3); }
.hl-act:active { transform: scale(.86); }
.hl-act[data-away="true"] { transform: scale(.5); opacity: 0; pointer-events: none; }
.hl-act[data-on="true"] { background: #fff; color: var(--hl-ink); }
.hl-act svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.hl-card-body { position: absolute; left: 24px; right: 24px; top: 82px; opacity: 0; transform: translateY(14px); transition: opacity .2s, transform .3s; }
.hl-card[data-open="true"] .hl-card-body { opacity: 1; transform: none; transition: opacity .35s .1s, transform .6s var(--hl-spring) .06s; }

/* dot-matrix: every dot is its own little spring */
.hl-dm { display: flex; gap: var(--hl-p); }
.hl-g { display: grid; grid-auto-rows: var(--hl-p); }
.hl-g i { position: relative; display: block; width: var(--hl-p); height: var(--hl-p); }
.hl-g i::after { content: ""; position: absolute; inset: 14%; border-radius: 50%; background: currentColor; opacity: .16; transform: scale(.5); transition: transform .4s var(--hl-spring) var(--hl-d), opacity .18s linear var(--hl-d); }
.hl-g i[data-on="true"]::after { opacity: 1; transform: none; }

.hl-rule { position: relative; height: 8px; margin-top: 13px; }
.hl-rule::before { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(90deg, currentColor 0 .8px, transparent .8px calc((100% - .8px) / 44)) 0 100% / 100% 5px no-repeat; opacity: .5; }
.hl-rule i { position: absolute; left: var(--hl-x); top: -4px; width: 0; height: 0; transition: left .6s var(--hl-spring); }
.hl-rule i::after { content: ""; position: absolute; left: -1px; top: 0; width: 2px; height: 12px; border-radius: 1px; background: currentColor; }
.hl-rule i::before { content: ""; position: absolute; left: -3.5px; top: -5px; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.hl-title { margin-top: 13px; font-size: 19px; line-height: 24px; font-weight: 600; letter-spacing: -.022em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: hl-in .4s var(--hl-spring) both; }
.hl-meta { margin-top: 2px; font-size: 13.5px; line-height: 18px; font-weight: 500; opacity: .72; font-variant-numeric: tabular-nums; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hl-note { font-size: 22px; line-height: 28px; font-weight: 600; letter-spacing: -.025em; text-wrap: pretty; min-height: 112px; }
.hl-said { font-size: 25px; line-height: 31px; font-weight: 600; letter-spacing: -.028em; text-wrap: pretty; }
.hl-said span { animation: hl-word .3s ease both; }
@keyframes hl-word { from { opacity: 0; filter: blur(5px); } }
.hl-caret { display: inline-block; width: 3px; height: .82em; margin-left: 1px; border-radius: 2px; background: currentColor; vertical-align: -.06em; animation: hl-blink .9s steps(1) infinite; }
@keyframes hl-blink { 50% { opacity: 0; } }

.hl-stem { position: absolute; z-index: 3; left: 195.5px; top: 344px; width: 2px; height: 0; border-radius: 1px; background: var(--hl-ink); opacity: 0; transition: height .4s var(--hl-spring), opacity .2s; }
.hl-stem[data-open="true"] { height: 11px; opacity: .7; }

/* the wheel */
.hl-wheel { position: absolute; z-index: 2; left: 0; top: 362px; width: 393px; height: 392px; touch-action: none; cursor: grab; border-radius: 24px; }
.hl-wheel:active { cursor: grabbing; }
.hl-ring { position: absolute; left: ${CX - 130}px; top: ${CY - 362 - 130}px; width: 260px; height: 260px; overflow: visible; pointer-events: none; }
.hl-ring g { transform-origin: 0 0; will-change: transform; }
.hl-ring line { stroke: var(--hl-ink); stroke-width: .8; stroke-opacity: .26; stroke-linecap: round; }
.hl-ring line[data-big="true"] { stroke-width: 1.2; stroke-opacity: .8; }

.hl-orb { position: absolute; left: ${CX - 37}px; top: ${CY - 362 - 37}px; width: 74px; height: 74px; border-radius: 50%; display: grid; place-items: center; color: #fff; isolation: isolate; will-change: transform; pointer-events: none;
  background: var(--hl-oe);
  box-shadow: 0 0 0 .5px rgba(13,14,18,.1), 0 16px 26px -12px color-mix(in srgb, var(--hl-om) 70%, #0d0e12), 0 3px 6px -2px rgba(13,14,18,.18); }
.hl-orb[data-ink="true"] { color: var(--hl-ink); }
.hl-orb-in { position: absolute; inset: 0; border-radius: 50%; overflow: hidden; z-index: -1; }
.hl-orb-in::before { content: ""; position: absolute; inset: -18%; border-radius: 50%; filter: blur(7px);
  background: radial-gradient(circle at 34% 30%, var(--hl-oc) 0 16%, transparent 52%), radial-gradient(circle at 66% 70%, var(--hl-om) 0 22%, transparent 66%);
  animation: hl-spin var(--hl-spin, 14s) linear infinite; }
.hl-orb-in::after { content: ""; position: absolute; inset: 0; border-radius: 50%;
  background: radial-gradient(ellipse 60% 38% at 50% 9%, rgba(255,255,255,.75), rgba(255,255,255,0) 70%);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.38), inset 0 -9px 14px -6px rgba(255,255,255,.3), inset 0 9px 12px -8px rgba(255,255,255,.7); }
@keyframes hl-spin { to { rotate: 360deg; } }
.hl-orb svg { width: 25px; height: 25px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; filter: drop-shadow(0 1px 2px rgba(13,14,18,.18)); }
.hl-orb::after { content: ""; position: absolute; inset: -6px; border-radius: 50%; box-shadow: inset 0 0 0 1.2px var(--hl-ink); opacity: 0; transform: scale(.86); transition: opacity .25s, transform .45s var(--hl-spring); }
.hl-orb[data-top="true"]::after { opacity: .85; transform: none; }
.hl-count { position: absolute; right: -3px; top: -3px; min-width: 21px; height: 21px; padding: 0 6px; border-radius: 11px; background: var(--hl-ink); color: #fff; font-size: 12px; font-weight: 700; line-height: 21px; text-align: center; font-variant-numeric: tabular-nums; box-shadow: 0 0 0 2px #f7f7f9; animation: hl-pop .5s var(--hl-spring); }
@keyframes hl-pop { from { transform: scale(.4); } }

/* the big marble in the middle: the assistant itself */
.hl-big { --hl-level: 0; position: absolute; left: ${CX - 74}px; top: ${CY - 362 - 74}px; width: 148px; height: 148px; border-radius: 50%; overflow: hidden; isolation: isolate; pointer-events: none;
  background: #fbfbfd; scale: calc(1 + var(--hl-level) * .1);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.9), inset 0 12px 18px -10px #fff, inset 0 -16px 26px -14px rgba(13,14,18,.2), 0 0 0 .5px rgba(13,14,18,.1), 0 30px 44px -22px color-mix(in srgb, var(--hl-c) 60%, #0d0e12), 0 6px 12px -6px rgba(13,14,18,.2); }
.hl-big .hl-glow-m { left: -30px; top: 30px; width: 190px; height: 190px; opacity: .9; animation: hl-orbit 16s linear infinite; transform-origin: 104px 44px; }
.hl-big .hl-glow-c { left: 34px; top: -34px; width: 150px; height: 150px; animation: hl-orbit 11s linear infinite reverse; transform-origin: 40px 108px; }
@keyframes hl-orbit { to { rotate: 360deg; } }
.hl-big canvas { position: absolute; inset: 0; width: 148px; height: 148px; }
.hl-big::after { content: ""; position: absolute; inset: 0; border-radius: 50%; background: radial-gradient(ellipse 56% 34% at 50% 8%, rgba(255,255,255,.9), rgba(255,255,255,0) 72%); }

/* bottom: two round panes of glass and the pill you hold */
.hl-bar { position: absolute; z-index: 7; left: 24px; right: 24px; bottom: 44px; height: 54px; display: flex; align-items: center; justify-content: space-between; pointer-events: none; }
.hl-bar button { pointer-events: auto; }
.hl-glass { background: linear-gradient(180deg, rgba(255,255,255,.8), rgba(255,255,255,.42)); -webkit-backdrop-filter: blur(20px) saturate(1.8); backdrop-filter: blur(20px) saturate(1.8);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 .5px rgba(13,14,18,.08), 0 12px 26px -12px rgba(14,18,40,.34), 0 1px 2px rgba(14,18,40,.05); }
.hl-round { width: 54px; height: 54px; border-radius: 50%; display: grid; place-items: center; transition: transform .32s var(--hl-spring); }
.hl-round:active { transform: scale(.9); }
.hl-round svg { width: 23px; height: 23px; fill: none; stroke: var(--hl-ink); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.hl-pill { height: 54px; width: 172px; border-radius: 27px; background: var(--hl-tone); color: var(--hl-on-tone); display: flex; align-items: center; justify-content: center; gap: 12px; touch-action: none;
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.36), inset 0 -10px 16px -10px rgba(13,14,18,.3), 0 16px 28px -12px var(--hl-tone), 0 0 0 0 color-mix(in srgb, var(--hl-tone) 22%, transparent);
  transition: transform .4s var(--hl-spring), width .5s var(--hl-spring), box-shadow .4s; }
.hl-pill:active { transform: scale(.97); }
.hl-root[data-talk="on"] .hl-pill { width: 196px; transform: scale(1.05); box-shadow: inset 0 1.5px 0 rgba(255,255,255,.36), inset 0 -10px 16px -10px rgba(13,14,18,.3), 0 16px 28px -12px var(--hl-tone), 0 0 0 9px color-mix(in srgb, var(--hl-tone) 22%, transparent); }
.hl-pill svg { width: 21px; height: 21px; fill: currentColor; flex: none; }
.hl-pill svg path { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.hl-pill canvas { width: 96px; height: 30px; display: block; }
.hl-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--hl-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .hl-glow, .hl-orb-in::before, .hl-card-head b, .hl-card-head span, .hl-title, .hl-said span, .hl-caret, .hl-count { animation: none; }
  .hl-card, .hl-card-body, .hl-g i::after, .hl-rule i, .hl-pill, .hl-stem { transition-duration: .01s; transition-delay: 0s; }
}
`;
