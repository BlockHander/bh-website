"use client";
// Construct Design · nova. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=nova

/**
 * NOVA · website hero
 *
 * The launch screen of an image and video model, and the whole first screen
 * is the model's output being made. The picture behind the words grows out of
 * noise the way a diffusion model really draws: step by step, coarse colour
 * first, then shapes, then grain-sharp detail, while a ruler of steps fills in
 * the prompt bar. A few seconds later the next prompt types itself and the
 * screen dissolves back to noise and resolves into the next shot. Click the
 * picture (or the seed) for another take of the same prompt, or type your own
 * and press Enter. The scene has depth: the far part of the picture, its
 * foreground and the snow or rain near the lens move apart under the pointer,
 * and video shots push in slowly once they are done.
 *
 * One file, React only. Geist + Geist Mono from Google Fonts (in the CSS).
 *
 *   <Nova />
 *   <Nova shots={[{ prompt: "…", mode: "Image", src: "/my-shot.webp", focus: 0.6, air: "none" }]} />
 *
 * Props
 *   shots     what it generates, in order: { prompt, mode: "Image" | "Video", src, focus?, air? }[]
 *             src is one wide picture (3:2 works); shots that share a prompt are takes of it;
 *             focus (0–1) is where the subject sits across the picture, kept in frame on a phone;
 *             air is what drifts near the lens: "snow" | "rain" | "none"
 *   start     which shot it makes first                    0
 *   steps     sampling steps on the ruler                  28
 *   brand     the product's name                           "Nova"
 *   version   shown after the name                         "2"
 *   cta       the main button                              "Start creating"
 *   onCta     called when the button is pressed
 *   sound     a soft rise on Generate and a tick when the shot is done
 *             (only after a first click or key, silent while html[data-cd-mute="1"])   true
 *
 * Keyboard: the prompt is a real input (Enter generates); the picture and the
 * seed are buttons (Enter or Space makes another take). Fills its container's
 * width; height is var(--design-h, 100svh), never under 640px. Responsive by
 * container query. Paused off screen. Reduced motion: the first shot is shown
 * finished, the prompt is written out, nothing loops (the buttons still work).
 */

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

type Mode = "Image" | "Video";
type Air = "snow" | "rain" | "none";
type Shot = { prompt: string; mode: Mode; src: string; focus?: number; air?: Air };
type Props = {
  shots?: Shot[];
  start?: number;
  steps?: number;
  brand?: string;
  version?: string;
  cta?: string;
  onCta?: () => void;
  sound?: boolean;
};

const BASE = "/design/websites/nova/";
const FOX = "a red fox asleep in fresh snow, 35mm film, blue hour";
const LIGHT = "a lighthouse on black rock in a storm at night, waves exploding, slow push in";
const SHOTS: Shot[] = [
  { prompt: FOX, mode: "Image", src: BASE + "fox-1.webp", focus: 0.72, air: "snow" },
  { prompt: LIGHT, mode: "Video", src: BASE + "light-1.webp", focus: 0.78, air: "rain" },
  { prompt: FOX, mode: "Image", src: BASE + "fox-2.webp", focus: 0.7, air: "snow" },
  { prompt: LIGHT, mode: "Video", src: BASE + "light-2.webp", focus: 0.73, air: "rain" },
];
const SEEDS = [48211, 90377, 15502, 71164, 33908, 62045, 8841, 27719, 54430, 11873, 99012, 40566];
const GEN = 2600; // ms for one generation
const LEAD = 280; // ms the old picture takes to fall back into noise
const HOLD = 5200; // ms a finished shot stays before the next prompt types

type AudioWin = Window & { webkitAudioContext?: typeof AudioContext };
type Job = { to: number; t0: number; lead: number; from: number; seed: number; swapped: boolean };

const ss = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

export default function Nova({
  shots = SHOTS,
  start = 0,
  steps = 28,
  brand = "Nova",
  version = "2",
  cta = "Start creating",
  onCta,
  sound = true,
}: Props) {
  const first = Math.abs(start) % shots.length;
  const root = useRef<HTMLDivElement>(null);
  const pic = useRef<HTMLCanvasElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const imgs = useRef<HTMLImageElement[]>([]);
  const shotRef = useRef(first);
  const prog = useRef(1); // 0 = pure noise, 1 = finished
  const job = useRef<Job | null>(null);
  const doneAt = useRef(0);
  const dirty = useRef(true);
  const still = useRef(false);
  const visible = useRef(true);
  const armed = useRef(false);
  const lastUser = useRef(-1e9);
  const audio = useRef<AudioContext | null>(null);
  const seedCursor = useRef(1);
  const stepsRef = useRef(steps);
  stepsRef.current = steps;

  const [shot, setShot] = useState(first);
  const [typed, setTyped] = useState(shots[first].prompt);
  const [own, setOwn] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState(steps);
  const [seed, setSeed] = useState(SEEDS[0]);
  const [took, setTook] = useState("2.6");
  const [clock, setClock] = useState(0);
  const mode = shots[shot].mode;

  const blip = useCallback(
    (kind: "go" | "tick") => {
      if (!sound || !armed.current || document.documentElement.dataset.cdMute === "1") return;
      try {
        if (!audio.current) {
          const AC = window.AudioContext || (window as AudioWin).webkitAudioContext;
          if (!AC) return;
          audio.current = new AC();
        }
        const ctx = audio.current;
        if (ctx.state === "suspended") void ctx.resume();
        const t = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = kind === "go" ? "sine" : "triangle";
        if (kind === "go") {
          o.frequency.setValueAtTime(420, t);
          o.frequency.exponentialRampToValueAtTime(980, t + 0.055);
        } else o.frequency.setValueAtTime(1760, t);
        const dur = kind === "go" ? 0.06 : 0.025;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === "go" ? 0.05 : 0.03, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + dur + 0.01);
      } catch {
        /* no audio here */
      }
    },
    [sound],
  );

  // Start a generation: the screen falls back into noise, then the new shot grows out of it.
  const generate = useCallback(
    (to: number) => {
      const s = SEEDS[seedCursor.current++ % SEEDS.length];
      if (still.current) {
        shotRef.current = to;
        prog.current = 1;
        dirty.current = true;
        setShot(to);
        setSeed(s);
        return;
      }
      job.current = { to, t0: performance.now(), lead: prog.current > 0.04 ? LEAD : 0, from: prog.current, seed: s, swapped: false };
      setBusy(true);
      blip("go");
    },
    [blip],
  );

  // The picture, the air in front of it, and the loop that runs them.
  useEffect(() => {
    const el = root.current;
    const pc = pic.current;
    const ac = air.current;
    if (!el || !pc || !ac) return;
    const pg = pc.getContext("2d");
    const ag = ac.getContext("2d");
    if (!pg || !ag) return;
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still.current && !doneAt.current) {
      // The very first frame is noise; the first shot grows out of it.
      prog.current = 0;
      setStep(0);
      setBusy(true);
    }

    const mk = (w: number, h: number) => {
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      return c;
    };
    // Coloured noise, made once: what the model starts from.
    const grain = (size: number, lo: number, hi: number) => {
      const c = mk(size, size);
      const g = c.getContext("2d");
      if (g) {
        const d = g.createImageData(size, size);
        for (let k = 0; k < d.data.length; k += 4) {
          const l = lo + Math.random() * (hi - lo);
          d.data[k] = l * (0.8 + Math.random() * 0.4);
          d.data[k + 1] = l * (0.8 + Math.random() * 0.4);
          d.data[k + 2] = l * (0.82 + Math.random() * 0.42);
          d.data[k + 3] = 255;
        }
        g.putImageData(d, 0, 0);
      }
      return c;
    };
    // Two octaves: soft blotches (a small tile drawn four times larger) under fine grain.
    const nz = mk(256, 256);
    const ng = nz.getContext("2d");
    if (ng) {
      ng.imageSmoothingQuality = "high";
      ng.drawImage(grain(64, 20, 190), 0, 0, 256, 256);
      ng.globalAlpha = 0.55;
      ng.drawImage(grain(256, 10, 200), 0, 0);
      ng.globalAlpha = 1;
    }
    const flake = mk(48, 48);
    const fg = flake.getContext("2d");
    if (fg) {
      const grad = fg.createRadialGradient(24, 24, 0, 24, 24, 24);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.45, "rgba(255,255,255,.8)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      fg.fillStyle = grad;
      fg.fillRect(0, 0, 48, 48);
    }

    imgs.current = shots.map((s) => {
      const im = new Image();
      im.decoding = "async";
      im.src = s.src;
      im.onload = () => (dirty.current = true);
      return im;
    });

    // Seeded, so a still frame is always the same.
    let sd = 4821;
    const rnd = () => ((sd = (sd * 16807) % 2147483647) - 1) / 2147483646;
    const FL = 70;
    const flakes = new Float32Array(FL * 4);
    for (let i = 0; i < FL; i++) {
      flakes[i * 4] = rnd();
      flakes[i * 4 + 1] = rnd();
      flakes[i * 4 + 2] = Math.pow(rnd(), 1.8); // 0 far, 1 right at the lens
      flakes[i * 4 + 3] = rnd() * 6.28;
    }
    const DR = 150;
    const drops = new Float32Array(DR * 3);
    for (let i = 0; i < DR; i++) {
      drops[i * 3] = rnd() * 1.3;
      drops[i * 3 + 1] = rnd();
      drops[i * 3 + 2] = Math.pow(rnd(), 1.5);
    }

    let W = 0; // picture canvas, in its own pixels
    let H = 0;
    let M = 0; // spare picture around the frame, for the parallax
    let AW = 0;
    let AH = 0;
    let ak = 1;
    let buf = mk(2, 2);
    let pa = mk(2, 2);
    let pb = mk(2, 2);
    const fit = () => {
      const cw = el.clientWidth;
      const ch = el.clientHeight;
      let k = Math.min(2, window.devicePixelRatio || 1);
      k = Math.min(k, 1680 / cw, Math.sqrt(2.6e6 / (cw * ch)));
      k = Math.max(0.75, k);
      W = Math.round(cw * k);
      H = Math.round(ch * k);
      M = Math.round(W * 0.024);
      pc.width = W;
      pc.height = H;
      buf = mk(W + 2 * M, H + 2 * M);
      pa = mk(W + 2 * M, H + 2 * M);
      pb = mk(W + 2 * M, H + 2 * M);
      ak = Math.min(1.5, window.devicePixelRatio || 1);
      AW = cw;
      AH = ch;
      ac.width = Math.round(cw * ak);
      ac.height = Math.round(ch * ak);
      dirty.current = true;
      if (still.current || !visible.current) frame(performance.now(), true);
    };

    let zoom = 1;
    let noiseAt = -1;
    let nox = 0;
    let noy = 0;
    // Paint the current shot at progress p into the buffer: coarse to fine, under fading noise.
    const build = () => {
      const g = buf.getContext("2d");
      if (!g) return;
      const BW = buf.width;
      const BH = buf.height;
      const p = prog.current;
      const sh = shots[shotRef.current];
      const img = imgs.current[shotRef.current];
      g.globalAlpha = 1;
      g.globalCompositeOperation = "source-over";
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.fillStyle = "#0b0c10";
      g.fillRect(0, 0, BW, BH);
      if (img && img.complete && img.naturalWidth > 0) {
        const iw = img.naturalWidth;
        const ih = img.naturalHeight;
        let cw = iw;
        let ch = (iw * BH) / BW;
        if (ch > ih) {
          ch = ih;
          cw = (ih * BW) / BH;
        }
        cw /= zoom;
        ch /= zoom;
        const sx = Math.max(0, Math.min(iw - cw, (sh.focus ?? 0.5) * iw - cw / 2));
        const sy = Math.max(0, Math.min(ih - ch, 0.47 * ih - ch / 2));
        if (p >= 1) g.drawImage(img, sx, sy, cw, ch, 0, 0, BW, BH);
        else {
          // Draw it tiny, then climb back up three times at a time: soft, with no blocks.
          let lw = Math.max(4, Math.round(4 * Math.pow(BW / 4, Math.pow(p, 1.25))));
          let lh = Math.max(3, Math.round((lw * BH) / BW));
          let a = pa;
          let b = pb;
          const g0 = a.getContext("2d");
          if (g0) {
            g0.imageSmoothingQuality = "high";
            g0.drawImage(img, sx, sy, cw, ch, 0, 0, lw, lh);
          }
          while (lw * 3 < BW) {
            const nw = lw * 3;
            const nh = Math.round((nw * BH) / BW);
            const gn = b.getContext("2d");
            if (gn) {
              gn.imageSmoothingQuality = "high";
              gn.drawImage(a, 0, 0, lw, lh, 0, 0, nw, nh);
            }
            const t = a;
            a = b;
            b = t;
            lw = nw;
            lh = nh;
          }
          g.drawImage(a, 0, 0, lw, lh, 0, 0, BW, BH);
        }
      }
      if (p < 1) {
        // New noise on every step, coarse at first and fine at the end.
        const st = Math.floor(p * stepsRef.current);
        if (st !== noiseAt) {
          noiseAt = st;
          nox = Math.random() * 256;
          noy = Math.random() * 256;
        }
        const pat = g.createPattern(nz, "repeat");
        if (pat) {
          const cell = (1.1 + (1 - p) * 2.6) * (BW / 1600);
          // Two passes at scales that never line up, so the tile's repeat cannot be seen.
          const solid = Math.pow(Math.max(0, 1 - p * 1.8), 1.1);
          pat.setTransform(new DOMMatrix().scale(cell).translate(nox, noy));
          g.fillStyle = pat;
          g.globalAlpha = solid;
          g.fillRect(0, 0, BW, BH);
          pat.setTransform(new DOMMatrix().rotate(31).scale(cell * 1.618).translate(noy, nox));
          g.globalAlpha = solid * 0.5;
          g.fillRect(0, 0, BW, BH);
          g.globalCompositeOperation = "overlay";
          g.globalAlpha = Math.pow(1 - p, 1.15) * 0.9;
          g.fillRect(0, 0, BW, BH);
          g.globalCompositeOperation = "source-over";
          g.globalAlpha = 1;
        }
      }
    };

    let tx = 0;
    let ty = 0;
    let px = 0;
    let py = 0;
    // Buffer to screen: the far part moves a little, the foreground (the lower half) more.
    const paint = () => {
      pg.imageSmoothingQuality = "high";
      const top = Math.round(H * 0.5);
      pg.drawImage(buf, M + px * M * 0.3, M + py * M * 0.3, W, top, 0, 0, W, top);
      const N = 64;
      for (let i = 0; i < N; i++) {
        const y0 = top + Math.floor(((H - top) * i) / N);
        const y1 = top + Math.floor(((H - top) * (i + 1)) / N);
        const d = 0.3 + 0.7 * ss(0.5, 1, (y0 + y1) / 2 / H);
        pg.drawImage(buf, M + px * M * d, M + py * M * 0.3 + y0, W, y1 - y0, 0, y0, W, y1 - y0);
      }
    };

    let airA = still.current ? 1 : 0;
    let last = performance.now();
    let lastStep = -1;
    let lastClock = -1;
    let raf = 0;
    const drawAir = (now: number, dt: number) => {
      ag.setTransform(ak, 0, 0, ak, 0, 0);
      ag.clearRect(0, 0, AW, AH);
      const sh = shots[shotRef.current];
      const kind = sh.air ?? "none";
      airA += ((prog.current > 0.72 ? 1 : 0) - airA) * (still.current ? 1 : 0.05);
      if (kind === "none" || airA < 0.01) return;
      const u = Math.max(0.7, AW / 1440);
      const t = now / 1000;
      if (kind === "snow") {
        for (let i = 0; i < FL; i++) {
          const z = flakes[i * 4 + 2];
          let y = flakes[i * 4 + 1] + dt * (0.012 + z * z * 0.05);
          let x = flakes[i * 4] + dt * (Math.sin(t * 0.5 + flakes[i * 4 + 3]) * 0.008 - 0.006 - z * 0.01);
          if (y > 1.08) y = -0.08;
          if (x < -0.08) x = 1.08;
          flakes[i * 4] = x;
          flakes[i * 4 + 1] = y;
          const size = (2.2 + z * z * z * 44) * u;
          ag.globalAlpha = airA * (0.62 - z * 0.5);
          ag.drawImage(flake, x * AW - px * (8 + z * 58) - size / 2, y * AH - py * (4 + z * 22) - size / 2, size, size);
        }
      } else {
        ag.lineCap = "round";
        for (let b = 0; b < 3; b++) {
          ag.beginPath();
          for (let i = b; i < DR; i += 3) {
            const z = drops[i * 3 + 2];
            const v = 0.9 + z * 1.5;
            let y = drops[i * 3 + 1] + dt * v;
            let x = drops[i * 3] - dt * v * 0.17;
            if (y > 1.1) {
              y = -0.1;
              x = drops[i * 3] + 0.2;
              if (x > 1.3) x -= 1.3;
            }
            drops[i * 3] = x;
            drops[i * 3 + 1] = y;
            const len = (16 + z * 90) * u;
            const X = x * AW - px * (10 + z * 60);
            const Y = y * AH - py * (4 + z * 20);
            ag.moveTo(X, Y);
            ag.lineTo(X - len * 0.17, Y + len);
          }
          ag.globalAlpha = airA * (0.1 + b * 0.07);
          ag.lineWidth = 0.8 + b * 0.5;
          ag.strokeStyle = "#dff3f0";
          ag.stroke();
        }
      }
      ag.globalAlpha = 1;
    };

    const frame = (now: number, once?: boolean) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const j = job.current;
      if (j) {
        const t = now - j.t0;
        if (t < j.lead) prog.current = j.from * Math.max(0, 1 - t / j.lead) * 0.6;
        else {
          if (!j.swapped) {
            j.swapped = true;
            shotRef.current = j.to;
            zoom = 1;
            airA = 0;
            setShot(j.to);
            setSeed(j.seed);
          }
          prog.current = Math.min(1, (t - j.lead) / GEN);
          if (prog.current >= 1) {
            job.current = null;
            doneAt.current = now;
            setBusy(false);
            setTook(((GEN + ((j.seed * 7) % 5) * 60 - 120) / 1000).toFixed(1));
            blip("tick");
          }
        }
        // It moves in steps, like a sampler's preview, not as a smooth fade.
        const n = stepsRef.current;
        const st = Math.floor(prog.current * n + 0.0001);
        if (st !== lastStep) {
          lastStep = st;
          prog.current = j.swapped ? st / n : prog.current;
          dirty.current = true;
          setStep(j.swapped ? st : Math.round(prog.current * n));
        }
      } else if (shots[shotRef.current].mode === "Video" && !still.current && doneAt.current) {
        // A finished video shot pushes in slowly; the timecode runs with it.
        const s = (now - doneAt.current) / 1000;
        const z = 1 + 0.07 * ss(0, 10, s);
        if (z !== zoom) {
          zoom = z;
          dirty.current = true;
        }
        const sec = Math.min(10, Math.floor(s));
        if (sec !== lastClock) {
          lastClock = sec;
          setClock(sec);
        }
      }
      const mx = (tx - px) * 0.06;
      const my = (ty - py) * 0.06;
      px += mx;
      py += my;
      if (dirty.current) build();
      if (dirty.current || Math.abs(mx) + Math.abs(my) > 0.0004) paint();
      dirty.current = false;
      drawAir(now, still.current ? 0 : dt);
      if (!once && visible.current && !still.current) raf = requestAnimationFrame((n) => frame(n));
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible.current && !still.current) {
        last = performance.now();
        raf = requestAnimationFrame((n) => frame(n));
      }
    });
    io.observe(el);
    // Reduced motion: no loop, but a new take still has to appear when asked for.
    const poke = still.current ? window.setInterval(() => dirty.current && frame(performance.now(), true), 200) : 0;

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const leave = () => {
      tx = 0;
      ty = 0;
    };
    if (!still.current) {
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(poke);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [shots, blip]);

  // The demo: make the first shot, hold, type the next prompt, generate, repeat.
  // It waits while someone is typing their own prompt or has just asked for a take.
  // (A member can remove this effect: the page then only generates when asked.)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (own !== null) return;
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        const t0 = performance.now();
        const tick = () => {
          if (cancelled) return;
          const idle = performance.now() - lastUser.current > GEN + HOLD;
          if (!visible.current || document.hidden || !idle || performance.now() - t0 < ms) timers.push(window.setTimeout(tick, 120));
          else res();
        };
        timers.push(window.setTimeout(tick, Math.min(ms, 120)));
      });
    const loop = async () => {
      if (prog.current <= 0) {
        // First visit: the screen starts as noise and the first shot grows out of it at once.
        const im = imgs.current[shotRef.current];
        for (let i = 0; i < 12 && !(im && im.complete); i++) await wait(100);
        if (cancelled) return;
        generate(shotRef.current);
        await wait(GEN + HOLD);
      } else await wait(1600);
      while (!cancelled) {
        const next = (shotRef.current + 1) % shots.length;
        const text = shots[next].prompt;
        if (text !== shots[shotRef.current].prompt) {
          const old = shots[shotRef.current].prompt;
          for (let c = old.length; c >= 0; c -= 4) {
            await wait(12);
            if (cancelled) return;
            setTyped(old.slice(0, Math.max(0, c)));
          }
          for (let c = 1; c <= text.length; c++) {
            await wait(22 + ((c * 7) % 5) * 7);
            if (cancelled) return;
            setTyped(text.slice(0, c));
          }
          await wait(380);
        }
        if (cancelled) return;
        generate(next);
        await wait(LEAD + GEN + HOLD);
      }
    };
    void loop();
    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [own, shots, generate]);

  useEffect(() => () => void audio.current?.close(), []);

  // If `start` changes later (a control, a tab), make that shot.
  const firstSeen = useRef(first);
  useEffect(() => {
    if (firstSeen.current === first) return;
    firstSeen.current = first;
    lastUser.current = performance.now();
    setOwn(null);
    setTyped(shots[first].prompt);
    generate(first);
  }, [first, shots, generate]);

  // Another take of the same prompt: the next shot that shares it.
  const retake = () => {
    armed.current = true;
    lastUser.current = performance.now();
    const cur = shotRef.current;
    let to = cur;
    for (let k = 1; k < shots.length; k++) {
      const i = (cur + k) % shots.length;
      if (shots[i].prompt === shots[cur].prompt) {
        to = i;
        break;
      }
    }
    generate(to);
  };

  // Image or Video: the next shot of that kind, with its prompt.
  const pickMode = (m: Mode) => {
    armed.current = true;
    lastUser.current = performance.now();
    for (let k = 1; k <= shots.length; k++) {
      const i = (shotRef.current + k) % shots.length;
      if (shots[i].mode === m) {
        setOwn(null);
        setTyped(shots[i].prompt);
        generate(i);
        return;
      }
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    armed.current = true;
    lastUser.current = performance.now();
    const text = (own ?? typed).trim().toLowerCase();
    // The shot whose prompt shares most words with what was typed; a tie goes to the one not on screen.
    let best = (shotRef.current + 1) % shots.length;
    let score = -1;
    shots.forEach((s, i) => {
      const words = s.prompt.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
      const sc = words.filter((w) => text.includes(w)).length * 2 + (i === shotRef.current ? 0 : 1);
      if (sc > score) {
        score = sc;
        best = i;
      }
    });
    generate(best);
  };

  const value = own ?? typed;
  const n = Math.max(1, Math.min(60, Math.round(steps)));
  const at = busy ? Math.min(n, step) : n;

  return (
    <div ref={root} className="nv-root" onPointerDown={() => (armed.current = true)} onKeyDown={() => (armed.current = true)}>
      <style>{css}</style>
      <button type="button" className="nv-stage" onClick={retake} aria-label="Make another take of this prompt">
        <canvas ref={pic} className="nv-pic" aria-hidden />
        <canvas ref={air} className="nv-air" aria-hidden />
      </button>
      <div className="nv-shade" aria-hidden />
      <div className="nv-grain" aria-hidden />

      <header className="nv-nav">
        <a className="nv-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
          </svg>
          {brand}
        </a>
        <nav className="nv-links" aria-label="Main">
          <a href="#">Gallery</a>
          <a href="#">Video</a>
          <a href="#">API</a>
          <a href="#">Pricing</a>
        </nav>
        <a className="nv-signin" href="#">
          Sign in
        </a>
      </header>

      <p className="nv-hud" aria-hidden>
        <span>
          {mode === "Video" ? (
            <>
              <i className={busy ? "" : "is-on"} />
              0:{String(busy ? 0 : clock).padStart(2, "0")} / 0:10 · 1920×1080 · 24 fps
            </>
          ) : (
            <>2048×1365 · {n} steps · upscaled to 4K</>
          )}
        </span>
        <span className="nv-tip">Click the picture for another take</span>
      </p>

      <div className="nv-band">
        <div className="nv-row">
          <h1 className="nv-title">
            <span>From one sentence</span> <span>to a finished shot.</span>
          </h1>
          <div className="nv-side">
            <p className="nv-sub">
              {brand} {version} makes 4K stills and ten-second shots with sound, and it finally gets hands right.
              <span> The picture behind this line was made on this page, from the prompt below.</span>
            </p>
            <div className="nv-actions">
              <button type="button" className="nv-cta" onClick={onCta}>
                {cta}
              </button>
              <a className="nv-link" href="#">
                Read the model card
              </a>
            </div>
          </div>
        </div>

        <form className="nv-bar" onSubmit={submit}>
          <span className="nv-mode" role="group" aria-label="What to make">
            {(["Image", "Video"] as Mode[]).map((m) => (
              <button key={m} type="button" aria-pressed={mode === m} onClick={() => pickMode(m)}>
                {m}
              </button>
            ))}
          </span>
          <label className="nv-field">
            <span className="nv-sr">Describe what to make</span>
            <input
              value={value}
              onChange={(e) => setOwn(e.target.value)}
              onFocus={() => setOwn((o) => o ?? typed)}
              onBlur={() => setOwn((o) => (o && o.trim() && o !== typed ? o : null))}
              placeholder="Describe a picture or a shot…"
              spellCheck={false}
              autoComplete="off"
            />
          </label>
          <span className="nv-meter" role="img" aria-label={busy ? `Step ${at} of ${n}` : `Done in ${took} seconds`}>
            <span className="nv-count" aria-hidden>
              {busy ? `${String(at).padStart(2, "0")}/${n}` : `${took} s`}
            </span>
            <span className="nv-ruler" aria-hidden>
              {Array.from({ length: n }, (_, i) => (
                <i key={i} data-on={i < at || undefined} />
              ))}
            </span>
          </span>
          <button type="button" className="nv-seed" onClick={retake} aria-label={`Seed ${seed}. Make another take.`}>
            seed {seed}
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M13 8a5 5 0 1 1-1.6-3.7M13 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="submit" className={`nv-go${busy ? " is-busy" : ""}`} aria-label="Generate">
            <span>Generate</span>
            <svg viewBox="0 0 20 20" aria-hidden>
              <path d="M10 15V5M5.5 9.5 10 5l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');

.nv-root {
  --nv-ink: #f5f5f2; --nv-mute: rgba(245,245,242,.74);
  container-type: size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #0b0c10; color: var(--nv-ink);
  font-family: "Geist", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.nv-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

/* The picture is the page: one button, so a click anywhere on it asks for another take. */
.nv-stage { position: absolute; inset: 0; z-index: 0; padding: 0; border: 0; background: none; cursor: pointer; display: block; width: 100%; height: 100%; }
.nv-stage:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: -6px; }
.nv-pic, .nv-air { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.nv-shade {
  position: absolute; inset: 0; z-index: 1; pointer-events: none;
  background:
    linear-gradient(180deg, rgba(6,7,10,.62) 0%, rgba(6,7,10,0) 17%),
    linear-gradient(0deg, rgba(6,7,10,.9) 0%, rgba(6,7,10,.72) 20%, rgba(6,7,10,.3) 40%, rgba(6,7,10,0) 58%),
    radial-gradient(90% 70% at 0% 100%, rgba(6,7,10,.5), rgba(6,7,10,0) 70%);
}
.nv-grain {
  position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: .16; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

.nv-nav { position: absolute; z-index: 3; inset: 26px 40px auto; display: flex; align-items: center; gap: 32px; pointer-events: none; }
.nv-nav > * { pointer-events: auto; }
.nv-brand { display: inline-flex; align-items: center; gap: 10px; color: inherit; text-decoration: none; font-weight: 600; font-size: 19px; letter-spacing: -.03em; }
.nv-brand svg { width: 20px; height: 20px; }
.nv-links { display: flex; gap: 26px; margin-left: 14px; font-size: 14.5px; }
.nv-links a, .nv-signin, .nv-link { color: var(--nv-mute); text-decoration: none; transition: color .2s; }
.nv-links a:hover, .nv-signin:hover, .nv-link:hover { color: #fff; }
.nv-signin { margin-left: auto; font-size: 14.5px; }
.nv-root a:focus-visible, .nv-bar button:focus-visible, .nv-cta:focus-visible { outline: 2px solid var(--nv-ink); outline-offset: 3px; border-radius: 8px; }

/* Small, quiet readings in the corner of the frame. */
.nv-hud {
  position: absolute; z-index: 2; left: 40px; top: 86px; margin: 0; display: grid; gap: 7px; justify-items: start; pointer-events: none;
  font: 400 12px/1 "Geist Mono", ui-monospace, monospace; color: rgba(245,245,242,.7); font-variant-numeric: tabular-nums;
}
.nv-hud span { display: inline-flex; align-items: center; gap: 8px; }
.nv-hud i { width: 7px; height: 7px; border-radius: 50%; background: rgba(245,245,242,.4); }
.nv-hud i.is-on { background: #ff4a3d; animation: nv-blink 1.2s steps(2) infinite; }
@keyframes nv-blink { 50% { opacity: .25; } }
.nv-hud .nv-tip { color: rgba(245,245,242,.5); }

/* The words and the prompt, along the bottom. */
.nv-band { position: absolute; z-index: 3; left: 40px; right: 40px; bottom: 34px; display: grid; gap: 28px; pointer-events: none; }
.nv-band > * > *, .nv-bar { pointer-events: auto; }
.nv-row { display: flex; align-items: flex-end; justify-content: space-between; gap: 48px; }
.nv-title { margin: 0; font-weight: 500; font-size: clamp(36px, 4.7cqi, 76px); line-height: 1; letter-spacing: -.045em; text-shadow: 0 2px 30px rgba(0,0,0,.35); }
.nv-title span { display: block; animation: nv-up 1.1s cubic-bezier(.2,.8,.2,1) both; }
.nv-title span + span { animation-delay: .1s; }
@keyframes nv-up { from { opacity: 0; transform: translateY(22px); filter: blur(10px); } }
.nv-side { width: min(410px, 34cqi); flex: none; padding-bottom: 4px; animation: nv-up 1.1s .2s cubic-bezier(.2,.8,.2,1) both; }
.nv-sub { margin: 0; font-size: 15.5px; line-height: 1.5; color: var(--nv-mute); }
.nv-actions { display: flex; align-items: center; gap: 20px; margin-top: 18px; }
.nv-cta {
  height: 46px; padding: 0 22px; border-radius: 999px; border: 0; cursor: pointer; font: inherit; font-size: 15px; font-weight: 500;
  background: var(--nv-ink); color: #0a0a0a; transition: transform .3s cubic-bezier(.3,1.5,.5,1), background .2s;
}
.nv-cta:hover { background: #fff; }
.nv-cta:active { transform: scale(.96); }
.nv-link { font-size: 15px; text-decoration: underline; text-underline-offset: 5px; text-decoration-color: rgba(245,245,242,.35); }

.nv-bar {
  display: flex; align-items: center; gap: 14px; height: 64px; padding: 0 9px 0 10px; border-radius: 20px;
  background: rgba(16,17,21,.58); color: var(--nv-ink);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 0 0 1px rgba(255,255,255,.12), 0 30px 60px -20px rgba(0,0,0,.8);
  backdrop-filter: blur(26px) saturate(1.5); -webkit-backdrop-filter: blur(26px) saturate(1.5);
  animation: nv-pop 1s .3s cubic-bezier(.3,1.3,.5,1) both;
}
@keyframes nv-pop { from { opacity: 0; transform: translateY(14px) scale(.985); } }
.nv-mode { display: inline-flex; padding: 3px; border-radius: 13px; background: rgba(255,255,255,.07); flex: none; }
.nv-mode button { height: 38px; padding: 0 13px; border: 0; border-radius: 10px; cursor: pointer; font: inherit; font-size: 13.5px; font-weight: 500; color: var(--nv-mute); background: none; transition: background .3s, color .3s; }
.nv-mode button:hover { color: #fff; }
.nv-mode button[aria-pressed="true"] { background: rgba(255,255,255,.16); color: var(--nv-ink); }
.nv-field { flex: 1; min-width: 0; display: flex; align-items: center; font: 400 15px/1 "Geist Mono", ui-monospace, monospace; }
.nv-field input { width: 100%; height: 44px; border: 0; outline: 0; background: transparent; color: var(--nv-ink); font: inherit; padding: 0 4px; text-overflow: ellipsis; caret-color: var(--nv-ink); }
.nv-field input::placeholder { color: rgba(245,245,242,.42); }
.nv-meter { display: inline-flex; align-items: center; gap: 12px; flex: none; }
.nv-count { min-width: 44px; text-align: right; font: 400 12px/1 "Geist Mono", ui-monospace, monospace; color: var(--nv-mute); font-variant-numeric: tabular-nums; }
.nv-ruler { display: inline-flex; align-items: center; gap: 2px; height: 14px; }
.nv-ruler i { width: 2px; height: 8px; border-radius: 1px; background: rgba(245,245,242,.22); transition: height .25s cubic-bezier(.3,1.6,.5,1), background .2s; }
.nv-ruler i[data-on] { height: 14px; background: var(--nv-ink); }
.nv-seed {
  display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 12px; border-radius: 11px; border: 0; cursor: pointer; flex: none;
  font: 400 12px/1 "Geist Mono", ui-monospace, monospace; color: var(--nv-mute); background: rgba(255,255,255,.07); font-variant-numeric: tabular-nums;
  transition: background .2s, color .2s, transform .25s cubic-bezier(.3,1.5,.5,1);
}
.nv-seed svg { width: 13px; height: 13px; transition: transform .5s cubic-bezier(.3,1.4,.5,1); }
.nv-seed:hover { background: rgba(255,255,255,.14); color: #fff; }
.nv-seed:hover svg { transform: rotate(180deg); }
.nv-seed:active { transform: scale(.95); }
.nv-go {
  flex: none; display: inline-flex; align-items: center; gap: 8px; height: 46px; padding: 0 14px 0 18px; border-radius: 14px; border: 0; cursor: pointer;
  font: inherit; font-size: 14.5px; font-weight: 500; background: var(--nv-ink); color: #0a0a0a; transition: transform .3s cubic-bezier(.3,1.6,.5,1), background .2s;
}
.nv-go svg { width: 18px; height: 18px; }
.nv-go:hover { background: #fff; }
.nv-go:active { transform: scale(.94); transition-duration: .08s; }
.nv-go.is-busy { animation: nv-press .5s cubic-bezier(.3,1.6,.5,1); }
@keyframes nv-press { 30% { transform: scale(.92); } }

@container (max-height: 720px) {
  .nv-sub span { display: none; }
  .nv-title { font-size: clamp(34px, 4.1cqi, 60px); }
  .nv-band { gap: 22px; bottom: 26px; }
}
@container (max-width: 1100px) {
  .nv-links { display: none; }
  .nv-sub span { display: none; }
  .nv-mode { display: none; }
  .nv-bar { padding-left: 16px; }
}
@container (max-width: 820px) {
  .nv-row { flex-direction: column; align-items: flex-start; gap: 16px; }
  .nv-side { width: auto; max-width: 520px; }
  .nv-title { font-size: clamp(36px, 7.4cqi, 60px); }
}
@container (max-width: 640px) {
  .nv-nav { inset: 18px 20px auto; }
  .nv-hud { left: 20px; top: 64px; font-size: 11px; }
  .nv-hud .nv-tip { display: none; }
  .nv-shade {
    background:
      linear-gradient(180deg, rgba(6,7,10,.6) 0%, rgba(6,7,10,0) 16%),
      linear-gradient(0deg, rgba(6,7,10,.94) 0%, rgba(6,7,10,.84) 30%, rgba(6,7,10,.4) 48%, rgba(6,7,10,0) 62%);
  }
  .nv-band { left: 20px; right: 20px; bottom: 20px; gap: 20px; }
  .nv-row { gap: 12px; }
  .nv-title { font-size: 9.6cqi; line-height: 1.02; }
  .nv-sub { font-size: 14.5px; line-height: 1.45; }
  .nv-actions { margin-top: 14px; gap: 18px; }
  .nv-cta { height: 44px; }
  .nv-bar { flex-wrap: wrap; gap: 6px 10px; height: auto; padding: 8px 8px 10px 14px; border-radius: 18px; }
  .nv-field { order: 1; flex: 1 0 calc(100% - 60px); font-size: 14px; }
  .nv-go { order: 2; width: 44px; height: 44px; padding: 0; justify-content: center; }
  .nv-go span { display: none; }
  .nv-meter { order: 3; flex: 1; justify-content: flex-start; }
  .nv-count { min-width: 0; text-align: left; }
  .nv-seed { order: 4; height: 30px; padding: 0 6px 0 9px; background: none; }
}
@media (prefers-reduced-motion: reduce) {
  .nv-title span, .nv-side, .nv-bar, .nv-hud i.is-on, .nv-go.is-busy { animation: none; }
  .nv-ruler i, .nv-seed svg, .nv-cta, .nv-go { transition: none; }
}
`;
