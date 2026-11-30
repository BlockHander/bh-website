"use client";
// Construct Design · tonic. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=tonic

/**
 * TONIC · iPhone app screen (Health)
 *
 * The board of a wrist band: six readings, each on its own tile of living
 * colour, on black with a fine dot grid. Nothing is a chart you have to
 * read; every tile is one drawing that moves.
 *
 *   Rhythm     two fine waves (breath and pulse) travel across a hairline; a
 *              small marker rides the main one and the number is the wave's
 *              height under it. Tap: the waves run fast, then settle. With a
 *              mouse, the marker goes where the pointer is
 *   Water      a thin ring with the share of the day's water in it and a
 *              bead of light at the end of its arc. Tap: the ring empties
 *              and refills to a new reading, the number counts with it
 *   Noise      a waveform of thin bars that flicker. Tap: they flare and the
 *              reading jumps, then comes back down
 *   Movement   a scatter of soft blue bubbles over a crosshair, breathing and
 *              wandering. Tap: they scatter and regroup
 *   Move goal  a bar and a marker. Drag it (or arrow keys): the tile's glow
 *              goes from cool to hot with the minutes
 *   Streak     seven dots, the days on goal lit. Tap: a ripple runs along
 *
 * Edit makes the tiles wiggle: tap two of the same size and they swap. The
 * tick keeps the new order, the cross puts the old one back. Outside Edit,
 * the tick refreshes every tile in a wave.
 *
 * Left alone, the screen plays itself (silently), and stops for six seconds
 * whenever someone touches it.
 *
 * One file, React only; Inter Tight from Google Fonts; no pictures.
 *
 *   <Tonic />
 *   <Tonic title="Tonight" pace="calm" radius={28} />
 *
 * Props
 *   title    the large title                                  "Now"
 *   pace     how fast the colours and the waves move:
 *            "live" | "calm" | "fast"                         "live"
 *   radius   the tiles' corner radius, in px                  22
 *   sound    a soft tap on the tiles, ticks on the slider     true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab through the tiles and the bar; Enter or Space presses a
 * tile; on Move goal the arrow keys change the minutes (Home and End for
 * the ends). Reduced motion: colours, waves and bubbles hold still, numbers
 * change without counting, nothing plays by itself.
 * DEMO: the streak's extra day and the cross's "close" come back by
 * themselves after about two seconds. Remove those timers in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Pace = "live" | "calm" | "fast";
type Props = {
  title?: string;
  pace?: Pace;
  radius?: number;
  sound?: boolean;
};

type Kind = "rhythm" | "water" | "noise" | "move" | "goal" | "streak";
const KINDS: Kind[] = ["rhythm", "water", "noise", "move", "goal", "streak"];
const TALL = (k: Kind) => k !== "goal" && k !== "streak";
/* where each of the six places is on the screen: four tall, two short */
const SLOT: [number, number][] = [
  [10, 112],
  [201, 112],
  [10, 339],
  [201, 339],
  [10, 566],
  [201, 566],
];
const PACE: Record<Pace, number> = { live: 1, calm: 0.5, fast: 1.8 };

/* the wave: 158 wide, drawn around a hairline. Flatter on the left, full by the middle */
const WW = 158;
const WMID = 28;
const env = (x: number) => Math.min(1, 0.22 + (x / WW) * 1.25);
const waveA = (x: number, ph: number) => Math.sin((x / WW) * Math.PI * 2.7 - ph) * 12 * env(x);
const waveB = (x: number, ph: number) => Math.sin((x / WW) * Math.PI * 2.7 - ph + Math.PI * 0.84) * 9 * env(x);
const tracePath = (fn: (x: number, ph: number) => number, ph: number) => {
  let d = "";
  for (let x = 0; x <= WW; x += 3) d += `${x ? "L" : "M"}${x} ${(WMID + fn(x, ph)).toFixed(2)}`;
  return d;
};
const MARK = 0.72; // where the marker sits along the wave

/* the bubbles' homes on the 182×218 tile (x, y, radius, a phase of their own) */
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

const WATER = [64, 71, 58, 80]; // the readings the ring refills to, in turn
const RING_C = 2 * Math.PI * 44;
const BARS = Array.from({ length: 25 }, (_, i) => {
  // rounded, so the server's markup and the browser's agree to the last digit
  const r2 = (n: number) => Math.round(n * 100) / 100;
  const h = r2(5 + 34 * Math.exp(-((i - 12) * (i - 12)) / 26));
  return { h, d: r2(0.5 + ((i * 37) % 11) * 0.06), delay: r2(-((i * 53) % 17) * 0.09), warm: Math.abs(i - 12) < 3 };
});
const GOAL_MIN = 20;
const GOAL_MAX = 90;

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
        /* sound is a nicety; never let it break the screen */
      }
    },
    [on],
  );
}

/* A number that counts to its target instead of jumping there. */
function useCount(target: number, ms: number) {
  const [v, setV] = useState(target);
  const at = useRef(target);
  useEffect(() => {
    const a = at.current;
    if (a === target) return;
    if (ms < 20) {
      at.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / ms);
      const x = a + (target - a) * (1 - Math.pow(1 - k, 3));
      at.current = x;
      setV(x);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export default function Tonic({ title = "Now", pace = "live", radius = 22, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const speed = PACE[pace] ?? 1;
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [order, setOrder] = useState<Kind[]>(KINDS); // order[slot] = the tile in that place
  const [edit, setEdit] = useState(false);
  const [picked, setPicked] = useState<Kind | null>(null);
  const [dip, setDip] = useState<Kind | null>(null);
  const [away, setAway] = useState(false);
  const [water, setWater] = useState({ i: 0, pct: WATER[0], ms: 900 });
  const [noise, setNoise] = useState({ v: 42, ms: 500 });
  const [burst, setBurst] = useState(false);
  const [goal, setGoal] = useState(45);
  const [held, setHeld] = useState(false); // the slider is being dragged
  const [streak, setStreak] = useState({ n: 5, wave: 0 });
  const kept = useRef<Kind[]>(KINDS);
  const touched = useRef(-1e9);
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

  /* ---------------------------------------------------------- the wave and the bubbles: one loop, written straight to the DOM */
  const pathA = useRef<SVGPathElement>(null);
  const pathB = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const rhythmNum = useRef<HTMLSpanElement>(null);
  const rhythmWord = useRef<HTMLSpanElement>(null);
  const dots = useRef<(HTMLElement | null)[]>([]);
  const sim = useRef({ phase: 0.9, boost: 0, kick: 0, shown: -1, word: "", mark: MARK, markTo: MARK });
  useEffect(() => {
    const s = sim.current;
    const b = HOMES.map(([x, y]) => ({ x, y, vx: 0, vy: 0 }));
    const draw = (t: number) => {
      pathA.current?.setAttribute("d", tracePath(waveA, s.phase));
      pathB.current?.setAttribute("d", tracePath(waveB, s.phase));
      const mx = WW * s.mark;
      const y = waveA(mx, s.phase);
      marker.current?.setAttribute("transform", `translate(${mx} ${(WMID + y - 3).toFixed(2)})`);
      const v = Math.round(71 - y);
      if (v !== s.shown && rhythmNum.current) rhythmNum.current.textContent = String((s.shown = v));
      const word = v >= 74 ? "In step" : v <= 68 ? "Drifting" : s.word || "In step";
      if (word !== s.word && rhythmWord.current) rhythmWord.current.textContent = s.word = word;
      HOMES.forEach(([, , r, ph], i) => {
        const el = dots.current[i];
        if (el) el.style.transform = `translate3d(${(b[i].x - r).toFixed(2)}px, ${(b[i].y - r).toFixed(2)}px, 0) scale(${(1 + 0.14 * Math.sin(t * 1.3 + ph)).toFixed(3)})`;
      });
    };
    if (!live || calm) {
      draw(0);
      return;
    }
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const t = now / 1000;
      s.boost *= Math.exp(-dt * 1.7);
      s.phase += dt * speed * (1.05 + s.boost * 8);
      s.mark += (s.markTo - s.mark) * (1 - Math.exp(-dt * 10));
      const kick = s.kick;
      s.kick = 0;
      HOMES.forEach(([hx, hy, , ph], i) => {
        const p = b[i];
        if (kick) {
          const a = Math.atan2(p.y - 122, p.x - 96) + Math.sin(ph * 7) * 0.5;
          p.vx += Math.cos(a) * (150 + 110 * Math.abs(Math.sin(ph * 3)));
          p.vy += Math.sin(a) * (150 + 110 * Math.abs(Math.cos(ph * 5)));
        }
        const tx = hx + Math.sin(t * 0.7 * speed + ph) * 4.5;
        const ty = hy + Math.cos(t * 0.55 * speed + ph * 1.7) * 4.5;
        p.vx += ((tx - p.x) * 30 - p.vx * 4.6) * dt;
        p.vy += ((ty - p.y) * 30 - p.vy * 4.6) * dt;
        p.x = Math.max(8, Math.min(174, p.x + p.vx * dt));
        p.y = Math.max(52, Math.min(184, p.y + p.vy * dt));
      });
      draw(t);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [live, calm, speed]);

  /* ---------------------------------------------------------- what each tile does when pressed */
  const waterNow = useRef(0);
  const answer = useCallback(
    (k: Kind, quiet = false) => {
      if (quiet) {
        setDip(k);
        later("dip", 170, () => setDip(null));
      } else blip([{ f: 190, to: 130, d: 0.03, g: 0.05, type: "triangle" }]);
      if (k === "rhythm") {
        sim.current.boost = 1;
        if (!quiet) blip([{ f: 520, to: 980, d: 0.06, g: 0.025, at: 0.03 }]);
      } else if (k === "water") {
        const i = (waterNow.current = (waterNow.current + 1) % WATER.length);
        setWater((w) => ({ ...w, pct: 0, ms: 380 }));
        later("water", 430, () => {
          setWater({ i, pct: WATER[i], ms: 950 });
          if (!quiet) blip([0, 1, 2, 3].map((n) => ({ f: 700 + n * 140, d: 0.03, g: 0.022, at: n * 0.09 })));
        });
      } else if (k === "noise") {
        setBurst(true);
        setNoise({ v: 61, ms: 260 });
        later("burst", 520, () => setBurst(false));
        later("noise", 1300, () => setNoise({ v: 42, ms: 1400 }));
        if (!quiet) blip([{ f: 1400, to: 600, d: 0.05, g: 0.022, type: "square", at: 0.02 }]);
      } else if (k === "move") {
        sim.current.kick = 1;
        if (!quiet) blip([{ f: 880, to: 440, d: 0.06, g: 0.025, at: 0.03 }]);
      } else if (k === "streak") {
        setStreak((s) => ({ n: 6, wave: s.wave + 1 }));
        later("streak", 2200, () => setStreak((s) => ({ ...s, n: 5 }))); // DEMO: the extra day goes back by itself
        if (!quiet) blip([0, 1, 2, 3, 4, 5].map((n) => ({ f: 900 + n * 120, d: 0.02, g: 0.02, at: n * 0.06 })));
      }
    },
    [blip, later],
  );

  /* Edit: tap two tiles of the same size and they change places. */
  const pick = useCallback(
    (k: Kind) => {
      if (!picked || picked === k || TALL(picked) !== TALL(k)) {
        setPicked(picked === k ? null : k);
        blip([{ f: 660, d: 0.03, g: 0.03 }]);
        return;
      }
      setOrder((o) => o.map((x) => (x === picked ? k : x === k ? picked : x)));
      setPicked(null);
      blip([{ f: 440, to: 660, d: 0.05, g: 0.03 }, { f: 880, d: 0.04, g: 0.025, at: 0.07 }]);
    },
    [picked, blip],
  );
  const press = (k: Kind) => (edit ? pick(k) : answer(k));

  const startEdit = useCallback(
    (quiet = false) => {
      setOrder((o) => (kept.current = o));
      setEdit(true);
      setPicked(null);
      if (!quiet) blip([{ f: 520, d: 0.03, g: 0.03 }, { f: 780, d: 0.03, g: 0.025, at: 0.05 }]);
    },
    [blip],
  );
  const refresh = useCallback(
    (quiet = false) => {
      setOrder((o) => {
        o.forEach((k, i) => later(`all${i}`, i * 120, () => answer(k, true)));
        return o;
      });
      if (!quiet) blip([{ f: 660, d: 0.04, g: 0.03 }, { f: 990, d: 0.05, g: 0.03, at: 0.07 }]);
    },
    [answer, blip, later],
  );
  const tick = useCallback(
    (quiet = false) => {
      if (!edit) return refresh(quiet);
      setEdit(false);
      setPicked(null);
      if (!quiet) blip([{ f: 660, d: 0.04, g: 0.03 }, { f: 990, d: 0.05, g: 0.03, at: 0.07 }]);
    },
    [edit, refresh, blip],
  );
  const cross = useCallback(() => {
    blip([{ f: 420, to: 260, d: 0.05, g: 0.03 }]);
    if (edit) {
      setOrder(kept.current);
      setEdit(false);
      setPicked(null);
      return;
    }
    setAway(true);
    later("away", 900, () => setAway(false)); // DEMO: the board comes back by itself
  }, [edit, blip, later]);

  /* ---------------------------------------------------------- the slider */
  const goalTile = useRef<HTMLDivElement>(null);
  const setGoalTo = useCallback(
    (next: number, quiet = false) => {
      const v = Math.max(GOAL_MIN, Math.min(GOAL_MAX, Math.round(next / 5) * 5));
      setGoal((g) => {
        if (g !== v && !quiet) blip([{ f: 900 + ((v - GOAL_MIN) / (GOAL_MAX - GOAL_MIN)) * 900, d: 0.016, g: 0.022 }]);
        return v;
      });
    },
    [blip],
  );
  const dragGoal = (e: RPointerEvent<HTMLDivElement>) => {
    const el = goalTile.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const k = (e.clientX - r.left) / r.width; // the track runs from 12 to 170 of 182
    setGoalTo(GOAL_MIN + Math.max(0, Math.min(1, (k * 182 - 12) / 158)) * (GOAL_MAX - GOAL_MIN));
  };
  const goalKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (edit) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        pick("goal");
      }
      return;
    }
    const d = e.key === "ArrowRight" || e.key === "ArrowUp" ? 5 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -5 : 0;
    if (d) setGoalTo(goal + d);
    else if (e.key === "Home") setGoalTo(GOAL_MIN);
    else if (e.key === "End") setGoalTo(GOAL_MAX);
    else return;
    e.preventDefault();
  };

  /* ---------------------------------------------------------- alive when nobody is there */
  useEffect(() => {
    if (!live || calm) return;
    let n = 0;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      const s = n++ % 8;
      if (s === 0) answer("rhythm", true);
      else if (s === 1) answer("water", true);
      else if (s === 2) answer("noise", true);
      else if (s === 3) answer("move", true);
      else if (s === 4) {
        setDip("goal");
        later("dip", 170, () => setDip(null));
        setGoal((g) => (g === 45 ? 75 : g === 75 ? 30 : 45));
      } else if (s === 5) answer("streak", true);
      else if (s === 6) {
        startEdit(true);
        later("swap", 1100, () => setOrder((o) => [o[3], o[1], o[2], o[0], o[4], o[5]]));
      } else {
        setEdit(false);
        setPicked(null);
      }
    };
    const first = setTimeout(play, 1300);
    const id = setInterval(play, 2600);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, [live, calm, answer, startEdit, later]);

  const waterShown = useCount(water.pct, calm ? 0 : water.ms);
  const waterPart = Math.max(0, Math.min(100, waterShown)) / 100;
  const noiseShown = useCount(noise.v, calm ? 0 : noise.ms);
  const gk = (goal - GOAL_MIN) / (GOAL_MAX - GOAL_MIN);
  const litres = ((WATER[water.i] / 100) * 2.4).toFixed(1);
  const place = (k: Kind): CSSProperties => {
    const [x, y] = SLOT[order.indexOf(k)];
    return { transform: `translate3d(${x}px, ${y}px, 0)` };
  };
  const tileProps = (k: Kind) => ({
    className: `tnc-tile tnc-${k}`,
    style: place(k),
    "data-dip": dip === k,
    "data-picked": picked === k,
  });
  return (
    <div
      ref={root}
      className="tnc-root"
      data-live={live}
      data-edit={edit}
      data-away={away}
      style={{ "--tnc-r": `${radius}px`, "--tnc-pace": speed } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="tnc-head">
        <h1>{title}</h1>
        <p>
          <i aria-hidden />
          Band synced 9:38
        </p>
      </header>

      <div className="tnc-grid">
        {/* ---- Rhythm (wave-tile in the library) ---- */}
        <button type="button" {...tileProps("rhythm")} aria-label="Rhythm, breath and pulse. Run it again"
          onClick={() => press("rhythm")}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse") return;
            const r = e.currentTarget.getBoundingClientRect(); // with a mouse, the marker goes where the pointer is
            sim.current.markTo = Math.max(0.12, Math.min(0.96, (((e.clientX - r.left) / r.width) * 182 - 12) / WW));
          }}
          onPointerLeave={() => (sim.current.markTo = MARK)}
        >
          <span className="tnc-in">
            <Ground n={3} />
            <span className="tnc-label">
              <b>Rhythm</b>
              <span>Breath and pulse</span>
            </span>
            <span className="tnc-num" ref={rhythmNum}>
              {Math.round(71 - waveA(WW * MARK, 0.9))}
            </span>
            <span className="tnc-wave" aria-hidden>
              <svg className="tnc-wave-fade" viewBox={`0 0 ${WW} 56`} width={WW} height="56">
                <path className="tnc-wave-line" d={`M0 ${WMID}H${WW}`} />
                <path className="tnc-wave-b" ref={pathB} d={tracePath(waveB, 0.9)} />
                <path className="tnc-wave-a" ref={pathA} d={tracePath(waveA, 0.9)} />
              </svg>
              <svg viewBox={`0 0 ${WW} 56`} width={WW} height="56">
                <g ref={marker} transform={`translate(${WW * MARK} ${(WMID + waveA(WW * MARK, 0.9) - 3).toFixed(2)})`}>
                  <path className="tnc-wave-mark" d="M-4.5 -7.5h9L0 0Z" />
                </g>
              </svg>
            </span>
            <span className="tnc-word" ref={rhythmWord}>
              In step
            </span>
          </span>
        </button>

        {/* ---- Water (ring-tile in the library) ---- */}
        <button type="button" {...tileProps("water")} aria-label={`Water, ${WATER[water.i]} percent of 2.4 litres. Read it again`} onClick={() => press("water")}>
          <span className="tnc-in">
            <Ground n={3} />
            <span className="tnc-label">
              <b>Water</b>
              <span>Of 2.4 litres</span>
            </span>
            <svg className="tnc-ring" viewBox="0 0 182 218" width="182" height="218" aria-hidden>
              <circle className="tnc-ring-track" cx="91" cy="116" r="44" />
              <circle className="tnc-ring-arc" cx="91" cy="116" r="44" transform="rotate(-90 91 116)" strokeDasharray={RING_C} opacity={waterShown < 0.6 ? 0 : 1} strokeDashoffset={(RING_C * (1 - waterPart)).toFixed(2)} />
              {/* the bead sits at twelve o'clock and the group turns it to the end of the arc */}
              <g transform={`rotate(${(waterPart * 360).toFixed(2)} 91 116)`}>
                <circle className="tnc-bead-halo" cx="91" cy="72" r="9" />
                <circle className="tnc-bead-glow" cx="91" cy="72" r="5.5" />
                <circle className="tnc-bead" cx="91" cy="72" r="3" />
              </g>
            </svg>
            <span className="tnc-num tnc-num-ring">
              {Math.round(waterShown)}
              <sup>%</sup>
            </span>
            <span className="tnc-word">{litres} L in</span>
          </span>
        </button>

        {/* ---- Noise ---- */}
        <button type="button" {...tileProps("noise")} aria-label="Noise around you, 42 decibels. Listen again" onClick={() => press("noise")}>
          <span className="tnc-in">
            <Ground n={2} />
            <span className="tnc-label">
              <b>Noise</b>
              <span>Around you</span>
            </span>
            <span className="tnc-num">
              {Math.round(noiseShown)}
              <sub>dB</sub>
            </span>
            <span className="tnc-bars" data-burst={burst} aria-hidden>
              {BARS.map((b, i) => (
                <i key={i} data-warm={b.warm} style={{ height: b.h, animationDuration: `${b.d}s`, animationDelay: `${b.delay}s` }} />
              ))}
            </span>
            <span className="tnc-word">{noiseShown > 50 ? "Lively" : "Quiet"}</span>
          </span>
        </button>

        {/* ---- Movement (bubble-plot in the library) ---- */}
        <button type="button" {...tileProps("move")} aria-label="Movement by the hour. Shake it" onClick={() => press("move")}>
          <span className="tnc-in">
            <Ground n={2} />
            <span className="tnc-label">
              <b>Movement</b>
              <span>By the hour</span>
            </span>
            <span className="tnc-cross" aria-hidden />
            <span className="tnc-plot" aria-hidden>
              {HOMES.map(([x, y, r], i) => (
                <i
                  key={i}
                  ref={(el) => {
                    dots.current[i] = el;
                  }}
                  style={{ width: r * 2, height: r * 2, transform: `translate3d(${x - r}px, ${y - r}px, 0)`, opacity: r < 3 ? 0.55 : 1 }}
                />
              ))}
            </span>
            <span className="tnc-word tnc-ends">
              <span>Early</span>
              <span>Late</span>
            </span>
          </span>
        </button>

        {/* ---- Move goal (glow-slider in the library) ---- */}
        <div
          ref={goalTile}
          {...tileProps("goal")}
          style={{ ...place("goal"), "--tnc-v": gk } as CSSProperties}
          role="slider"
          tabIndex={0}
          aria-label="Move goal, minutes a day"
          aria-valuemin={GOAL_MIN}
          aria-valuemax={GOAL_MAX}
          aria-valuenow={goal}
          aria-valuetext={`${goal} minutes`}
          data-held={held}
          onKeyDown={goalKey}
          onPointerDown={(e) => {
            if (edit) return pick("goal");
            e.currentTarget.setPointerCapture(e.pointerId);
            setHeld(true);
            dragGoal(e);
          }}
          onPointerMove={(e) => held && dragGoal(e)}
          onPointerUp={() => setHeld(false)}
          onPointerCancel={() => setHeld(false)}
        >
          <span className="tnc-in">
            <Ground n={3} />
            <span className="tnc-label">
              <b>Move goal</b>
              <span>Minutes a day</span>
            </span>
            <span className="tnc-val">{goal}</span>
            <span className="tnc-track" aria-hidden>
              <span className="tnc-fill" />
              <svg className="tnc-thumb" viewBox="0 0 12 9" width="12" height="9">
                <path d="M6 .6 11.2 8.4H.8Z" />
              </svg>
            </span>
          </span>
        </div>

        {/* ---- Streak ---- */}
        <button type="button" {...tileProps("streak")} aria-label={`Streak, ${streak.n} days on goal`} onClick={() => press("streak")}>
          <span className="tnc-in">
            <Ground n={3} />
            <span className="tnc-label">
              <b>Streak</b>
              <span>Days on goal</span>
            </span>
            <span className="tnc-val">{streak.n}</span>
            <span className="tnc-days" key={streak.wave} data-wave={streak.wave > 0} aria-hidden>
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <i key={i} data-on={i < streak.n} style={{ animationDelay: `${i * 70}ms` }} />
              ))}
            </span>
          </span>
        </button>
      </div>

      <div className="tnc-pages" aria-hidden>
        <i />
        <i />
      </div>
      <div className="tnc-bar">
        <button type="button" className="tnc-round" aria-label={edit ? "Cancel, put the tiles back" : "Close"} onClick={cross}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M7 7l10 10M17 7 7 17" />
          </svg>
        </button>
        <button type="button" className="tnc-chip" aria-pressed={edit} onClick={() => (edit ? tick() : startEdit())}>
          <span data-on={!edit}>Edit</span>
          <span data-on={edit}>Tap two to swap</span>
        </button>
        <button type="button" className="tnc-round tnc-ok" aria-label={edit ? "Keep this order" : "Refresh every reading"} onClick={() => tick()}>
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
            <path d="M6.5 12.5l3.8 3.8 7.4-8.2" />
          </svg>
        </button>
      </div>

      <span className="tnc-home" aria-hidden />
    </div>
  );
}

/* A tile's colour: the flat ground is on the wrapper, the lobes are the <i>s, the grain lies on top. */
function Ground({ n }: { n: number }) {
  return (
    <span className="tnc-bg" aria-hidden>
      {Array.from({ length: n }, (_, i) => (
        <i key={i} />
      ))}
      <span className="tnc-grain" />
    </span>
  );
}

function StatusBar() {
  return (
    <div className="tnc-status" aria-hidden>
      <span className="tnc-clock">9:41</span>
      <span className="tnc-sys">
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
          <rect x="2" y="2" width="20" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.700-1.400-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&display=swap');

.tnc-root {
  --tnc-r: 22px; --tnc-pace: 1;
  --tnc-spring: cubic-bezier(.3,1.4,.5,1); --tnc-out: cubic-bezier(.2,.8,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; background: #000; color: #fff;
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
/* the fine dot grid of the ground */
.tnc-root::before { content: ""; position: absolute; inset: 0; pointer-events: none;
  background-image: radial-gradient(circle, rgba(255,255,255,.17) .7px, transparent 1.15px); background-size: 8px 8px; background-position: 2px 2px; }
:where(.tnc-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.tnc-root button:focus-visible, .tnc-root [role="slider"]:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.tnc-root h1, .tnc-root p { margin: 0; }
.tnc-root[data-live="false"] * { animation-play-state: paused !important; }

.tnc-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.tnc-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.tnc-sys { display: flex; gap: 6px; align-items: center; }
.tnc-sys svg { fill: currentColor; display: block; }
.tnc-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; }

.tnc-head { position: absolute; left: 20px; right: 18px; top: 58px; height: 44px; display: flex; align-items: center; justify-content: space-between; z-index: 2; }
.tnc-head h1 { font-size: 34px; font-weight: 700; letter-spacing: -.028em; line-height: 1; }
.tnc-head p { display: flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,.52); letter-spacing: -.003em; padding-top: 6px; }
.tnc-head p i { width: 6px; height: 6px; border-radius: 50%; background: #b6f24a; box-shadow: 0 0 0 3px rgba(182,242,74,.18); animation: tnc-sync calc(2.6s / var(--tnc-pace)) ease-in-out infinite; }
@keyframes tnc-sync { 50% { box-shadow: 0 0 0 6px rgba(182,242,74,0); } }

/* ---- tiles: every one is placed by a transform, so a swap is just a slide ---- */
.tnc-grid { position: absolute; inset: 0; transition: scale 520ms var(--tnc-spring), opacity 260ms ease; transform-origin: 50% 46%; }
.tnc-root[data-away="true"] .tnc-grid { scale: .9; opacity: 0; transition: scale 300ms var(--tnc-out), opacity 220ms ease; }
.tnc-tile { position: absolute; left: 0; top: 0; display: block; width: 182px; height: 218px; border-radius: var(--tnc-r); color: #fff; cursor: pointer; touch-action: manipulation;
  transition: transform 560ms var(--tnc-spring); }
.tnc-goal, .tnc-streak { height: 104px; }
.tnc-goal { touch-action: pan-y; cursor: ew-resize; }
.tnc-in { position: absolute; inset: 0; display: block; border-radius: inherit; overflow: hidden; isolation: isolate; transition: scale 420ms var(--tnc-spring); }
.tnc-in::after { content: ""; position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.16); pointer-events: none; z-index: 3; }
.tnc-tile:active .tnc-in, .tnc-tile[data-dip="true"] .tnc-in { scale: .955; transition-duration: 100ms; }
.tnc-root[data-edit="true"] .tnc-in { animation: tnc-jig .26s ease-in-out infinite alternate; }
.tnc-root[data-edit="true"] .tnc-tile:nth-child(even) .tnc-in { animation-delay: -.13s; animation-duration: .29s; }
@keyframes tnc-jig { from { rotate: -.85deg; } to { rotate: .95deg; } }
.tnc-tile[data-picked="true"] { z-index: 2; }
.tnc-tile[data-picked="true"] .tnc-in { scale: 1.035; box-shadow: 0 0 0 2px #fff, 0 18px 40px -12px rgba(0,0,0,.8); }

/* the living colour: a flat ground and soft lobes that drift, each on its own clock */
.tnc-bg { position: absolute; inset: 0; z-index: -1; }
.tnc-bg i { position: absolute; border-radius: 50%; will-change: transform; animation: tnc-drift-a calc(9s / var(--tnc-pace)) ease-in-out infinite alternate; }
.tnc-bg i:nth-child(2) { animation-name: tnc-drift-b; animation-duration: calc(11s / var(--tnc-pace)); }
.tnc-bg i:nth-child(3) { animation-name: tnc-drift-c; animation-duration: calc(13s / var(--tnc-pace)); }
@keyframes tnc-drift-a { from { transform: translate3d(-10px, 6px, 0) scale(1); } to { transform: translate3d(14px, -10px, 0) scale(1.12); } }
@keyframes tnc-drift-b { from { transform: translate3d(8px, -8px, 0) scale(1.08); } to { transform: translate3d(-12px, 12px, 0) scale(.94); } }
@keyframes tnc-drift-c { from { transform: translate3d(0, 10px, 0) scale(.96); } to { transform: translate3d(6px, -14px, 0) scale(1.1); } }
.tnc-grain { position: absolute; inset: 0; opacity: .34; mix-blend-mode: overlay; pointer-events: none;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1.1 -.1'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>"); }

/* lime to amber: a bright green column between two warm sides */
.tnc-rhythm .tnc-bg { background: linear-gradient(180deg, #7a3a12 0%, #c8541a 46%, #e98a1c 100%); }
.tnc-rhythm .tnc-bg i:nth-child(1) { left: 10px; top: -30px; width: 170px; height: 300px; background: radial-gradient(closest-side, #b7f03a 0 22%, rgba(140,220,50,.75) 52%, transparent 100%); }
.tnc-rhythm .tnc-bg i:nth-child(2) { left: 30px; top: 96px; width: 150px; height: 190px; background: radial-gradient(closest-side, #e6f76a 0 12%, rgba(214,240,80,.5) 50%, transparent 100%); }
.tnc-rhythm .tnc-bg i:nth-child(3) { left: -70px; top: -110px; width: 320px; height: 200px; background: radial-gradient(closest-side, rgba(52,36,6,.82) 0 40%, transparent 100%); }
/* teal to cyan */
.tnc-water .tnc-bg { background: linear-gradient(200deg, #18a7a0 0%, #0c6f78 100%); }
.tnc-water .tnc-bg i:nth-child(1) { left: 40px; top: -70px; width: 230px; height: 230px; background: radial-gradient(closest-side, #7df3e6 0 18%, rgba(70,214,214,.6) 55%, transparent 100%); }
.tnc-water .tnc-bg i:nth-child(2) { left: -90px; top: 90px; width: 240px; height: 240px; background: radial-gradient(closest-side, #06454f 0 30%, rgba(6,69,79,.6) 62%, transparent 100%); }
.tnc-water .tnc-bg i:nth-child(3) { left: 60px; top: 110px; width: 190px; height: 170px; background: radial-gradient(closest-side, rgba(40,190,230,.7) 0 20%, transparent 100%); }
/* magenta to plum: hot edges, a dark heart */
.tnc-noise .tnc-bg { background: linear-gradient(180deg, #e0186c 0%, #f02a82 55%, #c81466 100%); }
.tnc-noise .tnc-bg i:nth-child(1) { left: -9px; top: 24px; width: 200px; height: 210px; background: radial-gradient(closest-side, #2a0620 0 34%, rgba(64,10,48,.72) 62%, transparent 100%); animation-name: tnc-beat; animation-duration: calc(4.6s / var(--tnc-pace)); }
.tnc-noise .tnc-bg i:nth-child(2) { left: -60px; top: -120px; width: 300px; height: 200px; background: radial-gradient(closest-side, rgba(255,92,150,.8) 0 30%, transparent 100%); }
@keyframes tnc-beat { from { transform: scale(.9); } to { transform: scale(1.14) translate3d(0, 4px, 0); } }
/* deep navy with a glow at its heart */
.tnc-move .tnc-bg { background: linear-gradient(180deg, #071226 0%, #030812 100%); }
.tnc-move .tnc-bg i:nth-child(1) { left: -4px; top: 20px; width: 200px; height: 200px; background: radial-gradient(closest-side, rgba(28,96,214,.62) 0 18%, rgba(18,58,150,.36) 56%, transparent 100%); animation-name: tnc-beat; animation-duration: calc(6s / var(--tnc-pace)); }
.tnc-move .tnc-bg i:nth-child(2) { left: 70px; top: 120px; width: 170px; height: 150px; background: radial-gradient(closest-side, rgba(20,150,170,.3) 0 20%, transparent 100%); }
/* dusk rose: cool mauve that heats up with the goal */
.tnc-goal { --tnc-v: .36; --tnc-hot: #c2452a; }
.tnc-goal .tnc-bg { background: color-mix(in srgb, var(--tnc-hot) calc(var(--tnc-v) * 100%), #5d5674); transition: background-color 500ms ease; }
.tnc-goal .tnc-bg i:nth-child(1) { left: -80px; top: -20px; width: 220px; height: 170px; background: radial-gradient(closest-side, color-mix(in srgb, color-mix(in srgb, var(--tnc-hot) 45%, #ffa25e) calc(var(--tnc-v) * 100%), #c9799a) 0 22%, transparent 100%); translate: calc(var(--tnc-v) * 150px) 0; transition: translate 600ms var(--tnc-out); }
.tnc-goal .tnc-bg i:nth-child(2) { left: 80px; top: -60px; width: 190px; height: 170px; background: radial-gradient(closest-side, rgba(70,62,96,.9) 0 30%, transparent 100%); }
.tnc-goal .tnc-bg i:nth-child(3) { left: -40px; top: 44px; width: 260px; height: 130px; background: radial-gradient(closest-side, color-mix(in srgb, color-mix(in srgb, var(--tnc-hot) 18%, #ffdc94) calc(var(--tnc-v) * 80%), rgba(226,160,178,.9)) 0 6%, transparent 100%); opacity: .55; }
.tnc-goal[data-held="true"] .tnc-bg i:nth-child(1) { transition-duration: 120ms; }
/* ember to indigo */
.tnc-streak .tnc-bg { background: linear-gradient(90deg, #d8431a 0%, #a33a3c 46%, #2b2f8c 100%); }
.tnc-streak .tnc-bg i:nth-child(1) { left: -70px; top: -50px; width: 200px; height: 200px; background: radial-gradient(closest-side, #ff6a1f 0 26%, rgba(255,106,31,.5) 60%, transparent 100%); }
.tnc-streak .tnc-bg i:nth-child(2) { left: 76px; top: -34px; width: 150px; height: 150px; background: radial-gradient(closest-side, #2f3fd6 0 24%, rgba(47,63,214,.55) 58%, transparent 100%); }
.tnc-streak .tnc-bg i:nth-child(3) { left: 30px; top: 40px; width: 150px; height: 110px; background: radial-gradient(closest-side, rgba(24,14,40,.6) 0 20%, transparent 100%); }

/* ---- what is written on a tile ---- */
.tnc-label { position: absolute; left: 13px; top: 12px; display: grid; font-size: 13.5px; line-height: 1.16; letter-spacing: -.008em; }
.tnc-label b { font-weight: 600; }
.tnc-label span { font-weight: 500; color: rgba(255,255,255,.56); }
.tnc-num { position: absolute; left: 0; right: 0; top: 62px; text-align: center; font-size: 46px; font-weight: 300; line-height: 1; letter-spacing: -.03em; font-variant-numeric: tabular-nums; }
.tnc-num sub, .tnc-num sup { position: absolute; font-size: 13px; font-weight: 500; letter-spacing: 0; color: rgba(255,255,255,.7); margin-left: 3px; vertical-align: baseline; }
.tnc-num sub { bottom: 7px; }
.tnc-num sup { top: 4px; }
.tnc-word { position: absolute; left: 13px; bottom: 12px; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.6); letter-spacing: -.003em; }
.tnc-val { position: absolute; right: 13px; top: 9px; font-size: 26px; font-weight: 300; letter-spacing: -.02em; line-height: 1.1; font-variant-numeric: tabular-nums; }

/* the wave */
.tnc-wave { position: absolute; left: 12px; top: 118px; width: 158px; height: 56px; }
.tnc-wave svg { position: absolute; inset: 0; display: block; overflow: visible; }
.tnc-wave-fade { -webkit-mask: linear-gradient(90deg, transparent, #000 22%); mask: linear-gradient(90deg, transparent, #000 22%); }
.tnc-wave path { fill: none; stroke-linecap: round; stroke-linejoin: round; }
.tnc-wave-line { stroke: rgba(255,255,255,.7); stroke-width: 1; }
.tnc-wave-a { stroke: #fbffd6; stroke-width: 1.4; }
.tnc-wave-b { stroke: color-mix(in srgb, #fbffd6 60%, transparent); stroke-width: 1; }
.tnc-wave .tnc-wave-mark { fill: #fff; stroke: none; }

/* the ring */
.tnc-ring { position: absolute; inset: 0; }
.tnc-ring-track { fill: none; stroke: rgba(255,255,255,.3); stroke-width: 1; }
.tnc-ring-arc { fill: none; stroke: #fff; stroke-width: 2.25; stroke-linecap: round; }
.tnc-bead { fill: #e9f78a; }
.tnc-bead-glow { fill: #e9f78a; opacity: .3; }
.tnc-bead-halo { fill: #e9f78a; opacity: .14; transform-box: fill-box; transform-origin: center; animation: tnc-breathe calc(2.4s / var(--tnc-pace)) ease-in-out infinite alternate; }
@keyframes tnc-breathe { from { transform: scale(.72); opacity: .2; } to { transform: scale(1.18); opacity: .08; } }
.tnc-num-ring { top: 97px; font-size: 38px; }

/* the waveform */
.tnc-bars { position: absolute; left: 0; right: 0; top: 122px; height: 56px; display: flex; align-items: center; justify-content: center; gap: 3.5px; transition: scale 620ms var(--tnc-spring); }
.tnc-bars[data-burst="true"] { scale: 1 1.75; transition-duration: 140ms; }
.tnc-bars i { width: 1.5px; border-radius: 1px; background: rgba(255,255,255,.5); animation: tnc-bar .7s ease-in-out infinite alternate; }
.tnc-bars i[data-warm="true"] { background: #ffc46b; }
@keyframes tnc-bar { from { transform: scaleY(.38); } to { transform: scaleY(1); } }

/* the scatter */
.tnc-cross { position: absolute; left: 16px; right: 16px; top: 62px; bottom: 44px;
  background: linear-gradient(rgba(255,255,255,.2), rgba(255,255,255,.2)) 50% 50% / 100% 1px no-repeat, linear-gradient(rgba(255,255,255,.2), rgba(255,255,255,.2)) 50% 50% / 1px 100% no-repeat; }
.tnc-cross::before { content: ""; position: absolute; inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,.34) .8px, transparent 1.2px) 50% 50% / 15px 15px; -webkit-mask: radial-gradient(closest-side, #000 20%, transparent 100%); mask: radial-gradient(closest-side, #000 20%, transparent 100%); opacity: .5; }
.tnc-plot { position: absolute; inset: 0; }
.tnc-plot { --tnc-dot: #3fa8ff; }
.tnc-plot i { position: absolute; left: 0; top: 0; border-radius: 50%; background: radial-gradient(circle at 36% 30%, color-mix(in srgb, var(--tnc-dot) 45%, #fff) 0 12%, var(--tnc-dot) 55%, color-mix(in srgb, var(--tnc-dot) 76%, #001a70) 100%); box-shadow: 0 0 10px color-mix(in srgb, var(--tnc-dot) 50%, transparent); will-change: transform; }
.tnc-ends { right: 13px; display: flex; justify-content: space-between; }

/* the slider */
.tnc-track { position: absolute; left: 12px; right: 12px; top: 70px; height: 3px; border-radius: 2px; background: rgba(255,255,255,.22); }
.tnc-fill { position: absolute; left: 0; top: 0; bottom: 0; width: calc(var(--tnc-v) * 100%); border-radius: 2px; background: linear-gradient(90deg, rgba(255,255,255,0), #ffe2c4 70%, #fff); transition: width 600ms var(--tnc-out); }
.tnc-thumb { position: absolute; left: calc(var(--tnc-v) * 100%); top: 7px; margin-left: -6px; fill: #fff; filter: drop-shadow(0 2px 6px rgba(0,0,0,.35)); transition: left 600ms var(--tnc-out), scale 300ms var(--tnc-spring); transform-origin: 50% 0; }
.tnc-goal[data-held="true"] .tnc-fill, .tnc-goal[data-held="true"] .tnc-thumb { transition-duration: 60ms, 300ms; }
.tnc-goal[data-held="true"] .tnc-thumb { scale: 1.35; }

/* the streak */
.tnc-days { position: absolute; left: 14px; right: 14px; top: 62px; height: 20px; display: flex; align-items: center; justify-content: space-between; }
.tnc-days i { width: 4px; height: 4px; border-radius: 50%; background: rgba(255,255,255,.5); transition: width 420ms var(--tnc-spring), height 420ms var(--tnc-spring), background-color 300ms; }
.tnc-days i[data-on="true"] { width: 8px; height: 8px; background: #fff; }
.tnc-days[data-wave="true"] i { animation: tnc-hop 520ms var(--tnc-spring) both; }
@keyframes tnc-hop { 0% { transform: none; } 35% { transform: translateY(-7px) scale(1.5); } 100% { transform: none; } }

/* ---- the bar ---- */
.tnc-pages { position: absolute; left: 0; right: 0; top: 728px; display: flex; justify-content: center; gap: 5px; }
.tnc-pages i { width: 5px; height: 5px; border-radius: 3px; background: rgba(255,255,255,.34); }
.tnc-pages i:first-child { width: 14px; background: #fff; }
.tnc-bar { position: absolute; left: 22px; right: 22px; top: 756px; height: 56px; display: flex; align-items: center; justify-content: space-between; z-index: 2; }
.tnc-round { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: rgba(255,255,255,.07); box-shadow: inset 0 0 0 1px rgba(255,255,255,.2), inset 0 1px 0 rgba(255,255,255,.14); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); transition: scale 380ms var(--tnc-spring), background-color 200ms; }
.tnc-round:active { scale: .9; transition-duration: 90ms; background: rgba(255,255,255,.14); }
.tnc-round svg { fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; display: block; }
.tnc-ok { background: #fff; box-shadow: none; }
.tnc-ok:active { background: #e9e9e9; }
.tnc-ok svg { stroke: #0a0a0a; stroke-width: 2.2; }
.tnc-root[data-edit="true"] .tnc-ok { animation: tnc-ready 1.2s ease-in-out infinite; }
@keyframes tnc-ready { 50% { box-shadow: 0 0 0 7px rgba(255,255,255,.16); } }
.tnc-chip { position: relative; display: grid; place-items: center; height: 32px; padding: 0 15px; border-radius: 16px; background: #1b1b1d; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); font-size: 12.5px; font-weight: 600; letter-spacing: -.003em; color: rgba(255,255,255,.86); white-space: nowrap; transition: scale 380ms var(--tnc-spring), background-color 200ms; }
.tnc-chip:active { scale: .94; transition-duration: 90ms; }
.tnc-chip[aria-pressed="true"] { background: #2a2a2d; color: #fff; }
/* both labels sit in one cell; the one that is off takes no width, so the chip grows to the other */
.tnc-chip span { grid-area: 1 / 1; display: block; overflow: hidden; max-width: 0; opacity: 0; transition: max-width 420ms var(--tnc-out), opacity 180ms ease; }
.tnc-chip span[data-on="true"] { max-width: 120px; opacity: 1; transition: max-width 420ms var(--tnc-out), opacity 260ms ease 120ms; }

@media (prefers-reduced-motion: reduce) {
  .tnc-bg i, .tnc-bars i, .tnc-bead-halo, .tnc-head p i, .tnc-root[data-edit="true"] .tnc-in, .tnc-root[data-edit="true"] .tnc-ok, .tnc-days[data-wave="true"] i { animation: none !important; }
  .tnc-tile, .tnc-in, .tnc-grid, .tnc-fill, .tnc-thumb, .tnc-bars, .tnc-chip span, .tnc-goal .tnc-bg i { transition-duration: 1ms !important; }
}
`;
