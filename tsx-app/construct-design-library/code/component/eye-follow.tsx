"use client";
// Construct Design · eye-follow. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=eye-follow

/**
 * EYE FOLLOW
 *
 * A small vinyl creature for an assistant, an empty state or a 404: a low,
 * wide body with two eye domes standing up out of it, real eyeballs in
 * them, and a mind of its own.
 *
 *  · Its pupils follow the pointer anywhere on the page, and widen when you
 *    come close. The domes lean after them and the body tilts: a head turn.
 *  · It blinks with real lids, one eye a hair after the other.
 *  · Rush the pointer past it and it winces.
 *  · Circle it a couple of times and it gets dizzy: spirals for pupils, a
 *    sway, then it shakes its head and blinks it off.
 *  · Press it and it squashes with its eyes squeezed shut; let go and it
 *    jumps (the longer you held, the higher), lands like jelly and grins.
 *  · Tab around the page and it looks at whatever has focus.
 *
 * Drawn in SVG, no images. Change the colour and it is a different toy.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <EyeFollow skin="#17181a" top="none" />
 *
 * Props
 *   skin     the body colour                                "#17181a"
 *   top      what's on its head: "sprout" (an antenna) | "none"   "none"
 *   label    what a screen reader hears                     "A little creature that watches the pointer"
 *   onPress  called when it is pressed
 *   sound    a squish, a pop and a landing                  true
 *   autoplay a fly keeps it busy while nobody is around     true
 *
 * Self-play: when the pointer has been still for a few seconds (and the
 * creature is on screen) a fly turns up. The eyes chase it around; now and
 * then it lands between them, the eyes cross, it blinks twice and shakes
 * the fly off with a grin. No sound. Move the pointer anywhere and the fly
 * is gone: it is watching you again. The fly is a 6px dot that roams a
 * little outside the creature's own box (it never takes clicks);
 * autoplay={false} removes it.
 *
 * The pointer and focus listeners are attached only while it is on screen,
 * and removed on unmount.
 *
 * Keyboard: Tab to it and it looks right at you; hold Space or Enter to
 * squash it, let go and it jumps. Reduced motion: the eyes still follow
 * (that is the point) but jump instead of easing; no blink, lean, jump,
 * dizziness or fly.
 */

import { useCallback, useEffect, useId, useRef, type CSSProperties } from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
function useBlip(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (b: Blip) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

type Props = {
  skin?: string;
  top?: "sprout" | "none";
  label?: string;
  onPress?: () => void;
  sound?: boolean;
  autoplay?: boolean;
};

// The drawing's own units: viewBox 200 × 196, the ground at y = 176.
const EYES = [
  [69, 82],
  [131, 82],
] as const;
const REACH = 9.5; // how far a pupil can travel inside its eye
// The body: a low loaf, wider than it is tall. The two eye domes stand on it.
const BODY = "M28 140C28 104 44 88 70 88L130 88C156 88 172 104 172 140C172 166 160 176 134 176L66 176C40 176 28 166 28 140Z";
// What its pupils turn into when it is dizzy: two and a bit turns of a spiral.
const SPIRAL = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 56; i++) {
    const t = (i / 56) * 2.3;
    const r = 0.6 + 4.6 * t;
    const a = t * Math.PI * 2;
    pts.push(`${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`);
  }
  return `M${pts.join("L")}`;
})();

type Mood = "" | "happy" | "squint" | "dizzy" | "wow";

export default function EyeFollow({
  skin = "#17181a",
  top = "none",
  label = "A little creature that watches the pointer",
  onPress,
  sound = true,
  autoplay = true,
}: Props) {
  const blip = useBlip(sound);
  const blipRef = useRef(blip);
  blipRef.current = blip;
  const pressRef = useRef(onPress);
  pressRef.current = onPress;
  const gid = useId().replace(/:/g, "");
  const root = useRef<HTMLButtonElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const domes = useRef<(SVGGElement | null)[]>([]);
  const pupils = useRef<(SVGGElement | null)[]>([]);
  const mouth = useRef<SVGGElement>(null);
  const body = useRef<SVGGElement>(null);
  const floor = useRef<SVGEllipseElement>(null);
  const sprout = useRef<SVGGElement>(null);
  const fly = useRef<HTMLSpanElement>(null);
  const hand = useRef({ down: () => {}, up: () => {} });
  const pale = light(skin);
  // lids' edges, the mouth: white on a dark skin, ink on a light one
  const line = pale ? "#17181a" : "#ffffff";

  useEffect(() => {
    const el = root.current;
    const pic = svg.current;
    if (!el || !pic) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let still = motion.matches;
    // Where it is looking, in page pixels; null = straight at you.
    let target: [number, number] | null = null;
    // Current and wanted: two pupils (x, y), then how far the domes lean (x, y).
    const now = [0, 0, 0, 0, 0, 0];
    const want = now.slice();
    // The body is jelly on springs: squash, tilt, a jump, the antenna.
    const b = { sq: 0, vsq: 0, y: 0, vy: 0, air: false, tilt: 0, vtilt: 0, lean: 0, pupil: 1, wantPupil: 1, ant: 0, vant: 0 };
    let mood: Mood = "";
    let moodT = 0;
    let held = false;
    let heldAt = 0;
    let dizzyUntil = 0;
    let dizzyT = 0;
    let spin = 0; // how far round it the pointer has gone lately, in radians
    let lastAng: number | null = null;
    let lastMove = 0;
    let lastXY: [number, number] | null = null;
    let raf = 0;
    let last = performance.now();
    let clock = 0;
    let blinkT = 0;
    let unblinkT = 0;
    let listening = false;

    const setMood = (m: Mood, ms?: number) => {
      window.clearTimeout(moodT);
      mood = m;
      el.dataset.mood = m;
      b.wantPupil = m === "wow" ? 0.72 : 1;
      if (ms) moodT = window.setTimeout(() => setMood(""), ms);
    };

    // SELF-PLAY state: the fly's place (px from the creature's centre), what
    // it is doing (0 buzzing about, 1 sitting between the eyes) and for how long.
    const bug = { on: false, x: 0, y: 0, phase: 0, t: 0, clock: 0, raf: 0, last: 0, idle: 0, blinks: 0 };
    let cross = false; // the fly is on its nose: both eyes turn in

    const aimAt = () => {
      if (performance.now() < dizzyUntil) return;
      const r = pic.getBoundingClientRect();
      const k = r.width / 200; // page px per drawing unit
      if (cross) {
        want.splice(0, 6, 7.5, 5, -7.5, 5, 0, 1);
        b.lean = 0;
        return;
      }
      if (!target || !k) {
        want.fill(0);
        b.lean = 0;
        return;
      }
      EYES.forEach(([ex, ey], i) => {
        const dx = target![0] - (r.left + ex * k);
        const dy = target![1] - (r.top + ey * k);
        const d = Math.hypot(dx, dy) || 1;
        const m = Math.min(REACH, d / (13 * k));
        want[i * 2] = (dx / d) * m;
        want[i * 2 + 1] = (dy / d) * m;
      });
      // The domes slide toward the target and the body tilts a little: a head turn.
      const dx = target[0] - (r.left + r.width / 2);
      const dy = target[1] - (r.top + r.height * 0.45);
      const d = Math.hypot(dx, dy) || 1;
      const m = Math.min(5, d / (30 * k));
      want[4] = (dx / d) * m;
      want[5] = (dy / d) * m * 0.6;
      b.lean = Math.max(-5, Math.min(5, dx / (26 * k)));
    };

    const paint = () => {
      const lx = still ? 0 : now[4];
      const ly = still ? 0 : now[5];
      for (let i = 0; i < 2; i++) {
        pupils.current[i]?.setAttribute("transform", `translate(${now[i * 2].toFixed(2)} ${now[i * 2 + 1].toFixed(2)}) scale(${b.pupil.toFixed(3)})`);
        domes.current[i]?.setAttribute("transform", `translate(${(lx * 0.55).toFixed(2)} ${(ly * 0.55).toFixed(2)})`);
      }
      mouth.current?.setAttribute("transform", `translate(${(100 + lx).toFixed(2)} ${(121 + ly).toFixed(2)})`);
      if (still) return;
      // in the air it stretches with its speed; on the ground the spring does the rest
      const sq = b.sq - (b.air ? Math.min(0.1, Math.abs(b.vy) / 5200) : 0);
      if (body.current) body.current.style.transform = `translateY(${b.y.toFixed(2)}px) rotate(${b.tilt.toFixed(2)}deg) scale(${(1 + sq).toFixed(4)}, ${(1 - sq).toFixed(4)})`;
      const up = Math.min(1, -b.y / 70);
      if (floor.current) {
        floor.current.style.transform = `scale(${(1 + sq * 1.4 - up * 0.42).toFixed(3)}, 1)`;
        floor.current.style.opacity = (0.13 - up * 0.07).toFixed(3);
      }
      sprout.current?.setAttribute("transform", `translate(100 74) rotate(${b.ant.toFixed(2)})`);
    };

    const frame = (t: number) => {
      const dt = Math.min(0.04, (t - last) / 1000);
      last = t;
      clock += dt;
      const dizzy = t < dizzyUntil;
      if (dizzy) {
        // the eyes roll, out of step with each other, and it sways on its feet
        const a = clock * 10;
        want.splice(0, 6, Math.cos(a) * 4.5, Math.sin(a) * 4.5, Math.cos(a + 2.2) * 4.5, Math.sin(a + 2.2) * 4.5, 0, 0);
        b.lean = Math.sin(clock * 5) * 9 * Math.min(1, (dizzyUntil - t) / 800);
      }
      const e = 1 - Math.exp(-dt * (dizzy ? 30 : 16));
      for (let i = 0; i < now.length; i++) now[i] += (want[i] - now[i]) * e;
      b.pupil += (b.wantPupil - b.pupil) * (1 - Math.exp(-dt * 10));
      // squash: an under-damped spring, so it wobbles like jelly
      b.vsq += (((held ? 0.13 : 0) - b.sq) * 300 - b.vsq * 12) * dt;
      b.sq += b.vsq * dt;
      b.vtilt += ((b.lean - b.tilt) * 130 - b.vtilt * 10) * dt;
      b.tilt += b.vtilt * dt;
      if (b.air) {
        b.vy += 1900 * dt;
        b.y += b.vy * dt;
        if (b.y >= 0) {
          // landed: the fall goes into the squash
          b.vsq += Math.min(3.4, b.vy * 0.0058);
          b.y = 0;
          b.vy = 0;
          b.air = false;
          blipRef.current({ f: 190, noise: true, d: 0.045, g: 0.05 });
          setMood("happy", 620);
        }
      }
      // the antenna lags behind whatever the body does
      b.vant += ((-b.vtilt * 0.16 + b.vy * 0.03 - b.ant) * 90 - b.vant * 5) * dt;
      b.ant += b.vant * dt;
      paint();
      raf = requestAnimationFrame(frame);
    };
    const update = () => {
      aimAt();
      if (!still) return;
      for (let i = 0; i < now.length; i++) now[i] = want[i];
      b.pupil = b.wantPupil;
      paint();
    };

    // Blinks at uneven intervals, sometimes a double blink.
    function blink(once?: boolean) {
      el!.dataset.blink = "true";
      unblinkT = window.setTimeout(() => {
        el!.dataset.blink = "false";
        if (!once && Math.random() < 0.22) unblinkT = window.setTimeout(blink, 150);
      }, 120);
    }
    const schedule = () => {
      blinkT = window.setTimeout(() => {
        if (!still && mood === "") blink();
        schedule();
      }, 1700 + Math.random() * 3200);
    };

    // The fly leaves the moment a person does anything, and comes back when
    // the pointer has been still (and off the creature) for a while.
    const shoo = () => {
      window.clearTimeout(bug.idle);
      if (!bug.on) return;
      bug.on = false;
      cancelAnimationFrame(bug.raf);
      cross = false;
      if (fly.current) fly.current.dataset.on = "false";
    };
    const buzz = (t: number) => {
      const dt = Math.min(0.05, (t - bug.last) / 1000);
      bug.last = t;
      bug.clock += dt;
      bug.t += dt;
      const r = pic.getBoundingClientRect();
      const W = r.width;
      let gx = 0;
      let gy = -W * 0.03; // between the eyes
      if (bug.phase === 0) {
        // two sines per axis: wide lazy loops with a nervous wobble on top
        gx = W * (0.62 * Math.sin(bug.clock * 1.15) + 0.2 * Math.sin(bug.clock * 3.7 + 1));
        gy = W * (-0.16 + 0.34 * Math.cos(bug.clock * 1.6 + 0.5) + 0.11 * Math.sin(bug.clock * 4.9));
        if (bug.t > 5.4) Object.assign(bug, { phase: 1, t: 0, blinks: 0 });
      } else {
        if (bug.t > 0.4) cross = true;
        if ((bug.t > 1 && bug.blinks === 0) || (bug.t > 1.3 && bug.blinks === 1)) {
          bug.blinks++;
          blink(true);
        }
        if (bug.t > 1.75) {
          // shake it off: a head shake, a grin, and the fly is away again
          Object.assign(bug, { phase: 0, t: 0 });
          cross = false;
          b.vtilt += 230;
          setMood("happy", 800);
        }
      }
      const e = 1 - Math.exp(-dt * (bug.phase ? 5 : 8));
      bug.x += (gx - bug.x) * e;
      bug.y += (gy - bug.y) * e;
      if (fly.current) fly.current.style.transform = `translate(${bug.x.toFixed(1)}px, ${bug.y.toFixed(1)}px)`;
      target = [r.left + W / 2 + bug.x, r.top + r.height / 2 + bug.y];
      update();
      bug.raf = requestAnimationFrame(buzz);
    };
    const arm = (wait: number) => {
      window.clearTimeout(bug.idle);
      if (!autoplay || still || !listening) return;
      bug.idle = window.setTimeout(() => {
        if (bug.on) return;
        if (el.matches(":hover") || el.matches(":focus-visible") || document.hidden || performance.now() < dizzyUntil) return arm(2500);
        const W = pic.getBoundingClientRect().width;
        Object.assign(bug, { on: true, x: W * 0.95, y: -W * 0.5, phase: 0, t: 0, last: performance.now() });
        if (fly.current) fly.current.dataset.on = "true";
        bug.raf = requestAnimationFrame(buzz);
      }, wait);
    };

    const goDizzy = () => {
      dizzyUntil = performance.now() + 2500;
      spin = 0;
      setMood("dizzy");
      blipRef.current({ f: 760, to: 300, d: 0.06, g: 0.035, type: "triangle" });
      window.clearTimeout(dizzyT);
      dizzyT = window.setTimeout(() => {
        // enough: shake the head, blink twice, and look for you again
        dizzyUntil = 0;
        setMood("");
        b.vtilt += 260;
        blink(true);
        unblinkT = window.setTimeout(() => blink(true), 300);
        update();
      }, 2500);
    };

    const onMove = (e: PointerEvent) => {
      shoo();
      arm(3500);
      target = [e.clientX, e.clientY];
      const r = pic.getBoundingClientRect();
      const W = r.width || 1;
      const dx = e.clientX - (r.left + W / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      const gap = Math.max(1, e.timeStamp - lastMove);
      if (mood !== "wow") b.wantPupil = d < W * 0.6 ? 1.22 : d > W * 2.6 ? 0.9 : 1;
      const calm = !still && !held && !b.air && performance.now() > dizzyUntil;
      if (calm && e.type === "pointermove") {
        // rushed past: a wince
        if (lastXY && mood === "" && d < W * 1.5 && Math.hypot(e.clientX - lastXY[0], e.clientY - lastXY[1]) / gap > 3.4) setMood("squint", 420);
        // going round and round it: the turns add up, and leak away when you stop
        spin *= Math.exp(-gap / 2600);
        const ang = Math.atan2(dy, dx);
        if (lastAng !== null && d > W * 0.3 && d < W * 3) {
          let da = ang - lastAng;
          if (da > Math.PI) da -= Math.PI * 2;
          if (da < -Math.PI) da += Math.PI * 2;
          if (Math.abs(da) < 1.2) spin += da;
        }
        lastAng = ang;
        if (Math.abs(spin) > Math.PI * 3) goDizzy();
      }
      lastMove = e.timeStamp;
      lastXY = [e.clientX, e.clientY];
      update();
    };
    const onFocus = (e: FocusEvent) => {
      const t = e.target;
      if (!(t instanceof Element)) return;
      shoo();
      arm(3500);
      if (t === el) target = null; // focused itself: it looks right at you
      else {
        const r = t.getBoundingClientRect();
        target = [r.left + r.width / 2, r.top + r.height / 2];
      }
      update();
    };
    // Scrolling moves it under a still pointer: look again.
    const onScroll = () => target && update();

    hand.current.down = () => {
      if (held || b.air) return;
      held = true;
      heldAt = performance.now();
      shoo();
      window.clearTimeout(dizzyT);
      dizzyUntil = 0;
      setMood("happy");
      blipRef.current({ f: 300, to: 190, d: 0.05, g: 0.04 });
      pressRef.current?.();
    };
    hand.current.up = () => {
      if (!held) return;
      held = false;
      arm(3500);
      if (still) return setMood("");
      // let go: it jumps, higher the longer it was held down
      b.air = true;
      b.vy = -(300 + Math.min(520, performance.now() - heldAt) * 0.3);
      b.vsq -= 1.5;
      setMood("wow");
      blipRef.current({ f: 420, to: 820, d: 0.05, g: 0.04 });
      update();
    };

    const listen = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        window.addEventListener("pointermove", onMove, { passive: true });
        window.addEventListener("pointerdown", onMove, { passive: true });
        window.addEventListener("focusin", onFocus);
        window.addEventListener("scroll", onScroll, { passive: true, capture: true });
      } else {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onMove);
        window.removeEventListener("focusin", onFocus);
        window.removeEventListener("scroll", onScroll, { capture: true });
      }
      window.clearTimeout(blinkT);
      cancelAnimationFrame(raf);
      raf = 0;
      if (on) {
        schedule();
        arm(900);
        if (!still) {
          last = performance.now();
          raf = requestAnimationFrame(frame);
        }
      } else shoo();
    };
    const io = new IntersectionObserver(([e]) => listen(e.isIntersecting));
    io.observe(el);
    const onMotion = () => {
      still = motion.matches;
      shoo();
      const was = listening;
      listen(false);
      if (still) {
        target = null;
        Object.assign(b, { sq: 0, vsq: 0, y: 0, vy: 0, air: false, tilt: 0, vtilt: 0, ant: 0, vant: 0 });
        if (body.current) body.current.style.transform = "";
        setMood("");
      }
      listen(was);
      update();
    };
    motion.addEventListener("change", onMotion);
    paint();
    return () => {
      listen(false);
      shoo();
      io.disconnect();
      motion.removeEventListener("change", onMotion);
      cancelAnimationFrame(raf);
      window.clearTimeout(blinkT);
      window.clearTimeout(unblinkT);
      window.clearTimeout(moodT);
      window.clearTimeout(dizzyT);
    };
  }, [autoplay]);

  return (
    <>
      <style>{css}</style>
      <button
        ref={root}
        type="button"
        className="eyf"
        data-mood=""
        data-blink="false"
        aria-label={label}
        style={{ "--skin": skin, "--line": line, "--gloss": pale ? "rgba(255,255,255,.6)" : "rgba(255,255,255,.2)" } as CSSProperties}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          hand.current.down();
        }}
        onPointerUp={() => hand.current.up()}
        onPointerCancel={() => hand.current.up()}
        onKeyDown={(e) => {
          if ((e.key === " " || e.key === "Enter") && !e.repeat) {
            e.preventDefault();
            hand.current.down();
          }
        }}
        onKeyUp={(e) => (e.key === " " || e.key === "Enter") && hand.current.up()}
        onBlur={() => hand.current.up()}
        onContextMenu={(e) => e.preventDefault()}
      >
        <svg ref={svg} className="eyf-svg" viewBox="0 0 200 196" aria-hidden>
          <defs>
            <linearGradient id={`${gid}-shade`} gradientUnits="userSpaceOnUse" x1="0" y1="124" x2="0" y2="178">
              <stop offset="0" stopColor="#000" stopOpacity="0" />
              <stop offset="1" stopColor="#000" stopOpacity={pale ? 0.16 : 0.5} />
            </linearGradient>
            <clipPath id={`${gid}-eye`}>
              <circle r="22.200" />
            </clipPath>
          </defs>
          <ellipse ref={floor} className="eyf-floor" cx="100" cy="180" rx="66" ry="5" />
          <g ref={body} className="eyf-body">
            {top === "sprout" && (
              <g ref={sprout} transform="translate(100 74)">
                <path d="M0 2V-28" stroke={skin} strokeWidth="5" strokeLinecap="round" fill="none" />
                <circle cy="-32" r="7.5" fill={skin} />
                <path className="eyf-gloss" d="M-4 -34.500A4.500 4.500 0 0 1 -0.500 -36.800" />
              </g>
            )}
            <path d={BODY} fill={skin} />
            <path d={BODY} fill={`url(#${gid}-shade)`} />
            <path className="eyf-gloss" d="M38.500 131C39 113 47 101 62 97.500" />
            {EYES.map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <g ref={(n) => void (domes.current[i] = n)}>
                  <circle r="33" fill={skin} />
                  <path className="eyf-gloss" d="M-26.500 -8A27.500 27.500 0 0 1 -11 -25.200" />
                  <circle r="21" fill="#fff" />
                  <g clipPath={`url(#${gid}-eye)`}>
                    <g ref={(n) => void (pupils.current[i] = n)}>
                      <g className="eyf-pupil">
                        <circle r="10.500" fill="#0c0d0f" />
                        <circle cx="-3.600" cy="-3.800" r="3.100" fill="#fff" />
                      </g>
                      <path className="eyf-spiral" d={SPIRAL} />
                    </g>
                    <g className={i ? "eyf-up eyf-late" : "eyf-up"}>
                      <rect x="-24" y="-67" width="48" height="45" fill={skin} />
                      <path d="M-23 -22H23" stroke={line} strokeWidth="2.600" opacity={pale ? 0.7 : 0.5} />
                    </g>
                    <circle className="eyf-low" cy="52" r="30" fill={skin} />
                  </g>
                </g>
              </g>
            ))}
            <g ref={mouth} transform="translate(100 121)">
              <path className="eyf-smile" d="M-9 -3Q0 7.500 9 -3" stroke={line} />
              <ellipse className="eyf-oh" rx="4.200" ry="5.200" fill={line} />
            </g>
          </g>
        </svg>
        {/* SELF-PLAY: the fly. Delete it (and `bug` above) if you never want one. */}
        <span ref={fly} className="eyf-fly" data-on="false" aria-hidden>
          <span className="eyf-bug" />
        </span>
      </button>
    </>
  );
}

/** True when a #rrggbb colour is light enough to want dark lines on it. */
function light(c: string) {
  if (!/^#[0-9a-f]{6}$/i.test(c.trim())) return false;
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.trim().slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.6;
}

const css = `
.eyf {
  --skin: #17181a;
  position: relative;
  display: block;
  width: clamp(170px, 50%, 270px);
  padding: 0;
  border: 0;
  border-radius: 40px;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  -webkit-touch-callout: none;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
}
.eyf:focus-visible { outline: 2px solid var(--skin); outline-offset: 8px; }
.eyf-svg { display: block; width: 100%; height: auto; overflow: visible; }
.eyf-floor { fill: #000; opacity: 0.13; filter: blur(3px); transform-box: fill-box; transform-origin: center; }
.eyf-body { transform-box: view-box; transform-origin: 100px 176px; will-change: transform; }
/* a hard little highlight, like light on vinyl */
.eyf-gloss { fill: none; stroke: var(--gloss); stroke-width: 3.4; stroke-linecap: round; }

/* The lids are real: the upper one comes down, the cheek comes up. */
.eyf-up, .eyf-low { transition: transform 170ms cubic-bezier(.3, 0, .3, 1); }
.eyf[data-mood="squint"] .eyf-up { transform: translateY(18px); }
.eyf[data-mood="squint"] .eyf-low { transform: translateY(-10px); }
.eyf[data-mood="dizzy"] .eyf-up { transform: translateY(9px); }
.eyf[data-mood="wow"] .eyf-up { transform: translateY(-2px); }
/* happy: the cheeks push up until only an arch of each eye is left */
.eyf[data-mood="happy"] .eyf-up { transform: translateY(1px); }
.eyf[data-mood="happy"] .eyf-low { transform: translateY(-27px); transition: transform 300ms cubic-bezier(.3, 1.6, .5, 1); }
/* a blink: down fast, up slower, the second eye a hair late */
.eyf[data-blink="true"] .eyf-up { transform: translateY(44px); transition-duration: 70ms; }
.eyf[data-blink="true"] .eyf-late { transition-delay: 26ms; }

.eyf-pupil { transition: opacity 90ms ease; }
.eyf[data-mood="happy"] .eyf-pupil, .eyf[data-mood="dizzy"] .eyf-pupil { opacity: 0; }
.eyf-spiral { fill: none; stroke: #0c0d0f; stroke-width: 2.8; stroke-linecap: round; opacity: 0; }
.eyf[data-mood="dizzy"] .eyf-spiral { opacity: 1; animation: eyf-spin 620ms linear infinite; }
@keyframes eyf-spin { to { transform: rotate(-360deg); } }

.eyf-smile, .eyf-oh { opacity: 0; transform: scale(0.3); transition: opacity 110ms ease, transform 300ms cubic-bezier(.3, 1.7, .5, 1); }
.eyf-smile { fill: none; stroke-width: 4.6; stroke-linecap: round; }
.eyf[data-mood="happy"] .eyf-smile, .eyf[data-mood="wow"] .eyf-oh, .eyf[data-mood="dizzy"] .eyf-oh { opacity: 1; transform: none; }

/* The fly: a dot with two wings that picks the opposite of whatever is
   behind it, so it shows on the page and on the creature alike. It arrives
   and leaves with a pop, never a fade. */
.eyf-fly { position: absolute; left: 50%; top: 50%; width: 0; height: 0; pointer-events: none; mix-blend-mode: difference; will-change: transform; }
.eyf-bug {
  position: absolute; left: -3px; top: -3px;
  width: 6px; height: 6px; border-radius: 50%;
  background: #e9e9e9;
  transform: scale(0);
  transition: transform 160ms cubic-bezier(.5, 0, .9, .4);
}
.eyf-fly[data-on="true"] .eyf-bug { transform: none; transition: transform 420ms cubic-bezier(.3, 1.7, .5, 1); }
.eyf-bug::before, .eyf-bug::after {
  content: "";
  position: absolute; top: -2.5px;
  width: 6px; height: 3.5px; border-radius: 50%;
  background: #e9e9e9; opacity: .55;
  animation: eyf-wing 70ms linear infinite alternate;
}
.eyf-bug::before { right: 3px; transform-origin: 100% 100%; }
.eyf-bug::after { left: 3px; transform-origin: 0 100%; --d: -1; }
@keyframes eyf-wing { from { transform: rotate(calc(var(--d, 1) * 28deg)); } to { transform: rotate(calc(var(--d, 1) * -24deg)); } }

@media (prefers-reduced-motion: reduce) {
  .eyf-fly { display: none; }
  .eyf-body { transform: none !important; }
  .eyf-up, .eyf-low, .eyf-smile, .eyf-oh { transition: none; }
  .eyf[data-blink="true"] .eyf-up { transform: none; }
  .eyf[data-mood="dizzy"] .eyf-spiral { animation: none; }
}
`;
