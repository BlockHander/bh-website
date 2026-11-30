"use client";
// Construct Design · signal. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=signal

/**
 * SIGNAL · website hero
 *
 * The first screen of an AI-native brand studio that sells one thing: brand,
 * site and launch in a fixed two-week sprint. The scene is a dark stage. The
 * studio's launches stand on it as a reel of tall frames on an arc, mirrored
 * in the floor, fading into haze at the sides, with dust in the light near
 * the lens. The frame in the middle plays its fourteen days: the identity,
 * then the site, then the number it launched to, while a strip of fourteen
 * days fills below. And the work lights the room: the haze, the beams and the
 * floor take the colour of the launch that is playing.
 * Drag the reel (it keeps its speed), click a frame, or use the arrow keys;
 * every frame that passes gives a small shutter click. Above it: the offer,
 * and three real slots to book an intro call.
 *
 * One file, React only. Geist and Geist Mono come from Google Fonts (in the CSS).
 *
 *   <Signal />
 *   <Signal price="$15,000" sprint="12 Jan" onBook={(slot) => openCalendar(slot)} />
 *
 * Props
 *   images     the four photographed launches (2:3)   "/design/websites/signal/case-{kvik,havre,lumen,dose}.webp"
 *   brand      the wordmark                           "Signal"
 *   price      the flat price in the offer            "€14,000"
 *   sprint     when the next sprint starts            "30 Nov"
 *   open       sprint slots still open                2
 *   start      which launch plays first (0–4)         0
 *   dwell      seconds each launch plays              7
 *   sound      a shutter click per frame, a chime on booking   true
 *   onBook     called with the chosen slot when the button is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries recompose it for a phone. Paused off screen.
 * Booking confirms and resets itself after 2.2 s so the next visitor can try
 * (remove the timeout in `book` in a real product).
 * Sound: silent until the first click or key press, and whenever
 * <html data-cd-mute="1">. Reduced motion: the reel holds still on the first
 * launch with its number shown; arrows, clicks and booking still work.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  images?: string[];
  brand?: string;
  price?: string;
  sprint?: string;
  open?: number;
  start?: number;
  dwell?: number;
  sound?: boolean;
  onBook?: (slot: string) => void;
};

type Launch = {
  name: string;
  kind: string;
  made: string;
  url: string;
  line: string;
  rgb: [number, number, number];
  swatches: string[];
  days: number;
  pre?: string;
  n: number;
  suf?: string;
  result: string;
  at: string; // where the photograph is held in the frame
};

// Five launches. The first four are photographed; the fifth (an app) is drawn in code.
const LAUNCHES: Launch[] = [
  { name: "Kvik", kind: "Sparkling soda", made: "Identity, Shopify store, launch film", url: "drinkkvik.com", line: "Soda with nothing to hide.", rgb: [196, 240, 0], swatches: ["#c4f000", "#101010", "#c9cbc8"], days: 12, n: 4180, result: "preorders in week one", at: "50% 60%" },
  { name: "Havre", kind: "Oat drink", made: "Identity, street campaign, site", url: "havre.co", line: "Oats, made loud.", rgb: [255, 112, 30], swatches: ["#ff6a1a", "#1c2ccf", "#f2f2f0"], days: 14, n: 61, result: "stores sold out by day nine", at: "50% 42%" },
  { name: "Lumen", kind: "Skincare", made: "Identity, packaging, storefront", url: "lumenskin.com", line: "Four bottles. That is the routine.", rgb: [36, 104, 255], swatches: ["#1626c8", "#f1f1ee", "#d7cbb4"], days: 13, pre: "+", n: 38, suf: "%", result: "checkout conversion", at: "50% 50%" },
  { name: "Dose", kind: "Daily vitamins", made: "Identity, packaging, subscription site", url: "takedose.com", line: "One scoop. Every morning.", rgb: [255, 46, 126], swatches: ["#ff2e7e", "#0f0f0f", "#ffffff"], days: 14, pre: "€", n: 212, suf: "k", result: "revenue in the first month", at: "50% 78%" },
  { name: "Parcel", kind: "AI bookkeeping", made: "Identity, product site, waitlist", url: "parcel.ai", line: "Books that close themselves.", rgb: [46, 226, 178], swatches: ["#2ee2b2", "#062420", "#eafaf5"], days: 10, n: 11300, result: "on the waitlist in three weeks", at: "50% 50%" },
];
const N = LAUNCHES.length;
const SLOTS = [
  { day: "Tomorrow", time: "10:30" },
  { day: "Tomorrow", time: "16:00" },
  { day: "Friday", time: "09:30" },
];

const STEP = 14; // degrees of arc between two frames
const DAYS = 14;
const PLAY = 0.62; // the share of a launch's time spent walking its fourteen days; the rest it rests on the result
const mod = (n: number, m: number) => ((n % m) + m) % m;
const smooth = (t: number) => t * t * (3 - 2 * t);

// Where a frame stands on the arc, d frames from the middle.
function pose(d: number, w: number) {
  const deg = d * STEP;
  const rad = (deg * Math.PI) / 180;
  const R = w * 4.6;
  const a = Math.max(0, 1 - Math.abs(d));
  return {
    transform: `translate3d(${(Math.sin(rad) * R).toFixed(1)}px,0,${((Math.cos(rad) - 1) * R).toFixed(1)}px) rotateY(${deg.toFixed(2)}deg) scale(${(1 + a * 0.06).toFixed(4)})`,
    opacity: Math.max(0, Math.min(1, (2.5 - Math.abs(d)) / 0.55)),
    haze: Math.min(0.7, Math.abs(d) * 0.23),
    a,
  };
}
const offset = (i: number, pos: number) => {
  const d = mod(i - pos, N);
  return d > N / 2 ? d - N : d;
};
const count = (l: Launch, t: number) => `${l.pre ?? ""}${Math.round(l.n * t).toLocaleString("en-US")}${l.suf ?? ""}`;

/* ------------------------------------------------------------------ sound
   A shutter click and a two-note chime, synthesized in the browser. Silent
   when `sound` is false, when <html data-cd-mute="1">, and before a gesture. */
function useSound(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (kind: "click" | "pick" | "booked") => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const note = (f: number, to: number, at: number, g: number, d: number, type: OscillatorType = "sine") => {
          const t = a.currentTime + at;
          const amp = a.createGain();
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(g, t + 0.003);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
          amp.connect(a.destination);
          const o = a.createOscillator();
          o.type = type;
          o.frequency.setValueAtTime(f, t);
          o.frequency.exponentialRampToValueAtTime(to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        };
        if (kind === "click") {
          note(2400, 900, 0, 0.03, 0.018, "square"); // the shutter: a dry tick…
          note(190, 120, 0.004, 0.05, 0.04); // …with a little body
        } else if (kind === "pick") note(1320, 1240, 0, 0.03, 0.035);
        else {
          note(880, 870, 0, 0.045, 0.055);
          note(1318, 1300, 0.07, 0.045, 0.06);
        }
      } catch {
        /* no audio, no problem */
      }
    },
    [on],
  );
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden>
    <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// The fifth launch has no photograph: its product page, drawn.
function ParcelArt() {
  return (
    <span className="sg-parcel">
      <span className="sg-parcel-top">
        <i />
        Parcel
        <em>Join waitlist</em>
      </span>
      <span className="sg-parcel-h">Books that close themselves.</span>
      <span className="sg-parcel-rows">
        <span>
          <b>Figma</b>
          <em>Software</em>
          <u>−€45.00</u>
        </span>
        <span>
          <b>Stripe payout</b>
          <em>Revenue</em>
          <u>+€8,240.10</u>
        </span>
        <span>
          <b>Hetzner</b>
          <em>Hosting</em>
          <u>−€61.88</u>
        </span>
      </span>
    </span>
  );
}

export default function Signal({
  images = ["/design/websites/signal/case-kvik.webp", "/design/websites/signal/case-havre.webp", "/design/websites/signal/case-lumen.webp", "/design/websites/signal/case-dose.webp"],
  brand = "Signal",
  price = "€14,000",
  sprint = "30 Nov",
  open = 2,
  start = 0,
  dwell = 7,
  sound = true,
  onBook,
}: Props) {
  const first = mod(Math.round(start), N);
  const root = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const dust = useRef<HTMLCanvasElement>(null);
  const figure = useRef<HTMLElement>(null);
  const play = useSound(sound);
  const [active, setActive] = useState(first);
  const [day, setDay] = useState(0); // 0 until the effect runs, so the server render is a finished still
  const [slot, setSlot] = useState(0);
  const [booked, setBooked] = useState(false);
  const dwellRef = useRef(dwell);
  dwellRef.current = dwell;

  // Shared between the frame loop and the handlers (no re-render per frame).
  const live = useRef({ pos: first, vel: 0, target: first, dragging: false, moved: 0, x0: 0, p0: 0, lx: 0, lt: 0, touched: -1e9, clock: 1300, active: first, day: 0, w: 250, k: 1, mx: 0, my: 0, tx: 0, ty: 0 });

  const place = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const s = live.current;
    for (let i = 0; i < N; i++) {
      const c = cards.current[i];
      if (!c) continue;
      const p = pose(offset(i, s.pos), s.w);
      c.style.transform = p.transform;
      c.style.opacity = p.opacity.toFixed(3);
      c.style.setProperty("--sg-haze", p.haze.toFixed(3));
      c.style.setProperty("--sg-a", p.a.toFixed(3));
      c.style.pointerEvents = p.opacity < 0.2 ? "none" : "";
    }
    // The room takes the colour of the launch in the middle, blending as the reel turns.
    const i0 = Math.floor(s.pos);
    const f = smooth(s.pos - i0);
    const A = LAUNCHES[mod(i0, N)].rgb;
    const B = LAUNCHES[mod(i0 + 1, N)].rgb;
    el.style.setProperty("--sg-rgb", A.map((v, n) => Math.round(v + (B[n] - v) * f)).join(","));
  }, []);

  // The fourteen days of the launch in the middle: the strip, the frame's phase, its number counting up.
  const walk = useCallback(() => {
    const s = live.current;
    const total = Math.max(2, dwellRef.current) * 1000;
    const t = Math.min(1, s.clock / (total * PLAY));
    const d = Math.max(1, Math.min(DAYS, 1 + Math.floor(t * DAYS)));
    if (d !== s.day) {
      s.day = d;
      setDay(d);
    }
    const c = cards.current[s.active];
    if (c) c.style.setProperty("--sg-k", Math.min(1, s.clock / total).toFixed(4));
    if (figure.current) {
      const from = (total * PLAY * 10) / DAYS;
      const u = Math.max(0, Math.min(1, (s.clock - from) / 1000));
      figure.current.textContent = count(LAUNCHES[s.active], 1 - Math.pow(1 - u, 3));
    }
  }, []);

  const arrive = useCallback(
    (i: number, loud: boolean) => {
      const s = live.current;
      if (i === s.active) return;
      s.active = i;
      s.clock = 0;
      s.day = 0;
      setActive(i);
      if (loud) play("click");
    },
    [play],
  );

  useEffect(() => {
    const el = root.current;
    const cv = dust.current;
    if (!el) return;
    const s = live.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Dust in the light: far specks are small and sharp, near ones big, soft and quick. Seeded, so it is the same every time.
    let seed = 20261118;
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const motes = Array.from({ length: 42 }, () => {
      const z = Math.pow(rnd(), 1.8);
      return { x: rnd(), y: rnd(), z, vx: (rnd() - 0.5) * 0.012, vy: -(0.004 + rnd() * 0.012), tw: rnd() * 6.28 };
    });
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 64;
    const sg = sprite.getContext("2d");
    if (sg) {
      const g = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(255,255,255,1)");
      g.addColorStop(0.35, "rgba(255,255,255,.5)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      sg.fillStyle = g;
      sg.fillRect(0, 0, 64, 64);
    }
    let W = 0;
    let H = 0;
    let dpr = 1;
    const fit = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      s.w = W <= 640 ? W * 0.48 : Math.max(190, Math.min(290, W * 0.174));
      el.style.setProperty("--sg-w", `${s.w.toFixed(1)}px`);
      // getBoundingClientRect includes any scale on the gallery stage; keep the ratio to undo it when dragging.
      s.k = W ? el.getBoundingClientRect().width / W : 1;
      if (cv) {
        dpr = Math.min(1.5, window.devicePixelRatio || 1);
        cv.width = Math.round(W * dpr);
        cv.height = Math.round(H * dpr);
      }
      place();
    };
    const drawDust = (time: number) => {
      const g = cv?.getContext("2d");
      if (!g || !cv) return;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      g.clearRect(0, 0, W, H);
      for (const m of motes) {
        const near = m.z * m.z;
        const r = 1.1 + near * 30;
        const x = mod(m.x + time * m.vx * (0.4 + m.z) - s.mx * (0.01 + near * 0.05), 1.2) - 0.1;
        const y = mod(m.y + time * m.vy * (0.4 + m.z) - s.my * (0.006 + near * 0.03), 1.2) - 0.1;
        g.globalAlpha = (0.3 - near * 0.22) * (0.6 + 0.4 * Math.sin(time * 0.7 + m.tw));
        g.drawImage(sprite, x * W - r, y * H - r, r * 2, r * 2);
      }
    };
    fit();
    walk();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    if (still) {
      // A finished still: the first launch, its fourteen days done, its number shown.
      s.clock = 1e9;
      walk();
      drawDust(8);
      return () => ro.disconnect();
    }

    let raf = 0;
    let visible = true;
    let last = performance.now();
    const t0 = last;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!s.dragging) {
        // A spring to the frame it is heading for, with a little overshoot (k 70, damping 13).
        const a = (s.target - s.pos) * 70 - s.vel * 13;
        s.vel += a * dt;
        s.pos += s.vel * dt;
        if (Math.abs(s.target - s.pos) < 0.0004 && Math.abs(s.vel) < 0.002) s.pos = s.target;
      }
      arrive(mod(Math.round(s.pos), N), now - s.touched < 1600);
      // The launch in the middle plays; when it is done, and nobody is holding the reel, the next one comes.
      if (!s.dragging && Math.abs(s.target - s.pos) < 0.3) s.clock += dt * 1000;
      if (s.clock >= Math.max(2, dwellRef.current) * 1000 && !s.dragging && now - s.touched > 2600) {
        s.target = Math.round(s.pos) + 1;
        s.clock = 0;
      }
      walk();
      s.mx += (s.tx - s.mx) * Math.min(1, dt * 4);
      s.my += (s.ty - s.my) * Math.min(1, dt * 4);
      el.style.setProperty("--sg-mx", s.mx.toFixed(4));
      el.style.setProperty("--sg-my", s.my.toFixed(4));
      place();
      drawDust((now - t0) / 1000);
      if (visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, [arrive, place, walk]);

  // Under reduced motion there is no frame loop: jump, and show the result at once.
  const go = (to: number) => {
    const s = live.current;
    s.target = to;
    s.touched = performance.now();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.pos = to;
      arrive(mod(to, N), true);
      s.clock = 1e9;
      place();
      walk();
    }
  };
  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const s = live.current;
    s.dragging = true;
    s.moved = 0;
    s.x0 = s.lx = e.clientX;
    s.p0 = s.pos;
    s.lt = performance.now();
    s.vel = 0;
    s.touched = s.lt;
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const s = live.current;
    if (e.pointerType === "mouse") {
      const r = e.currentTarget.getBoundingClientRect();
      s.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      s.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }
    if (!s.dragging) return;
    const now = performance.now();
    const unit = s.w * 1.11 * s.k; // one frame of travel, in screen pixels
    const dx = e.clientX - s.x0;
    if (Math.abs(dx) > 6 && s.moved === 0) (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    s.moved = Math.max(s.moved, Math.abs(dx));
    if (s.moved <= 6) return;
    const v = -(e.clientX - s.lx) / unit / Math.max(0.008, (now - s.lt) / 1000);
    s.vel = s.vel * 0.6 + v * 0.4;
    s.lx = e.clientX;
    s.lt = s.touched = now;
    s.pos = s.p0 - dx / unit;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) place();
  };
  const onUp = () => {
    const s = live.current;
    if (!s.dragging) return;
    s.dragging = false;
    if (s.moved > 6) {
      // Let go: it keeps its speed and settles on the frame it would coast to.
      const coast = Math.max(-2, Math.min(2, s.vel * 0.22));
      go(Math.round(s.pos + coast));
    }
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(Math.round(live.current.target) + d);
  };
  const pick = (i: number) => {
    const s = live.current;
    if (s.moved > 6) return; // that was a drag, not a click
    go(Math.round(s.pos) + offset(i, Math.round(s.pos)));
  };
  const book = () => {
    if (booked) return;
    play("booked");
    setBooked(true);
    onBook?.(`${SLOTS[slot].day} ${SLOTS[slot].time}`);
    // Demo only: the confirmation clears itself so the next visitor can try.
    window.setTimeout(() => setBooked(false), 2200);
  };

  const cur = LAUNCHES[active];
  const done = day === 0 ? DAYS : day;
  const phase = done <= 4 ? 0 : done <= 10 ? 1 : 2;

  return (
    <div
      ref={root}
      className="sg-root"
      style={{ "--sg-rgb": cur.rgb.join(",") } as CSSProperties}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={() => {
        live.current.tx = 0;
        live.current.ty = 0;
      }}
    >
      <style>{css}</style>

      {/* The room: a wall of haze lit by the work, three beams from above, the floor. */}
      <div className="sg-wall" aria-hidden />
      <div className="sg-beams" aria-hidden>
        <i />
        <i />
        <i />
      </div>
      <div className="sg-floor" aria-hidden />

      <div
        className="sg-reel"
        role="group"
        aria-roledescription="carousel"
        aria-label={`Launches. Showing ${cur.name}, ${cur.kind}. Use the arrow keys.`}
        tabIndex={0}
        onPointerDown={onDown}
        onKeyDown={onKey}
      >
        <div className="sg-ring">
          {LAUNCHES.map((l, i) => {
            const p = pose(offset(i, first), 250);
            const img = images[i];
            return (
              <div
                key={l.name}
                ref={(el) => {
                  cards.current[i] = el;
                }}
                className={i === active ? "sg-card sg-on" : "sg-card"}
                data-phase={i === active ? phase : undefined}
                style={{ transform: p.transform, opacity: p.opacity, "--sg-haze": p.haze, "--sg-a": p.a, "--sg-c": l.rgb.join(",") } as CSSProperties}
                onClick={() => pick(i)}
              >
                <div className="sg-glow" aria-hidden />
                <div className="sg-face">
                  {img ? <span className="sg-img" style={{ backgroundImage: `url("${img}")`, backgroundPosition: l.at }} /> : <ParcelArt />}
                  <span className="sg-scrim" aria-hidden />
                  <p className="sg-top">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span>{l.days} days</span>
                  </p>
                  <p className="sg-tag">
                    <b>{l.name}</b>
                    <span>{l.kind}</span>
                  </p>
                  {/* What the fourteen days made, in order. Only the frame in the middle shows it. */}
                  <div className="sg-panel" aria-hidden={i !== active}>
                    <div className="sg-ph sg-ph0">
                      <p>
                        <i />
                        Days 1–4 · Brand
                      </p>
                      <div>
                        <b>{l.name}</b>
                        <span className="sg-sw">
                          {l.swatches.map((c) => (
                            <i key={c} style={{ background: c }} />
                          ))}
                        </span>
                      </div>
                    </div>
                    <div className="sg-ph sg-ph1">
                      <p>
                        <i />
                        Days 5–10 · Site
                      </p>
                      <div>
                        <span className="sg-url">{l.url}</span>
                        <em>{l.line}</em>
                      </div>
                    </div>
                    <div className="sg-ph sg-ph2">
                      <p>
                        <i />
                        Day {l.days} · Live
                      </p>
                      <div>
                        <b ref={i === active ? figure : undefined}>{count(l, 1)}</b>
                        <em>{l.result}</em>
                      </div>
                    </div>
                  </div>
                  <span className="sg-haze" aria-hidden />
                </div>
                <div className="sg-mirror" aria-hidden>
                  {img ? <span className="sg-img" style={{ backgroundImage: `url("${img}")`, backgroundPosition: l.at }} /> : <span className="sg-img sg-parcel-flat" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="sg-smoke" aria-hidden>
        <i />
        <i />
      </div>
      <canvas ref={dust} className="sg-dust" aria-hidden />
      <div className="sg-lens" aria-hidden />

      <header className="sg-nav">
        <a className="sg-brand" href="#" aria-label={brand}>
          <svg viewBox="0 0 22 22" aria-hidden>
            <circle cx="11" cy="11" r="3.2" fill="currentColor" />
            <path d="M4.2 4.2a9.6 9.6 0 0 0 0 13.6M17.8 4.2a9.6 9.6 0 0 1 0 13.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          {brand}
        </a>
        <nav className="sg-links" aria-label="Main">
          <a href="#">Work</a>
          <a href="#">The sprint</a>
          <a href="#">Pricing</a>
          <a href="#">Journal</a>
        </nav>
        <a className="sg-mail" href="#">
          hello@signal.studio
        </a>
      </header>

      <div className="sg-copy">
        <p className="sg-eyebrow">
          <i aria-hidden />
          Next sprint starts {sprint} · {open} of 4 slots open
        </p>
        <h1 className="sg-title">
          <span>Brand, site and launch.</span> <span>Live in fourteen days.</span>
        </h1>
        <p className="sg-sub">
          Six senior designers and a bench of AI agents take you from a name to a site that sells, in one fixed sprint. {price}, flat.
        </p>

        <div className="sg-book" role="group" aria-label="Book a 20-minute intro call">
          <p className="sg-book-l">
            <b>Intro call</b>
            <span>20 min, video</span>
          </p>
          <div className="sg-slots" role="radiogroup" aria-label="Time">
            {SLOTS.map((t, i) => (
              <button
                key={t.day + t.time}
                type="button"
                role="radio"
                aria-checked={slot === i}
                className={slot === i ? "sg-slot sg-on" : "sg-slot"}
                onClick={() => {
                  if (slot !== i) play("pick");
                  setSlot(i);
                }}
              >
                <span>{t.day}</span>
                <b>{t.time}</b>
              </button>
            ))}
          </div>
          <button type="button" className="sg-btn" data-done={booked ? "" : undefined} onClick={book} aria-live="polite">
            {booked ? (
              <>
                <svg viewBox="0 0 16 16" aria-hidden>
                  <path d="m3.2 8.4 3.1 3.1 6.5-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Booked. Invite sent
              </>
            ) : (
              <>
                Book {SLOTS[slot].time}
                <Arrow />
              </>
            )}
          </button>
        </div>
      </div>

      <div className="sg-under">
        <p className="sg-cap" key={active}>
          <span>
            {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
          <b>{cur.name}</b>
          <em>{cur.made}</em>
        </p>
        <div className="sg-days" role="img" aria-label={`Day ${Math.min(done, cur.days)} of the sprint`}>
          {["Brand", "Site", "Launch"].map((name, g) => (
            <p key={name} className={phase === g ? "sg-now" : undefined}>
              <span>
                {Array.from({ length: g === 1 ? 6 : 4 }, (_, n) => {
                  const d = (g === 0 ? 0 : g === 1 ? 4 : 10) + n + 1;
                  return <i key={d} className={d <= done ? "sg-in" : undefined} />;
                })}
              </span>
              <em>{name}</em>
            </p>
          ))}
        </div>
      </div>
      <p className="sg-hint" aria-hidden>
        <svg viewBox="0 0 22 12">
          <path d="M5 2 1.5 6 5 10M17 2l3.5 4L17 10M2 6h18" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        Drag the reel
      </p>
      <p className="sg-proof">
        <b>47</b> launches since 2024 · 13.2 days on average
      </p>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Geist:wght@300..700&family=Geist+Mono:wght@400;500&display=swap');

.sg-root {
  --sg-rgb: 196,240,0; --sg-mx: 0; --sg-my: 0; --sg-w: 250px;
  --sg-bg: #050506; --sg-fg: #f5f5f3; --sg-dim: rgba(238,238,234,.6);
  --sg-mono: "Geist Mono", ui-monospace, "SF Mono", Menlo, monospace;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--sg-bg); color: var(--sg-fg);
  font-family: "Geist", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.sg-root a:focus-visible, .sg-root button:focus-visible { outline: 2px solid var(--sg-fg); outline-offset: 3px; border-radius: 10px; }
.sg-reel:focus { outline: none; }
.sg-reel:focus-visible .sg-on .sg-face { outline: 2px solid var(--sg-fg); outline-offset: 4px; }

/* ------------------------------------------------------------ the room */
.sg-wall {
  position: absolute; inset: -6%; z-index: -6; pointer-events: none;
  transform: translate(calc(var(--sg-mx) * 1.2cqi), calc(var(--sg-my) * .8cqi));
  background:
    radial-gradient(48cqi .5cqi at 50% 69.5%, rgba(var(--sg-rgb), .55), transparent 72%),
    radial-gradient(30cqi 21cqi at 50% 71%, rgba(var(--sg-rgb), .5), transparent 72%),
    radial-gradient(74cqi 34cqi at 50% 80%, rgba(var(--sg-rgb), .16), transparent 72%),
    radial-gradient(46cqi 20cqi at 50% -6%, rgba(255,255,255,.13), transparent 70%);
}
.sg-beams { position: absolute; inset: 0; z-index: -5; pointer-events: none; mix-blend-mode: screen; transform: translateX(calc(var(--sg-mx) * .8cqi)); }
.sg-beams i {
  position: absolute; left: 50%; top: -12%; width: 20cqi; height: 96%; margin-left: -10cqi; transform-origin: 50% 0;
  background: linear-gradient(180deg, rgba(255,255,255,.2), rgba(255,255,255,.07) 40%, rgba(var(--sg-rgb), .1) 62%, transparent 88%);
  -webkit-mask: linear-gradient(90deg, transparent, #000 38%, #000 62%, transparent);
          mask: linear-gradient(90deg, transparent, #000 38%, #000 62%, transparent);
  filter: blur(1.4cqi); animation: sg-sway 13s ease-in-out infinite alternate;
}
.sg-beams i:nth-child(1) { --r: -27deg; }
.sg-beams i:nth-child(2) { --r: 0deg; width: 30cqi; margin-left: -15cqi; opacity: .75; animation-duration: 17s; }
.sg-beams i:nth-child(3) { --r: 27deg; animation-duration: 15s; animation-direction: alternate-reverse; }
@keyframes sg-sway { from { transform: rotate(calc(var(--r) - 2.5deg)); } to { transform: rotate(calc(var(--r) + 2.5deg)); } }
.sg-floor {
  position: absolute; left: 0; right: 0; bottom: 0; height: 13%; z-index: -4; pointer-events: none;
  background:
    radial-gradient(46cqi 100% at 50% 0%, rgba(var(--sg-rgb), .3), transparent 72%),
    linear-gradient(180deg, rgba(255,255,255,.07), transparent 70%);
  box-shadow: 0 -1px 0 rgba(255,255,255,.07);
}

/* ------------------------------------------------------------ the reel */
.sg-reel {
  position: absolute; inset: 36% 0 0 0; z-index: 0; perspective: 1500px; perspective-origin: 50% 30%;
  cursor: grab; touch-action: pan-y; -webkit-user-select: none; user-select: none;
}
.sg-reel:active { cursor: grabbing; }
.sg-ring {
  position: absolute; left: 50%; top: 47.5%; width: 0; height: 0; transform-style: preserve-3d;
  transform: rotateX(calc(var(--sg-my) * 1.4deg)) rotateY(calc(var(--sg-mx) * -2.4deg));
}
.sg-card {
  position: absolute; left: 0; top: 0; width: var(--sg-w); height: calc(var(--sg-w) * 1.5);
  margin: calc(var(--sg-w) * -.75) 0 0 calc(var(--sg-w) * -.5); cursor: pointer; will-change: transform, opacity;
}
.sg-glow {
  position: absolute; inset: 8%; border-radius: 30%; opacity: calc(var(--sg-a) * .9); pointer-events: none;
  box-shadow: 0 0 calc(var(--sg-w) * .5) calc(var(--sg-w) * .12) rgba(var(--sg-c), .55);
}
.sg-face {
  position: absolute; inset: 0; border-radius: 14px; overflow: hidden; background: #111;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.22), 0 40px 70px -34px rgba(0,0,0,.9);
}
.sg-img { position: absolute; inset: 0; background: #222 50% 50% / cover no-repeat; }
.sg-on .sg-face > .sg-img { transform: scale(calc(1.02 + var(--sg-k, 0) * .09)); }
.sg-scrim { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(0,0,0,.42) 0%, transparent 22%, transparent 52%, rgba(0,0,0,.66) 100%); }
.sg-haze { position: absolute; inset: 0; background: var(--sg-bg); opacity: var(--sg-haze, 0); pointer-events: none; }
.sg-face p { margin: 0; }
.sg-top { position: absolute; inset: 14px 14px auto; display: flex; justify-content: space-between; font: 500 11.5px var(--sg-mono); letter-spacing: .02em; color: #fff; }
.sg-top span:last-child { padding: 3px 8px; margin: -3px -4px 0 0; border-radius: 20px; background: rgba(0,0,0,.4); -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); }
.sg-tag { position: absolute; left: 16px; right: 16px; bottom: 15px; display: flex; flex-direction: column; gap: 1px; color: #fff; transition: opacity .3s; }
.sg-tag b { font-size: 19px; font-weight: 600; letter-spacing: -.03em; }
.sg-tag span { font-size: 12.5px; color: rgba(255,255,255,.72); }
.sg-on .sg-tag { opacity: 0; }

.sg-panel {
  position: absolute; left: 9px; right: 9px; bottom: 9px; height: 96px; border-radius: 11px; color: #fff;
  background: rgba(12,12,13,.62); -webkit-backdrop-filter: blur(18px) saturate(1.5); backdrop-filter: blur(18px) saturate(1.5);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.14);
  opacity: 0; transform: translateY(14px) scale(.96); transition: opacity .2s, transform .2s; pointer-events: none;
}
.sg-on .sg-panel { opacity: 1; transform: none; transition: opacity .35s .1s, transform .6s .1s cubic-bezier(.3,1.5,.5,1); }
.sg-ph { position: absolute; inset: 0; padding: 12px 14px; display: flex; flex-direction: column; justify-content: space-between; opacity: 0; transform: translateY(8px); transition: opacity .2s, transform .2s; }
.sg-card[data-phase="0"] .sg-ph0, .sg-card[data-phase="1"] .sg-ph1, .sg-card[data-phase="2"] .sg-ph2 { opacity: 1; transform: none; transition: opacity .3s .08s, transform .5s .08s cubic-bezier(.3,1.4,.5,1); }
.sg-ph p { display: flex; align-items: center; gap: 7px; font: 500 10.5px var(--sg-mono); letter-spacing: .04em; text-transform: uppercase; color: rgba(255,255,255,.66); }
.sg-ph p i { width: 6px; height: 6px; border-radius: 50%; background: rgba(255,255,255,.5); }
.sg-ph2 p i { background: #43e08a; box-shadow: 0 0 0 3px rgba(67,224,138,.2); }
.sg-ph > div { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; min-width: 0; }
.sg-ph b { font-size: 32px; font-weight: 600; letter-spacing: -.045em; line-height: 1; white-space: nowrap; }
.sg-ph em { font-style: normal; font-size: 12.5px; line-height: 1.25; color: rgba(255,255,255,.8); text-align: right; text-wrap: balance; }
.sg-ph1 > div { flex-direction: column; align-items: flex-start; gap: 6px; }
.sg-ph1 em { font-size: 15px; font-weight: 500; letter-spacing: -.02em; color: #fff; text-align: left; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 100%; }
.sg-url { display: inline-flex; align-items: center; height: 20px; padding: 0 8px; border-radius: 6px; font: 400 11px var(--sg-mono); background: rgba(255,255,255,.12); color: rgba(255,255,255,.86); }
.sg-sw { display: inline-flex; align-self: center; }
.sg-sw i { width: 20px; height: 20px; border-radius: 50%; margin-left: -6px; box-shadow: 0 0 0 1.5px rgba(12,12,13,.9); }

/* The floor shows each frame back, close to where it stands. */
.sg-mirror {
  position: absolute; left: 0; right: 0; top: calc(100% + 5px); height: 56%; border-radius: 14px; overflow: hidden;
  transform: scaleY(-1); opacity: calc(.5 - var(--sg-haze, 0) * .45); filter: blur(2.5px); pointer-events: none;
  -webkit-mask: linear-gradient(0deg, rgba(0,0,0,.85), transparent 82%);
          mask: linear-gradient(0deg, rgba(0,0,0,.85), transparent 82%);
}
.sg-mirror .sg-img { inset: auto 0 0 0; height: 178.6%; }

/* The drawn launch: Parcel's product page. */
.sg-parcel { position: absolute; inset: 0; display: flex; flex-direction: column; padding: 13% 9% 0; color: #eafaf5; background: radial-gradient(120% 60% at 80% 108%, rgba(46,226,178,.75), transparent 70%), radial-gradient(90% 50% at 0% 0%, #0d4a40, transparent 70%), #052521; }
.sg-parcel-top { display: flex; align-items: center; gap: 6px; margin-top: 8%; font-size: 12px; font-weight: 600; letter-spacing: -.02em; }
.sg-parcel-top i { width: 12px; height: 12px; border-radius: 4px; background: #2ee2b2; box-shadow: inset -4px -4px 0 #052521; }
.sg-parcel-top em { margin-left: auto; font-style: normal; font-weight: 500; font-size: 10px; padding: 4px 8px; border-radius: 20px; background: #2ee2b2; color: #052521; }
.sg-parcel-h { margin-top: 13%; font-size: calc(var(--sg-w) * .116); font-weight: 500; line-height: 1.02; letter-spacing: -.045em; text-wrap: balance; }
.sg-parcel-rows { display: flex; flex-direction: column; gap: 5px; margin-top: 11%; }
.sg-parcel-rows > span { display: flex; align-items: center; gap: 6px; height: 28px; padding: 0 9px; border-radius: 8px; font-size: 10.5px; background: rgba(234,250,245,.08); box-shadow: inset 0 0 0 1px rgba(234,250,245,.08); }
.sg-parcel-rows b { font-weight: 500; }
.sg-parcel-rows em { font-style: normal; font-size: 9px; padding: 2px 6px; border-radius: 10px; background: rgba(46,226,178,.2); color: #7ff0d2; }
.sg-parcel-rows u { margin-left: auto; text-decoration: none; font: 400 10px var(--sg-mono); }
.sg-parcel-flat { background: radial-gradient(120% 60% at 80% 100%, rgba(46,226,178,.75), transparent 70%), #052521; }

/* ------------------------------------------------------------ air and lens */
.sg-smoke { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.sg-smoke i { position: absolute; top: 34%; width: 44cqi; height: 70%; filter: blur(3cqi); opacity: .9; animation: sg-drift 16s ease-in-out infinite alternate; }
.sg-smoke i:first-child { left: -20cqi; background: radial-gradient(closest-side, var(--sg-bg) 30%, rgba(var(--sg-rgb), .1) 62%, transparent); }
.sg-smoke i:last-child { right: -20cqi; background: radial-gradient(closest-side, var(--sg-bg) 30%, rgba(var(--sg-rgb), .1) 62%, transparent); animation-direction: alternate-reverse; animation-duration: 20s; }
@keyframes sg-drift { from { transform: translate(-1.5cqi, 0) scale(1); } to { transform: translate(2.5cqi, -2%) scale(1.08); } }
.sg-dust { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 2; pointer-events: none; mix-blend-mode: screen; }
.sg-lens { position: absolute; inset: 0; z-index: 3; pointer-events: none; background: radial-gradient(120% 92% at 50% 46%, transparent 50%, rgba(0,0,0,.72) 100%); }
.sg-lens::after {
  content: ""; position: absolute; inset: 0; opacity: .26; mix-blend-mode: overlay;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 1.1 -.1'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ------------------------------------------------------------ nav and copy */
.sg-nav { position: absolute; inset: 24px 40px auto; display: flex; align-items: center; gap: 40px; z-index: 5; }
.sg-brand { display: inline-flex; align-items: center; gap: 8px; color: inherit; text-decoration: none; font-size: 19px; font-weight: 600; letter-spacing: -.035em; }
.sg-brand svg { width: 22px; height: 22px; }
.sg-links { display: flex; gap: 28px; font-size: 14px; }
.sg-links a, .sg-mail { color: var(--sg-dim); text-decoration: none; transition: color .2s; }
.sg-links a:hover, .sg-mail:hover { color: var(--sg-fg); }
.sg-mail { margin-left: auto; font-size: 14px; }

.sg-copy { position: absolute; left: 0; right: 0; top: 9.6%; z-index: 4; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 20px; pointer-events: none; }
.sg-copy > * { pointer-events: auto; }
.sg-eyebrow { margin: 0; display: inline-flex; align-items: center; gap: 9px; font-size: 13px; color: var(--sg-dim); animation: sg-in 1s cubic-bezier(.2,.8,.2,1) both; }
.sg-eyebrow i { width: 7px; height: 7px; border-radius: 50%; background: #43e08a; box-shadow: 0 0 0 0 rgba(67,224,138,.5); animation: sg-pulse 2.4s ease-out infinite; }
@keyframes sg-pulse { to { box-shadow: 0 0 0 9px rgba(67,224,138,0); } }
.sg-title { margin: 14px 0 0; font-size: clamp(34px, 3.75cqi, 66px); font-weight: 500; line-height: 1.02; letter-spacing: -.048em; }
.sg-title span { display: block; animation: sg-in 1.1s .06s cubic-bezier(.2,.8,.2,1) both; }
.sg-title span + span { animation-delay: .14s; color: rgba(245,245,243,.5); }
@keyframes sg-in { from { opacity: 0; transform: translateY(16px); filter: blur(6px); } }
.sg-sub { margin: 16px 0 0; max-width: 560px; font-size: 16px; line-height: 1.5; color: var(--sg-dim); text-wrap: balance; animation: sg-in 1.1s .22s cubic-bezier(.2,.8,.2,1) both; }

.sg-book {
  display: flex; align-items: center; gap: 6px; margin-top: 22px; padding: 6px; border-radius: 18px;
  background: rgba(255,255,255,.07); -webkit-backdrop-filter: blur(18px) saturate(1.3); backdrop-filter: blur(18px) saturate(1.3);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.1), inset 0 1px 0 rgba(255,255,255,.1), 0 20px 50px -24px rgba(0,0,0,.8);
  animation: sg-in 1.1s .3s cubic-bezier(.2,.8,.2,1) both;
}
.sg-book-l { margin: 0; padding: 0 14px 0 12px; display: flex; flex-direction: column; text-align: left; line-height: 1.25; font-size: 12px; color: var(--sg-dim); }
.sg-book-l b { font-size: 13.5px; font-weight: 500; color: var(--sg-fg); }
.sg-slots { display: flex; gap: 4px; }
.sg-slot {
  display: flex; flex-direction: column; align-items: flex-start; justify-content: center; height: 44px; padding: 0 14px; border: 0; border-radius: 12px; cursor: pointer;
  font: inherit; font-size: 11.5px; line-height: 1.2; color: var(--sg-dim); background: transparent; box-shadow: inset 0 0 0 1px rgba(255,255,255,.1);
  transition: background .2s, color .2s, transform .25s cubic-bezier(.3,1.5,.5,1), box-shadow .2s;
}
.sg-slot b { font: 500 13.5px var(--sg-mono); color: var(--sg-fg); letter-spacing: -.01em; }
.sg-slot:hover { background: rgba(255,255,255,.07); }
.sg-slot:active { transform: scale(.95); }
.sg-slot.sg-on { background: rgba(255,255,255,.14); box-shadow: inset 0 0 0 1px rgba(255,255,255,.5); color: var(--sg-fg); }
.sg-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 9px; height: 44px; min-width: 132px; padding: 0 18px; border: 0; border-radius: 12px; cursor: pointer;
  font: inherit; font-size: 14.5px; font-weight: 600; letter-spacing: -.01em; color: #0a0a0b; background: var(--sg-fg); white-space: nowrap;
  transition: transform .25s cubic-bezier(.3,1.5,.5,1), background .25s, min-width .3s;
}
.sg-btn svg { width: 15px; height: 15px; transition: transform .25s cubic-bezier(.3,1.5,.5,1); }
.sg-btn:hover { background: #fff; }
.sg-btn:hover svg { transform: translateX(3px); }
.sg-btn:active { transform: scale(.96); }
.sg-btn[data-done] { background: #43e08a; animation: sg-pop .45s cubic-bezier(.3,1.7,.5,1); }
.sg-btn[data-done] svg { transform: none; }
@keyframes sg-pop { from { transform: scale(.9); } }

/* ------------------------------------------------------------ under the reel */
.sg-under { position: absolute; left: 0; right: 0; bottom: 22px; z-index: 4; display: flex; flex-direction: column; align-items: center; gap: 11px; pointer-events: none; }
.sg-cap { margin: 0; display: flex; align-items: baseline; gap: 10px; font-size: 13.5px; color: var(--sg-dim); white-space: nowrap; animation: sg-cap .5s cubic-bezier(.2,.8,.2,1) both; }
.sg-cap span { font: 400 11.5px var(--sg-mono); }
.sg-cap b { font-size: 15px; font-weight: 600; letter-spacing: -.02em; color: var(--sg-fg); }
.sg-cap em { font-style: normal; }
@keyframes sg-cap { from { opacity: 0; transform: translateY(6px); } }
.sg-days { display: flex; gap: 10px; }
.sg-days p { margin: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; font: 400 10.5px var(--sg-mono); letter-spacing: .05em; text-transform: uppercase; color: rgba(238,238,234,.4); transition: color .3s; }
.sg-days p.sg-now { color: var(--sg-fg); }
.sg-days span { display: flex; gap: 3px; }
.sg-days i { width: 17px; height: 3px; border-radius: 2px; background: rgba(255,255,255,.16); transition: background .25s, box-shadow .25s; }
.sg-days i.sg-in { background: rgb(var(--sg-rgb)); box-shadow: 0 0 10px rgba(var(--sg-rgb), .7); }
.sg-days em { font-style: normal; }
.sg-hint, .sg-proof { position: absolute; bottom: 26px; z-index: 4; margin: 0; font-size: 12.5px; color: var(--sg-dim); pointer-events: none; }
.sg-hint { left: 40px; display: inline-flex; align-items: center; gap: 9px; font: 400 11.5px var(--sg-mono); }
.sg-hint svg { width: 22px; height: 12px; }
.sg-proof { right: 40px; }
.sg-proof b { font-weight: 600; color: var(--sg-fg); }

@container (max-width: 1080px) {
  .sg-links { display: none; }
  .sg-hint, .sg-proof { display: none; }
}

/* Phone: the offer on top, one frame in the middle with its neighbours looking in, the days below. */
@container (max-width: 640px) {
  .sg-nav { inset: 18px 20px auto; }
  .sg-mail { font-size: 13px; }
  .sg-copy { top: 66px; padding: 0 18px; }
  .sg-eyebrow { font-size: 12px; }
  .sg-title { margin-top: 12px; font-size: 8.9cqi; text-wrap: balance; }
  .sg-title span { display: inline; }
  .sg-sub { margin-top: 12px; font-size: 14.5px; line-height: 1.45; }
  .sg-book { margin-top: 16px; flex-wrap: wrap; width: 100%; box-sizing: border-box; border-radius: 16px; }
  .sg-book-l { display: none; }
  .sg-slots { flex: 1 1 100%; }
  .sg-slot { flex: 1; padding: 0 10px; height: 42px; }
  .sg-btn { flex: 1 1 100%; height: 46px; }
  .sg-reel { inset: 47% 0 0 0; perspective: 1100px; }
  .sg-ring { top: 41%; }
  .sg-wall { background: radial-gradient(110cqi 60cqi at 50% 74%, rgba(var(--sg-rgb), .36), transparent 70%), radial-gradient(90cqi 30cqi at 50% -4%, rgba(255,255,255,.1), transparent 70%); }
  .sg-beams i { width: 46cqi; margin-left: -23cqi; filter: blur(3cqi); }
  .sg-beams i:nth-child(2) { width: 60cqi; margin-left: -30cqi; }
  .sg-floor { height: 11%; }
  .sg-smoke i { width: 60cqi; top: 44%; height: 50%; }
  .sg-smoke i:first-child { left: -44cqi; }
  .sg-smoke i:last-child { right: -44cqi; }
  .sg-panel { height: 84px; left: 7px; right: 7px; bottom: 7px; }
  .sg-ph { padding: 10px 11px; }
  .sg-ph b { font-size: 26px; }
  .sg-ph em { font-size: 11px; }
  .sg-ph1 em { font-size: 13px; white-space: normal; line-height: 1.15; }
  .sg-url { display: none; }
  .sg-under { bottom: 16px; gap: 9px; }
  .sg-cap em { display: none; }
  .sg-days i { width: 14px; }
}
@media (prefers-reduced-motion: reduce) {
  .sg-beams i, .sg-smoke i, .sg-eyebrow, .sg-eyebrow i, .sg-title span, .sg-sub, .sg-book, .sg-cap, .sg-btn[data-done] { animation: none !important; }
  .sg-panel, .sg-ph, .sg-tag, .sg-slot, .sg-btn { transition: none !important; }
}
`;
