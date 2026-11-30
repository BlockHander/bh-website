"use client";
// Construct Design · dash. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dash

/**
 * DASH · iPhone app screen (Food)
 *
 * A delivery you follow as a little diorama instead of a map with a sheet.
 * The neighbourhood is a clay model floating on a sky: the ramen shop with its
 * lantern at the back, your building with the blue door at the front, one road
 * between them. The courier is a pin that rides that road while the minutes
 * and the metres roll down above it, clouds drift over and drop their shadows
 * on the model, the lantern flickers and the kitchen chimney steams.
 *
 * Drag the model: it tilts under your finger with real depth (the pins and the
 * clouds float above the ground) and wobbles back when you let go. Tap the
 * shop or your door and a card grows out of the pin (what you ordered, where
 * it is going). Tap a quick reply and the words fly from the bar to the
 * courier, who answers. Call drops a live call capsule from the top.
 * When the courier reaches the blue door the bell rings, then the next order
 * leaves the kitchen so the demo never ends.
 *
 * One file, React only. System font.
 *
 *   <Dash />
 *   <Dash accent="#00a862" />
 *
 * Props
 *   accent   the courier, the travelled road, the call button     "#f0401d"
 *   block    the diorama (square, transparent)                    /design/apps/dash/block.webp
 *   dish     the order's photo                                    /design/apps/dash/ramen.webp
 *   sound    pops, a whoosh, the doorbell                         true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to the model and use the arrow keys to tilt it; the pins, the
 * replies and Call are buttons (Enter or Space).
 * Reduced motion: the model stays level and the courier stands still mid-way.
 */

import { useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type MouseEvent as RMouseEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  accent?: string;
  block?: string;
  dish?: string;
  sound?: boolean;
};

// The road from the shop's door to yours, in the picture's own 1000×1000 space.
const ROAD: [number, number][] = [
  [262, 296], [312, 308], [384, 320], [456, 332], [522, 352], [574, 388], [596, 432], [584, 482], [544, 526],
  [482, 570], [424, 612], [384, 658], [370, 708], [386, 756], [432, 796], [502, 822], [582, 836], [658, 838], [712, 824], [736, 800],
];
const ROUTE_M = 1400; // metres, door to door
const STAGE = { left: -6, top: 226, size: 405 };
const START_P = 0.36;

const REPLIES: { say: string; back: string }[] = [
  { say: "Leave at door", back: "Got it, by the blue door." },
  { say: "Coming down", back: "Perfect, see you downstairs." },
  { say: "Ring the bell", back: "Will do. 3B, right?" },
];

type Phase = "pickup" | "ride" | "here";

export default function Dash({ accent = "#f0401d", block = "/design/apps/dash/block.webp", dish = "/design/apps/dash/ramen.webp", sound = true }: Props) {
  const [phase, setPhase] = useState<Phase>("ride");
  const [metres, setMetres] = useState(Math.round(((1 - START_P) * ROUTE_M) / 10) * 10);
  const [lens, setLens] = useState<"shop" | "home" | null>(null);
  const [note, setNote] = useState<{ k: number; text: string; x: number; y: number; tx: number; ty: number; go: boolean } | null>(null);
  const [flag, setFlag] = useState<string | null>(null);
  const [back, setBack] = useState<string | null>(null);
  const [call, setCall] = useState<number | null>(null); // seconds on the call
  const root = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const shade = useRef<HTMLElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const done = useRef<SVGPathElement>(null);
  const ride = useRef<{ p: number; phase: Phase; m: number }>({ p: START_P, phase: "ride", m: -1 });
  const tilt = useRef({ rx: 0, ry: 0, vx: 0, vy: 0, held: false, sx: 0, sy: 0, bx: 0, by: 0, k: 1, hot: 0 });
  const timers = useRef<number[]>([]);
  const noteN = useRef(0);
  const play = useSound(sound);
  const geo = useMemo(() => sample(ROAD), []);
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  /* ---- one loop: the courier rides, the model sways and springs ---- */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, last = performance.now(), t = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      const R = ride.current;
      if (R.phase === "ride" && !reduce) {
        R.p = Math.min(1, R.p + dt / 40);
        if (R.p >= 1) {
          R.phase = "here";
          setPhase("here");
          play([{ f: 784, d: 0.06, g: 0.05 }, { f: 622, d: 0.06, g: 0.05, at: 0.16 }], false);
          // The demo starts over with the next order, so the next visitor sees a ride.
          later(() => { R.p = 0; R.phase = "pickup"; setPhase("pickup"); }, 4200);
          later(() => { R.phase = "ride"; setPhase("ride"); }, 6600);
        }
      }
      const q = at(geo, R.p);
      if (rider.current) rider.current.style.transform = `translate3d(${((q.x / 1000) * STAGE.size).toFixed(1)}px, ${((q.y / 1000) * STAGE.size).toFixed(1)}px, 34px)`;
      if (done.current) done.current.style.strokeDasharray = `${(R.p * 1000).toFixed(1)} 1000`;
      const m = Math.round(((1 - R.p) * ROUTE_M) / 10) * 10;
      if (m !== R.m) { R.m = m; setMetres(m); }

      const T = tilt.current;
      if (!T.held) {
        const idle = reduce || now - T.hot < 2500 ? 0 : 1;
        const tx = Math.sin(t * 0.55) * 1.5 * idle, ty = Math.sin(t * 0.4 + 1) * 3.4 * idle;
        T.vx += (-(T.rx - tx) * 70 - T.vx * 7) * dt;
        T.vy += (-(T.ry - ty) * 70 - T.vy * 7) * dt;
        T.rx += T.vx * dt; T.ry += T.vy * dt;
      }
      if (world.current) world.current.style.transform = `rotateX(${T.rx.toFixed(2)}deg) rotateY(${T.ry.toFixed(2)}deg)`;
      if (shade.current) shade.current.style.transform = `translate(${(-T.ry * 1.8).toFixed(1)}px, ${(T.rx * 1.6).toFixed(1)}px) scale(${(1 + Math.abs(T.rx) * 0.004).toFixed(3)})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [geo, later, play]);

  // The call counts up, then hangs up on its own.
  useEffect(() => {
    if (call === null) return;
    const id = window.setTimeout(() => (call >= 7 ? setCall(null) : setCall(call + 1)), 1000);
    return () => window.clearTimeout(id);
  }, [call]);

  /* ---- tilt the model ---- */
  const down = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    const T = tilt.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    T.held = true; T.sx = e.clientX; T.sy = e.clientY; T.bx = T.rx; T.by = T.ry; T.vx = 0; T.vy = 0;
    T.k = (root.current?.getBoundingClientRect().width ?? 393) / 393 || 1;
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const T = tilt.current;
    if (!T.held) return;
    const rx = Math.max(-16, Math.min(16, T.bx - ((e.clientY - T.sy) / T.k) * 0.17));
    const ry = Math.max(-22, Math.min(22, T.by + ((e.clientX - T.sx) / T.k) * 0.17));
    T.vx = (rx - T.rx) * 30; T.vy = (ry - T.ry) * 30; // what it keeps when you let go
    T.rx = rx; T.ry = ry;
  };
  const up = () => {
    const T = tilt.current;
    if (!T.held) return;
    T.held = false; T.hot = performance.now();
    if (Math.abs(T.rx) + Math.abs(T.ry) > 3) play({ f: 180, to: 120, d: 0.06, g: 0.04 });
  };
  const keys = (e: RKeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    const T = tilt.current;
    const d = { ArrowLeft: [0, -260], ArrowRight: [0, 260], ArrowUp: [200, 0], ArrowDown: [-200, 0] }[e.key];
    if (!d) return;
    e.preventDefault();
    T.vx += d[0]; T.vy += d[1]; T.hot = performance.now();
  };

  const openLens = (which: "shop" | "home") => {
    setLens((v) => (v === which ? null : which));
    play(lens === which ? { f: 520, to: 380, d: 0.04, g: 0.035 } : [{ f: 560, to: 840, d: 0.05, g: 0.045, type: "triangle" }]);
  };

  // A quick reply leaves its chip, flies to the courier and he answers.
  const send = (i: number, e: RMouseEvent<HTMLButtonElement>) => {
    if (note || flag) return;
    const r = root.current?.getBoundingClientRect();
    const b = e.currentTarget.getBoundingClientRect();
    if (!r) return;
    const k = r.width / 393 || 1;
    const q = at(geo, ride.current.p);
    const n = ++noteN.current;
    const x = (b.left - r.left) / k, y = (b.top - r.top) / k;
    const tx = STAGE.left + (q.x / 1000) * STAGE.size - (b.width / k) / 2, ty = STAGE.top + (q.y / 1000) * STAGE.size - 96;
    setBack(null);
    setNote({ k: n, text: REPLIES[i].say, x, y, tx, ty, go: false });
    play({ f: 900, to: 2200, d: 0.06, g: 0.035, noise: true });
    later(() => setNote((v) => (v && v.k === n ? { ...v, go: true } : v)), 30);
    later(() => { setNote(null); setFlag(REPLIES[i].say); play({ f: 1250, d: 0.03, g: 0.04, type: "triangle" }); }, 640);
    later(() => { setBack(REPLIES[i].back); play([{ f: 660, d: 0.05, g: 0.04 }, { f: 990, d: 0.05, g: 0.04, at: 0.07 }]); }, 1900);
    later(() => setFlag(null), 3200);
    later(() => setBack(null), 6200);
  };
  const toggleCall = () => {
    setCall((v) => (v === null ? 0 : null));
    play(call === null ? [{ f: 480, d: 0.06, g: 0.045 }, { f: 620, d: 0.06, g: 0.045, at: 0.09 }] : { f: 420, to: 240, d: 0.06, g: 0.045 });
  };

  const minutes = Math.max(1, Math.ceil(metres / 230));
  const here = phase === "here";
  const status = here ? "Tomás is at the blue door" : phase === "pickup" ? "Tomás is picking up the next order" : null;

  return (
    <div ref={root} className="ds-root" data-phase={phase} style={{ "--ds-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="ds-hero">
        <p className="ds-kicker">Menya Kōbō <i /> order 4821</p>
        <div className="ds-eta" aria-live="polite" aria-label={here ? "Your order is here" : `${minutes} minutes away`}>
          {here ? (
            <span className="ds-here" key="here">Here</span>
          ) : (
            <span className="ds-min" key="min">
              <Roll value={minutes} />
              <small>min</small>
            </span>
          )}
          <span className="ds-door">
            <i>{here ? "Arrived" : "At your door"}</i>
            9:{String(41 + (here ? 0 : minutes)).padStart(2, "0")}
          </span>
        </div>
        <p className="ds-status">
          {status ?? (
            <>
              Tomás is <b><Roll value={metres} /> m</b> away
            </>
          )}
        </p>
      </header>

      {/* ---- the diorama ---- */}
      <div className="ds-stage" tabIndex={0} role="group" aria-label="The neighbourhood as a model. Arrow keys tilt it." onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onKeyDown={keys}>
        <i className="ds-shade" ref={shade} aria-hidden />
        <div className="ds-world" ref={world}>
          <img className="ds-block" src={block} alt="A clay model of the neighbourhood: a ramen shop, a pond, a winding road and an apartment building with a blue door" draggable={false} />
          <div className="ds-cloudshade" style={{ WebkitMaskImage: `url(${block})`, maskImage: `url(${block})` }} aria-hidden>
            <i /><i />
          </div>
          <svg className="ds-over" viewBox="0 0 1000 1000" aria-hidden>
            <circle className="ds-glow" cx="203" cy="243" r="46" />
            <circle className="ds-glow ds-glow-b" cx="262" cy="352" r="30" />
            <circle className="ds-glow ds-glow-c" cx="637" cy="302" r="30" />
            <g className="ds-steam">
              <circle cx="232" cy="52" r="15" /><circle cx="232" cy="52" r="15" /><circle cx="232" cy="52" r="15" />
            </g>
            <path d={geo.d} className="ds-road-todo" />
            <path d={geo.d} pathLength={1000} className="ds-road-done" ref={done} />
            <circle className="ds-ring" cx="262" cy="296" r="16" />
            <circle className="ds-ring ds-ring-home" cx="736" cy="800" r="16" />
          </svg>

          <button type="button" className="ds-pin" style={{ left: "13%", top: "30.5%" }} aria-expanded={lens === "shop"} aria-label="Menya Kōbō: what you ordered" onClick={() => openLens("shop")}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4 11h16c0 4-2.7 7-6 7.7V20h-4v-1.3C6.7 18 4 15 4 11Z" />
              <path d="M9 4.5c1 1 -1 2 0 3.5M13.5 4.5c1 1 -1 2 0 3.5" />
            </svg>
          </button>
          <button type="button" className="ds-pin" style={{ left: "80%", top: "40.5%" }} aria-expanded={lens === "home"} aria-label="Your door: where it is going" onClick={() => openLens("home")}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M4.5 11.2 12 5l7.5 6.2V19a1 1 0 0 1-1 1H14v-5h-4v5H5.5a1 1 0 0 1-1-1Z" />
            </svg>
          </button>

          <div className="ds-lens ds-lens-shop" data-on={lens === "shop"} role="status">
            <img src={dish} alt="A bowl of spicy miso ramen from above" draggable={false} />
            <div>
              <p className="ds-l-t">2 × Spicy miso ramen</p>
              <p className="ds-l-s">Gyoza (5) · extra egg</p>
              <p className="ds-l-s ds-l-n">€38.40 · paid</p>
            </div>
          </div>
          <div className="ds-lens ds-lens-home" data-on={lens === "home"} role="status">
            <div>
              <p className="ds-l-t">Via Pascoli 12</p>
              <p className="ds-l-s">3rd floor, flat 3B · the blue door</p>
              <p className="ds-l-s ds-l-n">Door code 4821</p>
            </div>
          </div>

          <div className="ds-rider" ref={rider} data-here={here}>
            <i className="ds-r-shadow" />
            <div className="ds-r-body">
              <span className="ds-r-tag" data-flag={flag !== null} key={flag ?? "eta"}>
                {flag ?? (here ? "Ding dong" : phase === "pickup" ? "Picking up" : "Tomás")}
              </span>
              <span className="ds-r-puck">
                <svg viewBox="0 0 24 24" aria-hidden>
                  <circle cx="6" cy="16.5" r="3.2" /><circle cx="18" cy="16.5" r="3.2" />
                  <path d="M6 16.5 9.5 9.5h5l3.5 7M9.5 9.5 8.5 7H6.5M14.5 9.5 16 6.5h2.2M12 16.5l2.5-7" />
                </svg>
              </span>
            </div>
          </div>

          <div className="ds-clouds" aria-hidden>
            <Cloud id={`${uid}-c1`} /><Cloud id={`${uid}-c2`} />
          </div>
        </div>
      </div>

      {note ? (
        <span className="ds-note" style={{ left: note.x, top: note.y, transform: note.go ? `translate(${(note.tx - note.x).toFixed(1)}px, ${(note.ty - note.y).toFixed(1)}px) scale(.92)` : "none" }} aria-hidden>
          {note.text}
        </span>
      ) : null}

      <div className="ds-call" data-on={call !== null} role="status" aria-live="polite">
        <span className="ds-avatar">T</span>
        <p>
          <b>Tomás</b>
          <span>{call !== null && call < 2 ? "Calling…" : `0:${String(Math.max(0, (call ?? 0) - 2)).padStart(2, "0")}`}</span>
        </p>
        <span className="ds-wave" aria-hidden><i /><i /><i /><i /></span>
        <button type="button" className="ds-end" aria-label="End the call" tabIndex={call === null ? -1 : 0} onClick={toggleCall}>
          <svg viewBox="0 0 24 24" aria-hidden>
            <path d="M3.5 13.2c4.8-4.3 12.2-4.3 17 0 .6.5.6 1.4.1 2l-1.3 1.4c-.4.5-1.1.6-1.7.3l-2.3-1.2c-.5-.3-.8-.8-.8-1.4v-1.2a9 9 0 0 0-5 0v1.2c0 .6-.3 1.1-.8 1.4l-2.3 1.2c-.6.3-1.3.2-1.7-.3L3.4 15.2c-.5-.6-.5-1.5.1-2Z" />
          </svg>
        </button>
      </div>

      {/* ---- the floating bar (Liquid Glass) ---- */}
      <section className="ds-sheet" aria-label="Your courier">
        <div className="ds-who">
          <span className="ds-avatar">T</span>
          <div className="ds-who-t">
            <p className="ds-name">Tomás</p>
            <p className="ds-sub" key={back ?? "base"} data-back={back !== null}>
              {back ?? "E-bike · 4.9 · 1,240 deliveries"}
            </p>
          </div>
          <button type="button" className="ds-callbtn" aria-pressed={call !== null} aria-label={call === null ? "Call Tomás" : "End the call"} onClick={toggleCall}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M8.3 4.5 6 5c-.8.2-1.4 1-1.3 1.8.7 6.7 5.8 11.8 12.5 12.5.8.1 1.6-.5 1.8-1.3l.5-2.3c.1-.6-.2-1.2-.8-1.4l-3-1.2c-.5-.2-1.1 0-1.4.4l-.9 1.2a8.5 8.5 0 0 1-4.1-4.1l1.2-.9c.4-.3.6-.9.4-1.4l-1.2-3c-.2-.6-.8-.9-1.4-.8Z" />
            </svg>
          </button>
        </div>
        <div className="ds-chips">
          {REPLIES.map((r, i) => (
            <button key={r.say} type="button" className="ds-chip" onClick={(e) => send(i, e)}>
              {r.say}
            </button>
          ))}
        </div>
      </section>

      <div className="ds-home" aria-hidden />
    </div>
  );
}

function Cloud({ id }: { id: string }) {
  return (
    <svg className="ds-cloud" viewBox="0 0 124 64">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d6e4f2" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M30 58a18 18 0 0 1-3.5-35.6A26 26 0 0 1 76 14.5 21 21 0 0 1 104 34a12.5 12.5 0 0 1-3 24.5Z" />
    </svg>
  );
}

// A number whose digits roll like a counter.
function Roll({ value }: { value: number }) {
  const s = String(Math.max(0, Math.round(value)));
  return (
    <span className="ds-roll" role="img" aria-label={s}>
      {s.split("").map((ch, i) => (
        <span key={s.length - i} className="ds-roll-d" aria-hidden>
          <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
            {"0123456789".split("").map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

// The road as a smooth path, plus a dense polyline to find a point by fraction of its length.
function sample(pts: [number, number][]) {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  const dense: [number, number][] = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i - 1] ?? pts[i], b = pts[i], c = pts[i + 1], e = pts[i + 2] ?? c;
    const c1: [number, number] = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6];
    const c2: [number, number] = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6];
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${c[0]} ${c[1]}`;
    for (let k = 1; k <= 14; k++) {
      const u = k / 14, v = 1 - u;
      dense.push([
        v * v * v * b[0] + 3 * v * v * u * c1[0] + 3 * v * u * u * c2[0] + u * u * u * c[0],
        v * v * v * b[1] + 3 * v * v * u * c1[1] + 3 * v * u * u * c2[1] + u * u * u * c[1],
      ]);
    }
  }
  const len = [0];
  for (let i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  return { d, dense, len, total: len[len.length - 1] };
}
function at(g: ReturnType<typeof sample>, p: number) {
  const L = Math.max(0, Math.min(1, p)) * g.total;
  let i = 1;
  while (i < g.len.length - 1 && g.len[i] < L) i++;
  const k = (L - g.len[i - 1]) / (g.len[i] - g.len[i - 1] || 1);
  const [x0, y0] = g.dense[i - 1];
  const [x1, y1] = g.dense[i];
  return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k };
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
// Tiny synthesized sounds. Silent until the first gesture and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[], gesture = true) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current || ctx.current.state === "closed") {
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
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const gn = ac.createGain();
        gn.gain.setValueAtTime(0.0001, t0);
        gn.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        gn.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        gn.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(s.f, t0);
          if (s.to) bp.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          bp.Q.value = 1.1;
          src.connect(bp).connect(gn);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = s.type ?? "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(gn);
          o.start(t0);
          o.stop(t0 + d + 0.01);
        }
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="ds-statusbar" aria-hidden>
      <span className="ds-clock">9:41</span>
      <span className="ds-sys">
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
          <rect x="2" y="2" width="17" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.ds-root {
  --ds-ink: #0c1a2b;
  --ds-ink2: rgba(12,26,43,.62);
  --ds-spring: cubic-bezier(.3,1.4,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: var(--ds-ink);
  background: linear-gradient(180deg, #8fc6ff 0%, #b9dcff 38%, #dcedff 74%, #eef6ff 100%);
  font-family: -apple-system, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
:where(.ds-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.ds-root button:focus-visible { outline: 2px solid var(--ds-ink); outline-offset: 3px; }
.ds-stage:focus-visible { outline: 2px dashed rgba(12,26,43,.5); outline-offset: -30px; border-radius: 40px; }
.ds-root p { margin: 0; }

.ds-statusbar { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.ds-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.ds-sys { display: flex; gap: 6px; align-items: center; }
.ds-sys svg { fill: currentColor; display: block; }

.ds-roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.ds-roll-d { display: inline-block; height: 1em; line-height: 1; overflow: hidden; }
.ds-roll-d > span { display: flex; flex-direction: column; transition: transform .7s var(--ds-spring); }
.ds-roll-d i { display: block; height: 1em; font-style: normal; }

/* ---- the number ---- */
.ds-hero { position: absolute; top: 64px; left: 24px; right: 24px; z-index: 5; pointer-events: none; }
.ds-kicker { font-size: 14px; font-weight: 600; color: var(--ds-ink2); display: flex; align-items: center; gap: 7px; }
.ds-kicker i { width: 3px; height: 3px; border-radius: 50%; background: currentColor; }
.ds-eta { display: flex; align-items: flex-end; justify-content: space-between; margin-top: 2px; height: 92px; }
.ds-min, .ds-here { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 104px; line-height: .88; font-weight: 700; letter-spacing: -.055em; display: inline-flex; align-items: baseline; animation: ds-pop .6s var(--ds-spring) both; transform-origin: 0 100%; }
.ds-min small { font-size: 34px; font-weight: 650; letter-spacing: -.03em; margin-left: 6px; }
.ds-here { color: var(--ds-accent); }
.ds-door { text-align: right; font-size: 26px; font-weight: 650; letter-spacing: -.03em; line-height: 1.05; font-variant-numeric: tabular-nums; padding-bottom: 4px; }
.ds-door i { display: block; font-style: normal; font-size: 13px; font-weight: 600; letter-spacing: 0; color: var(--ds-ink2); margin-bottom: 3px; }
.ds-status { margin-top: 10px !important; font-size: 16px; font-weight: 500; color: var(--ds-ink2); letter-spacing: -.01em; }
.ds-status b { color: var(--ds-ink); font-weight: 650; }
@keyframes ds-pop { from { transform: scale(.7) translateY(10px); opacity: 0; } }

/* ---- the diorama ---- */
.ds-stage { position: absolute; left: -6px; top: 226px; width: 405px; height: 405px; perspective: 760px; z-index: 2; touch-action: none; cursor: grab; }
.ds-stage:active { cursor: grabbing; }
.ds-shade { position: absolute; left: 13%; right: 9%; bottom: -1%; height: 20%; border-radius: 50%; background: rgba(28,60,104,.5); filter: blur(22px); }
.ds-world { position: absolute; inset: 0; transform-style: preserve-3d; will-change: transform; }
.ds-block { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; -webkit-user-drag: none; }
.ds-over { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; }
.ds-glow { fill: #ffc65c; opacity: .5; mix-blend-mode: screen; filter: blur(7px); animation: ds-flicker 2.6s ease-in-out infinite; }
.ds-glow-b { animation-duration: 3.4s; animation-delay: -1s; opacity: .4; }
.ds-glow-c { animation-duration: 3.1s; animation-delay: -2s; opacity: .4; }
@keyframes ds-flicker { 0%, 100% { opacity: .28; } 40% { opacity: .62; } 55% { opacity: .4; } 70% { opacity: .66; } }
.ds-steam circle { fill: #fff; opacity: 0; filter: blur(3px); transform-box: fill-box; transform-origin: center; animation: ds-steam 3.6s ease-out infinite; }
.ds-steam circle:nth-child(2) { animation-delay: -1.2s; }
.ds-steam circle:nth-child(3) { animation-delay: -2.4s; }
@keyframes ds-steam { 0% { transform: translate(0, 10px) scale(.5); opacity: 0; } 20% { opacity: .85; } 100% { transform: translate(26px, -64px) scale(1.7); opacity: 0; } }
.ds-road-todo { fill: none; stroke: #fff; stroke-width: 7; stroke-linecap: round; stroke-dasharray: .1 19; opacity: .95; }
.ds-road-done { fill: none; stroke: var(--ds-accent); stroke-width: 11; stroke-linecap: round; stroke-linejoin: round; }
.ds-ring { fill: none; stroke: #fff; stroke-width: 5; transform-box: fill-box; transform-origin: center; animation: ds-ring 2.2s ease-out infinite; }
.ds-ring-home { stroke: var(--ds-accent); animation-delay: -1.1s; }
@keyframes ds-ring { from { transform: scale(.4); opacity: 1; } to { transform: scale(2.2); opacity: 0; } }
.ds-root[data-phase="here"] .ds-ring-home { animation-duration: .9s; stroke-width: 8; }

.ds-cloudshade { position: absolute; inset: 0; pointer-events: none; -webkit-mask-size: 100% 100%; mask-size: 100% 100%; overflow: hidden; }
.ds-cloudshade i { position: absolute; left: -32%; top: 26%; width: 30%; height: 13%; border-radius: 50%; background: rgba(20,40,60,.3); filter: blur(9px); animation: ds-drift 64s linear infinite; animation-delay: -22s; }
.ds-cloudshade i + i { top: 66%; width: 22%; height: 10%; animation-duration: 88s; animation-delay: -60s; }
.ds-clouds { position: absolute; inset: 0; pointer-events: none; transform: translateZ(90px); }
.ds-cloud { position: absolute; left: -32%; top: 5%; width: 27%; overflow: visible; filter: drop-shadow(0 6px 5px rgba(40,80,130,.18)); animation: ds-drift 64s linear infinite; animation-delay: -22s; }
.ds-cloud + .ds-cloud { top: 47%; width: 19%; animation-duration: 88s; animation-delay: -60s; }
@keyframes ds-drift { from { transform: translateX(0); } to { transform: translateX(620px); } }

.ds-pin { position: absolute; width: 44px; height: 44px; margin: -22px 0 0 -22px; display: grid; place-items: center; transform: translateZ(46px); transition: transform .35s var(--ds-spring); }
.ds-pin::before { content: ""; position: absolute; inset: 5px; border-radius: 50%; background: #fff; box-shadow: 0 6px 10px -3px rgba(12,26,43,.45), inset 0 -2px 0 rgba(12,26,43,.1); transition: background .25s; }
.ds-pin svg { position: relative; width: 19px; height: 19px; fill: none; stroke: var(--ds-ink); stroke-width: 1.8; stroke-linejoin: round; stroke-linecap: round; transition: stroke .25s; }
.ds-pin:active { transform: translateZ(46px) scale(.9); }
.ds-pin[aria-expanded="true"]::before { background: var(--ds-ink); }
.ds-pin[aria-expanded="true"] svg { stroke: #fff; }

.ds-lens { position: absolute; z-index: 3; display: flex; align-items: center; gap: 11px; padding: 9px 16px 9px 9px; border-radius: 22px; background: #fff; box-shadow: 0 18px 30px -12px rgba(12,26,43,.5), 0 0 0 .5px rgba(12,26,43,.08);
  transform: translateZ(120px) scale(.2); opacity: 0; pointer-events: none; transition: transform .26s cubic-bezier(.5,0,.8,.4), opacity .2s ease; white-space: nowrap; }
.ds-lens[data-on="true"] { transform: translateZ(120px) scale(1); opacity: 1; transition: transform .52s var(--ds-spring), opacity .15s ease; }
.ds-lens-shop { left: 17%; top: 35%; transform-origin: 0 0; border-top-left-radius: 6px; }
.ds-lens-home { right: 15.5%; top: 19.5%; transform-origin: 100% 100%; border-bottom-right-radius: 6px; padding-left: 16px; }
.ds-lens img { width: 58px; height: 58px; border-radius: 50%; object-fit: cover; display: block; -webkit-user-drag: none; }
.ds-l-t { font-size: 15px; font-weight: 650; letter-spacing: -.015em; }
.ds-l-s { font-size: 13px; font-weight: 500; color: var(--ds-ink2); margin-top: 1px !important; }
.ds-l-n { font-variant-numeric: tabular-nums; }

.ds-rider { position: absolute; left: 0; top: 0; width: 0; height: 0; z-index: 2; pointer-events: none; will-change: transform; }
.ds-r-shadow { position: absolute; left: -11px; top: -4px; width: 22px; height: 9px; border-radius: 50%; background: rgba(12,26,43,.42); filter: blur(2.5px); animation: ds-shadow 1.5s ease-in-out infinite; }
.ds-r-body { position: absolute; left: -60px; width: 120px; bottom: 10px; display: flex; flex-direction: column; align-items: center; gap: 5px; animation: ds-bob 1.5s ease-in-out infinite; }
.ds-r-puck { width: 38px; height: 38px; border-radius: 50%; background: var(--ds-accent); display: grid; place-items: center;
  box-shadow: 0 0 0 3px #fff, 0 8px 12px -2px rgba(12,26,43,.5), inset 0 -4px 6px rgba(0,0,0,.18), inset 0 3px 4px rgba(255,255,255,.35); }
.ds-r-puck svg { width: 23px; height: 23px; fill: none; stroke: #fff; stroke-width: 1.7; stroke-linejoin: round; stroke-linecap: round; }
.ds-r-tag { padding: 4px 10px; border-radius: 12px; background: var(--ds-ink); color: #fff; font-size: 13px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; font-variant-numeric: tabular-nums; box-shadow: 0 6px 10px -4px rgba(12,26,43,.5); animation: ds-tag .5s var(--ds-spring) both; transform-origin: 50% 100%; }
.ds-r-tag[data-flag="true"] { background: #fff; color: var(--ds-ink); font-size: 14px; padding: 7px 13px; border-radius: 16px 16px 16px 16px; }
@keyframes ds-tag { from { transform: scale(.5); opacity: 0; } }
@keyframes ds-bob { 50% { transform: translateY(-5px); } }
@keyframes ds-shadow { 50% { transform: scale(.82); opacity: .7; } }
.ds-rider[data-here="true"] .ds-r-body { animation: ds-hop .5s var(--ds-spring) 3; }
@keyframes ds-hop { 40% { transform: translateY(-16px); } }

/* ---- a reply on its way to the courier ---- */
.ds-note { position: absolute; z-index: 8; height: 38px; padding: 0 13px; border-radius: 19px; display: inline-flex; align-items: center; background: #fff; color: var(--ds-ink); font-size: 14px; font-weight: 650; letter-spacing: -.01em; white-space: nowrap; box-shadow: 0 16px 24px -10px rgba(12,26,43,.5); pointer-events: none; transition: transform .62s cubic-bezier(.3,1.15,.4,1); }

/* ---- the call, dropping from the top ---- */
.ds-call { position: absolute; z-index: 10; top: 10px; left: 10px; right: 10px; height: 66px; border-radius: 33px; background: #05080d; color: #fff; display: flex; align-items: center; gap: 11px; padding: 0 11px 0 12px;
  box-shadow: 0 20px 36px -16px rgba(5,8,13,.7); transform: translateY(-110px) scale(.5, .4); transform-origin: 50% 0; opacity: 0; transition: transform .4s cubic-bezier(.5,0,.7,.3), opacity .25s ease .1s; }
.ds-call[data-on="true"] { transform: none; opacity: 1; transition: transform .62s var(--ds-spring), opacity .15s ease; }
.ds-call p { display: flex; flex-direction: column; font-size: 13px; line-height: 1.2; color: rgba(255,255,255,.6); font-variant-numeric: tabular-nums; }
.ds-call p b { font-size: 16px; font-weight: 650; color: #fff; letter-spacing: -.01em; }
.ds-wave { margin-left: auto; display: flex; align-items: center; gap: 3px; height: 24px; }
.ds-wave i { width: 3px; height: 100%; border-radius: 2px; background: #3ddc84; transform-origin: 50% 50%; animation: ds-wave .9s ease-in-out infinite; }
.ds-wave i:nth-child(2) { animation-delay: -.3s; } .ds-wave i:nth-child(3) { animation-delay: -.55s; } .ds-wave i:nth-child(4) { animation-delay: -.15s; }
@keyframes ds-wave { 0%, 100% { transform: scaleY(.25); } 50% { transform: scaleY(1); } }
.ds-end { width: 44px; height: 44px; border-radius: 50%; background: #ff3b30; display: grid; place-items: center; transition: transform .25s var(--ds-spring); }
.ds-end:active { transform: scale(.9); }
.ds-end svg { width: 24px; height: 24px; fill: #fff; }

/* ---- the floating bar ---- */
.ds-sheet { position: absolute; left: 12px; right: 12px; bottom: 30px; z-index: 6; border-radius: 34px; padding: 14px 14px 14px;
  background: rgba(255,255,255,.58); -webkit-backdrop-filter: blur(26px) saturate(1.8); backdrop-filter: blur(26px) saturate(1.8);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 .5px rgba(255,255,255,.7), inset 0 -10px 18px -10px rgba(255,255,255,.7), 0 24px 40px -18px rgba(22,52,92,.5), 0 2px 6px rgba(22,52,92,.08); }
.ds-who { display: flex; align-items: center; gap: 12px; padding: 0 2px 0 4px; }
.ds-avatar { flex: none; width: 44px; height: 44px; border-radius: 50%; background: var(--ds-accent); color: #fff; display: grid; place-items: center; font-size: 18px; font-weight: 700; box-shadow: inset 0 -5px 8px rgba(0,0,0,.16), inset 0 3px 5px rgba(255,255,255,.35); }
.ds-who-t { min-width: 0; flex: 1; }
.ds-name { font-size: 17px; font-weight: 650; letter-spacing: -.02em; }
.ds-sub { font-size: 13.5px; font-weight: 500; color: var(--ds-ink2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: ds-sub .5s var(--ds-spring) both; font-variant-numeric: tabular-nums; }
.ds-sub[data-back="true"] { color: var(--ds-ink); font-weight: 600; }
@keyframes ds-sub { from { transform: translateY(8px); opacity: 0; } }
.ds-callbtn { flex: none; width: 48px; height: 48px; border-radius: 50%; background: var(--ds-ink); display: grid; place-items: center; transition: transform .3s var(--ds-spring), background .25s; }
.ds-callbtn svg { width: 22px; height: 22px; fill: #fff; }
.ds-callbtn:active { transform: scale(.9); }
.ds-callbtn[aria-pressed="true"] { background: #ff3b30; }
.ds-callbtn[aria-pressed="true"] svg { transform: rotate(135deg); }
.ds-chips { display: flex; gap: 6px; margin-top: 13px; }
.ds-chip { flex: 1; height: 44px; border-radius: 22px; background: rgba(255,255,255,.78); box-shadow: inset 0 0 0 .5px rgba(12,26,43,.1), 0 1px 2px rgba(12,26,43,.06); font-size: 14px; font-weight: 600; letter-spacing: -.015em; white-space: nowrap; transition: transform .3s var(--ds-spring), background .2s; }
.ds-chip:active { transform: scale(.94); background: #fff; }

.ds-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--ds-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .ds-glow, .ds-steam circle, .ds-ring, .ds-cloud, .ds-cloudshade i, .ds-r-body, .ds-r-shadow, .ds-wave i, .ds-min, .ds-here, .ds-sub, .ds-r-tag { animation: none !important; }
  .ds-roll-d > span, .ds-note, .ds-call, .ds-lens, .ds-pin { transition: none !important; }
}
`;
