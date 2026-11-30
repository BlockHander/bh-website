"use client";
// Construct Design · bottle-fill. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=bottle-fill

/**
 * BOTTLE FILL
 *
 * A water tracker you can read from across the room. A glass bottle drawn in
 * code stands in front of the day's millilitres, set in giant figures: to
 * the right of the bottle they are sharp; where they pass behind the glass
 * they are shifted, a little wider and soft, as through water. Press Add:
 * the figures count up, the water rises with a small overshoot, a pale flash
 * runs over its surface and the light under the scene swells. Past the goal
 * the percent turns to "Done". Left alone, it adds a glass now and then.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <BottleFill start={1320} goal={2400} step={150} onAdd={(ml) => …} />
 *
 * Props
 *   start      millilitres so far                               1320
 *   goal       the day's goal, in ml                            2400
 *   step       what one press adds, in ml                       150
 *   tone       the colour of the water and the figures          "#1560ff"
 *   onAdd      called with the new total
 *   sound      a soft rising drop on Add                        true
 *   autoplay   it adds by itself while nobody is on it          true
 *
 * Keyboard: Tab to Add, Enter or Space presses it. The total is read out
 * politely. Reduced motion: the level and the figures change at once,
 * nothing sways, nothing plays by itself.
 * DEMO: once the bottle has passed the goal it goes back to `start` after
 * two seconds, so the next visitor can fill it. Remove that timer in a real app.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Props = {
  start?: number;
  goal?: number;
  step?: number;
  tone?: string;
  onAdd?: (ml: number) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const r2 = (n: number) => Math.round(n * 100) / 100;
const BODY = 214; // the glass body's height, in px
const WAVE = (() => {
  let d = "M0 12";
  for (let x = 0; x <= 224; x += 8) d += ` L${x} ${r2(7 + Math.sin((x / 112) * Math.PI * 2) * 2.6)}`;
  return `${d} L224 12 Z`;
})();

export default function BottleFill({ start = 1320, goal = 2400, step = 150, tone = "#1560ff", onAdd, sound = true, autoplay = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const figA = useRef<HTMLSpanElement>(null);
  const figB = useRef<HTMLSpanElement>(null);
  const [ml, setMl] = useState(start);
  const [pour, setPour] = useState(0);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const shown = useRef(start);
  const touched = useRef(-1e9);
  const ctx = useRef<AudioContext | null>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      void ctx.current?.close().catch(() => {});
    };
  }, []);
  useEffect(() => setMl(start), [start]);

  /* both copies of the figure count together, written straight into the page */
  useEffect(() => {
    const write = (v: number) => {
      const s = String(Math.round(v));
      if (figA.current) figA.current.textContent = s;
      if (figB.current) figB.current.textContent = s;
    };
    if (calm) {
      shown.current = ml;
      write(ml);
      return;
    }
    const from = shown.current;
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1100);
      const e = 1 - Math.pow(1 - k, 3);
      shown.current = from + (ml - from) * e;
      write(shown.current);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ml, calm]);

  const add = useCallback(
    (byHand: boolean) => {
      if (byHand) touched.current = performance.now();
      setMl((v) => {
        const to = v + step;
        if (byHand) onAdd?.(to);
        return to;
      });
      setPour((n) => n + 1);
      if (!byHand || !sound || document.documentElement.dataset.cdMute === "1") return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.045, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.type = "sine";
        o.frequency.setValueAtTime(300, t);
        o.frequency.exponentialRampToValueAtTime(640, t + 0.055);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.09);
      } catch {
        /* no sound is fine */
      }
    },
    [step, onAdd, sound],
  );

  /* DEMO: full, it goes back to the start; left alone, it adds a glass */
  useEffect(() => {
    if (ml < goal) return;
    const t = setTimeout(() => setMl(start), 2400);
    return () => clearTimeout(t);
  }, [ml, goal, start]);
  useEffect(() => {
    if (!autoplay || !live || calm) return;
    const id = setInterval(() => {
      if (performance.now() - touched.current > 6000) add(false);
    }, 3200);
    return () => clearInterval(id);
  }, [autoplay, live, calm, add]);

  const share = Math.min(1, ml / goal);
  const level = r2((0.1 + 0.78 * share) * BODY);
  const done = ml >= goal;

  return (
    <div ref={root} className={`btf-root${live ? "" : " btf-off"}`} style={{ "--btf-tone": tone } as CSSProperties}>
      <style>{css}</style>
      <span className="btf-sea" aria-hidden key={`s${pour}`} data-pour={pour > 0 ? "" : undefined} />

      <div className="btf-fig" aria-hidden>
        <span ref={figA}>{start}</span>
      </div>
      <div className="btf-side">
        <b data-done={done ? "" : undefined}>{done ? "Done" : `${Math.round(share * 100)}%`}</b>
        <span>of {r2(goal / 1000)} L</span>
      </div>
      <b className="btf-unit" aria-hidden>
        ml
      </b>
      <p className="btf-sr" aria-live="polite">
        {ml} millilitres of {goal}
      </p>

      <div className="btf-bottle" aria-hidden>
        <span className="btf-cap" />
        <span className="btf-neck" />
        <div className="btf-body">
          <div className="btf-fig btf-fig-in">
            <span ref={figB}>{start}</span>
          </div>
          <div className="btf-water" style={{ height: level }} key={`w${pour}`} data-pour={pour > 0 ? "" : undefined}>
            <svg viewBox="0 0 224 12" width="224" height="12" preserveAspectRatio="none">
              <path d={WAVE} />
            </svg>
            <svg viewBox="0 0 224 12" width="224" height="12" preserveAspectRatio="none">
              <path d={WAVE} />
            </svg>
          </div>
          <span className="btf-glass" />
        </div>
      </div>

      <button type="button" className="btf-add" onClick={() => add(true)}>
        Add {step} ml
      </button>
    </div>
  );
}

const css = `
.btf-root { position: relative; box-sizing: border-box; width: 384px; height: 284px; margin: 0; padding: 0; border: 0; line-height: 1.3; letter-spacing: normal; text-align: left; overflow: hidden; border-radius: 34px; background: #0d0d0e; box-shadow: inset 0 0 0 1px rgba(255,255,255,.12), inset 0 1px 0 rgba(255,255,255,.14); color: #fff; font-family: inherit; -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none; }
.btf-root *, .btf-root *::before, .btf-root *::after { box-sizing: border-box; }
.btf-off * { animation-play-state: paused !important; }
.btf-sr { position: absolute; width: 1px; height: 1px; margin: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
/* the light under everything */
.btf-sea { position: absolute; left: -60px; right: -60px; bottom: -150px; height: 420px; background: radial-gradient(60% 56% at 62% 74%, var(--btf-tone) 0%, color-mix(in srgb, var(--btf-tone), transparent 28%) 30%, color-mix(in srgb, var(--btf-tone), transparent 68%) 56%, transparent 76%); filter: saturate(1.3) brightness(.86); transform-origin: 60% 100%; animation: btf-breathe 6s ease-in-out infinite alternate; pointer-events: none; }
.btf-sea[data-pour] { animation: btf-swell 1.6s cubic-bezier(.3,.9,.3,1) both, btf-breathe 6s ease-in-out 1.6s infinite alternate; }
@keyframes btf-breathe { from { transform: scale(1); opacity: .88; } to { transform: scale(1.06, 1.05); opacity: 1; } }
@keyframes btf-swell { 0% { transform: scale(1); filter: saturate(1.3) brightness(.86); } 34% { transform: scale(1.18, 1.24); filter: saturate(1.3) brightness(1.4); } 100% { transform: scale(1); filter: saturate(1.3) brightness(.86); } }

/* the figure: sharp to the right of the bottle … */
.btf-fig { position: absolute; left: 22px; top: 92px; height: 104px; font-size: 104px; font-weight: 700; letter-spacing: -.05em; line-height: 104px; white-space: nowrap; color: color-mix(in srgb, var(--btf-tone), #fff 4%); text-shadow: 0 0 46px color-mix(in srgb, var(--btf-tone), transparent 40%); font-variant-numeric: tabular-nums; pointer-events: none; clip-path: inset(-30px -60px -30px 104px); }
/* … and again inside the glass: shifted, wider, soft */
.btf-fig-in { left: -4px; top: 56px; clip-path: none; color: color-mix(in srgb, var(--btf-tone), #9cc4ff 30%); filter: blur(2.2px); transform: translateX(-10px) scaleX(1.07); transform-origin: 0 50%; text-shadow: none; opacity: .96; }

.btf-bottle { position: absolute; left: 26px; top: 14px; width: 100px; height: 236px; pointer-events: none; }
.btf-cap { position: absolute; left: 14px; top: 0; width: 36px; height: 18px; border-radius: 3px 3px 1px 1px; background: repeating-linear-gradient(90deg, #2a2a2e 0 2px, #121214 2px 4px); box-shadow: inset 0 1px 0 rgba(255,255,255,.16); }
.btf-neck { position: absolute; left: 19px; top: 18px; width: 26px; height: 4px; background: #1c1c20; }
.btf-body { position: absolute; left: 0; top: 22px; width: 100px; height: ${BODY}px; border-radius: 7px 7px 6px 6px; overflow: hidden; background: linear-gradient(180deg, rgba(64,64,70,.5) 0, rgba(32,32,38,.42) 22%, rgba(20,22,32,.5) 100%); isolation: isolate; }
.btf-water { position: absolute; left: 0; right: 0; bottom: 0; background: linear-gradient(180deg, color-mix(in srgb, var(--btf-tone), #a8ccff 40%), var(--btf-tone)); opacity: .52; transition: height 1.25s cubic-bezier(.3,1.15,.4,1); }
:where(.btf-root) svg { display: block; max-width: none; }
.btf-water svg { position: absolute; left: 0; top: -8px; width: 224px; height: 12px; fill: color-mix(in srgb, var(--btf-tone), #a8ccff 40%); animation: btf-wave 5.5s linear infinite; }
.btf-water svg:nth-child(2) { top: -6px; opacity: .6; animation-duration: 8s; animation-direction: reverse; }
@keyframes btf-wave { to { transform: translate3d(-112px, 0, 0); } }
.btf-water[data-pour]::after { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 46px; background: linear-gradient(180deg, rgba(220,238,255,.9), transparent); animation: btf-flash 1.2s ease-out both; }
@keyframes btf-flash { from { opacity: 1; } to { opacity: 0; } }
.btf-glass { position: absolute; inset: 0; border-radius: inherit; box-shadow: inset 1.5px 0 0 rgba(255,255,255,.36), inset -1.5px 0 0 rgba(255,255,255,.28), inset 0 1px 0 rgba(255,255,255,.22), inset 0 -1px 0 rgba(170,205,255,.4), inset 9px 0 12px -8px rgba(255,255,255,.22), inset -8px 0 12px -8px rgba(255,255,255,.14); background: linear-gradient(90deg, rgba(255,255,255,.08) 0, transparent 10%, transparent 76%, rgba(255,255,255,.07) 85%, transparent 93%); }

.btf-side { position: absolute; right: 24px; top: 22px; text-align: right; }
.btf-side b { display: block; font-size: 34px; font-weight: 500; letter-spacing: -.03em; line-height: 1; color: #45f0ae; font-variant-numeric: tabular-nums; }
.btf-side span { display: block; margin-top: 6px; font-size: 13.5px; font-weight: 500; color: rgba(255,255,255,.86); }
.btf-unit { position: absolute; right: 24px; top: 196px; font-size: 28px; font-weight: 600; letter-spacing: -.03em; line-height: 1; color: color-mix(in srgb, var(--btf-tone), #fff 8%); }
.btf-add { position: absolute; left: 148px; bottom: 22px; height: 46px; margin: 0; padding: 0 24px; border: 0; border-radius: 23px; background: #fff; color: #0b0d14; font: inherit; letter-spacing: normal; text-transform: none; line-height: 1.2; font-size: 15px; font-weight: 600; cursor: pointer; -webkit-tap-highlight-color: transparent; box-shadow: 0 12px 28px -10px color-mix(in srgb, var(--btf-tone), transparent 10%), inset 0 -2px 0 rgba(0,0,0,.06); transition: transform .2s cubic-bezier(.3,1.5,.5,1); font-variant-numeric: tabular-nums; }
.btf-add:active { transform: scale(.94); }
.btf-add:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
@media (prefers-reduced-motion: reduce) {
  .btf-root *, .btf-root *::before, .btf-root *::after { transition: none !important; animation: none !important; }
}
`;
