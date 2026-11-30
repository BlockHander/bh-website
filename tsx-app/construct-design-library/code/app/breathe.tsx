"use client";
// Construct Design · breathe. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=breathe

/**
 * BREATHE · iPhone app screen (Health)
 *
 * A guided breathing session, with nothing on screen but the breath. One soft
 * shape in the middle fills as you breathe in, holds, and empties as you
 * breathe out; its colour cools on the way in and warms on the way out, and
 * two fainter echoes trail behind it like ripples. Around it a ring of 72
 * ticks lights up as the three-minute session passes.
 *
 * Under it, the rhythm strip: the whole pattern drawn as a line that rolls
 * past a fixed playhead. The dot rides the line up and down, and every second
 * it crosses a tick it gives a small pulse and a quiet click, the way a watch
 * taps your wrist. Each new phase sounds a short soft tone (rising in, falling
 * out). It runs on its own; Pause stops everything where it is.
 *
 * Pick a pattern under it (Box 4·4·4·4, Relax 4·7·8, Even 5·5) and the strip
 * redraws ahead of the playhead.
 *
 * One file, React only. Onest comes from Google Fonts.
 *
 *   <Breathe />
 *   <Breathe pattern="relax" minutes={5} />
 *
 * Props
 *   pattern   "box" | "relax" | "even"                 "box"
 *   minutes   session length                           3
 *   cool      the shape on the in-breath               "#bcd8ff"
 *   warm      the shape on the out-breath              "#ffcdb6"
 *   sound     soft tones and ticks (after a tap)       true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the patterns and Pause; Space or Enter. Sound stays silent
 * until you tap, and when the gallery is muted. Reduced motion: the shape
 * holds one size and only the words and the count change.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type PatternId = "box" | "relax" | "even";
type Props = {
  pattern?: PatternId;
  minutes?: number;
  cool?: string;
  warm?: string;
  sound?: boolean;
};

type Phase = { kind: "in" | "top" | "out" | "low"; s: number; word: string };
const PATTERNS: Record<PatternId, { name: string; short: string; phases: Phase[] }> = {
  box: {
    name: "Box breathing",
    short: "4 · 4 · 4 · 4",
    phases: [
      { kind: "in", s: 4, word: "Breathe in" },
      { kind: "top", s: 4, word: "Hold" },
      { kind: "out", s: 4, word: "Breathe out" },
      { kind: "low", s: 4, word: "Hold" },
    ],
  },
  relax: {
    name: "Relax",
    short: "4 · 7 · 8",
    phases: [
      { kind: "in", s: 4, word: "Breathe in" },
      { kind: "top", s: 7, word: "Hold" },
      { kind: "out", s: 8, word: "Breathe out" },
    ],
  },
  even: {
    name: "Even breathing",
    short: "5 · 5",
    phases: [
      { kind: "in", s: 5, word: "Breathe in" },
      { kind: "out", s: 5, word: "Breathe out" },
    ],
  },
};
const ORDER: PatternId[] = ["box", "relax", "even"];
const LABEL: Record<PatternId, string> = { box: "Box", relax: "4·7·8", even: "Even" };

const ease = (k: number) => (1 - Math.cos(Math.PI * k)) / 2;

// Where the breath is at time t (seconds): which phase, how far through it, and the fill level 0–1.
function at(phases: Phase[], t: number) {
  const cycle = phases.reduce((s, p) => s + p.s, 0);
  let r = ((t % cycle) + cycle) % cycle;
  for (let i = 0; i < phases.length; i++) {
    const p = phases[i];
    if (r < p.s) {
      const k = r / p.s;
      const level = p.kind === "in" ? ease(k) : p.kind === "top" ? 1 : p.kind === "out" ? 1 - ease(k) : 0;
      return { i, p, k, left: p.s - r, level, cycle, n: Math.floor(t / cycle) };
    }
    r -= p.s;
  }
  return { i: 0, p: phases[0], k: 0, left: phases[0].s, level: 0, cycle, n: 0 };
}

// A soft blob: a circle with two slow lobes on it, as an SVG path around (0,0).
function blob(R: number, ph: number, amp: number) {
  let d = "";
  const N = 96;
  for (let j = 0; j <= N; j++) {
    const a = (j / N) * Math.PI * 2;
    const r = R * (1 + amp * Math.sin(5 * a + ph) + amp * 0.6 * Math.sin(3 * a - ph * 1.3));
    d += `${j ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
  }
  return d + "Z";
}

const START = 71; // the screen opens 1:11 into the session, as an out-breath begins

type Tone = { f: number; to?: number; d?: number; g?: number; at?: number; type?: OscillatorType; noise?: boolean };
function useSound(on: boolean) {
  const ac = useRef<AudioContext | null>(null);
  useEffect(() => () => void ac.current?.close(), []);
  return useCallback(
    (tones: Tone[], gesture = false) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
      if (!ac.current) {
        if (!gesture) return; // never before someone has tapped
        const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!C) return;
        ac.current = new C();
      }
      const a = ac.current;
      if (a.state === "suspended") void a.resume();
      for (const t of tones) {
        const t0 = a.currentTime + 0.005 + (t.at ?? 0);
        const d = Math.min(0.06, t.d ?? 0.05);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, t.g ?? 0.04), t0 + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(a.destination);
        if (t.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const src = a.createBufferSource();
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = t.f;
          bp.Q.value = 2.5;
          src.buffer = buf;
          src.connect(bp).connect(g);
          src.start(t0);
        } else {
          const o = a.createOscillator();
          o.type = t.type ?? "sine";
          o.frequency.setValueAtTime(t.f, t0);
          if (t.to) o.frequency.exponentialRampToValueAtTime(t.to, t0 + d);
          o.connect(g);
          o.start(t0);
          o.stop(t0 + d + 0.02);
        }
      }
    },
    [on],
  );
}

export default function Breathe({ pattern = "box", minutes = 3, cool = "#bcd8ff", warm = "#ffcdb6", sound = true }: Props) {
  const [pid, setPid] = useState<PatternId>(pattern);
  const [running, setRunning] = useState(true);
  const [t, setT] = useState(START);
  const [reduced, setReduced] = useState(false);
  const [beat, setBeat] = useState(0);
  const play = useSound(sound);
  const tRef = useRef(START);
  const last = useRef({ sec: Math.floor(START), phase: -1, pid });

  useEffect(() => setPid(pattern), [pattern]);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
  }, []);

  const P = PATTERNS[pid];
  const total = minutes * 60;

  useEffect(() => {
    if (!running) return;
    let raf = 0;
    let prev = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - prev) / 1000);
      prev = now;
      let nt = tRef.current + dt;
      if (nt >= total) nt = 4; // the demo loops back to the start of the session
      tRef.current = nt;
      setT(nt);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [running, total]);

  const s = at(P.phases, t);

  // The rhythm: a click every second, a soft tone at each new phase.
  useEffect(() => {
    const L = last.current;
    const sec = Math.floor(t);
    if (L.pid !== pid) {
      L.pid = pid;
      L.phase = s.i;
      L.sec = sec;
      return;
    }
    if (s.i !== L.phase && L.phase !== -1) {
      if (s.p.kind === "in") play([{ f: 392, to: 523, d: 0.06, g: 0.045 }]);
      else if (s.p.kind === "out") play([{ f: 523, to: 392, d: 0.06, g: 0.045 }]);
      else play([{ f: 660, d: 0.04, g: 0.025, type: "triangle" }]);
    } else if (sec !== L.sec) {
      play([{ f: 3200, d: 0.012, g: 0.03, noise: true }]);
    }
    if (sec !== L.sec || s.i !== L.phase) setBeat((b) => b + 1);
    L.phase = s.i;
    L.sec = sec;
  }, [t, s.i, s.p.kind, pid, play]);

  const level = reduced ? 0.8 : s.level;
  const scale = 0.58 + 0.42 * level;
  const towardIn = s.p.kind === "in" || s.p.kind === "top";
  const fill = towardIn ? cool : warm;
  const ph = t * 0.9;

  // Rhythm strip geometry: 24px a second, the playhead a third of the way in.
  const PX = 24;
  const HEAD = 118;
  const W = 393;
  const top = 14;
  const bot = 88;
  const yOf = (lv: number) => Math.round((bot - (bot - top) * lv) * 10) / 10;
  const t0 = t - HEAD / PX;
  const t1 = t + (W - HEAD) / PX;
  let line = "";
  for (let x = 0; x <= W; x += 3) {
    const tt = t0 + x / PX;
    line += `${x ? "L" : "M"}${x} ${yOf(at(P.phases, tt).level).toFixed(1)}`;
  }
  const ticks: { x: number; y: number; past: boolean }[] = [];
  for (let k = Math.ceil(t0); k <= t1; k++) {
    const x = (k - t0) * PX;
    ticks.push({ x: Math.round(x * 10) / 10, y: yOf(at(P.phases, k).level), past: k <= t });
  }
  // Phase names under the strip, at the middle of each upcoming phase.
  const names: { x: number; w: string; key: string }[] = [];
  {
    const cyc = s.cycle;
    let base = Math.floor(t0 / cyc) * cyc;
    while (base < t1) {
      let acc = base;
      P.phases.forEach((p, i) => {
        const mid = acc + p.s / 2;
        const x = (mid - t0) * PX;
        if (x > 14 && x < W - 14) names.push({ x: Math.round(x), w: p.kind === "in" ? "In" : p.kind === "out" ? "Out" : "Hold", key: `${base}-${i}` });
        acc += p.s;
      });
      base += cyc;
    }
  }

  const done = Math.min(1, t / total);
  const remaining = Math.max(0, total - t);
  const cycles = Math.round(total / s.cycle);
  const tap = (fn: () => void) => () => {
    play([{ f: 1400, d: 0.02, g: 0.03, type: "triangle" }], true);
    fn();
  };

  return (
    <div
      className="br-root"
      data-phase={s.p.kind}
      style={{ "--br-cool": cool, "--br-warm": warm, "--br-fill": fill } as CSSProperties}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="br-bar">
        <button type="button" className="br-glass br-round" aria-label="End session" onClick={tap(() => {})}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M7 7l10 10M17 7 7 17" />
          </svg>
        </button>
        <div className="br-title">
          <p>{P.name}</p>
          <span>{P.short}</span>
        </div>
        <button type="button" className="br-glass br-round" aria-label="Session settings" onClick={tap(() => {})}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M5 8h9M18 8h1M5 16h1M10 16h9" />
            <circle cx="16" cy="8" r="2.2" />
            <circle cx="8" cy="16" r="2.2" />
          </svg>
        </button>
      </header>

      <section className="br-stage" aria-live="polite">
        <svg className="br-ring" viewBox="-180 -180 360 360" aria-hidden>
          {Array.from({ length: 72 }, (_, i) => {
            const a = (i / 72) * Math.PI * 2 - Math.PI / 2;
            const lit = i / 72 < done;
            const head = Math.floor(done * 72) === i;
            const r1 = head ? 160 : 163;
            const r2 = 172;
            return (
              <line
                key={i}
                x1={(Math.cos(a) * r1).toFixed(2)}
                y1={(Math.sin(a) * r1).toFixed(2)}
                x2={(Math.cos(a) * r2).toFixed(2)}
                y2={(Math.sin(a) * r2).toFixed(2)}
                className={head ? "br-tick br-tick-head" : lit ? "br-tick br-tick-on" : "br-tick"}
              />
            );
          })}
        </svg>
        <svg className="br-shape" viewBox="-180 -180 360 360" aria-hidden>
          <g style={{ transform: `scale(${(scale * 1.13).toFixed(4)})` }} className="br-echo br-echo-2">
            <path d={blob(136, ph, 0.018)} />
          </g>
          <g style={{ transform: `scale(${((0.58 + 0.42 * (reduced ? level : at(P.phases, t - 0.35).level)) * 1.06).toFixed(4)})` }} className="br-echo">
            <path d={blob(136, ph, 0.018)} />
          </g>
          <g style={{ transform: `scale(${scale.toFixed(4)})` }} className="br-core">
            <path d={blob(136, ph, reduced ? 0 : 0.018)} />
          </g>
        </svg>
        <div className="br-read">
          <p className="br-word">{running ? s.p.word : "Paused"}</p>
          <p className="br-count" key={`${s.i}-${Math.ceil(s.left)}`}>
            {Math.ceil(s.left)}
          </p>
        </div>
        <p className="br-meta">
          Cycle {Math.min(cycles, s.n + 1)} of {cycles}
          <span>·</span>
          {Math.floor(remaining / 60)}:{String(Math.floor(remaining % 60)).padStart(2, "0")} left
        </p>
      </section>

      <section className="br-strip" aria-hidden>
        <svg viewBox={`0 0 ${W} 120`} width={W} height={120}>
          <defs>
            <clipPath id="br-past">
              <rect x="0" y="0" width={HEAD} height="120" />
            </clipPath>
            <clipPath id="br-future">
              <rect x={HEAD} y="0" width={W - HEAD} height="120" />
            </clipPath>
          </defs>
          <line x1="0" x2={W} y1={bot} y2={bot} className="br-base" />
          <path d={`${line}L${W} ${bot}L0 ${bot}Z`} className="br-area" clipPath="url(#br-past)" />
          <path d={line} className="br-line-future" clipPath="url(#br-future)" />
          <path d={line} className="br-line-past" clipPath="url(#br-past)" />
          {ticks.map((k) => (
            <circle key={k.x.toFixed(0) + "-" + k.y.toFixed(0)} cx={k.x} cy={k.y} r={k.past ? 1.6 : 2.2} className={k.past ? "br-dot-past" : "br-dot"} />
          ))}
          {names.map((n) => (
            <text key={n.key} x={n.x} y={114} textAnchor="middle" className="br-name">
              {n.w}
            </text>
          ))}
          <line x1={HEAD} x2={HEAD} y1={4} y2={bot + 8} className="br-head" />
          <circle cx={HEAD} cy={yOf(s.level)} r="13" className="br-pulse" key={beat} />
          <circle cx={HEAD} cy={yOf(s.level)} r="6" className="br-ball" />
        </svg>
      </section>

      <footer className="br-dock">
        <div className="br-glass br-seg" role="radiogroup" aria-label="Pattern">
          <span className="br-seg-pill" style={{ transform: `translateX(${ORDER.indexOf(pid) * 100}%)` }} aria-hidden />
          {ORDER.map((id) => (
            <button key={id} type="button" role="radio" aria-checked={pid === id} onClick={tap(() => setPid(id))}>
              {LABEL[id]}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="br-play"
          aria-label={running ? "Pause" : "Resume"}
          onClick={tap(() => setRunning((r) => !r))}
        >
          {running ? (
            <svg viewBox="0 0 24 24" aria-hidden>
              <rect x="6.5" y="5" width="3.6" height="14" rx="1.2" />
              <rect x="13.9" y="5" width="3.6" height="14" rx="1.2" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M8 5.6v12.8c0 .8.9 1.3 1.6.8l9.4-6.4c.6-.4.6-1.2 0-1.6L9.6 4.8C8.9 4.3 8 4.8 8 5.6Z" />
            </svg>
          )}
        </button>
      </footer>
      <div className="br-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="br-status" aria-hidden>
      <span className="br-time">9:41</span>
      <span className="br-sys">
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
          <rect x="2" y="2" width="17.5" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@300..700&display=swap');

.br-root {
  --br-ground: #0a0b0e;
  --br-ink: #f3f4f7;
  --br-ink2: rgba(243,244,247,.62);
  --br-ink3: rgba(243,244,247,.36);
  --br-spring: cubic-bezier(.3,1.3,.45,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: var(--br-ground); color: var(--br-ink);
  font-family: "Onest", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
  transition: background-color 2.4s ease;
}
.br-root[data-phase="in"], .br-root[data-phase="top"] { background-color: #090c13; }
.br-root[data-phase="out"], .br-root[data-phase="low"] { background-color: #110c0b; }
:where(.br-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.br-root button:focus-visible { outline: 2px solid var(--br-cool); outline-offset: 3px; }
.br-root p { margin: 0; }

.br-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 5; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.br-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.br-sys { display: flex; gap: 6px; align-items: center; }
.br-sys svg { fill: currentColor; display: block; }

.br-glass {
  background: rgba(255,255,255,.09);
  -webkit-backdrop-filter: blur(20px) saturate(1.5); backdrop-filter: blur(20px) saturate(1.5);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 0 0 .5px rgba(255,255,255,.1);
}
.br-bar { position: absolute; top: 59px; left: 16px; right: 16px; height: 48px; display: flex; align-items: center; justify-content: space-between; z-index: 3; }
.br-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .25s var(--br-spring); }
.br-round:active { transform: scale(.92); }
.br-round svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
.br-title { text-align: center; }
.br-title p { font-size: 16px; font-weight: 600; letter-spacing: -.01em; }
.br-title span { display: block; margin-top: 2px; font-size: 12px; color: var(--br-ink3); font-variant-numeric: tabular-nums; letter-spacing: .02em; }

.br-stage { position: absolute; top: 126px; left: 0; right: 0; height: 430px; }
.br-ring, .br-shape { position: absolute; left: 50%; top: 0; width: 360px; height: 360px; margin-left: -180px; overflow: visible; }
.br-tick { stroke: rgba(255,255,255,.12); stroke-width: 2; stroke-linecap: round; transition: stroke .6s ease; }
.br-tick-on { stroke: var(--br-fill); transition: stroke 1.6s ease; }
.br-tick-head { stroke: #fff; stroke-width: 2.6; }
.br-shape g { transform-origin: 0 0; transform-box: view-box; }
.br-shape path { fill: var(--br-fill); transition: fill 1.6s ease; }
.br-echo path { opacity: .16; }
.br-echo-2 path { opacity: .07; }
.br-read { position: absolute; left: 0; right: 0; top: 0; height: 360px; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #121318; pointer-events: none; }
.br-word { font-size: 17px; font-weight: 500; letter-spacing: -.01em; }
.br-count { font-size: 76px; line-height: .95; font-weight: 300; letter-spacing: -.04em; font-variant-numeric: tabular-nums; margin-top: 4px !important; animation: br-count .5s var(--br-spring); }
@keyframes br-count { from { transform: translateY(8px) scale(.94); opacity: .2; } }
.br-meta { position: absolute; left: 0; right: 0; top: 384px; text-align: center; font-size: 14px; color: var(--br-ink2); font-variant-numeric: tabular-nums; }
.br-meta span { margin: 0 8px; color: var(--br-ink3); }

.br-strip { position: absolute; left: 0; right: 0; top: 566px; height: 120px; -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 28px, #000 calc(100% - 28px), transparent); mask-image: linear-gradient(90deg, transparent 0, #000 28px, #000 calc(100% - 28px), transparent); }
.br-strip svg { display: block; }
.br-base { stroke: rgba(255,255,255,.08); stroke-width: 1; }
.br-area { fill: var(--br-fill); opacity: .1; transition: fill 1.6s ease; }
.br-line-future { fill: none; stroke: rgba(255,255,255,.34); stroke-width: 1.6; stroke-dasharray: 2 4; stroke-linecap: round; }
.br-line-past { fill: none; stroke: var(--br-fill); stroke-width: 2.4; stroke-linejoin: round; transition: stroke 1.6s ease; }
.br-dot { fill: rgba(255,255,255,.55); }
.br-dot-past { fill: rgba(255,255,255,.22); }
.br-name { font-size: 11px; font-weight: 500; fill: #8a8f99; letter-spacing: .02em; }
.br-head { stroke: rgba(255,255,255,.18); stroke-width: 1; }
.br-ball { fill: #fff; }
.br-pulse { fill: none; stroke: #fff; stroke-width: 1.5; transform-box: fill-box; transform-origin: center; animation: br-pulse .55s cubic-bezier(.2,.7,.3,1) forwards; }
@keyframes br-pulse { from { transform: scale(.45); opacity: .9; } to { transform: scale(1.25); opacity: 0; } }

.br-dock { position: absolute; left: 20px; right: 20px; bottom: 52px; display: flex; gap: 12px; align-items: center; }
.br-seg { position: relative; flex: 1; height: 56px; border-radius: 28px; display: flex; padding: 5px; }
.br-seg-pill { position: absolute; top: 5px; bottom: 5px; left: 5px; width: calc((100% - 10px) / 3); border-radius: 23px; background: rgba(255,255,255,.16); transition: transform .45s var(--br-spring); }
.br-seg button { position: relative; flex: 1; border-radius: 23px; font-size: 15px; font-weight: 500; color: var(--br-ink2); transition: color .3s; font-variant-numeric: tabular-nums; }
.br-seg button[aria-checked="true"] { color: #fff; }
.br-play { width: 56px; height: 56px; border-radius: 50%; background: #f3f4f7; color: #0a0b0e; display: grid; place-items: center; flex: none; transition: transform .3s var(--br-spring); }
.br-play:active { transform: scale(.9); }
.br-play svg { width: 22px; height: 22px; fill: currentColor; }
.br-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 6; }

@media (prefers-reduced-motion: reduce) {
  .br-count, .br-pulse { animation: none; }
  .br-pulse { opacity: 0; }
}
`;
