"use client";
// Construct Design · bottom-sheet. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=bottom-sheet

/**
 * BOTTOM SHEET
 *
 * The lower half of a phone, and the sheet is the whole show. Three resting
 * heights: peek, half and full. Drag it by any part: it follows the finger
 * 1:1, then gets heavier past the top and the bottom (rubber band) instead of
 * stopping dead. Let go and it keeps your speed: a flick, however short,
 * always carries it to the next height, overshoots and settles like something
 * with weight. The grabber is the one idea: it bends into a chevron that
 * points the way the sheet is flying, sharper the faster it goes, and
 * flattens when it lands. As the sheet climbs past half, the map behind
 * darkens; below half the map pans so the pin stays centred in the
 * part you can still see. Left alone, it throws itself from height to height
 * (and stops the moment a pointer arrives).
 *
 * One file, React only. Paste it anywhere in a React 18+ project. Swap the
 * map and the place for your own content; the detents are in px of the screen.
 *
 *   <BottomSheet accent="#0a84ff" start="half" onDetentChange={(d) => log(d)} />
 *
 * Props
 *   accent          the pin, the route and the Directions button     "#0a84ff"
 *   start           where the sheet rests at first                    "half"
 *   sound           a tick when it lands, a faint notch as it passes  true
 *   onDetentChange  called with "peek" | "half" | "full" when it lands
 *
 * Keyboard: the grabber is a button. ↑/↓ move a height up or down, Enter or
 * Space steps up (and from full back to half), Esc drops to peek. Touch: drag
 * anywhere on the sheet (touch-action: none). Reduced motion: no spring, no
 * overshoot, no intro; the sheet moves straight to each height.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPE } from "react";

export type Detent = "peek" | "half" | "full";

type Props = {
  accent?: string;
  start?: Detent;
  sound?: boolean;
  onDetentChange?: (d: Detent) => void;
};

// What you see is the bottom 242px of a phone screen, 252 wide (6px bezel
// left, right and below; the top fades out instead of ending).
const SCREEN_H = 242;
const FADE = 40; // the top of the phone dissolves over this many px
const TOP_GAP = 46; // what stays of the map above a full sheet
const SHEET_H = SCREEN_H - TOP_GAP; // the sheet's own height at full
const VISIBLE: Record<Detent, number> = { peek: 82, half: 142, full: SHEET_H };
const ORDER: Detent[] = ["peek", "half", "full"];
const yOf = (d: Detent) => SHEET_H - VISIBLE[d]; // translateY of the sheet at a detent
const Y_MIN = yOf("full");
const Y_MAX = yOf("peek");

// Past an end the sheet follows less and less: d px of finger gives at most DIM px.
const DIM = 56;
const band = (d: number) => DIM * (1 - 1 / ((d * 0.55) / DIM + 1));
const rubber = (raw: number) => (raw < Y_MIN ? Y_MIN - band(Y_MIN - raw) : raw > Y_MAX ? Y_MAX + band(raw - Y_MAX) : raw);

export default function BottomSheet({ accent = "#0a84ff", start = "half", sound = true, onDetentChange }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [detent, setDetent] = useState<Detent>(start);
  const [dragging, setDragging] = useState(false);
  const [saved, setSaved] = useState(false);
  const reduced = useReducedMotion();
  const play = useSound(sound);

  // Everything that moves per frame lives here and is painted through CSS
  // variables, so a drag never re-renders React.
  const s = useRef({ y: yOf(start), v: 0, target: yOf(start), raf: 0 });
  const drag = useRef({ id: -1, startY: 0, startPos: 0, scale: 1, moved: false, t: 0, samples: [] as { y: number; t: number }[], vs: 0 });
  const swallowClick = useRef(false);

  const paint = useCallback(() => {
    const el = root.current;
    if (!el) return;
    const y = s.current.y;
    const vis = SHEET_H - y;
    // 0 at half → 1 at full (and a bit more on an overshoot): the map sinks back.
    const back = Math.max(0, Math.min(1.2, (vis - VISIBLE.half) / (VISIBLE.full - VISIBLE.half)));
    // The map pans to keep the pin in the middle of the part you can see.
    const pan = (FADE + SCREEN_H - Math.min(vis, VISIBLE.half)) / 2 + 16 - 104;
    el.style.setProperty("--bs-y", `${y.toFixed(2)}px`);
    el.style.setProperty("--bs-back", back.toFixed(4));
    el.style.setProperty("--bs-pan", `${pan.toFixed(2)}px`);
    el.style.setProperty("--bs-open", Math.max(0, Math.min(1, (vis - VISIBLE.peek) / (VISIBLE.half - VISIBLE.peek))).toFixed(3));
  }, []);

  const land = useCallback(
    (d: Detent, withSound: boolean, quiet = false) => {
      setDetent((prev) => {
        if (prev !== d && !quiet) onDetentChange?.(d);
        return d;
      });
      if (withSound) play([{ f: d === "peek" ? 520 : d === "half" ? 660 : 880, d: 0.035, g: 0.035, type: "triangle" }]);
    },
    [onDetentChange, play],
  );

  // A spring to the target, carrying whatever speed the sheet already has.
  // Slightly under-damped, so a flick overshoots a few px and settles.
  const springTo = useCallback(
    (d: Detent, withSound = false, quiet = false) => {
      const st = s.current;
      cancelAnimationFrame(st.raf);
      st.target = yOf(d);
      if (reduced) {
        st.y = st.target;
        st.v = 0;
        paint();
        land(d, withSound, quiet);
        return;
      }
      let last = performance.now();
      let ticked = false;
      // Loose enough that a throw overshoots and comes back: the weight.
      const k = 360;
      const c = 2 * 0.62 * Math.sqrt(k);
      const el = root.current;
      if (el) el.dataset.fly = "1";
      const tilt = (v: number) => el?.style.setProperty("--bs-tilt", Math.max(-20, Math.min(20, -v / 60)).toFixed(2));
      const step = (now: number) => {
        let dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        while (dt > 0) {
          const h = Math.min(dt, 1 / 240);
          st.v += (-k * (st.y - st.target) - c * st.v) * h;
          st.y += st.v * h;
          dt -= h;
        }
        // The tick lands with the sheet, not when the finger lets go.
        if (!ticked && Math.abs(st.y - st.target) < 6) {
          ticked = true;
          land(d, withSound, quiet);
        }
        if (Math.abs(st.v) < 6 && Math.abs(st.y - st.target) < 0.25) {
          st.y = st.target;
          st.v = 0;
          paint();
          if (el) delete el.dataset.fly;
          tilt(0);
          if (!ticked) land(d, withSound, quiet);
          return;
        }
        // The grabber keeps pointing the way the sheet is still travelling,
        // and flattens (with its own little bounce) once it has slowed.
        if (Math.abs(st.v) < 90 && el?.dataset.fly) delete el.dataset.fly;
        tilt(Math.abs(st.v) < 90 ? 0 : st.v);
        paint();
        st.raf = requestAnimationFrame(step);
      };
      st.raf = requestAnimationFrame(step);
    },
    [land, paint, reduced],
  );

  useEffect(() => {
    paint();
    const st = s.current;
    return () => cancelAnimationFrame(st.raf);
  }, [paint]);

  /* a new start is shown at once: the sheet is thrown there and rests a moment
     (silent, no onDetentChange: nobody moved it) */
  const firstStart = useRef(start);
  const shownStart = useRef(start);
  const hold = useRef(-1e9);
  useEffect(() => {
    if (shownStart.current === start) return;
    shownStart.current = start;
    hold.current = performance.now();
    const st = s.current;
    st.v = yOf(start) < st.y ? -1500 : 1300;
    springTo(start, false, true);
  }, [start, springTo]);

  // Nobody touching it: it throws itself from height to height, silently.
  useIdle(
    root,
    (n) => {
      if (performance.now() - hold.current < 3200) return;
      const d = (["full", "half", "peek", "half"] as const)[n % 4];
      const st = s.current;
      st.v = yOf(d) < st.y ? -1500 : 1300; // thrown, not slid
      springTo(d);
    },
    1900,
  );

  // A small intro the first time it is seen: up from peek to where it rests.
  useEffect(() => {
    const el = root.current;
    const start = firstStart.current;
    if (!el || reduced || start === "peek" || typeof IntersectionObserver === "undefined") return;
    let done = false;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || done) return;
      done = true;
      s.current.y = yOf("peek") + 30;
      paint();
      timer = window.setTimeout(() => springTo(start), 260);
      io.disconnect();
    }, { threshold: 0.4 });
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, [paint, reduced, springTo]);

  /* ------------------------------------------------------------ drag */

  const onDown = (e: RPE<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const st = s.current;
    cancelAnimationFrame(st.raf);
    st.v = 0;
    drag.current = {
      id: e.pointerId,
      startY: e.clientY,
      startPos: st.y,
      scale: el.offsetHeight ? r.height / el.offsetHeight : 1,
      moved: false,
      t: performance.now(),
      samples: [{ y: st.y, t: performance.now() }],
      vs: 0,
    };
    swallowClick.current = false;
  };

  const onMove = (e: RPE<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    const dy = (e.clientY - d.startY) / d.scale;
    if (!d.moved) {
      if (Math.abs(dy) < 4) return;
      d.moved = true;
      swallowClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setDragging(true);
    }
    const st = s.current;
    const prevY = st.y;
    st.y = rubber(d.startPos + dy);
    // A faint notch as the sheet passes a resting height, like a detent.
    for (const k of ORDER) {
      const ky = yOf(k);
      if ((prevY - ky) * (st.y - ky) < 0) play([{ f: 1400, d: 0.012, g: 0.012, type: "triangle" }]);
    }
    const now = performance.now();
    d.samples.push({ y: st.y, t: now });
    while (d.samples.length > 2 && now - d.samples[0].t > 90) d.samples.shift();
    const a = d.samples[0];
    const v = now > a.t ? ((st.y - a.y) / (now - a.t)) * 1000 : 0;
    d.vs = d.vs * 0.6 + v * 0.4;
    // The grabber bends into a chevron pointing the way you're going.
    const tilt = Math.max(-20, Math.min(20, -d.vs / 70));
    root.current?.style.setProperty("--bs-tilt", tilt.toFixed(2));
    paint();
  };

  const onUp = (e: RPE<HTMLDivElement>) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    d.id = -1;
    root.current?.style.setProperty("--bs-tilt", "0");
    if (!d.moved) {
      // A tap. If it caught the sheet mid-flight, let it finish landing;
      // the buttons handle their own clicks after this.
      const st = s.current;
      if (st.y !== st.target) springTo(ORDER.find((k) => yOf(k) === st.target) ?? "half");
      return;
    }
    setDragging(false);
    const st = s.current;
    const now = performance.now();
    const a = d.samples[0];
    const v = now - a.t < 140 && now > a.t ? ((st.y - a.y) / (now - a.t)) * 1000 : 0;
    // Where the sheet would coast to, then the nearest height to that.
    const near = (y: number) => {
      let b = 0;
      ORDER.forEach((k, i) => {
        if (Math.abs(yOf(k) - y) < Math.abs(yOf(ORDER[b]) - y)) b = i;
      });
      return b;
    };
    let to = near(st.y + v * 0.24);
    // A flick is a decision: however short the drag, it goes at least one
    // height the way it was thrown (and a hard one goes all the way).
    if (Math.abs(v) > 520) {
      const from = near(d.startPos);
      const dir = v < 0 ? 1 : -1;
      if ((to - from) * dir <= 0) to = Math.max(0, Math.min(2, from + dir));
    }
    const best = ORDER[to];
    st.v = Math.max(-3600, Math.min(3600, v));
    springTo(best, true);
  };

  const step = (dir: 1 | -1) => {
    const i = ORDER.indexOf(detent);
    const n = ORDER[Math.max(0, Math.min(2, i + dir))];
    if (n === detent) {
      // Already at the end: a small nudge that springs back says so.
      if (reduced) return;
      s.current.v = dir * -420;
      springTo(detent);
      return;
    }
    springTo(n, true);
  };

  const cycle = () => springTo(detent === "peek" ? "half" : detent === "half" ? "full" : "half", true);

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="bs"
        data-detent={detent}
        data-dragging={dragging || undefined}
        style={{ "--bs-accent": accent } as CSSProperties}
      >
        <div className="bs-phone">
        <div className="bs-screen">
          {/* the app behind: a map that sinks back when the sheet goes full */}
          <div className="bs-behind" aria-hidden={detent === "full"}>
            <div className="bs-map">
              <MapArt />
            </div>
            <button
              type="button"
              className="bs-dim"
              tabIndex={-1}
              aria-hidden
              onClick={() => detent === "full" && springTo("half", true)}
            />
          </div>

          <div
            className="bs-sheet"
            role="dialog"
            aria-label="Fiume Bakery"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onClickCapture={(e) => {
              if (swallowClick.current) {
                e.stopPropagation();
                e.preventDefault();
                swallowClick.current = false;
              }
            }}
          >
            <button
              type="button"
              className="bs-grab"
              aria-label={`Sheet: ${detent}. Press to resize`}
              aria-expanded={detent !== "peek"}
              onClick={cycle}
              onKeyDown={(e) => {
                if (e.key === "ArrowUp") step(1);
                else if (e.key === "ArrowDown") step(-1);
                else if (e.key === "Escape") springTo("peek", true);
                else return;
                e.preventDefault();
              }}
            >
              <span className="bs-grab-l" />
              <span className="bs-grab-r" />
            </button>

            <div className="bs-head">
              <div className="bs-title">
                <h3>Fiume Bakery</h3>
                <p>
                  Bakery · <b>Open</b> until 17:00 · 0.6 km
                </p>
              </div>
              <button
                type="button"
                className="bs-close"
                aria-label="Close"
                onClick={() => springTo("peek", true)}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m2 2 6 6M8 2 2 8" /></svg>
              </button>
            </div>

            <div className="bs-actions">
              <button type="button" className="bs-act bs-act-main" onClick={() => play([{ f: 740, d: 0.03, g: 0.03 }])}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8.6 1.3a.9.9 0 0 0-1.2 0L1.3 7.4a.9.9 0 0 0 0 1.2l6.1 6.1a.9.9 0 0 0 1.2 0l6.1-6.1a.9.9 0 0 0 0-1.2Zm-2.1 9.2V8.4c0-.4.3-.7.7-.7h2.4V6.2l2.3 2.1-2.3 2.1V8.9H7.9v1.6Z" /></svg>
                <span>12 min</span>
              </button>
              <button type="button" className="bs-act" onClick={() => play([{ f: 620, d: 0.03, g: 0.03 }])}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M4.4 1.6c.5-.2 1 0 1.3.4l1.3 2.1c.3.5.2 1.1-.2 1.4l-.9.8c.6 1.3 1.6 2.4 2.9 3.1l.8-.9c.4-.4 1-.5 1.4-.2l2.1 1.2c.5.3.7.9.5 1.4l-.5 1.2c-.3.7-1 1.1-1.8 1C6 12.7 3.2 9.9 2.8 5c-.1-.8.4-1.5 1.1-1.8Z" /></svg>
                <span>Call</span>
              </button>
              <button
                type="button"
                className="bs-act"
                aria-pressed={saved}
                onClick={() => {
                  setSaved((v) => !v);
                  play(saved ? [{ f: 520, d: 0.03, g: 0.03 }] : [{ f: 700, d: 0.03, g: 0.03 }, { f: 1050, d: 0.04, g: 0.03, at: 0.045 }]);
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" className="bs-save"><path d="M4.2 1.8h7.6c.6 0 1 .4 1 1v11.1c0 .4-.5.7-.8.4L8 11.6l-4 2.7c-.3.3-.8 0-.8-.4V2.8c0-.6.4-1 1-1Z" /></svg>
                <span>{saved ? "Saved" : "Save"}</span>
              </button>
              <button type="button" className="bs-act" onClick={() => play([{ f: 620, d: 0.03, g: 0.03 }])}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M8 10V1.8M5.2 4.4 8 1.6l2.8 2.8M4.6 7H3.8a1 1 0 0 0-1 1v5.2a1 1 0 0 0 1 1h8.4a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1h-.8" /></svg>
                <span>Share</span>
              </button>
            </div>

            <div className="bs-more">
              <div className="bs-photos" aria-hidden>
                <span className="bs-ph bs-ph-1" />
                <span className="bs-ph bs-ph-2" />
                <span className="bs-ph bs-ph-3" />
              </div>
            </div>
          </div>
          <span className="bs-home" aria-hidden />
        </div>
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------------- map art */

// A drawn street map: land, a river, a park, roads with casings, the
// route from you to the pin. Fixed numbers, so server and browser agree.
function MapArt() {
  const roads = [
    "M-10 -30 C 50 -36, 150 -20, 280 -40",
    "M-10 70 C 60 64, 120 80, 280 58",
    "M-10 168 C 70 160, 160 176, 280 150",
    "M58 -100 C 64 80, 50 160, 70 370",
    "M180 -100 C 170 90, 196 200, 184 370",
    "M-10 250 L 280 236",
  ];
  const minor = [
    "M120 -100 L 128 370",
    "M-10 118 L 280 108",
    "M-10 210 L 280 196",
    "M230 -100 L 238 370",
    "M10 -100 L 18 370",
  ];
  const blocks: [number, number, number, number][] = [
    [72, 82, 40, 20], [134, 84, 38, 18], [76, 124, 38, 28], [140, 118, 34, 40],
    [196, 76, 28, 22], [196, 118, 28, 40], [22, 124, 28, 30], [24, 176, 26, 24],
    [76, 182, 40, 18], [140, 182, 34, 14], [196, 164, 30, 24], [244, 120, 30, 30],
  ];
  return (
    <svg viewBox="0 -90 260 450" width="260" height="450" className="bs-map-svg">
      <rect y="-90" width="260" height="450" fill="#edece8" />
      <path d="M-10 -100 H 130 C 128 -40, 118 0, 112 6 C 96 14, 60 22, 34 44 C 16 58, 4 50, -10 60 Z" fill="#bcd7ee" />
      <path d="M200 260 h 70 v 80 h -84 c 4 -30, 2 -60, 14 -80 Z" fill="#cfe6c7" />
      <rect x="74" y="200" width="40" height="34" rx="6" fill="#cfe6c7" />
      {blocks.map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="#e3e1dc" />
      ))}
      <g fill="none" strokeLinecap="round">
        {minor.map((d) => (
          <path key={d} d={d} stroke="#ffffff" strokeWidth="4" />
        ))}
        {roads.map((d) => (
          <path key={d} d={d} stroke="#dcdad4" strokeWidth="10" />
        ))}
        {roads.map((d) => (
          <path key={d + "f"} d={d} stroke="#ffffff" strokeWidth="7.5" />
        ))}
      </g>
      <path className="bs-route" d="M100 206 C 106 186, 120 170, 124 150 S 128 116, 132 104" fill="none" stroke="var(--bs-accent)" strokeWidth="4" strokeLinecap="round" strokeDasharray="0.1 7" />
      <g transform="translate(100 206)">
        <circle r="10" fill="var(--bs-accent)" opacity=".16" />
        <circle r="5.2" fill="#fff" />
        <circle r="3.8" fill="var(--bs-accent)" />
      </g>
      <g transform="translate(132 104)">
        <g className="bs-pin">
        <ellipse cx="0" cy="1" rx="6" ry="2.2" fill="#000" opacity=".16" />
        <path d="M0 0 C -2 -6, -11 -10, -11 -19 a11 11 0 0 1 22 0 c0 9, -9 13, -11 19Z" fill="var(--bs-accent)" />
        <circle cx="0" cy="-19" r="4" fill="#fff" />
        </g>
      </g>
      <text x="147" y="90" className="bs-map-label">Fiume Bakery</text>
      <text x="22" y="34" className="bs-map-water">Canale</text>
    </svg>
  );
}

/* ------------------------------------------------------------ helpers */

// When nobody is touching the block it plays itself: `tick(n)` runs every
// `every` ms. It stops the moment a pointer or the keyboard arrives, starts
// again `rest` ms after they leave, pauses off screen and never runs under
// reduced motion. Delete the hook and its call to make it wait for a hand.
function useIdle(ref: { current: HTMLElement | null }, tick: (n: number) => void, every = 1800, rest = 2600) {
  const fn = useRef(tick);
  useEffect(() => {
    fn.current = tick;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let timer = 0;
    let wait = 0;
    let seen = false;
    let held = false;
    const stop = () => {
      clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      if (seen && !held) timer = window.setInterval(() => fn.current(n++), every);
    };
    const take = () => {
      held = true;
      clearTimeout(wait);
      stop();
    };
    const leave = () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        held = false;
        start();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) start();
      else stop();
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("focusin", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      stop();
      clearTimeout(wait);
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("focusin", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
    };
  }, [ref, every, rest]);
}

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return r;
}

// A tiny synthesized sound. The AudioContext is made on first use (always
// inside a gesture), never before one, and stays silent when the page sets
// <html data-cd-mute="1">. Each note is ≤ 60 ms and quiet (peak ≤ 0.06).
type Note = { f: number; d?: number; g?: number; at?: number; type?: OscillatorType };
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (notes: Note[]) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        if (!ctx.current) {
          const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (!AC) return;
          ctx.current = new AC();
        }
        const c = ctx.current;
        if (c.state === "suspended") void c.resume();
        const t0 = c.currentTime + 0.01;
        for (const n of notes) {
          const at = t0 + (n.at ?? 0);
          const d = Math.min(0.06, n.d ?? 0.04);
          const o = c.createOscillator();
          const g = c.createGain();
          o.type = n.type ?? "sine";
          o.frequency.setValueAtTime(n.f, at);
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime(Math.min(0.06, n.g ?? 0.04), at + 0.005);
          g.gain.exponentialRampToValueAtTime(0.0001, at + d);
          o.connect(g).connect(c.destination);
          o.start(at);
          o.stop(at + d + 0.02);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}

/* ------------------------------------------------------------------ css */

const css = `
.bs {
  --bs-y: ${yOf("half")}px; --bs-back: 0; --bs-pan: 0px; --bs-open: 1; --bs-tilt: 0;
  position: relative; width: 264px; height: ${SCREEN_H + 6}px;
  font-family: inherit; color: #17181a; -webkit-tap-highlight-color: transparent;
}
/* The phone's shadow on the table: outside the fade, so it stays whole. */
.bs::before {
  content: ""; position: absolute; left: 26px; right: 26px; bottom: -4px; height: 26px; border-radius: 50%;
  background: rgba(0,0,0,.32); filter: blur(16px);
}
/* Only the bottom of the phone: the body dissolves upward instead of being cut. */
.bs-phone {
  position: absolute; inset: 0; padding: 0 6px 6px; box-sizing: border-box;
  border-radius: 0 0 40px 40px; background: #0c0c0d;
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 ${FADE}px);
  mask-image: linear-gradient(to bottom, transparent 0, #000 ${FADE}px);
}
.bs-screen { position: relative; width: 100%; height: 100%; border-radius: 0 0 34px 34px; overflow: hidden; background: #000; isolation: isolate; }

.bs-behind {
  position: absolute; inset: 0; overflow: hidden; background: #edece8;
}
.bs-map { position: absolute; left: -4px; top: -90px; transform: translateY(var(--bs-pan)); will-change: transform; }
.bs-map-svg { display: block; }
.bs-map-label { font-family: inherit; font-size: 9.5px; font-weight: 500; fill: #17181a; paint-order: stroke; stroke: #fff; stroke-width: 3px; stroke-linejoin: round; }
.bs-map-water { font-family: inherit; font-size: 8.5px; font-style: normal; letter-spacing: .14em; fill: #5d8bb3; text-transform: uppercase; }
.bs-route { animation: bs-march 1.4s linear infinite; }
@keyframes bs-march { to { stroke-dashoffset: -7.1; } }
.bs-pin { animation: bs-drop 600ms cubic-bezier(.3,1.5,.5,1) both; }
@keyframes bs-drop { from { transform: translateY(-18px); opacity: 0; } }

.bs-dim {
  all: unset; position: absolute; inset: 0; background: #000;
  opacity: calc(var(--bs-back) * .34); pointer-events: none;
}
.bs[data-detent="full"] .bs-dim { pointer-events: auto; cursor: pointer; }

.bs-sheet {
  position: absolute; left: 0; right: 0; top: ${TOP_GAP}px; height: ${SHEET_H + 80}px;
  transform: translateY(var(--bs-y)); will-change: transform;
  background: #fff; border-radius: 24px 24px 0 0;
  box-shadow: 0 -1px 0 rgba(0,0,0,.05), 0 -12px 30px -12px rgba(0,0,0,.3);
  touch-action: none; user-select: none; -webkit-user-select: none; cursor: grab;
}
.bs[data-dragging] .bs-sheet { cursor: grabbing; }
.bs-home {
  position: absolute; left: 50%; bottom: 7px; width: 96px; height: 4px; margin-left: -48px; border-radius: 4px;
  background: #17181a; pointer-events: none; z-index: 2;
}

/* The grabber: two halves that tilt into a chevron with the throw. */
.bs-grab {
  all: unset; box-sizing: border-box; position: absolute; top: 0; left: 50%; width: 64px; height: 20px; margin-left: -32px;
  display: flex; justify-content: center; align-items: center; cursor: inherit; border-radius: 8px;
}
.bs-grab-l, .bs-grab-r { display: block; width: 18px; height: 5px; background: #d4d3cf; }
.bs-grab-l { border-radius: 3px 0 0 3px; transform-origin: 100% 50%; transform: rotate(calc(var(--bs-tilt) * -1deg)) translateX(.5px); }
.bs-grab-r { border-radius: 0 3px 3px 0; transform-origin: 0% 50%; transform: rotate(calc(var(--bs-tilt) * 1deg)) translateX(-.5px); }
.bs-grab-l, .bs-grab-r { transition: transform 460ms cubic-bezier(.3,1.6,.5,1), background-color 200ms; }
.bs[data-dragging] .bs-grab-l, .bs[data-dragging] .bs-grab-r { transition: transform 70ms linear, background-color 200ms; background: #a9a8a4; }
.bs[data-fly] .bs-grab-l, .bs[data-fly] .bs-grab-r { transition: transform 70ms linear, background-color 200ms; }
.bs-grab:focus-visible { box-shadow: 0 0 0 2px var(--bs-accent); }

.bs-head { display: flex; align-items: flex-start; gap: 10px; padding: 20px 16px 0; }
.bs-title { flex: 1; min-width: 0; }
.bs-title h3 { margin: 0; font-size: 17px; line-height: 22px; font-weight: 600; letter-spacing: -.02em; }
.bs-title p { margin: 2px 0 0; font-size: 12px; line-height: 16px; color: #737270; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.bs-title b { font-weight: 500; color: #1f9d55; }
.bs-close {
  all: unset; box-sizing: border-box; width: 26px; height: 26px; margin-top: 1px; border-radius: 99px; display: grid; place-items: center;
  background: #f1f1f1; color: #737270; cursor: pointer; transition: transform 160ms, background-color 160ms;
}
.bs-close:hover { background: #e6e6e6; }
.bs-close:active { transform: scale(.9); }
.bs-close:focus-visible { box-shadow: 0 0 0 2px var(--bs-accent); }

.bs-actions {
  display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; padding: 12px 12px 0;
  opacity: var(--bs-open); transform: translateY(calc((1 - var(--bs-open)) * 10px)) scale(calc(.96 + var(--bs-open) * .04));
}
.bs-act {
  all: unset; box-sizing: border-box; height: 44px; border-radius: 12px; background: #f1f1f1; color: var(--bs-accent);
  display: grid; justify-items: center; align-content: center; gap: 3px; cursor: pointer;
  font-size: 11px; font-weight: 500; transition: transform 160ms cubic-bezier(.3,1.4,.5,1), background-color 160ms;
}
.bs-act span { color: #17181a; font-variant-numeric: tabular-nums; }
.bs-act:hover { background: #e9e9e9; }
.bs-act:active { transform: scale(.94); }
.bs-act:focus-visible { box-shadow: 0 0 0 2px var(--bs-accent); }
.bs-act-main { background: var(--bs-accent); color: #fff; }
.bs-act-main span { color: #fff; }
.bs-act-main:hover { background: color-mix(in srgb, var(--bs-accent) 88%, #000); }
.bs-save { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linejoin: round; transition: fill 160ms; }
.bs-act[aria-pressed="true"] .bs-save { fill: currentColor; animation: bs-pop 380ms cubic-bezier(.3,1.8,.5,1); }
@keyframes bs-pop { 0% { transform: scale(.6); } }

/* The photos only exist above half: they rise in with the last stretch. */
.bs-more {
  padding: 10px 12px 0;
  opacity: min(1, calc(var(--bs-back) * 1.6)); transform: translateY(calc((1 - min(1, var(--bs-back))) * 14px));
}
.bs-photos { display: grid; grid-template-columns: 1.3fr 1fr 1fr; gap: 5px; height: 44px; }
.bs-ph { border-radius: 10px; position: relative; overflow: hidden; }
.bs-ph::after { content: ""; position: absolute; inset: 0; box-shadow: inset 0 0 0 1px rgba(0,0,0,.06); border-radius: inherit; }
.bs-ph-1 { background: radial-gradient(60% 70% at 40% 60%, #e7b277 0 38%, #b8743c 56%, transparent 58%), radial-gradient(40% 50% at 78% 30%, #f2d1a6 0 40%, transparent 42%), linear-gradient(160deg, #5a3a26, #2e1d14); }
.bs-ph-2 { background: radial-gradient(34% 34% at 50% 52%, #f3e6d3 0 55%, #c9a27c 58% 66%, transparent 68%), linear-gradient(200deg, #a7b6b0, #6f817b); }
.bs-ph-3 { background: linear-gradient(90deg, transparent 0 46%, rgba(255,255,255,.18) 46% 48%, transparent 48%), linear-gradient(180deg, #f4efe7 0 46%, #cdb79a 46% 60%, #8f6f52 60%); }

@media (prefers-reduced-motion: reduce) {
  .bs-route, .bs-pin { animation: none; }
  .bs-grab-l, .bs-grab-r, .bs-act, .bs-close { transition: none; }
}
`;
