"use client";
// Construct Design · trail. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=trail

/**
 * TRAIL · iPhone app screen (Health)
 *
 * A run tracker in the middle of a run. The whole screen is a night map drawn
 * in code (streets, a river, a park, two bridges) with the planned loop dotted
 * in white and the part you've run burning in one colour behind a moving dot.
 * A black instrument slab at the bottom holds the moving time, distance, pace,
 * heart rate and a bar per kilometre.
 *
 * It runs on its own: the clock ticks, the dot moves, the heart rate drifts.
 * Each time you pass a kilometre (or tap Lap) the split slides down from the
 * top like a Live Activity, with a two-note chime, and its bar grows in.
 * Pause freezes everything and greys the route; Resume picks it up again.
 *
 * One file, React only. Anybody (variable width, italic) from Google Fonts.
 *
 *   <Trail />
 *   <Trail tone="#2fd0ff" unit="mi" />
 *
 * Props
 *   tone    the colour of the route, the dot and the newest split      "#ff3d2e"
 *   unit    "km" | "mi"                                                "km"
 *   sound   chime on a split, clicks on the controls                   true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to Lap, Pause/Resume and Lock; Space or Enter presses.
 * Reduced motion: the clock still counts, but nothing slides or pulses.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties } from "react";

type Props = {
  tone?: string;
  unit?: "km" | "mi";
  sound?: boolean;
};

// The planned loop: 12 km along the river, over two bridges and back through the park.
const PLAN_KM = 12;
const ROUTE: [number, number][] = [
  [150, 462], [176, 440], [206, 410], [226, 370], [234, 320], [230, 268], [236, 222], [254, 184], [278, 158],
  [302, 148], [324, 156], [332, 184], [324, 232], [314, 282], [316, 332], [326, 380], [338, 418], [328, 446],
  [298, 452], [262, 446], [226, 452], [190, 462], [150, 462],
];
// Seconds per km so far; km 10 (the next) is what the demo will log.
const SPLITS = [301, 296, 292, 289, 294, 298, 287, 291, 281];
const NEXT = [286, 279, 290];
const START_KM = 8.993;
const START_S = 2626;

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export default function Trail({ tone = "#ff3d2e", unit = "km", sound = true }: Props) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [t, setT] = useState(START_S);
  const [km, setKm] = useState(START_KM);
  const [splits, setSplits] = useState<number[]>(SPLITS.slice(0, 8));
  const [banner, setBanner] = useState<{ kind: "km" | "lap"; n: number; s: number; d: number } | null>(null);
  const [paused, setPaused] = useState(false);
  const [locked, setLocked] = useState(false);
  const [bpm, setBpm] = useState(158);
  const lapStart = useRef({ t: START_S - 412, km: START_KM - 1.41, n: 2 });
  const play = useSound(sound);

  const geo = useMemo(() => sample(ROUTE), []);
  const p = Math.min(1, km / PLAN_KM);
  const runner = at(geo, p);

  // The run: one tick a second (paused → nothing moves).
  useEffect(() => {
    if (paused) return;
    let s = 91;
    const id = window.setInterval(() => {
      s = (s * 48271) % 2147483647;
      setT((v) => v + 1);
      setKm((v) => v + 1 / 287);
      setBpm((b) => Math.max(151, Math.min(166, b + Math.round((s / 2147483647 - 0.5) * 3))));
    }, 1000);
    return () => window.clearInterval(id);
  }, [paused]);

  // Crossing a kilometre: log the split and slide it in.
  const done = splits.length;
  useEffect(() => {
    if (Math.floor(km) > done) {
      const n = done + 1;
      const s = n <= SPLITS.length ? SPLITS[n - 1] : NEXT[(n - SPLITS.length - 1) % NEXT.length];
      setSplits((x) => [...x, s]);
      setBanner({ kind: "km", n, s, d: 1 });
      play([{ f: 880, d: 0.06, g: 0.045 }, { f: 1318, d: 0.06, g: 0.04, at: 0.09 }], false);
    }
  }, [km, done, play]);

  // A banner stays for a while, then goes back up.
  useEffect(() => {
    if (!banner) return;
    const id = window.setTimeout(() => setBanner(null), 5200);
    return () => window.clearTimeout(id);
  }, [banner]);

  const lap = () => {
    if (locked || paused) return;
    const L = lapStart.current;
    const s = t - L.t;
    const d = km - L.km;
    lapStart.current = { t, km, n: L.n + 1 };
    setBanner({ kind: "lap", n: L.n + 1, s, d });
    play([{ f: 988, d: 0.05, g: 0.045 }, { f: 1480, d: 0.06, g: 0.04, at: 0.08 }]);
  };
  const togglePause = () => {
    if (locked) return;
    setPaused((v) => !v);
    play(paused ? { f: 520, to: 780, d: 0.05, g: 0.04 } : { f: 420, to: 240, d: 0.06, g: 0.045 });
  };
  const toggleLock = () => {
    setLocked((v) => !v);
    play({ f: 1600, d: 0.02, g: 0.03, noise: true });
  };

  const avg = (t / km) | 0;
  const best = Math.min(...splits);
  const conv = unit === "mi" ? 0.621371 : 1;
  const dist = (km * conv).toFixed(2);
  const pace = unit === "mi" ? avg / 0.621371 : avg;
  const zone = bpm >= 162 ? 4 : bpm >= 150 ? 3 : 2;
  const prevAvg = banner ? splits.slice(0, -1).reduce((a, b) => a + b, 0) / Math.max(1, splits.length - 1) : 0;

  return (
    <div className="tr-root" style={{ "--tr-tone": tone } as CSSProperties} data-paused={paused} data-locked={locked}>
      <style>{css}</style>

      <svg className="tr-map" viewBox="-20 -14 433 617" width="393" height="560" aria-label="Map of the run along the river">
        <defs>
          <filter id={`${uid}-glow`} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <pattern id={`${uid}-grass`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
            <circle cx="1.5" cy="1.5" r=".7" fill="#2a3c2f" />
          </pattern>
          <radialGradient id={`${uid}-vig`} cx="50%" cy="58%" r="70%">
            <stop offset=".55" stopColor="#0b0c0e" stopOpacity="0" />
            <stop offset="1" stopColor="#0b0c0e" stopOpacity=".85" />
          </radialGradient>
        </defs>
        <rect x="-20" y="-14" width="433" height="617" fill="#17191d" />
        {/* the street grid, skewed like an old city */}
        <g transform="rotate(-17 196 280)">
          {Array.from({ length: 34 }, (_, i) => -260 + i * 30).map((v, i) => (
            <g key={v}>
              <line x1={v} x2={v} y1={-300} y2={860} className={i % 3 === 0 ? "tr-st-major" : "tr-st"} />
              <line y1={v + 40} y2={v + 40} x1={-300} x2={700} className={i % 4 === 1 ? "tr-st-major" : "tr-st"} />
            </g>
          ))}
        </g>
        <path d="M-20 118 L420 30" className="tr-avenue" />
        <path d="M-20 540 L180 300 L240 228" className="tr-avenue" />
        {/* the park */}
        <path d="M18 214 L242 192 L252 252 L246 384 L228 474 L58 498 L8 360 Z" className="tr-park" />
        <path d="M18 214 L242 192 L252 252 L246 384 L228 474 L58 498 L8 360 Z" fill={`url(#${uid}-grass)`} />
        <path d="M40 300 C 90 280, 150 330, 196 300 S 220 250, 240 240 M70 420 C 120 380, 170 410, 214 360 M60 250 C 90 330, 130 360, 120 470" className="tr-parkpath" />
        <ellipse cx="120" cy="352" rx="34" ry="20" className="tr-pond" />
        {/* the river, its banks, the bridges */}
        <path d="M304 -20 C 292 60, 270 120, 276 170 S 266 300, 276 362 S 302 470, 322 580" className="tr-bank" />
        <path d="M304 -20 C 292 60, 270 120, 276 170 S 266 300, 276 362 S 302 470, 322 580" className="tr-river" />
        <path d="M244 176 L318 146" className="tr-bridge" />
        <path d="M254 456 L336 432" className="tr-bridge" />
        <text className="tr-label" transform="translate(281 300) rotate(-88)">FIUME PO</text>
        <text className="tr-label" x="60" y="276">PARCO DEL</text>
        <text className="tr-label" x="60" y="288">VALENTINO</text>
        <text className="tr-label tr-label-st" transform="translate(30 104) rotate(-11.4)">CORSO VITTORIO EMANUELE II</text>

        {/* planned loop, then the part you've run */}
        <path d={geo.d} className="tr-plan" />
        <path d={geo.d} pathLength={1000} className="tr-done-glow" filter={`url(#${uid}-glow)`} style={{ strokeDasharray: `${p * 1000} 1000` }} />
        <path d={geo.d} pathLength={1000} className="tr-done" style={{ strokeDasharray: `${p * 1000} 1000` }} />
        {Array.from({ length: Math.floor(km) }, (_, i) => i + 1).map((k) => {
          const q = at(geo, k / PLAN_KM);
          return (
            <g key={k} className="tr-kmark" transform={`translate(${q.x} ${q.y})`}>
              <circle r="7.5" />
              <text y="3">{k}</text>
            </g>
          );
        })}
        <g className="tr-start" transform={`translate(${ROUTE[0][0]} ${ROUTE[0][1]})`}>
          <rect x="-6" y="-6" width="12" height="12" rx="3" />
        </g>
        <g transform={`translate(${runner.x} ${runner.y})`}>
          <circle r="22" className="tr-halo" />
          <circle r="8.5" className="tr-dot-rim" />
          <circle r="5.5" className="tr-dot" />
        </g>
        <rect x="-20" y="-14" width="433" height="617" fill={`url(#${uid}-vig)`} pointerEvents="none" />
      </svg>

      <StatusBar />

      <div className="tr-top">
        <div className="tr-chip">
          <i className="tr-rec" />
          <span>{paused ? "Paused" : "Easy run"}</span>
          <span className="tr-chip-dim">· Valentino loop</span>
        </div>
        <button type="button" className="tr-roundglass" aria-label="Map layers" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="m12 4 8.5 4.5L12 13 3.5 8.5Z" />
            <path d="m3.5 12.5 8.5 4.5 8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
          </svg>
        </button>
      </div>

      <div className="tr-banner" data-on={banner !== null} role="status" aria-live="polite">
        {banner ? (
          <>
            <div className="tr-b-left">
              <p className="tr-b-kicker">{banner.kind === "km" ? `${unit === "mi" ? "Split" : "Kilometre"} ${banner.n}` : `Lap ${banner.n}`}</p>
              <p className="tr-b-big">
                {banner.kind === "km" ? mmss(banner.s) : mmss(banner.s)}
                <small>{banner.kind === "km" ? `/${unit}` : ` · ${(banner.d * conv).toFixed(2)} ${unit}`}</small>
              </p>
            </div>
            <div className="tr-b-right">
              {banner.kind === "km" && banner.s <= best ? <span className="tr-b-tag">Fastest yet</span> : <span className="tr-b-k">{banner.kind === "km" ? "vs your average" : "Lap pace"}</span>}
              <p className="tr-b-delta">
                {banner.kind === "km" ? `${banner.s < prevAvg ? "−" : "+"}${Math.abs(Math.round(prevAvg - banner.s))} s vs avg` : `${mmss(banner.s / Math.max(0.01, banner.d))} /${unit}`}
              </p>
            </div>
          </>
        ) : null}
      </div>

      <section className="tr-slab" aria-label="Run metrics">
        <div className="tr-head">
          <p className="tr-k">Moving time</p>
          <p className="tr-k tr-gps">
            <svg viewBox="0 0 16 12" aria-hidden>
              <rect x="0" y="8" width="3" height="4" rx="1" />
              <rect x="4.5" y="5" width="3" height="7" rx="1" />
              <rect x="9" y="2" width="3" height="10" rx="1" />
              <rect x="13" y="0" width="3" height="12" rx="1" opacity=".35" />
            </svg>
            GPS
          </p>
        </div>
        <p className="tr-time" aria-live="off">
          {String(Math.floor(t / 3600)) === "0" ? "" : `${Math.floor(t / 3600)}:`}
          {String(Math.floor((t % 3600) / 60)).padStart(2, "0")}
          <span className="tr-colon">:</span>
          {String(t % 60).padStart(2, "0")}
        </p>

        <div className="tr-metrics">
          <div>
            <p className="tr-m">
              {dist}
              <small>{unit}</small>
            </p>
            <p className="tr-k">Distance</p>
          </div>
          <div>
            <p className="tr-m">
              {mmss(pace)}
              <small>/{unit}</small>
            </p>
            <p className="tr-k">Avg pace</p>
          </div>
          <div>
            <p className="tr-m">
              {bpm}
              <small>bpm</small>
            </p>
            <p className="tr-k tr-zone">
              {[1, 2, 3, 4, 5].map((z) => (
                <i key={z} data-on={z <= zone} />
              ))}
              Zone {zone}
            </p>
          </div>
        </div>

        <div className="tr-splits" aria-label={`${splits.length} splits`}>
          {splits.map((s, i) => {
            const h = 6 + (304 - s) * 1.25;
            const last = i === splits.length - 1;
            return (
              <span key={i} className="tr-bar" data-last={last} data-best={s === best} style={{ height: Math.max(6, h) }} title={`${unit === "mi" ? "Split" : "Km"} ${i + 1}: ${mmss(s)}`} />
            );
          })}
        </div>

        <div className="tr-controls">
          <button type="button" className="tr-ctl" onClick={lap} aria-label="Lap" disabled={paused}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M6 20V4.5M6 5h10.5l-2 3.5 2 3.5H6" />
            </svg>
            <span>Lap</span>
          </button>
          <button type="button" className="tr-main" onClick={togglePause} aria-label={paused ? "Resume" : "Pause"}>
            {paused ? (
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d="M8 5.5v13l10.5-6.5Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden>
                <rect x="6.5" y="5" width="4" height="14" rx="1.4" />
                <rect x="13.5" y="5" width="4" height="14" rx="1.4" />
              </svg>
            )}
          </button>
          <button type="button" className="tr-ctl" onClick={toggleLock} aria-pressed={locked} aria-label="Lock screen">
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5" />
              <path d={locked ? "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" : "M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2"} />
            </svg>
            <span>{locked ? "Locked" : "Lock"}</span>
          </button>
        </div>
      </section>

      <div className="tr-home" aria-hidden />
    </div>
  );
}

// The route as a smooth path, plus a dense polyline to find a point by fraction of length.
function sample(pts: [number, number][]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  const dense: [number, number][] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] ?? pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] ?? c;
    const c1: [number, number] = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2: [number, number] = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${c[0]} ${c[1]}`;
    for (let k = 1; k <= 16; k++) {
      const u = k / 16, v = 1 - u;
      dense.push([
        v * v * v * b[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * c[0],
        v * v * v * b[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * c[1],
      ]);
    }
  }
  const len = [0];
  for (let i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  return { d, dense, len, total: len[len.length - 1] };
}
function at(g: ReturnType<typeof sample>, p: number) {
  const L = Math.max(0, Math.min(1, p)) * g.total;
  let i = 1;
  while (i < g.len.length - 1 && g.len[i] < L) i++;
  const k = (L - g.len[i - 1]) / (g.len[i] - g.len[i - 1] || 1);
  const [x0, y0] = g.dense[i - 1];
  const [x1, y1] = g.dense[i];
  return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k, a: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI };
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
    <div className="tr-status" aria-hidden>
      <span className="tr-clock">9:41</span>
      <span className="tr-sys">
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
          <rect x="2" y="2" width="14" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Anybody:ital,wdth,wght@0,50..150,400..900;1,50..150,400..900&display=swap');

.tr-root {
  --tr-ink: #f4f5f6;
  --tr-ink2: #8d9096;
  --tr-ink3: #5d6066;
  --tr-slab: #0b0c0e;
  --tr-tile: #1b1d21;
  --tr-spring: cubic-bezier(.3,1.35,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: var(--tr-slab); color: var(--tr-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
:where(.tr-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.tr-root button:focus-visible { outline: 2px solid var(--tr-tone); outline-offset: 3px; }
.tr-root p { margin: 0; }

.tr-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; color: #fff; }
.tr-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.tr-sys { display: flex; gap: 6px; align-items: center; }
.tr-sys svg { fill: currentColor; display: block; }

.tr-map { position: absolute; top: 0; left: 0; display: block; transition: filter .6s ease; }
.tr-root[data-paused="true"] .tr-map { filter: saturate(0) brightness(.8); }
.tr-st { stroke: #202328; stroke-width: 3; }
.tr-st-major { stroke: #292d33; stroke-width: 6; }
.tr-avenue { fill: none; stroke: #30343b; stroke-width: 9; stroke-linecap: round; }
.tr-park { fill: #142019; stroke: #142019; stroke-width: 26; stroke-linejoin: round; }
.tr-parkpath { fill: none; stroke: #23352a; stroke-width: 2; stroke-dasharray: 1 4; stroke-linecap: round; }
.tr-pond { fill: #0f1e29; }
.tr-bank { fill: none; stroke: #1a2b38; stroke-width: 46; stroke-linecap: round; }
.tr-river { fill: none; stroke: #0d1923; stroke-width: 36; stroke-linecap: round; }
.tr-bridge { stroke: #353a42; stroke-width: 9; stroke-linecap: butt; }
.tr-label { fill: rgba(255,255,255,.3); font-size: 8.5px; font-weight: 600; letter-spacing: .16em; }
.tr-label-st { fill: rgba(255,255,255,.22); font-size: 7.5px; }
.tr-plan { fill: none; stroke: rgba(255,255,255,.42); stroke-width: 2.4; stroke-dasharray: .1 7; stroke-linecap: round; }
.tr-done { fill: none; stroke: var(--tr-tone); stroke-width: 5; stroke-linecap: round; stroke-linejoin: round; transition: stroke-dasharray .95s linear, stroke .6s; }
.tr-done-glow { fill: none; stroke: var(--tr-tone); stroke-opacity: .55; stroke-width: 12; stroke-linecap: round; transition: stroke-dasharray .95s linear; }
.tr-kmark circle { fill: #0b0c0e; stroke: var(--tr-tone); stroke-width: 1.6; }
.tr-kmark text { fill: #fff; font-size: 8px; font-weight: 700; text-anchor: middle; font-variant-numeric: tabular-nums; }
.tr-start rect { fill: #fff; stroke: #0b0c0e; stroke-width: 2.5; }
.tr-halo { fill: var(--tr-tone); opacity: .22; transform-box: fill-box; transform-origin: center; animation: tr-pulse 1.6s ease-out infinite; }
.tr-cone { fill: var(--tr-tone); opacity: .22; }
.tr-dot-rim { fill: #fff; }
.tr-dot { fill: var(--tr-tone); }
@keyframes tr-pulse { from { transform: scale(.45); opacity: .5; } to { transform: scale(1.35); opacity: 0; } }
.tr-root[data-paused="true"] .tr-halo { animation: none; opacity: 0; }

.tr-top { position: absolute; top: 58px; left: 16px; right: 16px; display: flex; justify-content: space-between; align-items: center; z-index: 3; transition: opacity .25s, transform .4s var(--tr-spring); }
.tr-root:has(.tr-banner[data-on="true"]) .tr-top { opacity: 0; transform: translateY(-8px); }
.tr-chip { height: 36px; padding: 0 14px 0 12px; border-radius: 18px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600;
  background: rgba(20,21,24,.62); -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.12); }
.tr-chip-dim { color: var(--tr-ink2); font-weight: 500; }
.tr-rec { width: 8px; height: 8px; border-radius: 50%; background: var(--tr-tone); animation: tr-blink 1.6s ease-in-out infinite; }
.tr-root[data-paused="true"] .tr-rec { background: var(--tr-ink2); animation: none; }
@keyframes tr-blink { 50% { opacity: .4; } }
.tr-roundglass { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: rgba(20,21,24,.62); -webkit-backdrop-filter: blur(18px); backdrop-filter: blur(18px); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.12); transition: transform .25s var(--tr-spring); }
.tr-roundglass:active { transform: scale(.92); }
.tr-roundglass svg { width: 21px; height: 21px; fill: none; stroke: #fff; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; }

.tr-banner {
  position: absolute; top: 50px; left: 10px; right: 10px; height: 76px; z-index: 4; border-radius: 28px;
  background: #050506; box-shadow: 0 18px 40px -16px rgba(0,0,0,.8), inset 0 0 0 .5px rgba(255,255,255,.08);
  display: flex; align-items: center; justify-content: space-between; padding: 0 22px;
  transform: translateY(-130px) scale(.6, .4); opacity: 0; transform-origin: 50% 0;
  transition: transform .5s cubic-bezier(.4,0,.6,1), opacity .3s ease .1s;
}
.tr-banner[data-on="true"] { transform: none; opacity: 1; transition: transform .62s var(--tr-spring), opacity .18s ease; }
.tr-b-kicker { font-size: 13px; font-weight: 600; color: var(--tr-tone); letter-spacing: .01em; }
.tr-b-big { margin-top: 2px !important; font-family: "Anybody", system-ui, sans-serif; font-style: italic; font-stretch: 72%; font-weight: 800; font-size: 36px; line-height: 1; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.tr-b-big small { font-size: 17px; font-weight: 600; color: var(--tr-ink2); margin-left: 3px; font-style: normal; font-family: -apple-system, system-ui, sans-serif; letter-spacing: 0; }
.tr-b-right { text-align: right; display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
.tr-b-tag { font-size: 12px; font-weight: 700; color: #0b0c0e; background: var(--tr-tone); padding: 4px 9px; border-radius: 10px; }
.tr-b-k { font-size: 12px; font-weight: 600; color: var(--tr-ink2); }
.tr-b-delta { font-size: 14px; font-weight: 600; color: var(--tr-ink); font-variant-numeric: tabular-nums; }

.tr-slab {
  position: absolute; left: 0; right: 0; bottom: 0; height: 382px; z-index: 2;
  background: var(--tr-slab); border-radius: 32px 32px 0 0; padding: 18px 22px 0;
  box-shadow: 0 -1px 0 rgba(255,255,255,.06), 0 -30px 50px -20px rgba(0,0,0,.7);
}
.tr-head { display: flex; justify-content: space-between; align-items: center; }
.tr-k { font-size: 12.5px; color: var(--tr-ink2); font-weight: 500; }
.tr-gps { display: inline-flex; align-items: center; gap: 6px; }
.tr-gps svg { width: 14px; height: 11px; fill: var(--tr-ink); }
.tr-time {
  margin-top: 2px !important; font-family: "Anybody", system-ui, sans-serif; font-style: italic; font-stretch: 68%;
  font-weight: 800; font-size: 84px; line-height: .95; letter-spacing: -.02em; font-variant-numeric: tabular-nums;
}
.tr-colon { display: inline-block; animation: tr-blink 1s steps(1) infinite; margin: 0 .01em; }
.tr-root[data-paused="true"] .tr-time { color: var(--tr-ink3); }
.tr-root[data-paused="true"] .tr-colon { animation: none; }
.tr-metrics { display: grid; grid-template-columns: 1.05fr 1.05fr 1fr; margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.08); }
.tr-m { font-family: "Anybody", system-ui, sans-serif; font-style: italic; font-stretch: 78%; font-weight: 750; font-size: 30px; line-height: 1.05; letter-spacing: -.01em; font-variant-numeric: tabular-nums; }
.tr-m small { font-family: -apple-system, system-ui, sans-serif; font-style: normal; font-size: 13px; font-weight: 600; color: var(--tr-ink2); margin-left: 3px; letter-spacing: 0; }
.tr-metrics .tr-k { margin-top: 3px !important; }
.tr-zone { display: flex; align-items: center; gap: 2px; }
.tr-zone i { width: 6px; height: 9px; border-radius: 1.5px; background: #2a2d32; }
.tr-zone i[data-on="true"] { background: var(--tr-ink); }
.tr-zone i[data-on="true"]:nth-child(4) { background: var(--tr-tone); }
.tr-zone i:last-child { margin-right: 5px; }
.tr-splits { display: flex; align-items: flex-end; gap: 6px; height: 34px; margin-top: 14px; }
.tr-bar { flex: 1; border-radius: 3px; background: #2a2d32; transform-origin: 50% 100%; animation: tr-grow .7s var(--tr-spring) both; transition: height .9s linear; }
.tr-bar[data-best="true"] { background: #5d6066; }
.tr-bar[data-last="true"] { background: var(--tr-tone); }
.tr-bar-now { background: transparent; box-shadow: inset 0 0 0 1.5px #3a3d43; animation: none; }
@keyframes tr-grow { from { transform: scaleY(0); } }

.tr-controls { display: flex; align-items: center; justify-content: space-between; margin-top: 16px; padding: 0 14px; }
.tr-ctl { width: 64px; height: 64px; border-radius: 50%; background: var(--tr-tile); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; transition: transform .25s var(--tr-spring), background .2s, opacity .3s; }
.tr-ctl:active { transform: scale(.92); background: #24272c; }
.tr-ctl:disabled { opacity: .55; cursor: default; }
.tr-ctl svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; }
.tr-ctl span { font-size: 11px; font-weight: 600; color: var(--tr-ink2); }
.tr-ctl[aria-pressed="true"] { background: var(--tr-ink); color: #0b0c0e; }
.tr-ctl[aria-pressed="true"] span { color: #0b0c0e; }
.tr-main { width: 84px; height: 84px; border-radius: 50%; background: var(--tr-tone); color: #0b0c0e; display: grid; place-items: center; box-shadow: 0 0 0 6px color-mix(in oklab, var(--tr-tone) 18%, transparent); transition: transform .3s var(--tr-spring), background .3s; }
.tr-main:active { transform: scale(.93); }
.tr-main svg { width: 34px; height: 34px; fill: currentColor; }
.tr-root[data-paused="true"] .tr-main { background: var(--tr-ink); }
.tr-root[data-locked="true"] .tr-main, .tr-root[data-locked="true"] .tr-ctl:first-child { opacity: .3; }

.tr-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .tr-halo, .tr-rec, .tr-colon, .tr-bar { animation: none; }
  .tr-banner, .tr-banner[data-on="true"], .tr-done, .tr-done-glow, .tr-bar { transition: opacity .2s; }
}
`;
