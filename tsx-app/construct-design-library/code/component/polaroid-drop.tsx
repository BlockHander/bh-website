"use client";
// Construct Design · polaroid-drop. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=polaroid-drop

/**
 * POLAROID DROP
 *
 * Three instant photographs, each held by one strip of tape at its top edge.
 * Pick one up and it hangs from that tape: it swings behind your hand like a
 * pendulum, harder the faster you move. Throw it and it slides across the
 * tile, bumps softly off the edges, stops where it lands and swings to rest.
 * The last one touched lies on top.
 *
 * Left alone, a hand you cannot see tosses one to a new spot every few
 * seconds. It stops for six seconds after you touch anything.
 *
 *   <PolaroidDrop />
 *   <PolaroidDrop photos={[{ src: "/me.jpg", caption: "hello" }]} />
 *
 * Props
 *   photos  up to three { src, caption }             our three photographs
 *   tape    "pastel" | "kraft" | "ink"               "pastel"
 *   demo    toss one by itself when idle             true
 *   sound   a tiny paper tick on grab and landing    true
 *
 * Keyboard: each photograph is a Tab stop; the arrow keys push it (it slides
 * and swings).
 * Reduced motion: no self-play and no swing; a photograph follows the
 * pointer and stays where you leave it.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Photo = { src: string; caption: string };
type Props = {
  photos?: Photo[];
  tape?: "pastel" | "kraft" | "ink";
  demo?: boolean;
  sound?: boolean;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick or tap, made in the browser. Silent when `sound`
   is false, when <html data-cd-mute="1">, and until the visitor has
   interacted. Delete this hook and its calls to make it silent. */
type Blip = { f: number; to?: number; d?: number; g?: number; noise?: boolean; q?: number };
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
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const d = Math.min(b.d ?? 0.04, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.005);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.setValueAtTime(b.f, t);
          if (b.to) bp.frequency.exponentialRampToValueAtTime(b.to, t + d);
          bp.Q.value = b.q ?? 0.9;
          n.connect(bp).connect(amp);
          n.start(t);
          n.stop(t + d + 0.01);
        } else {
          const o = a.createOscillator();
          o.type = "triangle";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          o.start(t);
          o.stop(t + d + 0.01);
        }
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}


const PHOTOS: Photo[] = [
  { src: "/design/components/polaroid-drop/juno.webp", caption: "that's me" },
  { src: "/design/components/polaroid-drop/tram.webp", caption: "Tramline, 2026" },
  { src: "/design/components/polaroid-drop/desk.webp", caption: "desk, most days" },
];
const TAPES: Record<string, string[]> = {
  pastel: ["rgba(157,184,242,.8)", "rgba(246,214,103,.82)", "rgba(255,126,176,.72)"],
  kraft: ["rgba(201,180,138,.85)", "rgba(217,199,163,.85)", "rgba(190,168,124,.85)"],
  ink: ["rgba(23,24,26,.72)", "rgba(23,24,26,.6)", "rgba(23,24,26,.8)"],
};
const W = 400;
const H = 280;
const PW = 124; // a photograph's width; its height is about 152
const PH = 152;
// where each one starts (px from the tile's top left) and its resting angle
const HOME: { x: number; y: number; r: number }[] = [
  { x: 20, y: 84, r: -7 },
  { x: 138, y: 44, r: 3 },
  { x: 256, y: 92, r: 8 },
];
// where the idle hand throws them, in turn: which one, and where it should come to rest (px)
const TOSS: { i: number; to: [number, number] }[] = [
  { i: 1, to: [152, 122] },
  { i: 0, to: [36, 18] },
  { i: 2, to: [248, 20] },
  { i: 1, to: [130, 40] },
  { i: 0, to: [16, 98] },
  { i: 2, to: [264, 102] },
];
const CARRY = 0.5; // seconds the hand carries it before letting go
const SLIDE = 4.6; // friction: a thrown photograph loses its speed at this rate
type Item = { el: HTMLElement | null; x: number; y: number; vx: number; vy: number; th: number; om: number; held: 0 | 1 | 2; tx: number; ty: number; rest: boolean; flew: boolean };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function PolaroidDrop({ photos = PHOTOS, tape = "pastel", demo = true, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const list = photos.slice(0, 3);
  const tones = TAPES[tape] ?? TAPES.pastel;
  const eng = useRef({
    items: HOME.map((h) => ({ el: null, x: h.x, y: h.y, vx: 0, vy: 0, th: 0, om: 0, held: 0, tx: h.x, ty: h.y, rest: true, flew: false })) as Item[],
    grab: null as null | { id: number; i: number; sx: number; sy: number; ox: number; oy: number },
    scale: 1,
    z: 3,
    lastTouch: -1e9,
    wake: () => {},
    land: () => {},
  });
  eng.current.land = () => blip({ f: 1300, to: 420, d: 0.045, g: 0.024, noise: true });

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const E = eng.current;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    E.items.forEach((it, i) => (it.el = el.querySelector<HTMLElement>(`[data-i="${i}"]`)));
    let raf = 0;
    let last = 0;
    let seen = true;
    let running = false;
    let demoT0 = 0;
    let demoI = 0;
    let from: [number, number] = [0, 0];

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.032, last ? (now - last) / 1000 : 0.016);
      last = now;
      let busy = false;

      // the idle hand: lifts one, carries it a little way, lets it fly (3.2 s a turn)
      const idle = demo && !calm && !E.grab && now - E.lastTouch > 6000;
      if (idle) {
        busy = true;
        const d = TOSS[demoI % TOSS.length];
        const it = E.items[d.i];
        if (!demoT0) {
          demoT0 = now;
          from = [it.x, it.y];
        }
        const t = (now - demoT0) / 1000;
        if (t >= 0.5 && t < 0.5 + CARRY) {
          if (it.held !== 2) {
            it.held = 2;
            if (it.el) {
              it.el.dataset.held = "1";
              it.el.style.zIndex = String(++E.z);
            }
          }
          // carried faster and faster, then let go at full speed: it slides the rest of the way
          const p = Math.pow((t - 0.5) / CARRY, 2);
          const share = 1 / (1 + 2 / (SLIDE * CARRY));
          it.tx = clamp(from[0] + (d.to[0] - from[0]) * share * p, 4, W - PW - 4);
          it.ty = clamp(from[1] + (d.to[1] - from[1]) * share * p, 14, H - PH - 4);
        } else if (it.held === 2) {
          it.held = 0;
          it.flew = true;
          if (it.el) delete it.el.dataset.held;
        }
        if (t > 3.2) {
          demoT0 = 0;
          demoI++;
        }
      } else {
        demoT0 = 0;
        E.items.forEach((it) => {
          if (it.held === 2) {
            it.held = 0;
            if (it.el) delete it.el.dataset.held;
          }
        });
      }

      E.items.forEach((it) => {
        const pvx = it.vx;
        if (it.held) {
          const nx = it.x + (it.tx - it.x) * Math.min(1, dt * 28);
          const ny = it.y + (it.ty - it.y) * Math.min(1, dt * 28);
          it.vx = (nx - it.x) / dt;
          it.vy = (ny - it.y) / dt;
          it.x = nx;
          it.y = ny;
        } else if (calm) {
          it.vx = it.vy = it.th = it.om = 0;
        } else {
          // sliding on paper: friction, and a soft bump off the tile's edges
          const f = Math.exp(-SLIDE * dt);
          it.vx *= f;
          it.vy *= f;
          it.x += it.vx * dt;
          it.y += it.vy * dt;
          if (it.x < 4) { it.x = 4; it.vx = Math.abs(it.vx) * 0.45; }
          if (it.x > W - PW - 4) { it.x = W - PW - 4; it.vx = -Math.abs(it.vx) * 0.45; }
          if (it.y < 14) { it.y = 14; it.vy = Math.abs(it.vy) * 0.45; }
          if (it.y > H - PH - 4) { it.y = H - PH - 4; it.vy = -Math.abs(it.vy) * 0.45; }
          if (Math.abs(it.vx) < 4 && Math.abs(it.vy) < 4) {
            it.vx = it.vy = 0;
            if (it.flew) {
              it.flew = false;
              E.land();
            }
          }
        }
        if (!calm) {
          // the pendulum under the tape: the hinge's acceleration swings the photograph
          const ax = clamp((it.vx - pvx) / dt, -9000, 9000);
          it.om += (-44 * it.th - 3.6 * it.om + ax * 0.0046) * dt; // pulled right, the bottom lags left: a clockwise turn
          it.th = clamp(it.th + it.om * dt, -0.7, 0.7);
        }
        const still = !it.held && it.vx === 0 && it.vy === 0 && Math.abs(it.th) < 0.0006 && Math.abs(it.om) < 0.004;
        if (still) it.th = it.om = 0;
        if (!still || !it.rest) {
          if (it.el) it.el.style.transform = `translate3d(${it.x.toFixed(2)}px, ${it.y.toFixed(2)}px, 0) rotate(calc(var(--r) + ${(it.th * 57.3).toFixed(2)}deg))`;
        }
        it.rest = still;
        if (!still) busy = true;
      });
      if (busy && seen && !document.hidden) raf = requestAnimationFrame(tick);
      else {
        running = false;
        last = 0;
      }
    };
    const wake = () => {
      if (running || !seen || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(tick);
    };
    E.wake = wake;
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) wake();
    });
    io.observe(el);
    const onVis = () => wake();
    document.addEventListener("visibilitychange", onVis);
    const beat = window.setInterval(wake, 1000);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.clearInterval(beat);
    };
  }, [demo]);

  const onDown = (e: RPointerEvent<HTMLDivElement>, i: number) => {
    const E = eng.current;
    const el = root.current;
    if (!el || E.grab) return;
    const it = E.items[i];
    E.lastTouch = performance.now();
    E.scale = el.getBoundingClientRect().width / Math.max(1, el.offsetWidth) || 1;
    E.grab = { id: e.pointerId, i, sx: e.clientX, sy: e.clientY, ox: it.x, oy: it.y };
    it.held = 1;
    it.tx = it.x;
    it.ty = it.y;
    it.vx = it.vy = 0;
    e.currentTarget.dataset.held = "1";
    e.currentTarget.style.zIndex = String(++E.z);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* fine */
    }
    blip({ f: 2400, to: 900, d: 0.03, g: 0.02, noise: true });
    E.wake();
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const E = eng.current;
    const g = E.grab;
    if (!g || g.id !== e.pointerId) return;
    E.lastTouch = performance.now();
    const it = E.items[g.i];
    it.tx = clamp(g.ox + (e.clientX - g.sx) / E.scale, 4, W - PW - 4);
    it.ty = clamp(g.oy + (e.clientY - g.sy) / E.scale, 14, H - PH - 4);
    E.wake();
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const E = eng.current;
    const g = E.grab;
    if (!g || g.id !== e.pointerId) return;
    E.grab = null;
    E.lastTouch = performance.now();
    const it = E.items[g.i];
    it.held = 0;
    it.flew = true;
    // a throw keeps its speed, up to a limit
    const sp = Math.hypot(it.vx, it.vy);
    if (sp > 1500) {
      it.vx *= 1500 / sp;
      it.vy *= 1500 / sp;
    }
    delete e.currentTarget.dataset.held;
    E.wake();
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>, i: number) => {
    const d: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const v = d[e.key];
    if (!v) return;
    e.preventDefault();
    const E = eng.current;
    E.lastTouch = performance.now();
    const it = E.items[i];
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) {
      it.x = clamp(it.x + v[0] * 16, 4, W - PW - 4);
      it.y = clamp(it.y + v[1] * 16, 14, H - PH - 4);
      it.rest = false;
    } else {
      it.vx += v[0] * 260;
      it.vy += v[1] * 260;
      it.flew = true;
    }
    e.currentTarget.style.zIndex = String(++E.z);
    blip({ f: 2400, to: 900, d: 0.03, g: 0.02, noise: true });
    E.wake();
  };

  return (
    <div ref={root} className="pld-root">
      <style>{css}</style>
      {list.map((p, i) => (
        <div
          key={i}
          className="pld-pol"
          data-i={i}
          tabIndex={0}
          role="button"
          aria-label={`Photograph: ${p.caption}. Arrow keys push it.`}
          style={{ "--r": `${HOME[i].r}deg`, "--c": tones[i % tones.length], transform: `translate3d(${HOME[i].x}px, ${HOME[i].y}px, 0) rotate(${HOME[i].r}deg)`, zIndex: i + 1 } as CSSProperties}
          onPointerDown={(e) => onDown(e, i)}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onKeyDown={(e) => onKey(e, i)}
        >
          <span className="pld-tape" data-i={i} aria-hidden />
          <span className="pld-pic">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={p.src} alt="" draggable={false} />
          </span>
          <span className="pld-cap">{p.caption}</span>
        </div>
      ))}
    </div>
  );
}

const TORN_L = "0em 0%, .26em 9%, .04em 21%, .3em 34%, .08em 47%, .28em 60%, .02em 73%, .27em 86%, .06em 100%";
const TORN_R = "calc(100% - .05em) 100%, calc(100% - .28em) 88%, calc(100% - .03em) 75%, calc(100% - .3em) 62%, calc(100% - .07em) 49%, calc(100% - .27em) 36%, calc(100% - .02em) 23%, calc(100% - .26em) 10%, calc(100% - .06em) 0%";

const css = `
.pld-root { position: relative; width: 400px; height: 280px; max-width: 100%; font-family: inherit; user-select: none; -webkit-user-select: none; }
.pld-root *, .pld-root *::before, .pld-root *::after { box-sizing: border-box; }
.pld-pol {
  position: absolute; left: 0; top: 0; width: 124px; padding: 7px 7px 0; background: #fdfdfb; transform-origin: 50% 1%;
  box-shadow: 0 0 0 1px rgba(23, 24, 26, .05), 0 1px 2px rgba(23, 24, 26, .1), 0 12px 18px -12px rgba(23, 24, 26, .32);
  cursor: grab; touch-action: none; outline: none; transition: box-shadow .25s ease; will-change: transform;
}
.pld-pol[data-held] { cursor: grabbing; box-shadow: 0 0 0 1px rgba(23, 24, 26, .05), 0 4px 6px rgba(23, 24, 26, .1), 0 30px 34px -14px rgba(23, 24, 26, .42); }
.pld-pol:focus-visible { box-shadow: 0 0 0 2px #fff, 0 0 0 4px #17181a; }
.pld-pic { display: block; aspect-ratio: 1; overflow: hidden; background: #d9dad5; box-shadow: inset 0 0 0 1px rgba(23, 24, 26, .08); }
.pld-pic img { display: block; width: 100%; height: 100%; object-fit: cover; pointer-events: none; filter: saturate(.94) contrast(1.02); }
.pld-cap { display: block; padding: 6px 0 8px; text-align: center; font: 400 14px/1 "Bradley Hand", "Segoe Print", "Comic Sans MS", cursive; color: rgba(23, 24, 26, .78); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pld-tape { position: absolute; left: 50%; top: -10px; width: 46px; height: 16px; margin-left: -23px; rotate: -4deg; font-size: 9px; background: var(--c); background-image: linear-gradient(90deg, rgba(255, 255, 255, .3), rgba(255, 255, 255, 0) 40%, rgba(23, 24, 26, .05)); clip-path: polygon(${TORN_L}, ${TORN_R}); }
.pld-tape[data-i="1"] { rotate: 5deg; }
.pld-tape[data-i="2"] { rotate: -9deg; }
@media (prefers-reduced-motion: reduce) { .pld-pol { transition-duration: 1ms; } }
`;
