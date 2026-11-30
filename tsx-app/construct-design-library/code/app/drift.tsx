"use client";
// Construct Design · drift. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=drift

/**
 * DRIFT · iPhone app screen (Health)
 *
 * Last night as a place. The whole screen is one landscape painted in code:
 * the front ridge IS the night's sleep (awake is a peak, REM a high shoulder,
 * light sleep the hills, and deep sleep the valleys, where still water
 * collects). A small light rides the ridge at the minute you are looking at,
 * and the sky above it is that minute's sky: stars and a moon crossing at
 * 3 a.m., first colour at five, the sun behind the far range by seven.
 *
 * Three things to do, and they feel different:
 *   1. Drag the land sideways to scrub the night. It has weight: flick it and
 *      it keeps going, and each quarter of an hour ticks past like a detent
 *      (a soft note, lower the deeper you were asleep).
 *   2. Tap a stage in the glass bar (Deep, REM, Light, Awake): its stretches
 *      light up along the ridge and the light flies to the next one.
 *   3. Tap the round button: the whole night squeezes into one screen, and
 *      the big clock rolls over into the total. Drag across it to read it.
 *
 * Left alone it drifts through the night on its own, towards morning.
 *
 * One file, React only, no pictures: the landscape is a <canvas>.
 *
 *   <Drift />
 *   <Drift score={91} glow="#ff9f9a" />
 *
 * Props
 *   score   the sleep score in the top pill, 0–99                    86
 *   glow    the colour of dawn, the light and a lit stage            "#ffb27a"
 *   sound   detent notes while scrubbing, a chord on a stage         true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: the landscape is a slider (←/→ 5 min, Shift 15, Home/End); Tab
 * reaches the stages and the zoom button.
 * Reduced motion: no drifting, twinkling or flying; it jumps where you ask.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  score?: number;
  glow?: string;
  sound?: boolean;
};

type Stage = "awake" | "rem" | "light" | "deep";

// The night, 23:18 → 07:02, in minutes per stage. A note where the moment deserves one.
const NIGHT: [Stage, number, string?][] = [
  ["awake", 9, "Lights out. You were asleep nine minutes later."],
  ["light", 16],
  ["deep", 44, "Deep sleep, 44 minutes. The longest stretch of the night."],
  ["light", 12],
  ["rem", 11, "The first dream. Short, as the first one always is."],
  ["light", 22],
  ["deep", 38],
  ["light", 14],
  ["rem", 19],
  ["awake", 4, "Awake for four minutes. You won't remember it."],
  ["light", 26],
  ["deep", 31],
  ["light", 18],
  ["rem", 27],
  ["light", 24],
  ["deep", 23, "The last deep sleep. From here the night gets lighter."],
  ["light", 15],
  ["rem", 31],
  ["awake", 5, "Awake for five minutes, around first light."],
  ["light", 21],
  ["rem", 34, "The long dream before waking: 34 minutes of REM."],
  ["light", 17],
  ["awake", 3, "Up at 07:02, eight minutes before the alarm."],
];
const BED = 23 * 60 + 18;
const STAGES: Stage[] = ["deep", "rem", "light", "awake"];
const NAME: Record<Stage, string> = { deep: "Deep sleep", rem: "REM sleep", light: "Light sleep", awake: "Awake" };
const SHORT: Record<Stage, string> = { deep: "Deep", rem: "REM", light: "Light", awake: "Awake" };
const NOTE: Record<Stage, string> = {
  deep: "Heart rate at its lowest. The body repairs here.",
  rem: "Dreaming. Breath a little uneven, eyes moving.",
  light: "Easy to wake, body cooling down.",
  awake: "Awake, briefly.",
};
const LEVEL: Record<Stage, number> = { awake: 0.95, rem: 0.67, light: 0.43, deep: 0.05 };
const PULSE: Record<Stage, number> = { awake: 66, rem: 59, light: 55, deep: 50 };
const DEPTH: Record<Stage, number> = { awake: 0, rem: 1, light: 2, deep: 3 };

type Seg = { stage: Stage; t0: number; t1: number; note: string };
const SEGS: Seg[] = [];
{
  let t = 0;
  for (const [stage, min, note] of NIGHT) {
    SEGS.push({ stage, t0: t, t1: t + min, note: note ?? NOTE[stage] });
    t += min;
  }
}
const TOTAL = SEGS[SEGS.length - 1].t1;
const SUM = (s: Stage) => SEGS.filter((x) => x.stage === s).reduce((a, x) => a + x.t1 - x.t0, 0);
const segAt = (t: number) => SEGS.find((s) => t < s.t1) ?? SEGS[SEGS.length - 1];

// The ridge: each stage's altitude, softened into slopes, with rougher ground the lighter the sleep.
const PAD = 110;
const STEP = 0.5;
const ALT = (() => {
  const n = Math.round((TOTAL + PAD * 2) / STEP) + 1;
  let a = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = -PAD + i * STEP;
    a[i] = t < 0 || t >= TOTAL ? 0.9 : LEVEL[segAt(t).stage];
  }
  for (let pass = 0; pass < 3; pass++) {
    const b = new Float32Array(n);
    const r = 5;
    for (let i = 0; i < n; i++) {
      let s = 0;
      for (let k = -r; k <= r; k++) s += a[Math.max(0, Math.min(n - 1, i + k))];
      b[i] = s / (r * 2 + 1);
    }
    a = b;
  }
  for (let i = 0; i < n; i++) {
    const t = -PAD + i * STEP;
    const rough = Math.sin(t * 0.83 + 1.1) * 0.5 + Math.sin(t * 0.31 + 4.2) * 0.35 + Math.sin(t * 1.9 + 0.3) * 0.15;
    a[i] += rough * (0.006 + 0.075 * Math.max(0, a[i] - 0.12));
  }
  return a;
})();
const altAt = (t: number) => {
  const f = Math.max(0, Math.min(ALT.length - 1.001, (t + PAD) / STEP));
  const i = Math.floor(f);
  return ALT[i] + (ALT[i + 1] - ALT[i]) * (f - i);
};
// Pines on the hills of light sleep and REM (none on the peaks, none by the water).
const PINES = (() => {
  let s = 7919;
  const r = () => ((s = (s * 48271) % 2147483647) / 2147483647);
  const out: { t: number; h: number }[] = [];
  for (let t = -PAD + 4; t < TOTAL + PAD - 4; t += 0.9 + r() * 2.6) {
    const a = altAt(t);
    const keep = r();
    if (a > 0.3 && a < 0.8 && keep < 0.62) out.push({ t, h: 5 + r() * r() * 11 });
  }
  return out;
})();
const pulseAt = (t: number) => Math.round(PULSE[segAt(t).stage] + 2.4 * Math.sin(t * 0.21) + 1.6 * Math.sin(t * 0.057 + 1));

// The screen, and where things sit on it.
const W = 393;
const H = 852;
const CX = 196.5;
const INSET = 26;
const PPM_IN = 3.1;
const PPM_OUT = (W - INSET * 2) / TOTAL;
const Y0 = 706;
const AMP = 196;
const WATER = Y0 - 0.2 * AMP;

type RGB = [number, number, number];
const rgb = (h: string): RGB => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(h.trim());
  if (!m) return [255, 178, 122];
  const s = m[1].length === 3 ? m[1].replace(/./g, "$&$&") : m[1];
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)];
};
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const col = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const smooth = (a: number, b: number, v: number) => {
  const k = clamp((v - a) / (b - a), 0, 1);
  return k * k * (3 - 2 * k);
};

// The sky by the fraction of the night gone: petrol dark, then the dawn colour comes up from the horizon.
function skyAt(u: number, glow: RGB) {
  const keys: { u: number; top: RGB; mid: RGB; low: RGB }[] = [
    { u: 0, top: [3, 22, 32], mid: [8, 50, 64], low: [40, 112, 118] },
    { u: 0.4, top: [1, 11, 18], mid: [4, 32, 44], low: [22, 86, 98] },
    { u: 0.62, top: [4, 26, 38], mid: [16, 62, 78], low: [78, 128, 126] },
    { u: 0.8, top: [12, 46, 66], mid: mix([112, 100, 122], glow, 0.26), low: mix(glow, [236, 150, 112], 0.4) },
    { u: 1, top: [30, 76, 104], mid: mix([176, 126, 132], glow, 0.5), low: mix(glow, [255, 238, 196], 0.62) },
  ];
  let i = 0;
  while (i < keys.length - 2 && u > keys[i + 1].u) i++;
  const a = keys[i];
  const b = keys[i + 1];
  const k = clamp((u - a.u) / (b.u - a.u), 0, 1);
  return { top: mix(a.top, b.top, k), mid: mix(a.mid, b.mid, k), low: mix(a.low, b.low, k), night: 1 - smooth(0.62, 0.92, u), dawn: smooth(0.62, 1, u) };
}

// Fixed stars (seeded, so the server and the browser agree).
const STARS = (() => {
  let s = 20261118;
  const r = () => ((s = (s * 48271) % 2147483647) / 2147483647);
  return Array.from({ length: 150 }, () => ({ x: r() * 470, y: r() * r() * 520, r: 0.35 + r() * r() * 1.25, ph: r() * 6.28, sp: 0.6 + r() * 1.8 }));
})();

const ridged = (x: number, f: number, p: number) => 1 - Math.abs(Math.sin(x * f + p));
const RANGES = [
  { base: 546, amp: 118, par: 0.1, k: 0.3, h: (x: number) => 0.56 * ridged(x, 0.0061, 0.9) + 0.3 * ridged(x, 0.0149, 2.2) + 0.14 * ridged(x, 0.041, 4) },
  { base: 572, amp: 88, par: 0.22, k: 0.52, h: (x: number) => 0.5 * ridged(x, 0.0083, 2.6) + 0.34 * ridged(x, 0.021, 0.4) + 0.16 * ridged(x, 0.057, 1.3) },
  { base: 604, amp: 62, par: 0.42, k: 0.74, h: (x: number) => 0.5 + 0.3 * Math.sin(x * 0.012 + 1.4) + 0.14 * Math.sin(x * 0.031 + 3) + 0.06 * Math.sin(x * 0.083) },
];

type Sim = {
  c: number; v: number; fly: number | null; slow: boolean;
  z: number; zv: number; zT: number;
  orbY: number; orbV: number; sel: Stage | null; selA: number;
  drag: { x: number; t: number } | null; touched: number; user: boolean; lastQ: number;
};

function paint(ctx: CanvasRenderingContext2D, s: Sim, glow: RGB, time: number, still: boolean) {
  const u = clamp(s.c / TOTAL, 0, 1);
  const sky = skyAt(u, glow);
  const dark: RGB = mix([2, 15, 21], [24, 26, 38], sky.dawn * 0.8);
  const ppm = PPM_OUT * Math.pow(PPM_IN / PPM_OUT, s.z);
  const px = lerp(INSET + s.c * PPM_OUT, CX, clamp(s.z, 0, 1));
  const sx = (t: number) => px + (t - s.c) * ppm;
  const pan = s.c * PPM_IN;

  // sky
  let g = ctx.createLinearGradient(0, 0, 0, 650);
  g.addColorStop(0, col(sky.top));
  g.addColorStop(0.5, col(sky.mid));
  g.addColorStop(1, col(sky.low));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // stars
  if (sky.night > 0.02) {
    ctx.fillStyle = "#fff";
    for (const st of STARS) {
      const x = ((((st.x - pan * 0.035) % 470) + 470) % 470) - 30;
      const tw = still ? 0.8 : 0.62 + 0.38 * Math.sin(time * st.sp + st.ph);
      ctx.globalAlpha = sky.night * tw * (0.35 + 0.65 * (1 - st.y / 560));
      ctx.beginPath();
      ctx.arc(x, st.y + 8, st.r, 0, 6.2832);
      ctx.fill();
    }
    // a shooting star, now and then
    const beat = time % 11;
    if (!still && beat < 0.8 && sky.night > 0.6) {
      const k = beat / 0.8;
      const seed = Math.floor(time / 11);
      const x0 = 60 + ((seed * 97) % 220);
      const y0 = 90 + ((seed * 53) % 120);
      const sg = ctx.createLinearGradient(x0 + k * 130, y0 + k * 46, x0 + k * 130 - 70, y0 + k * 46 - 25);
      sg.addColorStop(0, "rgba(255,255,255,.9)");
      sg.addColorStop(1, "rgba(255,255,255,0)");
      ctx.globalAlpha = Math.sin(k * 3.1416) * sky.night;
      ctx.strokeStyle = sg;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x0 + k * 130, y0 + k * 46);
      ctx.lineTo(x0 + k * 130 - 70, y0 + k * 46 - 25);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  // the sun coming up behind the far range
  if (sky.dawn > 0.01) {
    const sxn = 292 - (u - 0.9) * 260;
    const far = RANGES[0];
    const crest = far.base - far.amp * far.h(sxn + pan * far.par + 900);
    const sun = ctx.createRadialGradient(sxn, crest, 0, sxn, crest, 330);
    sun.addColorStop(0, col(mix(glow, [255, 244, 214], 0.6), 0.85 * sky.dawn));
    sun.addColorStop(0.35, col(glow, 0.36 * sky.dawn));
    sun.addColorStop(1, col(glow, 0));
    ctx.fillStyle = sun;
    ctx.fillRect(0, 200, W, 500);
    const rise = smooth(0.9, 1, u);
    if (rise > 0) {
      ctx.fillStyle = col([255, 247, 224], 0.95);
      ctx.beginPath();
      ctx.arc(sxn, crest + 26 - rise * 38, 21, 0, 6.2832);
      ctx.fill();
    }
  }

  // the moon, crossing
  const mx = 70 + u * 330;
  const my = 470 - Math.sin(Math.PI * clamp(u * 1.04, 0, 1)) * 112;
  const ma = 1 - sky.dawn * 0.75;
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const halo = ctx.createRadialGradient(mx, my, 10, mx, my, 150);
  halo.addColorStop(0, col([150, 215, 215], 0.3 * ma));
  halo.addColorStop(0.3, col([90, 170, 180], 0.1 * ma));
  halo.addColorStop(1, col([60, 140, 160], 0));
  ctx.fillStyle = halo;
  ctx.fillRect(mx - 150, my - 150, 300, 300);
  ctx.restore();
  ctx.globalAlpha = ma;
  const disc = ctx.createRadialGradient(mx - 6, my - 7, 2, mx, my, 23);
  disc.addColorStop(0, "#fffdf4");
  disc.addColorStop(0.7, "#fbeed2");
  disc.addColorStop(1, "#ecd9b4");
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(mx, my, 22, 0, 6.2832);
  ctx.fill();
  ctx.fillStyle = "rgba(176,150,112,.2)";
  for (const [dx, dy, rr] of [[-7, -4, 5.5], [6, 7, 4], [6, -9, 2.6], [-3, 9, 2.2], [11, -1, 1.8]]) {
    ctx.beginPath();
    ctx.arc(mx + dx, my + dy, rr, 0, 6.2832);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // three far ranges, each paler than the one in front, with mist lying at their feet
  for (const r of RANGES) {
    const body = mix(sky.low, dark, r.k);
    g = ctx.createLinearGradient(0, r.base - r.amp, 0, r.base + 70);
    g.addColorStop(0, col(body));
    g.addColorStop(1, col(mix(body, sky.low, 0.42)));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-4, H);
    for (let x = -4; x <= W + 4; x += 4) ctx.lineTo(x, r.base - r.amp * r.h(x + pan * r.par + 900));
    ctx.lineTo(W + 4, H);
    ctx.fill();
  }
  {
    for (let i = 0; i < 3; i++) {
      const wx = ((((i * 190 + time * (5 + i * 3) - pan * 0.3) % 620) + 620) % 620) - 110;
      ctx.save();
      ctx.translate(wx, 618 + i * 14);
      ctx.scale(5.5, 1);
      const m = ctx.createRadialGradient(0, 0, 0, 0, 0, 26);
      m.addColorStop(0, col(mix(sky.low, [255, 255, 255], 0.25), 0.13));
      m.addColorStop(1, col(sky.low, 0));
      ctx.fillStyle = m;
      ctx.fillRect(-26, -26, 52, 52);
      ctx.restore();
    }
  }

  // still water at the level deep sleep falls below (the ridge covers it everywhere else)
  g = ctx.createLinearGradient(0, WATER, 0, WATER + 64);
  g.addColorStop(0, col(mix(sky.low, sky.mid, 0.15)));
  g.addColorStop(0.5, col(mix(sky.mid, dark, 0.3)));
  g.addColorStop(1, col(dark));
  ctx.fillStyle = g;
  ctx.fillRect(0, WATER, W, H - WATER);
  const lightX = sky.dawn > 0.5 ? 292 - (u - 0.9) * 260 : mx;
  const lightC: RGB = sky.dawn > 0.5 ? mix(glow, [255, 244, 214], 0.5) : [255, 240, 208];
  for (let i = 0; i < 7; i++) {
    const y = WATER + 3 + i * 3.6;
    const w = 5 + i * 1.5 + (still ? 0 : Math.sin(time * 1.7 + i * 1.3) * 3);
    const x = lightX + (still ? 0 : Math.sin(time * 1.1 + i * 2.1) * (1.5 + i * 0.5));
    ctx.fillStyle = col(lightC, 0.34 * (1 - i / 8));
    ctx.beginPath();
    ctx.ellipse(x, y, w, 0.7, 0, 0, 6.2832);
    ctx.fill();
  }
  ctx.fillStyle = col(mix(sky.low, [255, 255, 255], 0.35), 0.5);
  ctx.fillRect(0, WATER, W, 0.8);

  // the ridge: the night itself
  const ridge = new Path2D();
  const line = new Path2D();
  ridge.moveTo(-6, H);
  for (let x = -6; x <= W + 6; x += 2) {
    const y = Y0 - altAt(s.c + (x - px) / ppm) * AMP;
    ridge.lineTo(x, y);
    if (x === -6) line.moveTo(x, y);
    else line.lineTo(x, y);
  }
  ridge.lineTo(W + 6, H);
  g = ctx.createLinearGradient(0, Y0 - AMP, 0, H);
  g.addColorStop(0, col(mix(dark, sky.low, 0.2)));
  g.addColorStop(0.5, col(mix(dark, sky.low, 0.05)));
  g.addColorStop(1, col(mix(dark, [0, 0, 0], 0.35)));
  const crown = col(mix(dark, sky.low, 0.2));
  const grow = clamp(ppm / PPM_IN, 0.42, 1.1);
  ctx.fillStyle = crown;
  ctx.beginPath();
  for (const p of PINES) {
    const x = sx(p.t);
    if (x < -8 || x > W + 8) continue;
    const y = Y0 - altAt(p.t) * AMP + 1.5;
    const hh = p.h * grow;
    ctx.moveTo(x - hh * 0.3, y);
    ctx.lineTo(x, y - hh);
    ctx.lineTo(x + hh * 0.3, y);
  }
  ctx.fill();
  ctx.fillStyle = g;
  ctx.fill(ridge);
  ctx.strokeStyle = col(mix(sky.low, [255, 255, 255], 0.3), 0.36);
  ctx.lineWidth = 1;
  ctx.stroke(line);

  // the stage you asked for, lit along the crest
  if (s.sel && s.selA > 0.01) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.shadowColor = col(glow, 0.9);
    ctx.shadowBlur = 14;
    ctx.strokeStyle = col(mix(glow, [255, 255, 255], 0.25), s.selA);
    ctx.lineWidth = 2.6;
    for (const sg of SEGS) {
      if (sg.stage !== s.sel) continue;
      const a = sx(sg.t0);
      const b = sx(sg.t1);
      if (b < -10 || a > W + 10) continue;
      ctx.beginPath();
      const step = Math.max(1, (b - a) / 40);
      for (let x = a; x <= b + 0.01; x += step) {
        const y = Math.min(Y0 - altAt(s.c + (x - px) / ppm) * AMP, WATER) - 1;
        if (x === a) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // the hours, staked along the ground
  ctx.font = '500 11px -apple-system, "SF Pro Text", system-ui, sans-serif';
  ctx.textAlign = "center";
  const firstHour = 60 - (BED % 60);
  for (let t = firstHour, hgt = Math.floor(BED / 60) + 1; t <= TOTAL; t += 60, hgt++) {
    const x = sx(t);
    if (x < -30 || x > W + 30) continue;
    ctx.fillStyle = "rgba(255,255,255,.32)";
    ctx.fillRect(x - 0.5, 729, 1, 6);
    ctx.fillStyle = "rgba(255,255,255,.5)";
    const hh = String(hgt % 24).padStart(2, "0");
    ctx.fillText(s.z > 0.5 ? `${hh}:00` : hh, x, 750);
  }
  if (s.z > 0.5) {
    ctx.fillStyle = "rgba(255,255,255,.16)";
    for (let t = firstHour - 45; t <= TOTAL; t += 15) {
      if ((t - firstHour) % 60 === 0) continue;
      const x = sx(t);
      if (x > -4 && x < W + 4) ctx.fillRect(x - 0.5, 731, 1, 3);
    }
  }

  // the light you carry: it lights the ground under it
  const oy = s.orbY;
  const warm = mix(glow, [255, 255, 255], 0.35);
  ctx.save();
  ctx.clip(ridge);
  ctx.globalCompositeOperation = "lighter";
  const spill = ctx.createRadialGradient(px, oy + 8, 0, px, oy + 8, 120);
  spill.addColorStop(0, col(glow, 0.34));
  spill.addColorStop(0.4, col(glow, 0.1));
  spill.addColorStop(1, col(glow, 0));
  ctx.fillStyle = spill;
  ctx.fillRect(px - 120, oy - 112, 240, 240);
  ctx.restore();
  const tether = ctx.createLinearGradient(0, oy - 120, 0, oy - 16);
  tether.addColorStop(0, "rgba(255,255,255,0)");
  tether.addColorStop(1, "rgba(255,255,255,.4)");
  ctx.strokeStyle = tether;
  ctx.setLineDash([1.5, 5]);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(px, oy - 120);
  ctx.lineTo(px, oy - 16);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const breathe = still ? 1 : 1 + 0.08 * Math.sin(time * 1.6);
  const og = ctx.createRadialGradient(px, oy, 0, px, oy, 44 * breathe);
  og.addColorStop(0, col(warm, 0.6));
  og.addColorStop(0.3, col(glow, 0.22));
  og.addColorStop(1, col(glow, 0));
  ctx.fillStyle = og;
  ctx.fillRect(px - 50, oy - 50, 100, 100);
  ctx.restore();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(px, oy, 4.4, 0, 6.2832);
  ctx.fill();
  ctx.strokeStyle = col(warm, 0.7);
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(px, oy, 8.5, 0, 6.2832);
  ctx.stroke();

  // darker where the glass bar floats
  g = ctx.createLinearGradient(0, 730, 0, H);
  g.addColorStop(0, "rgba(0,8,12,0)");
  g.addColorStop(1, "rgba(0,8,12,.55)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 730, W, H - 730);
}

const WHEELS = [0, 1, 3, 4];
const clock = (m: number) => {
  const t = (BED + Math.round(m)) % 1440;
  return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
};
const span = (min: number) => (min >= 60 ? `${Math.floor(min / 60)} h ${String(min % 60).padStart(2, "0")}` : `${min} min`);

export default function Drift({ score = 86, glow = "#ffb27a", sound = true }: Props) {
  const START = 350;
  const [minute, setMinute] = useState(START);
  const [sel, setSel] = useState<Stage | null>(null);
  const [whole, setWhole] = useState(false);
  const [reading, setReading] = useState(false);
  const [shown, setShown] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sim = useRef<Sim>({ c: START, v: 0, fly: null, slow: false, z: 1, zv: 0, zT: 1, orbY: Y0 - altAt(START) * AMP - 11, orbV: 0, sel: null, selA: 0, drag: null, touched: -1e9, user: false, lastQ: Math.floor(START / 15) });
  const readTimer = useRef(0);
  const wheels = useRef<(HTMLSpanElement | null)[]>([]);
  const play = useSound(sound);
  const glowRGB = useMemo(() => rgb(glow), [glow]);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(clamp(Math.round(score), 0, 99)), 350);
    return () => window.clearTimeout(id);
  }, [score]);
  useEffect(() => () => window.clearTimeout(readTimer.current), []);

  // One loop: the camera's momentum, the zoom spring, the light riding the ridge, and the painting.
  useEffect(() => {
    const cv = canvas.current;
    const el = root.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !el || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr;
    cv.height = H * dpr;
    const s = sim.current;
    let raf = 0;
    let last = 0;
    let seen = true;
    let shownMin = -1;
    const t0 = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 0.016);
      last = now;
      const idle = now - s.touched > 3600;
      if (!s.drag) {
        if (s.fly !== null) {
          if (still) {
            s.c = s.fly;
            s.v = 0;
            s.fly = null;
          } else {
            const k = s.slow ? 2.2 : 30;
            const d = s.slow ? 3 : 9.6;
            s.v += ((s.fly - s.c) * k - s.v * d) * dt;
            s.c += s.v * dt;
            if (Math.abs(s.fly - s.c) < 0.15 && Math.abs(s.v) < 0.6) {
              s.c = s.fly;
              s.v = 0;
              s.fly = null;
              s.slow = false;
            }
          }
        } else {
          if (idle && !still) {
            s.user = false;
            s.v += ((s.zT > 0.5 ? 2.2 : 22) - s.v) * Math.min(1, dt * 1.4);
            if (s.c >= TOTAL - 1) {
              s.fly = 0;
              s.slow = true;
            }
          } else s.v *= Math.exp(-2.4 * dt);
          if (Math.abs(s.v) < 0.4 && !idle) {
            s.v = 0;
            if (Math.abs(s.c - Math.round(s.c)) > 0.02) s.fly = Math.round(s.c);
          }
          s.c += s.v * dt;
          if (s.c < 0 || s.c > TOTAL) {
            s.fly = clamp(s.c, 0, TOTAL);
            s.v *= 0.3;
          }
        }
      }
      if (still) {
        s.z = s.zT;
        s.selA = s.sel ? 1 : 0;
      } else {
        s.zv += ((s.zT - s.z) * 95 - s.zv * 14) * dt;
        s.z += s.zv * dt;
        s.selA += ((s.sel ? 1 : 0) - s.selA) * Math.min(1, dt * 7);
      }
      const ground = Math.min(Y0 - altAt(s.c) * AMP, WATER) - 11;
      if (still) s.orbY = ground;
      else {
        s.orbV += ((ground - s.orbY) * 230 - s.orbV * 21) * dt;
        s.orbY += s.orbV * dt;
      }
      // a soft note for every quarter of an hour that passes under your hand
      const q = Math.floor(clamp(s.c, 0, TOTAL) / 15);
      if (q !== s.lastQ) {
        s.lastQ = q;
        if (s.user) play({ f: 300 + altAt(s.c) * 520, d: 0.035, g: 0.03 }, false);
      }
      // the clock is an odometer geared to the land: a wheel turns only while its minute goes by
      const cc = clamp(s.c, 0, TOTAL);
      const fl = Math.floor(cc);
      const a = clock(fl);
      const b = clock(fl + 1);
      const e = smooth(0.34, 0.66, cc - fl);
      WHEELS.forEach((ci, wi) => {
        const reel = wheels.current[wi];
        if (!reel) return;
        const one = reel.firstElementChild;
        const two = reel.lastElementChild;
        if (one && one.textContent !== a[ci]) one.textContent = a[ci];
        if (two && two.textContent !== b[ci]) two.textContent = b[ci];
        reel.style.transform = `translateY(${a[ci] === b[ci] ? 0 : -e * 50}%)`;
      });
      const m = Math.round(cc);
      if (m !== shownMin) {
        shownMin = m;
        setMinute(m);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(ctx, s, glowRGB, (now - t0) / 1000, still);
      if (seen) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    raf = requestAnimationFrame(frame);
    return () => {
      seen = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [glowRGB, play]);

  const scale = () => {
    const r = root.current?.getBoundingClientRect();
    return r && r.width ? { k: r.width / W, left: r.left } : { k: 1, left: 0 };
  };
  const keepReading = (ms: number) => {
    window.clearTimeout(readTimer.current);
    setReading(true);
    readTimer.current = window.setTimeout(() => setReading(false), ms);
  };

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    s.drag = { x: e.clientX, t: performance.now() };
    s.fly = null;
    s.slow = false;
    s.v = 0;
    s.user = true;
    s.touched = performance.now();
    play({ f: 1, d: 0.001, g: 0.0001 });
    if (s.zT < 0.5) {
      const { k, left } = scale();
      s.fly = clamp(((e.clientX - left) / k - INSET) / PPM_OUT, 0, TOTAL);
      window.clearTimeout(readTimer.current);
      setReading(true);
    }
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = sim.current;
    if (!s.drag) return;
    const { k, left } = scale();
    const now = performance.now();
    s.touched = now;
    if (s.zT < 0.5) {
      s.drag = { x: e.clientX, t: now };
      s.c = clamp(((e.clientX - left) / k - INSET) / PPM_OUT, 0, TOTAL);
      s.fly = null;
      return;
    }
    const dx = (e.clientX - s.drag.x) / k;
    const over = s.c < 0 || s.c > TOTAL ? 0.35 : 1;
    const dc = (-dx / PPM_IN) * over;
    const dtm = Math.max(0.004, (now - s.drag.t) / 1000);
    s.c += dc;
    s.v = s.v * 0.6 + (dc / dtm) * 0.4;
    s.drag = { x: e.clientX, t: now };
  };
  const up = () => {
    const s = sim.current;
    if (!s.drag) return;
    if (performance.now() - s.drag.t > 90) s.v = 0;
    s.v = clamp(s.v, -700, 700);
    s.drag = null;
    s.touched = performance.now();
    if (s.zT < 0.5) {
      s.v = 0;
      keepReading(1600);
    }
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    const s = sim.current;
    const stepBy = e.shiftKey ? 15 : 5;
    let to: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") to = (s.fly ?? s.c) + stepBy;
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") to = (s.fly ?? s.c) - stepBy;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = TOTAL;
    if (to === null) return;
    e.preventDefault();
    s.fly = clamp(to, 0, TOTAL);
    s.slow = false;
    s.user = true;
    s.touched = performance.now();
    if (whole) keepReading(1800);
  };

  const pick = (st: Stage) => {
    const s = sim.current;
    const list = SEGS.filter((x) => x.stage === st);
    const from = s.fly ?? s.c;
    const next = (sel === st ? list.find((x) => x.t0 > from + 0.5) : list.find((x) => x.t1 > from + 0.5 && (x.t0 + x.t1) / 2 > from + 0.5)) ?? list[0];
    setSel(st);
    s.sel = st;
    s.fly = Math.round((next.t0 + next.t1) / 2);
    s.slow = false;
    s.user = true;
    s.touched = performance.now();
    if (whole) keepReading(2400);
    const base = { deep: 196, rem: 262, light: 330, awake: 440 }[st];
    play([{ f: base, d: 0.06, g: 0.045 }, { f: base * 1.5, d: 0.06, g: 0.035, at: 0.07 }]);
  };
  const zoom = () => {
    const s = sim.current;
    const next = !whole;
    setWhole(next);
    setReading(false);
    s.zT = next ? 0 : 1;
    s.v = 0;
    s.fly = null;
    s.touched = performance.now();
    play(next ? [{ f: 620, to: 310, d: 0.06, g: 0.04 }, { f: 1800, d: 0.03, g: 0.02, noise: true }] : [{ f: 310, to: 620, d: 0.06, g: 0.04 }, { f: 2400, d: 0.03, g: 0.02, noise: true }]);
  };

  const seg = segAt(minute);
  const idx = sel ? SEGS.filter((x) => x.stage === sel) : [];
  const which = sel ? Math.max(0, idx.findIndex((x) => minute < x.t1)) + 1 : 0;
  const asleep = TOTAL - SUM("awake");
  const total = !reading && whole;

  return (
    <div ref={root} className="dr-root" style={{ "--dr-glow": glow } as CSSProperties} data-whole={whole}>
      <style>{css}</style>
      <canvas ref={canvas} className="dr-canvas" width={W} height={H} aria-hidden />
      <div className="dr-grain" aria-hidden />

      <div
        className="dr-land"
        role="slider"
        tabIndex={0}
        aria-label="Scrub through last night"
        aria-valuemin={0}
        aria-valuemax={TOTAL}
        aria-valuenow={minute}
        aria-valuetext={`${clock(minute)}, ${NAME[seg.stage]}, ${pulseAt(minute)} beats per minute`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
      />

      <StatusBar />

      <header className="dr-top">
        <div className="dr-glass dr-score" aria-label={`Sleep score ${score} of 100`}>
          <svg viewBox="0 0 30 30" aria-hidden>
            <circle cx="15" cy="15" r="11.5" className="dr-ring-bg" />
            <circle cx="15" cy="15" r="11.5" className="dr-ring" pathLength={100} style={{ strokeDasharray: `${shown} 100` }} />
          </svg>
          <Roll text={String(shown).padStart(2, "0")} />
          <span>Sleep score</span>
        </div>
        <button type="button" className="dr-glass dr-round" aria-label="Choose another night" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <rect x="4" y="5.5" width="16" height="14.5" rx="3.5" />
            <path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4" />
          </svg>
        </button>
      </header>

      <div className="dr-read" aria-hidden>
        <div className="dr-face" data-on={!total}>
          <p className="dr-kicker">Last night · Tue 17 Nov</p>
          <p className="dr-big">
            <span className="dr-roll">
              {clock(START).split("").map((ch, i) =>
                ch === ":" ? (
                  <span key={i} className="dr-sep">:</span>
                ) : (
                  <span key={i} className="dr-col">
                    <span className="dr-odo" ref={(n) => void (wheels.current[WHEELS.indexOf(i)] = n)}>
                      <span>{ch}</span>
                      <span>{ch}</span>
                    </span>
                  </span>
                ),
              )}
            </span>
          </p>
          <p className="dr-stage">
            <i className="dr-depth" data-d={DEPTH[seg.stage]}>
              <b /><b /><b /><b />
            </i>
            {NAME[seg.stage]}
            <span>· {pulseAt(minute)} bpm</span>
          </p>
          <p className="dr-note" key={seg.t0}>{seg.note}</p>
        </div>
        <div className="dr-face" data-on={total}>
          <p className="dr-kicker">Asleep · 23:18 to 07:02</p>
          <p className="dr-big">
            {Math.floor(asleep / 60)}
            <small>h</small> {String(asleep % 60).padStart(2, "0")}
            <small>min</small>
          </p>
          <p className="dr-stage">The whole night<span>· drag across it</span></p>
          <p className="dr-note">Deep sleep came early, and you woke twice, briefly.</p>
        </div>
      </div>

      <div className="dr-bar">
        <div className="dr-glass dr-stages" role="group" aria-label="Sleep stages">
          <i className="dr-thumb" data-on={sel !== null} style={{ transform: `translateX(${Math.max(0, STAGES.indexOf(sel ?? "deep")) * 100}%)` }} aria-hidden />
          {STAGES.map((st) => (
            <button key={st} type="button" className="dr-chip" aria-pressed={sel === st} onClick={() => pick(st)} aria-label={`${NAME[st]}, ${span(SUM(st))}. Jump to the next stretch`}>
              <b>{span(SUM(st))}</b>
              <span>{sel === st ? `${SHORT[st]} ${which}/${idx.length}` : SHORT[st]}</span>
            </button>
          ))}
        </div>
        <button type="button" className="dr-glass dr-zoom" aria-pressed={whole} aria-label={whole ? "Back into the night" : "See the whole night"} onClick={zoom}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3.5 17.5 8 11l3 3.5 3.5-6 6 9" className="dr-zoom-hill" />
            <path d="M5 5.5h3.2M5 5.5v3.2" className="dr-zoom-a" />
            <path d="M19 5.5h-3.2M19 5.5v3.2" className="dr-zoom-b" />
          </svg>
        </button>
      </div>

      <div className="dr-home" aria-hidden />
    </div>
  );
}

// Digits that roll to the next value instead of swapping.
function Roll({ text }: { text: string }) {
  return (
    <span className="dr-roll">
      {text.split("").map((ch, i) =>
        /\d/.test(ch) ? (
          <span key={i} className="dr-col">
            <span className="dr-reel" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {"0123456789".split("").map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        ) : (
          <span key={i} className="dr-sep">{ch}</span>
        ),
      )}
    </span>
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
    [enabled],
  );
}

function StatusBar() {
  return (
    <div className="dr-status" aria-hidden>
      <span className="dr-clock">9:41</span>
      <span className="dr-sys">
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
          <rect x="2" y="2" width="18" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.dr-root {
  --dr-ink: #f3f7f8;
  --dr-ink2: rgba(243,247,248,.66);
  --dr-ink3: rgba(243,247,248,.44);
  --dr-spring: cubic-bezier(.3,1.35,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: #04161d; color: var(--dr-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.dr-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.dr-root button:focus-visible, .dr-land:focus-visible { outline: 2px solid var(--dr-glow); outline-offset: 3px; }
.dr-land:focus-visible { outline-offset: -6px; border-radius: 50px; }
.dr-root p { margin: 0; }

.dr-canvas { position: absolute; inset: 0; width: 393px; height: 852px; display: block; }
.dr-grain { position: absolute; inset: 0; pointer-events: none; opacity: .16; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E"); }
.dr-land { position: absolute; inset: 0; touch-action: none; cursor: grab; }
.dr-land:active { cursor: grabbing; }

.dr-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; color: #fff; }
.dr-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.dr-sys { display: flex; gap: 6px; align-items: center; }
.dr-sys svg { fill: currentColor; display: block; }

.dr-glass {
  background: linear-gradient(180deg, rgba(255,255,255,.17), rgba(255,255,255,.07));
  -webkit-backdrop-filter: blur(22px) saturate(1.7); backdrop-filter: blur(22px) saturate(1.7);
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.2), inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(255,255,255,.06), 0 10px 30px -12px rgba(0,0,0,.55);
}
.dr-top { position: absolute; top: 60px; left: 16px; right: 16px; display: flex; justify-content: space-between; align-items: center; z-index: 3; pointer-events: none; }
.dr-top > * { pointer-events: auto; }
.dr-score { height: 44px; border-radius: 22px; padding: 0 16px 0 8px; display: inline-flex; align-items: center; gap: 8px; font-size: 14px; color: var(--dr-ink2); font-weight: 500; }
.dr-score svg { width: 30px; height: 30px; transform: rotate(-90deg); }
.dr-ring-bg { fill: none; stroke: rgba(255,255,255,.16); stroke-width: 3; }
.dr-ring { fill: none; stroke: var(--dr-glow); stroke-width: 3; stroke-linecap: round; transition: stroke-dasharray 1.3s cubic-bezier(.2,.8,.2,1); }
.dr-score .dr-roll { font-size: 17px; font-weight: 650; color: var(--dr-ink); margin-right: -2px; }
.dr-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .3s var(--dr-spring); }
.dr-round:active, .dr-zoom:active { transform: scale(.9); }
.dr-round svg { width: 21px; height: 21px; fill: none; stroke: #fff; stroke-width: 1.7; stroke-linecap: round; }

.dr-roll { display: inline-flex; font-variant-numeric: tabular-nums; line-height: 1; }
.dr-col { display: inline-block; height: 1em; overflow: hidden; }
.dr-reel { display: flex; flex-direction: column; transition: transform .5s cubic-bezier(.2,1.15,.35,1); will-change: transform; }
.dr-reel > span, .dr-odo > span { height: 1em; line-height: 1; display: block; text-align: center; }
.dr-odo { display: flex; flex-direction: column; will-change: transform; }
.dr-sep { display: inline-block; line-height: 1; }

.dr-read { position: absolute; top: 122px; left: 0; right: 0; height: 200px; z-index: 2; pointer-events: none; }
.dr-face { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; text-align: center;
  opacity: 0; transform: translateY(14px) scale(.96); filter: blur(6px); transition: opacity .28s ease, transform .5s var(--dr-spring), filter .28s ease; }
.dr-face[data-on="true"] { opacity: 1; transform: none; filter: drop-shadow(0 1px 14px rgba(0,22,32,.38)); transition-delay: .08s; }
.dr-face[data-on="false"] { transform: translateY(-14px) scale(.96); }
.dr-kicker { font-size: 13px; font-weight: 500; color: var(--dr-ink2); letter-spacing: .01em; }
.dr-big { margin-top: 6px !important; font-family: ui-rounded, "SF Pro Rounded", -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 88px; font-weight: 300; line-height: 1; letter-spacing: -.035em; font-variant-numeric: tabular-nums; }
.dr-big .dr-sep { transform: translateY(-.06em); margin: 0 -.02em; opacity: .75; }
.dr-big small { font-size: 28px; font-weight: 400; letter-spacing: 0; margin-left: 3px; color: var(--dr-ink2); }
.dr-stage { margin-top: 10px !important; display: flex; align-items: center; gap: 8px; font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.dr-stage span { color: var(--dr-ink2); font-weight: 400; font-variant-numeric: tabular-nums; }
.dr-depth { display: inline-flex; flex-direction: column; gap: 2px; width: 14px; }
.dr-depth b { display: block; height: 2px; border-radius: 1px; background: rgba(255,255,255,.26); transition: background .3s, transform .4s var(--dr-spring); transform-origin: 0 50%; }
.dr-depth[data-d="0"] b:nth-child(1), .dr-depth[data-d="1"] b:nth-child(2), .dr-depth[data-d="2"] b:nth-child(3), .dr-depth[data-d="3"] b:nth-child(4) { background: var(--dr-glow); }
.dr-depth b:nth-child(2) { transform: scaleX(.8); } .dr-depth b:nth-child(3) { transform: scaleX(.6); } .dr-depth b:nth-child(4) { transform: scaleX(.4); }
.dr-note { margin-top: 8px !important; max-width: 290px; font-size: 14.5px; line-height: 1.35; color: var(--dr-ink2); text-wrap: balance; animation: dr-in .5s var(--dr-spring) both; }
@keyframes dr-in { from { opacity: 0; transform: translateY(6px); } }

.dr-bar { position: absolute; left: 14px; right: 14px; bottom: 28px; height: 60px; display: flex; gap: 8px; z-index: 3; }
.dr-stages { position: relative; flex: 1; border-radius: 30px; display: grid; grid-template-columns: repeat(4, 1fr); padding: 4px; }
.dr-thumb { position: absolute; top: 4px; bottom: 4px; left: 4px; width: calc((100% - 8px) / 4); border-radius: 26px; background: rgba(255,255,255,.2); box-shadow: inset 0 1px 0 rgba(255,255,255,.3), 0 4px 14px -6px rgba(0,0,0,.5);
  opacity: 0; transition: transform .55s var(--dr-spring), opacity .25s; }
.dr-thumb[data-on="true"] { opacity: 1; }
.dr-chip { position: relative; border-radius: 26px; display: flex !important; flex-direction: column; align-items: center; justify-content: center; gap: 2px; transition: transform .3s var(--dr-spring); }
.dr-chip:active { transform: scale(.94); }
.dr-chip b { font-size: 15px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.dr-chip span { font-size: 11px; font-weight: 500; color: var(--dr-ink2); font-variant-numeric: tabular-nums; }
.dr-chip[aria-pressed="true"] span { color: var(--dr-glow); }
.dr-zoom { width: 60px; height: 60px; border-radius: 50%; display: grid; place-items: center; transition: transform .3s var(--dr-spring); }
.dr-zoom svg { width: 26px; height: 26px; fill: none; stroke: #fff; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; overflow: visible; }
.dr-zoom-hill { transition: transform .5s var(--dr-spring); transform-origin: 12px 14px; transform: scaleX(1.25); }
.dr-zoom-a, .dr-zoom-b { transition: transform .5s var(--dr-spring); transform-origin: 12px 7px; opacity: .7; }
.dr-root[data-whole="true"] .dr-zoom-hill { transform: scaleX(.72); }
.dr-root[data-whole="true"] .dr-zoom-a { transform: translateX(4px) scale(-1, 1); }
.dr-root[data-whole="true"] .dr-zoom-b { transform: translateX(-4px) scale(-1, 1); }

.dr-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; pointer-events: none; }

@media (prefers-reduced-motion: reduce) {
  .dr-reel, .dr-face, .dr-thumb, .dr-ring, .dr-zoom-hill, .dr-zoom-a, .dr-zoom-b, .dr-depth b { transition: none; }
  .dr-note { animation: none; }
}
`;
