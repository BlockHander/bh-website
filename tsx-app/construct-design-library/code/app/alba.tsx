"use client";
// Construct Design · alba. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=alba

/**
 * ALBA · iPhone app screen (Home)
 *
 * An alarm you set by its light. The time stands on the left in dots the
 * size of a fingertip, hours over minutes. On the right, half off the screen,
 * is a wheel of the whole day, and the glow of the screen comes out of it:
 * indigo and violet for a night alarm, magenta at five, a hot coral by seven,
 * yellow-white by nine.
 *
 *   turn the wheel   drag the arc up or down. It turns with your finger, keeps
 *                    going when you flick it and settles on a five-minute
 *                    mark. The dots change as it passes, the light changes
 *                    with the hour. When it stops, the time lands: every dot
 *                    pops into place, one after the other.
 *   the switch       turns the alarm off (the dots go hollow, the light goes
 *                    down) and on again.
 *   the days         seven letters, each with its lamp. Tap to choose.
 *   wind-down        the glass card at the bottom. Start it and it opens into
 *                    a countdown in small dots, a scale of minutes, and three
 *                    things it does for you, ticking on one by one, while the
 *                    whole screen dims.
 *
 * One file, React only; Instrument Sans from Google Fonts; no pictures (the
 * light is radial gradients under a blur and a grain, the digits a 5×7 map).
 *
 *   <Alba />
 *   <Alba time="04:30" dawn="#ff2e7e" windDown={30} />
 *
 * Props
 *   time       the alarm it opens on, "HH:MM"                      "06:40"
 *   dawn       the hot colour of the morning light                 "#ff5a2a"
 *   windDown   minutes of wind-down before bed                     45
 *   sound      ticks on the wheel, three notes when it lands       true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * The status bar's 9:41 is read as the evening: the alarm rings tomorrow.
 * Keyboard: Tab to the wheel (a slider): arrows move five minutes, Page
 * Up/Down an hour. The switch, the days and wind-down are real buttons.
 * Reduced motion: the wheel jumps to the time, the dots do not pop, the
 * light stands still.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  time?: string;
  dawn?: string;
  windDown?: number;
  sound?: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const pad = (n: number) => String(n).padStart(2, "0");
const mod = (n: number, m: number) => ((n % m) + m) % m;
const r2 = (v: number) => Math.round(v * 100) / 100;
const DAY = 1440;
const NOW = 21 * 60 + 41; // the evening this screen is seen on
const SLEEP = 7 * 60 + 45; // the night you are aiming for
const hm = (m: number) => `${pad(Math.floor(mod(m, DAY) / 60))}:${pad(mod(m, DAY) % 60)}`;
const span = (m: number) => `${Math.floor(m / 60)} h ${pad(m % 60)} m`;
const parse = (t: string) => {
  const [h, m] = t.split(":").map((x) => parseInt(x, 10));
  return Number.isFinite(h) && Number.isFinite(m) ? mod(Math.round((h * 60 + m) / 5) * 5, DAY) : 400;
};

/* -------------------------------------------------- the light, by the hour */
type RGB = [number, number, number];
const rgb = (h: string): RGB => {
  const s = h.replace("#", "");
  const f = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.padEnd(6, "0");
  const n = parseInt(f.slice(0, 6), 16);
  return Number.isNaN(n) ? [255, 90, 42] : [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const mix = (a: RGB, b: RGB, k: number): RGB => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const str = (c: RGB) => `rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`;
type Stop = { h: number; core: RGB; mid: RGB; far: RGB; heat: number };
// Core, middle and far colour of the glow at nine moments of the day, and how far it reaches.
const sky = (dawn: RGB): Stop[] => {
  const pink = rgb("#ff2e7e");
  const night: Omit<Stop, "h"> = { core: rgb("#4a38ff"), mid: rgb("#1d1280"), far: rgb("#0a2a60"), heat: 0.12 };
  return [
    { h: 0, ...night },
    { h: 3.5, core: rgb("#6c38ff"), mid: rgb("#2c1284"), far: rgb("#083656"), heat: 0.16 },
    { h: 5, core: rgb("#d83ddc"), mid: rgb("#62189f"), far: rgb("#1d1b7c"), heat: 0.4 },
    { h: 6, core: mix(dawn, pink, 0.55), mid: rgb("#b3198e"), far: rgb("#3b1b9c"), heat: 0.66 },
    { h: 7, core: dawn, mid: mix(dawn, pink, 0.65), far: rgb("#7c20b2"), heat: 0.88 },
    { h: 8.5, core: mix(dawn, rgb("#ffe14a"), 0.7), mid: dawn, far: rgb("#d92b6c"), heat: 1 },
    { h: 11, core: rgb("#fff0b0"), mid: mix(dawn, rgb("#ffc13a"), 0.7), far: mix(dawn, rgb("#ff7a3a"), 0.5), heat: 0.95 },
    { h: 15, core: rgb("#fff3cf"), mid: rgb("#ffb84d"), far: rgb("#ff7f52"), heat: 0.9 },
    { h: 18.5, core: mix(dawn, pink, 0.4), mid: rgb("#b31a5e"), far: rgb("#47158c"), heat: 0.6 },
    { h: 21, core: rgb("#7c3eff"), mid: rgb("#2d1280"), far: rgb("#0b2a60"), heat: 0.2 },
    { h: 24, ...night },
  ];
};
const lightAt = (stops: Stop[], minutes: number) => {
  const h = mod(minutes, DAY) / 60;
  let i = 0;
  while (i < stops.length - 2 && stops[i + 1].h <= h) i++;
  const a = stops[i], b = stops[i + 1], k = clamp((h - a.h) / (b.h - a.h), 0, 1);
  return { "--a0": str(mix(a.core, b.core, k)), "--a1": str(mix(a.mid, b.mid, k)), "--a2": str(mix(a.far, b.far, k)), "--heat": String(r2(a.heat + (b.heat - a.heat) * k)) };
};

/* --------------------------------------------------------- the dot figures */
const FONT: Record<string, string[]> = {
  "0": ["01110", "10001", "10001", "10001", "10001", "10001", "01110"],
  "1": ["00100", "01100", "00100", "00100", "00100", "00100", "01110"],
  "2": ["01110", "10001", "00001", "00010", "00100", "01000", "11111"],
  "3": ["11110", "00001", "00001", "01110", "00001", "00001", "11110"],
  "4": ["00010", "00110", "01010", "10010", "11111", "00010", "00010"],
  "5": ["11111", "10000", "11110", "00001", "00001", "10001", "01110"],
  "6": ["00110", "01000", "10000", "11110", "10001", "10001", "01110"],
  "7": ["11111", "00001", "00010", "00100", "01000", "01000", "01000"],
  "8": ["01110", "10001", "10001", "01110", "10001", "10001", "01110"],
  "9": ["01110", "10001", "10001", "01111", "00001", "00010", "01100"],
  ":": ["0", "0", "1", "0", "1", "0", "0"],
};
// Text in dots. `shift` delays the wave, so a second line follows the first.
function Dots({ text, shift = 0 }: { text: string; shift?: number }) {
  const chars = text.split("");
  let col = 0;
  return (
    <span className="al-dots" aria-hidden>
      {chars.map((ch, i) => {
        const g = FONT[ch] ?? FONT["0"];
        const w = g[0].length, at = col;
        col += w + 1;
        return (
          <span key={`${i}-${w}`} className="al-g" style={{ gridTemplateColumns: `repeat(${w}, var(--p))` }}>
            {g.flatMap((row, r) => row.split("").map((b, c) => <i key={r * w + c} data-on={b === "1" ? "" : undefined} style={{ "--k": r + c + at + shift } as CSSProperties} />))}
          </span>
        );
      })}
    </span>
  );
}

/* ------------------------------------------------------------- the wheel */
// 24 hours round a circle, one tick every five minutes. The alarm is whatever stands at nine o'clock.
const WX = 566, WY = 279, WR = 280;
const MARKS = Array.from({ length: 288 }, (_, i) => {
  const m = i * 5, kind = m % 60 === 0 ? 2 : m % 15 === 0 ? 1 : 0;
  return { m, kind, deg: 180 - m * 0.25, len: kind === 2 ? 19 : kind === 1 ? 10 : 5 };
});
const STEPS = ["Lights to 20%", "Do not disturb", "Rain, 30 min"];
const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const NOISE = `url("data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='1.7 0 0 0 -.35 1.7 0 0 0 -.35 1.7 0 0 0 -.35 0 0 0 0 1'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>"
)}")`;

export default function Alba({ time = "06:40", dawn = "#ff5a2a", windDown = 45, sound = true }: Props) {
  const start = parse(time);
  const stops = useMemo(() => sky(rgb(dawn)), [dawn]);
  const [shown, setShown] = useState(start);
  const [on, setOn] = useState(true);
  const [arming, setArming] = useState(false);
  const [landed, setLanded] = useState(0);
  const [days, setDays] = useState([true, true, true, true, true, false, false]);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState(0);
  const play = useSound(sound);

  const root = useRef<HTMLDivElement>(null);
  const wheel = useRef<SVGGElement>(null);
  const S = useRef({ a: start, v: 0, target: null as number | null, drag: false, moving: false, shown: start, painted: NaN, stops });
  const G = useRef({ ang: 0, t: 0, v: 0 });
  const live = useRef({ tick: (_m: number) => {}, land: () => {} });
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  live.current.tick = (m) => {
    setShown(m);
    play([{ f: 2500 + (m % 60) * 9, d: 0.011, g: 0.024, noise: true }, ...(m % 60 === 0 ? [{ f: 990, d: 0.03, g: 0.022 }] : [])], false);
  };
  live.current.land = () => {
    setArming(false);
    setOn(true);
    setLanded((n) => n + 1);
    play([{ f: 660, d: 0.05, g: 0.04 }, { f: 880, d: 0.05, g: 0.04, at: 0.07 }, { f: 1320, d: 0.06, g: 0.04, at: 0.14 }], false);
  };

  // a new time or a new dawn from outside
  useEffect(() => {
    const s = S.current;
    s.stops = stops;
    s.painted = NaN;
  }, [stops]);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const s = S.current;
    let d = start - mod(s.a, DAY);
    d -= DAY * Math.round(d / DAY);
    s.target = s.a + d;
    s.moving = true;
    setArming(true);
  }, [start]);

  /* -------------------------------------- the spring that turns the wheel */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, prev = 0, visible = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) {
        prev = 0;
        return;
      }
      const dt = Math.min(0.034, (now - (prev || now)) / 1000);
      prev = now;
      const s = S.current;
      if (!s.drag && s.target !== null) {
        if (reduced) s.a = s.target;
        else
          for (let n = 0; n < 2; n++) {
            s.v += (-120 * (s.a - s.target) - 17 * s.v) * (dt / 2);
            s.a += s.v * (dt / 2);
          }
        if (Math.abs(s.a - s.target) < 0.06 && Math.abs(s.v) < 1.2) {
          s.a = s.target;
          s.v = 0;
          s.target = null;
          if (s.moving) {
            s.moving = false;
            live.current.land();
          }
        }
      }
      const snapped = mod(Math.round(s.a / 5) * 5, DAY);
      if (snapped !== s.shown) {
        s.shown = snapped;
        live.current.tick(snapped);
      }
      if (s.a !== s.painted) {
        s.painted = s.a;
        wheel.current?.setAttribute("transform", `rotate(${r2(mod(s.a, DAY) * 0.25)})`);
        const l = lightAt(s.stops, s.a);
        for (const [k, v] of Object.entries(l)) el.style.setProperty(k, v);
      }
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  /* ---------------------------------------------------------- what you do */
  const angle = (e: RPointerEvent) => {
    const b = root.current?.getBoundingClientRect();
    if (!b) return 0;
    const k = b.width / 393 || 1;
    return (Math.atan2(e.clientY - (b.top + WY * k), e.clientX - (b.left + WX * k)) * 180) / Math.PI;
  };
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const s = S.current;
    G.current = { ang: angle(e), t: e.timeStamp, v: 0 };
    s.drag = true;
    s.moving = true;
    s.v = 0;
    s.target = null;
    setArming(true);
    play({ f: 300, to: 380, d: 0.03, g: 0.025 });
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = S.current, g = G.current;
    if (!s.drag) return;
    const a = angle(e);
    let d = a - g.ang;
    d -= 360 * Math.round(d / 360);
    g.ang = a;
    const dm = d / 0.25, dt = Math.max(1, e.timeStamp - g.t) / 1000;
    s.a += dm;
    g.v = g.v * 0.5 + (dm / dt) * 0.5;
    g.t = e.timeStamp;
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const s = S.current, g = G.current;
    if (!s.drag) return;
    s.drag = false;
    const v = e.timeStamp - g.t > 90 ? 0 : clamp(g.v, -2400, 2400);
    s.v = v;
    s.target = Math.round((s.a + clamp(v * 0.22, -360, 360)) / 5) * 5;
  };
  const turn = (by: number) => {
    const s = S.current;
    s.target = Math.round(((s.target ?? s.a) + by) / 5) * 5;
    s.moving = true;
    setArming(true);
  };
  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    const by = e.key === "ArrowUp" || e.key === "ArrowRight" ? 5 : e.key === "ArrowDown" || e.key === "ArrowLeft" ? -5 : e.key === "PageUp" ? 60 : e.key === "PageDown" ? -60 : 0;
    if (!by) return;
    e.preventDefault();
    turn(by);
  };
  const flip = () => {
    setOn((v) => {
      if (v) play({ f: 520, to: 300, d: 0.055, g: 0.04 });
      else {
        setLanded((n) => n + 1);
        play([{ f: 660, d: 0.05, g: 0.04 }, { f: 880, d: 0.05, g: 0.04, at: 0.07 }, { f: 1320, d: 0.06, g: 0.04, at: 0.14 }]);
      }
      return !v;
    });
  };
  const toggleDay = (i: number) => {
    setDays((d) => d.map((v, j) => (j === i ? !v : v)));
    play({ f: days[i] ? 1500 : 2200, d: 0.014, g: 0.03, noise: true });
  };

  // wind-down: a countdown, and three things that switch on one after the other
  const running = left !== null;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setLeft((v) => (v === null ? v : Math.max(0, v - 1))), 1000);
    return () => window.clearInterval(id);
  }, [running]);
  const run = useRef(0);
  const wind = () => {
    const id = ++run.current;
    if (running) {
      setLeft(null);
      setDone(0);
      play({ f: 240, to: 380, d: 0.05, g: 0.04 });
      return;
    }
    setLeft(windDown * 60);
    setDone(0);
    play([{ f: 330, to: 170, d: 0.06, g: 0.045 }]);
    STEPS.forEach((_, i) =>
      later(() => {
        if (run.current !== id) return;
        setDone(i + 1);
        play({ f: 1900 - i * 260, d: 0.016, g: 0.03, noise: true }, false);
      }, 650 + i * 620)
    );
  };

  const light = useMemo(() => lightAt(stops, start), [stops, start]);
  const hh = pad(Math.floor(shown / 60)), mm = pad(shown % 60);
  const until = mod(shown - NOW, DAY) || DAY;
  const bed = shown - SLEEP;
  const count = left === null ? `${pad(windDown)}:00` : `${pad(Math.floor(left / 60))}:${pad(left % 60)}`;
  const gone = left === null ? 0 : Math.floor((windDown * 60 - left) / 60);
  const ticks = clamp(Math.round(windDown), 5, 120);

  return (
    <div
      ref={root}
      className="al-root"
      data-on={on}
      data-wind={running}
      data-turning={arming}
      style={{ ...light, "--al-noise": NOISE } as CSSProperties}
      onPointerDownCapture={() => play([])}
      onKeyDownCapture={() => play([])}
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", String(r2((e.clientX - b.left) / b.width - 0.5)));
        e.currentTarget.style.setProperty("--my", String(r2((e.clientY - b.top) / b.height - 0.5)));
      }}
    >
      <style>{css}</style>
      <div className="al-aura" aria-hidden>
        <i className="al-b1" />
        <i className="al-b4" />
        <i className="al-b2" />
        <i className="al-b3" />
      </div>
      <i className="al-grain" aria-hidden />
      <i className="al-veil" aria-hidden />
      <StatusBar />

      <p className="al-head">
        <b>Tomorrow</b> Thu 19 Nov
      </p>

      <div className="al-time" data-on={on} data-arming={arming} role="img" aria-label={`Alarm at ${hh}:${mm}${on ? "" : ", off"}`}>
        <span key={`h${landed}`} className="al-row">
          <Dots text={hh} />
        </span>
        <span key={`m${landed}`} className="al-row">
          <Dots text={mm} shift={5} />
        </span>
      </div>

      {/* the wheel */}
      <div className="al-wheel" aria-hidden>
        <i className="al-bezel" />
        <svg viewBox="-300 -300 600 600">
          <g ref={wheel} transform={`rotate(${r2(start * 0.25)})`}>
            {MARKS.map((t) => (
              <g key={t.m} transform={`rotate(${t.deg})`}>
                <line x1={WR - 3} x2={WR - 3 - t.len} y1="0" y2="0" className={`al-tk al-tk${t.kind}`} />
                {t.kind === 2 ? (
                  <text x={WR - 40} y="0" transform={`rotate(180 ${WR - 40} 0)`} className="al-num">
                    {pad(t.m / 60)}
                  </text>
                ) : null}
              </g>
            ))}
          </g>
        </svg>
      </div>
      <i className="al-needle" aria-hidden />
      <div
        className="al-grab"
        role="slider"
        tabIndex={0}
        aria-label="Alarm time"
        aria-valuemin={0}
        aria-valuemax={DAY - 5}
        aria-valuenow={shown}
        aria-valuetext={`${hh}:${mm}`}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={keys}
      />

      <div className="al-state">
        <p key={on ? (arming ? "a" : `s${landed}`) : "off"} className="al-rings" role="status">
          {on ? (
            <>
              Rings in <b>{span(until)}</b>
            </>
          ) : (
            "Alarm off"
          )}
        </p>
        <p className="al-bed">{on ? `In bed by ${hm(bed)} for ${span(SLEEP)}` : "Turn the wheel or flip the switch"}</p>
        <button type="button" className="al-switch" role="switch" aria-checked={on} aria-label="Alarm" onClick={flip}>
          <i aria-hidden />
        </button>
      </div>

      <div className="al-days" role="group" aria-label="Repeat on">
        {DAYS.map((d, i) => (
          <button key={i} type="button" aria-pressed={days[i]} aria-label={NAMES[i]} onClick={() => toggleDay(i)}>
            <i aria-hidden />
            {d}
          </button>
        ))}
      </div>

      <section className="al-wind" data-run={running} aria-label="Wind-down">
        <div className="al-wind-top">
          <p>
            <b>{running ? "Winding down" : "Wind-down"}</b>
            <span>{running ? `Lights out at ${hm(NOW + windDown)}` : `${windDown} min, starts by itself at ${hm(bed - windDown)}`}</span>
          </p>
          <button type="button" className="al-go" onClick={wind} aria-label={running ? "Stop the wind-down" : "Start the wind-down now"}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path className="al-go-play" d="M9 6.2v11.6c0 .8.9 1.3 1.6.8l8.3-5.8c.6-.4.6-1.2 0-1.6l-8.3-5.8C9.9 4.9 9 5.4 9 6.2Z" />
              <rect className="al-go-stop" x="7" y="7" width="10" height="10" rx="2.4" />
            </svg>
          </button>
        </div>
        <div className="al-run" aria-hidden={!running}>
          <p className="al-count" role="timer" aria-label={`${count} left`}>
            <Dots text={count} />
            <span>left</span>
          </p>
          <p className="al-scale" aria-hidden>
            {Array.from({ length: ticks }, (_, i) => (
              <i key={i} data-on={i < gone} data-now={i === gone} />
            ))}
          </p>
        </div>
        <ul className="al-steps">
          {STEPS.map((s, i) => (
            <li key={s} data-done={running && i < done}>
              <i aria-hidden />
              {s}
            </li>
          ))}
        </ul>
      </section>

      <div className="al-home" aria-hidden />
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
    <div className="al-status" aria-hidden>
      <span className="al-clock">9:41</span>
      <span className="al-sys">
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
          <rect x="2" y="2" width="16" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400..600&display=swap');

.al-root {
  --al-spring: cubic-bezier(.3,1.5,.5,1); --heat: .8; --mx: 0; --my: 0; --lit: 1; --dusk: 0;
  position: relative; overflow: hidden; width: 393px; height: 852px; background: #040407; color: #fff;
  font-family: "Instrument Sans", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.al-root[data-on="false"] { --lit: .28; }
.al-root[data-wind="true"] { --dusk: 1; }
:where(.al-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.al-root button:focus-visible, .al-grab:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.al-root p, .al-root ul { margin: 0; padding: 0; list-style: none; }

.al-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 30; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.al-clock { font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.al-sys { display: flex; gap: 6px; align-items: center; }
.al-sys svg { fill: currentColor; display: block; }

/* ------------------------------------------- the light that comes out of the wheel */
.al-aura { position: absolute; inset: 0; filter: blur(28px) saturate(1.12); opacity: calc(var(--lit) * (1 - var(--dusk) * .45)); transition: opacity 1.1s ease; pointer-events: none; }
.al-aura i { position: absolute; border-radius: 50%; }
.al-b1 { left: -150px; top: -210px; width: 960px; height: 1020px; background: radial-gradient(closest-side, var(--a2) 0, var(--a2) 22%, transparent 100%); animation: al-b1 13s ease-in-out infinite alternate; }
.al-b2 { left: calc(${WX}px - 100px - (330px + var(--heat) * 110px)); top: calc(${WY}px + 6px - (330px + var(--heat) * 110px)); width: calc(660px + var(--heat) * 220px); height: calc(660px + var(--heat) * 220px);
  background: radial-gradient(closest-side, var(--a1) 0, var(--a1) 40%, transparent 100%); animation: al-b2 9s ease-in-out infinite alternate; }
.al-b3 { left: calc(${WX}px - (270px + var(--heat) * 130px)); top: calc(${WY}px - (270px + var(--heat) * 130px)); width: calc(540px + var(--heat) * 260px); height: calc(540px + var(--heat) * 260px);
  background: radial-gradient(closest-side, var(--a0) 0, var(--a0) 56%, transparent 100%); animation: al-b3 6.5s ease-in-out infinite alternate; }
.al-root[data-turning="true"] .al-b3 { animation-duration: 1.6s; }
.al-b4 { left: -230px; top: 600px; width: 620px; height: 420px; background: radial-gradient(closest-side, var(--a1) 0, transparent 100%); opacity: .5; transform: translate(calc(var(--mx) * 70px), calc(var(--my) * 40px)); transition: transform 1.4s cubic-bezier(.2,.8,.2,1); }
@keyframes al-b1 { from { transform: translate(0, 0); } to { transform: translate(-30px, 34px) scale(1.04); } }
@keyframes al-b2 { from { transform: translate(8px, -12px) scale(.96); } to { transform: translate(-16px, 18px) scale(1.05); } }
@keyframes al-b3 { from { transform: scale(.955); } to { transform: scale(1.05); } }
.al-grain { position: absolute; inset: 0; background-image: var(--al-noise); background-size: 200px 200px; mix-blend-mode: overlay; opacity: .5; pointer-events: none; }
.al-veil { position: absolute; inset: 0; pointer-events: none; background: linear-gradient(180deg, rgba(4,4,7,.7) 0, rgba(4,4,7,0) 120px), linear-gradient(90deg, rgba(4,4,7,.4) 0, rgba(4,4,7,0) 55%); }
.al-veil::after { content: ""; position: absolute; inset: 0; background: #040407; opacity: calc(var(--dusk) * .34); transition: opacity 1.1s ease; }

.al-head { position: absolute; left: 28px; top: 70px; z-index: 5; font-size: 15.5px; color: rgba(255,255,255,.62); letter-spacing: -.005em; }
.al-head b { color: #fff; font-weight: 500; margin-right: 6px; }

/* --------------------------------------------------------------- the time */
.al-time { position: absolute; left: 27px; top: 112px; z-index: 5; display: flex; flex-direction: column; gap: 25.5px; --p: 23px; --d: 17px; pointer-events: none; }
.al-row { display: block; height: calc(var(--p) * 6 + var(--d)); }
.al-dots { display: flex; gap: var(--p); color: #fff; }
.al-g { display: grid; grid-auto-rows: var(--p); }
.al-g i { width: var(--d); height: var(--d); border-radius: 50%; background: currentColor; opacity: 0; transform: scale(.2);
  box-shadow: 0 0 0 0 rgba(255,255,255,0), 0 2px 12px rgba(10,0,20,.3);
  transition: transform .42s var(--al-spring), opacity .16s, background-color .3s, box-shadow .3s; transition-delay: calc(var(--k) * var(--stg, 16ms)); }
.al-g i[data-on] { opacity: 1; transform: none; }
.al-time .al-g i[data-on] { animation: al-land .62s var(--al-spring) both; animation-delay: calc(var(--k) * 28ms); }
@keyframes al-land { 0% { transform: scale(.1); opacity: 0; box-shadow: 0 0 0 0 rgba(255,255,255,.9); } 55% { opacity: 1; box-shadow: 0 0 0 7px rgba(255,255,255,.22); } 100% { transform: none; opacity: 1; box-shadow: 0 0 0 12px rgba(255,255,255,0); } }
.al-time[data-arming="true"] { --stg: 3ms; }
.al-time[data-arming="true"] .al-g i[data-on] { animation: none; transform: scale(.8); opacity: .86; }
.al-time[data-on="false"] .al-g i[data-on] { background-color: transparent; box-shadow: inset 0 0 0 1.8px rgba(255,255,255,.72), 0 0 0 0 rgba(0,0,0,0); animation: none; }

/* -------------------------------------------------------------- the wheel */
.al-wheel { position: absolute; left: ${WX - 300}px; top: ${WY - 300}px; width: 600px; height: 600px; z-index: 4; pointer-events: none; opacity: calc(.45 + var(--lit) * .55); transition: opacity .6s;
  -webkit-mask-image: linear-gradient(180deg, transparent 4%, #000 20%, #000 80%, transparent 96%); mask-image: linear-gradient(180deg, transparent 4%, #000 20%, #000 80%, transparent 96%); }
.al-bezel { position: absolute; inset: 16px; border-radius: 50%; border: 62px solid rgba(8,5,16,.3); box-shadow: 0 0 0 .5px rgba(255,255,255,.3), inset 0 0 0 .5px rgba(255,255,255,.2), 0 0 30px rgba(0,0,0,.25); }
.al-wheel svg { position: absolute; inset: 0; width: 600px; height: 600px; display: block; }
.al-tk { stroke: #fff; stroke-linecap: round; }
.al-tk0 { stroke-width: 1; opacity: .42; }
.al-tk1 { stroke-width: 1.2; opacity: .75; }
.al-tk2 { stroke-width: 1.6; }
.al-num { fill: #fff; font-size: 13.5px; font-weight: 500; letter-spacing: .02em; text-anchor: middle; dominant-baseline: central; font-variant-numeric: tabular-nums; }
.al-needle { position: absolute; left: ${WX - WR - 22}px; top: ${WY}px; width: 84px; height: 0; z-index: 5; pointer-events: none; border-top: 1.5px solid #fff; filter: drop-shadow(0 0 5px rgba(255,255,255,.8)); }
.al-needle::before { content: ""; position: absolute; left: -1px; top: -6.5px; border: 5.5px solid transparent; border-left: 9px solid #fff; border-right: 0; }
.al-grab { position: absolute; left: 262px; top: 56px; width: 131px; height: 420px; z-index: 6; touch-action: none; cursor: grab; outline: none; border-radius: 40px 0 0 40px; }
.al-grab:active { cursor: grabbing; }
.al-grab:focus-visible { outline-offset: -4px; }

/* ------------------------------------------------- what it means, the days */
.al-state { position: absolute; left: 28px; right: 24px; top: 486px; z-index: 5; }
.al-rings { font-size: 18px; letter-spacing: -.015em; color: rgba(255,255,255,.8); font-variant-numeric: tabular-nums; animation: al-up .5s var(--al-spring) both; }
.al-rings b { font-weight: 600; color: #fff; }
.al-bed { margin-top: 3px !important; font-size: 14px; color: rgba(255,255,255,.6); font-variant-numeric: tabular-nums; }
@keyframes al-up { from { opacity: 0; transform: translateY(8px); } }
.al-switch { position: absolute; right: 0; top: 4px; width: 66px; height: 38px; border-radius: 19px; background: rgba(255,255,255,.1); -webkit-backdrop-filter: blur(20px) saturate(1.6); backdrop-filter: blur(20px) saturate(1.6);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.26), inset 0 0 0 .5px rgba(255,255,255,.18); transition: background-color .35s; }
.al-switch::before { content: ""; position: absolute; inset: -4px 0; }
.al-switch i { position: absolute; left: 4px; top: 4px; width: 30px; height: 30px; border-radius: 50%; background: rgba(255,255,255,.3); box-shadow: inset 0 0 0 1.8px rgba(255,255,255,.75); transition: transform .5s var(--al-spring), background-color .3s, box-shadow .3s; }
.al-switch[aria-checked="true"] { background: rgba(255,255,255,.2); }
.al-switch[aria-checked="true"] i { transform: translateX(28px); background: #fff; box-shadow: inset 0 0 0 0 #fff, 0 0 16px rgba(255,255,255,.7); }
.al-switch:active i { transform: scale(.9); }
.al-switch[aria-checked="true"]:active i { transform: translateX(28px) scale(.9); }

.al-days { position: absolute; left: 18px; right: 18px; top: 558px; z-index: 5; display: flex; justify-content: space-between; opacity: calc(1 - var(--dusk)); transform: translateY(calc(var(--dusk) * -10px)); transition: opacity .35s, transform .5s var(--al-spring); }
.al-root[data-wind="true"] .al-days { pointer-events: none; }
.al-days button { width: 46px; height: 48px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; font-size: 13px; font-weight: 500; letter-spacing: .04em; color: rgba(255,255,255,.45); border-radius: 14px; transition: color .25s; }
.al-days i { width: 7px; height: 7px; border-radius: 50%; box-shadow: inset 0 0 0 1.2px rgba(255,255,255,.4); transition: transform .45s var(--al-spring), background-color .2s, box-shadow .2s; }
.al-days button[aria-pressed="true"] { color: #fff; }
.al-days button[aria-pressed="true"] i { background: #fff; box-shadow: 0 0 10px rgba(255,255,255,.8); transform: scale(1.3); }
.al-days button:active i { transform: scale(.7); }

/* --------------------------------------------------------------- wind-down */
.al-wind { position: absolute; left: 14px; right: 14px; bottom: 44px; height: 152px; z-index: 7; border-radius: 36px; overflow: hidden;
  background: rgba(14,10,22,.34); -webkit-backdrop-filter: blur(30px) saturate(1.6); backdrop-filter: blur(30px) saturate(1.6);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.26), inset 0 0 0 .5px rgba(255,255,255,.16), 0 24px 40px -24px rgba(0,0,0,.7);
  transition: height .7s var(--al-spring), background-color .6s; }
.al-wind[data-run="true"] { height: 260px; background: rgba(8,6,14,.5); }
.al-wind-top { display: flex; align-items: center; justify-content: space-between; padding: 20px 18px 0 24px; }
.al-wind-top b { display: block; font-size: 20px; font-weight: 500; letter-spacing: -.02em; }
.al-wind-top span { display: block; margin-top: 3px; font-size: 14px; color: rgba(255,255,255,.64); font-variant-numeric: tabular-nums; }
.al-go { width: 58px; height: 58px; border-radius: 50%; background: #fff; display: grid; place-items: center; box-shadow: 0 0 26px rgba(255,255,255,.35), inset 0 -6px 10px -6px rgba(0,0,0,.2); transition: transform .35s var(--al-spring); flex: none; }
.al-go:active { transform: scale(.9); }
.al-go svg { width: 24px; height: 24px; fill: #0b0812; }
.al-go-play, .al-go-stop { transform-origin: 12px 12px; transition: transform .45s var(--al-spring), opacity .2s; }
.al-go-stop { opacity: 0; transform: scale(.3) rotate(-90deg); }
.al-wind[data-run="true"] .al-go-play { opacity: 0; transform: scale(.3) rotate(90deg); }
.al-wind[data-run="true"] .al-go-stop { opacity: 1; transform: none; }
.al-run { height: 0; opacity: 0; padding: 0 24px; transition: height .7s var(--al-spring), opacity .3s; overflow: hidden; }
.al-wind[data-run="true"] .al-run { height: 108px; opacity: 1; transition: height .7s var(--al-spring), opacity .5s .15s; }
.al-count { display: flex; align-items: flex-end; gap: 10px; padding-top: 18px !important; --p: 7.5px; --d: 5.5px; }
.al-count .al-g i { box-shadow: none; }
.al-count span { font-size: 13.5px; color: rgba(255,255,255,.6); line-height: 1; }
.al-scale { display: flex; justify-content: space-between; align-items: flex-end; height: 16px; margin-top: 14px !important; }
.al-scale i { width: 1.5px; height: 8px; border-radius: 1px; background: rgba(255,255,255,.28); transition: height .4s var(--al-spring), background-color .3s; }
.al-scale i[data-on="true"] { background: #fff; }
.al-scale i[data-now="true"] { height: 16px; background: #fff; animation: al-now 1s ease-in-out infinite alternate; }
@keyframes al-now { from { opacity: 1; } to { opacity: .35; } }
.al-steps { position: absolute; left: 24px; right: 20px; bottom: 22px; display: grid; grid-template-columns: repeat(3, auto); justify-content: space-between; padding-top: 16px !important; border-top: 1px solid rgba(255,255,255,.14); }
.al-steps li { display: flex; align-items: center; gap: 7px; font-size: 13.5px; color: rgba(255,255,255,.62); white-space: nowrap; transition: color .3s; }
.al-steps i { width: 7px; height: 7px; border-radius: 50%; box-shadow: inset 0 0 0 1.2px rgba(255,255,255,.5); transition: transform .5s var(--al-spring), background-color .2s, box-shadow .2s; }
.al-steps li[data-done="true"] { color: #fff; }
.al-steps li[data-done="true"] i { background: #fff; box-shadow: 0 0 10px rgba(255,255,255,.8); transform: scale(1.3); }

.al-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 30; }

@media (prefers-reduced-motion: reduce) {
  .al-aura i, .al-rings, .al-scale i[data-now="true"] { animation: none; }
  .al-time .al-g i[data-on] { animation: none; }
  .al-g i, .al-switch i, .al-wind, .al-run, .al-days i, .al-steps i { transition-duration: .01s; transition-delay: 0s; }
}
`;
