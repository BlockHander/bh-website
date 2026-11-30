"use client";
// Construct Design · hearth. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=hearth

/**
 * HEARTH · iPhone app screen (Home)
 *
 * A smart-home panel that feels like a piece of hardware: graphite, machined
 * edges, thin numerals. The room you pick fills the top as a photograph at
 * night, and it is lit by your finger: drag the light fader and the room in
 * the photo brightens, the lamp's pool of light grows and warms. Below, a
 * brushed-metal thermostat dial turns under your finger (the ticks between
 * the room's temperature and the target light up amber for heating, blue for
 * cooling), and today's energy draws as a line with a live reading.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Hearth />
 *   <Hearth home="Flat 12" glow="#ffd27a" />
 *
 * Props
 *   home     the home's name in the toolbar                 "Casa Lago"
 *   glow     the colour of the light (fader, ticks, lamp)   "#ffad5c"
 *   rooms    three night photos: [living, kitchen, bedroom] "/design/apps/hearth/*.webp"
 *
 * The root is the screen itself: 393 × 852 (iPhone 16/17 Pro points).
 * Keyboard: the fader and the dial are sliders: ←/→ (or ↑/↓) change them,
 * Home/End jump to the ends. Reduced motion: no live energy wobble.
 */

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  home?: string;
  glow?: string;
  rooms?: [string, string, string];
};

const PHOTOS: [string, string, string] = ["/design/apps/hearth/living-room.webp", "/design/apps/hearth/kitchen.webp", "/design/apps/hearth/bedroom.webp"];

// Each room: its main light, where the lamp sits in the photo, the air inside, the target.
const ROOMS = [
  { name: "Living room", light: "Floor lamp", lamp: "50% 29%", level: 0.64, inside: 20.8, target: 21.5, pos: "50% 46%" },
  { name: "Kitchen", light: "Island pendants", lamp: "52% 24%", level: 0.42, inside: 20.4, target: 20.5, pos: "50% 40%" },
  { name: "Bedroom", light: "Bedside lamp", lamp: "76% 33%", level: 0.24, inside: 19.6, target: 18.5, pos: "50% 45%" },
];

// kW, hour by hour, 00:00 → 21:00 (it is 21:41: the evening peak is cooking and the oven).
const KW = [0.42, 0.38, 0.36, 0.35, 0.35, 0.37, 0.52, 0.94, 1.12, 0.71, 0.48, 0.44, 0.61, 0.83, 0.47, 0.42, 0.45, 0.69, 1.36, 1.92, 1.41, 1.18];
const T_MIN = 16;
const T_MAX = 28;
const SWEEP = 270;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function Hearth({ home = "Casa Lago", glow = "#ffad5c", rooms = PHOTOS }: Props) {
  const [room, setRoom] = useState(0);
  const [away, setAway] = useState(false);
  const [levels, setLevels] = useState(ROOMS.map((r) => r.level));
  const [on, setOn] = useState([true, true, true]);
  const [targets, setTargets] = useState(ROOMS.map((r) => r.target));
  const [nowKw, setNowKw] = useState(1.18);
  const [today, setToday] = useState(14.62);
  const [dragging, setDragging] = useState<"fader" | "dial" | null>(null);
  const fader = useRef<HTMLDivElement>(null);
  const fillId = `ht-fill-${useId().replace(/:/g, "")}`;
  const dial = useRef<HTMLDivElement>(null);

  const r = ROOMS[room];
  const lit = away || !on[room] ? 0 : levels[room];
  const target = targets[room];

  // The meter is live: the reading wanders and the day's total creeps up.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setNowKw((k) => Math.round(clamp(k + (Math.random() - 0.5) * 0.16, 0.96, 1.42) * 100) / 100);
      setToday((t) => Math.round((t + 0.01) * 100) / 100);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  // Fader: the light follows the finger 1:1.
  const setLevel = (v: number) => {
    setLevels((ls) => ls.map((l, i) => (i === room ? clamp(v, 0, 1) : l)));
    if (!on[room] && v > 0) setOn((o) => o.map((x, i) => (i === room ? true : x)));
    if (away) setAway(false);
  };
  const faderAt = (x: number) => {
    const b = fader.current!.getBoundingClientRect();
    setLevel(Math.round(((x - b.left) / b.width) * 100) / 100);
  };
  const faderDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging("fader");
    faderAt(e.clientX);
  };
  const faderKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowRight: 0.05, ArrowUp: 0.05, ArrowLeft: -0.05, ArrowDown: -0.05 }[e.key];
    if (d !== undefined) {
      e.preventDefault();
      setLevel(Math.round((lit + d) * 100) / 100);
    } else if (e.key === "Home") setLevel(0);
    else if (e.key === "End") setLevel(1);
  };

  // Dial: the angle around the centre, over a 270° sweep, in half degrees.
  const setTarget = (v: number) => setTargets((ts) => ts.map((t, i) => (i === room ? clamp(Math.round(v * 2) / 2, T_MIN, T_MAX) : t)));
  const dialAt = (x: number, y: number) => {
    const b = dial.current!.getBoundingClientRect();
    let a = (Math.atan2(x - (b.left + b.width / 2), -(y - (b.top + b.height / 2))) * 180) / Math.PI; // 0 = up, clockwise
    a = clamp(a, -SWEEP / 2, SWEEP / 2);
    setTarget(T_MIN + ((a + SWEEP / 2) / SWEEP) * (T_MAX - T_MIN));
  };
  const dialDown = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging("dial");
    dialAt(e.clientX, e.clientY);
  };
  const dialKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = { ArrowRight: 0.5, ArrowUp: 0.5, ArrowLeft: -0.5, ArrowDown: -0.5 }[e.key];
    if (d !== undefined) {
      e.preventDefault();
      setTarget(target + d);
    } else if (e.key === "Home") setTarget(T_MIN);
    else if (e.key === "End") setTarget(T_MAX);
  };

  const angle = ((target - T_MIN) / (T_MAX - T_MIN)) * SWEEP - SWEEP / 2;
  const heat = target > r.inside + 0.2;
  const cool = target < r.inside - 0.2;
  const ticks = 49;
  const lo = Math.min(target, r.inside);
  const hi = Math.max(target, r.inside);

  // Warmer and dimmer at the bottom, whiter at the top: 2200 K → 3000 K.
  const k = Math.round(2200 + lit * 800);
  const photoStyle = {
    backgroundImage: `url("${rooms[room]}")`,
    backgroundPosition: r.pos,
    filter: `brightness(${(0.28 + lit * 0.95).toFixed(3)}) saturate(${(0.7 + lit * 0.45).toFixed(3)})`,
  } as CSSProperties;

  const max = 2;
  const pts = KW.map((v, i) => [(i / 23) * 100, 40 - (v / max) * 36] as const);
  const lastY = 40 - (nowKw / max) * 36;
  const path = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ") + ` L${((21.68 / 23) * 100).toFixed(2)} ${lastY.toFixed(2)}`;

  return (
    <div className={`ht-root${dragging ? " is-dragging" : ""}`} style={{ "--ht-glow": glow, "--ht-lit": lit } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="ht-top">
        <button type="button" className="ht-home">
          {home}
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M7 10l5 5 5-5" />
          </svg>
        </button>
        <button type="button" className="ht-glass" aria-label="Night scene">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z" />
          </svg>
        </button>
      </header>

      <section className="ht-hero" aria-label={r.name}>
        <div key={room} className="ht-photo" style={photoStyle} aria-hidden />
        <div className="ht-lamp" style={{ "--ht-at": r.lamp } as CSSProperties} aria-hidden />
        <div className="ht-scrim" aria-hidden />
        <button
          type="button"
          role="switch"
          aria-checked={on[room] && !away}
          aria-label={`${r.light}`}
          className={`ht-switch${on[room] && !away ? " is-on" : ""}`}
          onClick={() => {
            setAway(false);
            setOn((o) => o.map((x, i) => (i === room ? !(x && !away) : x)));
          }}
        >
          <i />
        </button>
        <div className="ht-hero-text">
          <h1>{away ? "Away" : r.name}</h1>
          <p>
            {away ? "Everything off · eco 17°" : `${r.light} ${Math.round(lit * 100)} % · ${k} K`}
          </p>
        </div>
      </section>

      <div
        ref={fader}
        className="ht-fader"
        role="slider"
        tabIndex={0}
        aria-label={`${r.light} brightness`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(lit * 100)}
        aria-valuetext={`${Math.round(lit * 100)} percent`}
        onPointerDown={faderDown}
        onPointerMove={(e) => dragging === "fader" && faderAt(e.clientX)}
        onPointerUp={() => setDragging(null)}
        onPointerCancel={() => setDragging(null)}
        onKeyDown={faderKey}
      >
        <i className="ht-fader-fill" style={{ width: `${Math.max(lit * 100, 0)}%` }} />
        <FaderText light={r.light} pct={Math.round(lit * 100)} />
        <span className="ht-fader-on" style={{ clipPath: `inset(0 ${100 - lit * 100}% 0 0)` }} aria-hidden>
          <FaderText light={r.light} pct={Math.round(lit * 100)} />
        </span>
      </div>

      <ul className="ht-rooms" aria-label="Rooms">
        {ROOMS.map((x, i) => {
          const l = away || !on[i] ? 0 : levels[i];
          return (
            <li key={x.name}>
              <button type="button" aria-pressed={room === i && !away} className={room === i && !away ? "is-on" : ""} onClick={() => { setRoom(i); setAway(false); }}>
                <RoomGlyph i={i} />
                <b>{x.name.split(" ")[0]}</b>
                <span>{l ? `${Math.round(l * 100)} %` : "Off"}</span>
                {l > 0 && <em style={{ opacity: 0.35 + l * 0.65 }} aria-hidden />}
              </button>
            </li>
          );
        })}
        <li>
          <button type="button" aria-pressed={away} className={away ? "is-on" : ""} onClick={() => setAway((a) => !a)}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l4-4-4-4M14 12H4" />
            </svg>
            <b>Away</b>
            <span>{away ? "On" : "Leave"}</span>
          </button>
        </li>
      </ul>

      <section className="ht-climate">
        <div
          ref={dial}
          className={`ht-dial${heat ? " is-heat" : cool ? " is-cool" : ""}`}
          role="slider"
          tabIndex={0}
          aria-label={`${r.name} thermostat`}
          aria-valuemin={T_MIN}
          aria-valuemax={T_MAX}
          aria-valuenow={target}
          aria-valuetext={`${target.toFixed(1)} degrees`}
          onPointerDown={dialDown}
          onPointerMove={(e) => dragging === "dial" && dialAt(e.clientX, e.clientY)}
          onPointerUp={() => setDragging(null)}
          onPointerCancel={() => setDragging(null)}
          onKeyDown={dialKey}
        >
          <svg className="ht-ticks" viewBox="0 0 176 176" aria-hidden>
            {Array.from({ length: ticks }, (_, i) => {
              const t = T_MIN + (i / (ticks - 1)) * (T_MAX - T_MIN);
              const a = (-SWEEP / 2 + (i / (ticks - 1)) * SWEEP) * (Math.PI / 180);
              const major = i % 4 === 0;
              const r1 = 86;
              const r2 = major ? 76 : 79;
              const active = (heat || cool) && t >= lo - 0.01 && t <= hi + 0.01;
              return (
                <line
                  key={i}
                  x1={(88 + Math.sin(a) * r1).toFixed(2)}
                  y1={(88 - Math.cos(a) * r1).toFixed(2)}
                  x2={(88 + Math.sin(a) * r2).toFixed(2)}
                  y2={(88 - Math.cos(a) * r2).toFixed(2)}
                  className={active ? "on" : major ? "major" : ""}
                />
              );
            })}
          </svg>
          <div className="ht-knob" style={{ transform: `rotate(${angle}deg)` }} aria-hidden>
            <i />
          </div>
          <div className="ht-dial-read" aria-hidden>
            <span className="ht-temp">
              {Math.floor(target)}
              <small>.{target % 1 ? "5" : "0"}°</small>
            </span>
            <span className="ht-mode">{away ? "Eco" : heat ? "Heating" : cool ? "Cooling" : "Holding"}</span>
          </div>
        </div>

        <div className="ht-side">
          <p className="ht-inside">
            <span>Inside</span>
            <b>{r.inside.toFixed(1)}°</b>
            <span>· 46 % humidity</span>
          </p>
          <div className="ht-energy">
            <p className="ht-label">Energy today</p>
            <p className="ht-kwh">
              {today.toFixed(2)}
              <small>kWh</small>
            </p>
            <div className="ht-spark-box">
            <svg viewBox="0 0 100 44" preserveAspectRatio="none" className="ht-spark" aria-hidden>
              <defs>
                <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0" stopColor="#f2efe9" stopOpacity=".16" />
                  <stop offset="1" stopColor="#f2efe9" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={`${path} L${((21.68 / 23) * 100).toFixed(2)} 44 L0 44 Z`} fill={`url(#${fillId})`} />
              <path d={path} fill="none" stroke="#d9d4cb" strokeWidth="1.3" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            </svg>
            <i className="ht-live" style={{ left: `${(21.68 / 23) * 100}%`, top: `${(lastY / 44) * 100}%` }} aria-hidden />
            </div>
            <p className="ht-now">
              <b>{nowKw.toFixed(2)} kW</b> now · €{(today * 0.268).toFixed(2)}
            </p>
          </div>
        </div>
      </section>

      <nav className="ht-tabs" aria-label="Hearth">
        <button type="button" className="is-on" aria-current="page">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M4 10.5L12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-5v6h-4A1.5 1.5 0 0 1 4 19z" className="fill" />
          </svg>
          Home
        </button>
        <button type="button">
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M13 3L5 13.5h6L10 21l8-10.5h-6z" />
          </svg>
          Energy
        </button>
        <button type="button">
          <svg viewBox="0 0 24 24" aria-hidden>
            <circle cx="12" cy="12" r="8" />
            <path d="M12 7.5V12l3 2" />
          </svg>
          Routines
        </button>
      </nav>
      <i className="ht-homebar" aria-hidden />
    </div>
  );
}

function FaderText({ light, pct }: { light: string; pct: number }) {
  return (
    <>
      <span className="ht-fader-label">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
        </svg>
        {light}
      </span>
      <span className="ht-fader-val">
        {pct}
        <small>%</small>
      </span>
    </>
  );
}

function RoomGlyph({ i }: { i: number }) {
  if (i === 0)
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11M3.5 13a1.5 1.5 0 0 1 3 0v1.5h11V13a1.5 1.5 0 0 1 3 0v4.5h-17zM6 17.5V19M18 17.5V19" />
      </svg>
    );
  if (i === 1)
    return (
      <svg viewBox="0 0 24 24" aria-hidden>
        <path d="M4 11h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6zM2.5 11H4M20 11h1.5M9 4.5c0 1.5 1.2 1.5 1.2 3M13.8 4.5c0 1.5 1.2 1.5 1.2 3" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      <path d="M3.5 18.5V7M3.5 14h17v4.5M20.5 14v-2.5a2.5 2.5 0 0 0-2.5-2.5h-7v5M7.2 11.5a1.7 1.7 0 1 0 0-.01" />
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="ht-status" aria-hidden>
      <span>9:41</span>
      <span className="ht-status-r">
        <svg viewBox="0 0 18 12" width="18" height="12">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 16 12" width="16" height="12">
          <path d="M8 2.2c2.4 0 4.6.9 6.2 2.5l1.2-1.3A10.4 10.4 0 0 0 8 .4 10.4 10.4 0 0 0 .6 3.4l1.2 1.3A8.6 8.6 0 0 1 8 2.2zm0 3.5c1.5 0 2.8.6 3.8 1.5l1.2-1.3A7 7 0 0 0 8 3.9a7 7 0 0 0-5 2l1.2 1.3c1-.9 2.3-1.5 3.8-1.5zm0 3.4c.6 0 1.1.2 1.5.6L8 11.3 6.5 9.7c.4-.4.9-.6 1.5-.6z" />
        </svg>
        <svg viewBox="0 0 27 13" width="27" height="13">
          <rect x=".5" y=".5" width="23" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".45" />
          <rect x="2" y="2" width="9" height="9" rx="2.4" />
          <path d="M25 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2z" opacity=".5" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@200..600&display=swap');

.ht-root {
  --ht-ground: #0b0b0c; --ht-raised: #17181a; --ht-ink: #f2efe9; --ht-ink2: #a9a49b; --ht-ink3: #75716b; --ht-rule: rgba(255,255,255,.08);
  --ht-cool: #8cc2ff; --ht-spring: cubic-bezier(.3,1.3,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px;
  background: var(--ht-ground); color: var(--ht-ink);
  font-family: "Hanken Grotesk", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.ht-root :where(button) { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ht-root :where(button, [role="slider"]):focus-visible { outline: 2px solid var(--ht-glow); outline-offset: 3px; }
.ht-root svg { display: block; }

.ht-status { position: absolute; inset: 0 0 auto; height: 54px; display: flex; align-items: center; justify-content: space-between; padding: 4px 30px 0 50px; z-index: 6;
  font: 600 17px/1 -apple-system, "SF Pro Text", system-ui, sans-serif; letter-spacing: -.01em; }
.ht-status-r { display: flex; gap: 6px; align-items: center; }
.ht-status-r svg { fill: currentColor; }

.ht-top { position: absolute; top: 56px; left: 16px; right: 16px; height: 44px; display: flex; align-items: center; justify-content: space-between; }
.ht-home { display: flex; align-items: center; gap: 4px; height: 44px; padding: 0 4px; font-size: 22px; font-weight: 600; letter-spacing: -.02em; }
.ht-home svg { width: 20px; height: 20px; fill: none; stroke: var(--ht-ink2); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; margin-top: 2px; }
.ht-glass { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center;
  background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14), inset 0 1px 0 rgba(255,255,255,.1);
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
.ht-glass svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linejoin: round; }

.ht-hero { position: absolute; top: 108px; left: 16px; right: 16px; height: 276px; border-radius: 30px; overflow: hidden; isolation: isolate; background: #050505;
  box-shadow: inset 0 0 0 .5px rgba(255,255,255,.12); }
.ht-photo { position: absolute; inset: -2%; background-size: cover; transition: filter .5s ease; animation: ht-fade .5s ease both; z-index: -2; }
@keyframes ht-fade { from { opacity: 0; } }
.ht-root.is-dragging .ht-photo { transition: none; }
.ht-lamp { position: absolute; inset: 0; z-index: -1; mix-blend-mode: screen; pointer-events: none;
  background: radial-gradient(circle at var(--ht-at), color-mix(in srgb, var(--ht-glow) 70%, #fff) 0%, color-mix(in srgb, var(--ht-glow) 55%, transparent) calc(4% + var(--ht-lit) * 16%), transparent calc(18% + var(--ht-lit) * 34%));
  opacity: calc(var(--ht-lit) * .85); transition: opacity .5s ease; }
.ht-root.is-dragging .ht-lamp { transition: none; }
.ht-scrim { position: absolute; inset: 0; background: linear-gradient(0deg, rgba(5,5,6,.78) 0%, rgba(5,5,6,0) 46%); pointer-events: none; }
.ht-hero-text { position: absolute; left: 20px; right: 20px; bottom: 18px; }
.ht-hero-text h1 { margin: 0; font-size: 30px; font-weight: 500; letter-spacing: -.03em; line-height: 1; }
.ht-hero-text p { margin: 6px 0 0; font-size: 14px; color: rgba(242,239,233,.72); font-variant-numeric: tabular-nums; }
.ht-switch { position: absolute; top: 14px; right: 14px; width: 54px; height: 32px; border-radius: 999px; padding: 3px;
  background: rgba(20,20,22,.55); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.2), inset 0 1px 2px rgba(0,0,0,.5);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); transition: background .25s; }
.ht-switch::before { content: ""; position: absolute; inset: -6px; }
.ht-switch i { display: block; width: 26px; height: 26px; border-radius: 50%; background: linear-gradient(180deg, #f4f1ec, #c9c4bb); box-shadow: 0 2px 4px rgba(0,0,0,.5), inset 0 -1px 0 rgba(0,0,0,.15);
  transition: transform .3s var(--ht-spring); }
.ht-switch.is-on { background: color-mix(in srgb, var(--ht-glow) 85%, #000); }
.ht-switch.is-on i { transform: translateX(22px); }

.ht-fader { position: absolute; top: 396px; left: 16px; right: 16px; height: 60px; border-radius: 20px; overflow: hidden; touch-action: none; cursor: ew-resize;
  background: linear-gradient(180deg, #141517, #1b1c1f); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.1), inset 0 2px 6px rgba(0,0,0,.6); }
.ht-fader-fill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 20px 6px 6px 20px;
  background: linear-gradient(90deg, color-mix(in srgb, var(--ht-glow) 62%, #1b1c1f) 0%, var(--ht-glow) 78%, color-mix(in srgb, var(--ht-glow) 40%, #fff) 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.35); transition: width .35s var(--ht-spring); }
.ht-fader-fill::after { content: ""; position: absolute; right: 8px; top: 16px; bottom: 16px; width: 3px; border-radius: 2px; background: rgba(40,22,6,.45); }
.ht-root.is-dragging .ht-fader-fill { transition: none; }
.ht-fader-label { position: absolute; left: 18px; top: 0; bottom: 0; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 500; letter-spacing: -.01em;
  color: var(--ht-ink); pointer-events: none; }
.ht-fader-on { position: absolute; inset: 0; pointer-events: none; transition: clip-path .35s var(--ht-spring); }
.ht-fader-on .ht-fader-label, .ht-fader-on .ht-fader-val { color: #2a1704; }
.ht-root.is-dragging .ht-fader-on { transition: none; }
.ht-fader-label svg { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.ht-fader-val { position: absolute; right: 18px; top: 0; bottom: 0; display: flex; align-items: center; font-size: 22px; font-weight: 300; letter-spacing: -.02em; font-variant-numeric: tabular-nums;
  color: var(--ht-ink); pointer-events: none; }
.ht-fader-val small { font-size: 13px; font-weight: 500; margin-left: 2px; }

.ht-rooms { position: absolute; top: 470px; left: 16px; right: 16px; margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.ht-rooms button { position: relative; width: 100%; height: 86px; border-radius: 20px; padding: 12px; display: flex; flex-direction: column; align-items: flex-start; text-align: left;
  background: linear-gradient(180deg, #1a1b1d, #141517); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.08), inset 0 1px 0 rgba(255,255,255,.05);
  color: var(--ht-ink2); transition: transform .2s var(--ht-spring), background .25s, color .25s; }
.ht-rooms button:active { transform: scale(.96); }
.ht-rooms svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; margin-bottom: auto; }
.ht-rooms b { font-size: 14px; font-weight: 600; letter-spacing: -.01em; color: var(--ht-ink); }
.ht-rooms span { font-size: 12px; font-variant-numeric: tabular-nums; margin-top: 1px; }
.ht-rooms em { position: absolute; top: 14px; right: 14px; width: 7px; height: 7px; border-radius: 50%; background: var(--ht-glow); box-shadow: 0 0 10px 1px color-mix(in srgb, var(--ht-glow) 70%, transparent); }
.ht-rooms .is-on { background: linear-gradient(180deg, #2c2d30, #232427); color: var(--ht-ink); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.18), inset 0 1px 0 rgba(255,255,255,.12); }

.ht-climate { position: absolute; top: 574px; left: 16px; right: 16px; display: flex; gap: 18px; align-items: center; }
.ht-dial { position: relative; flex: none; width: 168px; height: 168px; border-radius: 50%; touch-action: none; cursor: grab; }
.ht-root.is-dragging .ht-dial { cursor: grabbing; }
.ht-ticks { position: absolute; inset: -4px; width: 176px; height: 176px; }
.ht-ticks line { stroke: #3a3b3e; stroke-width: 1.6; stroke-linecap: round; transition: stroke .2s; }
.ht-ticks line.major { stroke: #5b5c60; }
.ht-dial.is-heat .ht-ticks line.on { stroke: var(--ht-glow); }
.ht-dial.is-cool .ht-ticks line.on { stroke: var(--ht-cool); }
.ht-knob { position: absolute; inset: 22px; border-radius: 50%;
  background:
    radial-gradient(circle at 50% 30%, rgba(255,255,255,.1), rgba(255,255,255,0) 60%),
    conic-gradient(from 20deg, #2b2c2f, #3f4044 12%, #26272a 26%, #3a3b3f 40%, #242528 55%, #404145 68%, #27282b 82%, #2b2c2f);
  box-shadow: 0 16px 28px -10px rgba(0,0,0,.9), 0 2px 3px rgba(0,0,0,.6), inset 0 1px 0 rgba(255,255,255,.18), inset 0 -2px 4px rgba(0,0,0,.4);
  transition: transform .35s var(--ht-spring); }
.ht-root.is-dragging .ht-knob { transition: none; }
.ht-knob i { position: absolute; left: 50%; top: 9px; width: 6px; height: 6px; margin-left: -3px; border-radius: 50%; background: var(--ht-ink); box-shadow: 0 0 0 2px rgba(0,0,0,.35); }
.ht-dial.is-heat .ht-knob i { background: var(--ht-glow); }
.ht-dial.is-cool .ht-knob i { background: var(--ht-cool); }
.ht-dial-read { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none; }
.ht-temp { display: flex; align-items: flex-start; font-size: 46px; font-weight: 250; letter-spacing: -.04em; line-height: 1; font-variant-numeric: tabular-nums; margin-left: 10px; }
.ht-temp small { font-size: 18px; font-weight: 400; letter-spacing: 0; margin-top: 4px; color: var(--ht-ink2); }
.ht-mode { margin-top: 4px; font-size: 12px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: var(--ht-ink2); }
.ht-dial.is-heat .ht-mode { color: var(--ht-glow); }
.ht-dial.is-cool .ht-mode { color: var(--ht-cool); }

.ht-side { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 14px; }
.ht-inside { margin: 0; font-size: 13px; color: var(--ht-ink2); display: flex; gap: 4px; flex-wrap: wrap; align-items: baseline; }
.ht-inside b { color: var(--ht-ink); font-weight: 600; font-variant-numeric: tabular-nums; }
.ht-energy { position: relative; padding-top: 14px; border-top: .5px solid var(--ht-rule); }
.ht-label { margin: 0; font-size: 13px; color: var(--ht-ink2); }
.ht-kwh { margin: 2px 0 0; font-size: 30px; font-weight: 300; letter-spacing: -.03em; font-variant-numeric: tabular-nums; line-height: 1.05; }
.ht-kwh small { font-size: 13px; font-weight: 500; letter-spacing: 0; margin-left: 4px; color: var(--ht-ink2); }
.ht-spark-box { position: relative; height: 40px; margin-top: 10px; }
.ht-spark { display: block; width: 100%; height: 40px; overflow: visible; }
.ht-live { position: absolute; width: 0; height: 0; transition: top .6s ease; }
.ht-live::before { content: ""; position: absolute; left: -3.5px; top: -3.5px; width: 7px; height: 7px; border-radius: 50%; background: var(--ht-ink); }
.ht-live::after { content: ""; position: absolute; left: -3.5px; top: -3.5px; width: 7px; height: 7px; border-radius: 50%; background: var(--ht-ink); animation: ht-ping 1.4s ease-out infinite; }
@keyframes ht-ping { to { transform: scale(3.2); opacity: 0; } }
.ht-now { margin: 8px 0 0; font-size: 12px; color: var(--ht-ink2); font-variant-numeric: tabular-nums; }
.ht-now b { color: var(--ht-ink); font-weight: 600; }

.ht-tabs { position: absolute; left: 20px; right: 20px; bottom: 21px; height: 62px; display: grid; grid-template-columns: repeat(3, 1fr); padding: 4px; border-radius: 999px; z-index: 5;
  background: rgba(30,31,34,.72); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.08), 0 16px 32px -12px rgba(0,0,0,.8);
  backdrop-filter: blur(20px) saturate(1.6); -webkit-backdrop-filter: blur(20px) saturate(1.6); }
.ht-tabs button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; border-radius: 999px;
  font: 600 10px/1 -apple-system, "SF Pro Text", system-ui, sans-serif; color: var(--ht-ink2); }
.ht-tabs svg { width: 24px; height: 24px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.ht-tabs .is-on { background: rgba(255,255,255,.09); color: var(--ht-ink); }
.ht-tabs .is-on .fill { fill: currentColor; }
.ht-homebar { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--ht-ink); z-index: 6; }

@media (prefers-reduced-motion: reduce) {
  .ht-photo, .ht-live::after { animation: none; }
  .ht-root *, .ht-root *::after { transition-duration: 0s !important; }
}
`;
