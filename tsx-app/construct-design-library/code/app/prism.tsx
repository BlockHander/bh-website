"use client";
// Construct Design · prism. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=prism

/**
 * PRISM · iPhone app screen (Productivity)
 *
 * The paywall of an AI photo and video studio. Black, one photograph, one
 * light, and very little to read.
 *
 *   the light      a photograph of a glass prism on wet stone melts into the
 *                  black. Over it a canvas draws the same light alive: a
 *                  white-hot bloom and a spectrum that breathes, and leans
 *                  toward your finger. Press it and it flares
 *   the perks      one band of chips drifting sideways. Grab it and throw it;
 *                  the icon nearest the middle lights up
 *   the plans      two cards. The chosen one wears a rim whose gradient turns
 *                  slowly, with a tab on top. Choose the other and the rim
 *                  travels across to it
 *   the button     one white pill. Press it: it thinks, the light flares, and
 *                  it says you are in
 *
 * Left alone it plays itself: the choice crosses to Yearly, the trial starts,
 * the choice comes back. Any touch stops that for six seconds.
 *
 * One file, React only; Source Serif 4 from Google Fonts; one picture.
 *
 *   <Prism />
 *   <Prism rim="aurora" start="yearly" />
 *
 * Props
 *   rim      the colours of the turning rim: "sunset" | "aurora" | "silver"   "sunset"
 *   start    the plan it opens on: "monthly" | "yearly"                      "monthly"
 *   image    the hero photograph                                             "/design/apps/prism/beam.webp"
 *   sound    a tick on a choice, a tink on the light, a chime on the start   true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the perks (← → push the band), the plans (← → choose),
 * the button (Enter starts). Reduced motion: nothing drifts or turns, the rim
 * changes place without the spring, and it does not play itself.
 * After the trial starts the button goes back by itself (see DEMO below) so
 * the next visitor can press it again: remove that timer in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent, type ReactNode, type RefObject } from "react";

type Rim = "sunset" | "aurora" | "silver";
type Props = {
  rim?: Rim;
  start?: "monthly" | "yearly";
  image?: string;
  sound?: boolean;
};

type Plan = { id: string; name: string; price: string; per: string; tab: string; note: string };
const PLANS: Plan[] = [
  { id: "monthly", name: "Monthly", price: "€12.99", per: "/mo", tab: "Most popular", note: "7 days free, then €12.99 a month. Cancel anytime." },
  { id: "yearly", name: "Yearly", price: "€89.99", per: "/year", tab: "Save 42%", note: "7 days free, then €89.99 a year. Cancel anytime." },
];

const RIMS: Record<Rim, { stops: string; ink: string; glow: string }> = {
  sunset: { stops: "#ff7a2f, #ff3b6b, #b65cff, #6f8bff, #b65cff, #ff3b6b, #ff7a2f", ink: "#ffffff", glow: "#ff4a5e" },
  aurora: { stops: "#3dffb5, #24c8ff, #6f6bff, #c7ff5e, #3dffb5", ink: "#06130f", glow: "#24c8ff" },
  silver: { stops: "#ffffff, #8d8d92, #e9e9ee, #5c5c63, #ffffff", ink: "#0b0b0c", glow: "#d8d8de" },
};

type Perk = { title: string; sub: string; tone: string; icon: ReactNode };
const PERKS: Perk[] = [
  { title: "4K video, no watermark", sub: "Clean files, ready to post", tone: "#ff4d7e", icon: <path d="M5.5 4.5h9a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 3 13V7a2.5 2.5 0 0 1 2.5-2.5Zm3.2 3.1v4.8l4.1-2.4-4.1-2.4Z" fillRule="evenodd" /> },
  { title: "Front of the queue", sub: "Your renders start at once", tone: "#ffb020", icon: <path d="M11.2 2.4 4.6 11.3h4.2l-.7 6.3 6.6-9h-4.3l.8-6.2Z" /> },
  { title: "Prism 3 engine", sub: "Our sharpest model yet", tone: "#8f7bff", icon: <path d="M10 2.8 17.6 16H2.4L10 2.8Zm0 4L5.9 14h8.2L10 6.8Z" fillRule="evenodd" /> },
  { title: "Unlimited styles", sub: "Train it on your own shots", tone: "#38d6ff", icon: <path d="M10 2.6 17.5 6.8 10 11 2.5 6.8 10 2.6Zm-5.6 7.3L10 13l5.6-3.1 1.9 1.1L10 15.2 2.5 11l1.9-1.1Zm0 3.2L10 16.2l5.6-3.1 1.9 1.1-7.5 4.2-7.5-4.2 1.9-1.1Z" /> },
  { title: "200 GB studio", sub: "Every project, every device", tone: "#ff7a3c", icon: <path d="M6.3 15.8a3.9 3.9 0 0 1-.6-7.8 4.7 4.7 0 0 1 9.1 1.2 3.3 3.3 0 0 1-.5 6.6h-8Z" /> },
  { title: "Batches of 40", sub: "Queue a whole shoot at once", tone: "#5ee68a", icon: <path d="M3.5 3.5h5.6v5.6H3.5V3.5Zm7.4 0h5.6v5.6h-5.6V3.5Zm-7.4 7.4h5.6v5.6H3.5v-5.6Zm7.4 0h5.6v5.6h-5.6v-5.6Z" /> },
];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/* ----------------------------------------------------------- the light --
   A light drawn on a small canvas and stretched: a white beam comes in, a
   white-hot bloom where it lands, and seven coloured rays leave, each at a
   slightly different angle. Painted with "lighter", so where the rays still
   overlap they add up to white and where they have fanned apart you see the
   spectrum. It breathes, and leans toward a pointer. */
const SPECTRUM = ["255,48,36", "255,138,30", "255,224,70", "84,255,128", "40,204,255", "72,104,255", "176,74,255"];
type LightOpts = { x: number; y: number; angle: number; bend: number; lean: number; wander: number; power: number; spread: number; speed: number; tint: string };
type LightApi = { point: (nx: number | null, ny?: number) => void; flare: () => void };

function ray(ctx: CanvasRenderingContext2D, x: number, y: number, a: number, len: number, thick: number, rgb: string, alpha: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(a);
  // a long ellipse whose near tip sits just behind the source: a point where it leaves, widest half-way out
  ctx.translate(len * 0.46, 0);
  ctx.scale(len * 0.54, thick);
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(${rgb},${alpha})`);
  g.addColorStop(0.5, `rgba(${rgb},${alpha * 0.42})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

function paintLight(ctx: CanvasRenderingContext2D, w: number, h: number, o: LightOpts, t: number, lean: number, flare: number) {
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, w, h);
  ctx.globalCompositeOperation = "lighter";
  const m = Math.hypot(w, h);
  const sx = o.x * w, sy = o.y * h;
  const breath = 0.5 + 0.5 * Math.sin(t * 0.9);
  const I = o.power * (0.74 + 0.26 * breath) + flare * 0.9;
  const a = o.angle + lean + 0.04 * Math.sin(t * 0.37);
  const fan = o.spread * 0.052 * (1 + 0.4 * Math.sin(t * 0.53)) * (1 + flare * 0.8);
  // the white beam coming in: it keeps its direction, only what leaves the glass leans
  const from = o.angle + Math.PI - o.bend;
  ray(ctx, sx, sy, from, m * 0.9, m * 0.012, o.tint, 0.5 * I);
  ray(ctx, sx, sy, from, m * 0.9, m * 0.05, o.tint, 0.1 * I);
  // the spectrum leaving
  for (let i = 0; i < 7; i++) {
    const k = i - 3;
    ray(ctx, sx, sy, a + k * fan, m * (0.9 + 0.05 * Math.sin(t * 0.7 + i)), m * 0.05, SPECTRUM[i], 0.5 * I);
    ray(ctx, sx, sy, a + k * fan, m * 0.42, m * 0.014, SPECTRUM[i], 0.34 * I);
  }
  // the bloom where it lands
  const R = m * (0.34 + 0.03 * breath + flare * 0.22);
  const g = ctx.createRadialGradient(sx, sy, 0, sx, sy, R);
  g.addColorStop(0, `rgba(255,255,255,${Math.min(1, 1.1 * I)})`);
  g.addColorStop(0.045, `rgba(${o.tint},${0.74 * I})`);
  g.addColorStop(0.12, `rgba(${o.tint},${0.34 * I})`);
  g.addColorStop(0.26, `rgba(${o.tint},${0.13 * I})`);
  g.addColorStop(0.5, `rgba(${o.tint},${0.04 * I})`);
  g.addColorStop(1, `rgba(${o.tint},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // the lens line through it
  ray(ctx, sx, sy, 0, w * 0.6, 1.2 + flare * 2, "190,214,255", (0.26 + flare * 0.6) * I);
  ray(ctx, sx, sy, Math.PI, w * 0.6, 1.2 + flare * 2, "190,214,255", (0.26 + flare * 0.6) * I);
}

function useLight(canvas: RefObject<HTMLCanvasElement | null>, opts: LightOpts): LightApi {
  const live = useRef({ on: false, px: 0, py: 0, flare: 0, lean: 0, kick: () => {} });
  const o = useRef(opts);
  useEffect(() => {
    o.current = opts;
    live.current.kick();
  });
  useEffect(() => {
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const st = live.current;
    let raf = 0, prev = 0, last = 0, t = 1.2, visible = false;
    const draw = () => paintLight(ctx, cv.width, cv.height, o.current, t, st.lean, st.flare);
    const size = () => {
      // half the points is plenty for a blur, and four times cheaper
      const w = Math.max(2, Math.round(cv.clientWidth * 0.5)), h = Math.max(2, Math.round(cv.clientHeight * 0.5));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      draw();
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (now - last < 30) return; // 30 frames a second
      const dt = Math.min(0.06, (now - (prev || now)) / 1000);
      prev = last = now;
      const c = o.current;
      t += dt * c.speed;
      let want = c.wander * Math.sin(t * 0.31);
      if (st.on) want = clamp(wrap(Math.atan2((st.py - c.y) * cv.height, (st.px - c.x) * cv.width) - c.angle), -c.lean, c.lean);
      st.lean += (c.lean >= Math.PI ? wrap(want - st.lean) : want - st.lean) * Math.min(1, dt * 4.2);
      st.flare = st.flare < 0.004 ? 0 : st.flare * Math.exp(-dt * 2.6);
      draw();
    };
    const go = () => {
      if (raf || reduced || !visible) return;
      prev = 0;
      raf = requestAnimationFrame(frame);
    };
    const halt = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    st.kick = () => {
      if (!raf) draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(cv);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) go();
      else halt();
    });
    io.observe(cv);
    size();
    return () => {
      halt();
      ro.disconnect();
      io.disconnect();
      st.kick = () => {};
    };
  }, [canvas]);
  return useRef<LightApi>({
    point: (nx, ny = 0) => {
      const st = live.current;
      st.on = nx !== null;
      if (nx !== null) {
        st.px = nx;
        st.py = ny;
      }
    },
    flare: () => {
      live.current.flare = 1;
      live.current.kick();
    },
  }).current;
}

/* ----------------------------------------------------------- the sound --
   Tiny synthesized sounds. Silent until the first real gesture and whenever
   the page is muted (html[data-cd-mute="1"]). */
type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (tones: Tone | Tone[], gesture = false) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") {
        if (!gesture) return;
        void ac.resume();
      }
      for (const s of Array.isArray(tones) ? tones : [tones]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        const osc = ac.createOscillator();
        osc.type = s.type ?? "sine";
        osc.frequency.setValueAtTime(s.f, t0);
        if (s.to) osc.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
        osc.connect(g);
        osc.start(t0);
        osc.stop(t0 + d + 0.01);
      }
    },
    [enabled],
  );
}

/* ----------------------------------------------------------- the perks --
   One band of chips, set twice so it can loop. It drifts; under a mouse it
   slows; grabbed, it follows the hand and keeps the hand's speed when let go.
   Each frame every chip is told how near the middle it is (--pz-g, 0 to 1),
   and its icon glows by that much. */
function PerkBand({ perks, onPass, onGrab }: { perks: Perk[]; onPass: () => void; onGrab: () => void }) {
  const box = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const s = useRef({ x: -150, v: 0, drag: false, id: -1, lastX: 0, lastT: 0, vel: 0, scale: 1, hover: false, push: 0, moved: false });
  const pass = useRef(onPass);
  useEffect(() => {
    pass.current = onPass;
  });
  useEffect(() => {
    const el = box.current, tr = track.current;
    if (!el || !tr) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chips = Array.from(tr.children) as HTMLElement[];
    const st = s.current;
    let W = 0, half = 0, centres: number[] = [], glow: number[] = chips.map(() => -1);
    let raf = 0, prev = 0, visible = false, near = -1;
    const measure = () => {
      W = el.clientWidth;
      half = tr.scrollWidth / 2;
      centres = chips.map((c) => c.offsetLeft + c.offsetWidth / 2);
      if (!raf) place();
    };
    const place = () => {
      if (half > 0) st.x = (((st.x % half) - half) % half);
      tr.style.transform = `translate3d(${st.x.toFixed(2)}px,0,0)`;
      let best = -1, bestG = 0;
      for (let i = 0; i < chips.length; i++) {
        const d = Math.abs(centres[i] + st.x - W / 2);
        const q = clamp(1 - d / 150, 0, 1);
        const g = q * q * (3 - 2 * q);
        if (g > bestG) {
          bestG = g;
          best = i;
        }
        if (Math.abs(g - glow[i]) > 0.015) {
          glow[i] = g;
          chips[i].style.setProperty("--pz-g", g.toFixed(3));
        }
      }
      if (best !== near) {
        if (near !== -1 && st.moved && (st.drag || Math.abs(st.v) > 70)) pass.current();
        near = best;
      }
    };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - (prev || now)) / 1000);
      prev = now;
      if (!st.drag) {
        const cruise = reduced ? 0 : -24 * (st.hover ? 0.22 : 1);
        st.v += st.push;
        st.push = 0;
        st.v += (cruise - st.v) * Math.min(1, dt * (Math.abs(st.v) > 80 ? 1.5 : 3.2));
        st.x += st.v * dt;
      }
      place();
    };
    const go = () => {
      if (raf || !visible) return;
      prev = 0;
      raf = requestAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) go();
      else {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    io.observe(el);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(tr);
    measure();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const down = (e: RPointerEvent<HTMLDivElement>) => {
    const st = s.current, el = box.current;
    if (!el) return;
    onGrab();
    st.drag = true;
    st.moved = true;
    st.id = e.pointerId;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
    st.vel = 0;
    st.v = 0;
    st.scale = el.getBoundingClientRect().width / (el.offsetWidth || 1) || 1; // the gallery may draw the phone smaller
    el.setPointerCapture(e.pointerId);
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.drag || e.pointerId !== st.id) return;
    const dx = (e.clientX - st.lastX) / st.scale;
    const dt = Math.max(1, e.timeStamp - st.lastT) / 1000;
    st.x += dx;
    st.vel = st.vel * 0.6 + (dx / dt) * 0.4;
    st.lastX = e.clientX;
    st.lastT = e.timeStamp;
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const st = s.current;
    if (!st.drag || e.pointerId !== st.id) return;
    st.drag = false;
    st.v = e.timeStamp - st.lastT > 90 ? 0 : clamp(st.vel, -2600, 2600);
  };
  const key = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    onGrab();
    s.current.moved = true;
    s.current.push += e.key === "ArrowLeft" ? -520 : 520;
  };
  return (
    <div
      ref={box}
      className="pz-band"
      role="group"
      aria-label="What Prism Pro adds. Arrow keys push the band."
      tabIndex={0}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") s.current.hover = true;
      }}
      onPointerLeave={() => {
        s.current.hover = false;
      }}
      onKeyDown={key}
    >
      <div ref={track} className="pz-track">
        {[0, 1].map((copy) =>
          perks.map((p, i) => (
            <div key={`${copy}-${i}`} className="pz-chip" aria-hidden={copy === 1} style={{ "--pz-c": p.tone } as CSSProperties}>
              <span className="pz-well">
                <svg viewBox="0 0 20 20" width="20" height="20" fill="currentColor" aria-hidden>
                  {p.icon}
                </svg>
              </span>
              <span className="pz-chip-t">
                <b>{p.title}</b>
                <i>{p.sub}</i>
              </span>
            </div>
          )),
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ the screen */
type Phase = "idle" | "busy" | "done";

export default function Prism({ rim = "sunset", start = "monthly", image = "/design/apps/prism/beam.webp", sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [plan, setPlan] = useState(start === "yearly" ? 1 : 0);
  const [phase, setPhase] = useState<Phase>("idle");
  const [live, setLive] = useState(false);
  const touched = useRef(-1e9);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const play = useSound(sound);
  const light = useLight(canvas, { x: LIGHT.x, y: LIGHT.y, angle: LIGHT.angle, bend: LIGHT.bend, lean: 0.34, wander: 0.07, power: 0.62, spread: 1, speed: 1, tint: "255,246,232" });
  const colours = RIMS[rim] ?? RIMS.sunset;

  useEffect(() => {
    setPlan(start === "yearly" ? 1 : 0);
  }, [start]);

  const choose = useCallback(
    (i: number, mine: boolean) => {
      setPlan((was) => {
        if (was !== i && mine) play({ f: i ? 880 : 660, to: i ? 1320 : 990, d: 0.05, g: 0.045, type: "triangle" }, true);
        return i;
      });
    },
    [play],
  );

  const begin = useCallback(
    (mine: boolean) => {
      setPhase((was) => {
        if (was !== "idle") return was;
        if (mine) play({ f: 420, to: 300, d: 0.04, g: 0.05 }, true);
        timers.current.push(
          setTimeout(() => {
            setPhase("done");
            light.flare();
            if (mine) play([{ f: 784, d: 0.06, g: 0.05 }, { f: 1175, d: 0.06, g: 0.05, at: 0.07 }, { f: 1568, d: 0.06, g: 0.04, at: 0.14 }]);
          }, 900),
          // DEMO: the button goes back by itself so the next visitor can start again. Remove in a real app.
          setTimeout(() => setPhase("idle"), 900 + 2000),
        );
        return "busy";
      });
    },
    [play, light],
  );
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Only run while on screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([en]) => setLive(en.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Left alone, it plays itself. Silent, and it waits six seconds after any real touch.
  useEffect(() => {
    if (!live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let step = 0;
    let id: ReturnType<typeof setTimeout>;
    const acts = [() => choose(1, false), () => begin(false), () => choose(0, false), () => {}];
    const waits = [2400, 4200, 2600, 1400];
    const tick = () => {
      const idle = performance.now() - touched.current > 6000;
      if (idle) {
        acts[step]();
        id = setTimeout(tick, waits[step]);
        step = (step + 1) % acts.length;
      } else id = setTimeout(tick, 1000);
    };
    id = setTimeout(tick, 2600);
    return () => clearTimeout(id);
  }, [live, choose, begin]);

  const aim = (e: RPointerEvent<HTMLDivElement>) => {
    const r = hero.current?.getBoundingClientRect();
    if (r) light.point((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
  };
  const planKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (plan + d + PLANS.length) % PLANS.length;
    choose(next, true);
    (e.currentTarget.children[next + 1] as HTMLElement | undefined)?.focus();
  };

  const vars = { "--pz-stops": colours.stops, "--pz-tab-ink": colours.ink, "--pz-glow": colours.glow, "--pz-i": plan, "--pz-n": PLANS.length, "--pz-lx": `${LIGHT.x * 100}%`, "--pz-ly": `${LIGHT.y * 100}%` } as CSSProperties;

  return (
    <div
      ref={root}
      className="pz-root"
      data-live={live}
      data-phase={phase}
      style={vars}
      onPointerDownCapture={() => {
        touched.current = performance.now();
      }}
      onKeyDownCapture={() => {
        touched.current = performance.now();
      }}
    >
      <style>{css}</style>

      <div
        ref={hero}
        className="pz-hero"
        onPointerMove={aim}
        onPointerDown={(e) => {
          aim(e);
          light.flare();
          play({ f: 1480, to: 2200, d: 0.05, g: 0.035 }, true);
        }}
        onPointerLeave={() => light.point(null)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="pz-photo" src={image} alt="" draggable={false} />
        <canvas ref={canvas} className="pz-light" aria-hidden />
      </div>
      <div className="pz-grain" aria-hidden />

      <StatusBar />

      <button type="button" className="pz-glass pz-restore">
        Restore
      </button>
      <button type="button" className="pz-glass pz-skip">
        Skip
      </button>

      <header className="pz-head">
        <h1>Prism Pro</h1>
        <p>Try it free for 7 days</p>
      </header>

      <PerkBand perks={PERKS} onPass={() => play({ f: 1900, d: 0.018, g: 0.022, type: "triangle" })} onGrab={() => play([], true)} />

      <div className="pz-plans" role="radiogroup" aria-label="Plan" onKeyDown={planKey}>
        <div className="pz-rimbox" aria-hidden>
          <span className="pz-rim-glow" />
          <span className="pz-rim">
            <span className="pz-rim-face" />
            {PLANS.map((p, i) => (
              <span key={p.id} className="pz-rim-tab" data-on={i === plan}>
                {p.tab}
              </span>
            ))}
          </span>
        </div>
        {PLANS.map((p, i) => (
          <button key={p.id} type="button" role="radio" aria-checked={i === plan} tabIndex={i === plan ? 0 : -1} className="pz-plan" onClick={() => choose(i, true)}>
            <span className="pz-plan-in">
              <span className="pz-plan-name">{p.name}</span>
              <span className="pz-plan-price">
                <b>{p.price}</b>
                <i>{p.per}</i>
              </span>
            </span>
          </button>
        ))}
      </div>

      <button type="button" className="pz-cta" aria-live="polite" onClick={() => begin(true)}>
        <span className="pz-cta-l" data-for="idle">
          Start 7 days free
        </span>
        <span className="pz-cta-l" data-for="busy" aria-hidden={phase !== "busy"}>
          <span className="pz-dots">
            <i />
            <i />
            <i />
          </span>
        </span>
        <span className="pz-cta-l" data-for="done" aria-hidden={phase !== "done"}>
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path className="pz-check" d="M4.5 10.4 8.3 14l7.2-8" />
          </svg>
          You&rsquo;re in
        </span>
      </button>

      <div className="pz-note">
        {PLANS.map((p, i) => (
          <p key={p.id} data-on={i === plan} aria-hidden={i !== plan}>
            {p.note}
          </p>
        ))}
      </div>

      <span className="pz-home" aria-hidden />
    </div>
  );
}

/** Where the light lands in the photograph (fractions of the hero), and the way the spectrum leaves. */
const LIGHT = { x: 0.503, y: 0.376, angle: 0.66, bend: 0.13 };

function StatusBar() {
  return (
    <div className="pz-status" aria-hidden>
      <span className="pz-clock">9:41</span>
      <span className="pz-sys">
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
          <rect x="2" y="2" width="21" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,400..700;1,8..60,400..600&display=swap');

.pz-root {
  --pz-bg: #0b0b0c; --pz-ink: #f6f6f7; --pz-ink2: #8d8d92; --pz-ink3: #5d5d62;
  --pz-chip: #19191b; --pz-face: #131314; --pz-plate: #2a2a2c;
  --pz-spring: cubic-bezier(.3,1.35,.45,1);
  --pz-serif: "Source Serif 4", "New York", "Iowan Old Style", Georgia, serif;
  position: relative; overflow: hidden; isolation: isolate; width: 393px; height: 852px;
  background: var(--pz-bg); color: var(--pz-ink); font-family: var(--pz-serif); line-height: 1.2; text-align: left;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
.pz-root, .pz-root * { box-sizing: border-box; }
.pz-root :where(button) { font: inherit; color: inherit; border: 0; background: none; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.pz-root :focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.pz-root[data-live="false"] *, .pz-root[data-live="false"] *::before, .pz-root[data-live="false"] *::after { animation-play-state: paused; }

/* the photograph, melting into the black, and the live light over it */
.pz-hero {
  position: absolute; inset: 0 0 auto 0; height: 452px; touch-action: pan-y;
  -webkit-mask-image: linear-gradient(180deg, transparent 5%, #000 13%, #000 50%, rgba(0,0,0,.55) 70%, transparent 95%);
  mask-image: linear-gradient(180deg, transparent 5%, #000 13%, #000 50%, rgba(0,0,0,.55) 70%, transparent 95%);
}
.pz-photo {
  position: absolute; left: 0; top: 30px; width: 100%; height: 590px; object-fit: cover;
  transform-origin: var(--pz-lx) var(--pz-ly); animation: pz-drift 18s ease-in-out infinite alternate; pointer-events: none;
}
@keyframes pz-drift { from { transform: scale(1); } to { transform: scale(1.07); } }
.pz-light { position: absolute; inset: 0; width: 100%; height: 100%; mix-blend-mode: screen; pointer-events: none; }
.pz-grain {
  position: absolute; inset: 0; pointer-events: none; opacity: .22; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");
}

.pz-status {
  position: absolute; top: 0; left: 0; right: 0; height: 59px; padding: 20px 31px 0 44px; z-index: 5;
  display: flex; align-items: flex-start; justify-content: space-between; pointer-events: none;
  font-family: -apple-system, "SF Pro Text", system-ui, sans-serif; color: #fff;
}
.pz-clock { font-size: 17px; font-weight: 600; letter-spacing: -.02em; line-height: 22px; }
.pz-sys { display: flex; align-items: center; gap: 6px; height: 22px; }
.pz-sys svg { fill: currentColor; display: block; }

.pz-glass {
  position: absolute; top: 68px; z-index: 4; height: 32px; padding: 0 14px; border-radius: 16px;
  font-size: 14.5px; color: rgba(255,255,255,.86); background: rgba(255,255,255,.13);
  -webkit-backdrop-filter: blur(14px) saturate(1.4); backdrop-filter: blur(14px) saturate(1.4);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); transition: transform .2s var(--pz-spring), background-color .2s;
}
.pz-glass:active { transform: scale(.94); }
.pz-skip { right: 20px; }
.pz-restore { left: 20px; }

.pz-head { position: absolute; top: 372px; left: 0; right: 0; text-align: center; pointer-events: none; z-index: 2; }
.pz-head h1 { margin: 0; font-size: 33px; font-weight: 600; letter-spacing: -.012em; line-height: 1.1; font-variation-settings: "opsz" 40; text-shadow: 0 2px 24px rgba(0,0,0,.6); }
.pz-head p { margin: 9px 0 0; font-size: 18.5px; font-style: italic; font-weight: 400; color: rgba(255,255,255,.9); text-shadow: 0 2px 18px rgba(0,0,0,.7); }

/* the perks */
.pz-band {
  position: absolute; top: 468px; left: 0; right: 0; height: 66px; overflow: hidden; touch-action: pan-y; cursor: grab; z-index: 2;
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 11%, #000 89%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0, #000 11%, #000 89%, transparent 100%);
}
.pz-band:active { cursor: grabbing; }
.pz-band:focus-visible { outline-offset: -2px; border-radius: 22px; }
.pz-track { display: flex; width: max-content; height: 100%; will-change: transform; }
.pz-chip {
  --pz-g: 0; flex: none; display: flex; align-items: center; gap: 12px; height: 66px; margin-right: 12px; padding: 0 22px 0 13px;
  border-radius: 22px; background: var(--pz-chip); box-shadow: inset 0 0 0 1px rgba(255,255,255,.045), inset 0 1px 0 rgba(255,255,255,.05);
}
.pz-well {
  position: relative; isolation: isolate; flex: none; display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; color: #17110a;
  background: radial-gradient(circle at 50% 32%, color-mix(in srgb, var(--pz-c) 62%, #fff) 0, var(--pz-c) 64%);
  /* every well keeps its colour; the one in the middle is the only one fully lit */
  filter: brightness(calc(.6 + var(--pz-g) * .4)); transform: scale(calc(.92 + var(--pz-g) * .08));
}
.pz-well::before {
  content: ""; position: absolute; inset: -9px; border-radius: 50%; z-index: -1;
  background: radial-gradient(circle, var(--pz-c) 0, transparent 68%); opacity: calc(var(--pz-g) * .85); filter: blur(5px);
}
.pz-well svg { display: block; position: relative; }
.pz-chip-t { display: grid; gap: 3px; white-space: nowrap; }
.pz-chip-t b { font-size: 15.5px; font-weight: 600; letter-spacing: -.005em; color: #f4f4f5; }
.pz-chip-t i { font-size: 12.5px; font-style: normal; color: var(--pz-ink2); }

/* the plans */
.pz-plans {
  position: absolute; top: 574px; left: 24px; right: 24px; height: 124px; z-index: 2;
  display: grid; grid-template-columns: repeat(var(--pz-n), 1fr); gap: 12px;
}
.pz-rimbox {
  position: absolute; top: 0; left: 0; height: 100%; width: calc((100% - (var(--pz-n) - 1) * 12px) / var(--pz-n)); z-index: 1; pointer-events: none;
  transform: translateX(calc(var(--pz-i) * (100% + 12px))); transition: transform 640ms var(--pz-spring);
}
.pz-rim-glow {
  position: absolute; inset: 14px 6px -2px; border-radius: 28px; opacity: .34; filter: blur(20px);
  background: radial-gradient(60% 70% at 30% 40%, var(--pz-glow), transparent 70%), radial-gradient(60% 70% at 75% 70%, var(--pz-glow), transparent 70%);
}
.pz-rim { position: absolute; inset: 0; border-radius: 28px; overflow: hidden; isolation: isolate; transform: translateZ(0); }
.pz-rim::before {
  content: ""; position: absolute; left: calc(50% - 140px); top: calc(50% - 140px); width: 280px; height: 280px;
  background: conic-gradient(from 300deg, var(--pz-stops)); animation: pz-turn 9s linear infinite;
}
@keyframes pz-turn { to { transform: rotate(360deg); } }
.pz-rim-face { position: absolute; inset: 22px 3px 3px; border-radius: 23px; background: var(--pz-face); box-shadow: inset 0 1px 0 rgba(255,255,255,.06); }
.pz-rim-tab {
  position: absolute; top: 0; left: 0; right: 0; height: 22px; display: grid; place-items: center; padding-top: 1px;
  font-size: 9.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; color: var(--pz-tab-ink);
  opacity: 0; transform: translateY(7px); transition: opacity .2s, transform .45s var(--pz-spring);
}
.pz-rim-tab[data-on="true"] { opacity: 1; transform: none; transition-delay: .16s; }
.pz-plan { position: relative; z-index: 2; border-radius: 28px; color: #c4c4c8; transition: color .3s; }
.pz-plan::before {
  content: ""; position: absolute; inset: 19px 0 0; border-radius: 24px; background: var(--pz-plate); z-index: -1;
  transition: opacity .3s .14s, transform .5s var(--pz-spring);
}
.pz-plan[aria-checked="true"] { color: #fff; }
.pz-plan[aria-checked="true"]::before { opacity: 0; transform: scale(.94); transition-delay: 0s; }
.pz-plan:active .pz-plan-in { transform: scale(.96); }
.pz-plan-in { position: absolute; inset: 22px 3px 3px; display: grid; place-content: center; justify-items: center; gap: 5px; transition: transform .25s var(--pz-spring); }
.pz-plan[aria-checked="true"] .pz-plan-in { animation: pz-pop .52s var(--pz-spring); }
@keyframes pz-pop { from { transform: scale(.93); } to { transform: none; } }
.pz-plan-name { font-size: 17px; font-weight: 400; }
.pz-plan-price { font-size: 15.5px; color: rgba(255,255,255,.62); font-variant-numeric: lining-nums tabular-nums; white-space: nowrap; }
.pz-plan-price b { font-size: 22px; font-weight: 700; color: #fff; letter-spacing: -.01em; }
.pz-plan-price i { font-style: normal; }
.pz-plan:not([aria-checked="true"]) .pz-plan-price b { color: #e2e2e5; font-weight: 600; }

/* the button */
.pz-cta {
  position: absolute; top: 716px; left: 24px; right: 24px; height: 54px; border-radius: 27px; overflow: hidden; z-index: 2;
  background: #f7f7f8; color: #0e0e10; font-size: 17.5px; font-weight: 500;
  box-shadow: 0 12px 34px -14px rgba(255,255,255,.3); transition: transform .22s var(--pz-spring);
}
.pz-cta:active { transform: scale(.975); }
.pz-cta::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: 0; width: 34%; opacity: .5; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(255,120,60,.3), rgba(255,70,130,.3), rgba(130,120,255,.34), rgba(70,200,255,.3), transparent);
  transform: translateX(-130%) skewX(-18deg); animation: pz-sheen 6.5s ease-in-out infinite;
}
@keyframes pz-sheen { 0%, 78% { transform: translateX(-130%) skewX(-18deg); } 100% { transform: translateX(330%) skewX(-18deg); } }
.pz-cta-l {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 8px;
  opacity: 0; transform: translateY(16px); transition: opacity .2s, transform .45s var(--pz-spring);
}
.pz-root[data-phase="idle"] .pz-cta-l[data-for="idle"], .pz-root[data-phase="busy"] .pz-cta-l[data-for="busy"], .pz-root[data-phase="done"] .pz-cta-l[data-for="done"] { opacity: 1; transform: none; }
.pz-root:not([data-phase="idle"]) .pz-cta-l[data-for="idle"], .pz-root[data-phase="done"] .pz-cta-l[data-for="busy"] { transform: translateY(-16px); }
.pz-dots { display: flex; gap: 6px; }
.pz-dots i { width: 7px; height: 7px; border-radius: 50%; background: #0e0e10; animation: pz-dot .9s ease-in-out infinite; }
.pz-dots i:nth-child(2) { animation-delay: .12s; }
.pz-dots i:nth-child(3) { animation-delay: .24s; }
@keyframes pz-dot { 0%, 100% { transform: translateY(0); opacity: .35; } 40% { transform: translateY(-5px); opacity: 1; } }
.pz-check { stroke-dasharray: 18; stroke-dashoffset: 18; }
.pz-root[data-phase="done"] .pz-check { stroke-dashoffset: 0; transition: stroke-dashoffset .4s .12s ease-out; }

.pz-note { position: absolute; top: 786px; left: 24px; right: 24px; height: 16px; z-index: 2; }
.pz-note p {
  position: absolute; inset: 0; margin: 0; text-align: center; font-size: 12.5px; line-height: 16px; color: var(--pz-ink2); white-space: nowrap;
  opacity: 0; transform: translateY(5px); transition: opacity .25s, transform .4s var(--pz-spring);
}
.pz-note p[data-on="true"] { opacity: 1; transform: none; transition-delay: .1s; }

.pz-home { position: absolute; left: 50%; bottom: 8px; width: 139px; height: 5px; margin-left: -69.5px; border-radius: 3px; background: #fff; z-index: 5; }

@media (prefers-reduced-motion: reduce) {
  .pz-photo, .pz-rim::before, .pz-cta::after, .pz-dots i, .pz-plan[aria-checked="true"] .pz-plan-in { animation: none; }
  .pz-rimbox, .pz-rim-tab, .pz-plan::before, .pz-cta-l, .pz-note p, .pz-cta, .pz-glass { transition-duration: .01s; transition-delay: 0s; }
}
`;
