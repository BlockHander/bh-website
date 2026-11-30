"use client";
// Construct Design · reactions. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=reactions

/**
 * REACTIONS
 *
 * Reactions as stickers. The message is just type on the page; a row of
 * die-cut stickers waits under it. Grab one and throw it at the message: it
 * leaves with the speed of your hand, slaps down where the throw carries it,
 * squashes, rocks to a stop a little crooked and stays there. The message
 * takes the knock. A fresh sticker pops into the row. Stuck stickers can be
 * slid somewhere else, or peeled off: point at one and its corner lifts;
 * click it, or drag it back down, and it comes away.
 *
 * Left alone it throws and peels by itself, silently; it stops the moment
 * you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <Reactions author="Mara Lind" message="Pricing page is live." onChange={(stuck) => save(stuck)} />
 *
 * Props
 *   author, time   the small line over the message                "Mara Lind", "14:02"
 *   message        the message                                    "Pricing page is live. …"
 *   stickers       { name, label, shape, color, ink? }[]; shape is
 *                  "heart" | "circle" | "burst" | "square" | "pill"   five stickers
 *   defaultStuck   { sticker, x, y }[] already on the message
 *                  (x, y are 0–1 across the message)               two
 *   max            how many can stick; the oldest falls off        8
 *   tilt           how crooked they land, degrees                  12
 *   edge           the die-cut border                              "#ffffff"
 *   autoplay       play by itself while nobody is using it         true
 *   sound          a slap when a sticker lands                     true
 *   onChange       called with what is stuck: { name, x, y }[]
 *
 * Keyboard: Tab to a sticker in the row, Enter or Space throws it at the
 * message; Tab to a stuck one, Enter, Space, Delete or Backspace peels it.
 * Reduced motion: stickers change place at once, nothing flies or plays alone.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

/* ------------------------------------------------------------------ sound
   A tiny synthesized slap, made in the browser (no audio files). Silent when
   `sound` is false, when the page sets <html data-cd-mute="1">, and until
   the visitor has interacted with the page. The AudioContext is created on
   the first sound, not before. */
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
        const AC =
          window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (ctx.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime + (b.at ?? 0);
        const d = Math.min(b.d ?? 0.03, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.03, 0.06), t + 0.003);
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
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it. */
function useIdle(ref: RefObject<HTMLElement | null>, on: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !on || typeof IntersectionObserver === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 1800);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    const enter = () => {
      over = true;
      clearTimeout(t);
      update();
    };
    const exit = () => {
      over = false;
      later();
    };
    const fin = () => {
      focused = true;
      clearTimeout(t);
      update();
    };
    const fout = (e: FocusEvent) => {
      focused = el.contains(e.relatedTarget as Node | null);
      later();
    };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    mq.addEventListener("change", update);
    return () => {
      io.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      mq.removeEventListener("change", update);
      setIdle(false);
    };
  }, [on, ref]);
  return idle;
}

type Shape = "heart" | "circle" | "burst" | "square" | "pill";
type Sticker = { name: string; label: string; shape: Shape; color: string; ink?: string };
type Stuck = { sticker: number; x: number; y: number };
type Props = {
  author?: string;
  time?: string;
  message?: string;
  stickers?: Sticker[];
  defaultStuck?: Stuck[];
  max?: number;
  tilt?: number;
  edge?: string;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (stuck: { name: string; x: number; y: number }[]) => void;
};

const DEFAULT_STICKERS: Sticker[] = [
  { name: "Love", label: "", shape: "heart", color: "#ff3d7f" },
  { name: "Plus one", label: "+1", shape: "circle", color: "#2f6bff" },
  { name: "Wow", label: "wow", shape: "burst", color: "#ffd60a", ink: "#17181a" },
  { name: "Hundred", label: "100", shape: "square", color: "#17181a" },
  { name: "Ship it", label: "ship it", shape: "pill", color: "#1f9d55" },
];
const DEFAULT_STUCK: Stuck[] = [
  { sticker: 0, x: 0.9, y: 0.16 },
  { sticker: 2, x: 0.84, y: 0.8 },
];

const W = 380; //       the block
const H = 276;
const TRAY_Y = 240; //  centre of the row of stickers
const ZONE = { x0: 30, x1: W - 30, y0: 26, y1: 172 }; // where a sticker can stick
const S_TRAY = 0.82;
const K = 190; //       the spring: stiffness
const C = 15; //        and damping (under critical: it overshoots once)
// where the stickers land when it plays by itself, or from the keyboard
const SPOTS = [
  [1, 0.52], [0.12, 1], [0.7, 0], [0.6, 1], [0.36, 1], [0.99, 1],
];

type Item = { id: number; kind: number; st: "tray" | "stuck" | "gone" };
type Body = {
  x: number; y: number; vx: number; vy: number;
  s: number; vs: number; r: number; vr: number;
  tx: number; ty: number; ts: number; tr: number;
  fly: boolean;
};

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const noise = (n: number) => {
  const v = Math.sin(n * 12.9898) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};
const paint = (b: { x: number; y: number; s: number; r: number }) =>
  `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${b.r.toFixed(2)}deg) scale(${b.s.toFixed(4)})`;

const BURST = Array.from({ length: 24 }, (_, i) => {
  const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 ? 22.5 : 28;
  return `${(32 + r * Math.cos(a)).toFixed(2)},${(32 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");
const HEART = "M32 55C13 41 6 31 6 21.5 6 13.5 12 8 19 8c5.6 0 10.2 2.9 13 8 2.8-5.1 7.4-8 13-8 7 0 13 5.5 13 13.5C58 31 51 41 32 55Z";

function Art({ k, edge }: { k: Sticker; edge: string }) {
  const shape = (extra: Record<string, string | number>) =>
    k.shape === "heart" ? (
      <path d={HEART} {...extra} />
    ) : k.shape === "circle" ? (
      <circle cx="32" cy="32" r="25" {...extra} />
    ) : k.shape === "burst" ? (
      <polygon points={BURST} {...extra} />
    ) : k.shape === "square" ? (
      <rect x="8" y="8" width="48" height="48" rx="15" {...extra} />
    ) : (
      <rect x="-6" y="13" width="76" height="38" rx="19" {...extra} />
    );
  return (
    <svg className="rx-art" width="64" height="64" viewBox="0 0 64 64" aria-hidden>
      {shape({ fill: edge, stroke: edge, strokeWidth: 7, strokeLinejoin: "round" })}
      {shape({ fill: k.color })}
      {k.label && (
        <text
          x="32"
          y="32.5"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize={k.label.length > 4 ? 15 : k.label.length > 2 ? 16 : 19}
          fontWeight="600"
          letterSpacing="-0.01em"
          fill={k.ink ?? "#fff"}
        >
          {k.label}
        </text>
      )}
    </svg>
  );
}

export default function Reactions({
  author = "Mara Lind",
  time = "14:02",
  message = "Pricing page is live. Signups are up 18% since Monday.",
  stickers = DEFAULT_STICKERS,
  defaultStuck = DEFAULT_STUCK,
  max = 8,
  tilt = 12,
  edge = "#ffffff",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const n = stickers.length;
  const root = useRef<HTMLDivElement>(null);
  const msg = useRef<HTMLDivElement>(null);
  const els = useRef(new Map<number, HTMLButtonElement>());
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay);

  const step = n > 1 ? Math.min(72, (W - 80) / (n - 1)) : 0;
  const slot = (kind: number) => ({ x: W / 2 + (kind - (n - 1) / 2) * step, y: TRAY_Y });
  const spot = (fx: number, fy: number) => ({
    x: ZONE.x0 + clamp(fx, 0, 1) * (ZONE.x1 - ZONE.x0),
    y: ZONE.y0 + clamp(fy, 0, 1) * (ZONE.y1 - ZONE.y0),
  });
  const body = (x: number, y: number, s: number, r: number): Body => ({ x, y, vx: 0, vy: 0, s, vs: 0, r, vr: 0, tx: x, ty: y, ts: s, tr: r, fly: false });

  // The first frame is the same on the server and in the browser; after it the springs own the transforms.
  const boot = useRef<{ items: Item[]; bodies: Map<number, Body>; first: Map<number, string>; next: number } | null>(null);
  // each stuck sticker's own lean, -1..1: its angle is lean × tilt, so a new tilt turns the ones already stuck
  const leans = useRef(new Map<number, number>());
  if (!boot.current) {
    const items: Item[] = [];
    const bodies = new Map<number, Body>();
    const first = new Map<number, string>();
    stickers.forEach((_, k) => {
      const p = slot(k);
      items.push({ id: k, kind: k, st: "tray" });
      bodies.set(k, body(p.x, p.y, S_TRAY, 0));
    });
    defaultStuck.forEach((d, j) => {
      if (d.sticker < 0 || d.sticker >= n) return;
      const p = spot(d.x, d.y);
      items.push({ id: n + j, kind: d.sticker, st: "stuck" });
      leans.current.set(n + j, noise(n + j + 1));
      bodies.set(n + j, body(p.x, p.y, 1, noise(n + j + 1) * tilt));
    });
    bodies.forEach((b, id) => first.set(id, paint(b)));
    boot.current = { items, bodies, first, next: n + defaultStuck.length };
  }
  const world = boot.current;
  const [items, setItems] = useState<Item[]>(world.items);
  const list = useRef(items);
  const [held, setHeld] = useState(-1);
  const put = (next: Item[]) => {
    list.current = next;
    setItems(next);
  };

  const drag = useRef<{ id: number; ox: number; oy: number; moved: number; sx: number; sy: number; trail: { t: number; x: number; y: number }[] } | null>(null);
  const raf = useRef(0);
  const last = useRef(0);
  const quiet = useRef(false);
  const auto = useRef(0);
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const report = () => {
    if (quiet.current) return;
    onChange?.(
      list.current
        .filter((it) => it.st === "stuck")
        .map((it) => {
          const b = world.bodies.get(it.id)!;
          return {
            name: stickers[it.kind]?.name ?? "",
            x: (b.tx - ZONE.x0) / (ZONE.x1 - ZONE.x0),
            y: (b.ty - ZONE.y0) / (ZONE.y1 - ZONE.y0),
          };
        }),
    );
  };

  /** The slap: the sticker squashes, the message takes the knock. */
  const slap = (b: Body) => {
    const sp = Math.hypot(b.vx, b.vy) || 1;
    b.vs -= 3.4;
    b.vr += clamp(b.vx * 0.25, -260, 260);
    if (!reduced()) {
      msg.current?.animate(
        [{ transform: `translate(${((b.vx / sp) * 5).toFixed(1)}px, ${((b.vy / sp) * 5).toFixed(1)}px)` }, { transform: "none" }],
        { duration: 460, easing: "cubic-bezier(.2, 1.9, .4, 1)" },
      );
    }
    if (!quiet.current) {
      blip({ f: 210, to: 120, d: 0.055, g: 0.06 });
      blip({ f: 1400, to: 700, d: 0.018, g: 0.03, type: "triangle" });
    }
  };

  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - last.current) / 1000 || 0.016);
    last.current = now;
    const still = reduced();
    let alive = false;
    const dead: number[] = [];
    list.current.forEach((it) => {
      const b = world.bodies.get(it.id);
      const el = els.current.get(it.id);
      if (!b) return;
      if (drag.current?.id === it.id) {
        // in the hand: lifted, leaning into the move
        b.vs += (-280 * (b.s - 1.2) - 20 * b.vs) * dt;
        b.s += b.vs * dt;
        b.r += (clamp(b.vx * 0.016, -20, 20) - b.r) * Math.min(1, dt * 12);
        b.vx *= 0.86;
        alive = true;
      } else {
        if (still) {
          Object.assign(b, { x: b.tx, y: b.ty, s: b.ts, r: b.tr, vx: 0, vy: 0, vs: 0, vr: 0 });
        } else {
          for (let k = 0; k < 2; k++) {
            const h = dt / 2;
            b.vx += (-K * (b.x - b.tx) - C * b.vx) * h;
            b.vy += (-K * (b.y - b.ty) - C * b.vy) * h;
            b.vs += (-320 * (b.s - b.ts) - 16 * b.vs) * h;
            b.vr += (-230 * (b.r - b.tr) - 11 * b.vr) * h;
            b.x += b.vx * h;
            b.y += b.vy * h;
            b.s += b.vs * h;
            b.r += b.vr * h;
          }
        }
        const far = Math.hypot(b.x - b.tx, b.y - b.ty);
        if (b.fly && far < 18) {
          b.fly = false;
          if (it.st === "stuck") slap(b);
        }
        if (it.st === "gone") {
          if (el) el.style.opacity = String(clamp(far / 50, 0, 1));
          if (far < 10) dead.push(it.id);
        }
        const moving =
          far > 0.25 || Math.hypot(b.vx, b.vy) > 3 || Math.abs(b.s - b.ts) > 0.003 || Math.abs(b.vs) > 0.02 || Math.abs(b.r - b.tr) > 0.05 || Math.abs(b.vr) > 0.5;
        if (moving) alive = true;
        else Object.assign(b, { x: b.tx, y: b.ty, s: b.ts, r: b.tr, vx: 0, vy: 0, vs: 0, vr: 0 });
      }
      if (el) el.style.transform = paint(b);
    });
    if (dead.length) {
      dead.forEach((id) => {
        world.bodies.delete(id);
        world.first.delete(id);
      });
      put(list.current.filter((it) => !dead.includes(it.id)));
    }
    raf.current = alive ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  /* a new tilt after it opened: the stickers already stuck turn to it on their spring */
  const shownTilt = useRef(tilt);
  useEffect(() => {
    if (shownTilt.current === tilt) return;
    shownTilt.current = tilt;
    for (const it of list.current) {
      const b = world.bodies.get(it.id);
      if (it.st === "stuck" && b) b.tr = (leans.current.get(it.id) ?? 0) * tilt;
    }
    kick();
  }, [tilt]); // eslint-disable-line react-hooks/exhaustive-deps

  /** Peel a stuck sticker off: it goes back to the row and is gone. */
  const peel = (id: number, silent = false) => {
    const it = list.current.find((x) => x.id === id);
    const b = world.bodies.get(id);
    if (!it || !b || it.st !== "stuck") return;
    quiet.current = silent;
    const home = slot(it.kind);
    Object.assign(b, { tx: home.x, ty: home.y, ts: 0.35, tr: 0, fly: false });
    b.vs += 2.4;
    put(list.current.map((x) => (x.id === id ? { ...x, st: "gone" as const } : x)));
    if (!silent) blip({ f: 520, to: 980, d: 0.04, g: 0.035, type: "triangle" });
    report();
    kick();
  };
  /** Stick sticker `id` at (x, y), leaving with (vx, vy). */
  const stick = (id: number, x: number, y: number, vx: number, vy: number, silent = false) => {
    const it = list.current.find((k) => k.id === id);
    const b = world.bodies.get(id);
    if (!it || !b) return;
    quiet.current = silent;
    leans.current.set(id, noise(id + x * 0.37 + y * 0.11));
    Object.assign(b, {
      tx: clamp(x, ZONE.x0, ZONE.x1),
      ty: clamp(y, ZONE.y0, ZONE.y1),
      ts: 1,
      tr: noise(id + x * 0.37 + y * 0.11) * tilt,
      vx: clamp(vx, -2600, 2600),
      vy: clamp(vy, -2600, 2600),
      fly: true,
    });
    if (it.st === "tray") {
      // a fresh one pops into the row where this one was
      const fresh = world.next++;
      const home = slot(it.kind);
      const nb = body(home.x, home.y, 0, noise(fresh) * 40);
      Object.assign(nb, { ts: S_TRAY, tr: 0 });
      world.bodies.set(fresh, nb);
      world.first.set(fresh, paint(nb));
      const next = [...list.current.map((k) => (k.id === id ? { ...k, st: "stuck" as const } : k)), { id: fresh, kind: it.kind, st: "tray" as const }];
      put(next);
      const stuck = next.filter((k) => k.st === "stuck");
      if (stuck.length > Math.max(1, max)) peel(stuck[0].id, true);
      quiet.current = silent;
    }
    report();
    kick();
  };
  /** Throw a sticker from the row at the next free spot (keyboard, click, self-play). */
  const lob = (id: number, silent = false) => {
    const b = world.bodies.get(id);
    if (!b) return;
    const [fx, fy] = SPOTS[auto.current++ % SPOTS.length];
    const p = spot(fx, fy);
    stick(id, p.x, p.y, (p.x - b.x) * 1.5, -620, silent);
  };

  // Idle: it throws a few, then peels them, over and over.
  useEffect(() => {
    if (!idle || n === 0) return;
    let filling = true;
    let turn = 0;
    const id = window.setInterval(() => {
      const stuck = list.current.filter((it) => it.st === "stuck");
      if (stuck.length >= Math.min(5, max)) filling = false; // the two it starts with, and three more
      if (stuck.length <= 1) filling = true;
      if (filling) {
        const kind = (turn++ * 2 + 1) % n;
        const it = list.current.find((x) => x.st === "tray" && x.kind === kind);
        if (it) lob(it.id, true);
      } else {
        peel(stuck[0].id, true);
      }
    }, 1500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle, n, max]);

  const local = (e: ReactPointerEvent) => {
    const r = root.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const onDown = (it: Item) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    const b = world.bodies.get(it.id);
    if (e.button !== 0 || !b || it.st === "gone") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = local(e);
    drag.current = { id: it.id, ox: p.x - b.x, oy: p.y - b.y, moved: 0, sx: p.x, sy: p.y, trail: [{ t: e.timeStamp, x: p.x, y: p.y }] };
    b.vx = b.vy = 0;
    b.fly = false;
    setHeld(it.id);
    kick();
  };
  const onMove = (it: Item) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    const b = world.bodies.get(it.id);
    if (!d || d.id !== it.id || !b) return;
    const p = local(e);
    const prev = d.trail[d.trail.length - 1];
    b.vx = (p.x - prev.x) / (Math.max(1, e.timeStamp - prev.t) / 1000);
    b.x = p.x - d.ox;
    b.y = p.y - d.oy;
    d.moved = Math.max(d.moved, Math.hypot(p.x - d.sx, p.y - d.sy));
    d.trail.push({ t: e.timeStamp, x: p.x, y: p.y });
    if (d.trail.length > 8) d.trail.shift();
  };
  const onUp = (it: Item) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    const b = world.bodies.get(it.id);
    if (!d || d.id !== it.id || !b) return;
    drag.current = null;
    setHeld(-1);
    const now = list.current.find((x) => x.id === it.id);
    if (!now) return;
    if (d.moved < 6) {
      if (now.st === "tray") lob(it.id);
      else peel(it.id);
      return;
    }
    // the throw: speed over the last ~90ms, and where it carries the sticker
    const end = d.trail[d.trail.length - 1];
    const from = d.trail.find((s) => e.timeStamp - s.t < 90) ?? end;
    const dt = Math.max(16, end.t - from.t) / 1000;
    const stale = e.timeStamp - end.t > 80;
    const vx = stale ? 0 : (end.x - from.x) / dt;
    const vy = stale ? 0 : (end.y - from.y) / dt;
    const lx = b.x + vx * 0.16;
    const ly = b.y + vy * 0.16;
    if (ly < ZONE.y1 + 22) stick(it.id, lx, ly, vx, vy);
    else if (now.st === "stuck") {
      b.vx = clamp(vx, -2600, 2600);
      b.vy = clamp(vy, -2600, 2600);
      peel(it.id);
    } else {
      b.vx = clamp(vx, -2600, 2600);
      b.vy = clamp(vy, -2600, 2600);
      kick(); // not thrown far enough: back to the row
    }
  };
  const onClick = (it: Item) => (e: ReactMouseEvent) => {
    if (e.detail !== 0) return; // the pointer is handled above; this is the keyboard
    const now = list.current.find((x) => x.id === it.id);
    if (now?.st === "tray") lob(it.id);
    else if (now?.st === "stuck") peel(it.id);
  };
  const onKey = (it: Item) => (e: ReactKeyboardEvent) => {
    if ((e.key === "Delete" || e.key === "Backspace") && it.st === "stuck") {
      e.preventDefault();
      peel(it.id);
    }
  };

  const order = items.filter((it) => it.st === "stuck").map((it) => it.id);
  return (
    <div ref={root} className="rx-root" style={{ "--rx-edge": edge } as CSSProperties}>
      <style>{css}</style>
      <div ref={msg} className="rx-msg">
        <p className="rx-by">
          <b>{author}</b>
          <span>{time}</span>
        </p>
        <p className="rx-text">{message}</p>
      </div>
      {items.map((it) => {
        const k = stickers[it.kind];
        if (!k) return null;
        return (
          <button
            key={it.id}
            ref={(el) => {
              if (el) els.current.set(it.id, el);
              else els.current.delete(it.id);
            }}
            type="button"
            className="rx-sticker"
            data-st={it.st}
            data-held={held === it.id || undefined}
            tabIndex={it.st === "gone" ? -1 : 0}
            aria-label={it.st === "tray" ? `Throw the ${k.name} sticker at the message` : `${k.name} sticker, stuck. Press to peel it off`}
            style={{ transform: world.first.get(it.id), zIndex: held === it.id ? 90 : it.st === "stuck" ? 10 + order.indexOf(it.id) : it.st === "gone" ? 4 : 6 }}
            onPointerDown={onDown(it)}
            onPointerMove={onMove(it)}
            onPointerUp={onUp(it)}
            onPointerCancel={onUp(it)}
            onClick={onClick(it)}
            onKeyDown={onKey(it)}
          >
            <span className="rx-lift">
              <Art k={k} edge={edge} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

const css = `
.rx-root {
  position: relative;
  width: ${W}px;
  height: ${H}px;
  font-family: inherit;
  color: #17181a;
  -webkit-font-smoothing: antialiased;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
  -webkit-user-select: none;
}
.rx-msg { position: absolute; left: 14px; right: 14px; top: 18px; }
.rx-by { display: flex; align-items: baseline; gap: 8px; margin: 0 0 8px; font-size: 13.5px; line-height: 18px; }
.rx-by b { font-weight: 600; }
.rx-by span { color: #8a8a87; font-variant-numeric: tabular-nums; }
.rx-text {
  margin: 0;
  max-width: 330px;
  font-size: 29px;
  font-weight: 500;
  line-height: 35px;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

.rx-sticker {
  position: absolute;
  left: -32px;
  top: -32px;
  width: 64px;
  height: 64px;
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  cursor: grab;
  touch-action: none;
  outline: 0;
  will-change: transform;
}
.rx-sticker[data-held] { cursor: grabbing; }
.rx-sticker[data-st="gone"] { pointer-events: none; }
.rx-lift {
  display: block;
  width: 64px;
  height: 64px;
  transform-origin: 20% 85%;
  transition: transform 380ms cubic-bezier(.3, 1.5, .5, 1), filter 220ms;
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.16));
}
.rx-art { display: block; overflow: visible; }
.rx-art text { font-family: inherit; }
/* in the row: it hops under the pointer */
.rx-sticker[data-st="tray"]:hover .rx-lift { transform: translateY(-5px) rotate(-5deg) scale(1.06); filter: drop-shadow(0 6px 6px rgba(0, 0, 0, 0.2)); }
/* stuck: the far corner lifts off the page, ready to peel */
.rx-sticker[data-st="stuck"]:hover .rx-lift { transform: perspective(240px) rotate3d(1, 1, 0, -24deg); filter: drop-shadow(-5px 8px 6px rgba(0, 0, 0, 0.22)); }
.rx-sticker[data-held] .rx-lift,
.rx-sticker[data-held]:hover .rx-lift { transform: perspective(240px) rotate3d(1, 1, 0, -12deg); filter: drop-shadow(-4px 16px 10px rgba(0, 0, 0, 0.28)); }
.rx-sticker:focus-visible .rx-lift { filter: drop-shadow(0 0 0 #17181a) drop-shadow(0 0 2px #17181a) drop-shadow(0 0 2px #17181a); }

@media (prefers-reduced-motion: reduce) {
  .rx-lift { transition: none; }
}
`;
