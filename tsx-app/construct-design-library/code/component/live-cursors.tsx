"use client";
// Construct Design · live-cursors. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=live-cursors

/**
 * LIVE CURSORS
 *
 * A shared canvas with other people on it. Two teammates' cursors (a
 * coloured arrow and a name tag with their initial) move over a small
 * workflow the way people really do: a glide, a pause on something, a
 * glide on. Where one stops, the node takes their colour, as if they had
 * selected it. Every so often one of them types, and their tag opens into
 * a chat bubble: "nice flow!". Bring your own pointer in and it gets a tag
 * too ("You"); click anywhere to ping the spot for the others.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <LiveCursors />
 *   <LiveCursors title="Q3 launch plan" you="Sam" people={[{ name: "Ines", color: "#e5566b" }, { name: "Theo", color: "#3f7cf0" }]} />
 *
 * Props
 *   title     the card's name                                  "Onboarding flow"
 *   people    the two others: { name, color }[]               Maya (blue), Jonas (green)
 *   message   what the second one says                         "nice flow!"
 *   you       the tag on your own pointer                      "You"
 *   color     your colour (tag and ping)                       "#f2994a"
 *   autoplay  the others move and talk by themselves           true
 *   sound     a soft blip when you ping                        true
 *
 * Keyboard: Tab to the canvas, Enter or Space pings its centre.
 * Self-play: the others keep moving; a ping of yours makes one of them come
 * over. It pauses off screen and in a hidden tab.
 * Reduced motion: the cursors hold still in place (one with its bubble
 * open); pings still show, without the ripple.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as RPointerEvent } from "react";

type Person = { name: string; color: string };
type Props = {
  title?: string;
  people?: Person[];
  message?: string;
  you?: string;
  color?: string;
  autoplay?: boolean;
  sound?: boolean;
};

/* ------------------------------------------------------------------ sound
   A tiny two-note blip, made in the browser. Silent when `sound` is false,
   under <html data-cd-mute="1">, and until the visitor has touched the page. */
function useBlip(on: boolean) {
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
      ([[990, 0], [1480, 0.05]] as const).forEach(([f, at]) => {
        const t = a.currentTime + at;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.035, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
        amp.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.value = f;
        o.connect(amp);
        o.start(t);
        o.stop(t + 0.06);
      });
    } catch {
      /* sound is a nicety */
    }
  }, [on]);
}

/* the little flow on the canvas (canvas px: 340 × 188) */
const NODES = [
  { x: 22, y: 18, dot: "#6e6ae8", bar: 52 },
  { x: 22, y: 120, dot: "#f29a3e", bar: 44 },
  { x: 206, y: 46, dot: "#18161a", bar: 48 },
  { x: 206, y: 128, dot: "#18161a", bar: 56 },
];
const NW = 112, NH = 40;
/* where each teammate goes: [x, y, node they stop on or -1] */
const PATHS: [number, number, number][][] = [
  [[118, 44, 0], [62, 98, -1], [112, 146, 1], [176, 34, -1], [292, 74, 2], [150, 160, -1]],
  [[296, 156, 3], [252, 104, -1], [286, 70, 2], [216, 172, -1], [96, 52, 0], [304, 36, -1], [300, 150, 3]],
];
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const r2 = (n: number) => Math.round(n * 100) / 100;

export default function LiveCursors({
  title = "Onboarding flow",
  people = [{ name: "Maya", color: "#3f7cf0" }, { name: "Jonas", color: "#22a462" }],
  message = "nice flow!",
  you = "You",
  color = "#f2994a",
  autoplay = true,
  sound = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const cur = useRef<(HTMLDivElement | null)[]>([]);
  const mine = useRef<HTMLDivElement>(null);
  const blip = useBlip(sound);
  const [held, setHeld] = useState<number[]>([-1, -1]);
  const [talk, setTalk] = useState<"off" | "typing" | "said">("said");
  const [pings, setPings] = useState<{ id: number; x: number; y: number }[]>([]);
  const live = useRef({ autoplay, call: null as null | { x: number; y: number } });
  live.current.autoplay = autoplay;
  const a = people[0] ?? { name: "Maya", color: "#3f7cf0" };
  const b = people[1] ?? { name: "Jonas", color: "#22a462" };

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true, raf = 0, prev = 0, alive = true;
    // each cursor: from, to, travel time, pause, clock
    const cs = PATHS.map((path, k) => ({ path, i: 0, from: path[path.length - 1], to: path[0], t: k ? 900 : 0, go: 1300, wait: 1600 + k * 500, moving: false }));
    const put = (k: number, x: number, y: number) => {
      const c = cur.current[k];
      if (!c) return;
      c.style.transform = `translate(${r2(x)}px, ${r2(y)}px)`;
      c.dataset.flip = x > 226 ? "1" : "0"; // keep the tag inside the canvas
    };
    cs.forEach((c, k) => put(k, c.to[0], c.to[1]));
    let laps = 0;
    const hold = (k: number, n: number) => setHeld((h) => (h[k] === n ? h : k ? [h[0], n] : [n, h[1]]));
    const frame = (dt: number) => {
      cs.forEach((c, k) => {
        c.t += dt;
        if (!c.moving) {
          if (c.t >= c.wait) {
            // next stop: a call from a ping first (the first teammate comes over), else the path
            const call = k === 0 ? live.current.call : null;
            c.from = [c.to[0], c.to[1], -1];
            if (call) { c.to = [call.x - 6, call.y - 4, -1]; live.current.call = null; }
            else { c.i = (c.i + 1) % c.path.length; c.to = c.path[c.i]; }
            const d = Math.hypot(c.to[0] - c.from[0], c.to[1] - c.from[1]);
            c.go = 600 + d * 4.2;
            c.t = 0; c.moving = true;
            hold(k, -1);
            if (k === 1) {
              laps++;
              if (laps % 3 === 0) setTalk("off");
            }
          }
        } else {
          const p = Math.min(1, c.t / c.go), q = ease(p);
          // a slight arc, the way a hand moves a mouse
          const bow = Math.sin(p * Math.PI) * 10 * (k ? -1 : 1);
          const dx = c.to[0] - c.from[0], dy = c.to[1] - c.from[1], len = Math.hypot(dx, dy) || 1;
          put(k, c.from[0] + dx * q + (-dy / len) * bow, c.from[1] + dy * q + (dx / len) * bow);
          if (p >= 1) {
            c.moving = false; c.t = 0; c.wait = 1300 + ((c.i * 7 + k * 3) % 5) * 260;
            hold(k, c.to[2]);
            if (k === 1 && laps % 3 === 1) {
              setTalk("typing");
              window.setTimeout(() => { if (alive) setTalk("said"); }, 900);
            }
          }
        }
      });
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      if (live.current.autoplay) frame(dt);
      if (seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
      else prev = 0;
    };
    const kick = () => {
      el.dataset.off = seen && !document.hidden ? "0" : "1";
      if (!raf && seen && !document.hidden && !reduced.matches) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick(); });
    io.observe(el);
    document.addEventListener("visibilitychange", kick);
    reduced.addEventListener?.("change", kick);
    kick();
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
    };
  }, []);

  const local = (e: { clientX: number; clientY: number }) => {
    const r = canvas.current?.getBoundingClientRect();
    if (!r) return { x: 170, y: 94 };
    return { x: r2(((e.clientX - r.left) / r.width) * 340), y: r2(((e.clientY - r.top) / r.height) * 188) };
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const m = mine.current;
    if (!m || e.pointerType === "touch") return;
    const p = local(e);
    m.style.transform = `translate(${p.x}px, ${p.y}px)`;
    m.dataset.on = "1";
    m.dataset.flip = p.x > 270 ? "1" : "0";
  };
  const leave = () => { if (mine.current) mine.current.dataset.on = "0"; };
  const ping = (x: number, y: number) => {
    const id = Math.round(performance.now());
    setPings((ps) => [...ps.slice(-3), { id, x, y }]);
    window.setTimeout(() => setPings((ps) => ps.filter((q) => q.id !== id)), 1100);
    live.current.call = { x, y };
    blip();
  };

  return (
    <div ref={root} className="tlc-root" style={{ "--me": color, "--a": a.color, "--b": b.color } as CSSProperties}>
      <style>{css}</style>
      <div className="tlc-head">
        <b>{title}</b>
        <span className="tlc-here">3 here</span>
        <span className="tlc-avs" aria-hidden>
          <i style={{ background: a.color }}>{a.name[0]}</i>
          <i style={{ background: b.color }}>{b.name[0]}</i>
          <i style={{ background: color }}>{you[0]}</i>
        </span>
      </div>
      <div
        ref={canvas}
        className="tlc-canvas"
        tabIndex={0}
        role="button"
        aria-label={`Shared canvas with ${a.name} and ${b.name}. Press Enter to ping the centre.`}
        onPointerMove={move}
        onPointerLeave={leave}
        onPointerDown={(e) => { const p = local(e); ping(p.x, p.y); }}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ping(170, 94); } }}
      >
        <svg className="tlc-lines" viewBox="0 0 340 188" aria-hidden>
          <path d="M78 58 V120 M78 89 H150 Q160 89 160 79 V76 Q160 66 170 66 H206 M160 89 V138 Q160 148 170 148 H206" />
        </svg>
        {NODES.map((n, i) => (
          <span
            key={i}
            className={`tlc-node${held[0] === i ? " tlc-by-a" : ""}${held[1] === i ? " tlc-by-b" : ""}`}
            style={{ left: n.x, top: n.y, width: NW, height: NH }}
            aria-hidden
          >
            <i style={{ background: n.dot }} />
            <em style={{ width: n.bar }} />
          </span>
        ))}
        {pings.map((p) => (
          <span key={p.id} className="tlc-ping" style={{ left: p.x, top: p.y }} aria-hidden />
        ))}
        <div ref={(d) => { cur.current[0] = d; }} className="tlc-cur tlc-ca" style={{ transform: "translate(118px, 44px)" }} aria-hidden>
          <svg viewBox="0 0 16 16"><path d="M2.5 1.8l10 5.6-4.4 1.1-2 4.3z" /></svg>
          <span className="tlc-tag"><i>{a.name[0]}</i>{a.name}</span>
        </div>
        <div ref={(d) => { cur.current[1] = d; }} className="tlc-cur tlc-cb" data-flip="1" style={{ transform: "translate(296px, 156px)" }} aria-hidden>
          <svg viewBox="0 0 16 16"><path d="M2.5 1.8l10 5.6-4.4 1.1-2 4.3z" /></svg>
          <span className={`tlc-tag tlc-talk-${talk}`}>
            <i>{b.name[0]}</i>
            <span className="tlc-say">{talk === "typing" ? <span className="tlc-dots"><b /><b /><b /></span> : talk === "said" ? message : b.name}</span>
          </span>
        </div>
        <div ref={mine} className="tlc-mine" data-on="0" aria-hidden>
          <span className="tlc-tag"><i>{you[0]}</i>{you}</span>
        </div>
      </div>
    </div>
  );
}

const css = `
.tlc-root { --me: #f2994a; --a: #3f7cf0; --b: #22a462; position: relative; width: 360px; flex: none; padding: 0 10px 10px; border-radius: 16px; background: #fff; color: #18161a; font-family: inherit; text-align: left;
  box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.04), 0 20px 44px -26px rgba(0,0,0,.3); -webkit-font-smoothing: antialiased; }
.tlc-root *, .tlc-root *::before, .tlc-root *::after { box-sizing: border-box; }
.tlc-root[data-off="1"] * { animation-play-state: paused !important; }
.tlc-head { display: flex; align-items: center; gap: 8px; height: 50px; padding: 0 4px 0 6px; font-size: 14px; white-space: nowrap; }
.tlc-head b { font-weight: 600; letter-spacing: -.015em; }
.tlc-here { margin-left: auto; font-size: 11px; color: #8d8a90; }
.tlc-avs { display: inline-flex; padding-left: 6px; }
.tlc-avs i { width: 24px; height: 24px; margin-left: -7px; border-radius: 50%; display: grid; place-items: center; color: #fff; font-size: 10.5px; font-weight: 600; font-style: normal; box-shadow: 0 0 0 2px #fff; }

.tlc-canvas { position: relative; width: 340px; height: 188px; border-radius: 10px; overflow: hidden; cursor: default; outline: none; touch-action: manipulation;
  background-color: #f6f5f4; background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,.08) 1px, transparent 1.2px); background-size: 14px 14px; box-shadow: inset 0 0 0 1px rgba(0,0,0,.05); }
.tlc-canvas:focus-visible { box-shadow: inset 0 0 0 1px rgba(0,0,0,.05), 0 0 0 2px #18161a; }
.tlc-lines { position: absolute; inset: 0; width: 100%; height: 100%; }
.tlc-lines path { fill: none; stroke: #d3cfcf; stroke-width: 1.3; }
.tlc-node { position: absolute; display: flex; align-items: center; gap: 9px; padding: 0 12px; border-radius: 9px; background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 3px rgba(0,0,0,.05); transition: box-shadow .28s ease, transform .3s cubic-bezier(.3,1.4,.5,1); }
.tlc-node i { width: 11px; height: 11px; border-radius: 50%; flex: none; }
.tlc-node em { height: 7px; border-radius: 4px; background: #e6e4e3; }
.tlc-by-a { box-shadow: 0 0 0 1.5px var(--a), 0 6px 16px -8px var(--a); transform: translateY(-1px); }
.tlc-by-b { box-shadow: 0 0 0 1.5px var(--b), 0 6px 16px -8px var(--b); transform: translateY(-1px); }

.tlc-cur, .tlc-mine { position: absolute; left: 0; top: 0; z-index: 2; pointer-events: none; will-change: transform; }
.tlc-cur svg { display: block; width: 17px; height: 17px; stroke: #fff; stroke-width: 1.2; stroke-linejoin: round; filter: drop-shadow(0 1px 2px rgba(0,0,0,.25)); }
.tlc-ca svg { fill: var(--a); } .tlc-cb svg { fill: var(--b); }
.tlc-tag { position: absolute; left: 12px; top: 15px; display: inline-flex; align-items: center; gap: 5px; height: 22px; padding: 0 9px 0 3px; border-radius: 999px; color: #fff;
  font-size: 11px; font-weight: 500; white-space: nowrap; box-shadow: 0 0 0 1.5px #fff, 0 4px 10px -4px rgba(0,0,0,.35); transition: background .25s; }
.tlc-tag > i { width: 16px; height: 16px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.28); font-size: 9px; font-weight: 600; font-style: normal; }
.tlc-ca .tlc-tag { background: var(--a); }
.tlc-cb .tlc-tag { background: var(--b); }
.tlc-cb .tlc-talk-said, .tlc-cb .tlc-talk-typing { background: #18161a; }
.tlc-cb .tlc-talk-said > i, .tlc-cb .tlc-talk-typing > i { background: var(--b); }
.tlc-say { display: inline-block; animation: tlc-say .34s cubic-bezier(.3,1.4,.5,1); }
@keyframes tlc-say { from { opacity: 0; transform: translateX(-4px) scale(.9); } }
.tlc-dots { display: inline-flex; gap: 3px; padding: 0 2px; }
.tlc-dots b { width: 4px; height: 4px; border-radius: 50%; background: #fff; animation: tlc-dot .9s ease-in-out infinite; }
.tlc-dots b:nth-child(2) { animation-delay: .15s; } .tlc-dots b:nth-child(3) { animation-delay: .3s; }
@keyframes tlc-dot { 0%, 60%, 100% { opacity: .35; transform: none; } 30% { opacity: 1; transform: translateY(-2px); } }
.tlc-mine { opacity: 0; transition: opacity .2s; }
.tlc-root [data-flip="1"] .tlc-tag { left: auto; right: -2px; }
.tlc-mine[data-on="1"] { opacity: 1; }
.tlc-mine .tlc-tag { left: 10px; top: 16px; background: var(--me); }
.tlc-ping { position: absolute; z-index: 1; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%; border: 2px solid var(--me); pointer-events: none;
  animation: tlc-ping .9s cubic-bezier(.2,.8,.3,1) forwards; }
.tlc-ping::after { content: ""; position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: var(--me); }
@keyframes tlc-ping { from { transform: scale(.2); opacity: 1; } to { transform: scale(1); opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .tlc-ping { animation: none; opacity: .8; transform: scale(.5); }
  .tlc-say, .tlc-dots b { animation: none !important; }
  .tlc-node { transition: none; }
}
`;
