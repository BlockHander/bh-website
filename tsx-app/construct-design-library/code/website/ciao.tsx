"use client";
// Construct Design · ciao. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ciao

/**
 * CIAO · website hero (a personal site)
 *
 * The first screen of a designer-founder's own website, made as a surreal
 * photo collage: a tomato-red sky over a hill of hot pink grass, and on it
 * the things that add up to the person. A moon that is a lemon rises behind
 * the hill, a gondola rows across the sky, a moka pot the size of a tower
 * steams on the crest, a 1984 computer smiles in the grass, and a man in blue
 * overalls walks off with a ladder and his dog. A huge condensed headline says
 * "CIAO, I'M ELIA." in three stacked lines; the small type stays dry.
 *
 * Everything drifts on its own at a different speed and parts in depth under
 * the pointer. The objects are the about page: click one and it does its
 * trick (the gondola loops, the moka whistles, the walker jumps), and the
 * three lines of the headline roll over to that part of him: the work, the
 * studio, where he is from, his hours (the lemon turns day into night) and
 * when he is free. The same six chapters sit bottom right as plain buttons.
 *
 * One file, React only. Anton + Geist + Geist Mono from Google Fonts.
 *
 *   <Ciao />
 *   <Ciao name="Elia Marangon" cta="See the work" tour={0} />
 *
 * Props
 *   ground    the pink hill (transparent above the crest)   "/design/websites/ciao/ground.webp"
 *   lemon     the lemon moon (transparent)                  "/design/websites/ciao/lemon.webp"
 *   moka      the moka pot (transparent)                    "/design/websites/ciao/moka.webp"
 *   gondola   the gondola (transparent)                     "/design/websites/ciao/gondola.webp"
 *   computer  the computer (transparent)                    "/design/websites/ciao/computer.webp"
 *   walker    the man, the ladder and the dog (transparent) "/design/websites/ciao/walker.webp"
 *   name      the name in the nav                           "Elia Marangon"
 *   cta       the main button                               "See the work"
 *   sky       the day sky                                   "#f2311d"
 *   start     the chapter shown first (0 ciao, 1 work, 2 studio, 3 venice, 4 hours, 5 booking)   0
 *   tour      seconds per chapter while nobody touches it; 0 = never changes by itself          7
 *   sound     a tiny synthesized note on each click (after a gesture; honours the gallery mute)  true
 *   onCta     called when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px (the root is a size container, so the headline and the cast also fit
 * a short, wide window). Container queries recompose it for a phone. Every
 * object is a real button (Tab, Enter/Space). Paused off screen. Reduced
 * motion: nothing drifts, the tour is off, lines and sky change at once.
 *
 * To make it yours: change CHAPTERS (the copy), swap the six pictures, and if
 * a new object needs another place, edit its --x / --dy / --h in the CSS.
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  ground?: string;
  lemon?: string;
  moka?: string;
  gondola?: string;
  computer?: string;
  walker?: string;
  name?: string;
  cta?: string;
  sky?: string;
  start?: number;
  tour?: number;
  sound?: boolean;
  onCta?: () => void;
};

// The six chapters. Chapter 0 is the hello; 1–5 each belong to one object in the scene.
const CHAPTERS = [
  {
    tag: "Ciao",
    eyebrow: "Designer & founder",
    lines: ["CIAO,", "I’M", "ELIA."],
    text: "I design brands and apps for companies that don’t exist yet, then stay until they do. Born in Venice, working in Milan. 41 launches since 2015.",
    thing: "",
  },
  {
    tag: "Work",
    eyebrow: "The work",
    lines: ["DESIGN", "THAT", "SHIPS."],
    text: "Identity, product and the first hundred screens for early teams. Nine apps featured by the App Store, one bank, and a ferry timetable people actually like.",
    thing: "The computer",
  },
  {
    tag: "Studio",
    eyebrow: "The studio",
    lines: ["I RUN", "A TINY", "STUDIO."],
    text: "Moka is six people above a bakery in Isola. We take four clients a year and say no, nicely, to the rest. Coffee is on at nine.",
    thing: "The moka pot",
  },
  {
    tag: "Venice",
    eyebrow: "Where I’m from",
    lines: ["BORN", "IN A", "LAGOON."],
    text: "I grew up where everything arrives by boat and no wall is straight. It is why my grids are a little off, on purpose.",
    thing: "The gondola",
  },
  {
    tag: "Hours",
    eyebrow: "Office hours",
    lines: ["BEST", "AFTER", "DARK."],
    text: "Most of it gets made between ten and two: one lamp, a lemon soda, no meetings. Write to me then. I answer.",
    thing: "The lemon moon",
  },
  {
    tag: "Booking",
    eyebrow: "Availability",
    lines: ["NOW", "BOOKING", "SPRING."],
    text: "Two project slots open from March 2027. Bring a company, a deadline and a reason. I’ll bring the ladder.",
    thing: "The man with the ladder",
  },
];
const NIGHT = 4; // the chapter that turns the day off

// What each object does when it is picked (Web Animations, so a second click mid-trick never jumps).
const TRICKS: Record<number, { frames: Keyframe[]; ms: number }> = {
  1: { ms: 760, frames: [{ transform: "none" }, { transform: "translateY(-13%) rotate(-6deg)", offset: 0.28 }, { transform: "translateY(0) rotate(4deg)", offset: 0.58 }, { transform: "translateY(-4%) rotate(-1.5deg)", offset: 0.8 }, { transform: "none" }] },
  2: { ms: 820, frames: [{ transform: "none" }, { transform: "scale(1.05,.93)", offset: 0.18 }, { transform: "translateY(-7%) scale(.96,1.05)", offset: 0.45 }, { transform: "scale(1.03,.97)", offset: 0.72 }, { transform: "none" }] },
  3: { ms: 1250, frames: [{ transform: "rotate(0deg)" }, { transform: "translateY(-18%) rotate(-180deg)", offset: 0.5 }, { transform: "rotate(-360deg)" }] },
  4: { ms: 900, frames: [{ transform: "none" }, { transform: "scale(.94) rotate(-10deg)", offset: 0.3 }, { transform: "scale(1.03) rotate(3deg)", offset: 0.65 }, { transform: "none" }] },
  5: { ms: 720, frames: [{ transform: "none" }, { transform: "translateY(-24%)", offset: 0.32 }, { transform: "none", offset: 0.62 }, { transform: "translateY(-7%)", offset: 0.8 }, { transform: "none" }] },
};

// One note per chapter (Hz).
const NOTES = [523, 659, 784, 587, 330, 880];

export default function Ciao({
  ground = "/design/websites/ciao/ground.webp",
  lemon = "/design/websites/ciao/lemon.webp",
  moka = "/design/websites/ciao/moka.webp",
  gondola = "/design/websites/ciao/gondola.webp",
  computer = "/design/websites/ciao/computer.webp",
  walker = "/design/websites/ciao/walker.webp",
  name = "Elia Marangon",
  cta = "See the work",
  sky = "#f2311d",
  start = 0,
  tour = 7,
  sound = true,
  onCta,
}: Props) {
  const first = Math.max(0, Math.min(CHAPTERS.length - 1, Math.round(start)));
  const root = useRef<HTMLDivElement>(null);
  const air = useRef<HTMLCanvasElement>(null);
  const things = useRef<(HTMLElement | null)[]>([]);
  const [ch, setCh] = useState(first);
  const [from, setFrom] = useState<number | null>(null);
  const [puff, setPuff] = useState(0);
  const now = useRef(first);
  const touched = useRef(-1e9); // when the visitor last picked something
  const changed = useRef(0); // when the chapter last changed
  const aim = useRef({ x: 0, y: 0 });
  const ac = useRef<AudioContext | null>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const tourRef = useRef(tour);
  tourRef.current = tour;

  const unlock = () => {
    if (!soundRef.current || typeof window === "undefined") return;
    if (!ac.current) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (C) ac.current = new C();
    }
    if (ac.current && ac.current.state === "suspended") void ac.current.resume();
  };
  // A short plucked note for the chapter; the moka adds a whistle, the lemon steps down into the night.
  const blip = (n: number) => {
    const a = ac.current;
    if (!a || !soundRef.current || document.documentElement.dataset.cdMute === "1") return;
    const at = a.currentTime;
    const note = (f0: number, f1: number, peak: number, len: number, delay = 0, type: OscillatorType = "triangle") => {
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, at + delay);
      g.gain.exponentialRampToValueAtTime(peak, at + delay + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, at + delay + len);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, at + delay);
      o.frequency.exponentialRampToValueAtTime(f1, at + delay + len);
      o.connect(g);
      o.start(at + delay);
      o.stop(at + delay + len + 0.01);
    };
    const f = NOTES[n] ?? 523;
    if (n === NIGHT) {
      note(f * 1.5, f * 1.5, 0.045, 0.06);
      note(f, f, 0.05, 0.06, 0.08);
    } else {
      note(f, f * 1.5, 0.05, 0.055);
      if (n === 2) note(2500, 3100, 0.016, 0.06, 0.07, "sine");
    }
  };

  // Show a chapter. `mine` = the visitor asked (it sounds, and the tour waits); picking the lit object again says ciao.
  const go = (n: number, mine: boolean, toggle = false) => {
    const t = performance.now();
    if (mine) {
      unlock();
      touched.current = t;
    }
    const next = toggle && n === now.current ? 0 : n;
    const el = things.current[n];
    const still = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el && TRICKS[n] && !still && (mine || next === n)) el.animate(TRICKS[n].frames, { duration: TRICKS[n].ms, easing: "cubic-bezier(.3,1.3,.5,1)" });
    if (n === 2 && !still && (mine || next === n)) setPuff((p) => p + 1);
    if (mine) blip(next === 0 && n !== 0 ? 0 : n);
    if (next === now.current) return;
    setFrom(now.current);
    now.current = next;
    changed.current = t;
    setCh(next);
  };

  useEffect(() => {
    const el = root.current;
    const cv = air.current;
    if (!el || !cv) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    let W = 0;
    let H = 0;
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = el.clientWidth;
      H = el.clientHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();

    // Pollen in the air, near and far (seeded here, never in render). At night the same specks are fireflies.
    let seed = 20261118;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const specks = Array.from({ length: 58 }, () => ({ x: rnd(), y: rnd(), z: rnd(), ph: rnd() * 6.28 }));
    let mx = 0;
    let my = 0;
    let raf = 0;
    let tick = 0;
    let visible = true;
    let last = performance.now();
    let night = 0;
    changed.current = last;

    const paint = (time: number, dt: number) => {
      if (!ctx) return;
      ctx.clearRect(0, 0, W, H);
      const k = Math.max(0.5, W / 1440);
      night += ((now.current === NIGHT ? 1 : 0) - night) * (still ? 1 : 0.04);
      for (const s of specks) {
        s.x += ((6 + s.z * s.z * 34) * dt) / 1000 / W;
        s.y -= ((2 + s.z * 7) * dt) / 1000 / H;
        if (s.x > 1.06) s.x = -0.06;
        if (s.y < -0.06) s.y = 1.06;
        const near = s.z > 0.8;
        const r = (0.7 + s.z * s.z * (near ? 7 : 2.6)) * k;
        const x = s.x * W + mx * (4 + s.z * 60) * k + Math.sin(time / 1700 + s.ph) * (3 + s.z * 9);
        const y = s.y * H + my * (2 + s.z * 16) * k + Math.cos(time / 2300 + s.ph) * (2 + s.z * 6);
        const glow = 0.55 + 0.45 * Math.sin(time / 520 + s.ph * 3);
        const alpha = (near ? 0.2 : 0.34 + (1 - s.z) * 0.3) * (1 - night) + night * (near ? 0.3 : 0.75) * glow;
        if (near || night > 0.5) {
          const R = r * (near ? 1.6 : 3.2);
          const g = ctx.createRadialGradient(x, y, 0, x, y, R);
          g.addColorStop(0, `rgba(255,240,150,${alpha.toFixed(3)})`);
          g.addColorStop(1, "rgba(255,240,150,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(x, y, R, 0, 6.2832);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255,246,190,${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, 6.2832);
          ctx.fill();
        }
      }
    };

    const frame = (time: number) => {
      const dt = Math.min(64, time - last);
      last = time;
      // The camera sways a little by itself, so the layers part even when nobody moves the pointer.
      const sway = still ? 0 : 0.55 * Math.sin(time / 2600);
      const lift = still ? 0 : 0.3 * Math.sin(time / 3700 + 1);
      mx += (aim.current.x + sway - mx) * 0.06;
      my += (aim.current.y + lift - my) * 0.06;
      el.style.setProperty("--cia-mx", mx.toFixed(4));
      el.style.setProperty("--cia-my", my.toFixed(4));
      paint(time, dt);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => {
      size();
      if (still) paint(performance.now(), 0);
    });
    ro.observe(el);
    frame(performance.now());
    if (still) {
      // No loop and no tour: repaint the air when the chapter changes (day / night).
      tick = window.setInterval(() => paint(performance.now(), 0), 400);
      return () => {
        window.clearInterval(tick);
        ro.disconnect();
      };
    }

    // The tour: while nobody touches it, the next chapter comes up every `tour` seconds.
    tick = window.setInterval(() => {
      const secs = tourRef.current;
      const t = performance.now();
      if (!visible || document.hidden || !(secs > 0)) return;
      if (t - changed.current < secs * 1000 || t - touched.current < 14000) return;
      go((now.current + 1) % CHAPTERS.length, false);
    }, 500);

    const wake = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      changed.current = last;
      const on = visible && !document.hidden;
      el.toggleAttribute("data-asleep", !on);
      if (on) raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", wake);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(tick);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", wake);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // If `start` changes later (a control panel, a parent), jump there.
  useEffect(() => {
    if (first === now.current) return;
    setFrom(now.current);
    now.current = first;
    changed.current = typeof performance !== "undefined" ? performance.now() : 0;
    setCh(first);
  }, [first]);

  const c = CHAPTERS[ch];
  const num = String(ch + 1).padStart(3, "0");
  const thing = (n: number) => ({
    ref: (el: HTMLElement | null) => {
      things.current[n] = el;
    },
  });
  const pick = (n: number) => ({
    type: "button" as const,
    "aria-pressed": ch === n,
    "aria-label": `${CHAPTERS[n].thing}: ${CHAPTERS[n].tag}`,
    "data-on": ch === n ? "1" : undefined,
    onClick: () => go(n, true, true),
  });

  return (
    <div
      ref={root}
      className="cia-root"
      data-night={ch === NIGHT ? "1" : undefined}
      style={{ "--cia-sky": sky } as CSSProperties}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        aim.current = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
      }}
      onPointerLeave={() => {
        aim.current = { x: 0, y: 0 };
      }}
    >
      <style>{css}</style>
      <div className="cia-stage">
        <header className="cia-nav">
          <a className="cia-brand" href="#" onClick={(e) => e.preventDefault()}>
            <svg viewBox="0 0 20 20" aria-hidden>
              <circle cx="10" cy="10" r="9" fill="#ffe23d" />
              <circle cx="13.2" cy="6.8" r="2.1" fill="#fff8c4" />
            </svg>
            {name}
          </a>
          <nav className="cia-links" aria-label="Main">
            {["Work", "Studio", "Journal", "About"].map((l) => (
              <a key={l} href="#" onClick={(e) => e.preventDefault()}>
                {l}
              </a>
            ))}
          </nav>
          <div className="cia-right">
            <span className="cia-free">
              <i aria-hidden />2 slots, March 2027
            </span>
            <a className="cia-write" href="#" onClick={(e) => e.preventDefault()}>
              Write to me
              <svg viewBox="0 0 12 12" aria-hidden>
                <path d="M3 9l6-6M4.2 3H9v4.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </header>

        <div className="cia-copy">
          <p className="cia-eyebrow">
            <i aria-hidden />
            <span key={ch} className="cia-fade">
              {c.eyebrow}
            </span>
            <em>/ {num}</em>
          </p>
          <h1 className="cia-h">
            <span className="cia-sr">{c.lines.join(" ")}</span>
            {c.lines.map((line, i) => (
              <span className="cia-line" key={i} aria-hidden>
                {from !== null && (
                  <span className="cia-out" key={`o${from}-${ch}`} style={{ animationDelay: `${i * 75}ms` }}>
                    {CHAPTERS[from].lines[i]}
                  </span>
                )}
                <span className="cia-in" key={`i${ch}`} style={{ animationDelay: `${(from === null ? 260 : 0) + i * 75}ms` }}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
        </div>

        <div className="cia-foot">
          <p key={ch} className="cia-text cia-fade">
            {c.text}
          </p>
          <div className="cia-row">
            <button
              type="button"
              className="cia-cta"
              onClick={() => {
                unlock();
                blip(0);
                onCta?.();
              }}
            >
              {cta}
              <span aria-hidden>
                <svg viewBox="0 0 12 12">
                  <path d="M3 9l6-6M4.2 3H9v4.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </button>
            <span className="cia-mail">ciao@eliamarangon.it</span>
          </div>
        </div>

        {/* Far: the sky, the night that comes over it, a few stars. */}
        <div className="cia-sky" aria-hidden />
        <div className="cia-dusk" aria-hidden />
        <div className="cia-stars" aria-hidden />

        {/* The lemon moon, rising behind the hill. */}
        <button {...pick(4)} className="cia-lemon">
          <span className="cia-slide">
            <span className="cia-trick" {...thing(4)}>
              <img src={lemon} alt="" draggable={false} />
            </span>
          </span>
        </button>

        {/* The gondola rows across the sky, in front of the lemon. */}
        <button {...pick(3)} className="cia-gondola">
          <span className="cia-sail">
            <span className="cia-bob">
              <span className="cia-trick" {...thing(3)}>
                <img src={gondola} alt="" draggable={false} />
              </span>
            </span>
          </span>
        </button>

        {/* The hill. */}
        <div className="cia-hill" aria-hidden>
          <img src={ground} alt="" draggable={false} />
          <i />
        </div>

        {/* On the hill, far to near: the moka pot, the walker, the computer. */}
        <i className="cia-cast cia-moka" aria-hidden />
        <i className="cia-cast cia-walker" aria-hidden />
        <i className="cia-cast cia-computer" aria-hidden />
        <button {...pick(2)} className="cia-obj cia-moka">
          <span className="cia-trick" {...thing(2)}>
            <img src={moka} alt="" draggable={false} />
          </span>
          <span className="cia-steam" aria-hidden>
            <i />
            <i />
            <i />
            <i />
          </span>
          {puff > 0 && (
            <span key={puff} className="cia-steam cia-burst" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </span>
          )}
        </button>

        <button {...pick(5)} className="cia-obj cia-walker">
          <span className="cia-wander">
            <span className="cia-step">
              <span className="cia-trick" {...thing(5)}>
                <img src={walker} alt="" draggable={false} />
              </span>
            </span>
          </span>
        </button>

        <button {...pick(1)} className="cia-obj cia-computer">
          <span className="cia-trick" {...thing(1)}>
            <img src={computer} alt="" draggable={false} />
            <span className="cia-face" aria-hidden>
              <i />
              <i />
              <b />
            </span>
          </span>
        </button>

        {/* Near: grass right in front of the lens, pollen (fireflies at night), a shade for the small type, grain. */}
        <div className="cia-near" style={{ backgroundImage: `url("${ground}")` }} aria-hidden />
        <canvas ref={air} className="cia-air" aria-hidden />
        <div className="cia-shade" aria-hidden />
        <div className="cia-grain" aria-hidden />

        {/* The same chapters as plain buttons (and the way in on a phone or a keyboard). */}
        <nav className="cia-index" aria-label="About Elia">
          <span aria-hidden>Click the objects, or</span>
          {CHAPTERS.map((k, n) => (
            <button key={k.tag} type="button" aria-current={ch === n ? "true" : undefined} onClick={() => go(n, true)}>
              {k.tag}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Geist:wght@400;500;600&family=Geist+Mono:wght@400;500&display=swap');

.cia-root {
  --cia-mx: 0; --cia-my: 0;
  --cia-sky: #f2311d; --cia-lemon: #ffe23d; --cia-ink: #1c070f; --cia-deep: #a50d58;
  --cia-mono: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace;
  container-type: size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--cia-sky); color: #fff;
  font-family: "Geist", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased; touch-action: pan-y;
}
.cia-root[data-asleep] * { animation-play-state: paused !important; }
/* The layout numbers live on the stage so the container queries can change them:
   --hz where the top of the hill is, --gw how wide the hill photo is, --gx where its highest point stands.
   Each thing on the hill has --x (where), --dy (how far below the hill top its feet are), --h (how tall), --p (how near: parallax).
   --u is the scene's unit: 1% of the width, or less when the box is short and wide, so the cast always fits under the nav. */
.cia-stage { position: absolute; inset: 0; --u: min(1cqi, 1.6cqb); --hz: 55%; --gw: 116cqi; --gx: 60%; --pad: clamp(18px, 2.9cqi, 44px); }
.cia-stage p, .cia-stage h1 { margin: 0; }
.cia-stage img { display: block; width: 100%; height: 100%; user-select: none; -webkit-user-drag: none; pointer-events: none; }
.cia-stage button { font: inherit; color: inherit; -webkit-tap-highlight-color: transparent; }

/* Sky: one flat saturated colour, a touch deeper at the top, a touch hotter over the hill. */
.cia-sky {
  position: absolute; inset: 0;
  background:
    radial-gradient(60% 46% at 70% var(--hz), rgba(255,196,110,.3), transparent 70%),
    linear-gradient(180deg, rgba(40,0,10,.2) 0%, rgba(40,0,10,0) 46%),
    var(--cia-sky);
}
.cia-dusk {
  position: absolute; inset: 0; opacity: 0; transition: opacity 1.5s cubic-bezier(.4,0,.2,1);
  background:
    radial-gradient(56% 44% at 70% var(--hz), rgba(255,214,70,.3), transparent 70%),
    linear-gradient(180deg, #100208 0%, #2a0514 48%, #5c0a26 100%);
}
.cia-stars {
  position: absolute; inset: 0 0 34% 0; opacity: 0; transition: opacity 1.5s ease;
  transform: translate3d(calc(var(--cia-mx) * -.12cqi), calc(var(--cia-my) * -.05cqi), 0);
  background:
    radial-gradient(1.4px 1.4px at 6% 22%, #fff 50%, transparent 52%), radial-gradient(1px 1px at 13% 61%, #fff 50%, transparent 52%),
    radial-gradient(1.6px 1.6px at 21% 12%, #ffe9a8 50%, transparent 52%), radial-gradient(1px 1px at 29% 44%, #fff 50%, transparent 52%),
    radial-gradient(1.2px 1.2px at 37% 78%, #fff 50%, transparent 52%), radial-gradient(1.8px 1.8px at 44% 18%, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 49% 52%, #ffe9a8 50%, transparent 52%), radial-gradient(1.3px 1.3px at 56% 9%, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 63% 30%, #fff 50%, transparent 52%), radial-gradient(1.5px 1.5px at 88% 14%, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 94% 47%, #ffe9a8 50%, transparent 52%), radial-gradient(1.2px 1.2px at 97% 71%, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 3% 84%, #fff 50%, transparent 52%), radial-gradient(1.4px 1.4px at 33% 26%, #fff 50%, transparent 52%),
    radial-gradient(1px 1px at 72% 5%, #fff 50%, transparent 52%), radial-gradient(1.2px 1.2px at 17% 38%, #fff 50%, transparent 52%);
  animation: cia-twinkle 3.6s ease-in-out infinite alternate;
}
@keyframes cia-twinkle { from { filter: brightness(.7); } to { filter: brightness(1.25); } }
.cia-root[data-night] .cia-dusk, .cia-root[data-night] .cia-stars { opacity: 1; }

/* Things you can pick. */
.cia-lemon, .cia-gondola, .cia-obj { position: absolute; padding: 0; border: 0; background: none; cursor: pointer; outline: none; }
.cia-trick { display: block; width: 100%; height: 100%; transform-origin: 50% 100%; transition: transform .5s cubic-bezier(.3,1.5,.5,1); }
.cia-stage img { transition: filter 1.5s cubic-bezier(.4,0,.2,1); }
.cia-lemon:hover .cia-trick, .cia-gondola:hover .cia-trick, .cia-obj:hover .cia-trick { transform: translateY(-2.5%) scale(1.035); }
.cia-lemon:active .cia-trick, .cia-gondola:active .cia-trick, .cia-obj:active .cia-trick { transform: scale(.97); transition-duration: .12s; }
.cia-lemon:focus-visible, .cia-gondola:focus-visible, .cia-obj:focus-visible { outline: 2px solid #fff; outline-offset: 6px; border-radius: 12px; }
.cia-lemon:focus-visible { border-radius: 50%; outline-offset: -10px; }

.cia-lemon {
  --ld: calc(40 * var(--u)); --lx: 71%; --ly: calc(-9 * var(--u));
  left: var(--lx); top: calc(var(--hz) + var(--ly)); width: var(--ld); aspect-ratio: 1; border-radius: 50%;
  transform: translate(-50%, -50%) translate3d(calc(var(--cia-mx) * .3cqi), calc(var(--cia-my) * .1cqi), 0);
  animation: cia-rise 1.5s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes cia-rise { from { opacity: 0; translate: 0 12cqi; } }
.cia-lemon::before {
  content: ""; position: absolute; inset: -30%; border-radius: 50%; pointer-events: none; opacity: .5; transition: opacity 1.5s ease;
  background: radial-gradient(closest-side, rgba(255,226,61,.5) 61%, rgba(255,226,61,.26) 70%, rgba(255,226,61,.1) 83%, rgba(255,226,61,0));
}
.cia-root[data-night] .cia-lemon::before { opacity: 1; }
.cia-slide { display: block; width: 100%; height: 100%; animation: cia-slide 46s ease-in-out infinite alternate; }
@keyframes cia-slide { from { transform: translate(-1.6cqi, .5cqi) rotate(-3deg); } to { transform: translate(1.6cqi, -.5cqi) rotate(4deg); } }
.cia-lemon .cia-trick { transform-origin: 50% 50%; }
.cia-root[data-night] .cia-lemon img { filter: brightness(1.06) saturate(1.05); }

.cia-gondola {
  --gdw: calc(20 * var(--u)); --gdx: 54%; --gdy: calc(-16 * var(--u));
  left: var(--gdx); top: calc(var(--hz) + var(--gdy)); width: var(--gdw); aspect-ratio: 1.9917;
  transform: translate(-50%, -50%) translate3d(calc(var(--cia-mx) * .75cqi), calc(var(--cia-my) * .26cqi), 0);
  animation: cia-arrive 1.2s .25s cubic-bezier(.2,.9,.3,1) both;
}
@keyframes cia-arrive { from { opacity: 0; translate: -6cqi 0; } }
.cia-sail { display: block; width: 100%; height: 100%; animation: cia-sail 38s ease-in-out infinite alternate; }
@keyframes cia-sail { from { transform: translateX(var(--s0, -3cqi)); } to { transform: translateX(var(--s1, 7cqi)); } }
.cia-bob { display: block; width: 100%; height: 100%; animation: cia-bob 5.4s ease-in-out infinite alternate; }
@keyframes cia-bob { from { transform: translateY(-.5cqi) rotate(-2.2deg); } to { transform: translateY(.6cqi) rotate(1.8deg); } }
.cia-gondola .cia-trick { transform-origin: 50% 60%; }
.cia-gondola img { filter: drop-shadow(0 1.2cqi 1.1cqi rgba(40,0,10,.3)); }
.cia-root[data-night] .cia-gondola img { filter: brightness(.6) drop-shadow(0 1.2cqi 1.1cqi rgba(0,0,0,.4)); }

/* The hill: its highest point (57.5% across the photo) stands on --gx, its top on --hz. */
.cia-hill {
  position: absolute; left: calc(var(--gx) - var(--gw) * .575); top: var(--hz); width: var(--gw); aspect-ratio: 2.3851;
  transform: translate3d(calc(var(--cia-mx) * .8cqi), calc(var(--cia-my) * .2cqi), 0);
  transition: filter 1.5s cubic-bezier(.4,0,.2,1);
}
.cia-hill img { position: absolute; left: 0; top: -.35cqi; height: auto; }
/* Where the box is taller than the photo, the grass melts into a plain floor of its own colour. */
.cia-hill i { position: absolute; left: 0; right: 0; top: 84%; height: 260cqi; background: linear-gradient(to bottom, rgba(165,13,88,0), var(--cia-deep) calc(var(--gw) * .064)); }
.cia-root[data-night] .cia-hill { filter: brightness(.4) saturate(1.25); }

.cia-obj {
  left: var(--x); top: calc(var(--hz) + var(--dy)); height: var(--h); aspect-ratio: var(--ar);
  transform: translate(-50%, -100%) translate3d(calc(var(--cia-mx) * var(--p) * .07cqi), calc(var(--cia-my) * var(--p) * .02cqi), 0);
  animation: cia-pop .9s var(--in, 0s) cubic-bezier(.3,1.35,.5,1) both;
}
@keyframes cia-pop { from { opacity: 0; translate: 0 5cqi; } }
.cia-obj img { filter: drop-shadow(-.3cqi .2cqi .5cqi rgba(80,0,40,.3)); }
.cia-root[data-night] .cia-obj img { filter: brightness(.5) saturate(.9) drop-shadow(-.3cqi .2cqi .5cqi rgba(0,0,0,.3)); }
.cia-obj img { -webkit-mask-image: linear-gradient(to top, transparent 0, #000 2.6%); mask-image: linear-gradient(to top, transparent 0, #000 2.6%); }
/* The light comes from the upper right, so each thing throws a long shadow down the grass to the left
   (multiplied into the grass, so the blades stay visible in it) and a darker one right under its feet. */
.cia-cast {
  --w: calc(var(--h) * var(--ar));
  position: absolute; left: var(--x); top: calc(var(--hz) + var(--dy)); width: calc(var(--w) * var(--sl, 1.9)); height: calc(var(--w) * .25);
  pointer-events: none; mix-blend-mode: multiply; transition: opacity 1.5s ease;
  transform-origin: 88% 42%;
  transform: translate3d(calc(var(--cia-mx) * var(--p) * .07cqi), calc(var(--cia-my) * var(--p) * .02cqi), 0) translate(-88%, -42%) rotate(-5deg);
  background:
    radial-gradient(26% 50% at 80% 46%, rgba(40,0,26,.95), rgba(40,0,26,0)),
    radial-gradient(closest-side, rgba(92,0,58,.96), rgba(92,0,58,.72) 55%, rgba(92,0,58,0));
  filter: blur(.14cqi);
  animation: cia-cast 1s var(--in, 0s) ease both;
}
@keyframes cia-cast { from { opacity: 0; } }
.cia-root[data-night] .cia-cast { opacity: .35; }
.cia-moka { --x: 87.5%; --dy: calc(4.7 * var(--u)); --h: calc(26 * var(--u)); --ar: .6677; --p: 12; --in: .35s; }
.cia-walker { --x: 51%; --dy: calc(1.4 * var(--u)); --h: calc(12.5 * var(--u)); --ar: .4355; --p: 15; --in: .5s; --sl: 2.6; }
.cia-computer { --x: 68%; --dy: calc(16.5 * var(--u)); --h: calc(15 * var(--u)); --ar: .7969; --p: 28; --in: .65s; --sl: 2.1; }

/* The moka steams from under its lid, up into the sky. Picked, it lets off one big puff. */
.cia-steam { position: absolute; left: 41%; top: -4%; width: 26%; aspect-ratio: 1; pointer-events: none; }
.cia-steam i {
  position: absolute; inset: 0; border-radius: 50%; opacity: 0;
  background: radial-gradient(closest-side, rgba(255,255,255,.95), rgba(255,255,255,.55) 50%, rgba(255,255,255,0));
  filter: blur(.2cqi); animation: cia-puff 4.8s linear infinite;
}
.cia-steam i:nth-child(2) { animation-delay: -1.2s; }
.cia-steam i:nth-child(3) { animation-delay: -2.4s; }
.cia-steam i:nth-child(4) { animation-delay: -3.6s; }
@keyframes cia-puff {
  0% { transform: scale(.28); opacity: 0; }
  10% { opacity: 1; }
  55% { opacity: .55; }
  100% { transform: translate(55%, -230%) scale(2); opacity: 0; }
}
.cia-burst i { animation: cia-burst 1.7s cubic-bezier(.2,.7,.3,1) both; }
.cia-burst i:nth-child(2) { animation-delay: .08s; --bx: -70%; --by: -240%; }
.cia-burst i:nth-child(3) { animation-delay: .16s; --bx: 150%; --by: -170%; }
.cia-burst i:nth-child(4) { animation-delay: .24s; --bx: 20%; --by: -300%; }
@keyframes cia-burst {
  0% { transform: scale(.3); opacity: 0; }
  14% { opacity: 1; }
  100% { transform: translate(var(--bx, 70%), var(--by, -210%)) scale(2.8); opacity: 0; }
}

/* The walker bobs as he goes and wanders a little along the crest. */
.cia-wander, .cia-step { display: block; width: 100%; height: 100%; }
.cia-wander { animation: cia-wander 31s ease-in-out infinite alternate; }
.cia-step { transform-origin: 50% 100%; animation: cia-step .62s ease-in-out infinite alternate; }
@keyframes cia-step { from { transform: translateY(0) rotate(-.7deg); } to { transform: translateY(-2.2%) rotate(.7deg); } }
@keyframes cia-wander { from { transform: translateX(-1.3cqi); } to { transform: translateX(1.5cqi); } }

/* The computer's face, drawn on its lit screen (15.8–83.2% across, 15–55.8% down the cut-out). It blinks; picked, it grins. */
.cia-face { position: absolute; left: 15.8%; top: 15%; width: 67.4%; height: 40.8%; border-radius: 12% / 15%; transition: background 1.5s ease, box-shadow 1.5s ease; }
.cia-face i { position: absolute; top: 30%; width: 9%; height: 17%; background: #23261a; border-radius: 12%; animation: cia-blink 4.8s infinite; }
.cia-face i:nth-child(1) { left: 31%; }
.cia-face i:nth-child(2) { left: 60%; }
.cia-face b { position: absolute; left: 34%; top: 60%; width: 32%; height: 13%; border: solid #23261a; border-width: 0 .26cqi .26cqi; border-radius: 0 0 45% 45%; transition: height .3s cubic-bezier(.3,1.5,.5,1), background .2s; }
.cia-computer[data-on] .cia-face b { height: 22%; background: #23261a; }
@keyframes cia-blink { 0%, 93%, 100% { transform: scaleY(1); } 96% { transform: scaleY(.12); } }
.cia-root[data-night] .cia-face { background: #f3f8c9; box-shadow: 0 0 2.4cqi .5cqi rgba(243,248,180,.55); }

/* Near plane: the same grass, enlarged and out of focus right under the lens. */
.cia-near {
  position: absolute; left: -8%; right: -8%; bottom: -4.5cqi; height: 15cqi; pointer-events: none;
  background-repeat: no-repeat; background-size: 250cqi auto; background-position: 34% 100%;
  filter: blur(.42cqi) brightness(.74) saturate(1.1); transition: filter 1.5s cubic-bezier(.4,0,.2,1);
  -webkit-mask-image: linear-gradient(to top, #000 40%, transparent 96%); mask-image: linear-gradient(to top, #000 40%, transparent 96%);
  transform: translate3d(calc(var(--cia-mx) * 3.4cqi), calc(var(--cia-my) * .7cqi), 0);
}
.cia-root[data-night] .cia-near { filter: blur(.42cqi) brightness(.28) saturate(1.2); }
.cia-air { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.cia-shade {
  position: absolute; inset: 0; pointer-events: none;
  background:
    linear-gradient(to top, rgba(70,0,34,.66) 0%, rgba(70,0,34,.3) 17%, rgba(70,0,34,0) 36%),
    radial-gradient(70% 50% at 0% 100%, rgba(70,0,34,.4), transparent 70%);
}
.cia-grain {
  position: absolute; inset: 0; pointer-events: none; mix-blend-mode: overlay; opacity: .3;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E");
}

/* Nav. */
.cia-nav { position: absolute; z-index: 5; left: 0; right: 0; top: 0; height: 72px; padding: 0 var(--pad); display: flex; align-items: center; justify-content: space-between; }
.cia-nav a { color: #fff; text-decoration: none; }
.cia-brand { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; letter-spacing: -.01em; }
.cia-brand svg { width: 18px; height: 18px; }
.cia-links { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: flex; gap: 34px; font-size: 14px; }
.cia-links a { opacity: .92; transition: opacity .2s; }
.cia-links a:hover { opacity: 1; text-decoration: underline; text-underline-offset: 5px; }
.cia-right { display: flex; align-items: center; gap: 20px; }
.cia-free { display: inline-flex; align-items: center; gap: 8px; font-size: 13.5px; }
.cia-free i { width: 7px; height: 7px; border-radius: 50%; background: var(--cia-lemon); animation: cia-live 2.4s ease-out infinite; }
@keyframes cia-live { 0% { box-shadow: 0 0 0 0 rgba(255,226,61,.7); } 70%, 100% { box-shadow: 0 0 0 8px rgba(255,226,61,0); } }
.cia-write {
  display: inline-flex; align-items: center; gap: 10px; height: 38px; padding: 0 16px 0 18px; border-radius: 999px;
  background: #fff; color: var(--cia-ink) !important; font-size: 14px; font-weight: 500; transition: transform .25s cubic-bezier(.3,1.5,.5,1);
}
.cia-write svg { width: 11px; height: 11px; }
.cia-write:hover { transform: scale(1.04); }
.cia-write:active { transform: scale(.97); }

/* The eyebrow and the headline. */
.cia-copy { position: absolute; z-index: 4; left: var(--pad); top: clamp(84px, min(8.2cqi, 12cqb), 124px); pointer-events: none; transform: translate3d(calc(var(--cia-mx) * -.28cqi), calc(var(--cia-my) * -.1cqi), 0); }
.cia-eyebrow { display: flex; align-items: center; gap: 12px; font-family: var(--cia-mono); font-size: 11.5px; letter-spacing: .17em; text-transform: uppercase; white-space: nowrap; }
.cia-eyebrow i { width: 9px; height: 9px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 3.5px rgba(255,255,255,.28); }
.cia-eyebrow em { font-style: normal; opacity: .66; margin-left: 8px; }
.cia-fade { display: inline-block; animation: cia-fade .5s cubic-bezier(.2,.8,.2,1) both; }
@keyframes cia-fade { from { opacity: 0; transform: translateY(6px); } }
.cia-h {
  margin-top: clamp(10px, 1.1cqi, 18px) !important;
  font-family: "Anton", "Haettenschweiler", "Impact", "Arial Narrow Bold", sans-serif; font-weight: 400;
  font-size: clamp(60px, min(13.2cqi, 20cqb), 240px); line-height: 1; letter-spacing: -.012em; text-transform: uppercase;
  text-shadow: 0 .02em .12em rgba(40,0,10,.14);
}
/* Each line is a window .9em tall (plus room for a comma's tail). The old line rolls up and out as the new one
   rolls in from below, on the same curve, so they never cross. */
.cia-line { display: block; position: relative; overflow: hidden; height: 1.03em; margin-bottom: -.13em; width: 62cqi; margin-left: -.04em; }
.cia-in, .cia-out { display: block; position: absolute; left: .04em; top: -.115em; line-height: 1.12em; white-space: nowrap; will-change: transform; }
.cia-in { animation: cia-in .74s cubic-bezier(.62,.02,.18,1.07) both; }
.cia-out { animation: cia-out .74s cubic-bezier(.62,.02,.18,1.07) both; }
@keyframes cia-in { from { transform: translateY(100%); } to { transform: none; } }
@keyframes cia-out { from { transform: none; } to { transform: translateY(-100%); } }
.cia-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* The small type and the button, bottom left. */
.cia-foot { position: absolute; z-index: 5; left: var(--pad); bottom: clamp(22px, 2.9cqi, 44px); width: min(430px, 34cqi); pointer-events: none; }
.cia-row > * { pointer-events: auto; }
.cia-text { font-size: 16px; line-height: 1.46; letter-spacing: -.005em; text-wrap: pretty; min-height: 4.4em; display: flex !important; align-items: flex-end; }
.cia-row { display: flex; align-items: center; gap: 20px; margin-top: 20px; }
.cia-cta {
  display: inline-flex; align-items: center; gap: 16px; height: 50px; padding: 0 7px 0 22px; border: 0; border-radius: 999px; cursor: pointer;
  background: var(--cia-lemon); color: var(--cia-ink) !important; font-size: 15px !important; font-weight: 500 !important; letter-spacing: -.005em; white-space: nowrap;
  box-shadow: 0 10px 30px -10px rgba(60,0,30,.6); transition: transform .3s cubic-bezier(.3,1.5,.5,1);
}
.cia-cta span { display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--cia-ink); color: #fff; transition: transform .35s cubic-bezier(.3,1.5,.5,1); }
.cia-cta svg { width: 12px; height: 12px; }
.cia-cta:hover { transform: scale(1.03); }
.cia-cta:hover span { transform: rotate(45deg); }
.cia-cta:active { transform: scale(.97); }
.cia-mail { font-family: var(--cia-mono); font-size: 12px; letter-spacing: .04em; opacity: .86; }

/* The chapters, bottom right. */
.cia-index { position: absolute; z-index: 5; right: var(--pad); bottom: clamp(26px, 3.2cqi, 48px); display: flex; align-items: center; }
.cia-index button {
  padding: 8px 0; border: 0; background: none; cursor: pointer; opacity: .6;
  font-family: var(--cia-mono) !important; font-size: 11.5px !important; letter-spacing: .17em; text-transform: uppercase; transition: opacity .25s;
}
.cia-index span { margin-right: 1.5em; font-family: var(--cia-mono); font-size: 11.5px; letter-spacing: .17em; text-transform: uppercase; opacity: .6; }
.cia-index button + button::before { content: "/"; display: inline-block; margin: 0 .8em; opacity: .5; }
.cia-index button:hover { opacity: .95; }
.cia-index button[aria-current] { opacity: 1; text-decoration: underline; text-decoration-color: var(--cia-lemon); text-decoration-thickness: 2px; text-underline-offset: 6px; }
.cia-nav a:focus-visible, .cia-cta:focus-visible, .cia-index button:focus-visible { outline: 2px solid #fff; outline-offset: 4px; border-radius: 8px; }
.cia-cta:focus-visible { border-radius: 999px; }

@container (max-width: 1100px) {
  .cia-links, .cia-index span { display: none; }
  .cia-foot { width: min(400px, 44cqi); }
}
@container (max-width: 860px) {
  .cia-free { display: none; }
  .cia-index { left: var(--pad); right: auto; bottom: auto; top: calc(var(--hz) + 26cqi); }
  .cia-foot { width: 52cqi; }
}

/* Phone: the headline on top, the whole cast gathered on the hill under it, then the chapters, the text and a full-width button. */
@container (max-width: 640px) {
  .cia-stage { --hz: 56%; --gw: 250cqi; --gx: 58%; --pad: 18px; }
  .cia-nav { height: 60px; }
  .cia-write { height: 34px; padding: 0 13px 0 15px; font-size: 13px; }
  .cia-copy { top: 78px; }
  .cia-eyebrow { font-size: 10.5px; letter-spacing: .15em; gap: 10px; }
  .cia-h { font-size: min(22.5cqi, 11.4cqb); margin-top: 8px !important; }
  .cia-line { width: 92cqi; }
  .cia-lemon { --ld: calc(64 * var(--u)); --lx: 69%; --ly: calc(1.5 * var(--u)); }
  .cia-gondola { --gdw: calc(40 * var(--u)); --gdx: 24%; --gdy: calc(-17 * var(--u)); --s0: -2cqi; --s1: 9cqi; }
  .cia-moka { --x: 85%; --dy: calc(4 * var(--u)); --h: calc(37 * var(--u)); }
  .cia-walker { --x: 46%; --dy: calc(2 * var(--u)); --h: calc(23 * var(--u)); }
  .cia-computer { --x: 20%; --dy: calc(22 * var(--u)); --h: calc(26 * var(--u)); }
  .cia-near { height: 22cqi; bottom: -9cqi; background-size: 420cqi auto; }
  .cia-shade { background: linear-gradient(to top, rgba(70,0,34,.78) 0%, rgba(70,0,34,.5) 24%, rgba(70,0,34,0) 42%); }
  .cia-index { left: 17px; right: 17px; top: auto; bottom: 186px; justify-content: space-between; }
  .cia-index button { font-size: 10px !important; letter-spacing: .1em; padding: 16px 1px; }
  .cia-index button + button::before { content: none; }
  .cia-foot { left: 18px; right: 18px; width: auto; bottom: 20px; }
  .cia-text { font-size: 15px; line-height: 1.42; min-height: 5.7em; }
  .cia-row { margin-top: 14px; }
  .cia-cta { width: 100%; justify-content: space-between; height: 52px; }
  .cia-mail { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .cia-root *, .cia-root *::before { animation: none !important; transition: none !important; }
  .cia-out { display: none; }
  .cia-steam i:nth-child(1) { opacity: .75; transform: translate(14%, -60%) scale(.9); }
  .cia-steam i:nth-child(2) { opacity: .4; transform: translate(40%, -165%) scale(1.5); }
}
`;
