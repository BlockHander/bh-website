"use client";
// Construct Design · field-alert. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=field-alert

/**
 * FIELD ALERT
 *
 * A piece of farmland seen from straight above, under a white survey grid,
 * with four coloured sensors standing in its fields and one white alert
 * card. Point at a sensor (or Tab to it): it pings, and the card springs
 * over to it and rewrites itself for that field. "Plan the fix" turns into
 * "Added to today". Left alone, a line of light sweeps the fields and the
 * card follows whichever sensor it has just read. The photograph drifts a
 * few pixels under the grid, so the survey sits above the land.
 *
 * One file, React only. Paste it anywhere in a React 18+ project and give it
 * your own aerial picture.
 *
 *   <FieldAlert />
 *   <FieldAlert photo="/my-farm.webp" accent="#a9e4ff" onPlan={(zone) => queue(zone)} />
 *
 * Props
 *   photo      the land from above (about 4:3)                  "/design/components/field-alert/field.webp"
 *   zones      up to four: name, colour, x/y in percent, finding  built in
 *   accent     the highlight (the sweep, the done state)        "#e4f36a"
 *   pace       seconds for one sweep                            7
 *   onPlan     called with the zone's name when a fix is planned
 *   sound      a tick when you read a sensor, two notes when
 *              a fix is planned                                 true
 *   autoplay   the sweep runs by itself, silently, while
 *              nobody is on it; set false in your app           true
 *
 * Keyboard: Tab to a sensor to read it; the arrow keys step to the next one;
 * Tab again reaches the button.
 * Reduced motion: no sweep and no drift; pointing and pressing still work,
 * without travel.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

export type AlertZone = { name: string; color: string; x: number; y: number; finding: string };

type Props = {
  photo?: string;
  zones?: AlertZone[];
  accent?: string;
  pace?: number;
  onPlan?: (zone: string) => void;
  sound?: boolean;
  autoplay?: boolean;
};

const ZONES: AlertZone[] = [
  { name: "Long Acre", color: "#3ecbf0", x: 20, y: 76, finding: "Nitrogen is running low in the north half." },
  { name: "Heron Strip", color: "#ea6cf2", x: 34, y: 11, finding: "Rust on about 3% of leaves, still early." },
  { name: "Quarry Piece", color: "#f2885c", x: 66, y: 11, finding: "Ground is tight by the gate after the trailers." },
  { name: "Top Sixteen", color: "#f5c13d", x: 83, y: 76, finding: "Even growth. Ready to cut in four days." },
];

/* ------------------------------------------------------------------ sound
   A tiny synthesized tick or note, made in the browser. Silent when `sound`
   is false, when the page sets <html data-cd-mute="1">, and until the visitor
   has touched the page. To make the block silent for good, delete this hook. */
type Blip = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; at?: number };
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
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.035, 0.16);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.type = b.type ?? "sine";
        o.frequency.setValueAtTime(b.f, t);
        if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
        o.connect(amp);
        o.start(t);
        o.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

/* Where the card stands for a sensor: under one in the top half, over one in
   the bottom half, and never past the edges. */
const place = (z: AlertZone): CSSProperties =>
  ({
    "--fla-l": `clamp(18px, calc(${z.x}% - 99px), calc(100% - 216px))`,
    "--fla-t": z.y < 42 ? `calc(${z.y}% + 20px)` : `calc(${z.y}% - 160px)`,
  }) as CSSProperties;

export default function FieldAlert({
  photo = "/design/components/field-alert/field.webp",
  zones = ZONES,
  accent = "#e4f36a",
  pace = 7,
  onPlan,
  sound = true,
  autoplay = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [active, setActive] = useState(0);
  const [pings, setPings] = useState<number[]>(() => zones.map(() => 0));
  const [done, setDone] = useState(false);
  const live = useRef({ hover: false, hold: 0, pace, autoplay });
  live.current.pace = pace;
  live.current.autoplay = autoplay;
  const doneT = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (doneT.current && clearTimeout(doneT.current)), []);

  /* Read a zone: the sensor pings and the card goes to it. */
  const read = useCallback((i: number) => {
    setActive((was) => {
      if (was !== i) setDone(false);
      return i;
    });
    setPings((p) => p.map((n, j) => (j === i ? n + 1 : n)));
  }, []);
  const readRef = useRef(read);
  readRef.current = read;

  /* A visitor reads one: the sweep waits six seconds after a press or a key. */
  const pick = (i: number, hold = 6000) => {
    live.current.hold = performance.now() + hold;
    if (i !== active) blip({ f: 1700, to: 1150, d: 0.03, g: 0.028, type: "triangle" });
    read(i);
  };

  const plan = (byHand: boolean) => {
    if (done) return;
    setDone(true);
    if (byHand) {
      live.current.hold = performance.now() + 6000;
      blip({ f: 660, d: 0.07, g: 0.035 });
      blip({ f: 990, d: 0.09, g: 0.035, at: 0.07 });
      onPlan?.(zones[active]?.name ?? "");
    }
    if (doneT.current) clearTimeout(doneT.current);
    // Demo: the button comes back after a moment, so the next visitor can press it. Remove in a real page.
    doneT.current = setTimeout(() => setDone(false), 1900);
  };
  const planRef = useRef(plan);
  planRef.current = plan;

  /* The sweep and the drift, one loop. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) {
      el.dataset.still = "true";
      return;
    }
    let visible = true;
    let raf = 0;
    let last = performance.now();
    let p = 0.08;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;
    let over = false;
    let autoT: ReturnType<typeof setTimeout> | null = null;
    const io = new IntersectionObserver(([x]) => {
      visible = x.isIntersecting;
    });
    io.observe(el);
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      over = true;
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const leave = () => {
      over = false;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!visible || document.hidden) return;
      // the photograph drifts under the grid: slowly by itself, a little more under the pointer
      const gx = over ? -tx * 5 : Math.sin(t * 0.00031) * 3.5;
      const gy = over ? -ty * 4 : Math.cos(t * 0.00023) * 2.8;
      px += (gx - px) * Math.min(1, dt * 3);
      py += (gy - py) * Math.min(1, dt * 3);
      el.style.setProperty("--fla-px", `${px.toFixed(2)}px`);
      el.style.setProperty("--fla-py", `${py.toFixed(2)}px`);
      const L = live.current;
      const waiting = !L.autoplay || L.hover || t < L.hold;
      el.dataset.wait = waiting ? "true" : "false";
      if (waiting) return;
      const before = p;
      p += dt / Math.max(3, L.pace);
      if (p > 1.12) {
        p = -0.08;
        el.style.setProperty("--fla-p", "0");
        el.style.setProperty("--fla-po", "0");
        return;
      }
      el.style.setProperty("--fla-p", Math.max(0, Math.min(1, p)).toFixed(4));
      el.style.setProperty("--fla-po", (p < 0 || p > 1 ? 0 : Math.min(1, p / 0.06, (1 - p) / 0.06)).toFixed(3));
      for (let i = 0; i < zones.length; i++) {
        const at = zones[i].x / 100;
        if (before < at && p >= at) {
          readRef.current(i);
          // once a sweep, it plans a fix by itself (silently), to show the button's done state
          if (i === 2) {
            if (autoT) clearTimeout(autoT);
            autoT = setTimeout(() => {
              if (!live.current.hover && performance.now() >= live.current.hold) planRef.current(false);
            }, 700);
          }
        }
      }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      if (autoT) clearTimeout(autoT);
    };
  }, [zones]);

  const onDotKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const n = (i + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : zones.length - 1)) % zones.length;
    e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(".fla-dot")[n]?.focus();
  };

  const z = zones[Math.min(active, zones.length - 1)] ?? ZONES[0];
  return (
    <div ref={root} className="fla-root" style={{ "--fla-accent": accent } as CSSProperties} data-wait="false">
      <style>{css}</style>
      <div className="fla-land" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" draggable={false} />
      </div>
      <div className="fla-grid" aria-hidden />
      <div className="fla-scan" aria-hidden><i /></div>
      <div className="fla-pins">
        {zones.map((d, i) => (
          <button
            key={d.name}
            type="button"
            className="fla-dot"
            data-on={i === active}
            aria-label={`${d.name}: ${d.finding}`}
            aria-pressed={i === active}
            style={{ "--x": d.x, "--y": d.y, "--c": d.color } as CSSProperties}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              live.current.hover = true;
              pick(i, 1500);
            }}
            onPointerLeave={() => {
              live.current.hover = false;
              live.current.hold = Math.max(live.current.hold, performance.now() + 1500);
            }}
            onFocus={() => pick(i)}
            onClick={() => pick(i)}
            onKeyDown={(e) => onDotKey(e, i)}
          >
            <i key={pings[i]} className={pings[i] ? "fla-ping" : undefined} />
            <b />
          </button>
        ))}
        <div className="fla-alert" style={place(z)} data-done={done} aria-live="polite">
          <div className="fla-alert-in" key={active}>
            <p className="fla-alert-k">
              <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden><rect x="0" y="0" width="5" height="5" rx="1" fill="currentColor" /><rect x="7" y="0" width="5" height="5" rx="1" fill="currentColor" /><rect x="0" y="7" width="5" height="5" rx="1" fill="currentColor" /><rect x="7" y="7" width="5" height="5" rx="1" fill="currentColor" /></svg>
              Field alert
              <em>Read 06:4{active}</em>
            </p>
            <p className="fla-alert-t"><i style={{ background: z.color }} />{z.name}</p>
            <p className="fla-alert-f">{z.finding}</p>
          </div>
          <button type="button" className="fla-plan" onClick={() => plan(true)} aria-label={done ? "Added to today" : `Plan the fix for ${z.name}`}>
            <span className="fla-plan-a">Plan the fix</span>
            <span className="fla-plan-b">
              <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3 8.5l3.2 3.2L13 5" /></svg>
              Added to today
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

const css = `
.fla-root {
  --fla-accent: #e4f36a; --fla-olive: #2f3a1c; --fla-spring: cubic-bezier(.3,1.36,.46,1);
  --fla-px: 0px; --fla-py: 0px; --fla-p: 0; --fla-po: 0;
  position: relative; width: 380px; height: 280px; max-width: 100%; border-radius: 26px; overflow: hidden; clip-path: inset(0 round 26px);
  background: #3f5a25; color: #171b10; font-family: inherit; text-align: left; -webkit-font-smoothing: antialiased;
  box-shadow: 0 1px 2px rgba(15,25,5,.16);
}
.fla-root *, .fla-root *::before, .fla-root *::after { box-sizing: border-box; }
.fla-root p { margin: 0; }
.fla-land, .fla-pins { position: absolute; inset: -8px; transform: translate3d(var(--fla-px), var(--fla-py), 0); }
.fla-land img { width: 100%; height: 100%; object-fit: cover; display: block; user-select: none; }
.fla-land::after { content: ""; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(10,20,5,.10), rgba(10,20,5,0) 30%, rgba(10,20,5,.12)); }
.fla-pins { pointer-events: none; }
.fla-grid {
  position: absolute; inset: 0; pointer-events: none;
  background-image:
    linear-gradient(to right, rgba(255,255,255,.26) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255,255,255,.26) 1px, transparent 1px);
  background-size: 78px 78px; background-position: 20px 16px;
}
/* the line of light, and the strip it has just read behind it */
.fla-scan { position: absolute; top: 0; bottom: 0; width: 0; pointer-events: none; left: calc(100% * var(--fla-p)); opacity: var(--fla-po); transition: opacity .5s; }
.fla-root[data-wait="true"] .fla-scan { opacity: calc(var(--fla-po) * .45); }
.fla-scan::before {
  content: ""; position: absolute; top: 0; bottom: 0; right: 0; width: 130px;
  background: linear-gradient(to left, color-mix(in srgb, var(--fla-accent) 46%, transparent), color-mix(in srgb, var(--fla-accent) 14%, transparent) 40%, transparent);
}
.fla-scan::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: -28px; width: 56px;
  background: radial-gradient(closest-side, rgba(255,255,235,.55), transparent); mix-blend-mode: screen;
}
.fla-scan i { position: absolute; top: 0; bottom: 0; left: -1.5px; width: 3px; background: #fdffe8; box-shadow: 0 0 12px 2px #fff, 0 0 26px 6px color-mix(in srgb, var(--fla-accent) 90%, transparent), 0 0 70px 14px color-mix(in srgb, var(--fla-accent) 50%, transparent); }

/* a sensor */
.fla-dot {
  position: absolute; left: calc(var(--x) * 1%); top: calc(var(--y) * 1%); width: 36px; height: 36px; margin: -18px 0 0 -18px; padding: 0; border: 0; background: none;
  border-radius: 50%; pointer-events: auto; display: grid; place-items: center; cursor: pointer;
}
.fla-dot:focus-visible { outline: 2px solid #fff; outline-offset: -4px; }
.fla-dot b {
  width: 16px; height: 16px; border-radius: 50%; background: var(--c);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--c) 30%, transparent), 0 0 18px 4px color-mix(in srgb, var(--c) 55%, transparent), inset 0 1px 1px rgba(255,255,255,.55);
  transition: scale .45s var(--fla-spring), box-shadow .3s;
}
.fla-dot[data-on="true"] b { scale: 1.3; box-shadow: 0 0 0 2.5px #fff, 0 0 0 8px color-mix(in srgb, var(--c) 38%, transparent), 0 0 26px 8px color-mix(in srgb, var(--c) 70%, transparent); }
.fla-dot i { position: absolute; inset: 9px; border-radius: 50%; border: 1.5px solid var(--c); opacity: 0; pointer-events: none; }
.fla-dot i.fla-ping { animation: fla-ping 1.1s cubic-bezier(.2,.7,.3,1) both; }
@keyframes fla-ping { 0% { opacity: .95; scale: 1; } 100% { opacity: 0; scale: 4.6; } }

/* the alert */
.fla-alert {
  position: absolute; left: var(--fla-l); top: var(--fla-t); width: 198px; padding: 11px; border-radius: 14px; background: #fff; pointer-events: auto;
  box-shadow: 0 1px 1px rgba(15,25,5,.10), 0 14px 34px -10px rgba(15,25,5,.45), 0 0 0 1px rgba(15,25,5,.04);
  transition: left .72s var(--fla-spring), top .72s var(--fla-spring);
}
.fla-alert-in > * { animation: fla-in .42s cubic-bezier(.2,.8,.2,1) both; }
.fla-alert-in > *:nth-child(2) { animation-delay: .05s; }
.fla-alert-in > *:nth-child(3) { animation-delay: .09s; }
@keyframes fla-in { from { opacity: 0; translate: 0 6px; } to { opacity: 1; translate: 0 0; } }
.fla-alert-k { display: flex; align-items: center; gap: 6px; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 10px; letter-spacing: .09em; text-transform: uppercase; color: #2c3312; }
.fla-alert-k em { margin-left: auto; font-style: normal; letter-spacing: 0; text-transform: none; font-size: 10px; color: #6b6f5e; padding: 2px 6px; border-radius: 5px; background: #f1f2ea; }
.fla-root .fla-alert-t { margin-top: 7px; display: flex; align-items: center; gap: 8px; font-size: 15px; font-weight: 500; letter-spacing: -.02em; }
.fla-alert-t i { width: 9px; height: 9px; border-radius: 3px; flex: none; }
.fla-root .fla-alert-f { margin-top: 4px; font-size: 12px; line-height: 1.35; color: #5b5f4f; min-height: 32px; }
.fla-plan {
  margin-top: 9px; width: 100%; height: 32px; padding: 0; border: 0; border-radius: 9px; background: var(--fla-olive); color: #f4f6e6; cursor: pointer;
  font-family: ui-monospace, "SF Mono", Menlo, monospace; font-size: 11px; font-weight: 500; letter-spacing: .08em; text-transform: uppercase;
  display: inline-flex; align-items: center; justify-content: center; position: relative; overflow: hidden;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 1px 2px rgba(23,27,16,.25);
  transition: scale .18s cubic-bezier(.2,.8,.2,1), background .2s;
}
.fla-plan:hover { background: #3a4723; }
.fla-plan:active { scale: .97; }
.fla-plan:focus-visible { outline: 2px solid #171b10; outline-offset: 2px; }
.fla-plan span { display: inline-flex; align-items: center; gap: 7px; transition: translate .4s var(--fla-spring), opacity .25s; }
.fla-plan-b { position: absolute; inset: 0; justify-content: center; translate: 0 100%; opacity: 0; color: #2c3312; }
.fla-alert[data-done="true"] .fla-plan { background: var(--fla-accent); }
.fla-alert[data-done="true"] .fla-plan-a { translate: 0 -120%; opacity: 0; }
.fla-alert[data-done="true"] .fla-plan-b { translate: 0 0; opacity: 1; }

.fla-root[data-still="true"] .fla-scan { display: none; }
@media (prefers-reduced-motion: reduce) {
  .fla-alert-in > *, .fla-dot i.fla-ping { animation: none !important; }
  .fla-alert, .fla-dot b, .fla-plan span, .fla-plan { transition-duration: 1ms !important; }
  .fla-scan { display: none; }
}
`;
