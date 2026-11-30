"use client";
// Construct Design · pitch. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pitch

/**
 * PITCH · website hero
 *
 * A sales-call coach for founders who sell their own product. The scene is a
 * dark office at night, out of focus, and the call you are on runs through it
 * as one line of light: the buyer's mood, rising and falling, with the live
 * transcript written along it. The line stands in space like a wall of light:
 * "now" is next to you on the right, and everything already said runs away
 * into the dark on the left, mirrored on the floor. The room is lit by the
 * call: when the buyer cools, the line goes grey and the room dims; when she
 * leans in, the line burns pink and the whole room warms.
 *
 * The moments that matter (the price objection, the champion, the next step)
 * are flagged on the line as they happen, a soft tick sounds, and the coach
 * card under the buyer's video changes what it whispers. Drag the line to
 * scrub the call (or focus it and use the arrow keys); press a moment to jump
 * to it. The pointer turns the wall a degree or two.
 *
 * One file, React only. Instrument Sans from Google Fonts (in the CSS).
 *
 *   <Pitch />
 *   <Pitch glow="#ffb020" speed={120} cta="Start free" />
 *
 * Props
 *   buyer    the buyer's video still            "/design/websites/pitch/buyer.webp"
 *   room     the out-of-focus room behind       "/design/websites/pitch/room.webp"
 *   brand    the wordmark                       "Pitch"
 *   glow     the colour of a warm buyer         "#ff4f9a"
 *   speed    how fast the call runs (px/s)      88
 *   cta      the main button                    "Coach my next call"
 *   sound    a soft tick as each moment lands (after a gesture, honours the gallery mute)  true
 *   onCta    called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries recompose it for a phone. The loop pauses off
 * screen. Reduced motion: the call is shown paused on its best moment; the
 * moment buttons and the arrow keys still move it.
 */

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";

type Props = {
  buyer?: string;
  room?: string;
  brand?: string;
  glow?: string;
  speed?: number;
  cta?: string;
  sound?: boolean;
  onCta?: () => void;
};

type Seg = { who: "you" | "buyer"; text: string; mood: number; moment?: string; whisper?: string };

// A real-sounding founder-led sales call; mood is the buyer's, from −1 to 1.
const CALL: Seg[] = [
  { who: "you", text: "Thanks for making time, Marta. How is dispatch since the new depot opened?", mood: 0.12 },
  { who: "buyer", text: "Busier than we planned. My planners rebuild every route by hand each morning.", mood: 0.24 },
  { who: "you", text: "Routewise rebuilds them in about four minutes, and again when a truck runs late.", mood: 0.34 },
  {
    who: "buyer",
    text: "It sounds good, but you are almost double what we pay now.",
    mood: -0.66,
    moment: "Price objection",
    whisper: "She's comparing on price. Don't discount. Anchor on the hours her planners get back.",
  },
  { who: "you", text: "Fair. Your three planners each lose about three hours a week to this.", mood: -0.2 },
  {
    who: "buyer",
    text: "Three hours each… that would finally free my team for the carrier reviews.",
    mood: 0.54,
    moment: "Champion: “my team”",
    whisper: "She owns the problem now. Ask for a pilot with a date on it.",
  },
  { who: "you", text: "Want to run it on your Tuesday routes as a two-week pilot?", mood: 0.6 },
  {
    who: "buyer",
    text: "Yes. Send me the pilot plan and loop in Jonas from finance.",
    mood: 0.92,
    moment: "Next step: pilot",
    whisper: "Send the plan today and add Jonas. I've moved the deal to Pilot in HubSpot.",
  },
];
const OPENING = "Let her talk. She hasn't named the problem yet.";

const PXS = 88; // px of line per second of call
const T0 = 12 * 60 + 52; // the call clock at the first sentence
const PAD = 700; // line before the first sentence
const TAIL = 900; // line after the last
const GAP = 96; // between sentences
const STEP = 60; // sampling of the mood line
const MIRROR = 0.36; // how tall the floor reflection is

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s) % 60).padStart(2, "0")}`;
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const hex = (c: string): [number, number, number] => {
  const m = /^#?([0-9a-f]{6})$/i.exec(c.trim());
  const n = m ? parseInt(m[1], 16) : 0xff4f9a;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

function useTick(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  useEffect(() => {
    const arm = () => {
      armed.current = true;
    };
    window.addEventListener("pointerdown", arm);
    window.addEventListener("keydown", arm);
    return () => {
      window.removeEventListener("pointerdown", arm);
      window.removeEventListener("keydown", arm);
      void ctx.current?.close().catch(() => {});
    };
  }, []);
  return useCallback(
    (kind: "up" | "down" | "click" | "scrub") => {
      if (!enabled || !armed.current) return;
      if (document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!ctx.current) ctx.current = new AC();
        const ac = ctx.current;
        if (ac.state === "suspended") void ac.resume();
        const t = ac.currentTime;
        const o = ac.createOscillator();
        const g = ac.createGain();
        o.type = kind === "click" ? "triangle" : "sine";
        const [f0, f1, peak, d] =
          kind === "up" ? [880, 1320, 0.045, 0.055] : kind === "down" ? [620, 480, 0.045, 0.055] : kind === "click" ? [520, 400, 0.04, 0.03] : [1900, 1700, 0.012, 0.014];
        o.frequency.setValueAtTime(f0, t);
        o.frequency.exponentialRampToValueAtTime(f1, t + d);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(g).connect(ac.destination);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* no audio here */
      }
    },
    [enabled],
  );
}

// A smooth line through the points (Catmull–Rom as cubic Béziers).
function smooth(pts: [number, number][]) {
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    d += `C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

// A small seeded random, so the lights in the room are the same on every visit.
function seeded(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Orb = { x: number; y: number; r: number; a: number; v: number; ph: number };

export default function Pitch({
  buyer = "/design/websites/pitch/buyer.webp",
  room = "/design/websites/pitch/room.webp",
  brand = "Pitch",
  glow = "#ff4f9a",
  speed = 88,
  cta = "Coach my next call",
  sound = true,
  onCta,
}: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<SVGSVGElement>(null);
  const read = useRef<HTMLElement>(null);
  const far = useRef<HTMLCanvasElement>(null);
  const near = useRef<HTMLCanvasElement>(null);
  const call = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ w: 1440, h: 900 });
  const phone = size.w < 700;
  const FONT = phone ? 19 : 24;
  const [widths, setWidths] = useState<{ font: number; seg: number[]; lab: number[] }>(() => ({
    font: 24,
    seg: CALL.map((s) => s.text.length * 24 * 0.5 + 70),
    lab: CALL.map((s) => (s.moment ?? "").length * 8.4),
  }));
  const [seen, setSeen] = useState(2); // how many moments the call has passed
  const [seg, setSeg] = useState(5); // the sentence at "now"
  const [talking, setTalking] = useState(true);
  const [sec, setSec] = useState(T0 + 44);
  const [grab, setGrab] = useState(false);
  const off = useRef<number | null>(null); // where "now" is along the call, in px
  const held = useRef(false);
  const jumpTo = useRef<{ from: number; to: number; t0: number } | null>(null);
  const drag = useRef<{ x: number; k: number } | null>(null);
  const place = useRef<() => void>(() => {});
  const tick = useTick(sound);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setSize({ w: Math.round(e.contentRect.width), h: Math.round(e.contentRect.height) }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Measure the transcript in the real face once it has loaded, so the mood lines up with the words.
  useEffect(() => {
    let live = true;
    const measure = () => {
      const c = document.createElement("canvas").getContext("2d");
      if (!c || !live) return;
      const segW = CALL.map((s) => {
        c.font = `${s.who === "buyer" ? 600 : 500} ${FONT}px "Instrument Sans", sans-serif`;
        const body = c.measureText(`  ${s.text}`).width;
        c.font = `700 12px "Instrument Sans", sans-serif`;
        const tag = s.who === "buyer" ? "MARTA" : "YOU";
        return body + c.measureText(tag).width + tag.length * 1.2;
      });
      c.font = `600 15px "Instrument Sans", sans-serif`;
      setWidths({ font: FONT, seg: segW, lab: CALL.map((s) => (s.moment ? c.measureText(s.moment).width : 0)) });
    };
    if (document.fonts?.ready) void document.fonts.ready.then(measure);
    else measure();
    return () => {
      live = false;
    };
  }, [FONT]);

  // The stage: where "now" stands, where the line runs, where the floor is.
  const nowX = phone ? Math.round(size.w * 0.78) : size.w - 190;
  const base = Math.round(size.h * (phone ? 0.735 : 0.7));
  const amp = Math.round(size.h * (phone ? 0.07 : 0.096));
  const clipTop = base - Math.round(amp * 2.1);
  const baseL = base - clipTop;
  const floorL = baseL + Math.round(amp * 1.75);
  const clipH = floorL + Math.round(amp * 1.3);
  const hot = useMemo(() => hex(glow), [glow]);
  // How much of the past the wall must hold to reach the left edge, given its perspective (mirrors the CSS: 1500px / 27°, phone 900px / 26°).
  const LEN = useMemo(() => {
    const [P, deg] = phone ? [900, 26] : [1500, 27];
    const a = (deg * Math.PI) / 180;
    const reach = P * Math.cos(a) - nowX * Math.sin(a);
    return Math.round(clamp(reach > 60 ? ((nowX * P) / reach) * 1.1 : 5200, 500, 5200));
  }, [phone, nowX]);

  const geo = useMemo(() => {
    const k = FONT / widths.font;
    const w = widths.seg.map((x) => x * k);
    const starts: number[] = [];
    let u = 0;
    for (const x of w) {
      starts.push(u);
      u += x + GAP;
    }
    const end = u - GAP;
    // The buyer's mood between the sentences, plus the small swings inside each one.
    const keys: [number, number][] = [
      [-PAD, 0.14],
      [-180, 0.06],
    ];
    CALL.forEach((sg, i) => keys.push([starts[i] + w[i] * 0.55, sg.mood]));
    keys.push([end + 320, 0.84], [end + TAIL, 0.84]);
    const moodAt = (q: number) => {
      let m = keys[keys.length - 1][1];
      for (let i = 0; i < keys.length - 1; i++) {
        const [x1, m1] = keys[i];
        const [x2, m2] = keys[i + 1];
        if (q <= x2) {
          const t = clamp((q - x1) / (x2 - x1), 0, 1);
          m = m1 + (m2 - m1) * t * t * (3 - 2 * t);
          break;
        }
      }
      return m + Math.sin(q / 83) * 0.07 + Math.sin(q / 37 + 1.3) * 0.035;
    };
    const total = PAD + end + TAIL;
    const n = Math.ceil(total / STEP);
    const pts: [number, number][] = [];
    const arc: number[] = [0];
    for (let i = 0; i <= n; i++) {
      const q = -PAD + i * STEP;
      pts.push([q + PAD, baseL - moodAt(q) * amp]);
      if (i) arc.push(arc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    const where = (q: number): [number, number] => {
      const f = (q + PAD) / STEP;
      const i = clamp(Math.floor(f), 0, n - 1);
      return [i, clamp(f - i, 0, 1)];
    };
    const yAt = (q: number) => {
      const [i, t] = where(q);
      return pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t;
    };
    const arcAt = (q: number) => {
      const [i, t] = where(q);
      return arc[i] + (arc[i + 1] - arc[i]) * t;
    };
    const marks = CALL.flatMap((sg, i) => {
      if (!sg.moment) return [];
      const q = starts[i] + w[i] * 0.55;
      return [{ i, u: q, x: q + PAD, y: yAt(q), label: sg.moment, lw: widths.lab[i] * (phone ? 13 / 15 : 1), up: sg.mood > 0, whisper: sg.whisper ?? "", time: clock(T0 + q / PXS) }];
    });
    // The line's colour along the call: grey and dim when she is cold, the glow colour when she is in.
    const stops: { o: number; c: string; a: number; w: number }[] = [];
    for (let x = 0; x <= total; x += 120) {
      const m = clamp((moodAt(x - PAD) + 1) / 2, 0, 1);
      const t = m * m * (3 - 2 * m);
      const c = [0, 1, 2].map((j) => Math.round(150 + (hot[j] - 150) * t));
      stops.push({ o: x / total, c: `rgb(${c[0]} ${c[1]} ${c[2]})`, a: 0.34 + 0.66 * t, w: clamp((m - 0.5) * 2.4, 0, 1) });
    }
    // The clock on the floor: a tick every two seconds, a time every ten.
    let minor = "";
    let major = "";
    let wall = "";
    const times: { x: number; t: string }[] = [];
    for (let s = Math.ceil(-PAD / PXS / 2) * 2; s * PXS < end + TAIL; s += 2) {
      const x = (PAD + s * PXS).toFixed(1);
      if (s % 10 === 0) {
        major += `M${x} ${floorL - 12}V${floorL}`;
        wall += `M${x} ${Math.round(baseL - amp * 1.7)}V${floorL - 16}`;
        times.push({ x: PAD + s * PXS, t: clock(T0 + s) });
      } else minor += `M${x} ${floorL - 5}V${floorL}`;
    }
    const d = smooth(pts);
    return {
      starts,
      w,
      end,
      total,
      d,
      dText: smooth(pts.map(([px, py]) => [px, py - (phone ? 11 : 14)] as [number, number])),
      area: `${d}L${total} ${floorL}L0 ${floorL}Z`,
      yAt,
      arcAt,
      moodAt,
      marks,
      stops,
      minor,
      major,
      wall,
      times,
    };
  }, [widths, FONT, phone, baseL, amp, floorL, hot]);

  // Run the call: the wall of light slides past "now"; the room is lit by the buyer's mood.
  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    const fc = far.current;
    const nc = near.current;
    if (!el || !tr || !fc || !nc) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const marks = geo.marks;
    if (off.current === null) off.current = still ? marks[1].u + 90 : marks[1].u - 250;

    // The lights: soft discs far away, a few huge ones and some dust near the lens.
    const W = Math.max(2, Math.round(size.w / 2));
    const H = Math.max(2, Math.round(size.h / 2));
    for (const cv of [fc, nc]) {
      cv.width = W;
      cv.height = H;
    }
    const fx = fc.getContext("2d");
    const nx = nc.getContext("2d");
    const disc = (rgb: string) => {
      const s = document.createElement("canvas");
      s.width = s.height = 96;
      const c = s.getContext("2d");
      if (c) {
        const g = c.createRadialGradient(48, 48, 0, 48, 48, 48);
        g.addColorStop(0, `rgba(${rgb},.5)`);
        g.addColorStop(0.8, `rgba(${rgb},.58)`);
        g.addColorStop(0.92, `rgba(${rgb},.8)`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        c.fillStyle = g;
        c.fillRect(0, 0, 96, 96);
      }
      return s;
    };
    const hotDisc = disc(hot.join(","));
    const coldDisc = disc("190,186,200");
    const rnd = seeded(7);
    const farOrbs: Orb[] = Array.from({ length: 18 }, () => ({ x: 0.3 + rnd() * 0.74, y: 0.2 + rnd() * 0.62, r: 7 + rnd() * 24, a: 0.05 + rnd() * 0.16, v: 0.002 + rnd() * 0.004, ph: rnd() * 6.3 }));
    const nearOrbs: Orb[] = Array.from({ length: 5 }, () => ({ x: rnd(), y: 0.45 + rnd() * 0.6, r: 80 + rnd() * 110, a: 0.03 + rnd() * 0.04, v: 0.006 + rnd() * 0.006, ph: rnd() * 6.3 }));
    const dust: Orb[] = Array.from({ length: 34 }, () => ({ x: rnd(), y: rnd(), r: 0.5 + rnd() * 1.1, a: 0.12 + rnd() * 0.4, v: 0.004 + rnd() * 0.01, ph: rnd() * 6.3 }));
    const lights = (time: number, m: number, px: number) => {
      if (!fx || !nx) return;
      const lit = 0.3 + 0.7 * m;
      const paint = (c: CanvasRenderingContext2D, o: Orb, shift: number) => {
        const x = ((((o.x + time * o.v + 0.2) % 1.2) + 1.2) % 1.2) - 0.1;
        const cx = x * W - px * shift;
        const cy = (o.y + Math.sin(time * 0.12 + o.ph) * 0.012) * H;
        const r = o.r / 2;
        const a = o.a * lit * (0.75 + 0.25 * Math.sin(time * 0.6 + o.ph));
        c.globalAlpha = a * m;
        c.drawImage(hotDisc, cx - r, cy - r, r * 2, r * 2);
        c.globalAlpha = a * (1 - m) * 0.55;
        c.drawImage(coldDisc, cx - r, cy - r, r * 2, r * 2);
      };
      fx.clearRect(0, 0, W, H);
      fx.globalCompositeOperation = "lighter";
      for (const o of farOrbs) paint(fx, o, 5);
      nx.clearRect(0, 0, W, H);
      nx.globalCompositeOperation = "lighter";
      for (const o of nearOrbs) paint(nx, o, 22);
      nx.globalAlpha = 1;
      for (const o of dust) {
        const x = ((o.x - time * o.v * 0.6) % 1 + 1) % 1;
        const y = ((o.y - time * o.v * 0.25) % 1 + 1) % 1;
        nx.fillStyle = `rgba(255,${Math.round(200 + 40 * (1 - m))},${Math.round(225 + 20 * (1 - m))},${(o.a * lit * (0.6 + 0.4 * Math.sin(time * 0.9 + o.ph))).toFixed(3)})`;
        nx.beginPath();
        nx.arc(x * W - px * 14, y * H, o.r, 0, 6.3);
        nx.fill();
      }
    };

    let m = -1; // the smoothed mood at "now", 0…1
    let lastSeen = -1;
    let lastSeg = -2;
    let lastSec = -1;
    let lastTalk: boolean | null = null;
    let frameNo = 0;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let time = 0;
    const put = () => {
      const q = off.current ?? 0;
      tr.style.transform = `translate3d(${(LEN - PAD - q).toFixed(2)}px,0,0)`;
      el.style.setProperty("--pt-y", `${(clipTop + geo.yAt(q)).toFixed(1)}px`);
      const target = clamp((geo.moodAt(q) + 1) / 2, 0, 1);
      m = m < 0 ? target : m + (target - m) * 0.05;
      el.style.setProperty("--pt-m", m.toFixed(3));
      if (read.current && frameNo % 6 === 0) read.current.textContent = `${Math.round(m * 100)}%`;
      let s = 0;
      for (const k of marks) if (q >= k.u + 16) s++;
      if (s !== lastSeen) {
        if (lastSeen >= 0 && s > lastSeen && !jumpTo.current && !drag.current) tick(marks[s - 1].up ? "up" : "down");
        lastSeen = s;
        setSeen(s);
      }
      let sg = -1;
      for (let i = 0; i < geo.starts.length; i++) if (q >= geo.starts[i]) sg = i;
      if (sg !== lastSeg) {
        lastSeg = sg;
        setSeg(sg);
      }
      const talk = sg >= 0 && q <= geo.starts[sg] + geo.w[sg] && CALL[sg].who === "buyer";
      if (talk !== lastTalk) {
        lastTalk = talk;
        setTalking(talk);
      }
      const sc = Math.floor(T0 + q / PXS);
      if (sc !== lastSec) {
        lastSec = sc;
        setSec(sc);
      }
      frameNo++;
    };
    place.current = () => {
      m = -1;
      put();
      lights(time, Math.max(0, m), px);
    };
    put();
    lights(0, m, 0);
    if (still) return;

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const leave = () => {
      tx = 0;
      ty = 0;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    let raf = 0;
    let last = performance.now();
    let visible = true;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      time += dt;
      let q = off.current ?? 0;
      const j = jumpTo.current;
      if (j) {
        const t = clamp((now - j.t0) / 950, 0, 1);
        q = j.from + (j.to - j.from) * (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
        if (t >= 1) jumpTo.current = null;
      } else if (!held.current) q += dt * speed;
      if (q > geo.end + 560) q = -300; // the call is over: start it again
      off.current = q;
      if (Math.abs(tx - px) + Math.abs(ty - py) > 0.001) {
        px += (tx - px) * 0.06;
        py += (ty - py) * 0.06;
        el.style.setProperty("--pt-px", px.toFixed(4));
        el.style.setProperty("--pt-py", py.toFixed(4));
      }
      put();
      lights(time, m, px);
      if (visible) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [geo, clipTop, speed, tick, hot, size.w, size.h, LEN]);

  // The dotted stem from "now" stops just under the coach card, whatever its height.
  useEffect(() => {
    const el = root.current;
    const box = call.current;
    if (!el || !box) return;
    const set = () => el.style.setProperty("--pt-stem", `${box.offsetTop + box.offsetHeight + 10}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(box);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Jump to a moment: the wall rushes to just before it, so you watch it land.
  const jump = (n: number) => {
    const k = geo.marks[n];
    if (!k) return;
    tick("click");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      off.current = k.u + 90;
      place.current();
      return;
    }
    jumpTo.current = { from: off.current ?? 0, to: k.u - 230, t0: performance.now() };
  };

  // Drag the line to scrub the call.
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.setPointerCapture(e.pointerId);
    const r = el.getBoundingClientRect();
    drag.current = { x: e.clientX, k: r.width / (el.offsetWidth || r.width) };
    jumpTo.current = null;
    held.current = true;
    setGrab(true);
  };
  const moveDrag = (e: RPointerEvent<HTMLDivElement>) => {
    const dg = drag.current;
    if (!dg) return;
    const dx = (e.clientX - dg.x) / dg.k;
    dg.x = e.clientX;
    const before = off.current ?? 0;
    const q = clamp(before - dx * 1.35, -300, geo.end + 400);
    off.current = q;
    if (Math.floor(before / 70) !== Math.floor(q / 70)) tick("scrub");
    place.current();
  };
  const up = () => {
    drag.current = null;
    held.current = false;
    setGrab(false);
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : e.key === "PageDown" ? -4 : e.key === "PageUp" ? 4 : 0;
    if (!step) return;
    e.preventDefault();
    jumpTo.current = null;
    off.current = clamp((off.current ?? 0) + step * 2.5 * PXS, -300, geo.end + 400);
    tick("scrub");
    place.current();
  };

  const whisper = seen > 0 ? geo.marks[seen - 1].whisper : OPENING;
  const ids = { mood: `pt${uid}m`, core: `pt${uid}c`, fall: `pt${uid}f`, text: `pt${uid}t` };
  const flag = phone ? { stem: 30, h: 26, pad: 11, font: 13 } : { stem: 42, h: 30, pad: 13, font: 15 };

  return (
    <div
      ref={root}
      className={`pt-root${grab ? " is-grab" : ""}`}
      style={{ "--pt-hot": glow, "--pt-now": `${nowX}px`, "--pt-base": `${base}px`, "--pt-floor": `${clipTop + floorL}px` } as CSSProperties}
    >
      <style>{css}</style>

      {/* Far plane: the room, out of focus, and its lights. */}
      <img className="pt-room" src={room} alt="" draggable={false} />
      <canvas ref={far} className="pt-lights pt-far" aria-hidden />
      <div className="pt-shade" aria-hidden />
      <div className="pt-pool" aria-hidden />

      {/* The call: a wall of light running away to the left. */}
      <div className="pt-plane" style={{ transformOrigin: `${nowX}px ${base}px` }} aria-hidden>
        <div className="pt-clip" style={{ left: nowX - LEN, width: LEN, top: clipTop, height: clipH }}>
          <svg ref={track} className="pt-track" width={geo.total} height={clipH} viewBox={`0 0 ${geo.total} ${clipH}`}>
            <defs>
              <linearGradient id={ids.mood} gradientUnits="userSpaceOnUse" x1="0" x2={geo.total} y1="0" y2="0">
                {geo.stops.map((s) => (
                  <stop key={s.o} offset={s.o} stopColor={s.c} stopOpacity={s.a} />
                ))}
              </linearGradient>
              <linearGradient id={ids.core} gradientUnits="userSpaceOnUse" x1="0" x2={geo.total} y1="0" y2="0">
                {geo.stops.map((s) => (
                  <stop key={s.o} offset={s.o} stopColor="#fff" stopOpacity={s.w} />
                ))}
              </linearGradient>
              <linearGradient id={ids.fall} gradientUnits="userSpaceOnUse" x1="0" x2="0" y1={baseL - amp * 1.1} y2={floorL}>
                <stop offset="0" stopColor={glow} stopOpacity=".26" />
                <stop offset="1" stopColor={glow} stopOpacity="0" />
              </linearGradient>
              <path id={ids.text} d={geo.dText} />
            </defs>
            <path d={geo.area} fill={`url(#${ids.fall})`} />
            <path className="pt-floor" d={`M0 ${floorL}H${geo.total}`} />
            <path className="pt-wall" d={geo.wall} />
            <path className="pt-minor" d={geo.minor} />
            <path className="pt-major" d={geo.major} />
            {geo.times.map((t) => (
              <text key={t.x} className="pt-time" x={t.x} y={floorL + 22} textAnchor="middle">
                {t.t}
              </text>
            ))}
            <g transform={`matrix(1 0 0 ${-MIRROR} 0 ${floorL * (1 + MIRROR)})`}>
              <path d={geo.d} fill="none" stroke={`url(#${ids.mood})`} strokeWidth="16" opacity=".07" vectorEffect="non-scaling-stroke" />
              <path d={geo.d} fill="none" stroke={`url(#${ids.mood})`} strokeWidth="4" opacity=".24" vectorEffect="non-scaling-stroke" />
            </g>
            {[
              [70, 0.045],
              [48, 0.06],
              [30, 0.1],
              [17, 0.16],
              [9, 0.26],
            ].map(([sw, o]) => (
              <path key={sw} d={geo.d} fill="none" stroke={`url(#${ids.mood})`} strokeWidth={sw} opacity={o} strokeLinecap="round" />
            ))}
            <path d={geo.d} fill="none" stroke={`url(#${ids.mood})`} strokeWidth="3.6" strokeLinecap="round" />
            <path d={geo.d} fill="none" stroke={`url(#${ids.core})`} strokeWidth="1.5" strokeLinecap="round" />
            <text className="pt-words" style={{ fontSize: FONT }}>
              {CALL.map((s, i) => (
                <textPath key={i} href={`#${ids.text}`} startOffset={geo.arcAt(geo.starts[i]).toFixed(1)} className={s.who === "buyer" ? "is-buyer" : "is-you"}>
                  <tspan className="pt-who">{s.who === "buyer" ? "MARTA" : "YOU"}</tspan>
                  {"  "}
                  {s.text}
                </textPath>
              ))}
            </text>
            {geo.marks.map((k, n) => (
              <g key={k.i} transform={`translate(${k.x.toFixed(1)} ${k.y.toFixed(1)})`} className={`pt-mark${k.up ? " is-up" : ""}${n < seen ? " is-on" : ""}`}>
                <line y1={11} y2={flag.stem} />
                <circle r="6" />
                <g className="pt-flag">
                  <rect x={-(k.lw + flag.pad * 2) + 16} y={flag.stem} width={k.lw + flag.pad * 2} height={flag.h} rx={flag.h / 2} />
                  <text x={16 - flag.pad} y={flag.stem + flag.h / 2} dy=".36em" textAnchor="end" style={{ fontSize: flag.font }}>
                    {k.label}
                  </text>
                </g>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* "Now": the point of light the room is lit by. */}
      <div className="pt-glow" aria-hidden />
      <i className="pt-stem" aria-hidden />
      <div className="pt-dot" aria-hidden>
        <i />
      </div>
      <p className="pt-read" aria-hidden>
        <span>Interest</span>
        <b ref={read}>77%</b>
      </p>

      <div
        className="pt-grab"
        role="slider"
        tabIndex={0}
        aria-label="Scrub the call"
        aria-valuemin={T0}
        aria-valuemax={Math.round(T0 + geo.end / PXS)}
        aria-valuenow={sec}
        aria-valuetext={clock(sec)}
        onPointerDown={down}
        onPointerMove={moveDrag}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      />

      <header className="pt-nav">
        <a className="pt-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M2 14c3 0 3-6 6-6s3 9 6 9 3-12 6-12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
          {brand}
        </a>
        <nav className="pt-links" aria-label="Main">
          <a href="#">How it works</a>
          <a href="#">For founders</a>
          <a href="#">Integrations</a>
          <a href="#">Pricing</a>
        </nav>
        <a className="pt-login" href="#">
          Log in
        </a>
      </header>

      <div className="pt-copy">
        <h1 className="pt-title">Know what to say next on every sales&nbsp;call.</h1>
        <p className="pt-sub">
          {brand} sits in on your calls, reads the buyer&rsquo;s mood sentence by sentence and whispers the next move while you&rsquo;re still talking.
          <span className="pt-more"> Built for founders who sell their own product.</span>
        </p>
        <div className="pt-actions">
          <button type="button" className="pt-btn" onClick={() => (tick("click"), onCta?.())}>
            {cta}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="pt-note">Joins Zoom, Google Meet and Teams</span>
        </div>
        <p className="pt-proof">
          <b>38%</b> more second calls booked, across 12,400 founder-led calls.
        </p>
      </div>

      <aside ref={call} className="pt-call" aria-label="Live call">
        <div className="pt-video">
          <img src={buyer} alt="Marta Ruiz, Head of Operations at Tidewater Freight, on the call" draggable={false} />
          <span className="pt-live">
            <i aria-hidden />
            Live {clock(sec)}
          </span>
          <span className="pt-name">
            Marta Ruiz
            <small>Head of Ops, Tidewater Freight</small>
          </span>
          <span className={`pt-level${talking && !grab ? " is-on" : ""}`} aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>
        <p className="pt-whisper" key={whisper} aria-live="polite">
          <span className="pt-whisper-from">
            <i aria-hidden />
            {brand} whispers
          </span>
          {whisper}
        </p>
      </aside>

      <div className="pt-moments" role="group" aria-label="Moments in this call">
        <span className="pt-moments-h">This call</span>
        {geo.marks.map((k, n) => (
          <button key={k.i} type="button" className={k.up ? "is-up" : undefined} data-on={n < seen || undefined} data-now={(seen > 0 && n === seen - 1 && seg <= k.i + 1) || undefined} onClick={() => jump(n)}>
            <span>{k.time}</span>
            {k.label}
          </button>
        ))}
      </div>
      <p className="pt-hint" aria-hidden>
        {grab ? "Scrubbing the call" : "Drag the line to scrub the call"}
      </p>

      {/* Near plane: lights and dust close to the lens. */}
      <canvas ref={near} className="pt-lights pt-near" aria-hidden />
      <div className="pt-grain" aria-hidden />
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&display=swap');

.pt-root {
  --pt-hot: #ff4f9a; --pt-m: .77; --pt-y: 60%; --pt-px: 0; --pt-py: 0;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #0c0408; color: #fff;
  font-family: "Instrument Sans", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* Far plane */
.pt-room {
  position: absolute; z-index: -4; left: -2%; top: -2%; width: 104%; height: 104%; max-width: none; object-fit: cover; object-position: 100% 50%;
  opacity: calc(.3 + var(--pt-m) * .7); filter: saturate(calc(.2 + var(--pt-m) * 1));
  transform: translate3d(calc(var(--pt-px) * -8px), calc(var(--pt-py) * -5px), 0);
}
.pt-lights { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.pt-far { z-index: -3; filter: blur(1.5px); }
.pt-near { z-index: 4; filter: blur(5px); }
.pt-shade {
  position: absolute; inset: 0; z-index: -2; pointer-events: none;
  background:
    radial-gradient(64% 80% at 0% 22%, rgba(12,4,8,.94), rgba(12,4,8,.5) 60%, rgba(12,4,8,0) 100%),
    linear-gradient(180deg, rgba(12,4,8,.62), rgba(12,4,8,0) 22%),
    linear-gradient(0deg, rgba(12,4,8,.7), rgba(12,4,8,0) 26%);
}
/* The light the call throws on the floor. */
.pt-pool {
  position: absolute; z-index: -1; left: calc(var(--pt-now) - 520px); top: calc(var(--pt-floor) - 70px); width: 900px; height: 190px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, var(--pt-hot), transparent); opacity: calc(.04 + var(--pt-m) * .3); filter: blur(18px);
}

/* The wall of light */
.pt-plane {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  transform: perspective(1500px) rotateY(calc(-27deg + var(--pt-px) * 1.6deg)) rotateX(calc(var(--pt-py) * -.8deg));
}
.pt-clip {
  position: absolute; overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.55) 13%, #000 36%, #000 calc(100% - 26px), transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, rgba(0,0,0,.55) 13%, #000 36%, #000 calc(100% - 26px), transparent 100%);
}
.pt-track { position: absolute; left: 0; top: 0; display: block; overflow: visible; will-change: transform; }
.pt-floor { fill: none; stroke: rgba(255,255,255,.16); stroke-width: 1; }
.pt-wall { fill: none; stroke: rgba(255,255,255,.07); stroke-width: 1; }
.pt-minor { fill: none; stroke: rgba(255,255,255,.2); stroke-width: 1; }
.pt-major { fill: none; stroke: rgba(255,255,255,.5); stroke-width: 1.5; }
.pt-time { font-size: 13px; font-weight: 500; fill: rgba(255,255,255,.42); font-variant-numeric: tabular-nums; letter-spacing: .02em; }
.pt-words { letter-spacing: 0; }
.pt-words .is-you { fill: rgba(255,255,255,.56); font-weight: 500; }
.pt-words .is-buyer { fill: #fff; font-weight: 600; }
.pt-who { font-size: 12px; font-weight: 700; letter-spacing: .1em; }
.pt-words .is-buyer .pt-who { fill: var(--pt-hot); }
.pt-mark line { stroke: rgba(255,255,255,.5); stroke-width: 1.5; stroke-dasharray: 2 4; }
.pt-mark circle { fill: #0c0408; stroke: #fff; stroke-width: 2.5; }
.pt-mark rect { fill: rgba(22,9,15,.9); stroke: rgba(255,255,255,.3); stroke-width: 1; }
.pt-mark text { font-weight: 600; fill: #fff; }
.pt-mark.is-up circle { stroke: var(--pt-hot); }
.pt-mark.is-up rect { fill: var(--pt-hot); stroke: none; }
.pt-mark.is-up text { fill: #1c0611; }
.pt-flag { opacity: 0; transform: translateY(-8px) scale(.9); transform-box: fill-box; transform-origin: 100% 0%; transition: opacity .25s, transform .5s cubic-bezier(.3,1.6,.5,1); }
.pt-mark.is-on .pt-flag { opacity: 1; transform: none; }

/* Now */
.pt-glow {
  position: absolute; z-index: 0; left: calc(var(--pt-now) - 330px); top: calc(var(--pt-y) - 330px); width: 660px; height: 660px; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, var(--pt-hot), transparent); opacity: calc(.03 + var(--pt-m) * .33); mix-blend-mode: screen;
}
.pt-stem {
  position: absolute; z-index: 2; left: var(--pt-now); top: var(--pt-stem, 492px); width: 1px; height: max(0px, calc(var(--pt-y) - var(--pt-stem, 492px) - 16px)); pointer-events: none;
  background: repeating-linear-gradient(180deg, rgba(255,255,255,.5) 0 2px, transparent 2px 7px);
}
.pt-dot { position: absolute; z-index: 3; left: var(--pt-now); top: var(--pt-y); width: 0; height: 0; pointer-events: none; }
.pt-dot i {
  position: absolute; left: -7px; top: -7px; width: 14px; height: 14px; border-radius: 50%; background: #fff;
  box-shadow: 0 0 0 5px rgba(255,255,255,.16), 0 0 26px 8px var(--pt-hot), 0 0 70px 20px color-mix(in srgb, var(--pt-hot) 50%, transparent);
}
.pt-dot::after {
  content: ""; position: absolute; left: -18px; top: -18px; width: 36px; height: 36px; border-radius: 50%; border: 1.5px solid rgba(255,255,255,.6);
  animation: pt-ring 1.8s cubic-bezier(.2,.7,.3,1) infinite;
}
@keyframes pt-ring { from { transform: scale(.4); opacity: 1; } to { transform: scale(1.5); opacity: 0; } }
.pt-read {
  position: absolute; z-index: 3; left: calc(var(--pt-now) + 26px); top: calc(var(--pt-y) - 19px); margin: 0; display: grid; gap: 1px; pointer-events: none;
  font-size: 11px; font-weight: 600; letter-spacing: .09em; text-transform: uppercase; color: rgba(255,255,255,.6);
}
.pt-read b { font-size: 19px; font-weight: 600; letter-spacing: -.02em; color: #fff; font-variant-numeric: tabular-nums; }
.pt-grab {
  position: absolute; z-index: 5; left: 0; right: 0; top: calc(var(--pt-base) - 15%); height: 31%; cursor: grab; touch-action: pan-y; outline: none;
}
.is-grab .pt-grab { cursor: grabbing; }
.pt-grab:focus-visible { outline: 1.5px dashed rgba(255,255,255,.5); outline-offset: -6px; border-radius: 14px; }

/* Nav */
.pt-nav { position: absolute; z-index: 6; inset: 24px 40px auto; display: flex; align-items: center; gap: 30px; }
.pt-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-weight: 700; font-size: 21px; letter-spacing: -.03em; }
.pt-brand svg { width: 24px; height: 24px; color: var(--pt-hot); }
.pt-links { display: flex; gap: 28px; margin-left: 26px; font-size: 14.5px; font-weight: 500; }
.pt-links a, .pt-login { color: rgba(255,255,255,.66); text-decoration: none; transition: color .2s; }
.pt-links a:hover, .pt-login:hover { color: #fff; }
.pt-login { margin-left: auto; font-size: 14.5px; font-weight: 500; }
.pt-root a:focus-visible, .pt-root button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 8px; }

/* Copy, top left */
.pt-copy { position: absolute; z-index: 5; left: 40px; top: 13.2%; width: min(740px, 52cqi); }
.pt-title { margin: 0; font-weight: 600; font-size: clamp(36px, 4.4cqi, 70px); line-height: 1.02; letter-spacing: -.04em; text-wrap: balance; animation: pt-in 1s cubic-bezier(.2,.8,.2,1) both; }
.pt-sub { margin: 20px 0 0; max-width: 470px; font-size: 16.5px; line-height: 1.5; color: rgba(255,255,255,.72); text-wrap: pretty; animation: pt-in 1s .08s cubic-bezier(.2,.8,.2,1) both; }
.pt-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 12px 18px; margin-top: 26px; animation: pt-in 1s .16s cubic-bezier(.2,.8,.2,1) both; }
@keyframes pt-in { from { opacity: 0; transform: translateY(14px); } }
.pt-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 48px; padding: 0 20px 0 22px;
  border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-size: 15.5px; font-weight: 600; letter-spacing: -.01em;
  color: #1c0611; background: #fff;
  box-shadow: 0 0 0 1px rgba(255,255,255,.4), 0 14px 34px -12px color-mix(in srgb, var(--pt-hot) 70%, transparent);
  transition: transform .25s cubic-bezier(.3,1.5,.5,1), box-shadow .25s;
}
.pt-btn:hover { box-shadow: 0 0 0 1px rgba(255,255,255,.4), 0 18px 44px -10px var(--pt-hot); }
.pt-btn:active { transform: scale(.96); }
.pt-btn svg { width: 16px; height: 16px; transition: transform .25s; }
.pt-btn:hover svg { transform: translateX(3px); }
.pt-note { font-size: 13.5px; color: rgba(255,255,255,.6); }
.pt-proof { margin: 22px 0 0; font-size: 13.5px; color: rgba(255,255,255,.6); animation: pt-in 1s .24s cubic-bezier(.2,.8,.2,1) both; }
.pt-proof b { color: #fff; font-weight: 600; font-size: 15px; }

/* The buyer's video and the coach */
.pt-call {
  position: absolute; z-index: 5; right: 40px; top: 96px; width: 300px;
  transform: translate3d(calc(var(--pt-px) * -6px), calc(var(--pt-py) * -4px), 0);
  animation: pt-in 1.1s .2s cubic-bezier(.2,.8,.2,1) both;
}
.pt-video {
  position: relative; height: 262px; border-radius: 20px; overflow: hidden; background: #2a0d1d;
  box-shadow: 0 0 0 1px rgba(255,255,255,.12), 0 30px 70px -26px rgba(0,0,0,.9), 0 0 90px -20px color-mix(in srgb, var(--pt-hot) 60%, transparent);
}
.pt-video img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 24%; display: block; }
.pt-video::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.3), rgba(0,0,0,0) 26%, rgba(0,0,0,0) 58%, rgba(0,0,0,.66)); }
.pt-live { position: absolute; z-index: 1; left: 12px; top: 12px; display: inline-flex; align-items: center; gap: 7px; height: 26px; padding: 0 10px; border-radius: 99px; background: rgba(0,0,0,.5); color: #fff; font-size: 12.5px; font-weight: 600; font-variant-numeric: tabular-nums; backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
.pt-live i { width: 7px; height: 7px; border-radius: 50%; background: var(--pt-hot); animation: pt-blink 1.4s ease-in-out infinite; }
@keyframes pt-blink { 50% { opacity: .3; } }
.pt-name { position: absolute; z-index: 1; left: 14px; bottom: 12px; display: grid; color: #fff; font-size: 15px; font-weight: 600; line-height: 1.25; }
.pt-name small { font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.76); }
.pt-level { position: absolute; z-index: 1; right: 14px; bottom: 16px; display: flex; align-items: flex-end; gap: 3px; height: 18px; }
.pt-level i { width: 3px; height: 4px; border-radius: 2px; background: #fff; transition: height .2s; }
.pt-level.is-on i { animation: pt-lvl .7s ease-in-out infinite alternate; }
.pt-level.is-on i:nth-child(2) { animation-delay: -.3s; }
.pt-level.is-on i:nth-child(3) { animation-delay: -.5s; }
.pt-level.is-on i:nth-child(4) { animation-delay: -.15s; }
@keyframes pt-lvl { from { height: 4px; } to { height: 18px; } }
.pt-whisper {
  margin: 12px 0 0; padding: 13px 16px 15px; border-radius: 18px; color: #fff;
  background: rgba(24,9,16,.8); backdrop-filter: blur(18px) saturate(1.3); -webkit-backdrop-filter: blur(18px) saturate(1.3);
  box-shadow: 0 0 0 1px rgba(255,255,255,.12), 0 1px 0 rgba(255,255,255,.1) inset, 0 24px 50px -24px rgba(0,0,0,.9);
  font-size: 15px; font-weight: 500; line-height: 1.38; letter-spacing: -.005em; text-wrap: pretty;
  animation: pt-pop .55s cubic-bezier(.2,.9,.25,1.2) both;
}
@keyframes pt-pop { from { opacity: 0; transform: translateY(10px) scale(.97); } }
.pt-whisper-from { display: flex; align-items: center; gap: 7px; margin-bottom: 6px; font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--pt-hot); }
.pt-whisper-from i { width: 6px; height: 6px; border-radius: 50%; background: currentColor; box-shadow: 0 0 0 3px color-mix(in srgb, var(--pt-hot) 25%, transparent); }

/* The moments of this call */
.pt-moments { position: absolute; z-index: 6; left: 40px; bottom: 26px; display: flex; align-items: center; gap: 8px; }
.pt-moments-h { margin-right: 6px; font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.5); }
.pt-moments button {
  display: inline-flex; align-items: center; gap: 8px; height: 34px; padding: 0 13px 0 11px; border: 0; border-radius: 99px; cursor: pointer;
  font: inherit; font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.62); background: rgba(255,255,255,.06);
  box-shadow: 0 0 0 1px rgba(255,255,255,.09) inset;
  transition: background .2s, color .2s, transform .25s cubic-bezier(.3,1.5,.5,1), box-shadow .2s;
}
.pt-moments button span { font-size: 12px; font-variant-numeric: tabular-nums; color: rgba(255,255,255,.42); }
.pt-moments button:hover { background: rgba(255,255,255,.12); color: #fff; }
.pt-moments button:active { transform: scale(.95); }
.pt-moments button[data-on] { color: #fff; }
.pt-moments button[data-now] { background: rgba(255,255,255,.14); box-shadow: 0 0 0 1px rgba(255,255,255,.34) inset; }
.pt-moments button.is-up[data-now] { box-shadow: 0 0 0 1px var(--pt-hot) inset, 0 0 22px -6px var(--pt-hot); }
.pt-hint { position: absolute; z-index: 6; right: 40px; bottom: 33px; margin: 0; font-size: 13px; font-weight: 500; color: rgba(255,255,255,.5); }
.is-grab .pt-hint { color: #fff; }

.pt-grain {
  position: absolute; inset: 0; z-index: 9; pointer-events: none; opacity: .13; mix-blend-mode: overlay;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

@container (max-width: 1100px) {
  .pt-links { display: none; }
  .pt-copy { width: 54cqi; }
  .pt-call { width: 260px; }
  .pt-video { height: 228px; }
  .pt-hint { display: none; }
}
@container (max-width: 700px) {
  .pt-nav { inset: 16px 16px auto; }
  .pt-room { object-position: 78% 50%; }
  .pt-shade {
    background:
      linear-gradient(180deg, rgba(12,4,8,.9), rgba(12,4,8,.72) 34%, rgba(12,4,8,.2) 58%, rgba(12,4,8,0) 70%),
      linear-gradient(0deg, rgba(12,4,8,.7), rgba(12,4,8,0) 22%);
  }
  .pt-copy { left: 16px; right: 16px; width: auto; top: 74px; }
  .pt-title { font-size: 9.1cqi; }
  .pt-sub { font-size: 15px; line-height: 1.42; margin-top: 12px; }
  .pt-actions { margin-top: 16px; }
  .pt-btn { height: 46px; font-size: 15px; }
  .pt-note, .pt-proof, .pt-more { display: none; }
  .pt-call { left: 16px; right: 16px; top: 41.5%; width: auto; display: flex; gap: 10px; align-items: stretch; transform: none; }
  .pt-video { width: 104px; height: 118px; flex: none; border-radius: 16px; }
  .pt-name, .pt-level { display: none; }
  .pt-live { left: 7px; top: 7px; height: 22px; font-size: 11.5px; padding: 0 8px; gap: 5px; }
  .pt-whisper { flex: 1; margin: 0; font-size: 14px; padding: 11px 13px 12px; border-radius: 16px; }
  .pt-plane { transform: perspective(900px) rotateY(-26deg); }
  .pt-glow { left: calc(var(--pt-now) - 220px); top: calc(var(--pt-y) - 220px); width: 440px; height: 440px; }
  .pt-pool { left: calc(var(--pt-now) - 360px); width: 560px; height: 130px; top: calc(var(--pt-floor) - 50px); }
  .pt-read { left: calc(var(--pt-now) + 18px); top: calc(var(--pt-y) - 10px); }
  .pt-read span { display: none; }
  .pt-read b { font-size: 17px; }
  .pt-time { font-size: 12px; }
  .pt-moments { left: 16px; right: 16px; bottom: 18px; gap: 6px; }
  .pt-moments-h { display: none; }
  .pt-moments button { flex: 1 1 auto; justify-content: center; height: 36px; padding: 0 8px; font-size: 12.5px; white-space: nowrap; }
  .pt-moments button span { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .pt-title, .pt-sub, .pt-actions, .pt-proof, .pt-call, .pt-whisper, .pt-dot::after, .pt-live i, .pt-level.is-on i { animation: none; }
  .pt-flag { transition: none; }
}
`;
