"use client";
// Construct Design · bloom. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=bloom

/**
 * BLOOM · website hero
 *
 * The first screen of an online therapy service, and it breathes. A soft
 * glass flower floats over still water in morning mist and opens and closes
 * on a slow 4 · 2 · 6 breath (in, hold, out), its inner light rising as it
 * fills. The scene has depth: mist and a low sun far off, the water with its
 * glints, the flower with its shadow, its reflection and the warm light it
 * throws on the water as it opens, and loose petals out of focus near the
 * lens. Every breath out sends a ring across the water; so does your pointer.
 * Press "Breathe with us" and the guide counts you through it, with a soft
 * chime on each change. The headline wraps around the flower; a real
 * therapist's next opening sits in the corner.
 *
 * One file, React only. The typeface comes from Google Fonts (Instrument Sans).
 *
 *   <Bloom />
 *   <Bloom therapist="Dr. Leila Haddad" opening="Thu 18:30" />
 *
 * Props
 *   form       the glass flower, a cut-out                "/design/websites/bloom/form.webp"
 *   water      the far plate: mist over still water       "/design/websites/bloom/water.webp"
 *   petals     three loose petals, a cut-out              "/design/websites/bloom/petals.webp"
 *   photo      the therapist's portrait                   "/design/websites/bloom/therapist.webp"
 *   therapist  name on the card                           "Dr. Leila Haddad"
 *   focus      what they help with                        "Anxiety, burnout · CBT"
 *   opening    their next free slot                       "Thu 18:30"
 *   pace       seconds for in / hold / out                [4, 2, 6]
 *   sound      a soft chime on each breath change (only after you press the guide)   true
 *   onCta      called when "Get matched" is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Container queries recompose it for phones. The breath and the water
 * pause off screen. Reduced motion: the flower rests open over still water,
 * the guide still counts in words without scaling anything. Sound stays silent before any gesture and
 * when document.documentElement.dataset.cdMute === "1".
 */

import { useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  form?: string;
  water?: string;
  petals?: string;
  photo?: string;
  therapist?: string;
  focus?: string;
  opening?: string;
  pace?: [number, number, number];
  sound?: boolean;
  onCta?: () => void;
};

const PHASES = ["Breathe in", "Hold", "Breathe out"] as const;

/* ---------------------------------------------------------------- sound */
let audio: AudioContext | null = null;
function chime(freq: number) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    audio = audio || new AC();
    const t = audio.currentTime;
    // Two soft sines a fifth apart, a bell with a short tail.
    for (const [f, a] of [
      [freq, 0.05],
      [freq * 1.5, 0.018],
    ] as const) {
      const o = audio.createOscillator();
      const g = audio.createGain();
      o.type = "sine";
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(a, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
      o.connect(g).connect(audio.destination);
      o.start(t);
      o.stop(t + 0.08);
    }
  } catch {
    /* no audio */
  }
}

const easeInOut = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;

/* Where the mist meets the water, as a share of the height (the plate's horizon). */
const HORIZON = 0.49;
type Ring = { x: number; y: number; born: number; life: number; reach: number; gain: number; breath: boolean };

export default function Bloom({
  form = "/design/websites/bloom/form.webp",
  water = "/design/websites/bloom/water.webp",
  petals = "/design/websites/bloom/petals.webp",
  photo = "/design/websites/bloom/therapist.webp",
  therapist = "Dr. Leila Haddad",
  focus = "Anxiety, burnout · CBT",
  opening = "Thu 18:30",
  pace = [4, 2, 6],
  sound = true,
  onCta,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const anchor = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(pace[0]);
  const [guided, setGuided] = useState(false);
  const guidedRef = useRef(false);
  guidedRef.current = guided;
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const paceKey = pace.join(",");

  // The breath: one clock drives the flower (a CSS variable 0..1), the phase word and the count.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const [a, b, c] = paceKey.split(",").map(Number);
    const cycle = a + b + c;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let start = performance.now();
    let lastPhase = -1;
    let lastCount = -1;

    // The water: rings that travel out from under the flower (and from the pointer), and glints.
    const cv = canvas.current;
    const ctx = cv?.getContext("2d") ?? null;
    let w = 0;
    let h = 0;
    let ax = 0;
    let ay = 0;
    let seed = 5;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const glints = Array.from({ length: 110 }, () => ({ x: rnd(), d: rnd(), s: 0.5 + rnd(), p: rnd() * 6.283, v: 0.5 + rnd() * 1.3 }));
    const rings: Ring[] = [];
    const size = () => {
      if (!cv || !ctx) return;
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      cv.width = Math.round(w * d);
      cv.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ax = anchor.current?.offsetLeft ?? w / 2;
      ay = anchor.current?.offsetTop ?? h * 0.86;
    };
    const breatheOut = (now: number, gain: number) => {
      for (let i = 0; i < 3; i++) rings.push({ x: 0, y: 0, born: now + i * 900, life: 8200, reach: 0.62, gain: gain * (1 - i * 0.22), breath: true });
    };
    const paint = (now: number, v: number) => {
      if (!ctx) return;
      const hz = h * HORIZON;
      const t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, hz + 2, w, h - hz);
      ctx.clip();
      // Glints: short bright dashes, denser toward the horizon, strongest in the sun's path;
      // under the flower they take its colour as it opens.
      for (const g of glints) {
        const y = hz + (0.02 + Math.pow(g.d, 1.7) * 0.98) * (h - hz);
        const x = g.x * w;
        const tw = still ? 0.45 : Math.pow(Math.max(0, Math.sin(t * g.v + g.p)), 3);
        const sun = Math.exp(-Math.pow((g.x - 0.2) / 0.085, 2));
        const mine = Math.exp(-Math.pow((x - ax) / (w * 0.11 + 60), 2)) * Math.exp(-Math.pow((y - ay) / (h * 0.11), 2));
        const gw = (3 + g.d * 26) * g.s;
        const gh = 0.7 + g.d * 1.3;
        const a = tw * (0.16 + sun * 0.7);
        if (a > 0.02) {
          ctx.globalAlpha = Math.min(1, a);
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.ellipse(x, y, gw, gh, 0, 0, 6.283);
          ctx.fill();
        }
        const c = mine * v * (0.35 + tw * 0.65);
        if (c > 0.03) {
          ctx.globalAlpha = Math.min(1, c);
          ctx.fillStyle = "#ffc2ad";
          ctx.beginPath();
          ctx.ellipse(x, y, gw * 1.3, gh * 1.2, 0, 0, 6.283);
          ctx.fill();
        }
      }
      // Rings, flattened by the low camera; the near arc is the bright one.
      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        const age = (now - r.born) / r.life;
        if (age >= 1) {
          rings.splice(i, 1);
          continue;
        }
        if (age < 0) continue;
        const cx = r.breath ? ax : r.x;
        const cy = r.breath ? ay : r.y;
        const near = Math.max(0.12, (cy - hz) / (h - hz));
        const rx = 16 * near + (1 - Math.pow(1 - age, 2.2)) * r.reach * Math.max(w, 720) * (0.35 + near * 0.65);
        const ry = rx * (0.1 + near * 0.1);
        const a = Math.pow(1 - age, 1.7) * Math.min(1, age * 9) * r.gain;
        const grad = ctx.createLinearGradient(0, cy - ry, 0, cy + ry);
        grad.addColorStop(0, `rgba(255,255,255,${(a * 0.25).toFixed(3)})`);
        grad.addColorStop(1, `rgba(255,255,255,${Math.min(1, a * 1.05).toFixed(3)})`);
        ctx.globalAlpha = 1;
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1 + age * 2.6 * near;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, 6.283);
        ctx.stroke();
        ctx.strokeStyle = `rgba(22,110,108,${(a * 0.26).toFixed(3)})`;
        ctx.lineWidth = 1.5 + age * 4 * near;
        ctx.beginPath();
        ctx.ellipse(cx, cy + 2 + age * 3, rx + 3 + age * 7, ry + 1.5 + age * 2, 0, 0, 6.283);
        ctx.stroke();
      }
      ctx.restore();
      ctx.globalAlpha = 1;
    };
    size();
    // Reduced motion: one moment of the water, held (two rings on their way out, the glints lit).
    const held = performance.now();
    if (still) {
      rings.push({ x: 0, y: 0, born: held - 2600, life: 8200, reach: 0.62, gain: 1, breath: true }, { x: 0, y: 0, born: held - 900, life: 8200, reach: 0.62, gain: 0.8, breath: true });
    }
    const ro = new ResizeObserver(() => {
      size();
      if (still) paint(held, 0.8);
    });
    ro.observe(el);
    // Your pointer touches the water too.
    let lastX = -99;
    let lastY = -99;
    const touch = (e: PointerEvent) => {
      if (still) return;
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * w;
      const y = ((e.clientY - r.top) / r.height) * h;
      if (y < h * HORIZON + 14 || Math.hypot(x - lastX, y - lastY) < 46 || rings.length > 26) return;
      lastX = x;
      lastY = y;
      rings.push({ x, y, born: performance.now(), life: 3200, reach: 0.075, gain: 1, breath: false });
    };
    el.addEventListener("pointermove", touch);

    const frame = (now: number) => {
      const s = ((now - start) / 1000) % cycle;
      let ph = 0;
      let left = 0;
      let v = 0;
      if (s < a) {
        ph = 0;
        left = a - s;
        v = easeInOut(s / a);
      } else if (s < a + b) {
        ph = 1;
        left = a + b - s;
        v = 1;
      } else {
        ph = 2;
        left = cycle - s;
        v = 1 - easeInOut((s - a - b) / c);
      }
      if (!still) el.style.setProperty("--bl-b", v.toFixed(4));
      if (ph !== lastPhase) {
        if (!still && ph === 2) breatheOut(now, 1);
        if (!still && ph === 0 && lastPhase !== -1) rings.push({ x: 0, y: 0, born: now, life: 6000, reach: 0.4, gain: 0.5, breath: true });
        lastPhase = ph;
        setPhase(ph);
        if (guidedRef.current && soundRef.current) chime([523.25, 659.25, 392][ph]);
      }
      const ct = Math.ceil(left);
      if (ct !== lastCount) {
        lastCount = ct;
        setCount(ct);
      }
      if (!still) paint(now, v);
      if (visible) raf = requestAnimationFrame(frame);
    };
    // The water is never empty: it opens with the wake of a breath already on it.
    if (!still) rings.push({ x: 0, y: 0, born: start - 2400, life: 8200, reach: 0.62, gain: 0.9, breath: true }, { x: 0, y: 0, born: start - 700, life: 8200, reach: 0.62, gain: 0.7, breath: true });
    if (still) paint(held, 0.8);
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) {
        start = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    // Restart the clock when the guide starts, so it begins on "Breathe in".
    const restart = () => {
      start = performance.now();
      lastPhase = -1;
    };
    el.addEventListener("bl-restart", restart);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("bl-restart", restart);
      el.removeEventListener("pointermove", touch);
    };
  }, [paceKey]);

  // The flower leans a touch toward the pointer; the light follows.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const step = () => {
      x += (tx - x) * 0.04;
      y += (ty - y) * 0.04;
      el.style.setProperty("--bl-px", x.toFixed(4));
      el.style.setProperty("--bl-py", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(step) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    };
    const leave = () => {
      tx = 0;
      ty = 0;
      if (!raf) raf = requestAnimationFrame(step);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);

  const toggleGuide = () => {
    const next = !guided;
    setGuided(next);
    if (next) {
      root.current?.dispatchEvent(new Event("bl-restart"));
      if (sound) chime(523.25);
    }
  };

  return (
    <div
      ref={root}
      className={`bl-root ${guided ? "is-guided" : ""}`}
      style={{ "--bl-form": `url("${form}")`, "--bl-water": `url("${water}")`, "--bl-petals": `url("${petals}")` } as CSSProperties}
    >
      <style>{css}</style>
      {/* far: mist, the low sun, the water */}
      <div className="bl-scene" aria-hidden>
        <div className="bl-far" />
        <div className="bl-sun" />
        <div className="bl-mist" />
        <div className="bl-plane">
          <canvas ref={canvas} className="bl-water" />
          <div className="bl-shade" />
          <div className="bl-pool" />
          <div className="bl-mirror" />
          <span ref={anchor} className="bl-anchor" />
        </div>
        <div className="bl-fall" />
        {/* the subject */}
        <div className="bl-halo" />
        <div className="bl-flower">
          <div className="bl-img" />
          <div className="bl-core" />
        </div>
        <div className="bl-wisp" />
        {/* near: loose petals, out of focus */}
        <i className="bl-petal bl-petal-a" />
        <i className="bl-petal bl-petal-b" />
        <i className="bl-petal bl-petal-c" />
        <div className="bl-grain" />
      </div>

      <header className="bl-nav">
        <a className="bl-brand" href="#">
          <svg viewBox="0 0 24 24" aria-hidden>
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cx="12" cy="6.6" rx="3.2" ry="5" fill="currentColor" opacity=".9" transform={`rotate(${r} 12 12)`} />
            ))}
            <circle cx="12" cy="12" r="2.4" fill="#ff8a7a" />
          </svg>
          Bloom
        </a>
        <nav className="bl-links" aria-label="Main">
          <a href="#">How it works</a>
          <a href="#">Therapists</a>
          <a href="#">Insurance</a>
          <a href="#">For teams</a>
        </nav>
        <div className="bl-nav-end">
          <a href="#" className="bl-login">
            Log in
          </a>
          <button type="button" className="bl-btn bl-btn-ghost" onClick={onCta}>
            Get matched
          </button>
        </div>
      </header>

      <h1 className="bl-title">
        <span className="bl-t1">A therapist this week,</span>
        <span className="bl-t2">not in three months.</span>
      </h1>

      <div className="bl-left">
        <p>Tell us what&rsquo;s going on. Within a day we match you with a licensed therapist who has a free slot this week. Video or in person, from $65 a session, or covered by your insurer.</p>
        <div className="bl-actions">
          <button type="button" className="bl-btn" onClick={onCta}>
            Get matched
            <svg viewBox="0 0 16 16" aria-hidden>
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <span className="bl-note">Takes 3 minutes</span>
        </div>
      </div>

      <button type="button" className="bl-guide" onClick={toggleGuide} aria-pressed={guided}>
        <span className="bl-guide-dot" aria-hidden />
        <span className="bl-guide-word" aria-live={guided ? "polite" : "off"}>
          {guided ? PHASES[phase] : "Breathe with us"}
        </span>
        <span className="bl-guide-count" aria-hidden>
          {guided ? count : "1 min"}
        </span>
      </button>

      <aside className="bl-card" aria-label="A therapist with an opening this week">
        <span className="bl-photo" style={{ backgroundImage: `url("${photo}")` }} aria-hidden />
        <div className="bl-card-body">
          <p className="bl-card-name">{therapist}</p>
          <p className="bl-card-focus">{focus}</p>
          <p className="bl-card-slot">
            <span aria-hidden />
            Next opening <strong>{opening}</strong>
          </p>
        </div>
      </aside>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&display=swap');

.bl-root {
  --bl-b: .5; --bl-px: 0; --bl-py: 0;
  --bl-ink: #0c3736; --bl-ink-2: #2f5957; --bl-coral: #ff8a7a;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  color: var(--bl-ink);
  background: linear-gradient(180deg, #dff1ec 0%, #d5ede8 48%, #8fd6ca 52%, #5fc2b6 100%);
  font-family: "Instrument Sans", ui-sans-serif, system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

/* ------------------------------------------------ the scene, far to near */
/* --bl-fs the flower's size, --bl-fy its centre, --bl-wy the point on the water under it, --bl-hz the horizon */
.bl-scene {
  --bl-hz: 49%; --bl-fs: min(42cqi, 680px); --bl-fy: 47%; --bl-wy: 86%;
  position: absolute; inset: 0; z-index: 0; pointer-events: none; overflow: hidden;
}
.bl-far {
  position: absolute; inset: -6%; background: var(--bl-water) center / cover no-repeat;
  translate: calc(var(--bl-px) * -12px) calc(var(--bl-py) * -5px);
  animation: bl-fade 1.6s ease-out both;
}
@keyframes bl-fade { from { opacity: 0; } }
/* The low sun brightens a little as the breath fills. */
.bl-sun {
  position: absolute; left: 20%; top: 14%; width: 62cqi; aspect-ratio: 1; margin: -31cqi 0 0 -31cqi; border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,252,240,.95), rgba(255,250,236,.45) 22%, rgba(255,255,255,0) 68%);
  translate: calc(var(--bl-px) * -12px) calc(var(--bl-py) * -5px);
  opacity: calc(.5 + var(--bl-b) * .4);
}
.bl-mist {
  position: absolute; left: -30%; width: 160%; top: calc(var(--bl-hz) - 13%); height: 24%;
  background:
    radial-gradient(22% 46% at 18% 56%, rgba(255,255,255,.9), rgba(255,255,255,0) 72%),
    radial-gradient(30% 40% at 52% 50%, rgba(244,253,250,.85), rgba(255,255,255,0) 74%),
    radial-gradient(20% 50% at 84% 58%, rgba(255,255,255,.8), rgba(255,255,255,0) 72%);
  filter: blur(14px); translate: calc(var(--bl-px) * -18px) calc(var(--bl-py) * -6px);
  animation: bl-drift 52s ease-in-out infinite alternate;
}
@keyframes bl-drift { from { transform: translate3d(-6%, 0, 0); } to { transform: translate3d(7%, 0, 0); } }
/* The water plane: rings and glints, then what the flower puts on it. */
.bl-plane { position: absolute; inset: 0; translate: calc(var(--bl-px) * -5px) calc(var(--bl-py) * -2px); }
.bl-water { position: absolute; inset: 0; width: 100%; height: 100%; }
.bl-anchor { position: absolute; left: 50%; top: var(--bl-wy); width: 0; height: 0; }
.bl-shade {
  position: absolute; left: 50%; top: var(--bl-wy); width: calc(var(--bl-fs) * .82); height: calc(var(--bl-fs) * .12);
  margin: calc(var(--bl-fs) * -.06) 0 0 calc(var(--bl-fs) * -.39); border-radius: 50%;
  background: radial-gradient(closest-side, rgba(10,78,80,.5), rgba(10,78,80,.22) 55%, rgba(10,78,80,0));
  transform: translateX(3%) scale(calc(1.06 - var(--bl-b) * .16)); opacity: calc(.95 - var(--bl-b) * .5);
}
.bl-pool {
  position: absolute; left: 50%; top: var(--bl-wy); width: calc(var(--bl-fs) * 1.5); height: calc(var(--bl-fs) * .26);
  margin: calc(var(--bl-fs) * -.13) 0 0 calc(var(--bl-fs) * -.75); border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,146,122,.9), rgba(255,188,164,.5) 38%, rgba(214,255,240,.24) 62%, rgba(255,255,255,0));
  transform: scale(calc(.62 + var(--bl-b) * .46)); opacity: calc(.1 + var(--bl-b) * .9); mix-blend-mode: screen;
}
.bl-mirror {
  position: absolute; left: 50%; top: calc(var(--bl-wy) - var(--bl-fs) * 1.02); width: var(--bl-fs); aspect-ratio: 1; margin-left: calc(var(--bl-fs) * -.5);
  background: var(--bl-form) center / contain no-repeat; transform-origin: 50% 100%; transform: scaleY(-.3) scaleX(calc(.92 + var(--bl-b) * .1));
  -webkit-mask: linear-gradient(0deg, #000, rgba(0,0,0,0) 70%); mask: linear-gradient(0deg, #000, rgba(0,0,0,0) 70%);
  filter: blur(5px) saturate(1.1); opacity: calc(.34 + var(--bl-b) * .22);
}
/* Falloff: the light comes from the upper left, so the water deepens toward the near corners. */
.bl-fall {
  position: absolute; inset: 0; mix-blend-mode: multiply;
  background:
    radial-gradient(130% 110% at 20% 6%, rgba(255,255,255,0) 52%, rgba(40,150,146,.5) 100%),
    linear-gradient(0deg, rgba(34,140,138,.42), rgba(255,255,255,0) 26%);
}
.bl-halo {
  position: absolute; left: 50%; top: var(--bl-fy); width: calc(var(--bl-fs) * 1.7); aspect-ratio: 1; border-radius: 50%;
  transform: translate(-50%, -50%) scale(calc(.8 + var(--bl-b) * .28));
  background: radial-gradient(closest-side, rgba(255,214,196,.85), rgba(255,244,236,.5) 38%, rgba(255,255,255,0) 72%);
  opacity: calc(.3 + var(--bl-b) * .7);
}
.bl-flower {
  position: absolute; left: 50%; top: var(--bl-fy); width: var(--bl-fs); aspect-ratio: 1;
  transform:
    translate(-50%, -50%)
    translate(calc(var(--bl-px) * 12px), calc(var(--bl-py) * 9px - var(--bl-b) * 1.2cqi))
    scale(calc(.9 + var(--bl-b) * .12))
    rotate(calc(var(--bl-b) * 5deg - 2deg));
  animation: bl-in 2.2s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes bl-in { from { opacity: 0; filter: blur(20px); } }
.bl-img {
  position: absolute; inset: 0; background: var(--bl-form) center / contain no-repeat;
  filter: saturate(calc(.9 + var(--bl-b) * .22)) brightness(calc(.97 + var(--bl-b) * .06)) drop-shadow(0 0 1.4cqi rgba(255,255,255,.55)) drop-shadow(0 1.6cqi 2.4cqi rgba(12,84,84,.2));
}
/* The light inside: a coral core that only shows through the glass. */
.bl-core {
  position: absolute; inset: 0; mix-blend-mode: screen;
  background: radial-gradient(closest-side at 51% 47%, rgba(255,128,96,.95), rgba(255,180,150,.5) 34%, rgba(255,255,255,0) 62%);
  -webkit-mask: var(--bl-form) center / contain no-repeat; mask: var(--bl-form) center / contain no-repeat;
  opacity: calc(var(--bl-b) * .55); transform: scale(calc(.8 + var(--bl-b) * .2));
}
/* A wisp of mist passes in front of the flower's foot and takes a little of its colour. */
.bl-wisp {
  position: absolute; left: -30%; width: 160%; top: calc(var(--bl-wy) - 15%); height: 18%;
  background:
    radial-gradient(18% 48% at 30% 50%, rgba(255,255,255,.7), rgba(255,255,255,0) 72%),
    radial-gradient(24% 44% at 55% 56%, rgba(255,236,226,.62), rgba(255,255,255,0) 72%),
    radial-gradient(16% 50% at 78% 46%, rgba(255,255,255,.6), rgba(255,255,255,0) 72%);
  filter: blur(16px); opacity: calc(.5 + var(--bl-b) * .3);
  translate: calc(var(--bl-px) * 20px) calc(var(--bl-py) * 8px);
  animation: bl-drift 38s ease-in-out infinite alternate-reverse;
}
/* Near the lens: three loose petals cut from one picture, each softer the closer it is. */
.bl-petal {
  position: absolute; background-image: var(--bl-petals); background-repeat: no-repeat;
  filter: blur(var(--f)) brightness(calc(var(--lum, 1) + var(--bl-b) * .06)) drop-shadow(0 .8cqi 1.4cqi rgba(12,84,84,.14));
  translate: calc(var(--bl-px) * var(--k)) calc(var(--bl-py) * var(--k) * .6);
  animation: bl-float var(--t) ease-in-out infinite alternate;
}
@keyframes bl-float {
  from { transform: translate3d(0, 0, 0) rotate(var(--r)); }
  to { transform: translate3d(var(--dx), var(--dy), 0) rotate(calc(var(--r) + var(--dr))); }
}
.bl-petal-a {
  left: 70%; top: 71%; width: 7.5cqi; aspect-ratio: 46 / 35; background-size: 217.4% auto; background-position: 7.4% 4.6%;
  --f: .12cqi; --k: 18px; --r: -24deg; --dr: 12deg; --dx: -1cqi; --dy: -1.6cqi; --t: 14s; --lum: 1.1;
}
.bl-petal-b {
  right: -5cqi; top: 13%; width: 25cqi; aspect-ratio: 56 / 40; background-size: 178.6% auto; background-position: 97.7% 50%;
  --f: .42cqi; --k: 50px; --r: -14deg; --dr: -6deg; --dx: -1.6cqi; --dy: 2.4cqi; --t: 21s; --lum: 1.04;
}
.bl-petal-c {
  left: -5cqi; top: 35%; width: 19cqi; aspect-ratio: 49 / 30; background-size: 204% auto; background-position: 9.8% 97.1%;
  --f: .24cqi; --k: 32px; --r: 38deg; --dr: 7deg; --dx: 1.2cqi; --dy: -2.2cqi; --t: 17s; --lum: 1.08;
}
.bl-grain {
  position: absolute; inset: 0; pointer-events: none; opacity: .2; mix-blend-mode: soft-light;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.bl-nav { position: absolute; z-index: 4; inset: 26px 40px auto; display: flex; align-items: center; gap: 36px; }
.bl-brand { display: inline-flex; align-items: center; gap: 9px; color: inherit; text-decoration: none; font-weight: 600; font-size: 21px; letter-spacing: -.02em; }
.bl-brand svg { width: 24px; height: 24px; color: var(--bl-ink); }
.bl-links { display: flex; gap: 28px; font-size: 15px; }
.bl-links a, .bl-login { color: var(--bl-ink-2); text-decoration: none; transition: color .2s; }
.bl-links a:hover, .bl-login:hover { color: var(--bl-ink); }
.bl-nav-end { margin-left: auto; display: flex; align-items: center; gap: 22px; font-size: 15px; }

.bl-btn {
  display: inline-flex; align-items: center; gap: 10px; height: 50px; padding: 0 24px; border: 0; border-radius: 999px;
  cursor: pointer; font: inherit; font-size: 16px; font-weight: 500; color: #f2fbf9; background: var(--bl-ink);
  transition: transform .3s cubic-bezier(.3,1.4,.5,1), background .2s;
}
.bl-btn:hover { background: #164c4a; }
.bl-btn:active { transform: scale(.97); }
.bl-btn svg { width: 16px; height: 16px; transition: transform .3s; }
.bl-btn:hover svg { transform: translateX(3px); }
.bl-btn-ghost { height: 42px; padding: 0 18px; font-size: 15px; color: var(--bl-ink); background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(15,59,58,.14); }
.bl-btn-ghost:hover { background: rgba(255,255,255,.85); }
.bl-root a:focus-visible, .bl-root button:focus-visible { outline: 2px solid var(--bl-ink); outline-offset: 3px; }

.bl-title { margin: 0; position: absolute; inset: 0; z-index: 2; pointer-events: none; font-weight: 500; font-size: clamp(42px, 5.9cqi, 96px); line-height: .98; letter-spacing: -.045em; }
.bl-title span { position: absolute; white-space: nowrap; animation: bl-rise 1.6s cubic-bezier(.2,.8,.2,1) both; }
.bl-t1 { left: 40px; top: 15%; }
.bl-t2 { right: 40px; top: 59%; animation-delay: .15s !important; }
@keyframes bl-rise { from { opacity: 0; transform: translateY(22px); filter: blur(10px); } }

.bl-left { position: absolute; z-index: 3; left: 40px; bottom: 40px; width: 380px; animation: bl-rise 1.6s .3s cubic-bezier(.2,.8,.2,1) both; }
.bl-left p { margin: 0; font-size: 16.5px; line-height: 1.5; color: var(--bl-ink); opacity: .86; }
.bl-actions { display: flex; align-items: center; gap: 18px; margin-top: 24px; }
.bl-note { font-size: 14px; color: var(--bl-ink); opacity: .8; }

.bl-guide {
  position: absolute; z-index: 3; left: 50%; bottom: 44px; transform: translateX(-50%);
  display: inline-flex; align-items: center; gap: 12px; height: 46px; padding: 0 8px 0 18px; border: 0; border-radius: 999px;
  cursor: pointer; font: inherit; font-size: 15px; font-weight: 500; color: var(--bl-ink);
  background: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), 0 10px 30px -14px rgba(15,59,58,.35);
  backdrop-filter: blur(14px) saturate(1.2); -webkit-backdrop-filter: blur(14px) saturate(1.2);
  transition: background .3s, transform .3s cubic-bezier(.3,1.4,.5,1);
}
.bl-guide:hover { background: rgba(255,255,255,.72); }
.bl-guide:active { transform: translateX(-50%) scale(.97); }
.bl-guide-dot { width: 10px; height: 10px; border-radius: 50%; background: var(--bl-coral); transform: scale(calc(.7 + var(--bl-b) * .7)); }
.bl-guide-word { min-width: 104px; text-align: left; }
.bl-guide-count {
  min-width: 46px; height: 32px; padding: 0 10px; border-radius: 999px; display: grid; place-items: center; white-space: nowrap;
  font-size: 13.5px; font-variant-numeric: tabular-nums; color: #f2fbf9; background: var(--bl-ink);
}
.bl-root.is-guided .bl-guide { background: rgba(255,255,255,.8); }

.bl-card {
  position: absolute; z-index: 3; right: 40px; bottom: 40px; display: flex; align-items: center; gap: 14px;
  padding: 10px 18px 10px 10px; border-radius: 22px;
  background: rgba(255,255,255,.55); box-shadow: inset 0 0 0 1px rgba(255,255,255,.75), 0 18px 40px -22px rgba(15,59,58,.4);
  backdrop-filter: blur(16px) saturate(1.2); -webkit-backdrop-filter: blur(16px) saturate(1.2);
  animation: bl-rise 1.6s .45s cubic-bezier(.2,.8,.2,1) both;
}
.bl-photo { width: 64px; height: 64px; border-radius: 16px; background: center 30% / cover no-repeat; flex: none; }
.bl-card-body p { margin: 0; }
.bl-card-name { font-size: 15.5px; font-weight: 600; }
.bl-card-focus { font-size: 13.5px; color: var(--bl-ink-2); margin-top: 1px !important; }
.bl-card-slot { display: flex; align-items: center; gap: 7px; font-size: 13.5px; margin-top: 6px !important; color: var(--bl-ink-2); }
.bl-card-slot span { width: 7px; height: 7px; border-radius: 50%; background: #1fae7a; box-shadow: 0 0 0 3px rgba(31,174,122,.18); }
.bl-card-slot strong { color: var(--bl-ink); font-weight: 600; }

@container (max-width: 1180px) {
  .bl-links { display: none; }
}
@container (max-width: 900px) {
  .bl-title { font-size: 7.4cqi; }
  .bl-t1 { top: 14%; }
  .bl-t2 { top: calc(14% + 7.6cqi); right: auto; left: 40px; }
  .bl-scene { --bl-fs: 58cqi; --bl-fy: 47%; --bl-wy: 76%; }
  .bl-guide { bottom: auto; top: calc(76% - 23px); }
  .bl-left { width: auto; right: 40px; }
  .bl-left p { display: none; }
  .bl-card { left: 40px; right: 40px; bottom: 112px; }
}
@container (max-width: 560px) {
  .bl-nav { inset: 18px 20px auto; }
  .bl-login { display: none; }
  .bl-title { font-size: 10cqi; line-height: 1.02; }
  .bl-t1 { left: 20px; top: 88px; }
  .bl-t2 { left: 20px; top: calc(88px + 10.2cqi); }
  .bl-scene { --bl-fs: 90cqi; --bl-fy: 45.5%; --bl-wy: 71.5%; }
  .bl-guide { top: calc(71.5% - 21px); height: 42px; font-size: 14px; }
  .bl-petal-a { left: 74%; top: 66%; width: 15cqi; --f: .6px; }
  .bl-petal-b { right: -22cqi; top: 21%; width: 50cqi; --f: 4px; }
  .bl-petal-c { left: -17cqi; top: 60%; width: 40cqi; --f: 3px; }
  .bl-left { left: 20px; right: 20px; bottom: 20px; }
  .bl-actions { margin-top: 0; }
  .bl-actions .bl-btn { flex: 1; justify-content: center; }
  .bl-note { display: none; }
  .bl-card { left: 20px; right: 20px; bottom: 86px; padding: 8px 14px 8px 8px; }
  .bl-photo { width: 52px; height: 52px; border-radius: 13px; }
}
@media (prefers-reduced-motion: reduce) {
  .bl-root { --bl-b: .8; }
  .bl-flower, .bl-title span, .bl-left, .bl-card, .bl-far, .bl-mist, .bl-wisp, .bl-petal { animation: none; }
  .bl-petal { transform: rotate(var(--r)); }
}
`;
