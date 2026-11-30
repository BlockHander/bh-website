"use client";
// Construct Design · paper-steps. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=paper-steps

/**
 * PAPER STEPS
 *
 * A sheet of cut paper on the table, a swimming pool, with four loose pieces
 * lying on it: a swimmer, a diver, a beach ball and a lifebuoy. They move in
 * stop-motion. Nothing glides: twelve times a second each piece is put in a
 * new place and held there. The swimmer does lengths and turns, the diver
 * hops on the tiles, the lifebuoy turns, and every few seconds the ball is
 * lifted off the sheet (its shadow grows), carried a little way in steps and
 * put down again.
 *
 * Point at a piece and it lifts. Drag it and put it down anywhere on the
 * sheet: it moves in steps too, and lands with a paper tap. Leave it for a few
 * seconds and it is put back.
 *
 *   <PaperSteps />
 *   <PaperSteps fps={8} lift={1.5} />
 *
 * Props
 *   fps       poses a second, 6 to 14                    12
 *   lift      how high a piece is lifted, 1 = normal      1
 *   sheet     the sheet of paper (about 4:3)              "/design/components/paper-steps/sheet.webp"
 *   swimmer, diver, ball, ring   the four cut-outs (transparent pictures)
 *   sound     a tiny paper tap when a piece lands         true
 *
 * The pictures live in /design/components/paper-steps/: swap them for your own
 * cut-outs (any transparent picture works as a piece).
 * Keyboard: every piece is a button. Focus lifts it, the arrow keys move it a
 * step, Enter or Space makes it hop.
 * Reduced motion: one finished frame, no loop; pieces can still be lifted and moved.
 * The loop pauses off screen and in a hidden tab; the carried ball waits about
 * six seconds after any real touch.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  fps?: number;
  lift?: number;
  sheet?: string;
  swimmer?: string;
  diver?: string;
  ball?: string;
  ring?: string;
  sound?: boolean;
};

const BASE = "/design/components/paper-steps/";

/* Sound: a short burst of filtered noise, like card put down on a table.
   Delete this hook and its calls to make it silent. */
function useTap(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (pitch: number, gain = 0.04) => {
      if (!on || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const d = 0.045;
        const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
        const n = a.createBufferSource();
        n.buffer = buf;
        const bp = a.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(pitch, t);
        bp.frequency.exponentialRampToValueAtTime(pitch * 0.55, t + d);
        bp.Q.value = 0.9;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(gain, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        n.connect(bp).connect(amp).connect(a.destination);
        n.start(t);
        n.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* Where each piece lies (its centre, in % of the sheet) and how wide it is (in
   % of the sheet's width). One unit of movement, "u", is 1% of that width. */
type Id = "ring" | "ball" | "swimmer" | "diver";
type Piece = { id: Id; label: string; ratio: number; x: number; y: number; w: number };
const PIECES: Piece[] = [
  { id: "ring", label: "the lifebuoy", ratio: 1, x: 86, y: 78, w: 19 },
  { id: "ball", label: "the beach ball", ratio: 1.015, x: 17, y: 78, w: 17 },
  { id: "swimmer", label: "the swimmer", ratio: 0.385, x: 50, y: 51, w: 33 },
  { id: "diver", label: "the diver", ratio: 3.41, x: 61, y: 23, w: 8 },
];

type Pose = { dx: number; dy: number; rot: number; lift: number; flip: boolean };
const BOB = [0, -0.5, -0.8, -0.5, 0, 0.3];
const HOP_Y = [-1.2, -2.6, -3.4, -3.6, -3, -1.8, -0.6, 0];
const HOP_R = [-2, -3, -2, 0, 2, 3, 1, 0];
const LANE = 21; // how far the swimmer goes each side of the middle, in u
const CARRY = 20; // how far the ball is carried, in u

/* A piece's pose at pose number f (ambient) and fs (the carried ball, which
   waits while a visitor is touching things). Everything moves "on twos": a
   pose is held for two ticks, as on an animation table. */
function poseOf(id: Id, f: number, fs: number): Pose {
  const two = Math.floor(f / 2);
  if (id === "swimmer") {
    const ph = f % 144;
    let x = LANE;
    let flip = false;
    let moving = true;
    if (ph < 60) x = LANE - (Math.floor(ph / 2) * 2 * (2 * LANE)) / 60;
    else if (ph < 72) {
      x = -LANE;
      flip = ph >= 66;
      moving = false;
    } else if (ph < 132) {
      x = -LANE + (Math.floor((ph - 72) / 2) * 2 * (2 * LANE)) / 60;
      flip = true;
    } else {
      x = LANE;
      flip = ph < 138;
      moving = false;
    }
    const stroke = two % 2 === 0 ? 1 : -1;
    return { dx: x, dy: moving ? stroke * 0.45 : 0, rot: moving ? stroke * 3 : 0, lift: 0, flip };
  }
  if (id === "ring") return { dx: 0, dy: BOB[Math.floor(f / 3) % 6] * 0.6, rot: -(Math.floor(f / 3) * 4) % 360, lift: 0, flip: false };
  if (id === "diver") {
    const i = f % 48;
    return i < 8 ? { dx: 0, dy: HOP_Y[i], rot: HOP_R[i], lift: 0.35, flip: false } : { dx: 0, dy: 0, rot: 0, lift: 0, flip: false };
  }
  /* the ball: it bobs and turns, and twice in the loop it is lifted, carried in
     steps and put down again */
  const ph = fs % 144;
  const bob = BOB[two % 6];
  const turn = (two * 6) % 360;
  const k = (start: number) => Math.min(10, Math.floor((ph - start) / 2) + 1) / 10;
  if (ph < 30) return { dx: 0, dy: bob, rot: turn, lift: 0, flip: false };
  if (ph < 34) return { dx: 0, dy: 0, rot: turn, lift: (ph - 29) / 4, flip: false };
  if (ph < 54) return { dx: CARRY * k(34), dy: 0, rot: turn, lift: 1, flip: false };
  if (ph < 58) return { dx: CARRY, dy: 0, rot: turn, lift: 1 - (ph - 53) / 4, flip: false };
  if (ph < 100) return { dx: CARRY, dy: bob, rot: turn, lift: 0, flip: false };
  if (ph < 104) return { dx: CARRY, dy: 0, rot: turn, lift: (ph - 99) / 4, flip: false };
  if (ph < 124) return { dx: CARRY * (1 - k(104)), dy: 0, rot: turn, lift: 1, flip: false };
  if (ph < 128) return { dx: 0, dy: 0, rot: turn, lift: 1 - (ph - 123) / 4, flip: false };
  return { dx: 0, dy: bob, rot: turn, lift: 0, flip: false };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

type Live = { ox: number; oy: number; tx: number; ty: number; lift: number; hover: boolean; focus: boolean; drag: boolean; hop: number; home: boolean };

export default function PaperSteps({
  fps = 12,
  lift = 1,
  sheet = `${BASE}sheet.webp`,
  swimmer = `${BASE}swimmer.webp`,
  diver = `${BASE}diver.webp`,
  ball = `${BASE}ball.webp`,
  ring = `${BASE}ring.webp`,
  sound = true,
}: Props) {
  const tap = useTap(sound);
  const root = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const nodes = useRef<Partial<Record<Id, HTMLButtonElement | null>>>({});
  const live = useRef<Record<Id, Live>>(
    Object.fromEntries(PIECES.map((p) => [p.id, { ox: 0, oy: 0, tx: 0, ty: 0, lift: 0, hover: false, focus: false, drag: false, hop: 0, home: false }])) as Record<Id, Live>,
  );
  const clock = useRef({ f: 12, fs: 12, touched: -1e9, show: 0 });
  const grab = useRef<{ id: Id; px: number; py: number; ox: number; oy: number } | null>(null);
  const rate = Math.max(6, Math.min(14, fps));
  const high = Math.max(0.4, Math.min(2, lift));
  const src: Record<Id, string> = { ring, ball, swimmer, diver };

  /* Put every piece where pose f says, plus what the visitor did to it. */
  const paint = useCallback(() => {
    const el = page.current;
    if (!el) return;
    const W = el.offsetWidth || 1;
    const H = el.offsetHeight || 1;
    const u = W / 100;
    const maxY = (100 * H) / W;
    const { f, fs } = clock.current;
    for (const p of PIECES) {
      const node = nodes.current[p.id];
      if (!node) continue;
      const s = live.current[p.id];
      const pose = poseOf(p.id, f, fs);
      const hop = s.hop > 0 ? HOP_Y[8 - s.hop] : 0;
      const up = Math.max(pose.lift, s.lift) * high;
      const home = (p.y / 100) * maxY;
      const cx = Math.max(4, Math.min(96, p.x + pose.dx + s.ox));
      const cy = Math.max(4, Math.min(maxY - 4, home + pose.dy + s.oy));
      const x = (cx - p.x) * u;
      const y = (cy - home + hop - up * 1.3) * u;
      const k = 1 + up * 0.07;
      node.style.transform = `translate(-50%, -50%) translate(${r2(x)}px, ${r2(y)}px)`;
      node.style.filter = `drop-shadow(${r2(0.7 + up * 4.6)}px ${r2(1.1 + up * 8.6)}px ${r2(0.6 + up * 5.2)}px rgba(4, 38, 48, ${r2(Math.max(0.22, 0.44 - up * 0.09))}))`;
      node.style.zIndex = String(up > 0.05 ? 20 : 0);
      const art = node.firstElementChild as HTMLElement | null;
      if (art) art.style.transform = `rotate(${r2(pose.rot + (s.hop > 0 ? HOP_R[8 - s.hop] : 0))}deg) scale(${pose.flip ? -k : k}, ${k})`;
    }
  }, [high]);

  /* One pose: move the visitor's pieces a step, then paint. */
  const tick = useCallback(
    (now: number) => {
      const c = clock.current;
      c.f += 1;
      const quiet = now - c.touched > 6000;
      const showing = now < c.show;
      if (quiet) c.fs += 1;
      for (const p of PIECES) {
        const s = live.current[p.id];
        if (s.drag) {
          s.ox = s.tx;
          s.oy = s.ty;
        } else if (quiet && (s.ox !== 0 || s.oy !== 0)) {
          /* it is put back, a step at a time */
          const d = Math.hypot(s.ox, s.oy);
          s.home = d > 3;
          s.ox = d <= 3 ? 0 : s.ox - (s.ox / d) * 3;
          s.oy = d <= 3 ? 0 : s.oy - (s.oy / d) * 3;
        } else s.home = false;
        const want = s.drag || s.hover || s.focus || s.home || showing ? 1 : 0;
        s.lift = want > s.lift ? Math.min(1, s.lift + 0.5) : Math.max(0, s.lift - 0.34);
        if (s.hop > 0) s.hop -= 1;
      }
      paint();
    },
    [paint],
  );

  /* The clock: `rate` poses a second, only while the block is on screen. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    paint();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.calm = "true";
      return;
    }
    let raf = 0;
    let last = 0;
    let seen = true;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (t - last < 1000 / rate) return;
      last = t - ((t - last) % (1000 / rate));
      tick(performance.now());
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (seen && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      run();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [paint, tick, rate]);

  /* a new lift after it opened: every piece is lifted for a moment, so the new height shows */
  const shownLift = useRef(lift);
  useEffect(() => {
    if (shownLift.current === lift) return;
    shownLift.current = lift;
    if (root.current?.dataset.calm === "true") return;
    clock.current.show = performance.now() + 1300;
  }, [lift]);

  const touch = () => {
    clock.current.touched = performance.now();
  };
  /* With reduced motion there is no clock: a touch shows straight away. */
  const settle = (id: Id) => {
    if (root.current?.dataset.calm !== "true") return;
    const s = live.current[id];
    s.ox = s.tx;
    s.oy = s.ty;
    s.lift = s.drag || s.hover || s.focus ? 1 : 0;
    paint();
  };

  const onDown = (id: Id) => (e: RPointerEvent<HTMLButtonElement>) => {
    const s = live.current[id];
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { id, px: e.clientX, py: e.clientY, ox: s.ox, oy: s.oy };
    s.drag = true;
    s.tx = s.ox;
    s.ty = s.oy;
    touch();
    tap(2600, 0.03);
    settle(id);
  };
  const onMove = (id: Id) => (e: RPointerEvent<HTMLButtonElement>) => {
    const g = grab.current;
    const el = page.current;
    if (!g || g.id !== id || !el) return;
    const u = el.getBoundingClientRect().width / 100 || 1;
    const s = live.current[id];
    s.tx = g.ox + (e.clientX - g.px) / u;
    s.ty = g.oy + (e.clientY - g.py) / u;
    touch();
    settle(id);
  };
  const onUp = (id: Id) => () => {
    const s = live.current[id];
    if (!s.drag) return;
    s.drag = false;
    s.ox = s.tx;
    s.oy = s.ty;
    grab.current = null;
    touch();
    tap(1700, 0.045);
    settle(id);
  };
  const onKey = (id: Id) => (e: KeyboardEvent<HTMLButtonElement>) => {
    const s = live.current[id];
    const by: Record<string, [number, number]> = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, -4], ArrowDown: [0, 4] };
    const d = by[e.key];
    if (d) {
      e.preventDefault();
      s.ox = s.tx = Math.max(-90, Math.min(90, s.ox + d[0]));
      s.oy = s.ty = Math.max(-70, Math.min(70, s.oy + d[1]));
      touch();
      tap(2200, 0.03);
      settle(id);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      s.hop = 8;
      touch();
      tap(1700, 0.045);
      settle(id);
    }
  };
  const flag = (id: Id, key: "hover" | "focus", on: boolean) => () => {
    live.current[id][key] = on;
    settle(id);
  };

  return (
    <div ref={root} className="pst-root">
      <style>{css}</style>
      <div className="pst-lie">
        <div ref={page} className="pst-page">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="pst-sheet" src={sheet} alt="" draggable={false} />
          {PIECES.map((p) => (
            <button
              key={p.id}
              ref={(el) => {
                nodes.current[p.id] = el;
              }}
              type="button"
              className="pst-piece"
              aria-label={`Move ${p.label}`}
              style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, aspectRatio: `1 / ${p.ratio}` } as CSSProperties}
              onPointerDown={onDown(p.id)}
              onPointerMove={onMove(p.id)}
              onPointerUp={onUp(p.id)}
              onPointerCancel={onUp(p.id)}
              onPointerEnter={flag(p.id, "hover", true)}
              onPointerLeave={flag(p.id, "hover", false)}
              onFocus={flag(p.id, "focus", true)}
              onBlur={flag(p.id, "focus", false)}
              onKeyDown={onKey(p.id)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="pst-art" src={src[p.id]} alt="" draggable={false} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const css = `
.pst-root { position: relative; width: 364px; max-width: 100%; aspect-ratio: 364 / 270; font-family: inherit; }
.pst-root *, .pst-root *::before, .pst-root *::after { box-sizing: border-box; }
/* the sheet lies a little crooked on the table, and throws one soft shadow */
.pst-lie { position: absolute; inset: 0; transform: rotate(-1.6deg); filter: drop-shadow(0 1px 1px rgba(20, 24, 28, .22)) drop-shadow(0 12px 16px rgba(20, 24, 28, .16)); }
/* cut by hand: no edge is quite straight */
.pst-page { position: absolute; inset: 0; clip-path: polygon(.4% 1.2%, 31% 0, 63% .9%, 99.5% .2%, 100% 34%, 99.2% 71%, 99.8% 99%, 66% 100%, 30% 98.9%, .2% 99.7%, .9% 62%, 0 30%); background: #1fa5ba; }
.pst-sheet { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 0; user-select: none; -webkit-user-drag: none; pointer-events: none; }
.pst-piece {
  position: absolute; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit;
  transform: translate(-50%, -50%);
  filter: drop-shadow(.7px 1.1px .6px rgba(4, 38, 48, .44));
  cursor: grab; touch-action: none; -webkit-tap-highlight-color: transparent; outline: none;
}
.pst-piece:active { cursor: grabbing; }
.pst-piece:focus-visible::after { content: ""; position: absolute; inset: -5px; border: 2px dashed #10181c; border-radius: 8px; }
.pst-art { display: block; width: 100%; height: 100%; object-fit: contain; pointer-events: none; user-select: none; -webkit-user-drag: none; }
`;
