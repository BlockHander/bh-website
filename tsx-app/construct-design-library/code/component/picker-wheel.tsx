"use client";
// Construct Design · picker-wheel. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=picker-wheel

/**
 * PICKER WHEEL
 *
 * The time picker from a phone's alarm clock: three drums (hour, minute,
 * AM/PM) turning in 3D behind a highlighted row. Drag a drum and it follows
 * your finger; flick it and it coasts, slows and settles exactly on a row.
 * Hours and minutes go round and round; AM/PM stops at its ends with a
 * little give. Tap a row to spin straight to it. Cancel spins back to where
 * it started; Save sets the alarm and tells you how long until it rings.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PickerWheel defaultTime="7:30 AM" onChange={(t) => setAlarm(t)} />
 *
 * Props
 *   defaultTime  "h:mm AM" or "h:mm PM"                 "7:30 AM"
 *   minuteStep   1, 5 or 15                             1
 *   tone         Cancel / Save colour                   "#ff9f0a"
 *   onChange     called with { hour, minute, period, hours24 } as it settles
 *   onSave       called with the same when Save is pressed
 *   sound        a dry tick as each row passes the line, a soft two-note chime on
 *                Save (silent under <html data-cd-mute="1">)  true
 *   autoplay     flicks its own drums while nobody's there  true
 *
 * Autoplay: only while it's on screen, the pointer is away and nothing in it
 * has focus, a drum gets a flick every couple of seconds and coasts to a new
 * time, silently. It stops the moment you arrive and the time stays where it
 * is. It does change the time (onChange fires), so in a real form pass
 * autoplay={false}.
 *
 * After Save, the "Alarm set" line shows for ~2s and then goes back, so the
 * demo can be played again (remove that in your app).
 *
 * Keyboard: Tab to a drum. Arrow Up/Down move one row, Page Up/Down five
 * (one for AM/PM), Home/End go to the first and last. The scroll wheel turns
 * the drum under the pointer once you've moved the pointer onto it, so a
 * page scrolling past never gets caught. Touch: drag or flick each drum; the
 * page doesn't scroll under it. Reduced motion: no coasting or spinning, it
 * steps straight to each row.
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

type Period = "AM" | "PM";
type Time = { hour: number; minute: number; period: Period; hours24: number };

type Props = {
  defaultTime?: string;
  minuteStep?: number;
  tone?: string;
  onChange?: (t: Time) => void;
  onSave?: (t: Time) => void;
  sound?: boolean;
  autoplay?: boolean;
};

// What the autoplay does, one after another: which drum (0 hour, 1 minute,
// 2 AM/PM) and how hard it's flicked, in rows per second.
const DEMO: [number, number][] = [
  [1, 24],
  [0, -8],
  [1, -33],
  [2, 14],
  [0, 11],
  [1, 17],
  [2, -14],
];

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


const ROW = 34; // px per row
const A = 20; // degrees per row on the drum
const R = ROW / 2 / Math.tan(((A / 2) * Math.PI) / 180); // drum radius, so rows touch
const SPAN = 5; // rows drawn either side of the centre

const pad = (n: number) => String(n).padStart(2, "0");
const mod = (n: number, m: number) => ((n % m) + m) % m;

function parse(s: string) {
  const m = /^\s*(\d{1,2}):(\d{2})\s*(AM|PM)?\s*$/i.exec(s);
  const hour = m ? Math.min(12, Math.max(1, Number(m[1]) % 12 || 12)) : 7;
  const minute = m ? Math.min(59, Number(m[2])) : 30;
  const period: Period = m && m[3]?.toUpperCase() === "PM" ? "PM" : "AM";
  return { hour, minute, period };
}

export default function PickerWheel({ defaultTime = "7:30 AM", minuteStep = 1, tone = "#ff9f0a", onChange, onSave, sound = true, autoplay = true }: Props) {
  const blip = useBlip(sound);
  const demo = useRef(false); // true while the autoplay is the one turning the drums (keeps it silent)
  // One detent tick per row that crosses the line; a fast flick is thinned so it purrs, not buzzes.
  const lastTick = useRef(0);
  const tick = useCallback(() => {
    if (demo.current) return;
    const now = performance.now();
    if (now - lastTick.current < 26) return;
    lastTick.current = now;
    blip({ f: 3600, d: 0.012, g: 0.024, noise: true });
  }, [blip]);
  const step = [1, 5, 15].includes(minuteStep) ? minuteStep : 1;
  const start = parse(defaultTime);
  const minutes = Array.from({ length: 60 / step }, (_, i) => pad(i * step));
  const hours = Array.from({ length: 12 }, (_, i) => String(i + 1));

  const [h, setH] = useState(start.hour - 1);
  const [m, setM] = useState(Math.round(start.minute / step) % minutes.length);
  const [p, setP] = useState(start.period === "PM" ? 1 : 0);
  // Cancel: a request for every drum to spin back (the nonce makes it fire each time).
  const [reset, setReset] = useState({ n: 0, h: start.hour - 1, m: Math.round(start.minute / step) % minutes.length, p: start.period === "PM" ? 1 : 0 });
  const [saved, setSaved] = useState(false);
  const [until, setUntil] = useState<string | null>(null);

  const time = (): Time => {
    const hour = h + 1;
    const period: Period = p ? "PM" : "AM";
    return { hour, minute: m * step, period, hours24: (hour % 12) + (p ? 12 : 0) };
  };

  // The step changed (from your controls): keep the minute as close as it can.
  const stepRef = useRef(step);
  useEffect(() => {
    if (stepRef.current === step) return;
    const minute = m * stepRef.current;
    stepRef.current = step;
    const nm = Math.round(minute / step) % (60 / step);
    setM(nm);
    setReset((r) => ({ n: r.n + 1, h, m: nm, p }));
  }, [step]); // only a step change should do this

  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    onChangeRef.current?.(time());
  }, [h, m, p]); // time() is derived from these

  // "Rings in …", from the clock on this device. Computed after mount, so the
  // server and the first client render agree.
  useEffect(() => {
    const t = time();
    const tick = () => {
      const now = new Date();
      const at = new Date(now);
      at.setHours(t.hours24, t.minute, 0, 0);
      if (at <= now) at.setDate(at.getDate() + 1);
      const mins = Math.round((at.getTime() - now.getTime()) / 60000);
      const hh = Math.floor(mins / 60);
      const mm = mins % 60;
      setUntil(hh && mm ? `${hh} hr ${mm} min` : hh ? `${hh} hr` : `${Math.max(1, mm)} min`);
    };
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, [h, m, p, step]);

  // Saved: show it, then go back so the next visitor can play.
  useEffect(() => {
    if (!saved) return;
    const t = setTimeout(() => setSaved(false), 2000);
    return () => clearTimeout(t);
  }, [saved]);

  // AUTOPLAY. `idle` is true while it's on screen, nobody's pointing at it,
  // nothing in it has focus and motion is allowed.
  const root = useRef<HTMLDivElement>(null);
  const [idle, setIdle] = useState(false);
  const [flick, setFlick] = useState({ n: 0, w: 0, v: 0 });
  useEffect(() => {
    const el = root.current;
    if (!el || !autoplay || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const io = new IntersectionObserver(([e]) => ((seen = e.isIntersecting), update()), { threshold: 0.4 });
    io.observe(el);
    const enter = () => ((over = true), update());
    const leave = () => ((over = false), update());
    const fin = () => ((focused = true), update());
    const fout = () => ((focused = false), update());
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [autoplay]);
  const demoStep = useRef(0);
  useEffect(() => {
    if (!idle) return;
    let t = 0;
    const go = () => {
      demo.current = true;
      const [w, v] = DEMO[demoStep.current++ % DEMO.length];
      setFlick((f) => ({ n: f.n + 1, w, v }));
      t = window.setTimeout(go, 2300);
    };
    t = window.setTimeout(go, 1200);
    return () => clearTimeout(t);
  }, [idle]);
  // A real hand on it: from here on the ticks are yours again.
  const mine = () => {
    demo.current = false;
  };

  const t = time();

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="pkw" style={{ "--tone": tone } as CSSProperties} onPointerDownCapture={mine} onKeyDownCapture={mine} onWheelCapture={mine}>
        <div className="pkw-head">
          <button type="button" className="pkw-link" onClick={() => setReset((r) => ({ n: r.n + 1, h: start.hour - 1, m: Math.round(start.minute / step) % minutes.length, p: start.period === "PM" ? 1 : 0 }))}>
            Cancel
          </button>
          <span className="pkw-title">Add Alarm</span>
          <button
            type="button"
            className="pkw-link pkw-save"
            onClick={() => {
              setSaved(true);
              blip({ f: 740, d: 0.05, g: 0.03 });
              blip({ f: 1110, d: 0.06, g: 0.026, at: 0.075 });
              onSave?.(t);
            }}
          >
            Save
          </button>
        </div>

        <div className="pkw-wheels">
          <span className="pkw-band" aria-hidden />
          <Wheel label="Hour" items={hours} loop value={h} onSettle={setH} goto={{ n: reset.n, i: reset.h }} align="end" spoken={(i) => `${i + 1} o'clock`} page={3} tick={tick} flick={flick.w === 0 ? flick : undefined} />
          <Wheel label="Minute" items={minutes} loop value={m} onSettle={setM} goto={{ n: reset.n, i: reset.m }} align="center" spoken={(i) => `${i * step} minutes`} page={5} tick={tick} flick={flick.w === 1 ? flick : undefined} />
          <Wheel label="AM or PM" items={["AM", "PM"]} value={p} onSettle={setP} goto={{ n: reset.n, i: reset.p }} align="start" spoken={(i) => (i ? "PM" : "AM")} page={1} tick={tick} flick={flick.w === 2 ? flick : undefined} />
        </div>

        <p className="pkw-foot" aria-live="polite" data-saved={saved}>
          <span className="pkw-line" data-show={!saved} aria-hidden={saved}>
            {until ? `Rings in ${until}` : " "}
          </span>
          <span className="pkw-line pkw-ok" data-show={saved} aria-hidden={!saved}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            {saved ? `Alarm set for ${t.hour}:${pad(t.minute)} ${t.period}` : ""}
          </span>
        </p>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ one drum */

type WheelProps = {
  label: string;
  items: string[];
  loop?: boolean;
  value: number;
  onSettle: (i: number) => void;
  goto: { n: number; i: number };
  align: "start" | "center" | "end";
  spoken: (i: number) => string;
  page: number;
  tick?: () => void;
  flick?: { n: number; v: number }; // the autoplay: a flick of v rows per second
};

function Wheel({ label, items, loop = false, value, onSettle, goto, align, spoken, page, tick, flick }: WheelProps) {
  const tickRef = useRef(tick);
  tickRef.current = tick;
  const n = items.length;
  // pos: the row at the centre, as a float (it may run past n on a looping drum).
  const [pos, setPos] = useState(value);
  const posRef = useRef(value);
  const raf = useRef(0);
  const el = useRef<HTMLDivElement>(null);
  const reduced = useRef(false);
  const drag = useRef<{ id: number; y0: number; p0: number; moved: number; samples: [number, number][] } | null>(null);
  const settleRef = useRef(onSettle);
  settleRef.current = onSettle;
  const last = useRef(value);

  const norm = useCallback((i: number) => (loop ? mod(i, n) : Math.min(n - 1, Math.max(0, i))), [loop, n]);

  const paint = (v: number) => {
    posRef.current = v;
    setPos(v);
    const i = norm(Math.round(v));
    if (i !== last.current) {
      last.current = i;
      tickRef.current?.();
      settleRef.current(i);
    }
  };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  /**
   * Spring to a whole row. With w = 1/τ and a target τ seconds of travel
   * ahead, a critically damped spring decays like friction: a flick coasts
   * and lands on the row with no jolt. Small moves use a stiffer spring.
   */
  const spring = (target: number, v0 = 0, w = 16) => {
    cancelAnimationFrame(raf.current);
    if (!loop) target = Math.min(n - 1, Math.max(0, target));
    if (reduced.current) {
      paint(loop ? mod(target, n) : target);
      return;
    }
    let x = posRef.current;
    let v = v0;
    let prev = performance.now();
    const k = w * w;
    const c = 2 * w;
    const tick = (now: number) => {
      let dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;
      while (dt > 0) {
        const s = Math.min(dt, 1 / 240);
        v += (-k * (x - target) - c * v) * s;
        x += v * s;
        dt -= s;
      }
      if (Math.abs(x - target) < 0.002 && Math.abs(v) < 0.02) {
        // Done: fold a looping drum back into 0…n so the numbers stay small.
        paint(loop ? mod(target, n) : target);
        return;
      }
      paint(x);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  // Spin to a row asked for from outside (Cancel, a step change): the short way round.
  const gotoN = useRef(goto.n);
  useEffect(() => {
    if (gotoN.current === goto.n) return;
    gotoN.current = goto.n;
    const from = posRef.current;
    let target = goto.i;
    if (loop) {
      const base = Math.round(from) - mod(Math.round(from), n);
      target = base + goto.i;
      if (target - from > n / 2) target -= n;
      if (from - target > n / 2) target += n;
    }
    spring(target, 0, 9);
  }, [goto.n]); // only a new request should move it

  // The autoplay's flick: the same coast a finger gets. A drum with ends is
  // sent towards its other end and lands with a little give.
  const flickN = useRef(flick?.n ?? 0);
  useEffect(() => {
    if (!flick || flickN.current === flick.n) return;
    flickN.current = flick.n;
    if (drag.current) return;
    const at = Math.round(posRef.current);
    if (loop) {
      const tau = 0.28;
      spring(Math.round(posRef.current + flick.v * tau), flick.v, 1 / tau);
    } else {
      const up = at >= n - 1 ? false : at <= 0 ? true : flick.v > 0;
      spring(up ? n - 1 : 0, (up ? 1 : -1) * Math.abs(flick.v), 8);
    }
  }, [flick?.n]); // only a new flick should move it

  const nudge = (d: number) => {
    const from = Math.round(drag.current ? posRef.current : posRef.current);
    spring(loop ? from + d : Math.min(n - 1, Math.max(0, from + d)), 0, 18);
  };

  // Wheel: only after the pointer has really moved onto this drum (a page
  // scrolling under a still pointer doesn't count). Non-passive, so the page
  // doesn't scroll while the drum turns.
  const engaged = useRef(false);
  const nudgeRef = useRef(nudge);
  nudgeRef.current = nudge;
  const springRef = useRef(spring);
  springRef.current = spring;
  useEffect(() => {
    const node = el.current;
    if (!node) return;
    let acc = 0;
    let idle = 0;
    const onWheel = (e: WheelEvent) => {
      if (!engaged.current) return;
      e.preventDefault();
      cancelAnimationFrame(raf.current);
      acc = (e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY) / ROW;
      let next = posRef.current + acc * 0.8;
      if (!loop) next = Math.min(n - 1 + 0.3, Math.max(-0.3, next));
      paint(next);
      clearTimeout(idle);
      idle = window.setTimeout(() => springRef.current(Math.round(posRef.current), 0, 14), 110);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
      clearTimeout(idle);
    };
  }, [loop, n]);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, y0: e.clientY, p0: posRef.current, moved: 0, samples: [[e.timeStamp, posRef.current]] };
    el.current?.setAttribute("data-grab", "true");
  };

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.movementX || e.movementY) engaged.current = true;
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    d.moved = Math.max(d.moved, Math.abs(e.clientY - d.y0));
    let next = d.p0 + (d.y0 - e.clientY) / ROW;
    if (!loop) {
      // Past either end it gives, harder the further you pull.
      if (next < 0) next = -rubber(-next);
      if (next > n - 1) next = n - 1 + rubber(next - (n - 1));
    }
    d.samples.push([e.timeStamp, next]);
    if (d.samples.length > 6) d.samples.shift();
    paint(next);
  };

  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    el.current?.setAttribute("data-grab", "false");
    if (d.moved < 4) {
      // A tap: find the row under the finger on the drum, and spin to it.
      const r = el.current!.getBoundingClientRect();
      const y = e.clientY - (r.top + r.height / 2);
      const deg = (Math.asin(Math.max(-1, Math.min(1, y / R))) * 180) / Math.PI;
      spring(Math.round(posRef.current) + Math.round(deg / A), 0, 14);
      return;
    }
    const v = reduced.current ? 0 : Math.max(-60, Math.min(60, velocity(d.samples))); // rows per second
    const tau = 0.26;
    spring(Math.round(posRef.current + v * tau), v, 1 / tau);
  };

  const onKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    const map: Record<string, number> = { ArrowUp: 1, ArrowDown: -1, PageUp: page, PageDown: -page };
    if (e.key in map) nudge(map[e.key]);
    else if (e.key === "Home") spring(Math.round(posRef.current) - mod(Math.round(posRef.current), n), 0, 14);
    else if (e.key === "End") spring(Math.round(posRef.current) - mod(Math.round(posRef.current), n) + n - 1, 0, 14);
    else return;
    e.preventDefault();
  };

  const base = Math.floor(pos);
  const rows: { k: number; d: number }[] = [];
  for (let k = base - SPAN; k <= base + SPAN + 1; k++) {
    if (!loop && (k < 0 || k > n - 1)) continue;
    const d = k - pos;
    if (Math.abs(d * A) > 92) continue;
    rows.push({ k, d });
  }
  const current = norm(Math.round(pos));

  return (
    <div
      ref={el}
      className="pkw-wheel"
      data-align={align}
      data-grab="false"
      role="spinbutton"
      tabIndex={0}
      aria-label={label}
      aria-valuenow={current}
      aria-valuemin={0}
      aria-valuemax={n - 1}
      aria-valuetext={spoken(current)}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={() => {
        if (!drag.current) engaged.current = false;
      }}
      onKeyDown={onKey}
    >
      <div className="pkw-drum" aria-hidden>
        {rows.map(({ k, d }) => (
          <span
            key={k}
            className="pkw-row"
            data-on={Math.abs(d) < 0.5}
            style={{
              transform: `rotateX(${(-d * A).toFixed(3)}deg) translateZ(${R.toFixed(2)}px)`,
              opacity: Math.max(0, 1 - Math.abs(d) * 0.13).toFixed(3),
            }}
          >
            {items[mod(k, n)]}
          </span>
        ))}
      </div>
    </div>
  );
}

function rubber(d: number) {
  return 0.6 * (1 - 1 / (d / 0.6 + 1));
}

function velocity(s: [number, number][]) {
  if (s.length < 2) return 0;
  const [t0, v0] = s[0];
  const [t1, v1] = s[s.length - 1];
  const dt = t1 - t0;
  return dt > 0 && dt < 160 ? ((v1 - v0) / dt) * 1000 : 0;
}

const css = `
.pkw {
  --tone: #ff9f0a;
  width: 320px;
  max-width: 100%;
  padding-bottom: 6px;
  border-radius: 24px;
  background: #1c1c1e;
  color: #fff;
  font-family: inherit;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .06), 0 0 0 1px rgb(255 255 255 / .04), 0 30px 60px -20px rgb(0 0 0 / .8);
  user-select: none;
  -webkit-user-select: none;
}
.pkw-head {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  height: 50px;
  padding: 0 8px;
}
.pkw-title { font-size: 16px; font-weight: 500; letter-spacing: -0.01em; }
.pkw-link {
  justify-self: start;
  height: 36px;
  padding: 0 10px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--tone);
  font: inherit;
  font-size: 16px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: opacity 120ms ease, transform 200ms cubic-bezier(.3, 1.5, .5, 1);
}
.pkw-link:active { opacity: .55; transform: scale(.96); }
.pkw-link:focus-visible { outline: 2px solid var(--tone); outline-offset: 0; }
.pkw-save { justify-self: end; font-weight: 600; }

.pkw-wheels {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 76px 1fr;
  height: 186px;
  padding: 0 12px;
  /* rows fade out as they turn away */
  -webkit-mask-image: linear-gradient(transparent 2%, #000 34%, #000 66%, transparent 98%);
  mask-image: linear-gradient(transparent 2%, #000 34%, #000 66%, transparent 98%);
}
.pkw-band {
  position: absolute;
  left: 12px;
  right: 12px;
  top: 50%;
  height: ${ROW}px;
  margin-top: -${ROW / 2}px;
  border-radius: 9px;
  background: rgb(118 118 128 / .26);
  pointer-events: none;
}
.pkw-wheel {
  position: relative;
  height: 100%;
  perspective: 620px;
  touch-action: none;
  cursor: grab;
  outline: none;
}
.pkw-wheel[data-grab="true"] { cursor: grabbing; }
/* focus: a ring around this drum's part of the band */
.pkw-wheel::after {
  content: "";
  position: absolute;
  left: 2px;
  right: 2px;
  top: 50%;
  height: ${ROW}px;
  margin-top: -${ROW / 2}px;
  border-radius: 8px;
  box-shadow: 0 0 0 2px var(--tone);
  opacity: 0;
  pointer-events: none;
}
.pkw-wheel:focus-visible::after { opacity: 1; }
.pkw-drum {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
  transform: translateZ(-${R.toFixed(2)}px);
}
.pkw-row {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: ${ROW}px;
  margin-top: -${ROW / 2}px;
  display: flex;
  align-items: center;
  padding: 0 14px;
  font-size: 22px;
  font-weight: 400;
  letter-spacing: -0.01em;
  font-variant-numeric: tabular-nums;
  backface-visibility: hidden;
  color: rgb(255 255 255 / .92);
}
.pkw-row[data-on="true"] { color: #fff; }
.pkw-wheel[data-align="end"] .pkw-row { justify-content: flex-end; }
.pkw-wheel[data-align="center"] .pkw-row { justify-content: center; }
.pkw-wheel[data-align="start"] .pkw-row { justify-content: flex-start; }

.pkw-foot {
  position: relative;
  display: grid;
  height: 34px;
  margin: 2px 0 0;
  font-size: 13.5px;
  color: rgb(235 235 245 / .6);
  font-variant-numeric: tabular-nums;
}
.pkw-line {
  grid-area: 1 / 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 140ms ease, transform 180ms cubic-bezier(.4, 0, 1, 1);
}
.pkw-line[data-show="true"] { opacity: 1; transform: none; transition: opacity 220ms ease 60ms, transform 420ms cubic-bezier(.3, 1.4, .5, 1) 60ms; }
.pkw-ok { color: var(--tone); font-weight: 500; }
.pkw-ok svg { display: block; flex: none; }

@media (prefers-reduced-motion: reduce) {
  .pkw-line, .pkw-line[data-show="true"] { transform: none; transition: opacity 160ms ease; }
}
`;
