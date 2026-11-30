"use client";
// Construct Design · almanac. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=almanac

/**
 * ALMANAC · iPhone app screen (Travel)
 *
 * The day outside, at a glance. Five tall cards lie over each other on a
 * black, dotted ground; each one is a single saturated colour with a dark
 * pool in the middle, a bold name in its corner and ONE drawing:
 *
 *   Air       the temperature, set in round dots (a 6×9 matrix: rings when
 *             off, filled when lit). When it changes, the dots relight in a
 *             wave from the top left
 *   Moon      a photograph of the moon rising out of the card's lower edge,
 *             with a soft shadow on its limb
 *   Tide      three thin loops that twist slowly through each other, and a
 *             bead that runs along the first
 *   Daylight  an arc of ticks from sunrise to sunset; a lit wedge marks now
 *             and the ticks next to it grow. It sweeps in from sunrise
 *   Wind      the blue card at the bottom; streaks blow through it, and it
 *             holds the bar
 *
 * Tap a card: it opens (its drawing rises, a line of detail comes in) and the
 * others tuck to make room, on a spring. Tap it again and the stack settles.
 *
 * The bar: two round glass buttons, and between them a yellow pill whose dot
 * grid breathes. Press and hold the pill: it widens and the dots become a
 * live level meter; let go and it settles.
 *
 * Left alone, the screen plays itself (silently): a card opens, the stack
 * settles, the pill listens for a moment. It stops for six seconds whenever
 * someone touches it.
 *
 * One file, React only; Inter Tight from Google Fonts; one picture (the moon).
 *
 *   <Almanac />
 *   <Almanac accent="#ffffff" unit="f" />
 *
 * Props
 *   accent  the pill, the loops and the lit ticks        "#eaf20c"
 *   unit    "c" or "f" for the temperatures              "c"
 *   moon    the photograph (a disc that fills a square)  "/design/apps/almanac/moon.webp"
 *   sound   a soft knock when a card opens, two notes
 *           when the pill starts to listen               true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab through the cards and the bar; Enter or Space opens a card;
 * hold Space or Enter on the pill to make it listen. Reduced motion: the
 * drawings hold still, cards change place at once, nothing plays by itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  accent?: string;
  unit?: "c" | "f";
  moon?: string;
  sound?: boolean;
};

/* ------------------------------------------------------------------ data */
const AIR = [17, 18, 17, 16]; // the reading drifts through these, in °C
const HOURS: { at: string; c: number }[] = [
  { at: "Now", c: 17 },
  { at: "15", c: 18 },
  { at: "16", c: 18 },
  { at: "17", c: 16 },
  { at: "18", c: 14 },
  { at: "19", c: 12 },
];
const SUNRISE = 6 * 60 + 52; // minutes after midnight
const SUNSET = 19 * 60 + 48;
const NOW = 14 * 60 + 26;
const TICKS = 61;
const NOW_AT = ((NOW - SUNRISE) / (SUNSET - SUNRISE)) * (TICKS - 1);
const WIND = 14; // km/h

const clock = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(Math.round(m) % 60).padStart(2, "0")}`;
const left = (m: number) => {
  const d = Math.max(0, SUNSET - Math.round(m));
  return `${Math.floor(d / 60)} h ${String(d % 60).padStart(2, "0")} min of light left`;
};

/* -------------------------------------------------------------- the stack
   Where each card's top edge sits. The four upper cards share the room above
   Wind; an open card takes OPEN px of it and the rest split what is left.
   Wind opens by rising. */
const TOP = 108;
const SCREEN = 852;
const WIND_H = 148;
const WIND_RISE = 112;
const OPEN = 262;
function tops(open: number | null): number[] {
  const wind = SCREEN - WIND_H - (open === 4 ? WIND_RISE : 0);
  const room = wind - TOP;
  const out: number[] = [];
  let y = TOP;
  for (let i = 0; i < 4; i++) {
    out.push(y);
    y += open === null || open === 4 ? room / 4 : i === open ? OPEN : (room - OPEN) / 3;
  }
  out.push(wind);
  return out;
}

/* ------------------------------------------------------------------ sound
   Tiny synthesized sounds. Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has touched the page. */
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

/* ------------------------------------------------------------- dot digits
   (dot-digits in the library) Every glyph is a 6×9 grid of round dots; a dot
   that is off is a faint ring, a dot that is on is filled. Changing the text
   only flips data-on, and each dot waits a little longer the further it is
   from the top left, so a new number arrives as a wave. */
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
};
function Dots({ text }: { text: string }) {
  return (
    <span className="alm-dots" aria-hidden>
      {text.split("").map((ch, g) => {
        const rows = FONT[ch] ?? FONT["0"];
        return (
          <span key={g} className="alm-glyph" style={{ "--alm-cols": rows[0].length } as CSSProperties}>
            {rows.map((row, r) => row.split("").map((bit, c) => <i key={`${r}-${c}`} data-on={bit === "#"} style={{ transitionDelay: `${g * 80 + (r + c) * 22}ms` }} />))}
          </span>
        );
      })}
    </span>
  );
}

/* --------------------------------------------------------------- the tide
   A loop is an ellipse whose height turns over (so it seems to rotate in
   depth) plus a second wave twice as fast, which gives it the twist. */
function loop(t: number, j: number, at?: number): string | [number, number] {
  const cx = 188.5;
  const cy = 150;
  const a = 136 - j * 18;
  const b = 54 + j * 8;
  const c = 20 - j * 4;
  const ph = t * (0.5 + j * 0.16) + j * 2.1;
  const point = (th: number): [number, number] => [
    cx + a * Math.cos(th + 0.35 * Math.sin(ph * 0.7)),
    cy + b * Math.sin(th) * Math.cos(ph * 0.5 + j) + c * Math.sin(2 * th + ph),
  ];
  if (at !== undefined) return point(at);
  let d = "";
  for (let i = 0; i < 72; i++) {
    const [x, y] = point((i / 72) * Math.PI * 2);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d}Z`;
}

/* --------------------------------------------------------------- the dial
   (tick-dial in the library) Each tick knows two numbers: --k, how close it
   is to the lit wedge (0 to 1), and --p, whether the wedge has passed it. */
const tickK = (i: number, at: number) => {
  const k = Math.max(0, 1 - Math.abs(i - at) / 3.4);
  return k * k * (3 - 2 * k);
};
function paintDial(el: HTMLElement, at: number) {
  const list = el.children;
  for (let i = 0; i < list.length; i++) {
    const s = (list[i] as HTMLElement).style;
    s.setProperty("--alm-k", tickK(i, at).toFixed(3));
    s.setProperty("--alm-p", i <= at ? "1" : "0");
  }
}

/* --------------------------------------------------------------- the pill
   (voice-pill in the library) A grid of dots on a small canvas. Idle, a ring
   of light breathes out from the middle. Listening (level 1), every column
   becomes a bar that grows from the middle row. */
function paintPill(cv: HTMLCanvasElement, w: number, h: number, t: number, level: number) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = Math.round(w * dpr);
  const H = Math.round(h * dpr);
  if (cv.width !== W || cv.height !== H) {
    cv.width = W;
    cv.height = H;
  }
  const g = cv.getContext("2d");
  if (!g) return;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.fillStyle = "#1b1c00";
  const P = 6;
  const rows = 5;
  const cols = Math.max(5, Math.floor((w - 32) / P) | 1);
  const x0 = (w - (cols - 1) * P) / 2;
  const y0 = (h - (rows - 1) * P) / 2;
  for (let c = 0; c < cols; c++) {
    const u = c / (cols - 1);
    const env = Math.pow(Math.sin(Math.PI * u), 0.6);
    const lv = env * (0.3 + 0.7 * Math.abs(Math.sin(t * 7.1 + c * 1.7) * Math.sin(t * 3.3 + c * 0.6) + 0.35 * Math.sin(t * 12.7 + c * 2.9)));
    const reach = lv * 2.7;
    for (let r = 0; r < rows; r++) {
      const off = Math.abs(r - 2);
      const d = Math.hypot((c - (cols - 1) / 2) * 0.8, off * 1.25);
      const idle = (0.16 + 0.5 * (0.5 + 0.5 * Math.sin(d * 0.95 - t * 2.4))) * (0.35 + 0.65 * env);
      const on = off <= reach ? 1 : Math.max(0, 1 - (off - reach));
      const a = idle + (0.12 + 0.84 * on - idle) * level;
      g.globalAlpha = a;
      g.beginPath();
      g.arc(x0 + c * P, y0 + r * P, 1.45 + 0.5 * level * on, 0, 6.2832);
      g.fill();
    }
  }
}

const CARDS = ["Air", "Moon", "Tide", "Daylight", "Wind"] as const;
const PILL_W = 122;
const PILL_WIDE = 206;
const PILL_H = 46;

export default function Almanac({ accent = "#eaf20c", unit = "c", moon = "/design/apps/almanac/moon.webp", sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false); // prefers-reduced-motion
  const [open, setOpen] = useState<number | null>(null);
  const [air, setAir] = useState(0);
  const [listening, setListening] = useState(false);
  const touched = useRef(-1e9);

  const tide = useRef<(SVGPathElement | null)[]>([]);
  const bead = useRef<SVGCircleElement>(null);
  const dial = useRef<HTMLSpanElement>(null);
  const dialTime = useRef<HTMLSpanElement>(null);
  const dialLeft = useRef<HTMLSpanElement>(null);
  const pill = useRef<HTMLButtonElement>(null);
  const pillCv = useRef<HTMLCanvasElement>(null);
  /* what the animation loop reads: where the wedge is and where it is going, the pill's width and level */
  const anim = useRef({ at: NOW_AT, from: NOW_AT, t0: -1, w: PILL_W, v: 0, level: 0, listening: false });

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

  /* the wedge sweeps in from sunrise */
  const sweep = useCallback(() => {
    anim.current.from = 0;
    anim.current.t0 = -1;
    anim.current.at = 0;
  }, []);

  const choose = useCallback(
    (i: number | null, quiet = false) => {
      setOpen(i);
      if (i === 3) sweep();
      if (!quiet) blip(i === null ? [{ f: 190, to: 130, d: 0.05, g: 0.04, type: "triangle" }] : [{ f: 150, to: 110, d: 0.04, g: 0.05, type: "triangle" }, { f: 760 + i * 90, d: 0.03, g: 0.025, at: 0.04 }]);
    },
    [blip, sweep],
  );
  const listen = useCallback(
    (on: boolean, quiet = false) => {
      if (anim.current.listening === on) return;
      anim.current.listening = on;
      setListening(on);
      if (!quiet) blip(on ? [{ f: 660, d: 0.04, g: 0.035 }, { f: 990, d: 0.05, g: 0.03, at: 0.06 }] : [{ f: 990, to: 620, d: 0.05, g: 0.03 }]);
    },
    [blip],
  );

  /* ---------------------------------------------------------- one loop draws what moves */
  useEffect(() => {
    if (!live) return;
    const cv = pillCv.current;
    const draw = (t: number, dt: number) => {
      const a = anim.current;
      /* the tide: three paths and a bead */
      for (let j = 0; j < 3; j++) tide.current[j]?.setAttribute("d", loop(t, j) as string);
      const [bx, by] = loop(t, 0, t * 0.45) as [number, number];
      bead.current?.setAttribute("cx", bx.toFixed(1));
      bead.current?.setAttribute("cy", by.toFixed(1));
      /* the dial: ease from where the sweep started to now, then let the wedge breathe */
      if (dial.current) {
        if (a.t0 < 0) a.t0 = t;
        const k = Math.max(0, Math.min(1, (t - a.t0) / 1.5));
        const e = 1 - Math.pow(1 - k, 3);
        a.at = a.from + (NOW_AT - a.from) * e + (k >= 1 ? Math.sin(t * 1.3) * 0.45 : 0);
        paintDial(dial.current, a.at);
        const m = SUNRISE + (Math.min(NOW_AT, a.from + (NOW_AT - a.from) * e) / (TICKS - 1)) * (SUNSET - SUNRISE);
        const text = clock(m);
        if (dialTime.current && dialTime.current.textContent !== text) dialTime.current.textContent = text;
        const rest = left(m);
        if (dialLeft.current && dialLeft.current.textContent !== rest) dialLeft.current.textContent = rest;
      }
      /* the pill: a spring on its width, and the level follows the press */
      const target = a.listening ? PILL_WIDE : PILL_W;
      a.v += ((target - a.w) * 190 - a.v * 17) * dt;
      a.w += a.v * dt;
      a.level += ((a.listening ? 1 : 0) - a.level) * Math.min(1, dt * 9);
      if (pill.current) pill.current.style.width = `${a.w.toFixed(2)}px`;
      if (cv) paintPill(cv, a.w, PILL_H, t, a.level);
    };
    if (calm) return;
    let raf = 0;
    let last = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now / 1000, dt);
    };
    last = performance.now();
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [live, calm]);

  /* reduced motion: no loop; draw the pill and the dial once, in the state they are in */
  useEffect(() => {
    if (!calm) return;
    const cv = pillCv.current;
    const a = anim.current;
    a.w = a.listening ? PILL_WIDE : PILL_W;
    a.level = a.listening ? 1 : 0;
    a.at = NOW_AT;
    if (dial.current) paintDial(dial.current, NOW_AT);
    if (dialTime.current) dialTime.current.textContent = clock(NOW);
    if (dialLeft.current) dialLeft.current.textContent = left(NOW);
    if (pill.current) pill.current.style.width = `${a.w}px`;
    if (cv) paintPill(cv, a.w, PILL_H, 0.6, a.level);
  }, [calm, listening, open]);

  /* ---------------------------------------------------------- alive when nobody is there */
  useEffect(() => {
    if (!live || calm) return;
    const id = setInterval(() => setAir((n) => (n + 1) % AIR.length), 4200);
    return () => clearInterval(id);
  }, [live, calm]);
  useEffect(() => {
    if (!live || calm) return;
    const steps: (number | null | "pill")[] = [1, null, 3, null, "pill", 2, null, 0, null, 4, null];
    let n = 0;
    let off: ReturnType<typeof setTimeout> | undefined;
    const play = () => {
      if (performance.now() - touched.current < 6000) return;
      const s = steps[n++ % steps.length];
      if (s === "pill") {
        listen(true, true);
        off = setTimeout(() => listen(false, true), 1700);
      } else choose(s, true);
    };
    const first = setTimeout(play, 1600);
    const id = setInterval(play, 2500);
    return () => {
      clearTimeout(first);
      clearTimeout(off);
      clearInterval(id);
    };
  }, [live, calm, choose, listen]);

  const y = tops(open);
  const deg = (c: number) => (unit === "f" ? Math.round((c * 9) / 5 + 32) : c);
  const temp = deg(AIR[air]);
  const speed = unit === "f" ? Math.round(WIND / 1.609) : WIND;
  const SUB = [
    `Feels like ${deg(15)}°`,
    "Waxing gibbous, 82% lit",
    "High at 16:42, 3.1 m",
    "Clear until sunset",
    "South-west, gusts 22",
  ];

  return (
    <div
      ref={root}
      className="alm-root"
      data-live={live}
      style={{ "--alm-accent": accent } as CSSProperties}
      onPointerDownCapture={() => (touched.current = performance.now())}
      onKeyDownCapture={() => (touched.current = performance.now())}
    >
      <style>{css}</style>
      <StatusBar />

      <header className="alm-head">
        <h1>Outside</h1>
        <button type="button" className="alm-fold" aria-label={open === null ? "Open the first card" : "Fold the cards"} data-open={open !== null} onClick={() => choose(open === null ? 0 : null)}>
          <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden>
            <path d="M6 9.5l6 6 6-6" />
          </svg>
        </button>
      </header>

      {/* ---- the stack (fold-stack in the library) ---- */}
      <div className="alm-stack">
        {CARDS.map((name, i) => (
          <button
            key={name}
            type="button"
            className={`alm-card alm-c-${name.toLowerCase()}`}
            data-open={open === i}
            aria-expanded={open === i}
            aria-label={`${name}. ${SUB[i]}`}
            style={{ transform: `translate3d(0, ${y[i].toFixed(1)}px, 0)`, zIndex: i + 1 }}
            onClick={() => choose(open === i ? null : i)}
          >
            <span className="alm-name">{name}</span>
            <span className="alm-sub">{SUB[i]}</span>
            <svg className="alm-chev" viewBox="0 0 24 24" width="22" height="22" aria-hidden>
              <path d="M7 10l5 5 5-5" />
            </svg>

            {i === 0 && (
              <>
                <span className="alm-temp">
                  <Dots text={`${temp}°`} />
                </span>
                <span className="alm-hours" aria-hidden>
                  {HOURS.map((h) => (
                    <span key={h.at}>
                      <b>{deg(h.c)}°</b>
                      <i>{h.at}</i>
                    </span>
                  ))}
                </span>
              </>
            )}

            {i === 1 && (
              <span className="alm-moon" aria-hidden>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={moon} alt="" width={236} height={236} draggable={false} />
                <span className="alm-shade" />
              </span>
            )}

            {i === 2 && (
              <svg className="alm-tide" viewBox="0 0 377 262" width="377" height="262" aria-hidden>
                <g className="alm-loops">
                  {[2, 1, 0].map((j) => (
                    <path
                      key={j}
                      ref={(el) => {
                        tide.current[j] = el;
                      }}
                      data-j={j}
                      d={loop(0.6, j) as string}
                    />
                  ))}
                  <circle ref={bead} r="4.5" cx={(loop(0.6, 0, 0.27) as [number, number])[0].toFixed(1)} cy={(loop(0.6, 0, 0.27) as [number, number])[1].toFixed(1)} />
                </g>
                <g className="alm-marks">
                  <path d="M24 226h329" />
                  <text x="24" y="246">Low 10:31, 0.6 m</text>
                  <text x="353" y="246" textAnchor="end">High 16:42, 3.1 m</text>
                </g>
              </svg>
            )}

            {i === 3 && (
              <span className="alm-dialbox" aria-hidden>
                <span ref={dial} className="alm-dial">
                  {Array.from({ length: TICKS }, (_, n) => (
                    <i key={n} style={{ "--alm-a": `${(-100 + (200 * n) / (TICKS - 1)).toFixed(2)}deg`, "--alm-k": tickK(n, NOW_AT).toFixed(3), "--alm-p": n <= NOW_AT ? 1 : 0 } as CSSProperties} />
                  ))}
                </span>
                <span className="alm-read">
                  <span ref={dialTime} className="alm-time">
                    {clock(NOW)}
                  </span>
                  <span ref={dialLeft} className="alm-left">
                    {left(NOW)}
                  </span>
                </span>
                <span className="alm-ends">
                  <span>{clock(SUNRISE)}</span>
                  <span>{clock(SUNSET)}</span>
                </span>
              </span>
            )}

            {i === 4 && (
              <>
                <span className="alm-gusts" aria-hidden>
                  <b />
                  <b />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className="alm-speed" aria-hidden>
                  <Dots text={String(speed)} />
                  <span>{unit === "f" ? "mph" : "km/h"}</span>
                </span>
              </>
            )}
          </button>
        ))}
        <span className="alm-grain" aria-hidden />
      </div>

      {/* ---- the bar (voice-pill in the library) ---- */}
      <div className="alm-bar">
        <button type="button" className="alm-round" aria-label="Type a question">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
            <rect x="3" y="6.5" width="18" height="11.5" rx="3" />
            <path d="M7 10.4h.01M10.3 10.4h.01M13.7 10.4h.01M17 10.4h.01M7 14.2h.01M17 14.2h.01M10 14.2h4" />
          </svg>
        </button>
        <button
          ref={pill}
          type="button"
          className="alm-pill"
          data-on={listening}
          aria-pressed={listening}
          aria-label={listening ? "Listening. Let go to stop" : "Hold to ask out loud"}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            listen(true);
          }}
          onPointerUp={() => listen(false)}
          onPointerCancel={() => listen(false)}
          onKeyDown={(e) => {
            if ((e.key === " " || e.key === "Enter") && !e.repeat) {
              e.preventDefault();
              listen(true);
            }
          }}
          onKeyUp={(e) => {
            if (e.key === " " || e.key === "Enter") listen(false);
          }}
          onBlur={() => listen(false, true)}
        >
          <canvas ref={pillCv} width={PILL_W * 2} height={PILL_H * 2} aria-hidden />
        </button>
        <button type="button" className="alm-round" aria-label="Point the camera at the sky">
          <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden>
            <rect x="4" y="4" width="16" height="16" rx="5" />
            <circle cx="12" cy="12" r="3.4" />
          </svg>
        </button>
      </div>
      <i className="alm-home" aria-hidden />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="alm-status" aria-hidden>
      <span className="alm-clock">9:41</span>
      <span className="alm-sys">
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
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&display=swap');

.alm-root {
  --alm-accent: #eaf20c;
  --alm-spring: cubic-bezier(.3,1.28,.42,1); --alm-out: cubic-bezier(.2,.8,.2,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: #fff;
  background: #000 radial-gradient(circle, #303034 .8px, transparent 1.25px) 0 0 / 8px 8px;
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif; font-weight: 600;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.alm-root b, .alm-root i { font-style: normal; }
:where(.alm-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; text-align: left; }
.alm-root button:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
.alm-root[data-live="false"] * { animation-play-state: paused !important; }

.alm-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; }
.alm-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.alm-sys { display: flex; gap: 6px; align-items: center; }
.alm-sys svg { fill: currentColor; display: block; }
.alm-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: #fff; z-index: 9; pointer-events: none; }

.alm-head { position: absolute; left: 22px; right: 14px; top: 58px; height: 44px; display: flex; align-items: center; justify-content: space-between; z-index: 2; }
.alm-head h1 { margin: 0; font-size: 35px; font-weight: 700; letter-spacing: -.028em; line-height: 1; }
.alm-fold { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; }
.alm-fold svg, .alm-chev { fill: none; stroke: #fff; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; display: block; transition: transform 520ms var(--alm-spring); }
.alm-fold[data-open="true"] svg { transform: rotate(180deg); }
.alm-fold:active { transform: scale(.9); }

/* ---- the stack ---- */
.alm-stack { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.alm-card {
  --alm-c: #e0185c; --alm-pool: rgba(10,3,6,.9);
  position: absolute; left: 8px; top: 0; width: 377px; height: 340px; border-radius: 30px; overflow: hidden; display: block; pointer-events: auto;
  background:
    radial-gradient(78% 170px at 50% 190px, var(--alm-pool) 0%, color-mix(in srgb, var(--alm-pool) 62%, transparent) 46%, transparent 100%),
    linear-gradient(180deg, color-mix(in srgb, var(--alm-c) 88%, #fff) 0%, var(--alm-c) 26%, color-mix(in srgb, var(--alm-c) 72%, #000) 100%);
  box-shadow: 0 -16px 34px -10px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.28), inset 0 0 0 1px rgba(255,255,255,.06);
  transition: transform 640ms var(--alm-spring);
  will-change: transform;
}
.alm-c-air { --alm-c: #e0185c; --alm-pool: rgba(22,2,10,.92); }
.alm-c-moon { --alm-c: #16868a; --alm-pool: rgba(4,12,14,.94); }
.alm-c-tide { --alm-c: #ff5a1f; --alm-pool: rgba(26,6,0,.9); }
.alm-c-daylight { --alm-c: #7c1450; --alm-pool: rgba(12,2,10,.92); }
.alm-card.alm-c-wind { --alm-c: #1740ff; --alm-pool: rgba(2,6,40,.86); height: 300px;
  background:
    radial-gradient(90% 150px at 50% 150px, var(--alm-pool) 0%, color-mix(in srgb, var(--alm-pool) 55%, transparent) 50%, transparent 100%),
    linear-gradient(180deg, color-mix(in srgb, var(--alm-c) 84%, #fff) 0%, var(--alm-c) 30%, color-mix(in srgb, var(--alm-c) 80%, #000) 100%); }
.alm-name { position: absolute; left: 24px; top: 19px; font-size: 26px; font-weight: 700; letter-spacing: -.022em; line-height: 1.1; z-index: 2; }
.alm-sub { position: absolute; left: 24px; top: 52px; font-size: 14px; font-weight: 500; letter-spacing: -.003em; color: rgba(255,255,255,.72); z-index: 2; opacity: 0; transform: translateY(-6px); transition: opacity 180ms ease, transform 420ms var(--alm-out); white-space: nowrap; }
.alm-card[data-open="true"] .alm-sub { opacity: 1; transform: none; transition: opacity 320ms ease 120ms, transform 520ms var(--alm-spring) 80ms; }
.alm-chev { position: absolute; right: 22px; top: 23px; opacity: .78; z-index: 2; }
.alm-card[data-open="true"] .alm-chev { transform: rotate(180deg); }
.alm-grain { position: absolute; inset: 100px 8px 0; z-index: 8; opacity: .34; mix-blend-mode: overlay; pointer-events: none; border-radius: 30px 30px 0 0;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0'/></filter><rect width='180' height='180' filter='url(%23n)'/></svg>"); }

/* ---- dot digits ---- */
.alm-dots { --alm-pitch: 7.6px; --alm-dot: 5.4px; display: inline-flex; align-items: flex-start; gap: calc(var(--alm-pitch) * 1.5); }
.alm-glyph { display: grid; grid-template-columns: repeat(var(--alm-cols), var(--alm-pitch)); grid-auto-rows: var(--alm-pitch); place-items: center; }
.alm-glyph i { display: block; width: var(--alm-dot); height: var(--alm-dot); border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(255,255,255,.2); background: rgba(255,255,255,0); transform: scale(.66); opacity: .42;
  transition: transform 420ms var(--alm-spring), background-color 220ms ease, box-shadow 220ms ease, opacity 220ms ease; }
.alm-glyph i[data-on="true"] { background: #fff; box-shadow: inset 0 0 0 1px #fff, 0 0 7px rgba(255,255,255,.35); transform: scale(1); opacity: 1; }
.alm-temp { position: absolute; left: 0; right: 0; top: 68px; display: flex; justify-content: center; padding-left: 22px; transition: transform 640ms var(--alm-spring); }
.alm-card[data-open="true"] .alm-temp { transform: translateY(14px); }
.alm-hours { position: absolute; left: 22px; right: 22px; top: 176px; display: grid; grid-template-columns: repeat(6, 1fr); opacity: 0; transform: translateY(14px); transition: opacity 160ms ease, transform 400ms var(--alm-out); }
.alm-card[data-open="true"] .alm-hours { opacity: 1; transform: none; transition: opacity 320ms ease 140ms, transform 560ms var(--alm-spring) 100ms; }
.alm-hours > span { display: grid; justify-items: center; gap: 5px; padding: 11px 0 10px; border-radius: 16px; }
.alm-hours > span:first-child { background: rgba(255,255,255,.12); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
.alm-hours b { font-size: 19px; font-weight: 600; letter-spacing: -.01em; font-variant-numeric: tabular-nums; padding-left: 5px; }
.alm-hours i { font-style: normal; font-size: 12.5px; font-weight: 500; color: rgba(255,255,255,.62); font-variant-numeric: tabular-nums; }

/* ---- the moon ---- */
.alm-moon { position: absolute; left: 70.5px; top: 84px; width: 236px; height: 236px; border-radius: 50%; overflow: hidden; box-shadow: 0 0 70px rgba(214,236,236,.2); transition: transform 760ms var(--alm-spring); animation: alm-rise 9s ease-in-out infinite alternate; }
.alm-moon img { display: block; width: 100%; height: 100%; object-fit: cover; }
.alm-shade { position: absolute; inset: -2px; border-radius: 50%; background: radial-gradient(circle at 74% 42%, transparent 52%, rgba(3,8,10,.5) 68%, rgba(3,8,10,.93) 86%); animation: alm-phase 11s ease-in-out infinite alternate; }
.alm-card[data-open="true"] .alm-moon { transform: translateY(-4px) scale(1.02); }
@keyframes alm-rise { from { translate: 0 3px; } to { translate: 0 -5px; } }
@keyframes alm-phase { from { transform: translateX(-3%); } to { transform: translateX(5%); } }

/* ---- the tide ---- */
.alm-tide { position: absolute; left: 0; top: 0; display: block; overflow: visible; }
.alm-tide path { fill: none; stroke-width: 1.5; stroke-linejoin: round; stroke: var(--alm-accent); }
.alm-tide path[data-j="1"] { stroke: #fff; opacity: .55; stroke-width: 1.2; }
.alm-tide path[data-j="2"] { stroke: #ffd9a8; opacity: .5; stroke-width: 1.2; }
.alm-loops { transition: transform 700ms var(--alm-spring); }
.alm-card[data-open="true"] .alm-loops { transform: translateY(14px); }
.alm-tide .alm-marks { opacity: 0; transition: opacity 200ms ease; }
.alm-card[data-open="true"] .alm-marks { opacity: 1; transition: opacity 360ms ease 160ms; }
.alm-tide .alm-marks path { stroke: rgba(255,255,255,.28); stroke-width: 1; stroke-dasharray: 1 5; stroke-linecap: round; opacity: 1; }
.alm-tide text { fill: rgba(255,255,255,.74); font-size: 12.5px; font-weight: 500; font-variant-numeric: tabular-nums; }
.alm-tide circle { fill: var(--alm-accent); filter: drop-shadow(0 0 6px var(--alm-accent)); }

/* ---- the dial ---- */
.alm-dialbox { position: absolute; left: 0; right: 0; top: 78px; height: 170px; }
.alm-dial { position: absolute; left: 50%; top: 0; width: 0; height: 128px; }
.alm-dial i { --alm-k: 0; --alm-p: 0; position: absolute; left: -1.25px; top: 0; width: 2.5px; height: calc(11px + 17px * var(--alm-k)); border-radius: 2px;
  background: var(--alm-accent); opacity: calc(.24 + .3 * var(--alm-p) + .6 * var(--alm-k));
  transform-origin: 50% 128px; transform: rotate(var(--alm-a)); }
.alm-read { position: absolute; left: 0; right: 0; top: 60px; display: grid; justify-items: center; gap: 3px; opacity: 0; transform: translateY(12px) scale(.96); transition: opacity 160ms ease, transform 400ms var(--alm-out); }
.alm-card[data-open="true"] .alm-read { opacity: 1; transform: none; transition: opacity 320ms ease 140ms, transform 560ms var(--alm-spring) 100ms; }
.alm-ends { position: absolute; left: 50%; top: 160px; width: 250px; transform: translateX(-50%); display: flex; justify-content: space-between; font-size: 12px; font-weight: 500; color: rgba(255,255,255,.5); font-variant-numeric: tabular-nums; opacity: 0; transition: opacity 160ms ease; }
.alm-ends span { width: 0; display: flex; justify-content: center; white-space: nowrap; }
.alm-card[data-open="true"] .alm-ends { opacity: 1; transition: opacity 320ms ease 200ms; }
.alm-time { font-size: 44px; font-weight: 700; letter-spacing: -.03em; line-height: 1; font-variant-numeric: tabular-nums; }
.alm-left { font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.66); font-variant-numeric: tabular-nums; }

/* ---- wind ---- */
.alm-gusts { position: absolute; inset: 0; overflow: hidden; border-radius: inherit; }
.alm-gusts b { position: absolute; top: -20%; left: -60%; width: 46%; height: 140%; transform: skewX(-24deg); background: linear-gradient(90deg, transparent, rgba(190,210,255,.2) 45%, rgba(255,255,255,.07) 70%, transparent); animation: alm-sheen 5.2s cubic-bezier(.4,0,.5,1) infinite; }
.alm-gusts b + b { width: 22%; animation-duration: 3.9s; animation-delay: -2.4s; background: linear-gradient(90deg, transparent, rgba(170,200,255,.2), transparent); }
@keyframes alm-sheen { from { transform: translateX(0) skewX(-24deg); } to { transform: translateX(380%) skewX(-24deg); } }
.alm-gusts i { position: absolute; left: -45%; width: 42%; height: 1.5px; border-radius: 2px; background: linear-gradient(90deg, transparent, rgba(255,255,255,.75) 70%, transparent); animation: alm-blow 2.8s linear infinite; visibility: hidden; }
.alm-card[data-open="true"] .alm-gusts i { visibility: visible; }
.alm-gusts i:nth-of-type(1) { top: 150px; width: 30%; animation-duration: 2.3s; animation-delay: -.4s; opacity: .5; }
.alm-gusts i:nth-of-type(2) { top: 159px; width: 24%; animation-duration: 3.1s; animation-delay: -1.9s; opacity: .4; }
.alm-gusts i:nth-of-type(3) { top: 167px; width: 46%; animation-duration: 2.6s; animation-delay: -1.1s; opacity: .55; }
.alm-gusts i:nth-of-type(4) { top: 246px; width: 34%; animation-duration: 3.3s; animation-delay: -2.2s; opacity: .45; }
@keyframes alm-blow { to { transform: translateX(380%); } }
.alm-speed { position: absolute; left: 0; right: 0; top: 72px; display: flex; justify-content: center; align-items: flex-end; gap: 12px; opacity: 0; transform: translateY(26px); transition: opacity 140ms ease, transform 380ms var(--alm-out); }
.alm-speed > span:last-child { font-size: 17px; font-weight: 600; color: rgba(255,255,255,.75); padding-bottom: 1px; letter-spacing: -.01em; }
.alm-card[data-open="true"] .alm-speed { opacity: 1; transform: none; transition: opacity 320ms ease 160ms, transform 600ms var(--alm-spring) 120ms; }

/* ---- the bar ---- */
.alm-bar { position: absolute; left: 24px; right: 24px; bottom: 28px; height: 56px; z-index: 7; display: flex; align-items: center; justify-content: space-between; pointer-events: none; }
.alm-bar > button { pointer-events: auto; }
.alm-round { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; flex: none;
  background: linear-gradient(160deg, rgba(255,255,255,.26), rgba(255,255,255,.1) 60%, rgba(255,255,255,.16));
  -webkit-backdrop-filter: blur(14px) saturate(1.5); backdrop-filter: blur(14px) saturate(1.5);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.22), inset 0 1px 0 rgba(255,255,255,.4), 0 10px 24px -12px rgba(0,0,30,.7);
  transition: transform 380ms var(--alm-spring); }
.alm-round:active { transform: scale(.9); transition-duration: 90ms; }
.alm-round svg { fill: none; stroke: #fff; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; display: block; }
.alm-round svg circle { fill: #fff; stroke: none; }
.alm-pill { position: absolute; left: 50%; top: 5px; width: 122px; height: 46px; transform: translateX(-50%); border-radius: 23px; overflow: hidden; touch-action: none;
  background: radial-gradient(120% 140% at 50% 0%, color-mix(in srgb, var(--alm-accent) 82%, #fff) 0%, var(--alm-accent) 55%, color-mix(in srgb, var(--alm-accent) 86%, #000) 100%);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -2px 3px rgba(0,0,0,.14), 0 0 26px color-mix(in srgb, var(--alm-accent) 42%, transparent), 0 10px 22px -10px rgba(0,0,20,.7);
  transition: box-shadow 300ms ease; }
.alm-pill[data-on="true"] { box-shadow: inset 0 1px 0 rgba(255,255,255,.55), inset 0 -2px 3px rgba(0,0,0,.14), 0 0 44px color-mix(in srgb, var(--alm-accent) 70%, transparent), 0 10px 22px -10px rgba(0,0,20,.7); }
.alm-pill canvas { position: absolute; left: 0; top: 0; width: 100%; height: 100%; display: block; }
.alm-root .alm-pill:focus-visible { outline-offset: 3px; }

@media (prefers-reduced-motion: reduce) {
  .alm-card, .alm-moon, .alm-loops, .alm-temp, .alm-sub, .alm-hours, .alm-read, .alm-speed, .alm-chev, .alm-fold svg { transition-duration: 1ms !important; transition-delay: 0ms !important; }
  .alm-glyph i { transition-duration: 1ms; transition-delay: 0ms !important; }
  .alm-moon, .alm-shade, .alm-gusts i, .alm-gusts b { animation: none !important; }
  .alm-gusts i { left: 20%; }
  .alm-gusts b { left: 30%; }
}
`;
