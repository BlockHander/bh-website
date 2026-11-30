"use client";
// Construct Design · portrait-strip. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=portrait-strip

/**
 * PORTRAIT STRIP
 *
 * A row of portrait cards, edge to edge, with one slot in the middle that
 * stands taller than the rest: the card in it drops below the row and shows
 * the whole picture. Every few seconds the strip glides by itself, the next
 * card slides into the slot and lifts with a spring (it overshoots a hair and
 * settles), and the caption beside it rolls over to the new title.
 *
 * Drag it (it follows the hand and flicks on release), use the arrow keys, or
 * click a card to bring it to the slot. Pointing at a card raises it a little.
 * It loops forever: the cards wrap round out of sight.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <PortraitStrip />
 *   <PortraitStrip items={[{ title: "Salt Season", meta: "Sat May 08 · Lisbon", image: "/a.webp" }, …]} />
 *
 * Props
 *   items      the cards: title, meta (one short line), image (portrait 2:3),
 *              focus (where the face sits, 0 top … 1 bottom)        eight portraits
 *   interval   ms between the strip's own steps                    3500
 *   size       card size: "s" | "m" | "l"                          "m"
 *   autoplay   glides by itself while nobody is on it; set false
 *              in your app if you only want it to move on input    true
 *   sound      a tiny tick on every step you make                  true
 *   onChange   called with the index of the card in the slot
 *
 * Keyboard: Tab to the strip, ← → step, Home / End jump to the first / last.
 * Reduced motion: no self-play, no glide; a step swaps the slot at once.
 * Sound: silent until the visitor interacts, when `sound` is false, and when
 * <html data-cd-mute="1">. The AudioContext is created on the first sound.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as RKeyboardEvent,
  type PointerEvent as RPointerEvent,
} from "react";

export type StripItem = { title: string; meta: string; image: string; focus?: number };

type Props = {
  items?: StripItem[];
  interval?: number;
  size?: "s" | "m" | "l";
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (index: number) => void;
};

const P = "/design/components/portrait-strip/";
const ITEMS: StripItem[] = [
  { title: "Salt Season", meta: "Sat May 08 · Lisbon", image: P + "p1.webp", focus: 0.3 },
  { title: "Cobalt Hours", meta: "Sat May 22 · Rotterdam", image: P + "p2.webp", focus: 0.27 },
  { title: "Low Sun", meta: "Sat Jun 05 · Marseille", image: P + "p3.webp", focus: 0.25 },
  { title: "Green Rooms", meta: "Sat Jun 19 · Glasgow", image: P + "p4.webp", focus: 0.24 },
  { title: "Grey Weather", meta: "Sat Jul 03 · Copenhagen", image: P + "p5.webp", focus: 0.38 },
  { title: "Late Velvet", meta: "Sat Jul 17 · Porto", image: P + "p6.webp", focus: 0.42 },
  { title: "Deep Water", meta: "Sat Jul 31 · Naples", image: P + "p7.webp", focus: 0.44 },
  { title: "Rose Hour", meta: "Sat Aug 14 · Seville", image: P + "p8.webp", focus: 0.42 },
];

/* Sound: a tiny synthesized tick. Silent when `sound` is false, when
   <html data-cd-mute="1">, and until the visitor has interacted. */
function useTick(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (f = 2600) => {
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
        const d = 0.04;
        const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
        const ch = buf.getChannelData(0);
        for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
        const src = a.createBufferSource();
        src.buffer = buf;
        const bp = a.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = f;
        bp.Q.value = 3;
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(0.03, t + 0.004);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(bp).connect(amp).connect(a.destination);
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* no sound is fine */
      }
    },
    [on],
  );
}

const r3 = (v: number) => Math.round(v * 1000) / 1000;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const wrapRel = (k: number, pos: number, n: number) => {
  let r = mod(k - pos, n);
  if (r >= n / 2) r -= n;
  return r;
};
const pad = (v: number) => String(v).padStart(2, "0");

function Roll({ text, old, turn, delay = 0 }: { text: string; old: string; turn: number; delay?: number }) {
  return (
    <span className="pts-roll">
      <span key={"i" + turn} className={turn ? "pts-rin" : undefined} style={{ animationDelay: `${delay}ms` }}>
        {text}
      </span>
      {turn > 0 && old !== text ? (
        <span key={"o" + turn} className="pts-rout" aria-hidden="true" style={{ animationDelay: `${delay}ms` }}>
          {old}
        </span>
      ) : null}
    </span>
  );
}

const css = `
.pts {
  container-type: inline-size; position: relative; width: 100%; max-width: 820px;
  font-family: inherit; color: #fff; -webkit-font-smoothing: antialiased;
}
.pts-s {
  --cw: 21cqi; --ch: calc(var(--cw) * .68); --gap: .9cqi;
  position: relative; height: calc(var(--ch) * 2.12);
}
.pts[data-size="s"] .pts-s { --cw: 17cqi; }
.pts[data-size="l"] .pts-s { --cw: 25cqi; }
.pts-strip {
  position: absolute; inset: 0; touch-action: pan-y; cursor: grab; outline: none;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent);
}
.pts-strip[data-drag] { cursor: grabbing; }
.pts-card {
  --rel: 0; --lift: 0; --hov: 0;
  appearance: none; border: 0; padding: 0; margin: 0; background: rgba(0,0,0,.3); cursor: inherit;
  position: absolute; top: 0; left: 50%; width: var(--cw); height: calc(var(--ch) * 2.12);
  border-radius: 3px; overflow: hidden; outline: none;
  transform: translate3d(calc(var(--rel) * (var(--cw) + var(--gap)) - 50%), calc(var(--hov) * -4px), 0);
  clip-path: inset(0 0 calc(var(--ch) * (1.12 - var(--lift))) 0 round 3px);
  will-change: transform, clip-path;
}
.pts-card img {
  position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; display: block;
  transform: translateY(calc((1 - min(var(--lift), 1)) * var(--fy) * -38%)) scale(calc(1.06 - min(var(--lift), 1) * .06));
  transform-origin: 50% 0; pointer-events: none; user-select: none; -webkit-user-drag: none;
  filter: brightness(calc(.9 + var(--hov) * .14));
}
.pts-strip:focus-visible .pts-card[data-c] { box-shadow: inset 0 0 0 2px #fff; }

/* the caption sits under the row, either side of the tall card */
.pts-cap {
  position: absolute; top: calc(var(--ch) + 10px); left: calc(50% + var(--cw) / 2 + 12px); right: 4px;
  display: grid; gap: 7px; pointer-events: none;
}
.pts-count {
  position: absolute; top: calc(var(--ch) + 10px); right: calc(50% + var(--cw) / 2 + 12px);
  font: 400 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .05em; color: rgba(255,255,255,.7);
  font-variant-numeric: tabular-nums; pointer-events: none; display: flex; gap: 8px; align-items: center;
}
.pts-count i { display: block; width: 18px; height: 1px; background: rgba(255,255,255,.4); }
.pts-t { font-weight: 500; font-size: 15px; line-height: 1.05; letter-spacing: -.025em; }
.pts-m { font: 400 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; letter-spacing: .05em; text-transform: uppercase; color: rgba(255,255,255,.72); }
.pts-roll { position: relative; display: block; clip-path: inset(0 -40em 0 -40em); padding-bottom: .12em; margin-bottom: -.12em; }
.pts-roll > span { display: inline-block; white-space: nowrap; }
.pts-rin { animation: pts-in .7s cubic-bezier(.7,0,.16,1) both; }
.pts-roll > .pts-rout { position: absolute; left: 0; top: 0; animation: pts-out .7s cubic-bezier(.7,0,.16,1) both; }
.pts-count .pts-roll { display: inline-block; }
@keyframes pts-in { from { transform: translateY(125%); } to { transform: translateY(0); } }
@keyframes pts-out { from { transform: translateY(0); } to { transform: translateY(-125%); visibility: hidden; } }
.pts-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .pts-rin { animation: none; }
  .pts-roll > .pts-rout { display: none; }
}
`;

export default function PortraitStrip({ items = ITEMS, interval = 3500, size = "m", autoplay = true, sound = true, onChange }: Props) {
  const list = items.length ? items : ITEMS;
  const n = list.length;
  const tick = useTick(sound);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [turn, setTurn] = useState(0);
  const [drag, setDrag] = useState(false);
  const [say, setSay] = useState("");

  const sim = useRef({ pos: 0, vel: 0, target: 0, lifts: [] as number[], lv: [] as number[], hov: -1, hv: [] as number[] });
  const dragRef = useRef<{ id: number; x0: number; p0: number; lx: number; lt: number; v: number; moved: boolean; sc: number } | null>(null);
  const suppressClick = useRef(false);
  const lastTouch = useRef(-1e9);
  const visible = useRef(true);
  const reduced = useRef(false);
  const raf = useRef(0);
  const activeRef = useRef(0);
  const pitch = useRef(100);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const paint = useCallback(() => {
    const s = sim.current;
    for (let k = 0; k < n; k++) {
      const el = cardRefs.current[k];
      if (!el) continue;
      el.style.setProperty("--rel", String(r3(wrapRel(k, s.pos, n))));
      el.style.setProperty("--lift", String(r3(s.lifts[k] ?? 0)));
      el.style.setProperty("--hov", String(r3(s.hv[k] ?? 0)));
    }
  }, [n]);

  const loop = useCallback(() => {
    raf.current = 0;
    const s = sim.current;
    const dt = 1 / 60;
    let busy = !!dragRef.current;
    if (!dragRef.current) {
      if (reduced.current) {
        s.pos = s.target;
        s.vel = 0;
      } else {
        s.vel += (140 * (s.target - s.pos) - 21 * s.vel) * dt;
        s.pos += s.vel * dt;
        if (Math.abs(s.target - s.pos) < 0.0004 && Math.abs(s.vel) < 0.0004) {
          s.pos = s.target;
          s.vel = 0;
        } else busy = true;
      }
    }
    const centre = mod(Math.round(s.pos), n);
    for (let k = 0; k < n; k++) {
      const rel = wrapRel(k, s.pos, n);
      const want = k === centre && Math.abs(rel) < 0.34 ? 1 : 0;
      const hw = k === s.hov && k !== centre ? 1 : 0;
      if (reduced.current) {
        s.lifts[k] = want;
        s.lv[k] = 0;
        s.hv[k] = hw;
        continue;
      }
      /* the lift is its own spring: it overshoots a hair, then settles */
      const l = s.lifts[k] ?? 0;
      const v = (s.lv[k] ?? 0) + (320 * (want - l) - 17 * (s.lv[k] ?? 0)) * dt;
      s.lv[k] = v;
      s.lifts[k] = l + v * dt;
      if (Math.abs(want - s.lifts[k]) < 0.001 && Math.abs(v) < 0.001) {
        s.lifts[k] = want;
        s.lv[k] = 0;
      } else busy = true;
      const h = s.hv[k] ?? 0;
      s.hv[k] = Math.abs(hw - h) < 0.002 ? hw : h + (hw - h) * 0.2;
      if (s.hv[k] !== hw) busy = true;
    }
    paint();
    if (centre !== activeRef.current) {
      setPrev(activeRef.current);
      activeRef.current = centre;
      setActive(centre);
      setTurn((t) => t + 1);
      onChangeRef.current?.(centre);
    }
    if (busy && visible.current) raf.current = requestAnimationFrame(loop);
  }, [n, paint]);

  const kick = useCallback(() => {
    if (!raf.current && typeof window !== "undefined") raf.current = requestAnimationFrame(loop);
  }, [loop]);

  const go = useCallback(
    (target: number, user: boolean) => {
      const s = sim.current;
      if (target === s.target && !user) return;
      s.target = target;
      if (user) {
        lastTouch.current = performance.now();
        tick(2400 + (mod(target, n) % 3) * 180);
        const it = list[mod(target, n)];
        setSay(`${it.title}, ${it.meta}. ${mod(target, n) + 1} of ${n}.`);
      }
      kick();
    },
    [kick, tick, list, n],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const set = () => {
      reduced.current = mq.matches;
    };
    set();
    mq.addEventListener("change", set);
    const s = sim.current;
    for (let k = 0; k < n; k++) {
      s.lifts[k] = k === mod(Math.round(s.pos), n) ? 1 : 0;
      s.lv[k] = 0;
      s.hv[k] = 0;
    }
    let io: IntersectionObserver | null = null;
    if (rootRef.current && "IntersectionObserver" in window) {
      io = new IntersectionObserver(([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting) kick();
      });
      io.observe(rootRef.current);
    }
    return () => {
      mq.removeEventListener("change", set);
      io?.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [n, kick]);

  /* self-play (remove `autoplay` to make it move only on input) */
  useEffect(() => {
    if (!autoplay) return;
    const id = window.setInterval(() => {
      if (reduced.current || !visible.current || document.hidden || dragRef.current) return;
      if (performance.now() - lastTouch.current < 6000) return;
      go(sim.current.target + 1, false);
    }, Math.max(1200, interval));
    return () => window.clearInterval(id);
  }, [autoplay, interval, go]);

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    lastTouch.current = performance.now();
    const root = rootRef.current;
    const card = cardRefs.current[0];
    const gap = root ? (root.offsetWidth * 0.9) / 100 : 4;
    pitch.current = (card?.offsetWidth ?? 90) + gap;
    const rb = root?.getBoundingClientRect();
    const sc = rb && root ? rb.width / (root.offsetWidth || rb.width) || 1 : 1;
    sim.current.hov = -1;
    dragRef.current = { id: e.pointerId, x0: e.clientX / sc, p0: sim.current.pos, lx: e.clientX / sc, lt: performance.now(), v: 0, moved: false, sc };
    sim.current.vel = 0;
    sim.current.target = sim.current.pos;
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) {
      if (e.pointerType === "mouse") lastTouch.current = performance.now();
      return;
    }
    if (d.id !== e.pointerId) return;
    const x = e.clientX / d.sc;
    if (!d.moved && Math.abs(x - d.x0) > 5) {
      d.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* fine */
      }
      setDrag(true);
    }
    if (!d.moved) return;
    const now = performance.now();
    d.v = d.v * 0.6 + ((x - d.lx) / Math.max(1, now - d.lt)) * 0.4;
    d.lx = x;
    d.lt = now;
    sim.current.pos = d.p0 - (x - d.x0) / pitch.current;
    sim.current.target = sim.current.pos;
    lastTouch.current = now;
    kick();
  };
  const onUp = (e: RPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    setDrag(false);
    if (d.moved) {
      suppressClick.current = true;
      window.setTimeout(() => (suppressClick.current = false), 0);
      const fling = Math.max(-2.4, Math.min(2.4, (-d.v * 220) / pitch.current));
      sim.current.vel = ((-d.v * 1000) / pitch.current) * 0.4;
      go(Math.round(sim.current.pos + fling), true);
    }
    lastTouch.current = performance.now();
  };

  const clickCard = (k: number) => {
    if (suppressClick.current) return;
    const s = sim.current;
    const rel = wrapRel(k, s.target, n);
    if (Math.abs(rel) < 0.01) return;
    go(Math.round(s.target + rel), true);
  };

  const onKey = (e: RKeyboardEvent<HTMLDivElement>) => {
    const s = sim.current;
    let t: number | null = null;
    if (e.key === "ArrowRight") t = s.target + 1;
    else if (e.key === "ArrowLeft") t = s.target - 1;
    else if (e.key === "Home") t = s.target - mod(s.target, n);
    else if (e.key === "End") t = s.target - mod(s.target, n) + n - 1;
    if (t === null) return;
    e.preventDefault();
    go(t, true);
  };

  const hover = (k: number) => {
    sim.current.hov = k;
    if (k >= 0) lastTouch.current = performance.now();
    kick();
  };

  const cur = list[active];
  const old = list[prev];

  return (
    <div ref={rootRef} className="pts" data-size={size}>
      <style>{css}</style>
      <div className="pts-s">
        <div
          ref={stripRef}
          className="pts-strip"
          role="group"
          aria-roledescription="carousel"
          aria-label="Portraits, use the arrow keys"
          tabIndex={0}
          data-drag={drag ? "" : undefined}
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onPointerLeave={() => hover(-1)}
        >
          {list.map((it, k) => (
            <button
              key={k}
              ref={(el) => {
                cardRefs.current[k] = el;
              }}
              type="button"
              tabIndex={-1}
              className="pts-card"
              data-c={k === active ? "" : undefined}
              aria-label={`${it.title}, ${it.meta}`}
              aria-current={k === active ? "true" : undefined}
              onClick={() => clickCard(k)}
              onPointerEnter={(e) => e.pointerType === "mouse" && !dragRef.current && hover(k)}
              style={{ "--rel": r3(wrapRel(k, 0, n)), "--lift": k === 0 ? 1 : 0, "--fy": it.focus ?? 0.3 } as CSSProperties}
            >
              <img src={it.image} alt="" draggable={false} decoding="async" />
            </button>
          ))}
        </div>
        <div className="pts-count" aria-hidden="true">
          <Roll text={pad(active + 1)} old={pad(prev + 1)} turn={turn} />
          <i />
          <span>{pad(n)}</span>
        </div>
        <div className="pts-cap" aria-hidden="true">
          <span className="pts-t">
            <Roll text={cur.title} old={old.title} turn={turn} />
          </span>
          <span className="pts-m">
            <Roll text={cur.meta} old={old.meta} turn={turn} delay={60} />
          </span>
        </div>
      </div>
      <p className="pts-sr" aria-live="polite">
        {say}
      </p>
    </div>
  );
}
