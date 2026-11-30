"use client";
// Construct Design · float-tiles. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=float-tiles

/**
 * FLOAT TILES
 *
 * Five small widget tiles hanging at three depths: a temperature set in dots
 * over a ruler, a sleep ring, a sun riding its ruler, a scatter of bubbles, a
 * slider. Each bobs slowly on its own clock. Move the pointer and they part:
 * the near ones travel far, the far ones hardly move, and every shadow slides
 * the other way. Point at one and it comes forward; press it and its reading
 * changes. Left alone, an invisible pointer travels a slow path and the tiles
 * come forward one after another.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FloatTiles />
 *   <FloatTiles depth={1.6} shadow={0.6} />
 *
 * Props
 *   depth     how far the tiles part, 1 = normal           1
 *   shadow    how strong the shadows are, 0 to 1.5         1
 *   onPick    called with the tile's name when one is pressed
 *   sound     a soft tap when a tile is pressed            true
 *   autoplay  plays by itself while nobody is on it        true
 *
 * Keyboard: every tile is a button (Tab, then Enter or Space); the one in
 * focus comes forward.
 * Reduced motion: nothing floats or plays by itself; hover, focus and press
 * still work.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  depth?: number;
  shadow?: number;
  onPick?: (name: string) => void;
  sound?: boolean;
  autoplay?: boolean;
};

/* six columns, nine rows; "#" is a lit dot (the same table as Dot digits) */
const FONT: Record<string, string[]> = {
  "0": [".####.", "#....#", "#....#", "#....#", "#....#", "#....#", "#....#", "#....#", ".####."],
  "1": ["...#..", "..##..", "...#..", "...#..", "...#..", "...#..", "...#..", "...#..", ".#####"],
  "2": [".####.", "#....#", ".....#", ".....#", "....#.", "...#..", "..#...", ".#....", "######"],
  "3": [".####.", "#....#", ".....#", ".....#", "..###.", ".....#", ".....#", "#....#", ".####."],
  "4": ["....#.", "...##.", "..#.#.", ".#..#.", "#...#.", "######", "....#.", "....#.", "....#."],
  "5": ["######", "#.....", "#.....", "#####.", ".....#", ".....#", ".....#", "#....#", ".####."],
  "6": ["..###.", ".#....", "#.....", "#.....", "#####.", "#....#", "#....#", "#....#", ".####."],
  "7": ["######", ".....#", ".....#", "....#.", "....#.", "...#..", "...#..", "..#...", "..#..."],
  "8": [".####.", "#....#", "#....#", "#....#", ".####.", "#....#", "#....#", "#....#", ".####."],
  "9": [".####.", "#....#", "#....#", "#....#", ".#####", ".....#", ".....#", "....#.", ".###.."],
  "°": [".##.", "#..#", "#..#", ".##."],
  "%": ["##...#", "##..#.", "....#.", "...#..", "...#..", "..#...", ".#....", ".#..##", "#...##"],
  "+": ["......", "......", "..#...", "..#...", "#####.", "..#...", "..#...", "......", "......"],
  ":": ["..", "..", "##", "##", "..", "..", "##", "##", ".."],
  ".": ["..", "..", "..", "..", "..", "..", "..", "##", "##"],
  " ": ["...", "...", "...", "...", "...", "...", "...", "...", "..."],
};
const r1 = (n: number) => Math.round(n * 10) / 10;
/* a reading as ONE path: every lit dot is a zero-length stroke with round caps */
function dotPath(text: string, p: number) {
  let d = "";
  let x0 = 0;
  for (const ch of text) {
    const rows = FONT[ch] ?? FONT[" "];
    rows.forEach((row, r) => {
      for (let c = 0; c < row.length; c++) if (row[c] === "#") d += `M${r1(x0 + c * p + p / 2)} ${r1(r * p + p / 2)}h.01`;
    });
    x0 += rows[0].length * p + p * 1.3;
  }
  return { d, w: r1(x0 - p * 1.3), h: r1(9 * p) };
}
function Dots({ text, pitch = 3.9 }: { text: string; pitch?: number }) {
  const { d, w, h } = dotPath(text, pitch);
  return (
    <svg key={text} className="flt-dots" width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <path d={d} strokeWidth={r1(pitch * 0.8)} />
    </svg>
  );
}


type Kind = "air" | "sleep" | "light" | "move" | "mix";
/* where each one hangs in the 400×300 box (x, y, scale, depth 0 to 1) */
type Spot = { id: Kind; x: number; y: number; s: number; d: number; z: number; ph: number };
const SPOTS: Spot[] = [
  { id: "sleep", x: 138, y: 6, s: 0.5, d: 0.3, z: 1, ph: 2.2 },
  { id: "move", x: 302, y: 168, s: 0.52, d: 0.36, z: 1, ph: 5.3 },
  { id: "light", x: 274, y: 14, s: 0.62, d: 0.62, z: 2, ph: 3.3 },
  { id: "air", x: 8, y: 70, s: 0.74, d: 1, z: 3, ph: 2.7 },
  { id: "mix", x: 152, y: 128, s: 0.76, d: 0.94, z: 4, ph: 1.8 },
];
const TOUR: Kind[] = ["air", "light", "mix", "sleep", "move"];
const AIR = [
  ["19°", "Clear"],
  ["21°", "Warm"],
  ["17°", "Breezy"],
];
const LIGHT = [
  ["Neutral", "4,200 K", "#a8f08c"],
  ["Daylight", "5,600 K", "#cfe6ff"],
  ["Candle", "2,900 K", "#ffd27a"],
];
const SLEEP = [
  [81, "7 h 12"],
  [74, "6 h 40"],
  [88, "7 h 50"],
] as const;
const MIX = [
  [75, "Mostly daylight"],
  [58, "Half and half"],
  [84, "A day outside"],
] as const;
const HOMES: [number, number, number, number][] = [
  [78, 104, 7.5, 0.3],
  [96, 118, 9, 1.9],
  [112, 100, 5, 3.1],
  [70, 126, 4.5, 4.4],
  [104, 138, 6.5, 5.2],
  [124, 124, 4, 0.9],
  [86, 146, 3.5, 2.6],
  [58, 108, 3, 3.8],
  [132, 144, 3, 1.2],
  [118, 84, 3.5, 5.7],
  [66, 150, 2.5, 2.2],
  [140, 106, 2.5, 4.9],
  [92, 86, 2.5, 0.6],
];
const r2 = (n: number) => Math.round(n * 100) / 100;
const RING_C = r2(2 * Math.PI * 44);
const SUN_RAYS = Array.from({ length: 18 }, (_, i) => {
  const c = Math.cos((i * 20 * Math.PI) / 180);
  const s = Math.sin((i * 20 * Math.PI) / 180);
  return `M${r2(30 + c * 25)} ${r2(30 + s * 25)}L${r2(30 + c * 27.5)} ${r2(30 + s * 27.5)}`;
}).join("");

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds, made in the browser. Silent when `sound` is
   false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. The AudioContext is created on the first sound. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (list: Blip[]) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        for (const b of list) {
          const t = a.currentTime + (b.at ?? 0);
          const d = Math.min(b.d ?? 0.035, 0.06);
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* sound is a nicety; never let it break the component */
      }
    },
    [on],
  );
}

export default function FloatTiles({ depth = 1, shadow = 1, onPick, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [n, setN] = useState<Partial<Record<Kind, number>>>({});
  const [auto, setAuto] = useState<Kind | null>(null);
  const [over, setOver] = useState<Kind | null>(null);
  const [dip, setDip] = useState<Kind | null>(null);
  const touched = useRef(-1e9);
  const ptr = useRef({ x: 0, y: 0, at: -1e9 });
  const sim = useRef({ mx: 0, my: 0, kick: 0 });
  const floats = useRef<Partial<Record<Kind, HTMLElement | null>>>({});
  const shades = useRef<Partial<Record<Kind, HTMLElement | null>>>({});
  const bubbles = useRef<(HTMLElement | null)[]>([]);
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  const later = useCallback((name: string, ms: number, fn: () => void) => {
    clearTimeout(timers.current[name]);
    timers.current[name] = setTimeout(fn, ms);
  }, []);
  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);

  /* one loop: every tile's place is its bob plus the pointer times its depth; its shadow goes the other way */
  useEffect(() => {
    const s = sim.current;
    const amp = Math.max(0, Math.min(2.5, depth));
    const draw = (t: number, still: boolean) => {
      for (const sp of SPOTS) {
        const el = floats.current[sp.id];
        if (!el) continue;
        const bx = still ? 0 : Math.sin(t * (0.34 + sp.ph * 0.03) + sp.ph) * 3 * sp.d;
        const by = still ? 0 : Math.cos(t * (0.42 + sp.ph * 0.025) + sp.ph * 1.7) * 4.5 * sp.d;
        el.style.transform = `translate3d(${(s.mx * sp.d * 17 * amp + bx).toFixed(2)}px, ${(s.my * sp.d * 12 * amp + by).toFixed(2)}px, 0)`;
        const sh = shades.current[sp.id];
        if (sh) sh.style.transform = `translate3d(${(-s.mx * sp.d * 10 * amp - bx * 0.6).toFixed(2)}px, ${(5 + sp.d * 11 - s.my * sp.d * 7 * amp - by * 0.8).toFixed(2)}px, 0)`;
      }
      HOMES.forEach(([hx, hy, r, ph], i) => {
        const el = bubbles.current[i];
        if (!el) return;
        const a = Math.atan2(hy - 122, hx - 96) + Math.sin(ph * 7) * 0.5;
        const out = s.kick * (26 + 20 * Math.abs(Math.sin(ph * 3)));
        const x = hx + (still ? 0 : Math.sin(t * 0.7 + ph) * 4.5) + Math.cos(a) * out;
        const y = hy + (still ? 0 : Math.cos(t * 0.55 + ph * 1.7) * 4.5) + Math.sin(a) * out;
        el.style.transform = `translate3d(${(x - r).toFixed(2)}px, ${(y - r).toFixed(2)}px, 0) scale(${(1 + (still ? 0 : 0.14 * Math.sin(t * 1.3 + ph))).toFixed(3)})`;
      });
    };
    if (!live || calm) {
      s.mx = s.my = s.kick = 0;
      draw(0, true);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      const mine = now - ptr.current.at < 2600;
      const roam = autoplay ? 1 : 0;
      const tx = mine ? ptr.current.x : (Math.sin(t * 0.52) * 0.9 + Math.sin(t * 0.23 + 1) * 0.22) * roam;
      const ty = mine ? ptr.current.y : Math.cos(t * 0.41) * 0.75 * roam;
      const ease = 1 - Math.exp(-dt * (mine ? 6 : 2.4));
      s.mx += (tx - s.mx) * ease;
      s.my += (ty - s.my) * ease;
      s.kick *= Math.exp(-dt * 2.6);
      draw(t, false);
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, depth, autoplay]);

  const read = useCallback(
    (k: Kind, quiet = false) => {
      setN((m) => ({ ...m, [k]: (m[k] ?? 0) + 1 }));
      if (k === "move") sim.current.kick = 1;
      if (quiet) return;
      blip([{ f: 190, to: 130, d: 0.03, g: 0.05, type: "triangle" }, { f: 620, to: 940, d: 0.05, g: 0.022, at: 0.03 }]);
      onPick?.(k);
    },
    [blip, onPick],
  );
  const press = (k: Kind) => {
    setDip(k);
    later("dip", 160, () => setDip(null));
    read(k);
  };

  /* alive when nobody is there */
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    let i = 0;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      const k = TOUR[i++ % TOUR.length];
      setAuto(k);
      later("auto-read", 620, () => read(k, true));
      later("auto-back", 1750, () => setAuto(null));
    };
    const first = setTimeout(play, 1100);
    const id = setInterval(play, 2500);
    return () => {
      clearTimeout(first);
      clearInterval(id);
      setAuto(null);
    };
  }, [autoplay, live, calm, read, later]);

  const at = (k: Kind, len: number) => (n[k] ?? 0) % len;
  const fwd = (k: Kind) => (over ? over === k : auto === k);
  const float = (id: Kind, label: string, children: ReactNode) => {
    const sp = SPOTS.find((x) => x.id === id) as Spot;
    return (
      <div
        key={id}
        ref={(el) => {
          floats.current[id] = el;
        }}
        className="flt-f"
        data-fwd={fwd(id)}
        style={{ "--x": sp.x, "--y": sp.y, "--s": sp.s, "--z": sp.z, "--dd": sp.d } as CSSProperties}
      >
        <span
          className="flt-sh"
          ref={(el) => {
            shades.current[id] = el;
          }}
          aria-hidden
        />
        <button
          type="button"
          className="flt-tile"
          data-dip={dip === id}
          aria-label={label}
          onClick={() => press(id)}
          onPointerEnter={(e) => e.pointerType === "mouse" && setOver(id)}
          onPointerLeave={() => setOver((o) => (o === id ? null : o))}
        >
          <span className={`flt-in flt-${id}`}>{children}</span>
        </button>
      </div>
    );
  };
  const air = AIR[at("air", 3)];
  const lit = LIGHT[at("light", 3)];
  const slp = SLEEP[at("sleep", 3)];
  const mix = MIX[at("mix", 3)];

  return (
    <div
      ref={root}
      className="flt-root"
      data-live={live}
      style={{ "--flt-shadow": Math.max(0, Math.min(1.5, shadow)) } as CSSProperties}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ptr.current = { x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)), y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)), at: performance.now() };
      }}
      onPointerLeave={() => {
        ptr.current.at = -1e9;
        setOver(null);
      }}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      {float(
        "sleep",
        `Sleep last night, ${slp[0]} percent. Read it again`,
        <>
          <Ground n={3} />
          <Label a="Sleep" b="Last night" />
          <svg className="flt-ring" viewBox="0 0 182 218" width="182" height="218" aria-hidden>
            <circle className="flt-ring-track" cx="91" cy="116" r="44" />
            <circle className="flt-ring-arc" cx="91" cy="116" r="44" transform="rotate(-90 91 116)" strokeDasharray={RING_C} strokeDashoffset={r2(RING_C * (1 - slp[0] / 100))} />
            <path className="flt-ring-leaf" d="M44 92C74 44 136 42 164 88C132 64 80 62 44 92Z" />
          </svg>
          <span className="flt-read flt-read-ring">
            <Dots text={String(slp[0])} pitch={3.3} />
            <sup>%</sup>
          </span>
          <span className="flt-word">{slp[1]}</span>
        </>,
      )}
      {float(
        "move",
        "Movement by the hour. Shake it",
        <>
          <Ground n={2} />
          <Label a="Movement" b="By the hour" />
          <span className="flt-cross" aria-hidden />
          <span className="flt-plot" aria-hidden>
            {HOMES.map(([x, y, r], i) => (
              <i
                key={i}
                ref={(el) => {
                  bubbles.current[i] = el;
                }}
                style={{ width: r * 2, height: r * 2, transform: `translate3d(${x - r}px, ${y - r}px, 0)`, opacity: r < 3 ? 0.55 : 1 }}
              />
            ))}
          </span>
          <span className="flt-word flt-ends">
            <span>Early</span>
            <span>Late</span>
          </span>
        </>,
      )}
      {float(
        "light",
        `Room light, ${lit[0]}, ${lit[1]}. Read it again`,
        <>
          <Ground n={2} />
          <Label a="Room light" b="Colour" />
          <span className="flt-ride" aria-hidden style={{ "--flt-sun": lit[2] } as CSSProperties}>
            <svg className="flt-sun" viewBox="0 0 60 60" width="60" height="60">
              <path d={SUN_RAYS} />
              <circle cx="30" cy="30" r="19" />
            </svg>
            <i className="flt-stem" />
            <svg className="flt-tri" viewBox="0 0 12 9" width="12" height="9">
              <path d="M6 .6 11.2 8.4H.8Z" />
            </svg>
          </span>
          <span className="flt-rule flt-rule-cool" aria-hidden />
          <span className="flt-word">
            {lit[0]} <em>{lit[1]}</em>
          </span>
        </>,
      )}
      {float(
        "air",
        `Outside, ${air[0]}, ${air[1]}. Read it again`,
        <>
          <Ground n={2} />
          <Label a="Outside" b="Right now" />
          <span className="flt-read">
            <Dots text={air[0]} />
          </span>
          <span className="flt-rule" aria-hidden>
            <i className="flt-needle" />
          </span>
          <span className="flt-word">{air[1]}</span>
        </>,
      )}
      {float(
        "mix",
        `Sun against screen, ${mix[0]} percent daylight. Read it again`,
        <>
          <Ground n={3} />
          <Label a="Sun vs screen" b="Share of your light" />
          <span className="flt-num">
            {mix[0]}
            <sup>%</sup>
          </span>
          <span className="flt-track" aria-hidden style={{ "--flt-v": mix[0] / 100 } as CSSProperties}>
            <span className="flt-fill" />
            <svg className="flt-thumb" viewBox="0 0 12 9" width="12" height="9">
              <path d="M6 8.4 11.2 .6H.8Z" />
            </svg>
          </span>
          <span className="flt-sides" aria-hidden>
            <span>Screen</span>
            <span>Sun</span>
          </span>
          <span className="flt-word">{mix[1]}</span>
        </>,
      )}
    </div>
  );
}

function Label({ a, b }: { a: string; b: string }) {
  return (
    <span className="flt-label">
      <b>{a}</b>
      <span>{b}</span>
    </span>
  );
}

/* A tile's colour: the flat ground is on the wrapper, the lobes are the <i>s, the grain lies on top. */
function Ground({ n }: { n: number }) {
  return (
    <span className="flt-bg" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} />
      ))}
      <span className="flt-grain" />
    </span>
  );
}

const css = `
.flt-root {
  --flt-shadow: 1;
  --flt-spring: cubic-bezier(.3,1.4,.5,1); --flt-out: cubic-bezier(.2,.8,.2,1);
  position: relative; width: 400px; height: 300px; font: inherit; font-weight: 500; color: #fff;
  user-select: none; -webkit-user-select: none;
}
:where(.flt-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.flt-root[data-live="false"] * { animation-play-state: paused !important; }
/* a floating thing: placed in the box, moved by the script, with its shadow under it */
.flt-f { --w: 182px; --h: 218px; position: absolute; left: calc(var(--x) * 1px); top: calc(var(--y) * 1px); width: calc(var(--w) * var(--s)); height: calc(var(--h) * var(--s)); z-index: var(--z); will-change: transform; }
.flt-f[data-fwd="true"], .flt-f:focus-within { z-index: 9; }
.flt-sh { position: absolute; inset: 6% 5% 2%; border-radius: calc(26px * var(--s)); background: rgba(20,20,24,.5); filter: blur(calc(14px + var(--dd) * 12px)); opacity: calc(.34 + var(--dd) * .2); pointer-events: none;
  transition: scale 520ms var(--flt-spring), opacity 320ms ease; }
.flt-tile { position: absolute; inset: 0; display: block; border-radius: calc(22px * var(--s)); color: #fff; touch-action: manipulation; transition: scale 520ms var(--flt-spring); }
.flt-tile:active, .flt-tile[data-dip="true"] { scale: .965 !important; transition-duration: 100ms; }
.flt-tile:focus-visible { outline: 2px solid #0b0b0c; outline-offset: 4px; }
.flt-in { position: absolute; left: 0; top: 0; width: var(--w); height: var(--h); display: block; border-radius: 22px; overflow: hidden; isolation: isolate; transform: scale(var(--s)); transform-origin: 0 0; }
.flt-in::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.18); pointer-events: none; z-index: 3; }
/* the living colour: a flat ground and soft lobes that drift, each on its own clock (Tonic's recipe) */
.flt-bg { position: absolute; inset: 0; z-index: -1; }
.flt-bg i { position: absolute; border-radius: 50%; will-change: transform; animation: flt-drift-a 9s ease-in-out infinite alternate; }
.flt-bg i:nth-child(2) { animation-name: flt-drift-b; animation-duration: 11s; }
.flt-bg i:nth-child(3) { animation-name: flt-drift-c; animation-duration: 13s; }
@keyframes flt-drift-a { from { transform: translate3d(-10px, 6px, 0) scale(1); } to { transform: translate3d(14px, -10px, 0) scale(1.12); } }
@keyframes flt-drift-b { from { transform: translate3d(8px, -8px, 0) scale(1.08); } to { transform: translate3d(-12px, 12px, 0) scale(.94); } }
@keyframes flt-drift-c { from { transform: translate3d(0, 10px, 0) scale(.96); } to { transform: translate3d(6px, -14px, 0) scale(1.1); } }
@keyframes flt-beat { from { transform: scale(.9); } to { transform: scale(1.14) translate3d(0, 4px, 0); } }
.flt-grain { position: absolute; inset: 0; opacity: .34; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }
/* lilac: a pale column in violet */
.flt-calm .flt-bg { background: linear-gradient(180deg, #7767cf 0%, #9a7fd2 52%, #c49ccc 100%); }
.flt-calm .flt-bg i:nth-child(1) { left: 30px; top: -90px; width: 220px; height: 200px; background: radial-gradient(closest-side, #d5b6f2 0 16%, rgba(206,170,238,.6) 52%, transparent 100%); }
.flt-calm .flt-bg i:nth-child(2) { left: 40px; top: 110px; width: 200px; height: 170px; background: radial-gradient(closest-side, rgba(244,206,214,.8) 0 14%, transparent 100%); }
.flt-calm .flt-bg i:nth-child(3) { left: -80px; top: 60px; width: 200px; height: 200px; background: radial-gradient(closest-side, rgba(98,84,190,.7) 0 26%, transparent 100%); }
/* teal to cyan */
.flt-sleep .flt-bg { background: linear-gradient(200deg, #18a7a0 0%, #0c6f78 100%); }
.flt-sleep .flt-bg i:nth-child(1) { left: 40px; top: -70px; width: 230px; height: 230px; background: radial-gradient(closest-side, #7df3e6 0 18%, rgba(70,214,214,.6) 55%, transparent 100%); }
.flt-sleep .flt-bg i:nth-child(2) { left: -90px; top: 90px; width: 240px; height: 240px; background: radial-gradient(closest-side, #06454f 0 30%, rgba(6,69,79,.6) 62%, transparent 100%); }
.flt-sleep .flt-bg i:nth-child(3) { left: 60px; top: 110px; width: 190px; height: 170px; background: radial-gradient(closest-side, rgba(40,190,230,.7) 0 20%, transparent 100%); }
/* magenta to plum: hot edges, a dark heart */
.flt-mood .flt-bg { background: linear-gradient(180deg, #e0186c 0%, #f02a82 55%, #c81466 100%); }
.flt-mood .flt-bg i:nth-child(1) { left: -9px; top: 24px; width: 200px; height: 210px; background: radial-gradient(closest-side, #2a0620 0 34%, rgba(64,10,48,.72) 62%, transparent 100%); animation-name: flt-beat; animation-duration: 4.6s; }
.flt-mood .flt-bg i:nth-child(2) { left: -60px; top: -120px; width: 300px; height: 200px; background: radial-gradient(closest-side, rgba(255,92,150,.8) 0 30%, transparent 100%); }
/* deep navy with a glow at its heart */
.flt-move .flt-bg { background: linear-gradient(180deg, #0a1a3c 0%, #050d20 100%); }
.flt-move .flt-bg i:nth-child(1) { left: -4px; top: 20px; width: 200px; height: 200px; background: radial-gradient(closest-side, rgba(28,96,214,.72) 0 18%, rgba(18,58,150,.4) 56%, transparent 100%); animation-name: flt-beat; animation-duration: 6s; }
.flt-move .flt-bg i:nth-child(2) { left: 70px; top: 120px; width: 170px; height: 150px; background: radial-gradient(closest-side, rgba(20,150,170,.3) 0 20%, transparent 100%); }
/* crimson with a dark heart and a hot floor */
.flt-air .flt-bg { background: linear-gradient(180deg, #d81f3f 0%, #b01232 50%, #e63a2c 100%); }
.flt-air .flt-bg i:nth-child(1) { left: -14px; top: 14px; width: 210px; height: 190px; background: radial-gradient(closest-side, #1d0410 0 36%, rgba(54,6,26,.74) 62%, transparent 100%); animation-name: flt-beat; animation-duration: 5.4s; }
.flt-air .flt-bg i:nth-child(2) { left: -40px; top: 150px; width: 260px; height: 130px; background: radial-gradient(closest-side, rgba(255,120,70,.85) 0 24%, transparent 100%); }
/* bottle green, lighter at the top */
.flt-light .flt-bg { background: linear-gradient(180deg, #33705a 0%, #15402f 60%, #0b241b 100%); }
.flt-light .flt-bg i:nth-child(1) { left: -20px; top: -10px; width: 220px; height: 200px; background: radial-gradient(closest-side, rgba(10,30,22,.9) 0 30%, rgba(10,30,22,.5) 62%, transparent 100%); animation-name: flt-beat; animation-duration: 6.4s; }
.flt-light .flt-bg i:nth-child(2) { left: 30px; top: -80px; width: 200px; height: 150px; background: radial-gradient(closest-side, rgba(110,190,150,.5) 0 20%, transparent 100%); }
/* wine above, a fire on the floor */
.flt-meet .flt-bg { background: linear-gradient(180deg, #2a0716 0%, #6a0c1e 46%, #d4301a 84%, #ff7a1f 100%); }
.flt-meet .flt-bg i:nth-child(1) { left: -40px; top: -70px; width: 260px; height: 200px; background: radial-gradient(closest-side, rgba(18,4,12,.9) 0 40%, transparent 100%); }
.flt-meet .flt-bg i:nth-child(2) { left: -20px; top: 150px; width: 220px; height: 120px; background: radial-gradient(closest-side, rgba(255,150,50,.7) 0 20%, transparent 100%); }
/* slate into ember, a dark heart behind the dial */
.flt-dial .flt-bg { background: linear-gradient(165deg, #5b7a96 0%, #7a6a6c 44%, #b95e36 100%); }
.flt-dial .flt-bg i:nth-child(1) { left: -4px; top: 24px; width: 190px; height: 190px; background: radial-gradient(closest-side, rgba(30,24,26,.86) 0 36%, rgba(40,30,30,.5) 62%, transparent 100%); animation-name: flt-beat; animation-duration: 5.8s; }
.flt-dial .flt-bg i:nth-child(2) { left: 60px; top: 120px; width: 190px; height: 160px; background: radial-gradient(closest-side, rgba(240,130,70,.6) 0 20%, transparent 100%); }
/* olive with a lime sun */
.flt-mix .flt-bg { background: linear-gradient(180deg, #4d5a0a 0%, #6e7f10 54%, #8a9412 100%); }
.flt-mix .flt-bg i:nth-child(1) { left: 0; top: -40px; width: 190px; height: 200px; background: radial-gradient(closest-side, #d2f23c 0 16%, rgba(190,226,50,.62) 50%, transparent 100%); }
.flt-mix .flt-bg i:nth-child(2) { left: -60px; top: 130px; width: 300px; height: 160px; background: radial-gradient(closest-side, rgba(46,52,6,.86) 0 36%, transparent 100%); }
.flt-mix .flt-bg i:nth-child(3) { left: -80px; top: -90px; width: 220px; height: 180px; background: radial-gradient(closest-side, rgba(40,46,6,.8) 0 34%, transparent 100%); }
/* sand to bronze, a wide tile */
.flt-day .flt-bg { background: linear-gradient(90deg, #8a6a4e 0%, #b98c60 48%, #7b5b47 100%); }
.flt-day .flt-bg i:nth-child(1) { left: 60px; top: -60px; width: 220px; height: 190px; background: radial-gradient(closest-side, rgba(226,180,120,.8) 0 18%, transparent 100%); }
.flt-day .flt-bg i:nth-child(2) { left: -70px; top: 10px; width: 200px; height: 170px; background: radial-gradient(closest-side, rgba(70,50,42,.8) 0 30%, transparent 100%); }
/* ---- what is written on a tile ---- */
.flt-label { position: absolute; left: 13px; top: 12px; right: 12px; display: grid; font-size: 13.5px; line-height: 1.16; letter-spacing: -.008em; }
.flt-label b { font-weight: 600; }
.flt-label span { font-weight: 500; color: rgba(255,255,255,.56); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.flt-word { position: absolute; left: 13px; bottom: 12px; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.62); letter-spacing: -.003em; white-space: nowrap; }
.flt-word em { font-style: normal; color: rgba(255,255,255,.4); margin-left: 4px; font-variant-numeric: tabular-nums; }
.flt-ends { right: 13px; display: flex; justify-content: space-between; }
.flt-read { position: absolute; left: 0; right: 0; top: 66px; display: flex; justify-content: center; align-items: flex-start; color: #fff; }
.flt-read sup { font-size: 12px; font-weight: 500; color: rgba(255,255,255,.72); margin: -3px 0 0 3px; line-height: 1; }
.flt-dots { display: block; overflow: visible; filter: drop-shadow(0 0 5px rgba(255,255,255,.3)) drop-shadow(0 1px 1.5px rgba(0,0,0,.3)); animation: flt-relight 520ms steps(5, end) both; }
.flt-dots path { fill: none; stroke: currentColor; stroke-linecap: round; }
@keyframes flt-relight { 0% { opacity: 0; } 30% { opacity: .9; } 45% { opacity: .25; } 100% { opacity: 1; } }
.flt-num { position: absolute; left: 0; right: 0; top: 58px; text-align: center; font-size: 46px; font-weight: 300; line-height: 1; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.flt-num sup { position: absolute; top: 4px; font-size: 13px; font-weight: 500; letter-spacing: 0; color: rgba(255,255,255,.7); margin-left: 3px; }
/* the ruler of ticks and its needle */
.flt-rule { position: absolute; left: 14px; right: 14px; top: 124px; height: 26px;
  background: repeating-linear-gradient(90deg, rgba(255,255,255,.5) 0 1px, transparent 1px 4px) 0 50% / 100% 9px no-repeat, repeating-linear-gradient(90deg, rgba(255,255,255,.72) 0 1px, transparent 1px 20px) 0 50% / 100% 17px no-repeat;
  -webkit-mask: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); mask: linear-gradient(90deg, transparent, #000 16%, #000 84%, transparent); }
.flt-needle { position: absolute; left: 50%; top: -2px; width: 1.5px; height: 30px; margin-left: -1px; border-radius: 1px; background: #ffd94a; box-shadow: 0 0 8px rgba(255,217,74,.7); animation: flt-wander 7s ease-in-out infinite alternate; }
@keyframes flt-wander { 0% { transform: translateX(-44px); } 38% { transform: translateX(12px); } 62% { transform: translateX(-10px); } 100% { transform: translateX(40px); } }
/* the sun that rides its ruler */
.flt-rule-cool { top: 152px; height: 18px; background: repeating-linear-gradient(90deg, rgba(190,226,255,.9) 0 1.2px, transparent 1.2px 4px) 0 50% / 100% 100% no-repeat; }
.flt-ride { position: absolute; left: 61px; top: 52px; width: 60px; height: 132px; animation: flt-ride 9s ease-in-out infinite alternate; }
@keyframes flt-ride { from { transform: translateX(-36px); } to { transform: translateX(34px); } }
.flt-sun { display: block; overflow: visible; }
.flt-sun circle { fill: var(--flt-sun); transition: fill 700ms ease; filter: drop-shadow(0 0 12px color-mix(in srgb, var(--flt-sun) 60%, transparent)); }
.flt-sun path { fill: none; stroke: rgba(255,255,255,.7); stroke-width: 1.1; stroke-linecap: round; transform-origin: 30px 30px; animation: flt-turn 24s linear infinite; }
@keyframes flt-turn { to { transform: rotate(360deg); } }
.flt-stem { position: absolute; left: 29.5px; top: 62px; width: 1px; height: 52px; background: color-mix(in srgb, var(--flt-sun) 80%, #fff); transition: background-color 700ms ease; }
.flt-tri { position: absolute; left: 24px; top: 118px; fill: var(--flt-sun); transition: fill 700ms ease; }
/* the ring */
.flt-ring { position: absolute; inset: 0; }
.flt-ring circle, .flt-ring path { fill: none; }
.flt-ring-track { stroke: rgba(255,255,255,.3); stroke-width: 1; }
.flt-ring-arc { stroke: #fff; stroke-width: 2.25; stroke-linecap: round; transition: stroke-dashoffset 900ms var(--flt-out); }
.flt-ring-leaf { stroke: #e9f78a; stroke-width: 1; stroke-linejoin: round; transform-origin: 91px 116px; animation: flt-sway 7s ease-in-out infinite alternate; }
@keyframes flt-sway { from { transform: rotate(-7deg); } to { transform: rotate(9deg) scale(1.04); } }
.flt-read-ring { top: 102px; }
/* the scatter */
.flt-cross { position: absolute; left: 16px; right: 16px; top: 62px; bottom: 44px;
  background: linear-gradient(rgba(255,255,255,.2), rgba(255,255,255,.2)) 50% 50% / 100% 1px no-repeat, linear-gradient(rgba(255,255,255,.2), rgba(255,255,255,.2)) 50% 50% / 1px 100% no-repeat; }
.flt-plot { position: absolute; inset: 0; --flt-dot: #3fa8ff; }
.flt-plot i { position: absolute; left: 0; top: 0; border-radius: 50%; background: radial-gradient(circle at 36% 30%, color-mix(in srgb, var(--flt-dot) 45%, #fff) 0 12%, var(--flt-dot) 55%, color-mix(in srgb, var(--flt-dot) 76%, #001a70) 100%); box-shadow: 0 0 10px color-mix(in srgb, var(--flt-dot) 50%, transparent); will-change: transform; }
/* the slider */
.flt-track { position: absolute; left: 14px; right: 14px; top: 132px; height: 2px; border-radius: 1px; background: rgba(255,255,255,.26); }
.flt-fill { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--flt-v) * 100%); border-radius: 1px; background: #f3ff7a; transition: width 700ms var(--flt-out); }
.flt-thumb { position: absolute; left: calc(var(--flt-v) * 100%); top: -10px; margin-left: -6px; fill: #f3ff7a; filter: drop-shadow(0 2px 6px rgba(0,0,0,.35)); transition: left 700ms var(--flt-out); }
.flt-sides { position: absolute; left: 14px; right: 14px; top: 142px; display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 500; color: rgba(255,255,255,.42); }
.flt-sides span:last-child { color: rgba(255,255,255,.86); }
.flt-f[data-fwd="true"] .flt-sh { scale: 1.16; opacity: calc(.24 + var(--dd) * .14); }
.flt-f[data-fwd="true"] .flt-tile, .flt-tile:focus-visible { scale: 1.1; }
.flt-sh { opacity: calc((.34 + var(--dd) * .2) * var(--flt-shadow)); filter: blur(calc(8px + var(--dd) * 7px)); }
.flt-f[data-fwd="true"] .flt-sh { opacity: calc((.24 + var(--dd) * .14) * var(--flt-shadow)); }
.flt-tile:focus-visible { outline: 2px solid #17181a; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .flt-root *, .flt-root *::before, .flt-root *::after { animation: none !important; }
  .flt-tile, .flt-sh, .flt-ring-arc, .flt-fill, .flt-thumb { transition-duration: 1ms !important; }
}
`;
