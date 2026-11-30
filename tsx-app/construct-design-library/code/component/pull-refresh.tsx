"use client";
// Construct Design · pull-refresh. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pull-refresh

/**
 * PULL REFRESH
 *
 * A running club's feed you pull down to refresh, with a loader made of gum.
 * Pull, and a drop of colour appears under the title and stretches with you:
 * one end stays put, the other follows the feed, and the neck between them
 * gets thinner the further you go. Pull past the line and let go: the gum
 * snaps back into a ball with a wobble, the ball spins while it loads, and
 * the new runs slide down from under the title, pushing the rest down, lit
 * for a moment so you can see what's new. Let go early and it all just
 * springs back.
 *
 * Left alone on screen it refreshes itself every few seconds, so the card is
 * alive in a gallery. It stops the moment a pointer comes over it or a
 * keyboard focuses it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PullRefresh accent="#ff4f2b" onRefresh={() => fetchRuns()} />
 *
 * Props
 *   accent     the gum and the route lines           "#ff4f2b"
 *   threshold  how far to pull before it refreshes   72 (px, after the rubber band)
 *   autoplay   refresh by itself while nobody's there  true
 *   onRefresh  called when a refresh starts
 *   sound      a tick when the pull passes the line, a gummy pop when you let go,
 *              a soft note as the new runs land (only for your own pull; silent
 *              under <html data-cd-mute="1">)                        true
 *
 * The runs are fixed data (RUNS, FRESH); a refresh takes the next two from
 * FRESH and loops. In your app, await your fetch where the demo waits 1.1s.
 *
 * Keyboard: focus the feed and press Enter or Space to refresh. New runs are
 * announced. Touch: the feed holds the pull itself (touch-action: none).
 * Reduced motion: no stretch or wobble; it refreshes with a plain spinner
 * and the runs appear in place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

type Props = {
  accent?: string;
  threshold?: number;
  autoplay?: boolean;
  onRefresh?: () => void;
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


type Run = { id: number; name: string; km: string; pace: string; place: string; ago: string; hue: string; route: number };

const RUNS: Run[] = [
  { id: 1, name: "Marco Bellini", km: "10.4", pace: "5:02", place: "Parco Sempione", ago: "18m", hue: "#2f6bff", route: 0 },
  { id: 2, name: "Hana Sato", km: "6.1", pace: "5:47", place: "Canal path", ago: "42m", hue: "#16a37a", route: 1 },
  { id: 3, name: "Theo Grant", km: "21.1", pace: "4:58", place: "Half marathon", ago: "1h", hue: "#e0a100", route: 2 },
  { id: 4, name: "Priya Nair", km: "8.0", pace: "5:20", place: "Hill repeats", ago: "2h", hue: "#d6336c", route: 3 },
];
const FRESH: Omit<Run, "id" | "ago">[] = [
  { name: "Inès Laurent", km: "5.2", pace: "4:41", place: "Riverside loop", hue: "#7a5af8", route: 2 },
  { name: "Jonas Berg", km: "12.3", pace: "5:10", place: "Long run", hue: "#0b8ea6", route: 0 },
  { name: "Ada Okafor", km: "3.4", pace: "6:05", place: "Recovery jog", hue: "#c2410c", route: 3 },
  { name: "Luca Ferri", km: "15.0", pace: "4:49", place: "Tempo", hue: "#2f6bff", route: 1 },
  { name: "Mia Novak", km: "7.7", pace: "5:33", place: "Track 400s", hue: "#16a37a", route: 2 },
  { name: "Sam Ortiz", km: "9.2", pace: "5:15", place: "Bridges", hue: "#d6336c", route: 0 },
];
const ROUTES = [
  "M3 20c4-9 9-14 14-10s4 11 10 9 8-12 10-15",
  "M4 8c6 0 7 12 13 12s5-14 11-13 6 9 7 12",
  "M5 22c0-8 6-17 13-15s3 10 9 11 6-6 8-12",
  "M3 14c5-8 10 4 15-2s9-8 12 0 4 8 7 6",
];

const ROW = 58; // the height of one run, for the slide-in
const HOLD = 52; // where the feed waits while it loads
const SIZE = 60; // the gum's drawing width

// The rubber band: the feed follows the finger less and less the further it goes.
const rubber = (dy: number) => (dy <= 0 ? 0 : 140 * (1 - 1 / (dy / 140 + 1)));

export default function PullRefresh({ accent = "#ff4f2b", threshold = 72, autoplay = true, onRefresh, sound = true }: Props) {
  const blip = useBlip(sound);
  const [runs, setRuns] = useState<Run[]>(RUNS);
  const [phase, setPhase] = useState<"idle" | "pull" | "armed" | "loading">("idle");
  const [fresh, setFresh] = useState<number[]>([]);
  const [said, setSaid] = useState("");
  const feed = useRef<HTMLDivElement>(null);
  const gum = useRef<SVGPathElement>(null);
  const gumBox = useRef<HTMLDivElement>(null);
  const pull = useRef(0); // how far the feed is down, px
  const vel = useRef(0);
  const neck = useRef(0); // the gum's length while it snaps back
  const neckVel = useRef(0);
  const raf = useRef(0);
  const wait = useRef(0);
  const next = useRef(0); // the next run to take from FRESH
  const nextId = useRef(100);
  const reduced = useRef(false);
  const drag = useRef<{ id: number; y0: number; base: number } | null>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const { ref, running } = useAutoplay(autoplay);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(raf.current);
      clearTimeout(wait.current);
    };
  }, []);

  /** Draw the feed offset and the gum for the current pull. */
  const paint = (snapping = false) => {
    const p = pull.current;
    feed.current?.style.setProperty("transform", `translate3d(0, ${p.toFixed(2)}px, 0)`);
    const g = gum.current;
    const box = gumBox.current;
    if (!g || !box) return;
    // Grows in over the first 30px, then stretches.
    const grow = Math.min(1, p / 30);
    const len = snapping ? neck.current : reduced.current ? 0 : Math.max(0, p - 34);
    const stretch = Math.min(1, Math.max(0, len) / 70);
    const R = 13 - stretch * 4.5;
    const r = R * (1 - stretch * 0.42);
    const y1 = 6 + R;
    const y2 = y1 + Math.max(0, len);
    const c = SIZE / 2;
    // The neck: the sides pull in towards the middle as it stretches.
    const w = Math.max(r * 0.42, R * (0.9 - stretch * 0.66));
    const k = (y2 - y1) * 0.42;
    const f = (n: number) => n.toFixed(2);
    g.setAttribute(
      "d",
      `M${f(c - R)} ${f(y1)}A${f(R)} ${f(R)} 0 0 1 ${f(c + R)} ${f(y1)}` +
        `C${f(c + R)} ${f(y1 + k * 0.6)} ${f(c + w)} ${f(y1 + k)} ${f(c + w)} ${f((y1 + y2) / 2)}` +
        `C${f(c + w)} ${f(y2 - k)} ${f(c + r)} ${f(y2 - k * 0.5)} ${f(c + r)} ${f(y2)}` +
        `A${f(r)} ${f(r)} 0 0 1 ${f(c - r)} ${f(y2)}` +
        `C${f(c - r)} ${f(y2 - k * 0.5)} ${f(c - w)} ${f(y2 - k)} ${f(c - w)} ${f((y1 + y2) / 2)}` +
        `C${f(c - w)} ${f(y1 + k)} ${f(c - R)} ${f(y1 + k * 0.6)} ${f(c - R)} ${f(y1)}Z`,
    );
    box.style.setProperty("--grow", grow.toFixed(3));
    box.style.setProperty("--turn", `${(p * 3).toFixed(1)}deg`);
  };

  /**
   * Spring the feed to `to`. With `snap`, the gum also springs from its
   * current length back into a ball, a little underdamped so it wobbles.
   */
  const springTo = (to: number, snap: boolean, done?: () => void) => {
    cancelAnimationFrame(raf.current);
    if (reduced.current) {
      pull.current = to;
      neck.current = 0;
      paint(snap);
      done?.();
      return;
    }
    let last = performance.now();
    const tick = (t: number) => {
      let dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 240);
        vel.current += (-260 * (pull.current - to) - 2 * 0.78 * Math.sqrt(260) * vel.current) * h;
        pull.current += vel.current * h;
        if (snap) {
          neckVel.current += (-900 * neck.current - 2 * 0.32 * 30 * neckVel.current) * h;
          neck.current += neckVel.current * h;
        }
        dt -= h;
      }
      paint(snap);
      const still = Math.abs(pull.current - to) < 0.3 && Math.abs(vel.current) < 4 && (!snap || (Math.abs(neck.current) < 0.3 && Math.abs(neckVel.current) < 6));
      if (still) {
        pull.current = to;
        neck.current = 0;
        paint(snap);
        done?.();
        return;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const mine = useRef(false); // a pull by a person (the demo's pulls stay quiet)
  const refresh = () => {
    setPhase("loading");
    onRefresh?.();
    neck.current = Math.max(0, pull.current - 34);
    neckVel.current = 0;
    springTo(HOLD, true);
    // The demo's "network": wait, then two new runs arrive.
    // In your app, await your fetch here instead.
    wait.current = window.setTimeout(() => {
      const add: Run[] = [0, 1].map((i) => {
        const r = FRESH[(next.current + i) % FRESH.length];
        return { ...r, id: nextId.current++, ago: i === 0 ? "now" : "1m" };
      });
      next.current += 2;
      // They go in above the others, under the title, with the feed moved up
      // by their height, so nothing on screen jumps. Then the feed springs
      // home and they slide down into view, pushing the rest down.
      pull.current -= add.length * ROW;
      paint(true);
      setRuns((rs) => [...add, ...rs].slice(0, 7));
      setFresh(add.map((r) => r.id));
      setSaid(`${add.length} new runs: ${add.map((r) => `${r.name}, ${r.km} kilometres`).join("; ")}`);
      setPhase("idle");
      if (mine.current) blip({ f: 880, to: 1320, d: 0.05, g: 0.026 });
      mine.current = false;
      springTo(0, false);
    }, 1100);
  };

  // The highlight on the new runs fades after a moment.
  useEffect(() => {
    if (!fresh.length) return;
    const t = window.setTimeout(() => setFresh([]), 1800);
    return () => clearTimeout(t);
  }, [fresh]);

  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || phaseRef.current === "loading") return;
    cancelAnimationFrame(raf.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    // Grabbing it mid-spring continues from where the feed is.
    const back = pull.current > 0 ? pull.current : 0;
    drag.current = { id: e.pointerId, y0: e.clientY, base: back > 0 ? 140 / (1 - back / 140) - 140 : 0 };
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    pull.current = rubber(d.base + e.clientY - d.y0);
    const armed = pull.current >= threshold;
    const want = pull.current > 1 ? (armed ? "armed" : "pull") : "idle";
    if (want === "armed" && phaseRef.current === "pull") blip({ f: 2600, d: 0.014, g: 0.024, noise: true });
    if (want !== phaseRef.current) setPhase(want);
    paint();
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (pull.current >= threshold) {
      mine.current = true;
      blip({ f: 300, to: 620, d: 0.05, g: 0.04 });
      refresh();
    }
    else {
      setPhase("idle");
      vel.current = 0;
      springTo(0, false);
    }
  };

  /** A pull made by the demo or the keyboard: ease down, then let go. */
  const fakePull = () => {
    if (phaseRef.current !== "idle" || drag.current) return;
    cancelAnimationFrame(raf.current);
    if (reduced.current) {
      pull.current = threshold;
      refresh();
      return;
    }
    const from = performance.now();
    const goal = threshold + 26;
    setPhase("pull");
    const tick = (t: number) => {
      const k = Math.min(1, (t - from) / 760);
      pull.current = goal * (1 - Math.pow(1 - k, 3));
      if (pull.current >= threshold && phaseRef.current !== "armed") setPhase("armed");
      paint();
      if (k < 1) raf.current = requestAnimationFrame(tick);
      else raf.current = requestAnimationFrame(() => refresh());
    };
    raf.current = requestAnimationFrame(tick);
  };
  const fakeRef = useRef(fakePull);
  fakeRef.current = fakePull;

  // Autoplay: a refresh every 5.2s while nobody's here.
  useEffect(() => {
    if (!running) return;
    const first = window.setTimeout(() => fakeRef.current(), 1200);
    const every = window.setInterval(() => fakeRef.current(), 5200);
    return () => {
      clearTimeout(first);
      clearInterval(every);
    };
  }, [running]);

  return (
    <>
      <style>{css}</style>
      <div ref={ref} className="ptr" style={{ "--ptr-accent": accent } as CSSProperties}>
        <div className="ptr-head">
          <div>
            <span className="ptr-club">Ponte Run Club</span>
            <span className="ptr-title">Runs</span>
          </div>
          <span className="ptr-me" aria-hidden>
            TD
          </span>
        </div>

        <div className="ptr-view">
          <div ref={gumBox} className="ptr-gum" data-phase={phase} aria-hidden>
            <svg width={SIZE} height="150" viewBox={`0 0 ${SIZE} 150`}>
              <path ref={gum} className="ptr-gum-body" d="" />
            </svg>
            <span className="ptr-gum-icon">
              <svg className="ptr-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v13M6 12l6 6 6-6" />
              </svg>
              <svg className="ptr-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round">
                <path d="M12 3a9 9 0 1 1-8.5 6" />
              </svg>
            </span>
          </div>

          <div
            className="ptr-feed"
            ref={feed}
            role="region"
            aria-label="Runs. Press Enter to refresh."
            aria-busy={phase === "loading"}
            tabIndex={0}
            data-grab={phase === "pull" || phase === "armed"}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={(e) => {
              if ((e.key === "Enter" || e.key === " ") && !e.repeat) {
                e.preventDefault();
                fakePull();
              }
            }}
          >
            <ul className="ptr-list">
              {runs.map((r) => (
                <li key={r.id} className="ptr-run" data-new={fresh.includes(r.id)}>
                  <span className="ptr-av" style={{ "--hue": r.hue } as CSSProperties} aria-hidden>
                    {r.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <span className="ptr-text">
                    <span className="ptr-name">
                      <b>{r.name}</b>
                      <span className="ptr-ago">{r.ago}</span>
                    </span>
                    <span className="ptr-sub">
                      <span className="ptr-km">{r.km} km</span> · {r.pace} /km · {r.place}
                    </span>
                  </span>
                  <svg className="ptr-route" width="40" height="28" viewBox="0 0 40 28" aria-hidden>
                    <path d={ROUTES[r.route]} />
                  </svg>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <span className="ptr-sr" role="status" aria-live="polite">
          {said}
        </span>
      </div>
    </>
  );
}

/**
 * Autoplay that politely gets out of the way: only on screen, only while no
 * pointer is over it and no keyboard focus is inside it, and never with
 * reduced motion. Starts again 1.5s after people leave.
 */
function useAutoplay(enabled: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [idle, setIdle] = useState(true);
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let hover = false;
    let focus = false;
    let timer = 0;
    const engage = () => {
      clearTimeout(timer);
      setIdle(false);
    };
    const release = () => {
      clearTimeout(timer);
      if (hover || focus) return;
      timer = window.setTimeout(() => setIdle(true), 1500);
    };
    const onEnter = () => {
      hover = true;
      engage();
    };
    const onLeave = () => {
      hover = false;
      release();
    };
    const onFocusIn = (e: FocusEvent) => {
      let keyboard = true;
      try {
        keyboard = !!(e.target as Element | null)?.matches(":focus-visible");
      } catch {
        keyboard = true;
      }
      if (!keyboard) return;
      focus = true;
      engage();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && el.contains(e.relatedTarget)) return;
      if (!focus) return;
      focus = false;
      release();
    };
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    return () => {
      clearTimeout(timer);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
    };
  }, []);

  return { ref, running: enabled && visible && idle && !reduced };
}

const css = `
.ptr {
  --ptr-accent: #ff4f2b;
  position: relative;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  width: 272px;
  height: 270px;
  border-radius: 38px;
  background: #fff;
  color: #141414;
  font-family: inherit;
  overflow: hidden;
  isolation: isolate;
  user-select: none;
  -webkit-user-select: none;
  box-shadow:
    0 0 0 1px rgb(20 20 20 / .06),
    0 0 0 7px #141414,
    0 0 0 8px #2a2a2a,
    0 30px 50px -24px rgb(40 20 10 / .5);
}
.ptr *, .ptr *::before, .ptr *::after { box-sizing: border-box; }

.ptr-head {
  position: relative; z-index: 3;
  display: flex; align-items: flex-end; justify-content: space-between;
  height: 72px; padding: 0 20px 10px;
  background: #fff;
  box-shadow: 0 1px 0 rgb(20 20 20 / .06);
}
.ptr-club { display: block; font-size: 11px; font-weight: 600; letter-spacing: .02em; color: var(--ptr-accent); }
.ptr-title { display: block; margin: 2px 0 0; font-size: 26px; line-height: 1; font-weight: 600; letter-spacing: -0.03em; }
.ptr-me {
  display: grid; place-items: center;
  width: 30px; height: 30px; border-radius: 99px;
  background: #141414; color: #fff;
  font-size: 10.5px; font-weight: 600; letter-spacing: .02em;
}

.ptr-view { position: relative; flex: 1; min-height: 0; overflow: hidden; }

/* the gum hangs from just under the title, behind the feed */
.ptr-gum {
  --grow: 0; --turn: 0deg;
  position: absolute; left: 50%; top: 0; z-index: 0;
  width: ${SIZE}px; margin-left: -${SIZE / 2}px;
  pointer-events: none;
}
.ptr-gum svg { display: block; overflow: visible; }
.ptr-gum-body {
  fill: var(--ptr-accent);
  transform-origin: 30px 19px;
  transform: scale(var(--grow));
}
.ptr-gum-icon {
  position: absolute; left: 50%; top: 19px;
  display: grid; place-items: center;
  width: 20px; height: 20px; margin: -10px 0 0 -10px;
  color: #fff;
  transform: scale(var(--grow));
}
.ptr-gum-icon svg { grid-area: 1 / 1; display: block; transition: opacity 160ms ease, transform 300ms cubic-bezier(.3, 1.5, .5, 1); }
.ptr-arrow { transform: rotate(0deg); }
.ptr-gum[data-phase="armed"] .ptr-arrow { transform: rotate(180deg); }
.ptr-spin { opacity: 0; }
.ptr-gum[data-phase="loading"] .ptr-arrow { opacity: 0; }
.ptr-gum[data-phase="loading"] .ptr-spin { opacity: 1; animation: ptr-turn 700ms linear infinite; }
@keyframes ptr-turn { to { transform: rotate(360deg); } }
/* passing the line: one little pulse, like a haptic tick */
.ptr-gum[data-phase="armed"] .ptr-gum-icon { animation: ptr-tick 320ms cubic-bezier(.3, 1.6, .5, 1); }
@keyframes ptr-tick { 40% { transform: scale(1.25); } }

.ptr-feed {
  position: absolute; inset: 0; z-index: 1;
  background: #fff;
  touch-action: none;
  cursor: grab;
  outline: none;
  will-change: transform;
  box-shadow: 0 -10px 18px -14px rgb(20 20 20 / .25);
}
.ptr-feed[data-grab="true"] { cursor: grabbing; }
.ptr-feed:focus-visible { box-shadow: inset 0 0 0 2px var(--ptr-accent); }
.ptr-list { list-style: none; margin: 0; padding: 0; }
.ptr-run {
  position: relative;
  display: flex; align-items: center; gap: 10px;
  height: ${ROW}px; padding: 0 16px 0 18px;
  box-shadow: inset 0 -1px 0 rgb(20 20 20 / .055);
}
.ptr-run::before {
  content: ""; position: absolute; inset: 0;
  background: color-mix(in srgb, var(--ptr-accent) 9%, transparent);
  opacity: 0;
  transition: opacity 900ms ease;
}
.ptr-run[data-new="true"]::before { opacity: 1; transition: none; }
.ptr-run > * { position: relative; }
.ptr-av {
  display: grid; place-items: center; flex: none;
  width: 34px; height: 34px; border-radius: 99px;
  background: color-mix(in srgb, var(--hue) 16%, #fff);
  color: color-mix(in srgb, var(--hue) 82%, #000);
  font-size: 11.5px; font-weight: 600;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--hue) 22%, transparent);
}
.ptr-text { flex: 1; min-width: 0; display: grid; gap: 4px; }
.ptr-name { display: flex; align-items: baseline; gap: 6px; font-size: 13.5px; line-height: 1.1; white-space: nowrap; }
.ptr-name b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; }
.ptr-ago { font-size: 11.5px; color: #a3a2a0; font-variant-numeric: tabular-nums; }
.ptr-run[data-new="true"] .ptr-ago { color: var(--ptr-accent); font-weight: 600; }
.ptr-sub { font-size: 11.5px; line-height: 1.1; color: #737270; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-variant-numeric: tabular-nums; }
.ptr-km { color: #141414; font-weight: 600; }
.ptr-route {
  display: block; flex: none;
  border-radius: 8px;
  background: color-mix(in srgb, var(--ptr-accent) 7%, #f1f1f1);
}
.ptr-route path { fill: none; stroke: var(--ptr-accent); stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }

.ptr-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .ptr-gum-icon svg, .ptr-run::before { transition: none; }
  .ptr-gum[data-phase="armed"] .ptr-gum-icon { animation: none; }
  .ptr-gum[data-phase="loading"] .ptr-spin { animation-duration: 2s; }
}
`;
