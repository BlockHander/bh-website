"use client";
// Construct Design · float-vial. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=float-vial

/**
 * FLOAT VIAL
 *
 * A product hero object: a white shot vial floating in a cloud of coloured
 * haze, with a soft pool of light glowing under it. It bobs, leans and turns
 * slowly about its own axis, so the name printed down its side slides round
 * the cylinder, disappears behind and the dosage on the back comes round.
 * Bring the pointer in and it leans and drifts toward you while the haze moves
 * the other way. Press it (or Enter) and it spins once round, with a soft
 * tick. Left alone, it spins by itself every few seconds.
 *
 * One file, React only. The name is set in Archivo from Google Fonts (it
 * falls back to the system's heaviest sans); the picture is a blank vial cut
 * out on a transparent background, the print is type laid over it.
 *
 *   <FloatVial />
 *   <FloatVial tone="#a9c3a2" name="SOLE" sub="Sleep shot · 25 ml" src="/my-bottle.webp" />
 *
 * Props
 *   src        a blank bottle on a transparent background, tall   "/design/components/float-vial/vial.webp"
 *   ratio      the picture's width / height                        0.2145
 *   tone       the colour of the haze                              "#ff8a3d"
 *   ink        the colour of the print                             "#e1251b"
 *   name       printed big down the side                           "RŪNA"
 *   sub        the small line beside it                            "Daily shot · 25 ml"
 *   back       the lines printed on the back                       ["Lion's mane 500 mg", …]
 *   tilt       the resting lean in degrees                         12
 *   autoplay   spins by itself every few seconds while idle        true
 *   sound      a soft tick when pressed                            true
 *
 * Keyboard: Tab to the vial, Enter or Space spins it, ← → turn it by hand.
 * Reduced motion: it stands still at its lean, the front print facing you.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  src?: string;
  ratio?: number;
  tone?: string;
  ink?: string;
  name?: string;
  sub?: string;
  back?: string[];
  tilt?: number;
  autoplay?: boolean;
  sound?: boolean;
};

const r3 = (n: number) => Math.round(n * 1000) / 1000;
const SPIN = 1.25; // seconds for one full turn
const ease = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);

function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(() => {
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
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = "triangle";
      o.frequency.setValueAtTime(620, t);
      o.frequency.exponentialRampToValueAtTime(940, t + 0.05);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* no sound is fine */
    }
  }, [on]);
}

export default function FloatVial({
  src = "/design/components/float-vial/vial.webp",
  ratio = 0.2145,
  tone = "#ff8a3d",
  ink = "#e1251b",
  name = "RŪNA",
  sub = "Daily shot · 25 ml",
  back = ["Lion's mane 500 mg", "Rhodiola 200 mg", "L-theanine 100 mg"],
  tilt = 12,
  autoplay = true,
  sound = true,
}: Props) {
  const tick = useTick(sound);
  const rootRef = useRef<HTMLDivElement>(null);
  const hazeRef = useRef<HTMLDivElement>(null);
  const vialRef = useRef<HTMLButtonElement>(null);
  const poolRef = useRef<HTMLDivElement>(null);
  const frontRef = useRef<HTMLSpanElement>(null);
  const backRef = useRef<HTMLSpanElement>(null);
  const ptr = useRef({ x: 0, y: 0, on: false, at: -1e9 });
  const spinAt = useRef(-10);
  const manual = useRef(0);
  const lastTouch = useRef(-1e9);
  const tiltRef = useRef(tilt);
  tiltRef.current = tilt;
  const [still, setStill] = useState(false);

  const spin = (user: boolean) => {
    const now = performance.now() / 1000;
    if (now - spinAt.current < SPIN) return;
    spinAt.current = now;
    if (user) {
      lastTouch.current = performance.now();
      tick();
    }
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(reduce);
    const place = (el: HTMLSpanElement | null, a: number) => {
      if (!el) return;
      const c = Math.cos(a);
      el.style.transform = `translateX(${r3(Math.sin(a) * 44)}cqw) scaleX(${r3(Math.max(0.02, c))})`;
      el.style.opacity = String(r3(Math.min(1, Math.max(0, c * 2.4 - 0.15))));
    };
    if (reduce) {
      if (vialRef.current) vialRef.current.style.transform = `rotate(${tiltRef.current}deg)`;
      place(frontRef.current, 0);
      place(backRef.current, Math.PI);
      return;
    }
    let raf = 0;
    let last = performance.now();
    let t = 0;
    let on = true;
    let nextAuto = 3.2;
    const s = { x: 0, y: 0 };
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;
      const p = ptr.current;
      const idle = !p.on && now - p.at > 1000;
      const tx = idle ? Math.sin(t * 0.31) * 0.3 : p.x;
      const ty = idle ? Math.cos(t * 0.23) * 0.2 : p.y;
      s.x += (tx - s.x) * 0.07;
      s.y += (ty - s.y) * 0.07;
      if (autoplay && now - lastTouch.current > 6000 && t > nextAuto) {
        nextAuto = t + 5.5;
        spin(false);
      }
      const sec = now / 1000;
      const k = Math.min(1, Math.max(0, (sec - spinAt.current) / SPIN));
      const turn = Math.sin(t * 0.37) * 0.6 + s.x * 0.4 + manual.current + (k >= 1 ? 0 : ease(k) * Math.PI * 2);
      const bob = Math.sin(t * 0.9);
      const v = vialRef.current;
      if (v) v.style.transform = `translate3d(${r3(s.x * 9)}%, ${r3(bob * 2.2 + s.y * 4)}%, 0) rotate(${r3(tiltRef.current + Math.sin(t * 0.5) * 3 + s.x * 7)}deg)`;
      const pool = poolRef.current;
      if (pool) pool.style.transform = `translate3d(${r3(s.x * 20)}%, 0, 0) scale(${r3(1 - bob * 0.06)})`;
      const h = hazeRef.current;
      if (h) h.style.transform = `translate3d(${r3(-s.x * 5)}%, ${r3(-s.y * 4)}%, 0)`;
      place(frontRef.current, turn);
      place(backRef.current, turn + Math.PI);
      raf = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (!on || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      on = e.isIntersecting;
      run();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    ptr.current = { x: Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1)), y: Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1)), on: true, at: performance.now() };
    lastTouch.current = performance.now();
  };
  const onLeave = () => {
    ptr.current = { x: 0, y: 0, on: false, at: performance.now() };
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      manual.current += e.key === "ArrowRight" ? 0.45 : -0.45;
      lastTouch.current = performance.now();
    }
  };

  return (
    <div
      ref={rootRef}
      className="fvl-root"
      style={{ "--fvl-tone": tone, "--fvl-ink": ink, "--fvl-ratio": String(ratio) } as CSSProperties}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      data-still={still || undefined}
    >
      <style>{css}</style>
      <div className="fvl-haze" ref={hazeRef} aria-hidden="true">
        <span className="fvl-lobe fvl-lobe-a" />
        <span className="fvl-lobe fvl-lobe-b" />
      </div>
      <div className="fvl-pool" ref={poolRef} aria-hidden="true" />
      <button ref={vialRef} className="fvl-vial" type="button" aria-label={`${name}: turn the bottle`} onClick={() => spin(true)} onKeyDown={onKey}>
        <img className="fvl-img" src={src} alt="" draggable={false} decoding="async" />
        <span className="fvl-label" aria-hidden="true">
          <span className="fvl-print" ref={frontRef}>
            <span className="fvl-pin">
              <span className="fvl-name">{name}</span>
              <span className="fvl-sub">{sub}</span>
            </span>
          </span>
          <span className="fvl-print fvl-print-back" ref={backRef}>
            <span className="fvl-pin fvl-pin-back">
              {back.map((b) => (
                <span key={b} className="fvl-sub">
                  {b}
                </span>
              ))}
            </span>
          </span>
        </span>
      </button>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,900&display=swap');
.fvl-root {
  position: relative; width: min(100%, 520px); height: min(100%, 440px); min-height: 260px;
  display: grid; place-items: center; isolation: isolate; touch-action: pan-y;
  -webkit-font-smoothing: antialiased;
}
.fvl-haze { position: absolute; inset: -6%; z-index: 0; pointer-events: none; will-change: transform; }
.fvl-lobe { position: absolute; border-radius: 50%; }
.fvl-lobe-a {
  left: 0; right: 0; top: -4%; bottom: -4%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--fvl-tone) 55%, #fff) 0%, var(--fvl-tone) 30%, color-mix(in srgb, var(--fvl-tone) 55%, transparent) 55%, color-mix(in srgb, var(--fvl-tone) 18%, transparent) 76%, transparent 100%);
  filter: blur(30px); animation: fvl-breathe 7s ease-in-out infinite alternate;
}
.fvl-lobe-b {
  left: 30%; width: 50%; top: 10%; height: 50%;
  background: radial-gradient(closest-side, rgba(255,255,255,.35), transparent);
  filter: blur(16px); animation: fvl-wander 9s ease-in-out infinite alternate;
}
.fvl-pool {
  position: absolute; left: 50%; bottom: 7%; width: 46%; height: 14%; margin-left: -23%; z-index: 1; pointer-events: none;
  background: radial-gradient(closest-side, rgba(255,255,255,.75), color-mix(in srgb, var(--fvl-tone) 45%, transparent) 55%, transparent);
  filter: blur(8px);
}
.fvl-vial {
  appearance: none; border: 0; padding: 0; background: none; cursor: pointer; position: relative; z-index: 2;
  height: 84%; aspect-ratio: var(--fvl-ratio); transform: rotate(12deg); will-change: transform; border-radius: 12px;
  -webkit-tap-highlight-color: transparent;
}
.fvl-vial:focus-visible { outline: 1.5px solid #fff; outline-offset: 8px; }
.fvl-img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: fill; display: block; filter: drop-shadow(0 22px 26px rgba(0,0,0,.3)); pointer-events: none; }
.fvl-label {
  position: absolute; left: 6%; right: 6%; top: 26%; bottom: 5%; container-type: size; overflow: hidden; pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent);
}
.fvl-print { position: absolute; inset: 0; display: grid; place-items: center; color: var(--fvl-ink); will-change: transform, opacity; }
.fvl-pin { writing-mode: vertical-rl; transform: rotate(180deg); display: flex; flex-direction: column; align-items: flex-start; gap: 3cqw; }
.fvl-pin-back { gap: 1.5cqw; align-items: center; }
.fvl-print-back { opacity: 0; }
.fvl-name { font-family: "Archivo", "Arial Black", "Helvetica Neue", sans-serif; font-size: 50cqw; line-height: .8; font-weight: 900; font-variation-settings: "wdth" 125; letter-spacing: -.03em; white-space: nowrap; }
.fvl-sub { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 8.4cqw; line-height: 1.1; letter-spacing: .02em; text-transform: uppercase; white-space: nowrap; }
@keyframes fvl-breathe { from { transform: scale(.94); opacity: .9; } to { transform: scale(1.04); opacity: 1; } }
@keyframes fvl-wander { from { transform: translate(-30%, 10%); } to { transform: translate(20%, -6%); } }
@media (prefers-reduced-motion: reduce) {
  .fvl-lobe { animation: none; }
}
`;
