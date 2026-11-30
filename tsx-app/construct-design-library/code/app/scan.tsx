"use client";
// Construct Design · scan. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=scan

/**
 * SCAN · iPhone app screen (Productivity)
 *
 * The camera of a receipt and document scanner. The viewfinder is a photo of
 * a receipt on a café table; over it the app hunts for the paper: a loose
 * outline drifts and shrinks onto the receipt's four corners, a scan line
 * sweeps inside it, and when it locks the corners snap to brackets and the
 * ring around the shutter fills (auto capture). Then the flash, a shutter
 * sound, and the page lifts off the table, flattens and flies into the stack
 * at the bottom left while the numbers it read appear above the shutter.
 *
 * It loops on its own as a demo; tap the shutter once it's locked to take it
 * yourself, switch Auto/Manual, or slide the mode row (ID card, Document,
 * Receipt, Whiteboard, Book).
 *
 * One file, React only. Martian Mono (for what the scanner reads) from Google Fonts.
 *
 *   <Scan />
 *   <Scan tone="#3dffa8" photo="/my/desk.webp" />
 *
 * Props
 *   tone     the detection colour (outline, ring, selected mode)         "#ffd60a"
 *   photo    the viewfinder picture                                     "/design/apps/scan/receipt.webp"
 *   corners  the paper's corners in screen points (TL, TR, BR, BL)       the receipt in the default photo
 *   sound    shutter, lock tick, mode ticks                             true
 *
 * Root is the 393×852 screen. Keyboard: Tab to the controls; Space/Enter
 * on the shutter; ←/→ on the mode row. Reduced motion: no sweep or flight,
 * the outline jumps straight to the corners.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Pt = [number, number];
type Props = {
  tone?: string;
  photo?: string;
  corners?: [Pt, Pt, Pt, Pt];
  sound?: boolean;
};
type Phase = "search" | "lock" | "flash" | "fly" | "read";

const DEFAULT_Q: [Pt, Pt, Pt, Pt] = [[122, 276], [299, 296], [276, 564], [93, 539]];
const START_Q: [Pt, Pt, Pt, Pt] = [[56, 178], [338, 170], [346, 650], [48, 664]];
// Where the scanner finds the merchant, the date and the total on the default photo.
const FOUND = [
  { label: "Café Brina", x: 206, y: 317, w: 72, h: 24 },
  { label: "17 Nov", x: 139, y: 345, w: 40, h: 14 },
  { label: "€23.40", x: 256, y: 482, w: 42, h: 17 },
];
const MODES = ["ID card", "Document", "Receipt", "Whiteboard", "Book"];
// What the scanner read off the receipt in the photo.
const READ = { shop: "Café Brina", where: "Corso Vinzaglio 12, Torino", when: "17 Nov 2026 · 21:48", total: "23.40", vat: "2.13", cat: "Meals" };

export default function Scan({ tone = "#ffd60a", photo = "/design/apps/scan/receipt.webp", corners = DEFAULT_Q, sound = true }: Props) {
  const [phase, setPhase] = useState<Phase>("search");
  const [q, setQ] = useState<Pt[]>(START_Q);
  const [ring, setRing] = useState(0);
  const [auto, setAuto] = useState(true);
  const [flash, setFlash] = useState(false);
  const [mode, setMode] = useState(2);
  const [pages, setPages] = useState(2);
  const [torch, setTorch] = useState(false);
  const play = useSound(sound);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  // Searching: the outline wanders and closes in on the paper; locked: it breathes.
  useEffect(() => {
    if (phase !== "search" && phase !== "lock") return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setQ(corners);
      if (phase === "search") {
        const id = window.setTimeout(() => setPhase("lock"), 900);
        return () => window.clearTimeout(id);
      }
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const s = (now - t0) / 1000;
      if (phase === "search") {
        const k = Math.min(1, s / 1.9);
        const e = 1 - Math.pow(1 - k, 3);
        const j = (1 - k) * 9 + 1.6;
        setQ(
          corners.map((c, i): Pt => [
            START_Q[i][0] + (c[0] - START_Q[i][0]) * e + Math.sin(s * 5.3 + i * 1.7) * j,
            START_Q[i][1] + (c[1] - START_Q[i][1]) * e + Math.cos(s * 4.1 + i * 2.3) * j,
          ])
        );
        if (k >= 1) {
          setPhase("lock");
          return;
        }
      } else {
        setQ(corners.map((c, i): Pt => [c[0] + Math.sin(s * 2.2 + i) * 0.7, c[1] + Math.cos(s * 1.9 + i) * 0.7]));
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [phase, corners]);

  // Lock: a tick, then (in Auto) the ring fills and it takes the picture (slower the first time).
  const firstRun = useRef(true);
  useEffect(() => {
    if (phase !== "lock") return;
    play({ f: 1250, d: 0.022, g: 0.03, type: "triangle" }, false);
    if (!auto) return;
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / (firstRun.current ? 2800 : 1500));
      setRing(k);
      if (k < 1) raf = requestAnimationFrame(step);
      else {
        firstRun.current = false;
        capture(false);
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, auto]);

  const capture = useCallback(
    (gesture: boolean) => {
      if (phaseRef.current !== "lock") return;
      setRing(1);
      setPhase("flash");
      setFlash(true);
      // The shutter: a bright click, then the curtain.
      play([{ f: 3200, d: 0.02, g: 0.05, noise: true }, { f: 900, d: 0.03, g: 0.04, noise: true, at: 0.05 }], gesture);
    },
    [play]
  );

  // The capture sequence, then the demo loops (remove the loop in a real app).
  useEffect(() => {
    const ids: number[] = [];
    const later = (ms: number, f: () => void) => ids.push(window.setTimeout(f, ms));
    if (phase === "flash") {
      later(110, () => setFlash(false));
      later(260, () => setPhase("fly"));
    } else if (phase === "fly") {
      later(620, () => {
        setPages((p) => p + 1);
        setPhase("read");
        play([{ f: 1046, d: 0.04, g: 0.03 }, { f: 1568, d: 0.05, g: 0.028, at: 0.06 }], false);
      });
    } else if (phase === "read") {
      later(3400, () => {
        setRing(0);
        setQ(START_Q);
        setPages(2);
        setPhase("search");
      });
    }
    return () => ids.forEach((i) => window.clearTimeout(i));
  }, [phase, play]);

  const pickMode = (i: number) => {
    const n = Math.max(0, Math.min(MODES.length - 1, i));
    if (n === mode) return;
    setMode(n);
    play({ f: 1900, d: 0.012, g: 0.025, noise: true });
  };

  const poly = q.map((p) => p.join(",")).join(" ");
  const clip = `polygon(${corners.map((p) => `${p[0]}px ${p[1]}px`).join(",")})`;
  const cx = corners.reduce((s, p) => s + p[0], 0) / 4;
  const cy = corners.reduce((s, p) => s + p[1], 0) / 4;
  const locked = phase === "lock";
  const status =
    phase === "search" ? `Looking for a ${MODES[mode].toLowerCase()}` : phase === "lock" ? (auto ? "Hold still" : "Ready · tap to scan") : phase === "read" ? "Saved to Expenses" : "Scanning";

  return (
    <div className="sc-root" style={{ "--sc-tone": tone } as CSSProperties} data-phase={phase}>
      <style>{css}</style>
      <div className="sc-view">
        <img className="sc-photo" src={photo} alt="Viewfinder: a receipt on a café table" draggable={false} />
        <div className="sc-torch" data-on={torch} />
        {/* the page lifting off and flying to the stack */}
        <div
          className="sc-page"
          style={{ clipPath: clip, WebkitClipPath: clip, transformOrigin: `${cx}px ${cy}px`, "--sc-dx": `${52 - cx}px`, "--sc-dy": `${770 - cy}px` } as CSSProperties}
          aria-hidden
        >
          <img src={photo} alt="" draggable={false} />
        </div>

        <svg className="sc-over" viewBox="0 0 393 852" width="393" height="852" aria-hidden>
          <defs>
            <mask id="sc-hole">
              <rect width="393" height="852" fill="#fff" />
              <polygon points={poly} fill="#000" />
            </mask>
            <clipPath id="sc-in">
              <polygon points={poly} />
            </clipPath>
            <linearGradient id="sc-sweep" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="var(--sc-tone)" stopOpacity="0" />
              <stop offset=".85" stopColor="var(--sc-tone)" stopOpacity=".28" />
              <stop offset="1" stopColor="var(--sc-tone)" stopOpacity=".9" />
            </linearGradient>
          </defs>
          <rect width="393" height="852" className="sc-dim" mask="url(#sc-hole)" />
          <polygon points={poly} className="sc-fill" />
          <g clipPath="url(#sc-in)">
            <rect x="0" y="0" width="393" height="90" className="sc-sweep" fill="url(#sc-sweep)" />
          </g>
          <polygon points={poly} className="sc-edge" />
          {q.map((p, i) => {
            const a = q[(i + 3) % 4];
            const b = q[(i + 1) % 4];
            const L = 22;
            const ua = unit(p, a);
            const ub = unit(p, b);
            return (
              <path
                key={i}
                className="sc-corner"
                d={`M${p[0] + ua[0] * L} ${p[1] + ua[1] * L} L${p[0]} ${p[1]} L${p[0] + ub[0] * L} ${p[1] + ub[1] * L}`}
              />
            );
          })}
          {corners === DEFAULT_Q
            ? FOUND.map((f, i) => (
                <g key={f.label} className="sc-ocr" transform={`translate(${f.x} ${f.y}) rotate(6.4)`} style={{ transitionDelay: `${0.15 + i * 0.22}s` }}>
                  <rect x={-f.w / 2} y={-f.h / 2} width={f.w} height={f.h} rx="3" className="sc-ocr-box" />
                  <g transform={`translate(${-f.w / 2} ${-f.h / 2 - 19})`}>
                    <rect width={f.label.length * 6.3 + 14} height="15" rx="7.5" className="sc-ocr-chip" />
                    <text x="7" y="10.6">{f.label}</text>
                  </g>
                </g>
              ))
            : null}
        </svg>
        <div className="sc-flash" data-on={flash} />
      </div>

      <div className="sc-topfade" aria-hidden />
      <StatusBar />
      <header className="sc-bar">
        <button type="button" className="sc-glass sc-cancel">
          Cancel
        </button>
        <button
          type="button"
          className="sc-glass sc-round"
          aria-pressed={torch}
          aria-label="Torch"
          onClick={() => {
            setTorch((v) => !v);
            play({ f: 2200, d: 0.015, g: 0.025, noise: true });
          }}
        >
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M13.5 3 6.5 13.2h5L10.5 21l7-10.2h-5Z" />
          </svg>
        </button>
        <div className="sc-glass sc-seg" role="radiogroup" aria-label="Capture">
          <span className="sc-seg-thumb" style={{ transform: auto ? "none" : "translateX(100%)" }} />
          {["Auto", "Manual"].map((m, i) => (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={auto === (i === 0)}
              onClick={() => {
                setAuto(i === 0);
                if (i === 1) setRing(0);
                play({ f: 1700, d: 0.012, g: 0.025, noise: true });
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </header>

      <p className="sc-status" role="status" aria-live="polite">
        <i />
        {status}
      </p>

      <section className="sc-read" aria-hidden={phase !== "read"}>
        <div className="sc-read-top">
          <span className="sc-check">
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="m5.5 12.5 4 4 9-9" />
            </svg>
          </span>
          <div>
            <p className="sc-shop">{READ.shop}</p>
            <p className="sc-where">{READ.where}</p>
          </div>
          <p className="sc-total">
            <small>€</small>
            {READ.total}
          </p>
        </div>
        <dl className="sc-fields">
          <div>
            <dt>Date</dt>
            <dd>{READ.when}</dd>
          </div>
          <div>
            <dt>VAT 10%</dt>
            <dd>€{READ.vat}</dd>
          </div>
          <div>
            <dt>Category</dt>
            <dd>{READ.cat}</dd>
          </div>
        </dl>
      </section>

      <div className="sc-bottom">
        <div
          className="sc-modes"
          role="radiogroup"
          aria-label="What you're scanning"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") pickMode(mode - 1);
            if (e.key === "ArrowRight") pickMode(mode + 1);
          }}
        >
          <div className="sc-modes-track" style={{ transform: `translateX(${-offset(mode)}px)` }}>
            {MODES.map((m, i) => (
              <button key={m} type="button" role="radio" tabIndex={-1} aria-checked={mode === i} className="sc-mode" onClick={() => pickMode(i)}>
                {m}
              </button>
            ))}
          </div>
        </div>
        <div className="sc-row">
          <button type="button" className="sc-stack" aria-label={`${pages} pages scanned`}>
            <span className="sc-thumb sc-thumb-back" />
            <span className="sc-thumb sc-thumb-mid" />
            <span className="sc-thumb sc-thumb-top" key={pages}>
              <img src={photo} alt="" draggable={false} />
            </span>
            <span className="sc-count">{pages}</span>
          </button>
          <button
            type="button"
            className="sc-shutter"
            aria-label="Take scan"
            disabled={!locked}
            onClick={() => capture(true)}
            style={{ "--sc-ring": ring } as CSSProperties}
          >
            <svg viewBox="0 0 84 84" aria-hidden>
              <circle cx="42" cy="42" r="39" className="sc-ring-bg" />
              <circle cx="42" cy="42" r="39" className="sc-ring" pathLength={100} style={{ strokeDashoffset: 100 - ring * 100 }} />
            </svg>
            <span className="sc-disc" />
          </button>
          <button type="button" className="sc-save">
            Save
            <b>{pages}</b>
          </button>
        </div>
      </div>
      <div className="sc-home" aria-hidden />
    </div>
  );
}

// Mode row: the selected word sits in the middle (approximate word widths).
const W = [64, 88, 72, 104, 54];
function offset(i: number) {
  let x = 0;
  for (let k = 0; k < i; k++) x += W[k] + 18;
  return x + W[i] / 2;
}
function unit(a: Pt, b: Pt): Pt {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const l = Math.hypot(dx, dy) || 1;
  return [dx / l, dy / l];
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
    <div className="sc-status-bar" aria-hidden>
      <span className="sc-clock">9:41</span>
      <span className="sc-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Martian+Mono:wdth,wght@87.5,400..600&display=swap');

.sc-root {
  --sc-spring: cubic-bezier(.3,1.35,.5,1);
  --sc-mono: "Martian Mono", ui-monospace, "SF Mono", Menlo, monospace;
  position: relative; overflow: hidden; width: 393px; height: 852px; background: #000; color: #fff;
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; -webkit-font-smoothing: antialiased;
  user-select: none; -webkit-user-select: none;
}
:where(.sc-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.sc-root button:focus-visible, .sc-modes:focus-visible { outline: 2px solid var(--sc-tone); outline-offset: 3px; border-radius: 14px; }
.sc-root p, .sc-root dl, .sc-root dd { margin: 0; }

.sc-view { position: absolute; inset: 0; }
.sc-photo, .sc-page img { position: absolute; top: 0; left: -87.5px; width: 568px; height: 852px; max-width: none; object-fit: cover; pointer-events: none; }
.sc-photo { filter: brightness(.92); transition: filter .5s; }
.sc-root[data-phase="lock"] .sc-photo { filter: brightness(.88); }
.sc-torch { position: absolute; inset: 0; background: radial-gradient(60% 45% at 50% 48%, rgba(255,250,235,.32), transparent 70%); mix-blend-mode: soft-light; opacity: 0; transition: opacity .4s; pointer-events: none; }
.sc-torch[data-on="true"] { opacity: 1; }
.sc-page { position: absolute; inset: 0; opacity: 0; pointer-events: none; }
.sc-root[data-phase="flash"] .sc-page { opacity: 1; transform: translateY(-6px) scale(1.03); filter: brightness(1.18) contrast(1.08) drop-shadow(0 18px 24px rgba(0,0,0,.6)); transition: transform .25s var(--sc-spring), filter .2s; }
.sc-root[data-phase="fly"] .sc-page { opacity: 1; filter: brightness(1.2) contrast(1.1); transform: translate(var(--sc-dx), var(--sc-dy)) scale(.15) rotate(-6deg); transition: transform .62s cubic-bezier(.55,0,.25,1), opacity .2s ease .5s; }

.sc-over { position: absolute; inset: 0; display: block; pointer-events: none; }
.sc-dim { fill: #000; opacity: .34; transition: opacity .5s; }
.sc-root[data-phase="lock"] .sc-dim { opacity: .52; }
.sc-root[data-phase="flash"] .sc-dim, .sc-root[data-phase="fly"] .sc-dim, .sc-root[data-phase="read"] .sc-dim { opacity: .6; }
.sc-fill { fill: var(--sc-tone); fill-opacity: .06; transition: fill-opacity .4s; }
.sc-root[data-phase="lock"] .sc-fill { fill-opacity: .14; }
.sc-edge { fill: none; stroke: var(--sc-tone); stroke-width: 1.5; stroke-opacity: .55; stroke-linejoin: round; }
.sc-root[data-phase="lock"] .sc-edge { stroke-opacity: .9; }
.sc-corner { fill: none; stroke: var(--sc-tone); stroke-width: 4.5; stroke-linecap: round; stroke-linejoin: round; }
.sc-root[data-phase="flash"] .sc-over polygon, .sc-root[data-phase="flash"] .sc-corner,
.sc-root[data-phase="fly"] .sc-over polygon, .sc-root[data-phase="fly"] .sc-corner,
.sc-root[data-phase="read"] .sc-over polygon, .sc-root[data-phase="read"] .sc-corner { opacity: 0; transition: opacity .2s; }
.sc-root[data-phase="read"] .sc-over .sc-dim { opacity: .6; }
.sc-ocr { opacity: 0; transition: opacity .25s ease; }
.sc-root[data-phase="lock"] .sc-ocr { opacity: 1; }
.sc-ocr-box { fill: var(--sc-tone); fill-opacity: .16; stroke: var(--sc-tone); stroke-width: 1.2; }
.sc-ocr-chip { fill: var(--sc-tone); }
.sc-ocr text { font-family: var(--sc-mono); font-size: 9.5px; font-weight: 600; fill: #000; }
.sc-sweep { animation: sc-sweep 1.5s cubic-bezier(.45,0,.55,1) infinite; }
.sc-root:not([data-phase="search"]) .sc-sweep { opacity: 0; }
@keyframes sc-sweep { from { transform: translateY(160px); } to { transform: translateY(600px); } }
.sc-flash { position: absolute; inset: 0; background: #fff; opacity: 0; pointer-events: none; transition: opacity .3s ease; }
.sc-flash[data-on="true"] { opacity: .85; transition: none; }

.sc-topfade { position: absolute; inset: 0 0 auto; height: 150px; background: linear-gradient(rgba(0,0,0,.55), transparent); pointer-events: none; }
.sc-status-bar { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.sc-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.sc-sys { display: flex; gap: 6px; align-items: center; }
.sc-sys svg { fill: currentColor; display: block; }

.sc-glass { background: rgba(28,28,30,.5); -webkit-backdrop-filter: blur(20px) saturate(1.5); backdrop-filter: blur(20px) saturate(1.5); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.16), inset 0 1px 0 rgba(255,255,255,.1); }
.sc-bar { position: absolute; top: 58px; left: 16px; right: 16px; height: 44px; display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; }
.sc-cancel { justify-self: start; height: 40px; padding: 0 16px; border-radius: 20px; font-size: 15px; font-weight: 600; }
.sc-round { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: background .25s, color .25s, transform .25s var(--sc-spring); }
.sc-round:active, .sc-cancel:active { transform: scale(.93); }
.sc-round svg { width: 20px; height: 20px; fill: currentColor; }
.sc-round[aria-pressed="true"] { background: var(--sc-tone); color: #000; }
.sc-seg { justify-self: end; position: relative; display: grid; grid-template-columns: 1fr 1fr; width: 148px; height: 40px; padding: 3px; border-radius: 20px; }
.sc-seg-thumb { position: absolute; top: 3px; left: 3px; width: 71px; height: 34px; border-radius: 17px; background: rgba(255,255,255,.92); transition: transform .4s var(--sc-spring); }
.sc-seg button { position: relative; font-size: 13px; font-weight: 600; color: rgba(255,255,255,.8); transition: color .25s; }
.sc-seg button[aria-checked="true"] { color: #000; }

.sc-status { position: absolute; top: 120px; left: 50%; transform: translateX(-50%); height: 32px; padding: 0 14px 0 12px; border-radius: 16px; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap;
  font-size: 13.5px; font-weight: 600; background: rgba(0,0,0,.5); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); transition: background .3s, color .3s; }
.sc-status i { width: 7px; height: 7px; border-radius: 50%; background: rgba(255,255,255,.5); animation: sc-blink 1s ease-in-out infinite; }
.sc-root[data-phase="lock"] .sc-status { background: var(--sc-tone); color: #000; }
.sc-root[data-phase="lock"] .sc-status i { background: #000; }
.sc-root[data-phase="read"] .sc-status i { background: var(--sc-tone); animation: none; }
@keyframes sc-blink { 50% { opacity: .3; } }

.sc-read {
  position: absolute; left: 12px; right: 12px; top: 400px; z-index: 3; padding: 16px 16px 14px; border-radius: 26px;
  background: rgba(20,20,22,.9); -webkit-backdrop-filter: blur(26px) saturate(1.6); backdrop-filter: blur(26px) saturate(1.6);
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14), 0 20px 50px -20px rgba(0,0,0,.8);
  transform: translateY(30px) scale(.96); opacity: 0; transition: transform .3s ease, opacity .2s ease; pointer-events: none;
}
.sc-root[data-phase="read"] .sc-read { transform: none; opacity: 1; transition: transform .55s var(--sc-spring), opacity .25s ease; }
.sc-read-top { display: grid; grid-template-columns: 32px 1fr auto; gap: 12px; align-items: center; }
.sc-check { width: 32px; height: 32px; border-radius: 50%; background: var(--sc-tone); color: #000; display: grid; place-items: center; }
.sc-check svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.6; stroke-linecap: round; stroke-linejoin: round; }
.sc-shop { font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.sc-where { font-size: 12.5px; color: rgba(255,255,255,.6); margin-top: 1px !important; }
.sc-total { font-family: var(--sc-mono); font-size: 24px; font-weight: 500; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.sc-total small { font-size: 15px; color: rgba(255,255,255,.6); margin-right: 2px; }
.sc-fields { display: grid; grid-template-columns: 1.5fr 1fr 1fr; margin-top: 14px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,.1); }
.sc-fields dt { font-size: 11.5px; color: rgba(255,255,255,.55); font-weight: 500; }
.sc-fields dd { font-family: var(--sc-mono); font-size: 11.5px; margin-top: 3px; white-space: nowrap; }
.sc-root[data-phase="read"] .sc-fields > div { animation: sc-type .4s steps(8) both; }
.sc-root[data-phase="read"] .sc-fields > div:nth-child(2) { animation-delay: .12s; }
.sc-root[data-phase="read"] .sc-fields > div:nth-child(3) { animation-delay: .24s; }
@keyframes sc-type { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }

.sc-bottom { position: absolute; left: 0; right: 0; bottom: 0; height: 210px; background: linear-gradient(rgba(0,0,0,0), rgba(0,0,0,.72) 30%, #000 70%); padding-top: 40px; }
.sc-modes { position: relative; height: 34px; overflow: hidden; outline: none; -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent); mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent); }
.sc-modes-track { position: absolute; left: 50%; top: 0; display: flex; gap: 18px; transition: transform .5s var(--sc-spring); }
.sc-mode { height: 34px; font-size: 13px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: rgba(255,255,255,.62); white-space: nowrap; transition: color .25s; }
.sc-mode:nth-child(1) { width: 64px; } .sc-mode:nth-child(2) { width: 88px; } .sc-mode:nth-child(3) { width: 72px; } .sc-mode:nth-child(4) { width: 104px; } .sc-mode:nth-child(5) { width: 54px; }
.sc-mode[aria-checked="true"] { color: var(--sc-tone); }
.sc-row { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; padding: 14px 28px 0; }
.sc-stack { position: relative; justify-self: start; width: 52px; height: 62px; }
.sc-thumb { position: absolute; left: 4px; top: 2px; width: 44px; height: 58px; border-radius: 6px; background: #d9d4cb; box-shadow: 0 0 0 1.5px rgba(255,255,255,.9); overflow: hidden; }
.sc-thumb-back { transform: rotate(-9deg) translate(-3px, 1px); background: #bfb9ae; }
.sc-thumb-mid { transform: rotate(5deg); background: #cfc9be; }
.sc-thumb-top { animation: sc-land .45s var(--sc-spring); }
.sc-thumb-top img { position: absolute; width: 118px; height: 177px; max-width: none; left: -37.5px; top: -57px; transform: rotate(-4deg) scale(1.08); filter: brightness(1.25) contrast(1.1); }
@keyframes sc-land { from { transform: scale(1.4) rotate(-8deg); } }
.sc-count { position: absolute; right: -6px; top: -6px; min-width: 22px; height: 22px; border-radius: 11px; background: var(--sc-tone); color: #000; font-size: 12px; font-weight: 700; display: grid; place-items: center; font-variant-numeric: tabular-nums; box-shadow: 0 0 0 2px #000; }
.sc-shutter { position: relative; width: 84px; height: 84px; border-radius: 50%; display: grid; place-items: center; transition: transform .2s var(--sc-spring); }
.sc-shutter:active:not(:disabled) { transform: scale(.92); }
.sc-shutter:disabled { cursor: default; }
.sc-shutter svg { position: absolute; inset: 0; transform: rotate(-90deg); }
.sc-ring-bg { fill: none; stroke: #fff; stroke-width: 4; }
.sc-ring { fill: none; stroke: var(--sc-tone); stroke-width: 4.5; stroke-dasharray: 100 100; stroke-linecap: round; }
.sc-disc { width: 66px; height: 66px; border-radius: 50%; background: #fff; transition: transform .2s var(--sc-spring); }
.sc-root[data-phase="flash"] .sc-disc { transform: scale(.86); }
.sc-save { justify-self: end; height: 44px; padding: 0 8px 0 16px; border-radius: 22px; display: inline-flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 600; background: rgba(255,255,255,.14); }
.sc-save b { min-width: 28px; height: 28px; border-radius: 14px; background: #fff; color: #000; display: grid; place-items: center; font-size: 13px; font-variant-numeric: tabular-nums; }
.sc-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .sc-sweep, .sc-status i, .sc-thumb-top, .sc-fields > div { animation: none !important; }
  .sc-page { display: none; }
  .sc-read, .sc-modes-track, .sc-seg-thumb { transition: opacity .2s; }
}
`;
