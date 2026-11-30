"use client";
// Construct Design · volt. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=volt

/**
 * VOLT · iPhone app screen (Travel)
 *
 * The home screen of an electric car's companion app, at night in the
 * garage. The car stands in the middle on a dark floor with its reflection
 * under it, a slow sheen of light passing over the paint. Under it, the
 * battery as a row of 50 cells that fill as it charges: the percentage and
 * the range count up on their own, a current runs along the lit cells, and a
 * limit marker (drag it, or ←/→) sets where charging stops.
 *
 * Tap the lock and the headlight bar flashes twice with two soft clunks.
 * Turn climate on and the fan spins up while the cabin temperature climbs to
 * the target you set with − and +. Below, nearby chargers scroll sideways,
 * each with its live free stalls.
 *
 * One file, React only. Space Grotesk comes from Google Fonts.
 *
 *   <Volt />
 *   <Volt name="Pearl" charge={64} accent="#35d6ff" />
 *
 * Props
 *   name      the car's name                           "Pearl"
 *   charge    battery % when the screen opens           78
 *   accent    the charge colour                        "#35d6ff"
 *   image     the car, cut out                         "/design/apps/volt/car.webp"
 *   sound     clunks, ticks and the fan (after a tap)  true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: the limit marker is a slider (←/→ 5 %); every control is a button.
 * Reduced motion: no sheen, no current, numbers jump.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE } from "react";

type Props = {
  name?: string;
  charge?: number;
  accent?: string;
  image?: string;
  sound?: boolean;
};

const CELLS = 50;
const KM_PER_PCT = 4.0; // 400 km at 100 %
const CHARGERS = [
  { name: "Volta Hub Certosa", kw: 350, km: 2.4, free: 4, of: 6, price: "0,59 €/kWh" },
  { name: "Arc Point Tortona", kw: 22, km: 1.1, free: 2, of: 2, price: "0,49 €/kWh" },
  { name: "Ampère Assago", kw: 150, km: 6.1, free: 1, of: 4, price: "0,55 €/kWh" },
];

type Tone = { f: number; to?: number; d?: number; g?: number; at?: number; type?: OscillatorType; noise?: boolean };
function useSound(on: boolean) {
  const ac = useRef<AudioContext | null>(null);
  useEffect(() => () => void ac.current?.close(), []);
  return useCallback(
    (tones: Tone[], gesture = false) => {
      if (!on || typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
      if (!ac.current) {
        if (!gesture) return;
        const C = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!C) return;
        ac.current = new C();
      }
      const a = ac.current;
      if (a.state === "suspended") void a.resume();
      for (const t of tones) {
        const t0 = a.currentTime + 0.005 + (t.at ?? 0);
        const d = Math.min(0.06, t.d ?? 0.045);
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, t.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(a.destination);
        if (t.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const src = a.createBufferSource();
          const f = a.createBiquadFilter();
          f.type = "lowpass";
          f.frequency.value = t.f;
          src.buffer = buf;
          src.connect(f).connect(g);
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

export default function Volt({ name = "Pearl", charge = 78, accent = "#35d6ff", image = "/design/apps/volt/car.webp", sound = true }: Props) {
  const [pct, setPct] = useState(charge);
  const [limit, setLimit] = useState(90);
  const [locked, setLocked] = useState(true);
  const [flash, setFlash] = useState(0);
  const [climate, setClimate] = useState(false);
  const [target, setTarget] = useState(21);
  const [cabin, setCabin] = useState(14);
  const play = useSound(sound);
  const track = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => setPct(charge), [charge]);

  // Charging: a percent every 2.6 s until the limit. The demo starts over 6 s after it gets there.
  useEffect(() => {
    const id = window.setTimeout(
      () => setPct((p) => (p >= limit ? Math.max(40, charge) : p + 1)),
      pct >= limit ? 6000 : 2600,
    );
    return () => window.clearTimeout(id);
  }, [pct, limit, charge]);

  // The cabin drifts toward the target while climate is on, and back toward 14° when it's off.
  useEffect(() => {
    const goal = climate ? target : 14;
    if (Math.abs(cabin - goal) < 0.05) return;
    const id = window.setTimeout(() => setCabin((c) => Math.round((c + Math.sign(goal - c) * 0.5) * 10) / 10), climate ? 380 : 900);
    return () => window.clearTimeout(id);
  }, [cabin, climate, target]);

  const charging = pct < limit;
  const range = Math.round(pct * KM_PER_PCT);
  const minsToLimit = Math.max(0, (limit - pct) * 7); // ~7 min a percent on 11 kW
  const full = 9 * 60 + 41 + minsToLimit; // from 9:41, the clock on the status bar
  const fullAt = `${Math.floor(full / 60) % 24}:${String(full % 60).padStart(2, "0")}`;
  const lit = Math.round((pct / 100) * CELLS);
  const limitCell = (limit / 100) * CELLS;

  const setLimitFromX = (x: number, gesture: boolean) => {
    const r = track.current?.getBoundingClientRect();
    if (!r) return;
    const v = Math.round((((x - r.left) / r.width) * 100) / 5) * 5;
    const nv = Math.max(50, Math.min(100, v));
    setLimit((old) => {
      if (old !== nv) play([{ f: 1500 + nv * 8, d: 0.018, g: 0.03, type: "triangle" }], gesture);
      return nv;
    });
  };
  const down = (e: RPE<HTMLDivElement>) => {
    dragging.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    setLimitFromX(e.clientX, true);
  };
  const move = (e: RPE<HTMLDivElement>) => dragging.current && setLimitFromX(e.clientX, true);
  const up = () => (dragging.current = false);

  const toggleLock = () => {
    const next = !locked;
    setLocked(next);
    setFlash((f) => f + 1);
    play(
      next
        ? [
            { f: 900, d: 0.03, g: 0.05, noise: true },
            { f: 700, d: 0.04, g: 0.045, noise: true, at: 0.18 },
          ]
        : [{ f: 1100, d: 0.035, g: 0.05, noise: true }],
      true,
    );
  };
  const toggleClimate = () => {
    const next = !climate;
    setClimate(next);
    play(next ? [{ f: 300, to: 620, d: 0.06, g: 0.045 }, { f: 620, to: 900, d: 0.05, g: 0.025, at: 0.05 }] : [{ f: 620, to: 260, d: 0.06, g: 0.04 }], true);
  };
  const step = (d: number) => {
    setTarget((t) => Math.max(16, Math.min(28, t + d)));
    play([{ f: d > 0 ? 1180 : 940, d: 0.025, g: 0.035, type: "triangle" }], true);
  };

  return (
    <div className="vt-root" data-climate={climate} style={{ "--vt-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="vt-head">
        <button type="button" className="vt-car-name" onClick={() => play([{ f: 1200, d: 0.02, g: 0.025 }], true)}>
          <span>
            {name}
            <svg viewBox="0 0 12 12" aria-hidden>
              <path d="M3 4.5 6 7.5l3-3" />
            </svg>
          </span>
          <small>Aero 4 · Parked at home</small>
        </button>
        <button type="button" className="vt-glass vt-lock" aria-pressed={!locked} onClick={toggleLock} aria-label={locked ? "Unlock" : "Lock"}>
          <svg viewBox="0 0 24 24" aria-hidden className={locked ? "" : "vt-open"}>
            <rect x="5.5" y="10.5" width="13" height="9.5" rx="2.4" />
            <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" className="vt-shackle" />
          </svg>
          <span>{locked ? "Locked" : "Unlocked"}</span>
        </button>
      </header>

      <section className="vt-stage" aria-label={`${name}, ${pct}% charged`}>
        <div className="vt-floor" aria-hidden />
        <div className="vt-contact" aria-hidden />
        <div className="vt-car">
          <img src={image} alt="" draggable={false} />
          <div className="vt-sheen" style={{ WebkitMaskImage: `url(${image})`, maskImage: `url(${image})` } as CSSProperties} aria-hidden />
          <i className="vt-lights" key={flash} data-on={flash > 0} aria-hidden />
        </div>
        <div className="vt-reflect" aria-hidden>
          <img src={image} alt="" draggable={false} />
        </div>
      </section>

      <section className="vt-charge">
        <div className="vt-read">
          <p className="vt-pct" aria-live="polite">
            {pct}
            <span>%</span>
          </p>
          <div className="vt-side">
            <p className="vt-range">
              {range} <span>km</span>
            </p>
            <p className="vt-state">
              {charging ? (
                <>
                  <i className="vt-bolt" aria-hidden />
                  Charging · 11 kW
                </>
              ) : (
                "Charge limit reached"
              )}
            </p>
          </div>
        </div>

        <div
          className="vt-cells"
          ref={track}
          role="slider"
          tabIndex={0}
          aria-label="Charge limit"
          aria-valuemin={50}
          aria-valuemax={100}
          aria-valuenow={limit}
          aria-valuetext={`Stop charging at ${limit}%`}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              const nv = Math.max(50, Math.min(100, limit + (e.key === "ArrowRight" ? 5 : -5)));
              if (nv !== limit) play([{ f: 1500 + nv * 8, d: 0.018, g: 0.03, type: "triangle" }], true);
              setLimit(nv);
            }
          }}
        >
          {Array.from({ length: CELLS }, (_, i) => (
            <i
              key={i}
              data-s={i < lit ? (i === lit - 1 && charging ? "head" : "on") : i < limitCell ? "room" : "off"}
              style={{ animationDelay: `${(i * 0.035).toFixed(3)}s` }}
            />
          ))}
          <b className="vt-limit" style={{ left: `${limit}%` }} aria-hidden>
            <span>{limit}%</span>
          </b>
        </div>
        <p className="vt-note">
          {charging ? (
            <span className="vt-note-main">
              Full to {limit}% by <b>{fullAt}</b>
            </span>
          ) : (
            <span className="vt-note-main">Holding at {limit}%</span>
          )}
          <span>+44 km in the last hour</span>
        </p>
      </section>

      <section className="vt-climate">
        <button type="button" className="vt-fan-btn" role="switch" aria-checked={climate} onClick={toggleClimate}>
          <svg viewBox="0 0 24 24" aria-hidden className="vt-fan">
            <path d="M12 10.2c-.6-2.6-.1-5.6 2.4-6.2 2.2-.5 3.4 1.8 2.2 3.6-1 1.5-2.9 2.3-4.6 2.6ZM13.8 12c2.6-.6 5.6-.1 6.2 2.4.5 2.2-1.8 3.4-3.6 2.2-1.5-1-2.3-2.9-2.6-4.6ZM12 13.8c.6 2.6.1 5.6-2.4 6.2-2.2.5-3.4-1.8-2.2-3.6 1-1.5 2.9-2.3 4.6-2.6ZM10.2 12c-2.6.6-5.6.1-6.2-2.4-.5-2.2 1.8-3.4 3.6-2.2 1.5 1 2.3 2.9 2.6 4.6Z" />
            <circle cx="12" cy="12" r="1.3" />
          </svg>
          <span className="vt-cl-text">
            <b>Climate</b>
            <small>{climate ? (Math.abs(cabin - target) < 0.3 ? `Holding ${target}°` : `Cabin ${cabin.toFixed(1)}° → ${target}°`) : `Off · cabin ${cabin.toFixed(0)}°`}</small>
          </span>
        </button>
        <div className="vt-temp">
          <button type="button" aria-label="Cooler" onClick={() => step(-0.5)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M7 12h10" />
            </svg>
          </button>
          <span aria-live="polite">{target.toFixed(1)}°</span>
          <button type="button" aria-label="Warmer" onClick={() => step(0.5)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M7 12h10M12 7v10" />
            </svg>
          </button>
        </div>
      </section>

      <section className="vt-near">
        <header>
          <h2>Nearby chargers</h2>
          <button type="button" onClick={() => play([{ f: 1200, d: 0.02, g: 0.025 }], true)}>
            Map
          </button>
        </header>
        <ul>
          {CHARGERS.map((c) => (
            <li key={c.name}>
              <button type="button" className="vt-station" onClick={() => play([{ f: 980, d: 0.03, g: 0.03, type: "triangle" }], true)}>
                <span className="vt-kw">
                  {c.kw} <small>kW</small>
                </span>
                <span className="vt-st-name">{c.name}</span>
                <span className="vt-st-meta">
                  {c.km.toString().replace(".", ",")} km · {c.price}
                </span>
                <span className="vt-stalls" aria-label={`${c.free} of ${c.of} free`}>
                  {Array.from({ length: c.of }, (_, i) => (
                    <i key={i} data-free={i < c.free} />
                  ))}
                  <em>{c.free} free</em>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      <div className="vt-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="vt-status" aria-hidden>
      <span className="vt-time">9:41</span>
      <span className="vt-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400..700&display=swap');

.vt-root {
  --vt-ground: #0e1013;
  --vt-raised: #181b20;
  --vt-ink: #f2f4f6;
  --vt-ink2: rgba(242,244,246,.6);
  --vt-ink3: rgba(242,244,246,.38);
  --vt-rule: rgba(255,255,255,.08);
  --vt-spring: cubic-bezier(.3,1.3,.45,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: radial-gradient(120% 60% at 50% 28%, #1a1e24 0%, var(--vt-ground) 62%);
  color: var(--vt-ink);
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
:where(.vt-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.vt-root button:focus-visible, .vt-cells:focus-visible { outline: 2px solid var(--vt-accent); outline-offset: 3px; border-radius: 12px; }
:where(.vt-root) p, :where(.vt-root) h2, :where(.vt-root) ul { margin: 0; padding: 0; list-style: none; }
.vt-root img { max-width: none; }

.vt-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 5; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.vt-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.vt-sys { display: flex; gap: 6px; align-items: center; }
.vt-sys svg { fill: currentColor; display: block; }

.vt-glass {
  background: rgba(255,255,255,.08);
  -webkit-backdrop-filter: blur(18px) saturate(1.4); backdrop-filter: blur(18px) saturate(1.4);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.12), inset 0 0 0 .5px rgba(255,255,255,.1);
}
.vt-head { position: absolute; top: 58px; left: 20px; right: 16px; display: flex; align-items: center; justify-content: space-between; z-index: 3; }
.vt-car-name { display: flex; flex-direction: column; min-height: 44px; justify-content: center; }
.vt-car-name span { display: inline-flex; align-items: center; gap: 6px; font-family: "Space Grotesk", system-ui, sans-serif; font-size: 24px; font-weight: 600; letter-spacing: -.02em; }
.vt-car-name svg { width: 12px; height: 12px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; margin-top: 3px; opacity: .7; }
.vt-car-name small { font-size: 13px; color: var(--vt-ink2); margin-top: 1px; }
.vt-lock { height: 44px; padding: 0 14px 0 12px !important; border-radius: 22px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; transition: transform .3s var(--vt-spring), background .3s; }
.vt-lock:active { transform: scale(.94); }
.vt-lock[aria-pressed="true"] { background: color-mix(in oklab, var(--vt-accent) 22%, transparent); color: var(--vt-accent); }
.vt-lock svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; }
.vt-shackle { transition: transform .35s var(--vt-spring); transform-origin: 15.5px 10.5px; }
.vt-open .vt-shackle { transform: translateY(-2px) rotate(-28deg) translateX(-1px); }

.vt-stage { position: absolute; top: 112px; left: 0; right: 0; height: 260px; }
.vt-floor { position: absolute; left: 50%; top: 172px; width: 460px; height: 120px; margin-left: -230px; border-radius: 50%; background: radial-gradient(closest-side, rgba(255,255,255,.07), rgba(255,255,255,0)); }
.vt-contact { position: absolute; left: 50%; top: 200px; width: 330px; height: 34px; margin-left: -160px; border-radius: 50%; background: radial-gradient(closest-side, rgba(0,0,0,.75), rgba(0,0,0,0)); }
.vt-car { position: absolute; left: 10px; top: 16px; width: 373px; height: 214px; }
.vt-car img { width: 100%; height: 100%; display: block; object-fit: contain; }
.vt-sheen { position: absolute; inset: 0; -webkit-mask-size: 100% 100%; mask-size: 100% 100%;
  background: linear-gradient(105deg, transparent 0 38%, rgba(255,255,255,.34) 46%, transparent 54%) no-repeat;
  background-size: 300% 100%; mix-blend-mode: soft-light; animation: vt-sheen 7s ease-in-out infinite; }
@keyframes vt-sheen { 0% { background-position: 100% 0; } 60%, 100% { background-position: 0% 0; } }
.vt-lights { position: absolute; left: 3.6%; width: 46%; top: 50.6%; height: 4px; border-radius: 3px; background: color-mix(in oklab, var(--vt-accent) 30%, #fff); opacity: 0; transform: rotate(1.2deg); }
.vt-lights[data-on="true"] { animation: vt-flash .9s ease-out; }
@keyframes vt-flash { 0%, 40% { opacity: 0; box-shadow: none; } 8%, 48% { opacity: 1; box-shadow: 0 0 16px 6px rgba(220,245,255,.55); } 30%, 80%, 100% { opacity: 0; box-shadow: none; } }
.vt-reflect { position: absolute; left: 10px; top: 228px; width: 373px; height: 214px; transform: scaleY(-1); transform-origin: top; opacity: .18; pointer-events: none;
  -webkit-mask-image: linear-gradient(0deg, transparent 62%, #000 100%); mask-image: linear-gradient(0deg, transparent 62%, #000 100%); }
.vt-reflect img { width: 100%; height: 100%; object-fit: contain; display: block; filter: blur(1px); }

.vt-charge { position: absolute; top: 376px; left: 20px; right: 20px; }
.vt-read { display: flex; align-items: flex-end; justify-content: space-between; }
.vt-pct { font-family: "Space Grotesk", system-ui, sans-serif; font-size: 68px; line-height: .9; font-weight: 500; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.vt-pct span { font-size: 30px; color: var(--vt-ink2); letter-spacing: -.02em; margin-left: 2px; }
.vt-side { text-align: right; padding-bottom: 3px; }
.vt-range { font-family: "Space Grotesk", system-ui, sans-serif; font-size: 26px; font-weight: 500; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.vt-range span { font-size: 15px; color: var(--vt-ink2); }
.vt-state { margin-top: 3px !important; display: inline-flex; align-items: center; gap: 5px; font-size: 13px; color: var(--vt-accent); font-weight: 600; }
.vt-bolt { width: 7px; height: 11px; background: currentColor; clip-path: polygon(60% 0, 0 58%, 45% 58%, 35% 100%, 100% 40%, 55% 40%); animation: vt-blink 1.6s ease-in-out infinite; }
@keyframes vt-blink { 50% { opacity: .35; } }

.vt-cells { position: relative; margin-top: 32px; height: 38px; display: flex; gap: 2px; align-items: stretch; cursor: ew-resize; touch-action: none; padding: 0 0 0 0; }
.vt-cells i { flex: 1; border-radius: 2px; background: rgba(255,255,255,.07); transition: background .5s ease; }
.vt-cells i[data-s="room"] { background: rgba(255,255,255,.13); }
.vt-cells i[data-s="on"], .vt-cells i[data-s="head"] { background: var(--vt-accent); animation: vt-current 2.2s ease-in-out infinite; }
.vt-cells i[data-s="head"] { animation: vt-head 1.1s ease-in-out infinite; }
@keyframes vt-current { 0%, 100% { opacity: 1; } 6% { opacity: .55; } 14% { opacity: 1; } }
@keyframes vt-head { 50% { opacity: .35; } }
.vt-limit { position: absolute; top: -6px; bottom: -6px; width: 2px; margin-left: -1px; background: var(--vt-ink); border-radius: 1px; transition: left .35s var(--vt-spring); pointer-events: none; }
.vt-limit span { position: absolute; top: -22px; left: 50%; transform: translateX(-50%); font-size: 11px; font-weight: 700; padding: 2px 6px; border-radius: 6px; background: var(--vt-ink); color: var(--vt-ground); font-variant-numeric: tabular-nums; white-space: nowrap; }
.vt-note { margin-top: 12px !important; display: flex; justify-content: space-between; font-size: 13px; color: var(--vt-ink2); font-variant-numeric: tabular-nums; }
.vt-note b { color: var(--vt-ink); font-weight: 600; }
.vt-note > span:last-child { color: var(--vt-ink3); }

.vt-climate { position: absolute; top: 562px; left: 16px; right: 16px; height: 72px; border-radius: 20px; background: var(--vt-raised); display: flex; align-items: center; justify-content: space-between; padding: 0 8px 0 4px; box-shadow: inset 0 0 0 .5px var(--vt-rule); }
.vt-fan-btn { display: flex; align-items: center; gap: 12px; height: 64px; padding: 0 10px !important; border-radius: 16px; flex: 1; min-width: 0; }
.vt-fan { width: 40px; height: 40px; padding: 8px; border-radius: 50%; background: rgba(255,255,255,.08); fill: var(--vt-ink2); flex: none; transition: background .4s, fill .4s; }
.vt-root[data-climate="true"] .vt-fan { background: var(--vt-accent); fill: var(--vt-ground); animation: vt-spin 1.1s linear infinite; }
@keyframes vt-spin { to { transform: rotate(360deg); } }
.vt-cl-text b { display: block; font-size: 16px; font-weight: 600; }
.vt-cl-text small { display: block; margin-top: 2px; font-size: 13px; color: var(--vt-ink2); font-variant-numeric: tabular-nums; white-space: nowrap; }
.vt-root[data-climate="true"] .vt-cl-text small { color: var(--vt-accent); }
.vt-temp { display: flex; align-items: center; gap: 2px; flex: none; }
.vt-temp span { width: 54px; text-align: center; font-family: "Space Grotesk", system-ui, sans-serif; font-size: 20px; font-weight: 500; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.vt-temp button { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.07); transition: transform .25s var(--vt-spring); }
.vt-temp button:active { transform: scale(.88); }
.vt-temp svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; }

.vt-near { position: absolute; top: 656px; left: 0; right: 0; }
.vt-near header { display: flex; align-items: center; justify-content: space-between; padding: 0 20px; height: 32px; }
.vt-near h2 { font-size: 17px; font-weight: 600; letter-spacing: -.01em; }
.vt-near header button { font-size: 15px; color: var(--vt-accent); font-weight: 500; height: 44px; }
.vt-near ul { display: flex; gap: 10px; overflow-x: auto; padding: 8px 20px 4px; scroll-snap-type: x mandatory; scroll-padding: 20px; scrollbar-width: none; }
.vt-near ul::-webkit-scrollbar { display: none; }
.vt-near li { scroll-snap-align: start; flex: none; }
.vt-station { width: 214px; height: 112px; border-radius: 18px; background: var(--vt-raised); box-shadow: inset 0 0 0 .5px var(--vt-rule); padding: 12px 14px !important; display: grid; grid-template-columns: 1fr auto; grid-template-rows: auto auto 1fr; column-gap: 8px; text-align: left; transition: transform .3s var(--vt-spring); }
.vt-station:active { transform: scale(.97); }
.vt-kw { grid-column: 2; grid-row: 3; align-self: end; font-family: "Space Grotesk", system-ui, sans-serif; font-size: 18px; font-weight: 600; letter-spacing: -.03em; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; line-height: 1; }
.vt-kw small { font-size: 12px; color: var(--vt-ink2); font-weight: 500; letter-spacing: 0; }
.vt-st-name { grid-column: 1 / span 2; grid-row: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 15px; font-weight: 600; line-height: 1.2; }
.vt-st-meta { grid-column: 1 / span 2; grid-row: 2; font-size: 12px; color: var(--vt-ink2); margin-top: 3px; white-space: nowrap; }
.vt-stalls { grid-column: 1; grid-row: 3; align-self: end; display: flex; align-items: center; gap: 4px; }
.vt-stalls i { width: 12px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.12); }
.vt-stalls i[data-free="true"] { background: var(--vt-accent); }
.vt-stalls em { font-style: normal; font-size: 12px; color: var(--vt-ink2); margin-left: 4px; font-variant-numeric: tabular-nums; white-space: nowrap; }
.vt-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 6; }

@media (prefers-reduced-motion: reduce) {
  .vt-sheen, .vt-cells i, .vt-bolt, .vt-fan { animation: none !important; }
  .vt-limit { transition: none; }
}
`;
