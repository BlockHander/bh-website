"use client";
// Construct Design · wren. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=wren

/**
 * WREN · iPhone app screen (Productivity)
 *
 * An AI assistant seen while it works, not a chat list. The hero is a drop of
 * black ferrofluid drawn on a canvas. It has four bodies and it never cuts
 * between them, it flows:
 *
 *   listening   it bristles into spikes that follow the voice, inside a ring
 *               that is the live waveform. Hold the drop (or the bottom pill)
 *               and you are talking into it: move while you hold and it gets
 *               louder; let go and it sends what it heard.
 *   working     it swirls, three droplets pinch off and orbit, and the steps
 *               of the task tick in under it. Stop freezes it mid-step;
 *               hold to talk redirects it with a follow-up.
 *   speaking    it swells on every word and throws rings; the answer streams
 *               in word by word.
 *   done        it tightens into a perfect disc with a tick, and the answer
 *               settles into a card. Keep sends the card flying into the tray
 *               (the count goes up); Undo drops it.
 *
 * Left alone it plays four requests in a loop; on the idle screen three
 * suggestions start one each. One file, React only; Mona
 * Sans from Google Fonts.
 *
 *   <Wren />
 *   <Wren accent="#00b86b" pace={1.3} />
 *
 * Props
 *   accent   the live colour (waveform ring, bounce light, active step)   "#1f5bff"
 *   pace     how fast it works and speaks (1 = normal)                    1
 *   sound    blips on listen/send, a tick per step, a chime when done     true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the drop or the pill, hold Space to talk, Enter on Stop,
 * Keep, Undo and the suggestions. Reduced motion: the drop holds one still shape per state and
 * the text appears without the stream.
 * The loop restarts by itself (see the "idle" and "done" timers) so a gallery
 * visitor always finds it alive: remove those two timers in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  pace?: number;
  sound?: boolean;
};

type Phase = "idle" | "listening" | "working" | "speaking" | "done" | "stopped";
type Script = {
  ask: string;
  steps: { text: string; ms: number }[];
  answer: string;
  card: { kicker: string; big: string; title: string; meta: string };
};

const SCRIPTS: Script[] = [
  {
    ask: "Move Thursday's supplier call to Friday morning and tell Dario why.",
    steps: [
      { text: "Found it: Thu 19 Nov, 15:00 with Dario", ms: 700 },
      { text: "Friday is free for both until 11:00", ms: 1100 },
      { text: "Moved the call to Fri 20 Nov, 09:30", ms: 900 },
      { text: "Wrote Dario a two-line note", ms: 1200 },
    ],
    answer: "Done. You and Dario now meet Friday at 09:30. I told him the samples land Thursday night, so you'd rather talk with them on the table.",
    card: { kicker: "FRI", big: "20", title: "Supplier call, moved", meta: "09:30 to 10:00 · Dario Conti · note sent" },
  },
  {
    ask: "Actually make it ten, he's on a train before that.",
    steps: [
      { text: "Dario's train gets in at 09:48", ms: 800 },
      { text: "Moved the call to 10:00", ms: 700 },
      { text: "Sent him the new time", ms: 900 },
    ],
    answer: "Moved to 10:00. Dario has the new invite, and I kept your line about the samples.",
    card: { kicker: "FRI", big: "20", title: "Supplier call, 10:00", meta: "10:00 to 10:30 · Dario Conti · invite updated" },
  },
  {
    ask: "What did the shop make this week, and is that more than last?",
    steps: [
      { text: "Read 212 orders from the shop", ms: 900 },
      { text: "Added up 12 to 18 Nov: €4,318", ms: 800 },
      { text: "Last week came to €3,742", ms: 700 },
    ],
    answer: "€4,318 this week, up 15% on last. Most of the jump is the linen aprons: 41 sold since Sunday's email.",
    card: { kicker: "WK", big: "47", title: "This week, €4,318", meta: "Up €576 on week 46 · 212 orders" },
  },
  {
    ask: "Reply to Marta that the aprons ship on Monday.",
    steps: [
      { text: "Found Marta's email from 08:12", ms: 700 },
      { text: "Order 2291: 40 aprons, packed", ms: 900 },
      { text: "Drafted a three-line reply", ms: 1000 },
    ],
    answer: "Here's the reply: the 40 aprons leave Monday with DHL and reach her on Wednesday. Keep it and I'll send it at nine.",
    card: { kicker: "TO", big: "MF", title: "Reply to Marta Ferri", meta: "Aprons ship Monday · sends 09:00" },
  },
];
// What the idle screen offers: a label and the request it starts.
const IDEAS: [string, number][] = [["Move a call", 0], ["This week's sales", 2], ["Reply to Marta", 3]];

const rgb = (hex: string): [number, number, number] => {
  const h = hex.replace("#", "");
  const f = h.length === 3 ? h.split("").map((c) => c + c).join("") : h.padEnd(6, "0");
  const n = parseInt(f.slice(0, 6), 16);
  return Number.isNaN(n) ? [31, 91, 255] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
// Smooth, repeatable wobble in −1…1.
const wob = (x: number) => Math.sin(x * 1.7 + 1.3) * 0.5 + Math.sin(x * 3.1 + 4.1) * 0.3 + Math.sin(x * 5.3 + 0.7) * 0.2;

export default function Wren({ accent = "#1f5bff", pace = 1, sound = true }: Props) {
  const [phase, setPhase] = useState<Phase>("working");
  const [idx, setIdx] = useState(0);
  const [heard, setHeard] = useState(SCRIPTS[0].ask.split(" ").length);
  const [stepDone, setStepDone] = useState(1);
  const [said, setSaid] = useState(0);
  const [held, setHeld] = useState(false);
  const [kept, setKept] = useState(3);
  const [leaving, setLeaving] = useState<"" | "keep" | "undo">("");
  const [voice, setVoice] = useState(true);
  const [fly, setFly] = useState({ x: 150, y: 260 });
  const [bump, setBump] = useState(0);
  const play = useSound(sound);

  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const trayRef = useRef<HTMLButtonElement>(null);
  const before = useRef<Phase>("working"); // what Stop interrupted
  const live = useRef({ phase: "working" as Phase, held: false, energy: 0, pulse: 0, voice: true, rings: [] as number[], accent: rgb(accent), last: { x: 0, y: 0 } });

  const sc = SCRIPTS[idx];
  const words = sc.ask.split(" ");
  const answer = sc.answer.split(" ");
  const k = 1 / Math.max(0.4, pace);

  useEffect(() => {
    live.current.phase = phase;
    live.current.held = held;
    live.current.voice = voice;
    live.current.accent = rgb(accent);
  }, [phase, held, voice, accent]);

  /* ------------------------------------------------ the request, step by step */
  useEffect(() => {
    let id = 0;
    const later = (fn: () => void, ms: number) => (id = window.setTimeout(fn, ms));
    if (phase === "idle") {
      // Demo loop: left alone, the next request starts by itself.
      later(() => {
        setIdx((i) => (i + 1) % SCRIPTS.length);
        setHeard(0);
        setStepDone(0);
        setSaid(0);
        setPhase("listening");
      }, 2400);
    } else if (phase === "listening") {
      if (heard < words.length) later(() => setHeard((h) => h + 1), (held ? 150 : 190) * k);
      else if (!held)
        later(() => {
          setStepDone(0);
          setSaid(0);
          setPhase("working");
          play([{ f: 880, d: 0.045, g: 0.035 }, { f: 660, d: 0.05, g: 0.03, at: 0.07 }], false);
        }, 380);
    } else if (phase === "working") {
      if (stepDone < sc.steps.length)
        later(() => {
          setStepDone((s) => s + 1);
          play({ f: 2100, d: 0.018, g: 0.03, noise: true }, false);
        }, sc.steps[stepDone].ms * k);
      else later(() => setPhase("speaking"), 420);
    } else if (phase === "speaking") {
      if (said < answer.length)
        later(() => {
          setSaid((s) => s + 1);
          live.current.pulse = 1;
          if (live.current.voice && said % 3 === 0) live.current.rings.push(0);
        }, 74 * k);
      else
        later(() => {
          setPhase("done");
          play([{ f: 784, d: 0.06, g: 0.04 }, { f: 1175, d: 0.06, g: 0.04, at: 0.09 }], false);
        }, 360);
    } else if (phase === "done") {
      // demo loop: after a while the card lets go and the next request starts
      if (!leaving) later(() => setLeaving("undo"), 7000);
      else if (leaving === "undo") later(() => { setLeaving(""); setPhase("idle"); }, 460);
    } else if (phase === "stopped") {
      later(() => setPhase("idle"), 6000); // demo loop
    }
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, heard, stepDone, said, held, idx, leaving, k]);

  /* ----------------------------------------------------------- what you do */
  const holdStart = () => {
    if (held) return;
    if (phase !== "listening") {
      setIdx((i) => (i + 1) % SCRIPTS.length);
      setHeard(0);
      setStepDone(0);
      setSaid(0);
      setLeaving("");
      setPhase("listening");
    }
    setHeld(true);
    live.current.energy = 0.6;
    play({ f: 520, to: 880, d: 0.05, g: 0.04 });
  };
  const holdEnd = () => {
    if (!held) return;
    setHeld(false);
    if (heard < 2) {
      setPhase("idle");
      play({ f: 300, to: 220, d: 0.05, g: 0.03 });
    } else setHeard(words.length);
  };
  const ask = (i: number) => {
    setIdx(i);
    setHeard(0);
    setStepDone(0);
    setSaid(0);
    setLeaving("");
    setPhase("listening");
    play({ f: 520, to: 880, d: 0.05, g: 0.04 });
  };
  const stop = () => {
    if (phase === "working" || phase === "speaking") {
      before.current = phase;
      setPhase("stopped");
      play({ f: 420, to: 240, d: 0.06, g: 0.045 });
    } else if (phase === "stopped") {
      setPhase(before.current);
      play({ f: 520, to: 780, d: 0.05, g: 0.04 });
    }
  };
  const keep = () => {
    if (phase !== "done" || leaving) return;
    const r = root.current?.getBoundingClientRect();
    const c = cardRef.current?.getBoundingClientRect();
    const t = trayRef.current?.getBoundingClientRect();
    if (r && c && t) {
      const s = r.width / 393 || 1;
      setFly({ x: (t.left + t.width / 2 - (c.left + c.width / 2)) / s, y: (t.top + t.height / 2 - (c.top + c.height / 2)) / s });
    }
    setLeaving("keep");
    play({ f: 300, to: 620, d: 0.06, g: 0.04 });
    window.setTimeout(() => {
      setKept((n) => n + 1);
      setBump((n) => n + 1);
      play({ f: 1480, d: 0.04, g: 0.04 }, false);
    }, 520);
    window.setTimeout(() => {
      setLeaving("");
      setPhase("idle");
    }, 760);
  };
  const undo = () => {
    if (phase !== "done" || leaving) return;
    setLeaving("undo");
    play({ f: 420, to: 200, d: 0.06, g: 0.04 });
  };

  const talkDown = (e: RPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    live.current.last = { x: e.clientX, y: e.clientY };
    holdStart();
  };
  const talkMove = (e: RPointerEvent<HTMLButtonElement>) => {
    if (!live.current.held) return;
    const L = live.current.last;
    live.current.energy = Math.min(1, live.current.energy + Math.hypot(e.clientX - L.x, e.clientY - L.y) / 60);
    live.current.last = { x: e.clientX, y: e.clientY };
  };
  const talkKeyDown = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if ((e.key === " " || e.key === "Enter") && !e.repeat) {
      e.preventDefault();
      holdStart();
    }
  };
  const talkKeyUp = (e: RKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      holdEnd();
    }
  };
  const talk = { onPointerDown: talkDown, onPointerMove: talkMove, onPointerUp: holdEnd, onPointerCancel: holdEnd, onKeyDown: talkKeyDown, onKeyUp: talkKeyUp, onBlur: holdEnd };

  /* ------------------------------------------------------------- the drop */
  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const W = 393, H = 312, CX = W / 2, CY = 152, R = 84, N = 360, S = 26;
    const dpr = Math.min(3, window.devicePixelRatio || 2);
    cv.width = W * dpr;
    cv.height = H * dpr;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const w = { listen: 0, think: 1, speak: 0, done: 0, calm: 0 };
    let scale = 0.9, vel = 0, tick = 0, time = 0, prev = 0, raf = 0, visible = true, speech = 0;
    const SCALE: Record<Phase, number> = { idle: 0.84, listening: 0.98, working: 0.88, speaking: 0.94, done: 0.8, stopped: 0.78 };
    const xs = new Float32Array(N), ys = new Float32Array(N);

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      const L = live.current;
      if (!reduced) time += dt * (L.phase === "stopped" ? 0.15 : 1);
      const ease = reduced ? 1 : 1 - Math.exp(-dt * 7);
      w.listen += ((L.phase === "listening" ? 1 : 0) - w.listen) * ease;
      w.think += ((L.phase === "working" ? 1 : 0) - w.think) * ease;
      w.speak += ((L.phase === "speaking" ? 1 : 0) - w.speak) * ease;
      w.done += ((L.phase === "done" ? 1 : 0) - w.done) * ease;
      w.calm += ((L.phase === "stopped" ? 1 : 0) - w.calm) * ease;
      // the size is on a spring, so every change of state lands with a little overshoot
      const target = SCALE[L.phase];
      if (reduced) scale = target;
      else {
        vel += ((target - scale) * 190 - vel * 13) * dt;
        scale += vel * dt;
      }
      tick += ((w.done > 0.6 ? 1 : 0) - tick) * (reduced ? 1 : 1 - Math.exp(-dt * 9));
      L.energy *= Math.exp(-dt * 3.2);
      L.pulse *= Math.exp(-dt * 9);
      speech += (L.pulse - speech) * (1 - Math.exp(-dt * 22));
      // a voice: syllables, breaths, and whatever the finger adds
      const syll = Math.max(0, Math.sin(time * 9.1) * 0.5 + Math.sin(time * 14.3 + 1) * 0.3 + Math.sin(time * 3.3 + 2) * 0.35 + 0.35);
      const env = reduced ? 0.7 : Math.min(1, syll * (L.held ? 0.55 : 0.8) + L.energy * 0.75);
      const [ar, ag, ab] = L.accent;
      const r0 = R * scale;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // the stage: two quiet rings; while listening the inner one is the waveform
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(14,16,24,.055)";
      for (const rr of [R * 1.52, R * 1.9]) {
        ctx.beginPath();
        ctx.arc(CX, CY, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (w.listen > 0.02) {
        ctx.beginPath();
        for (let i = 0; i <= 180; i++) {
          const a = (i / 180) * Math.PI * 2;
          const v = wob(Math.cos(a) * 3.1 + Math.sin(a * 2) * 2.3 + time * 6) * Math.sin(a * 24 + time * 9);
          const rr = R * 1.52 + v * env * 13 * w.listen;
          const x = CX + Math.cos(a) * rr, y = CY + Math.sin(a) * rr;
          if (i) ctx.lineTo(x, y);
          else ctx.moveTo(x, y);
        }
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},${0.9 * w.listen})`;
        ctx.stroke();
      }
      // speaking throws rings
      for (let i = L.rings.length - 1; i >= 0; i--) {
        L.rings[i] += dt / 1.1;
        const p = L.rings[i];
        if (p >= 1) {
          L.rings.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(CX, CY, r0 + 6 + p * 78, 0, Math.PI * 2);
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = `rgba(14,16,24,${0.2 * (1 - p) * (1 - p)})`;
        ctx.stroke();
      }

      // contact shadow on the floor
      const sh = ctx.createRadialGradient(CX, 0, 0, CX, 0, r0 * 1.25);
      sh.addColorStop(0, "rgba(10,14,30,.26)");
      sh.addColorStop(1, "rgba(10,14,30,0)");
      ctx.save();
      ctx.translate(0, CY + R * 1.24);
      ctx.scale(1, 0.13);
      ctx.fillStyle = sh;
      ctx.beginPath();
      ctx.arc(CX, 0, r0 * 1.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // the body: one closed curve, every state adds its own term
      const loose = 1 - w.done;
      const rot = time * 0.22;
      const orbit = [0, 1, 2].map((j) => time * 1.55 + (j * Math.PI * 2) / 3 + Math.sin(time * 0.9 + j) * 0.35);
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2;
        let r = r0;
        r += loose * (1 - w.calm * 0.7) * (2.4 * Math.sin(2 * a + time * 0.7) + 1.7 * Math.sin(3 * a - time * 0.5));
        if (w.listen > 0.01) {
          const amp = 0.5 + 0.5 * wob(Math.cos(a) * 2.2 + Math.sin(a * 2) * 1.7 + time * 3.4);
          const spike = Math.pow(0.5 + 0.5 * Math.cos(S * (a + rot)), 2.6);
          r += w.listen * loose * (r0 * 0.5 * env * (0.25 + 0.75 * amp) * spike - r0 * 0.1 * env);
        }
        if (w.think > 0.01) {
          let bulge = 0;
          for (const o of orbit) {
            let d = Math.abs(a - (((o % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)));
            if (d > Math.PI) d = Math.PI * 2 - d;
            bulge += Math.exp(-(d * d) / 0.05);
          }
          r += w.think * loose * (7 * Math.sin(3 * a - time * 2.6) + 4 * Math.sin(5 * a + time * 1.9) + 2.5 * Math.sin(2 * a - time * 3.3) + bulge * 9);
        }
        if (w.speak > 0.01) r += w.speak * loose * (speech * 13 + speech * 4 * Math.sin(2 * a + time * 2));
        xs[i] = CX + Math.cos(a) * r;
        ys[i] = CY + Math.sin(a) * r;
      }
      const body = () => {
        ctx.beginPath();
        ctx.moveTo(xs[0], ys[0]);
        for (let i = 1; i < N; i++) ctx.lineTo(xs[i], ys[i]);
        ctx.closePath();
      };
      const gloss = (cx: number, cy: number, rad: number) => {
        const g = ctx.createRadialGradient(cx - rad * 0.36, cy - rad * 0.46, 0, cx - rad * 0.2, cy - rad * 0.2, rad * 1.75);
        g.addColorStop(0, "#565b6b");
        g.addColorStop(0.2, "#23252d");
        g.addColorStop(0.55, "#0b0c10");
        g.addColorStop(1, "#000");
        return g;
      };
      // the three droplets that pinch off while it thinks (they sink back in when it stops)
      if (w.think > 0.03) {
        orbit.forEach((o, j) => {
          const rho = r0 * 0.5 + w.think * (r0 * 0.92 + 5 * Math.sin(time * 2.1 + j * 2));
          const rad = (6.5 + j * 2.2) * Math.min(1, w.think * 1.4);
          const x = CX + Math.cos(o) * rho, y = CY + Math.sin(o) * rho;
          ctx.fillStyle = gloss(x, y, rad);
          ctx.beginPath();
          ctx.arc(x, y, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(255,255,255,.7)";
          ctx.beginPath();
          ctx.ellipse(x - rad * 0.3, y - rad * 0.38, rad * 0.3, rad * 0.17, -0.6, 0, Math.PI * 2);
          ctx.fill();
        });
      }
      ctx.fillStyle = gloss(CX, CY, r0);
      body();
      ctx.fill();
      ctx.save();
      body();
      ctx.clip();
      // ridges running up each spike
      if (w.listen > 0.03) {
        ctx.lineCap = "round";
        for (let j = 0; j < S; j++) {
          const a = (j / S) * Math.PI * 2 - rot;
          const amp = 0.5 + 0.5 * wob(Math.cos(a) * 2.2 + Math.sin(a * 2) * 1.7 + time * 3.4);
          const lit = 0.5 + 0.5 * Math.cos(a + 2.3); // the light comes from the upper left
          const g = ctx.createLinearGradient(CX + Math.cos(a) * r0 * 0.55, CY + Math.sin(a) * r0 * 0.55, CX + Math.cos(a) * r0 * 1.35, CY + Math.sin(a) * r0 * 1.35);
          g.addColorStop(0, "rgba(255,255,255,0)");
          g.addColorStop(1, `rgba(255,255,255,${(0.1 + 0.5 * lit) * env * amp * w.listen})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(CX + Math.cos(a) * r0 * 0.55, CY + Math.sin(a) * r0 * 0.55);
          ctx.lineTo(CX + Math.cos(a) * r0 * 1.5, CY + Math.sin(a) * r0 * 1.5);
          ctx.stroke();
        }
      }
      // bounce light in the accent, from the lower right
      const live01 = Math.max(w.listen, w.think * 0.75, w.speak * 0.6);
      const bl = ctx.createRadialGradient(CX + r0 * 0.62, CY + r0 * 0.72, 0, CX + r0 * 0.62, CY + r0 * 0.72, r0 * 1.05);
      bl.addColorStop(0, `rgba(${ar},${ag},${ab},${0.3 + 0.5 * live01})`);
      bl.addColorStop(1, `rgba(${ar},${ag},${ab},0)`);
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = bl;
      ctx.fillRect(0, 0, W, H);
      // the window in it: a soft highlight and a hard glint that drift with the surface
      const hx = CX - r0 * 0.36 + Math.sin(time * 0.8) * 3, hy = CY - r0 * 0.44 + Math.cos(time * 0.6) * 2;
      const hl = ctx.createRadialGradient(hx, hy, 0, hx, hy, r0 * 0.52);
      hl.addColorStop(0, "rgba(255,255,255,.62)");
      hl.addColorStop(0.45, "rgba(255,255,255,.16)");
      hl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(-0.62);
      ctx.scale(1, 0.56);
      ctx.translate(-hx, -hy);
      ctx.fillStyle = hl;
      ctx.fillRect(hx - r0, hy - r0, r0 * 2, r0 * 2);
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(255,255,255,.92)";
      ctx.beginPath();
      ctx.ellipse(hx - r0 * 0.06, hy - r0 * 0.05, r0 * 0.12, r0 * 0.052, -0.62, 0, Math.PI * 2);
      ctx.fill();
      // a thin dark-to-light rim so the edge reads as liquid
      ctx.restore();
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(255,255,255,.07)";
      body();
      ctx.stroke();

      // done: the tick draws itself
      if (tick > 0.01) {
        const pts: [number, number][] = [[-0.34, 0.03], [-0.09, 0.27], [0.37, -0.25]];
        const l1 = Math.hypot(0.25, 0.24), l2 = Math.hypot(0.46, 0.52), p = tick * (l1 + l2);
        ctx.lineWidth = 7.5;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = "#fff";
        ctx.beginPath();
        ctx.moveTo(CX + pts[0][0] * r0, CY + pts[0][1] * r0);
        const a1 = Math.min(1, p / l1);
        ctx.lineTo(CX + (pts[0][0] + (pts[1][0] - pts[0][0]) * a1) * r0, CY + (pts[0][1] + (pts[1][1] - pts[0][1]) * a1) * r0);
        if (p > l1) {
          const a2 = Math.min(1, (p - l1) / l2);
          ctx.lineTo(CX + (pts[1][0] + (pts[2][0] - pts[1][0]) * a2) * r0, CY + (pts[1][1] + (pts[2][1] - pts[1][1]) * a2) * r0);
        }
        ctx.stroke();
      }
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      prev = 0;
    });
    io.observe(cv);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const showSteps = phase !== "idle" && phase !== "listening";
  const folded = phase === "speaking" || phase === "done" || (phase === "stopped" && before.current === "speaking");
  const showCard = phase === "speaking" || phase === "done" || (phase === "stopped" && before.current === "speaking");
  const total = (sc.steps.reduce((a, s) => a + s.ms, 0) / 1000 + answer.length * 0.074).toFixed(1);
  const status =
    phase === "idle" ? "Ready" : phase === "listening" ? "Listening" : phase === "working" ? `Working · ${Math.min(sc.steps.length, stepDone + 1)} of ${sc.steps.length}` : phase === "speaking" ? (voice ? "Speaking" : "Writing") : phase === "done" ? `Done in ${total} s` : "Stopped";
  const canStop = phase === "working" || phase === "speaking" || phase === "stopped";

  return (
    <div ref={root} className="wr-root" data-phase={phase} data-held={held} style={{ "--wr-accent": accent } as CSSProperties} onPointerDownCapture={() => play([])} onKeyDownCapture={() => play([])}>
      <style>{css}</style>
      <StatusBar />

      <header className="wr-top">
        <button type="button" className="wr-glass wr-round" aria-label="Past requests" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5 7.5h14M5 12h14M5 16.5h9" />
          </svg>
        </button>
        <p className="wr-glass wr-state" role="status" aria-live="polite">
          <i className="wr-led" />
          <span key={status} className="wr-state-t">
            {status}
          </span>
        </p>
        <button type="button" className="wr-glass wr-round" aria-label={voice ? "Voice on" : "Voice off"} aria-pressed={voice} onClick={() => { setVoice((v) => !v); play({ f: voice ? 500 : 900, d: 0.03, g: 0.03 }); }}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M4.5 9.5v5h3.3l4.7 3.8V5.7L7.8 9.5Z" />
            {voice ? <path d="M15.8 9a4.2 4.2 0 0 1 0 6M18.3 6.6a7.6 7.6 0 0 1 0 10.8" /> : <path d="m16 9.5 5 5m0-5-5 5" />}
          </svg>
        </button>
      </header>

      <button type="button" className="wr-orb" aria-label="Hold to talk to Wren" {...talk}>
        <canvas ref={canvas} className="wr-canvas" aria-hidden />
      </button>

      <div className="wr-flow">
        <p className="wr-said" data-size={phase === "listening" || phase === "idle" ? "lg" : "sm"}>
          {phase === "idle" ? (
            <span className="wr-ghost">Hold and say what you need.</span>
          ) : (
            <>
              {words.slice(0, heard).map((wd, i) => (
                <span key={`${idx}-${i}`} className="wr-w">
                  {wd}{" "}
                </span>
              ))}
              {phase === "listening" ? <i className="wr-caret" /> : null}
            </>
          )}
        </p>

        {phase === "idle" ? (
          <div className="wr-ideas">
            {IDEAS.map(([label, i]) => (
              <button key={label} type="button" className="wr-idea" onClick={() => ask(i)}>
                {label}
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="M4 12 12 4M6 4h6v6" />
                </svg>
              </button>
            ))}
          </div>
        ) : null}

        {showSteps ? (
        <div className="wr-steps" data-folded={folded} aria-label="What Wren is doing">
          <ol className="wr-rows">
            {sc.steps.slice(0, Math.min(sc.steps.length, stepDone + 1)).map((s, i) => (
              <li key={`${idx}-${i}`} className="wr-step" data-done={i < stepDone}>
                <span className="wr-mark" aria-hidden>
                  <svg viewBox="0 0 18 18">
                    <circle className="wr-mark-ring" cx="9" cy="9" r="7" />
                    <path className="wr-mark-tick" d="m5.6 9.3 2.3 2.3 4.6-5" />
                  </svg>
                </span>
                <span className="wr-step-t">{s.text}</span>
                <span className="wr-step-ms">{i < stepDone ? `${(s.ms / 1000).toFixed(1)} s` : ""}</span>
              </li>
            ))}
          </ol>
          <p className="wr-fold">
            <svg viewBox="0 0 18 18" aria-hidden>
              <path d="m5.6 9.3 2.3 2.3 4.6-5" />
            </svg>
            {sc.steps.length} steps · {(sc.steps.reduce((a, s) => a + s.ms, 0) / 1000).toFixed(1)} s
          </p>
        </div>
        ) : null}

        {showCard ? (
        <div ref={cardRef} className="wr-card" data-solid={phase === "done"} data-leaving={leaving} style={{ "--wr-fx": `${fly.x}px`, "--wr-fy": `${fly.y}px` } as CSSProperties}>
          <p className="wr-answer" aria-live="polite">
            {answer.slice(0, said).map((wd, i) => (
              <span key={`${idx}-${i}`} className="wr-a">
                {wd}{" "}
              </span>
            ))}
          </p>
          <div className="wr-keep">
            <div className="wr-keep-in">
              <div className="wr-thing">
                <span className="wr-tile" aria-hidden>
                  <small>{sc.card.kicker}</small>
                  <b>{sc.card.big}</b>
                </span>
                <span className="wr-thing-t">
                  <b>{sc.card.title}</b>
                  <small>{sc.card.meta}</small>
                </span>
              </div>
              <div className="wr-acts">
                <button type="button" className="wr-btn wr-btn-ink" onClick={keep} tabIndex={phase === "done" ? 0 : -1}>
                  <svg viewBox="0 0 18 18" aria-hidden>
                    <path d="M5 3.2h8v11.6l-4-2.9-4 2.9Z" />
                  </svg>
                  Keep
                </button>
                <button type="button" className="wr-btn" onClick={undo} tabIndex={phase === "done" ? 0 : -1}>
                  Undo
                </button>
              </div>
            </div>
          </div>
        </div>
        ) : null}
      </div>

      <nav className="wr-bar wr-glass" aria-label="Controls">
        <button type="button" className="wr-side" aria-label="Type instead" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <rect x="3" y="6.5" width="18" height="11" rx="3" />
            <path d="M7 10.2h.01M10.3 10.2h.01M13.7 10.2h.01M17 10.2h.01M8.5 13.8h7" />
          </svg>
        </button>
        {canStop ? (
          <button type="button" className="wr-main" data-kind={phase === "stopped" ? "go" : "stop"} onClick={stop}>
            {phase === "stopped" ? (
              <svg viewBox="0 0 20 20" aria-hidden>
                <path d="M6.5 4.2v11.6l9.5-5.8Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden>
                <rect x="5" y="5" width="10" height="10" rx="2.6" />
              </svg>
            )}
            <span>{phase === "stopped" ? "Resume" : "Stop"}</span>
          </button>
        ) : (
          <button type="button" className="wr-main" data-kind="talk" aria-label="Hold to talk" {...talk}>
            <svg viewBox="0 0 20 20" aria-hidden>
              <rect x="7" y="2.5" width="6" height="10" rx="3" />
              <path className="wr-line" d="M4.2 9.6a5.8 5.8 0 0 0 11.6 0M10 15.4v2.4" />
            </svg>
            <span>{held ? "Release to send" : phase === "listening" ? "Listening" : "Hold to talk"}</span>
          </button>
        )}
        <button ref={trayRef} type="button" className="wr-side wr-tray" aria-label={`Kept, ${kept} cards`} onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M6 4.5h12v15l-6-4.2-6 4.2Z" />
          </svg>
          <b key={bump} className="wr-count" data-bump={bump > 0}>
            {kept}
          </b>
        </button>
      </nav>

      <div className="wr-home" aria-hidden />
    </div>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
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
          o.type = s.type ?? "sine";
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
    <div className="wr-status" aria-hidden>
      <span className="wr-clock">9:41</span>
      <span className="wr-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Mona+Sans:wght@400..700&display=swap');

.wr-root {
  --wr-ink: #0c0d10;
  --wr-ink2: #5c606b;
  --wr-ink3: #9da1ab;
  --wr-line: rgba(12,13,16,.08);
  --wr-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(circle 330px at 50% 238px, #ffffff 0, #f6f7f9 45%, #eceef2 100%);
  color: var(--wr-ink);
  font-family: "Mona Sans", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.wr-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.wr-root button:focus-visible { outline: 2px solid var(--wr-accent); outline-offset: 3px; }
.wr-root p, .wr-root ol { margin: 0; padding: 0; list-style: none; }

.wr-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.wr-clock { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.wr-sys { display: flex; gap: 6px; align-items: center; }
.wr-sys svg { fill: currentColor; display: block; }

/* Liquid Glass: only on what floats */
.wr-glass {
  background: linear-gradient(180deg, rgba(255,255,255,.82), rgba(255,255,255,.56));
  -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 .5px rgba(12,13,16,.07), 0 10px 26px -12px rgba(14,18,40,.28), 0 1px 2px rgba(14,18,40,.05);
}
.wr-top { position: absolute; top: 58px; left: 16px; right: 16px; z-index: 4; display: flex; align-items: center; justify-content: space-between; }
.wr-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .3s var(--wr-spring); }
.wr-round:active { transform: scale(.9); }
.wr-round svg { width: 22px; height: 22px; fill: none; stroke: var(--wr-ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.wr-round[aria-pressed="false"] svg { stroke: var(--wr-ink3); }
.wr-state { height: 36px; padding: 0 15px 0 12px; border-radius: 18px; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 600; letter-spacing: -.005em; font-variant-numeric: tabular-nums; }
.wr-state-t { display: inline-block; animation: wr-swap .34s var(--wr-spring) both; }
@keyframes wr-swap { from { opacity: 0; transform: translateY(7px); filter: blur(3px); } }
.wr-led { width: 8px; height: 8px; border-radius: 50%; background: var(--wr-ink3); transition: background .3s; }
.wr-root[data-phase="listening"] .wr-led, .wr-root[data-phase="working"] .wr-led, .wr-root[data-phase="speaking"] .wr-led { background: var(--wr-accent); animation: wr-led 1.1s ease-in-out infinite; }
.wr-root[data-phase="done"] .wr-led { background: var(--wr-ink); }
@keyframes wr-led { 50% { opacity: .35; transform: scale(.8); } }

.wr-orb { position: absolute; top: 86px; left: 0; width: 393px; height: 312px; z-index: 2; display: block; touch-action: none; border-radius: 40px; cursor: grab; }
.wr-orb:active { cursor: grabbing; }
.wr-canvas { width: 393px; height: 312px; display: block; pointer-events: none; }

.wr-flow { position: absolute; top: 392px; left: 22px; right: 22px; bottom: 104px; z-index: 3; display: flex; flex-direction: column; pointer-events: none; }
.wr-flow button { pointer-events: auto; }
.wr-said { font-weight: 500; letter-spacing: -.022em; text-wrap: pretty; transition: font-size .45s cubic-bezier(.3,1.1,.4,1), color .4s, line-height .45s; }
.wr-said[data-size="lg"] { font-size: 26px; line-height: 1.16; color: var(--wr-ink); min-height: 60px; }
.wr-said[data-size="sm"] { font-size: 17px; line-height: 1.3; color: var(--wr-ink2); letter-spacing: -.012em; }
.wr-ghost { color: var(--wr-ink3); animation: wr-word .5s ease both; }
.wr-w, .wr-a { animation: wr-word .32s cubic-bezier(.2,.9,.3,1) both; display: inline; }
@keyframes wr-word { from { opacity: 0; filter: blur(5px); } }
.wr-caret { display: inline-block; width: 3px; height: .86em; margin-left: 1px; border-radius: 2px; background: var(--wr-accent); vertical-align: -.08em; animation: wr-led .9s steps(1) infinite; }

.wr-ideas { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; margin-top: 6px; }
.wr-idea { height: 44px; padding: 0 14px 0 16px; border-radius: 22px; display: inline-flex; align-items: center; gap: 8px; font-size: 15.5px; font-weight: 500; letter-spacing: -.01em; color: var(--wr-ink); background: rgba(255,255,255,.7); box-shadow: inset 0 0 0 .5px rgba(12,13,16,.1), 0 1px 2px rgba(14,18,40,.04); animation: wr-step .5s var(--wr-spring) both; transition: transform .28s var(--wr-spring), background .2s; }
.wr-idea:nth-child(2) { animation-delay: .06s; }
.wr-idea:nth-child(3) { animation-delay: .12s; }
.wr-idea:active { transform: scale(.95); background: #fff; }
.wr-idea svg { width: 14px; height: 14px; fill: none; stroke: var(--wr-ink3); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.wr-steps { margin-top: 14px; }
.wr-rows { display: block; max-height: 180px; overflow: hidden; transition: max-height .5s cubic-bezier(.4,0,.2,1), opacity .25s; }
.wr-steps[data-folded="true"] .wr-rows { max-height: 0; opacity: 0; }
.wr-step { display: grid; grid-template-columns: 18px 1fr auto; align-items: center; gap: 11px; height: 38px; border-top: 1px solid var(--wr-line); font-size: 15px; font-weight: 500; letter-spacing: -.008em; animation: wr-step .42s var(--wr-spring) both; }
.wr-step:first-child { border-top: 0; }
@keyframes wr-step { from { opacity: 0; transform: translateY(10px); } }
.wr-step-t { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--wr-ink); }
.wr-step:not([data-done="true"]) .wr-step-t { background: linear-gradient(90deg, var(--wr-ink) 0 35%, var(--wr-ink3) 50%, var(--wr-ink) 65% 100%) 0 0 / 300% 100%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: wr-shine 1.5s linear infinite; }
@keyframes wr-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
.wr-root[data-phase="stopped"] .wr-step-t { animation-play-state: paused; }
.wr-step-ms { font: 500 11.5px/1 ui-monospace, "SF Mono", Menlo, monospace; color: var(--wr-ink3); font-variant-numeric: tabular-nums; }
.wr-mark { width: 18px; height: 18px; display: block; }
.wr-mark svg { width: 18px; height: 18px; display: block; fill: none; stroke-linecap: round; stroke-linejoin: round; }
.wr-mark-ring { stroke: var(--wr-accent); stroke-width: 2; stroke-dasharray: 14 30; transform-origin: 9px 9px; animation: wr-spin .8s linear infinite; }
.wr-root[data-phase="stopped"] .wr-mark-ring { animation-play-state: paused; stroke: var(--wr-ink3); }
.wr-mark-tick { stroke: #fff; stroke-width: 1.9; stroke-dasharray: 11; stroke-dashoffset: 11; }
.wr-step[data-done="true"] .wr-mark-ring { animation: none; stroke: var(--wr-ink); fill: var(--wr-ink); stroke-dasharray: none; transition: fill .2s; }
.wr-step[data-done="true"] .wr-mark-tick { stroke-dashoffset: 0; transition: stroke-dashoffset .3s ease .08s; }
.wr-step[data-done="true"] .wr-mark { animation: wr-pop .4s var(--wr-spring); }
@keyframes wr-spin { to { transform: rotate(360deg); } }
@keyframes wr-pop { 40% { transform: scale(1.28); } }
.wr-fold { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 600; color: var(--wr-ink2); max-height: 0; opacity: 0; overflow: hidden; transition: max-height .4s ease, opacity .3s ease .15s; font-variant-numeric: tabular-nums; }
.wr-fold svg { width: 16px; height: 16px; fill: none; stroke: var(--wr-ink2); stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
.wr-steps[data-folded="true"] .wr-fold { max-height: 22px; opacity: 1; }

/* The answer streams in as plain text, then a card forms around it. */
.wr-card { position: relative; margin: 12px -8px 0; padding: 16px 16px 0; }
.wr-card::before { content: ""; position: absolute; inset: 0; border-radius: 26px; background: #fff; opacity: 0; transform: scale(.94); transition: opacity .3s, transform .6s var(--wr-spring);
  box-shadow: inset 0 0 0 .5px rgba(12,13,16,.06), 0 1px 1px rgba(14,18,40,.04), 0 22px 44px -22px rgba(14,18,40,.38); }
.wr-card[data-solid="true"]::before { opacity: 1; transform: none; }
.wr-answer { position: relative; transform: translateX(-8px); transition: transform .55s var(--wr-spring); font-size: 18.5px; line-height: 1.3; font-weight: 500; letter-spacing: -.018em; text-wrap: pretty; min-height: 25px; }
.wr-card[data-solid="true"] .wr-answer { transform: none; }
.wr-keep { position: relative; display: grid; grid-template-rows: 0fr; transition: grid-template-rows .55s var(--wr-spring); }
.wr-card[data-solid="true"] .wr-keep { grid-template-rows: 1fr; }
.wr-keep-in { overflow: hidden; min-height: 16px; opacity: 0; transition: opacity .3s; }
.wr-card[data-solid="true"] .wr-keep-in { opacity: 1; transition-delay: .04s; }
.wr-thing { display: flex; align-items: center; gap: 12px; margin-top: 13px; padding-top: 13px; border-top: 1px solid var(--wr-line); }
.wr-tile { width: 44px; height: 44px; flex: none; border-radius: 13px; background: var(--wr-ink); color: #fff; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1px; }
.wr-tile small { font-size: 9px; font-weight: 700; letter-spacing: .08em; color: var(--wr-accent); filter: brightness(1.5) saturate(.8); }
.wr-tile b { font-size: 19px; font-weight: 700; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.wr-thing-t { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.wr-thing-t b { font-size: 16px; font-weight: 650; letter-spacing: -.012em; }
.wr-thing-t small { font-size: 13px; font-weight: 500; color: var(--wr-ink2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.wr-acts { display: flex; gap: 8px; margin-top: 13px; padding-bottom: 14px; }
.wr-btn { height: 44px; padding: 0 20px; border-radius: 22px; background: #f0f1f4; font-size: 15px; font-weight: 600; display: inline-flex; align-items: center; gap: 7px; transition: transform .28s var(--wr-spring), background .2s; }
.wr-btn:active { transform: scale(.94); }
.wr-btn-ink { background: var(--wr-ink); color: #fff; flex: 1; justify-content: center; }
.wr-btn svg { width: 17px; height: 17px; fill: #fff; }
.wr-card[data-leaving="keep"] { transform: translate(var(--wr-fx), var(--wr-fy)) scale(.07); opacity: 0; transition: transform .56s cubic-bezier(.55,-.25,.75,.5), opacity .14s linear .44s; }
.wr-card[data-leaving="undo"] { transform: translateY(26px) scale(.96); opacity: 0; transition: transform .4s cubic-bezier(.5,0,.8,.4), opacity .3s; }

.wr-bar { position: absolute; left: 14px; right: 14px; bottom: 28px; height: 68px; z-index: 5; border-radius: 34px; display: flex; align-items: center; gap: 8px; padding: 0 8px; }
.wr-side { position: relative; width: 52px; height: 52px; flex: none; border-radius: 50%; display: grid; place-items: center; transition: transform .3s var(--wr-spring), background .2s; }
.wr-side:active { transform: scale(.9); background: rgba(12,13,16,.06); }
.wr-side svg { width: 24px; height: 24px; fill: none; stroke: var(--wr-ink); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.wr-count { position: absolute; top: 5px; right: 3px; min-width: 19px; height: 19px; padding: 0 5px; border-radius: 10px; background: var(--wr-ink); color: #fff; font-size: 11.5px; font-weight: 700; line-height: 19px; text-align: center; font-variant-numeric: tabular-nums; box-shadow: 0 0 0 2px rgba(255,255,255,.9); }
.wr-count[data-bump="true"] { animation: wr-bump .6s var(--wr-spring); }
@keyframes wr-bump { 0% { transform: scale(.4); } 45% { transform: scale(1.5); background: var(--wr-accent); } }
.wr-main { flex: 1; height: 52px; border-radius: 26px; background: var(--wr-ink); color: #fff; display: flex; align-items: center; justify-content: center; gap: 9px; font-size: 16px; font-weight: 600; letter-spacing: -.01em; touch-action: none;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 8px 18px -8px rgba(12,13,16,.6); transition: transform .32s var(--wr-spring), background .3s, color .3s, box-shadow .3s; }
.wr-main:active { transform: scale(.96); }
.wr-main svg { width: 20px; height: 20px; fill: currentColor; }
.wr-main .wr-line { fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; }
.wr-main span { animation: wr-swap .3s var(--wr-spring) both; }
.wr-main[data-kind="stop"] { background: #fff; color: var(--wr-ink); box-shadow: inset 0 0 0 .5px rgba(12,13,16,.1), 0 6px 16px -8px rgba(12,13,16,.3); }
.wr-root[data-phase="listening"] .wr-main { background: var(--wr-accent); box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 0 0 6px color-mix(in oklab, var(--wr-accent) 16%, transparent); }
.wr-root[data-held="true"] .wr-main { transform: scale(.96); }

.wr-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--wr-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .wr-w, .wr-a, .wr-step, .wr-idea, .wr-state-t, .wr-main span, .wr-led, .wr-caret, .wr-step-t, .wr-mark, .wr-count { animation: none !important; }
  .wr-mark-ring { animation-duration: 2.4s; }
  .wr-card, .wr-card::before, .wr-keep, .wr-rows, .wr-said, .wr-card[data-leaving="keep"], .wr-card[data-leaving="undo"] { transition: opacity .2s; }
  .wr-card[data-leaving="keep"] { transform: none; }
}
`;
