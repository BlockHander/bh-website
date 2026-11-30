"use client";
// Construct Design · rolling-counter. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=rolling-counter

/**
 * ROLLING COUNTER
 *
 * A step-count widget built like an odometer. The day's steps sit huge in
 * the middle, with how far you are toward the goal under it and a hairline
 * that fills to it in ink, its head following the count. A small flame up
 * top keeps the streak. Drag up or down on the number and it runs: every digit
 * sits on its own reel, the ones spin, the tens tick over only when the ones
 * pass 9, and so on up. Flick it and it keeps rolling, slows, and each reel
 * springs into place a beat after the one below it. Digits that don't change
 * never move. Left alone on screen, it counts itself up a few dozen steps
 * every couple of seconds, and starts a new day once it's well past the goal.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <RollingCounter label="Steps" value={8240} goal={10000} onChange={(n) => save(n)} />
 *
 * Props
 *   value     where the number starts (0–999,999)        8240
 *   goal      what the line fills to                     10000
 *   label     what is being counted                      "Steps"
 *   streak    days in a row the goal was met (0 hides it) 12
 *   tone      the dot, the line and the focus ring        "#17181a"
 *   autoplay  counts itself up while nobody's there      true
 *   onChange  called with the number once it settles (only for a person's
 *             input, never for the autoplay demo)
 *   sound     an odometer click as the count turns under your hand (never for
 *             the autoplay; silent under <html data-cd-mute="1">)  true
 *
 * Autoplay: only while it's on screen, nobody's pointing at it and nothing in
 * it has focus. It stops the moment a pointer comes in or it gets focus, and
 * starts again 1.5s after they leave. Grab it mid-roll and it stays under
 * your hand. Remove it with autoplay={false}.
 *
 * Keyboard: the number is a spin button. Arrow Up/Down move by one,
 * Page Up/Down by a hundred, Shift + arrow by ten. The scroll wheel rolls it
 * while the pointer is over the number (and only then). Touch: drag it; the
 * page won't scroll under the number.
 * Reduced motion: no autoplay, no momentum and no springs, the reels change in place.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";

type Props = {
  value?: number;
  streak?: number;
  goal?: number;
  tone?: string;
  label?: string;
  autoplay?: boolean;
  onChange?: (value: number) => void;
  sound?: boolean;
};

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


const REELS = 6; // up to 999,999
const MAX = 10 ** REELS - 1;
const LINE = 1.1; // the window a digit shows through, in em
const STEP = 1.4; // digits' spacing on the reel: wider than the window, so mid-turn one fades out as the next fades in
const TAU_COAST = 0.2; // seconds for a flick to lose two thirds of its speed

const clampInt = (n: number) => Math.min(MAX, Math.max(0, Math.round(Number.isFinite(n) ? n : 0)));
const fmt = (n: number) => n.toLocaleString("en-US");
/** "of 10,000 · 82%" */
const pctOf = (n: number, goal: number) => `${Math.floor((n / goal) * 100)}%`;
const ofGoal = (n: number, goal: number) => `of ${fmt(goal)} · ${pctOf(n, goal)}`;

// A fine film grain for the card: fractal noise as a tiny SVG, a few percent dark.
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 -.45'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23g)' opacity='.06'/%3E%3C/svg%3E")`;
// An average stride and burn, for the small print under the line.
const km = (n: number) => `${(n * 0.00074).toFixed(1)} km`;
const kcal = (n: number) => `${fmt(Math.round(n * 0.04))} kcal`;

/**
 * Where reel i should be for a (continuous) value, odometer style: the ones
 * reel IS the value; every reel above it only turns while the reel below
 * goes from 9 to 0.
 */
function reelTarget(raw: number, i: number) {
  if (i === 0) return raw;
  const p = 10 ** i;
  const base = Math.floor(raw / p);
  const carry = Math.min(1, Math.max(0, raw - base * p - (p - 1)));
  return base + carry * carry * (3 - 2 * carry);
}

export default function RollingCounter({ value = 8240, streak = 12, goal: goalProp = 10000, tone = "#17181a", label = "Steps", autoplay = true, onChange, sound = true }: Props) {
  const blip = useBlip(sound);
  const click = useRef({ whole: -1, at: 0 }); // the odometer click, thinned so a fast roll purrs
  const start = clampInt(value);
  const goal = Math.max(1, Math.round(goalProp));
  const [settled, setSettled] = useState(start);
  const goalRef = useRef(goal);
  goalRef.current = goal;

  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLDivElement>(null);
  const reels = useRef<(HTMLSpanElement | null)[]>([]);
  const cols = useRef<(HTMLSpanElement | null)[]>([]);
  const comma = useRef<HTMLSpanElement>(null);
  const sub = useRef<HTMLSpanElement>(null);
  const pct = useRef<HTMLElement>(null);
  const fill = useRef<HTMLSpanElement>(null); // the line; its fill and head follow --w
  const dist = useRef<HTMLSpanElement>(null);
  const burn = useRef<HTMLSpanElement>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const st = useRef({
    raw: start, // the value the hand is moving, continuous
    v: 0, // its speed, units per second
    phase: "rest" as "rest" | "drag" | "coast" | "settle",
    goal: start,
    pos: Array.from({ length: REELS }, (_, i) => reelTarget(start, i)),
    vel: Array.from({ length: REELS }, () => 0),
    blur: Array.from({ length: REELS }, () => 0),
    shownLen: String(start).length,
    subText: "",
    fillW: -1,
    demo: false, // true while the autoplay is the one moving it
    reduced: false,
    raf: 0,
    last: 0,
    drag: null as null | { id: number; y: number; t: number; samples: [number, number][] },
  });

  const paint = () => {
    const s = st.current;
    const n = Math.floor(Math.max(0, s.raw) + 1e-6);
    const len = String(Math.min(MAX, n)).length;
    for (let i = 0; i < REELS; i++) {
      const col = cols.current[i];
      const reel = reels.current[i];
      if (!col || !reel) continue;
      const m = ((s.pos[i] % 10) + 10) % 10;
      col.style.transform = `translate3d(0, ${(-m * STEP).toFixed(4)}em, 0)`;
      // A reel turning fast smears a little, like the real thing.
      const b = s.reduced ? 0 : Math.min(2.2, Math.max(0, Math.abs(s.vel[i]) - 9) / 26);
      if (Math.abs(b - s.blur[i]) > 0.08 || (b === 0 && s.blur[i] !== 0)) {
        s.blur[i] = b;
        col.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : "";
      }
    }
    if (len !== s.shownLen) {
      s.shownLen = len;
      reels.current.forEach((r, i) => r?.setAttribute("data-on", String(i < len)));
      comma.current?.setAttribute("data-on", String(len > 3));
    }
    const g = goalRef.current;
    const whole = Math.round(Math.max(0, s.raw));
    if (whole !== click.current.whole) {
      const t = performance.now();
      if (click.current.whole >= 0 && !s.demo && t - click.current.at > 30) {
        click.current.at = t;
        blip({ f: 3200, d: 0.011, g: 0.022, noise: true });
      }
      click.current.whole = whole;
    }
    const text = ofGoal(whole, g);
    if (text !== s.subText) {
      s.subText = text;
      if (sub.current) sub.current.textContent = `of ${fmt(g)} · `;
      if (pct.current) pct.current.textContent = pctOf(whole, g);
      if (dist.current) dist.current.textContent = km(whole);
      if (burn.current) burn.current.textContent = kcal(whole);
    }
    // the line follows the hand continuously, not just whole steps
    const w = Math.min(1, Math.max(0, s.raw / g));
    if (Math.abs(w - s.fillW) > 0.0005) {
      s.fillW = w;
      fill.current?.style.setProperty("--w", `${(w * 100).toFixed(2)}%`);
    }
  };

  const commit = (n: number) => {
    setSettled(n);
    if (!st.current.demo) onChangeRef.current?.(n);
  };

  const tick = (now: number) => {
    const s = st.current;
    let dt = Math.min(0.034, (now - s.last) / 1000);
    s.last = now;
    while (dt > 1e-6) {
      const h = Math.min(dt, 1 / 240);
      dt -= h;
      if (s.phase === "coast") {
        s.raw += s.v * h;
        s.v *= Math.exp(-h / TAU_COAST);
        if (s.raw <= 0 || s.raw >= MAX) {
          s.raw = Math.min(MAX, Math.max(0, s.raw));
          s.v = 0;
        }
        if (Math.abs(s.v) < 24) {
          s.phase = "settle";
          s.goal = clampInt(s.raw);
        }
      } else if (s.phase === "settle") {
        // critically damped: the value glides onto the whole number, the reels do the bouncing
        const k = 260;
        s.v += (-k * (s.raw - s.goal) - 2 * Math.sqrt(k) * s.v) * h;
        s.raw += s.v * h;
        if (Math.abs(s.raw - s.goal) < 0.002 && Math.abs(s.v) < 0.05) {
          s.raw = s.goal;
          s.v = 0;
          s.phase = "rest";
          commit(s.goal);
        }
      }
      // Every reel on its own spring; the higher the reel, the heavier it is,
      // so a carry ripples up the number instead of landing all at once.
      for (let i = 0; i < REELS; i++) {
        const k = 900 / (1 + i * 0.35);
        const c = 2 * 0.62 * Math.sqrt(k);
        const target = reelTarget(s.raw, i);
        s.vel[i] += (-k * (s.pos[i] - target) - c * s.vel[i]) * h;
        s.pos[i] += s.vel[i] * h;
      }
    }
    paint();
    const still =
      s.phase === "rest" &&
      s.pos.every((p, i) => Math.abs(p - reelTarget(s.raw, i)) < 0.001 && Math.abs(s.vel[i]) < 0.01);
    if (still) {
      s.pos = s.pos.map((_, i) => reelTarget(s.raw, i));
      s.vel.fill(0);
      paint();
      s.raf = 0;
      return;
    }
    s.raf = requestAnimationFrame(tick);
  };

  const wake = () => {
    const s = st.current;
    if (s.reduced) {
      // No motion: the reels jump straight to where they belong.
      if (s.phase !== "drag") {
        s.raw = clampInt(s.raw);
        if (s.phase !== "rest") commit(s.raw);
        s.phase = "rest";
      }
      s.v = 0;
      s.pos = s.pos.map((_, i) => reelTarget(s.raw, i));
      s.vel.fill(0);
      paint();
      return;
    }
    if (s.raf) return;
    s.last = performance.now();
    s.raf = requestAnimationFrame(tick);
  };

  // Moves the number to a whole value (keys, a new `value`).
  const jumpTo = (n: number) => {
    const s = st.current;
    const next = clampInt(n);
    s.v = 0;
    s.goal = next;
    // A big jump glides there, so you watch the reels run; a small step
    // moves at once and the reels spring after it.
    if (Math.abs(next - s.raw) > 10 && !s.reduced) {
      s.phase = "settle";
      wake();
      return;
    }
    s.raw = next;
    const was = s.phase;
    s.phase = "rest";
    if (was !== "drag") commit(next);
    wake();
  };

  useEffect(() => {
    const s = st.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    s.reduced = mq.matches;
    const on = () => (s.reduced = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  // A new starting value from your controls: roll to it.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    jumpTo(start);
  }, [start]); // only a changed `value` should move it

  // Scroll wheel, while the pointer is over the number. Non-passive, so the
  // page doesn't scroll at the same time; nothing is caught when you're
  // elsewhere, because the event only fires on the number itself.
  const wheelRef = useRef((_: WheelEvent) => {});
  wheelRef.current = (e: WheelEvent) => {
    const s = st.current;
    if (s.phase === "drag") return;
    e.preventDefault();
    s.demo = false;
    const dy = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    s.raw = Math.min(MAX, Math.max(0, s.raw - dy * 0.35));
    s.v = 0;
    s.phase = "settle";
    s.goal = clampInt(s.raw);
    wake();
  };
  useEffect(() => {
    const el = num.current;
    if (!el) return;
    const fn = (e: WheelEvent) => wheelRef.current(e);
    el.addEventListener("wheel", fn, { passive: false });
    return () => el.removeEventListener("wheel", fn);
  }, []);

  // AUTOPLAY. `idle` is true while it's on screen, nobody's pointing at it and
  // nothing in it has focus (and motion is welcome).
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1500);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [autoplay]);

  // The demo: a few dozen more steps every ~2.2s; well past the goal, a new
  // day starts and the reels run back down.
  const jumpRef = useRef(jumpTo);
  jumpRef.current = jumpTo;
  useEffect(() => {
    if (!idle) return;
    let seed = 7;
    const rand = () => ((seed = (seed * 16807) % 2147483647) % 1000) / 1000;
    const go = () => {
      const s = st.current;
      if (s.phase === "drag") return;
      const g = goalRef.current;
      const from = s.phase === "settle" ? s.goal : Math.round(s.raw);
      let next = from + 24 + Math.round(rand() * 48);
      if (next > g * 1.24) next = Math.round(g * 0.14);
      s.demo = true;
      jumpRef.current(next);
    };
    const first = window.setTimeout(go, 700);
    const every = window.setInterval(go, 2200);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [idle]);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const s = st.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    // Taking over: the reels stay where they are and follow the hand from there.
    s.demo = false;
    s.phase = "drag";
    s.v = 0;
    s.drag = { id: e.pointerId, y: e.clientY, t: e.timeStamp, samples: [[e.timeStamp, s.raw]] };
    root.current?.setAttribute("data-grab", "true");
    wake();
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = st.current;
    const d = s.drag;
    if (!d || d.id !== e.pointerId) return;
    const dy = d.y - e.clientY; // up is more
    const dt = Math.max(1, e.timeStamp - d.t);
    // Gearing: slow drags move it one by one, fast ones throw it by thousands.
    const speed = Math.abs(dy) / dt; // px per ms
    const gain = Math.min(60, 0.5 + 16 * speed * speed);
    d.y = e.clientY;
    d.t = e.timeStamp;
    s.raw = Math.min(MAX, Math.max(0, s.raw + dy * gain));
    if (s.reduced) s.raw = Math.round(s.raw);
    d.samples.push([e.timeStamp, s.raw]);
    if (d.samples.length > 6) d.samples.shift();
    wake();
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = st.current;
    const d = s.drag;
    if (!d || d.id !== e.pointerId) return;
    s.drag = null;
    root.current?.setAttribute("data-grab", "false");
    const [t0, v0] = d.samples[0];
    const [t1, v1] = d.samples[d.samples.length - 1];
    const span = t1 - t0;
    const recent = e.timeStamp - t1 < 80;
    s.v = span > 0 && span < 200 && recent ? ((v1 - v0) / span) * 1000 : 0;
    s.v = Math.max(-60000, Math.min(60000, s.v));
    s.phase = Math.abs(s.v) > 5 ? "coast" : "settle";
    s.goal = clampInt(s.raw);
    if (s.reduced) {
      s.phase = "settle";
      wake();
      return;
    }
    wake();
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const s = st.current;
    if (s.phase === "drag") return;
    s.demo = false;
    const step = e.shiftKey ? 10 : 1;
    const map: Record<string, number> = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step, PageUp: 100, PageDown: -100 };
    const from = s.phase === "settle" ? s.goal : Math.round(s.raw);
    if (e.key in map) jumpTo(from + map[e.key]);
    else if (e.key === "Home") jumpTo(0);
    else if (e.key === "End") jumpTo(MAX);
    else return;
    e.preventDefault();
  };

  // What the server and the first paint show; afterwards the reels are moved
  // straight on the elements (see paint), so React never snaps them back.
  const [initial] = useState(() => ({
    len: String(start).length,
    digits: Array.from({ length: REELS }, (_, i) => Math.floor(start / 10 ** i) % 10),
    sub: `of ${fmt(goal)} · `,
    pct: pctOf(start, goal),
    fill: Math.min(1, start / goal),
  }));

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="rco" data-grab="false" style={{ "--tone": tone, "--grain": GRAIN } as CSSProperties}>
        <div className="rco-top">
          <span className="rco-label">
            <i aria-hidden />
            {label}
          </span>
          {streak > 0 ? (
            <span className="rco-streak">
              <svg viewBox="0 0 12 14" aria-hidden>
                <path d="M6.4.6c.3 2.2 1.5 3.4 2.7 4.7C10.3 6.6 11 8 11 9.4 11 12 8.8 13.6 6 13.6S1 12 1 9.4c0-1.7.8-3 1.9-3.9.2 1.2.8 2 1.7 2.4C4.2 5.6 4.9 2.6 6.4.6Z" />
                <path className="rco-core" d="M6 13.6c-1.4 0-2.4-.9-2.4-2.2 0-1.1.7-1.8 1.5-2.5.1.8.5 1.3 1.1 1.5.1-1 .6-1.8 1.3-2.4.3 1 1 1.7 1 3 0 1.5-1.1 2.6-2.5 2.6Z" />
              </svg>
              {streak}-day streak
            </span>
          ) : (
            <span className="rco-aside" aria-hidden>
              Today
            </span>
          )}
        </div>

        <div
          ref={num}
          className="rco-num"
          role="spinbutton"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={0}
          aria-valuemax={MAX}
          aria-valuenow={settled}
          aria-valuetext={`${fmt(settled)} ${ofGoal(settled, goal)}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={onKey}
        >
          <span className="rco-digits" aria-hidden>
            {Array.from({ length: REELS }, (_, k) => {
              const i = REELS - 1 - k; // left to right: hundred-thousands … ones
              return (
                <span key={i} className="rco-group">
                  <span
                    ref={(el) => {
                      reels.current[i] = el;
                    }}
                    className="rco-reel"
                    data-on={String(i < initial.len)}
                  >
                    <span
                      ref={(el) => {
                        cols.current[i] = el;
                      }}
                      className="rco-col"
                      style={{ transform: `translate3d(0, ${(-initial.digits[i] * STEP).toFixed(4)}em, 0)` }}
                    >
                      {"01234567890".split("").map((d, j) => (
                        <span key={j}>{d}</span>
                      ))}
                    </span>
                  </span>
                  {i === 3 && (
                    <span ref={comma} className="rco-comma" data-on={String(initial.len > 3)}>
                      ,
                    </span>
                  )}
                </span>
              );
            })}
          </span>
        </div>

        <span className="rco-sub" aria-hidden>
          <span ref={sub}>{initial.sub}</span>
          <b ref={pct}>{initial.pct}</b>
        </span>
        <span ref={fill} className="rco-line" aria-hidden style={{ "--w": `${(initial.fill * 100).toFixed(2)}%` } as CSSProperties}>
          <span className="rco-fill" />
          <span className="rco-head" />
        </span>
        <span className="rco-small">
          <span className="rco-km">
            <i aria-hidden />
            <span ref={dist}>{km(start)}</span>
          </span>
          <span className="rco-kcal">
            <i aria-hidden />
            <span ref={burn}>{kcal(start)}</span>
          </span>
        </span>
      </div>
    </>
  );
}

const css = `
.rco {
  --tone: #17181a;
  position: relative;
  box-sizing: border-box;
  width: 288px;
  padding: 18px 20px 20px;
  border-radius: 28px;
  background:
    var(--grain),
    #fff;
  color: #111;
  font-family: inherit;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .04),
    0 1px 2px rgb(0 0 0 / .04),
    0 10px 30px -14px rgb(0 0 0 / .14);
  user-select: none;
  -webkit-user-select: none;
}
.rco-top { display: flex; align-items: center; justify-content: space-between; height: 18px; }
.rco-label { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; line-height: 1; color: #737270; }
.rco-label i { width: 6px; height: 6px; border-radius: 99px; background: var(--tone); flex: none; }
.rco-aside { font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace; color: #8a8a8a; }
.rco-streak {
  display: inline-flex; align-items: center; gap: 5px;
  height: 20px;
  margin-right: -6px;
  padding: 0 8px 0 7px;
  border-radius: 99px;
  background: #f1f1f1;
  font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: #17181a;
  white-space: nowrap;
}
.rco-streak svg { width: 10px; height: 12px; flex: none; fill: #ff6a1f; overflow: visible; }
.rco-streak .rco-core { fill: #ffb020; }

.rco-num {
  position: relative;
  display: flex;
  margin: 26px -8px 0;
  padding: 0 8px;
  border-radius: 14px;
  cursor: ns-resize;
  touch-action: none;
  outline: none;
}
.rco-num:focus-visible { box-shadow: 0 0 0 2px var(--tone); }
.rco-digits {
  display: inline-flex;
  font-size: 68px;
  font-weight: 400;
  line-height: 1;
  letter-spacing: -0.045em;
  font-variant-numeric: tabular-nums;
  font-feature-settings: "tnum" 1;
}
.rco-group { display: inline-flex; }
.rco-reel {
  /* Wider than the digit's advance (padding in, margin out): a wide glyph keeps its sides. */
  display: block;
  box-sizing: content-box;
  width: .555em;
  padding: 0 .14em;
  margin: 0 -.14em;
  height: ${LINE}em;
  overflow: hidden;
  text-align: center;
  -webkit-mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
  mask-image: linear-gradient(transparent, #000 14%, #000 86%, transparent);
  transition: width 320ms cubic-bezier(.3, 1.2, .5, 1), opacity 200ms ease;
}
.rco-reel[data-on="false"] { width: 0; opacity: 0; }
.rco-col { display: grid; margin-top: ${(LINE - STEP) / 2}em; will-change: transform; }
.rco-col > span { display: block; height: ${STEP}em; line-height: ${STEP}em; }
.rco-comma {
  display: block;
  width: .2em;
  height: ${LINE}em;
  line-height: ${LINE}em;
  text-align: center;
  overflow: hidden;
  transition: width 320ms cubic-bezier(.3, 1.2, .5, 1), opacity 200ms ease;
}
.rco-comma[data-on="false"] { width: 0; opacity: 0; }

.rco-sub {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  line-height: 18px;
  color: #8a8a8a;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.rco-sub b { font-weight: 500; color: #17181a; }
/* the line: one gradient as wide as the track, uncovered up to --w, so each
   colour stays where it is on the way to the goal */
.rco-line {
  --w: 0%;
  display: block;
  position: relative;
  height: 4px;
  margin-top: 20px;
  border-radius: 99px;
  background: #ececeb;
}
.rco-fill {
  position: absolute; inset: 0;
  border-radius: inherit;
  background: var(--tone);
  clip-path: inset(0 calc(100% - var(--w)) 0 0 round 99px);
}
.rco-head {
  --hc: var(--tone);
  position: absolute;
  top: 50%; left: var(--w);
  box-sizing: border-box;
  width: 10px; height: 10px;
  margin: -5px 0 0 -5px;
  border-radius: 99px;
  background: var(--hc);
  /* the tip of the line glows softly in its own colour */
  box-shadow:
    0 0 0 2.5px #fff,
    0 1px 4px 2px rgb(0 0 0 / .12);
}

.rco-small {
  display: flex; justify-content: space-between;
  margin-top: 12px;
  font: 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: #8a8a8a;
}

.rco-km, .rco-kcal { display: inline-flex; align-items: center; gap: 6px; }
.rco-small i { width: 5px; height: 5px; border-radius: 99px; flex: none; }
.rco-km i { background: #c4c3c1; }
.rco-kcal i { background: #c4c3c1; }

@media (prefers-reduced-motion: reduce) {
  .rco-reel, .rco-comma { transition-duration: 1ms; }
}
`;
