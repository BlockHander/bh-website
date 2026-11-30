"use client";
// Construct Design · gather. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=gather

/**
 * GATHER · iPhone app screen (Social)
 *
 * The "today" feed of an app for small local circles: suppers, runs, studios.
 * Three tall cards on a near-black ground, one of them cut off by the tab bar,
 * so the feed reads as something that scrolls.
 *
 *   the feed        really scrolls: drag it and it follows your finger, let go
 *                   and it coasts, pull past either end and it rubber-bands back.
 *                   The photograph slides a little slower than its card
 *   the supper      a photograph that fades into its own colour, so the type
 *                   sits on colour and not on a black gradient. "Add to
 *                   calendar" squeezes into a tick and opens again as "Added",
 *                   and the time chip rolls from the hour to how long is left.
 *                   Press again to undo
 *   the river       the other two cards are filled with slow bands of blurred
 *                   colour, drawn in code on a tiny canvas (52×50) and scaled
 *                   up. Point at one and the bands bend round you; press and a
 *                   ring travels out
 *   the tab bar     five tabs: the line icon fills and gives a small spring,
 *                   the heading rolls over, the cards come up again in a new
 *                   order. A red dot lands on Inbox and clears when you open it
 *
 * Left alone it plays itself (the feed glides down and back, the supper is
 * added and undone, the dot lands), without a sound, and stops for six seconds
 * after any real touch. Everything pauses off screen.
 *
 * One file, React only; Inter Tight from Google Fonts; one photograph and four
 * faces in /design/apps/gather/.
 *
 *   <Gather />
 *   <Gather river="rose" tint="#2f3a44" autoplay={false} />
 *
 * Props
 *   river      the colours of the second card: "dusk" | "rose" | "moss"     "dusk"
 *   tint       the colour the photograph fades into                         "#3a4231"
 *   photo      the supper's photograph                                      "/design/apps/gather/table.webp"
 *   faces      three faces for the people going                             ["/design/apps/gather/face-1.webp", …]
 *   me         the face on the Profile tab                                  "/design/apps/gather/me.webp"
 *   autoplay   play itself when left alone                                  true
 *   sound      a tick on the tabs, two notes on "Add to calendar"           true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the feed (↑ ↓ PageUp PageDown Home End scroll it), to each
 * button, and to the tab bar (← → move between tabs). Reduced motion: the
 * rivers hold still, the feed jumps instead of gliding, nothing plays itself.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type MutableRefObject, type PointerEvent as RPointerEvent } from "react";

type RiverName = "dusk" | "rose" | "moss";
type Props = {
  river?: RiverName;
  tint?: string;
  photo?: string;
  faces?: string[];
  me?: string;
  autoplay?: boolean;
  sound?: boolean;
};

const H = 852;
const TOP = 131; // where the first card starts
const CARD = 336;
const GAP = 16;
const BAR = 92; // tab bar with the home indicator
const MAX = TOP + CARD * 3 + GAP * 2 + 16 + BAR - H; // how far the feed can travel
const HEADS = ["Today, Thursday 19", "Near you this week", "Your circles", "New for you", "Your Thursday"];
const TABS = ["Home", "Discover", "Chats", "Inbox", "Profile"];
// every tab deals the same three cards in its own order (supper, river, run)
const ORDERS = [[0, 1, 2], [2, 0, 1], [1, 2, 0], [1, 0, 2], [0, 2, 1]];

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const inOut = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

/* ----------------------------------------------------------- the river --
   Soft bands of colour that bend. Each pixel of a tiny buffer asks "how far
   along the river am I?" (a diagonal, pushed about by a few slow sines) and
   takes its colour from a looped palette. CSS scales it up and blurs it. */
const RW = 52;
const RH = 50;
type Stop = [number, string];
const RIVERS: Record<RiverName, Stop[]> = {
  dusk: [[0, "#f39c39"], [0.15, "#ee7a2b"], [0.29, "#dd6a4e"], [0.39, "#a37f83"], [0.5, "#2f7091"], [0.61, "#153f66"], [0.72, "#2a6c8d"], [0.81, "#93a39a"], [0.91, "#f5b250"], [1, "#f39c39"]],
  rose: [[0, "#f5aa80"], [0.17, "#ee7459"], [0.33, "#c9486a"], [0.5, "#6d2a55"], [0.62, "#391a40"], [0.74, "#7c3561"], [0.88, "#e98a70"], [1, "#f5aa80"]],
  moss: [[0, "#d9d49b"], [0.18, "#a9b85c"], [0.36, "#5d8a4a"], [0.52, "#1f4a3a"], [0.64, "#12322c"], [0.76, "#2f6a4c"], [0.9, "#c4c97e"], [1, "#d9d49b"]],
};
const hex = (h: string) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
function makeLut(stops: Stop[]): Uint8ClampedArray {
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const p = i / 255;
    let k = 0;
    while (k < stops.length - 2 && p > stops[k + 1][0]) k++;
    const a = stops[k], b = stops[k + 1];
    let f = clamp((p - a[0]) / (b[0] - a[0] || 1), 0, 1);
    f = f * f * (3 - 2 * f);
    const ca = hex(a[1]), cb = hex(b[1]);
    for (let c = 0; c < 3; c++) lut[i * 3 + c] = ca[c] + (cb[c] - ca[c]) * f;
  }
  return lut;
}
type Touch = { x: number; y: number; tx: number; ty: number; k: number; tk: number; now: number; rips: { x: number; y: number; t: number }[] };
const newTouch = (): Touch => ({ x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, k: 0, tk: 0, now: 0, rips: [] });

function River({ name, seed, run, still, touch }: { name: RiverName; seed: number; run: boolean; still: boolean; touch: MutableRefObject<Touch> }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const clock = useRef(seed);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    const lut = makeLut(RIVERS[name] ?? RIVERS.dusk);
    const img = ctx.createImageData(RW, RH);
    const px = img.data;
    const asp = RH / RW;
    const draw = (t: number) => {
      const p = touch.current;
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      p.k += (p.tk - p.k) * 0.09;
      p.rips = p.rips.filter((r) => p.now - r.t < 3);
      let o = 0;
      for (let j = 0; j < RH; j++) {
        const v0 = (j / (RH - 1)) * asp;
        for (let i = 0; i < RW; i++) {
          let u = i / (RW - 1), v = v0, ph = 0;
          if (p.k > 0.01) {
            // the pointer: the bands open round it
            const dx = u - p.x, dy = v - p.y * asp;
            const g = p.k * 0.8 * Math.exp(-(dx * dx + dy * dy) / 0.045);
            u -= dx * g;
            v -= dy * g;
          }
          for (const r of p.rips) {
            // a press: one ring of shifted colour travelling out
            const age = p.now - r.t;
            const w = Math.hypot(u - r.x, v - r.y * asp) - age * 0.5;
            ph += 0.2 * Math.exp(-(w * w) / 0.005) * Math.exp(-age * 1.3);
          }
          const qx = u + 0.17 * Math.sin(2.1 * v + t * 0.21) + 0.07 * Math.sin(4.3 * u - t * 0.13);
          const qy = v + 0.15 * Math.sin(1.7 * u - t * 0.17) + 0.06 * Math.sin(3.9 * v + t * 0.11);
          let f = 0.62 * qx - 0.84 * qy + 0.2 * Math.sin(2.4 * qx + 1.3 * qy + t * 0.09) + t * 0.03 + ph;
          f -= Math.floor(f);
          const c = ((f * 255) | 0) * 3;
          px[o++] = lut[c];
          px[o++] = lut[c + 1];
          px[o++] = lut[c + 2];
          px[o++] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };
    draw(clock.current);
    if (still || !run) return;
    let raf = 0, last = 0, acc = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!last) last = now;
      acc += Math.min(0.05, (now - last) / 1000);
      last = now;
      if (acc < 1 / 31) return; // thirty frames a second is plenty for something this slow
      clock.current += acc;
      touch.current.now += acc;
      acc = 0;
      draw(clock.current);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [name, run, still, touch]);
  return <canvas ref={ref} className="ga-river" width={RW} height={RH} aria-hidden />;
}

export default function Gather({
  river = "dusk",
  tint = "#3a4231",
  photo = "/design/apps/gather/table.webp",
  faces = ["/design/apps/gather/face-1.webp", "/design/apps/gather/face-2.webp", "/design/apps/gather/face-3.webp"],
  me = "/design/apps/gather/me.webp",
  autoplay = true,
  sound = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState(0);
  const [flip, setFlip] = useState(0); // 0 until a tab is chosen, then 1 / 2 in turn (restarts the cards' entrance)
  const [hop, setHop] = useState(-1);
  const [dot, setDot] = useState(false);
  const [added, setAdded] = useState(0); // 0 untouched · 1 added · 2 undone
  const [joined, setJoined] = useState(0);
  const [seen, setSeen] = useState(false);
  const [still, setStill] = useState(false);
  const touchA = useRef<Touch>(newTouch());
  const touchB = useRef<Touch>(newTouch());
  const lastTouch = useRef(-1e9);
  const play = useSound(sound);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setStill(mq.matches);
    on();
    mq.addEventListener("change", on);
    const el = root.current;
    if (!el) return () => mq.removeEventListener("change", on);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => {
      mq.removeEventListener("change", on);
      io.disconnect();
    };
  }, []);

  /* ---------------------------------------------------------- the feed --
     One number: how far the feed has travelled. A drag sets it, a release
     lets it coast (iOS's 0.998 a millisecond), the ends are springs. */
  const sc = useRef({ y: 0, v: 0, mode: "rest" as "rest" | "drag" | "fling" | "glide", g0: 0, g1: 0, gt: 0, gd: 1, raf: 0, last: 0 });
  const put = useCallback(() => {
    const el = list.current;
    if (!el) return;
    const y = sc.current.y;
    el.style.transform = `translate3d(0,${(-y).toFixed(2)}px,0)`;
    el.style.setProperty("--ga-y", y.toFixed(1));
  }, []);
  const tick = useCallback(
    (now: number) => {
      const s = sc.current;
      const dt = Math.min(0.034, (now - (s.last || now)) / 1000);
      s.last = now;
      if (s.mode === "glide") {
        const p = clamp((now - s.gt) / s.gd, 0, 1);
        s.y = s.g0 + (s.g1 - s.g0) * inOut(p);
        if (p >= 1) s.mode = "rest";
      } else if (s.mode === "fling") {
        if (s.y < 0 || s.y > MAX) {
          const b = s.y < 0 ? 0 : MAX;
          s.v += (-240 * (s.y - b) - 30 * s.v) * dt;
          s.y += s.v * dt;
          if (Math.abs(s.y - b) < 0.3 && Math.abs(s.v) < 6) {
            s.y = b;
            s.mode = "rest";
          }
        } else {
          s.v *= Math.pow(0.135, dt);
          s.y += s.v * dt;
          if (Math.abs(s.v) < 8) s.mode = "rest";
        }
      }
      put();
      s.raf = s.mode === "glide" || s.mode === "fling" ? requestAnimationFrame(tick) : 0;
      if (!s.raf) s.last = 0;
    },
    [put]
  );
  const go = useCallback(() => {
    const s = sc.current;
    if (!s.raf) s.raf = requestAnimationFrame(tick);
  }, [tick]);
  const glide = useCallback(
    (to: number, ms: number) => {
      const s = sc.current;
      const t = clamp(to, 0, MAX);
      if (still) {
        s.y = t;
        s.mode = "rest";
        put();
        return;
      }
      s.mode = "glide";
      s.g0 = s.y;
      s.g1 = t;
      s.gt = performance.now();
      s.gd = ms;
      go();
    },
    [go, put, still]
  );
  useEffect(() => () => cancelAnimationFrame(sc.current.raf), []);

  const drag = useRef<{ id: number; y0: number; s0: number; moved: boolean; py: number; pt: number; scale: number } | null>(null);
  const dragged = useRef(false);
  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const s = sc.current;
    if (s.mode !== "rest") s.mode = "rest";
    const r = root.current?.getBoundingClientRect();
    drag.current = { id: e.pointerId, y0: e.clientY, s0: s.y, moved: false, py: e.clientY, pt: e.timeStamp, scale: r && r.height ? r.height / H : 1 };
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dy = (e.clientY - d.y0) / d.scale;
    if (!d.moved) {
      if (Math.abs(dy) < 6) return;
      d.moved = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const s = sc.current;
    const raw = d.s0 - dy;
    // past either end the feed gives, but only by a part of the pull
    s.y = raw < 0 ? raw * 0.42 : raw > MAX ? MAX + (raw - MAX) * 0.42 : raw;
    const dt = Math.max(1, e.timeStamp - d.pt) / 1000;
    s.v = s.v * 0.4 + (-(e.clientY - d.py) / d.scale / dt) * 0.6;
    d.py = e.clientY;
    d.pt = e.timeStamp;
    s.mode = "drag";
    put();
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) return;
    dragged.current = true;
    setTimeout(() => (dragged.current = false), 0);
    const s = sc.current;
    if (e.timeStamp - d.pt > 90) s.v = 0;
    s.v = clamp(s.v, -3200, 3200);
    s.mode = "fling";
    go();
  };
  const onFeedKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const y = sc.current.mode === "glide" ? sc.current.g1 : sc.current.y;
    const to = e.key === "ArrowDown" ? y + 120 : e.key === "ArrowUp" ? y - 120 : e.key === "PageDown" ? y + CARD + GAP : e.key === "PageUp" ? y - CARD - GAP : e.key === "Home" ? 0 : e.key === "End" ? MAX : null;
    if (to === null) return;
    e.preventDefault();
    glide(to, 320);
  };

  /* ------------------------------------------------------------ actions */
  const pick = useCallback(
    (i: number, real: boolean) => {
      if (real) play({ f: 640, to: 520, d: 0.03, g: 0.035, type: "triangle" });
      setHop(i);
      if (i === 3) setDot(false);
      if (i === tab) return;
      setTab(i);
      setFlip((f) => (f === 1 ? 2 : 1));
      glide(0, 300);
    },
    [glide, play, tab]
  );
  const onBarKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (tab + d + TABS.length) % TABS.length;
    pick(n, true);
    (e.currentTarget.children[n] as HTMLElement | undefined)?.focus();
  };
  const toggle = (which: "add" | "join") => {
    const on = which === "add" ? added !== 1 : joined !== 1;
    (which === "add" ? setAdded : setJoined)(on ? 1 : 2);
    play(on ? [{ f: 740, d: 0.045, g: 0.04 }, { f: 1110, d: 0.05, g: 0.04, at: 0.07 }] : { f: 520, to: 380, d: 0.05, g: 0.035 });
  };

  /* ---------------------------------------------------------- self-play --
     DEMO: left alone, the screen shows what it does. Remove this effect (or
     pass autoplay={false}) in a real app. */
  useEffect(() => {
    if (!autoplay || !seen || still) return;
    const steps: [number, () => void][] = [
      [3400, () => setAdded(1)],
      [5400, () => glide(CARD + GAP, 1400)],
      [8200, () => glide(MAX, 1200)],
      [9700, () => setDot(true)],
      [11300, () => glide(0, 1500)],
      [13300, () => setAdded((a) => (a === 1 ? 2 : a))],
      [14800, () => setDot(false)],
    ];
    let start = performance.now(), at = 0;
    const id = setInterval(() => {
      const now = performance.now();
      if (now - lastTouch.current < 6000 || drag.current) {
        // someone is using it: wait, then start the round again
        start = now;
        at = 0;
        return;
      }
      const t = now - start;
      while (at < steps.length && t >= steps[at][0]) steps[at++][1]();
      if (t > 16200) {
        start = now;
        at = 0;
      }
    }, 120);
    return () => clearInterval(id);
  }, [autoplay, seen, still, glide]);

  const real = () => (lastTouch.current = performance.now());
  const riverPointer = (t: MutableRefObject<Touch>) => ({
    onPointerMove: (e: RPointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      t.current.tx = (e.clientX - r.left) / r.width;
      t.current.ty = (e.clientY - r.top) / r.height;
      t.current.tk = e.pointerType === "mouse" || e.buttons ? 1 : 0;
    },
    onPointerLeave: () => (t.current.tk = 0),
    onPointerDown: (e: RPointerEvent<HTMLElement>) => {
      const r = e.currentTarget.getBoundingClientRect();
      if (!still) t.current.rips.push({ x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height, t: t.current.now });
    },
  });
  const order = ORDERS[tab] ?? ORDERS[0];
  const run = seen && !still;
  const second: RiverName = river === "rose" ? "dusk" : "rose";

  return (
    <div ref={root} className="ga-root" data-still={still || undefined} style={{ "--ga-tint": tint } as CSSProperties} onPointerDownCapture={real} onKeyDownCapture={real}>
      <style>{css}</style>

      <div
        className="ga-view"
        tabIndex={0}
        role="region"
        aria-label={`${HEADS[tab]}: the feed`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onKeyDown={onFeedKey}
        onClickCapture={(e) => {
          if (!dragged.current) return;
          e.stopPropagation();
          e.preventDefault();
        }}
      >
        <div ref={list} className="ga-list" data-flip={flip}>
          <h1 className="ga-head" key={tab}>
            {HEADS[tab]}
          </h1>

          {/* the supper: a photograph that fades into its own colour */}
          <article className="ga-card ga-photo" style={{ order: order[0], "--ga-i": order[0] } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ga-img" src={photo} alt="Hands setting stoneware bowls on a long wooden table by candlelight" draggable={false} />
            <span className="ga-melt" aria-hidden />
            <span className="ga-fade" aria-hidden />
            <span className="ga-grain" aria-hidden />
            <span className="ga-chip" data-on={added === 1}>
              <svg className="ga-clock" viewBox="0 0 18 18" width="18" height="18" aria-hidden>
                <circle cx="9" cy="9" r="8" fill="currentColor" />
                <path className="ga-hand" d="M9 4.6V9" />
                <path className="ga-hand ga-hand-h" d="M9 9l2.9 1.8" />
              </svg>
              <span className="ga-roll">
                <span aria-hidden={added === 1}>Today, 18:30</span>
                <span aria-hidden={added !== 1}>In 8 h 49 min</span>
              </span>
            </span>
            <button type="button" className="ga-more" aria-label="More about Long table supper">
              <i /><i /><i />
            </button>
            <div className="ga-body">
              <div className="ga-going">
                <span className="ga-faces">
                  {faces.slice(0, 3).map((f, i) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={i} src={f} alt="" draggable={false} />
                  ))}
                </span>
                <span className="ga-count">{added === 1 ? "12 going, with you" : "11 going"}</span>
              </div>
              <h2>Long table supper</h2>
              <p>One pot, twelve seats, bring your own bowl. Ines hosts above the Leith bakery.</p>
              <Pill state={added} idle="Add to calendar" done="Added · Thu 18:30" onPress={() => toggle("add")} />
            </div>
          </article>

          {/* the river: what the app noticed about your week */}
          <article className="ga-card ga-flow" data-river={river} style={{ order: order[1], "--ga-i": order[1] } as CSSProperties} {...riverPointer(touchA)}>
            <River name={river} seed={7.3} run={run} still={still} touch={touchA} />
            <span className="ga-shade" aria-hidden />
            <span className="ga-grain" aria-hidden />
            <span className="ga-chip">
              <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden>
                <path fill="currentColor" fillRule="evenodd" d="M9 1a8 8 0 1 1 0 16A8 8 0 0 1 9 1ZM5.2 9.4v3h1.7v-3H5.2Zm2.95-3.6v6.6h1.7V5.8h-1.7Zm2.95 2v4.6h1.7V7.8h-1.7Z" />
              </svg>
              <span>Insight</span>
            </span>
            <button type="button" className="ga-more" aria-label="More about this insight">
              <i /><i /><i />
            </button>
            <div className="ga-body">
              <h2>Three in a row</h2>
              <p>You have shown up three Thursdays running. Regulars get the seat by the window.</p>
            </div>
          </article>

          {/* a second river: a circle you could join */}
          <article className="ga-card ga-flow" data-river={second} style={{ order: order[2], "--ga-i": order[2] } as CSSProperties} {...riverPointer(touchB)}>
            <River name={second} seed={21.9} run={run} still={still} touch={touchB} />
            <span className="ga-shade" aria-hidden />
            <span className="ga-grain" aria-hidden />
            <span className="ga-chip">
              <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden>
                <path fill="currentColor" fillRule="evenodd" d="M9 1a8 8 0 1 1 0 16A8 8 0 0 1 9 1Zm0 3.6a4.4 4.4 0 1 0 0 8.8 4.4 4.4 0 0 0 0-8.8Zm0 2.3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2Z" />
              </svg>
              <span>New circle</span>
            </span>
            <button type="button" className="ga-more" aria-label="More about Sunday slow run">
              <i /><i /><i />
            </button>
            <div className="ga-body">
              <h2>Sunday slow run</h2>
              <p>Eight kilometres along the Water of Leith at talking pace. Coffee after, always.</p>
              <Pill state={joined} idle="Join the circle" done="You're in · Sun 9:00" onPress={() => toggle("join")} />
            </div>
          </article>
        </div>
      </div>

      <span className="ga-topfade" aria-hidden />
      <StatusBar />

      <nav className="ga-bar-wrap" aria-label="Sections">
        <div className="ga-bar" role="tablist" onKeyDown={onBarKey}>
          {TABS.map((label, i) => (
            <button key={label} type="button" role="tab" aria-selected={tab === i} tabIndex={tab === i ? 0 : -1} className="ga-tab" data-on={tab === i} data-hop={hop === i || undefined} onClick={() => pick(i, true)} onAnimationEnd={() => setHop(-1)}>
              <span className="ga-ico">
                <TabIcon i={i} me={me} />
                {i === 3 ? <i className="ga-dot" data-on={dot} aria-label={dot ? "1 new" : undefined} /> : null}
              </span>
              <span className="ga-lab">{label}</span>
            </button>
          ))}
        </div>
        <span className="ga-homebar" aria-hidden />
      </nav>
    </div>
  );
}

/** The white pill. Pressed, it squeezes into a tick and opens again as a glass pill that says it is done. */
function Pill({ state, idle, done, onPress }: { state: number; idle: string; done: string; onPress: () => void }) {
  return (
    <button type="button" className="ga-pill" data-state={state} aria-pressed={state === 1} onClick={onPress}>
      <span className="ga-pill-in">
        <span className="ga-pill-a">{idle}</span>
        <span className="ga-pill-b">
          <svg viewBox="0 0 18 18" width="18" height="18" aria-hidden>
            <path d="M3.6 9.4l3.5 3.5 7.3-7.6" />
          </svg>
          {done}
        </span>
        <svg className="ga-pill-tick" viewBox="0 0 24 24" width="24" height="24" aria-hidden>
          <path d="M5 12.6l4.6 4.6L19 7.4" />
        </svg>
      </span>
    </button>
  );
}

function TabIcon({ i, me }: { i: number; me: string }) {
  if (i === 4)
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className="ga-me" src={me} alt="" draggable={false} />
    );
  const d = [
    ["M4.2 11.6 13 4.3l8.8 7.3v8.6a1.6 1.6 0 0 1-1.6 1.6H5.8a1.6 1.6 0 0 1-1.6-1.6v-8.6Z", "M10.6 21.8v-5.2a2.4 2.4 0 0 1 4.8 0v5.2Z"],
    ["M13 4a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "M16.9 9.1 15 15l-5.9 1.9L11 11l5.9-1.9Z"],
    ["M13 4.4c-5 0-9 3.5-9 7.9 0 2.3 1.1 4.3 2.8 5.8l-.9 3.6 4-1.8c1 .2 2 .4 3.1.4 5 0 9-3.5 9-7.9s-4-8-9-8Z", ""],
    ["M13 3.9a6.1 6.1 0 0 0-6.1 6.1v3.6l-1.7 3.2c-.3.7.1 1.4.9 1.4h13.8c.8 0 1.2-.7.9-1.4l-1.7-3.2V10A6.1 6.1 0 0 0 13 3.9Z", ""],
  ][i];
  return (
    <svg viewBox="0 0 26 26" width="26" height="26" aria-hidden>
      <path className="ga-ico-fill" fillRule="evenodd" d={`${d[0]} ${d[1]}`} />
      <path className="ga-ico-line" d={`${d[0]} ${d[1]}`} />
      {i === 3 ? <path className="ga-ico-line" d="M10.6 20.9a2.5 2.5 0 0 0 4.8 0" /> : null}
    </svg>
  );
}

function StatusBar() {
  return (
    <div className="ga-status" aria-hidden>
      <span className="ga-time">9:41</span>
      <span className="ga-sys">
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

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
// Tiny synthesized sounds. Silent until the first real press and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[]) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current) {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") void ac.resume();
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const g = ac.createGain();
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        g.connect(ac.destination);
        const o = ac.createOscillator();
        o.type = s.type ?? "sine";
        o.frequency.setValueAtTime(s.f, t0);
        if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
        o.connect(g);
        o.start(t0);
        o.stop(t0 + d + 0.01);
      }
    },
    [enabled]
  );
}

const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap');

.ga-root {
  --ga-bg: #0d0e10; --ga-ink: #fff; --ga-soft: rgba(255,255,255,.76); --ga-tint: #3a4231;
  --ga-spring: cubic-bezier(.3,1.4,.5,1); --ga-out: cubic-bezier(.2,.9,.3,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: var(--ga-ink);
  background:
    radial-gradient(120% 56% at -12% 38%, rgba(128,74,40,.36), transparent 62%),
    radial-gradient(90% 46% at 112% 6%, rgba(54,72,98,.38), transparent 66%),
    var(--ga-bg);
  font-family: "Inter Tight", -apple-system, "SF Pro Text", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
:where(.ga-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
:where(.ga-root) h1, :where(.ga-root) h2, :where(.ga-root) p { margin: 0; }
.ga-root button:focus-visible, .ga-view:focus-visible { outline: 2px solid #fff; outline-offset: 2px; }
.ga-view:focus-visible { outline-offset: -4px; border-radius: 52px; }
.ga-root .ga-tab:focus-visible { outline-offset: -3px; border-radius: 14px; }

.ga-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.ga-time { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.ga-sys { display: flex; gap: 6px; align-items: center; }
.ga-sys svg { fill: currentColor; display: block; }
.ga-topfade { position: absolute; inset: 0 0 auto; height: 74px; z-index: 8; pointer-events: none; background: linear-gradient(180deg, rgba(13,14,16,.94) 0, rgba(13,14,16,.7) 52%, rgba(13,14,16,0) 100%); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); -webkit-mask-image: linear-gradient(180deg, #000 58%, transparent); mask-image: linear-gradient(180deg, #000 58%, transparent); }

/* the feed */
.ga-view { position: absolute; inset: 0; touch-action: none; cursor: grab; }
.ga-view:active { cursor: grabbing; }
.ga-list { --ga-y: 0; position: absolute; inset: 0 0 auto; display: flex; flex-direction: column; gap: 16px; padding: 76px 17px 108px; will-change: transform; }
.ga-head { order: -1; height: 39px; font-size: 30px; line-height: 39px; font-weight: 500; letter-spacing: -.028em; white-space: nowrap; animation: ga-head .5s var(--ga-out) backwards; }
@keyframes ga-head { from { opacity: 0; transform: translateY(14px); filter: blur(4px); } }
.ga-list[data-flip="1"] .ga-card { animation: ga-rise-a .62s var(--ga-out) calc(var(--ga-i) * 70ms) backwards; }
.ga-list[data-flip="2"] .ga-card { animation: ga-rise-b .62s var(--ga-out) calc(var(--ga-i) * 70ms) backwards; }
@keyframes ga-rise-a { from { opacity: 0; transform: translateY(34px) scale(.97); } }
@keyframes ga-rise-b { from { opacity: 0; transform: translateY(34px) scale(.97); } }

/* a card */
.ga-card { position: relative; flex: none; height: 336px; border-radius: 40px; overflow: hidden; isolation: isolate; background: var(--ga-tint); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.1); transform: translateZ(0); }
.ga-img { position: absolute; left: 0; top: -14px; width: 100%; height: calc(100% + 40px); object-fit: cover; object-position: 50% 0; transform: translate3d(0, calc(var(--ga-y) * .07px), 0); pointer-events: none; }
/* the photograph melts (a masked blur) and then fades into the card's own colour */
.ga-melt { position: absolute; inset: 0; -webkit-backdrop-filter: blur(18px) saturate(1.2); backdrop-filter: blur(18px) saturate(1.2); -webkit-mask-image: linear-gradient(180deg, transparent 34%, #000 60%); mask-image: linear-gradient(180deg, transparent 34%, #000 60%); }
.ga-fade { position: absolute; inset: 0; background: linear-gradient(180deg, transparent 30%, color-mix(in srgb, var(--ga-tint) 62%, transparent) 52%, color-mix(in srgb, var(--ga-tint) 94%, transparent) 76%, var(--ga-tint) 100%); }
.ga-grain { position: absolute; inset: 0; background: ${GRAIN}; mix-blend-mode: overlay; opacity: .34; pointer-events: none; }
.ga-river { position: absolute; left: -7%; top: -7%; width: 114%; height: 114%; filter: blur(9px) saturate(1.08); }
.ga-shade { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(24,14,8,0) 40%, rgba(24,14,8,.4) 100%); }
.ga-flow { --ga-soft: rgba(255,255,255,.88); }
/* over a river the glass has nothing to blur (it is already smooth), so it is only the white veil */
.ga-flow .ga-chip, .ga-flow .ga-more { -webkit-backdrop-filter: none; backdrop-filter: none; }

.ga-chip { position: absolute; left: 16px; top: 16px; z-index: 2; height: 32px; padding: 0 13px 0 7px; border-radius: 16px; display: inline-flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 500; letter-spacing: -.005em; white-space: nowrap; background: rgba(255,255,255,.2); -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14); }
.ga-chip svg { display: block; flex: none; }
.ga-hand { fill: none; stroke: rgba(30,34,28,.92); stroke-width: 1.7; stroke-linecap: round; transform-origin: 9px 9px; transition: transform .9s var(--ga-out); }
.ga-chip[data-on="true"] .ga-hand { transform: rotate(360deg); }
.ga-chip[data-on="true"] .ga-hand-h { transform: rotate(30deg); }
.ga-roll { display: grid; overflow: hidden; height: 20px; line-height: 20px; }
.ga-roll > span { grid-area: 1 / 1; transition: transform .46s var(--ga-out), opacity .3s; }
.ga-roll > span:last-child { transform: translateY(105%); opacity: 0; }
.ga-chip[data-on="true"] .ga-roll > span:first-child { transform: translateY(-105%); opacity: 0; }
.ga-chip[data-on="true"] .ga-roll > span:last-child { transform: none; opacity: 1; }

.ga-more { position: absolute; right: 16px; top: 16px; z-index: 2; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; gap: 3px; background: rgba(255,255,255,.2); -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); box-shadow: inset 0 0 0 .5px rgba(255,255,255,.14); transition: transform .3s var(--ga-spring); }
.ga-more::after { content: ""; position: absolute; inset: -6px; }
.ga-more i { width: 3.4px; height: 3.4px; border-radius: 50%; background: #fff; }
.ga-more:active { transform: scale(.9); }
.ga-more:active i { animation: ga-hop .36s var(--ga-out); }
.ga-more:active i:nth-child(2) { animation-delay: .05s; }
.ga-more:active i:nth-child(3) { animation-delay: .1s; }
@keyframes ga-hop { 40% { transform: translateY(-3px); } }

.ga-body { position: absolute; left: 17px; right: 17px; bottom: 16px; z-index: 2; }
.ga-flow .ga-body:not(:has(.ga-pill)) { bottom: 24px; }
.ga-going { display: flex; align-items: center; gap: 9px; margin-bottom: 9px; }
.ga-faces { display: flex; }
.ga-faces img { width: 28px; height: 28px; border-radius: 50%; object-fit: cover; margin-left: -8px; box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--ga-tint) 80%, #000); }
.ga-faces img:first-child { margin-left: 0; }
.ga-count { font-size: 13px; font-weight: 500; color: var(--ga-soft); }
.ga-body h2 { font-size: 28px; line-height: 33px; font-weight: 600; letter-spacing: -.025em; }
.ga-body p { margin-top: 5px; font-size: 16px; line-height: 21px; letter-spacing: -.005em; color: var(--ga-soft); text-wrap: pretty; }

/* the pill */
.ga-pill { position: relative; display: block; width: 100%; height: 50px; margin-top: 16px; border-radius: 25px; transition: transform .3s var(--ga-spring); }
.ga-pill:active { transform: scale(.975); }
.ga-pill-in { position: absolute; inset: 0; border-radius: 25px; display: grid; place-items: center; overflow: hidden; background: #fff; color: #0c0d0c; font-size: 16px; font-weight: 500; letter-spacing: -.01em; clip-path: inset(0 0 round 25px); transition: background-color .14s linear .2s, color .14s linear .2s; }
/* the label that leaves is gone before the pill shuts; the one that arrives waits until it opens */
.ga-pill-a, .ga-pill-b { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; transition: transform .44s var(--ga-out) .34s, opacity .18s linear .4s; }
.ga-pill-b { transform: translateY(170%); opacity: 0; transition: transform .2s linear .12s, opacity .1s linear; }
.ga-pill-b svg, .ga-pill-tick { fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
.ga-pill-b svg path { stroke-dasharray: 17; stroke-dashoffset: 17; transition: stroke-dashoffset .3s ease-out; }
.ga-pill-tick { grid-area: 1 / 1; opacity: 0; stroke-width: 2.4; }
.ga-pill[data-state="1"] .ga-pill-in { background: rgba(255,255,255,.2); color: #fff; -webkit-backdrop-filter: blur(16px) saturate(1.5); backdrop-filter: blur(16px) saturate(1.5); animation: ga-squeeze-a .78s both; }
.ga-pill[data-state="2"] .ga-pill-in { animation: ga-squeeze-b .6s both; }
.ga-pill[data-state="1"] .ga-pill-a { transform: translateY(-170%); opacity: 0; transition: transform .2s linear .12s, opacity .1s linear; }
.ga-pill[data-state="1"] .ga-pill-b { transform: none; opacity: 1; transition: transform .44s var(--ga-out) .34s, opacity .18s linear .4s; }
.ga-pill[data-state="1"] .ga-pill-b svg path { stroke-dashoffset: 0; transition-delay: .5s; }
.ga-pill[data-state="1"] .ga-pill-tick { animation: ga-tick .78s both; }
@keyframes ga-squeeze-a { 0% { clip-path: inset(0 0 round 25px); animation-timing-function: cubic-bezier(.5,0,.8,.4); } 30% { clip-path: inset(2px calc(50% - 23px) round 25px); animation-timing-function: linear; } 46% { clip-path: inset(2px calc(50% - 23px) round 25px); animation-timing-function: var(--ga-spring); } 100% { clip-path: inset(0 0 round 25px); } }
@keyframes ga-squeeze-b { 0% { clip-path: inset(0 0 round 25px); animation-timing-function: cubic-bezier(.5,0,.8,.4); } 36% { clip-path: inset(2px calc(50% - 23px) round 25px); animation-timing-function: var(--ga-spring); } 100% { clip-path: inset(0 0 round 25px); } }
@keyframes ga-tick { 0%, 20% { opacity: 0; transform: scale(.4) rotate(-20deg); } 34% { opacity: 1; transform: none; } 46% { opacity: 1; transform: none; } 58%, 100% { opacity: 0; transform: scale(.8); } }

/* the tab bar */
.ga-bar-wrap { position: absolute; inset: auto 0 0; height: 92px; z-index: 7; background: rgba(17,18,20,.8); -webkit-backdrop-filter: blur(26px) saturate(1.25); backdrop-filter: blur(26px) saturate(1.25); box-shadow: inset 0 .5px 0 rgba(255,255,255,.1); }
.ga-bar { display: flex; height: 58px; padding: 0 6px; }
.ga-tab { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; padding-top: 9px; color: rgba(235,235,245,.55); transition: color .2s; }
.ga-tab[data-on="true"] { color: #fff; }
.ga-ico { position: relative; width: 26px; height: 26px; display: block; }
.ga-ico svg { display: block; overflow: visible; }
.ga-ico-line { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; transition: opacity .16s; }
.ga-ico-fill { fill: currentColor; opacity: 0; transition: opacity .16s; }
.ga-tab[data-on="true"] .ga-ico-fill { opacity: 1; }
.ga-tab[data-on="true"] .ga-ico-line { stroke-width: 1.2; }
.ga-tab[data-hop] .ga-ico { animation: ga-pop .5s var(--ga-spring); }
@keyframes ga-pop { 0% { transform: scale(.72); } 100% { transform: none; } }
.ga-tab:active .ga-ico { transform: scale(.9); transition: transform .12s; }
.ga-me { display: block; width: 26px; height: 26px; border-radius: 50%; object-fit: cover; opacity: .8; box-shadow: 0 0 0 0 #fff; transition: box-shadow .3s var(--ga-spring), opacity .2s; }
.ga-tab[data-on="true"] .ga-me { opacity: 1; box-shadow: 0 0 0 1.5px #17181a, 0 0 0 3px #fff; }
.ga-lab { font-size: 11px; line-height: 13px; font-weight: 500; letter-spacing: .01em; }
.ga-dot { position: absolute; right: 1px; top: 0; width: 9px; height: 9px; border-radius: 50%; background: #ff453a; box-shadow: 0 0 0 2px #17181a; transform: scale(0); transition: transform .18s ease-in; }
.ga-dot[data-on="true"] { transform: none; animation: ga-dot .56s var(--ga-spring); }
@keyframes ga-dot { 0% { transform: scale(0); } 55% { transform: scale(1.35); } 100% { transform: none; } }
.ga-homebar { position: absolute; left: 50%; bottom: 8px; width: 138px; height: 5px; margin-left: -69px; border-radius: 3px; background: #fff; }

.ga-root[data-still] *, .ga-root[data-still] *::after { animation: none !important; transition: none !important; }
@media (prefers-reduced-motion: reduce) { .ga-root * { animation: none !important; transition: none !important; } }
`;
