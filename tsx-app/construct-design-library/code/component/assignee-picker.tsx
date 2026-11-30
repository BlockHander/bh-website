"use client";
// Construct Design · assignee-picker. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=assignee-picker

/**
 * ASSIGNEES
 *
 * Assigning without a list. The team waits in a row at the bottom; the task
 * is the line of type at the top. Grab a face and flick it up: it leaves
 * with the speed you gave it, overshoots, and settles into the stack under
 * the task, which shuffles over to make room and takes a small knock.
 * Flick a face back down (or click it) and it goes home to its place in the
 * row. Nothing opens, nothing closes: the faces are the control.
 *
 * Left alone it assigns and unassigns by itself, silently; it stops the
 * moment you point at it or focus it.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AssigneePicker task="Rewrite the pricing page" people={[{ name: "Mara Lind", color: "#2f6bff" }, …]} onChange={(names) => save(names)} />
 *
 * Props
 *   task             the thing being assigned                      "Rewrite the pricing page"
 *   people           { name, color, ink? }[] (ink is the colour
 *                    of the initials, white by default)             five people
 *   defaultAssigned  indexes assigned at first, in stack order      [0, 2]
 *   shape            "circle" | "squircle"                          "circle"
 *   autoplay         play by itself while nobody is using it        true
 *   sound            a pop when a face lands in the stack           true
 *   onChange         called with the assigned names, in order
 *
 * Keyboard: Tab to a face; Enter or Space assigns or unassigns it, ↑ assigns,
 * ↓ unassigns. Each face is a toggle button and says whether it is assigned.
 * Reduced motion: faces change place at once, nothing flies or plays alone.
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
   A tiny synthesized pop, made in the browser (no audio files). Silent when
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

type Person = { name: string; color: string; ink?: string };
type Props = {
  task?: string;
  people?: Person[];
  defaultAssigned?: number[];
  shape?: "circle" | "squircle";
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (names: string[]) => void;
};

const DEFAULT_PEOPLE: Person[] = [
  { name: "Mara Lind", color: "#2f6bff" },
  { name: "Jon Reyes", color: "#17181a" },
  { name: "Ines Costa", color: "#ff3d7f" },
  { name: "Theo Brandt", color: "#1f9d55" },
  { name: "Aiko Mori", color: "#ffd60a", ink: "#17181a" },
];
const DEFAULT_ASSIGNED = [0, 2];

const W = 400; //        the block
const H = 286;
const STACK_Y = 136; //  centre of the stack
const DOCK_Y = 250; //   centre of the row
const STEP = 50; //      how far apart stacked faces sit (they overlap)
const S_STACK = 1.14; // a face in the stack
const S_DOCK = 0.86; //  a face in the row
const K = 210; //        the spring: stiffness
const C = 16.5; //       and damping (under critical: it overshoots once)

type Body = { x: number; y: number; vx: number; vy: number; s: number; vs: number; r: number; fly: boolean };

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0] ?? "")
    .slice(0, 2)
    .join("")
    .toUpperCase();
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

export default function AssigneePicker({
  task = "Rewrite the pricing page",
  people = DEFAULT_PEOPLE,
  defaultAssigned = DEFAULT_ASSIGNED,
  shape = "circle",
  autoplay = true,
  sound = true,
  onChange,
}: Props) {
  const n = people.length;
  const root = useRef<HTMLDivElement>(null);
  const faces = useRef<(HTMLButtonElement | null)[]>([]);
  const clean = (list: number[]) => list.filter((i, k) => i >= 0 && i < n && list.indexOf(i) === k);
  const [assigned, setAssigned] = useState<number[]>(() => clean(defaultAssigned));
  const [held, setHeld] = useState(-1);
  const blip = useBlip(sound);
  const idle = useIdle(root, autoplay);

  const list = useRef(assigned);
  const dockStep = n > 1 ? Math.min(72, (W - 64) / (n - 1)) : 0;
  const target = (i: number, a: number[] = list.current) => {
    const j = a.indexOf(i);
    if (j >= 0) return { x: W / 2 + (j - (a.length - 1) / 2) * STEP, y: STACK_Y, s: S_STACK };
    return { x: W / 2 + (i - (n - 1) / 2) * dockStep, y: DOCK_Y, s: S_DOCK };
  };
  const paint = (b: { x: number; y: number; s: number; r?: number }) =>
    `translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${(b.r ?? 0).toFixed(2)}deg) scale(${b.s.toFixed(4)})`;

  // Where each face starts: rendered on the server too, then left to the spring.
  const [first] = useState(() => people.map((_, i) => paint(target(i, clean(defaultAssigned)))));
  const bodies = useRef<Body[]>([]);
  if (bodies.current.length !== n) {
    bodies.current = people.map((_, i) => {
      const t = target(i);
      return { x: t.x, y: t.y, vx: 0, vy: 0, s: t.s, vs: 0, r: 0, fly: false };
    });
  }

  const drag = useRef<{ i: number; ox: number; oy: number; moved: number; sx: number; sy: number; trail: { t: number; x: number; y: number }[] } | null>(null);
  const raf = useRef(0);
  const last = useRef(0);
  const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const land = (i: number, quiet: boolean) => {
    const a = list.current;
    const b = bodies.current[i];
    if (a.includes(i)) {
      // the stack takes the knock
      b.vs -= 2.2;
      a.forEach((k) => {
        if (k === i) return;
        const o = bodies.current[k];
        o.vx += Math.sign(o.x - b.x || 1) * 110;
        o.vs -= 1.1;
      });
      if (!quiet) {
        blip({ f: 430, to: 760, d: 0.045, g: 0.045 });
        blip({ f: 1180, d: 0.03, g: 0.02, at: 0.04, type: "triangle" });
      }
    } else if (!quiet) {
      blip({ f: 520, to: 330, d: 0.035, g: 0.03, type: "triangle" });
    }
  };
  const quietRef = useRef(false);

  const tick = (now: number) => {
    const dt = Math.min(0.032, (now - last.current) / 1000 || 0.016);
    last.current = now;
    let alive = false;
    const still = reduced();
    bodies.current.forEach((b, i) => {
      const el = faces.current[i];
      const d = drag.current;
      if (d && d.i === i) {
        // in the hand: it follows the pointer, swells and leans into the move
        b.vs += (-260 * (b.s - 1.24) - 20 * b.vs) * dt;
        b.s += b.vs * dt;
        b.r += (clamp(b.vx * 0.014, -18, 18) - b.r) * Math.min(1, dt * 12);
        b.vx *= 0.86;
        alive = true;
      } else {
        const t = target(i);
        if (still) {
          Object.assign(b, { x: t.x, y: t.y, s: t.s, vx: 0, vy: 0, vs: 0, r: 0 });
          if (b.fly) {
            b.fly = false;
            land(i, quietRef.current);
          }
        } else {
          for (let k = 0; k < 2; k++) {
            const h = dt / 2;
            b.vx += (-K * (b.x - t.x) - C * b.vx) * h;
            b.vy += (-K * (b.y - t.y) - C * b.vy) * h;
            b.vs += (-300 * (b.s - t.s) - 17 * b.vs) * h;
            b.x += b.vx * h;
            b.y += b.vy * h;
            b.s += b.vs * h;
          }
          b.r += (clamp(b.vx * 0.014, -18, 18) - b.r) * Math.min(1, dt * 12);
          const far = Math.hypot(b.x - t.x, b.y - t.y);
          if (b.fly && far < 16) {
            b.fly = false;
            land(i, quietRef.current);
          }
          const moving = far > 0.25 || Math.hypot(b.vx, b.vy) > 3 || Math.abs(b.s - t.s) > 0.003 || Math.abs(b.vs) > 0.02;
          if (moving) alive = true;
          else Object.assign(b, { x: t.x, y: t.y, s: t.s, vx: 0, vy: 0, vs: 0, r: 0 });
        }
      }
      if (el) el.style.transform = paint(b);
    });
    raf.current = alive ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (raf.current) return;
    last.current = performance.now();
    raf.current = requestAnimationFrame(tick);
  };
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const commit = (next: number[], quiet: boolean) => {
    list.current = next;
    quietRef.current = quiet;
    setAssigned(next);
    if (!quiet) onChange?.(next.map((i) => people[i].name));
    kick();
  };
  /** Put face i in the stack or back in the row, leaving with (vx, vy). */
  const send = (i: number, on: boolean, vx: number, vy: number, quiet = false) => {
    const b = bodies.current[i];
    const was = list.current.includes(i);
    b.vx = clamp(vx, -2400, 2400);
    b.vy = clamp(vy, -2400, 2400);
    if (was !== on) {
      b.fly = true;
      commit(on ? [...list.current, i] : list.current.filter((k) => k !== i), quiet);
    } else {
      quietRef.current = quiet;
      kick();
    }
  };
  const toggle = (i: number, quiet = false) => {
    const on = !list.current.includes(i);
    const b = bodies.current[i];
    // a little sideways english so the hop reads as an arc, not a lift
    send(i, on, (b.x < W / 2 ? 1 : -1) * 260, on ? -420 : 300, quiet);
  };

  useEffect(() => {
    const next = clean(defaultAssigned);
    list.current = next;
    setAssigned(next);
    kick();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [defaultAssigned.join(","), n]);

  // Idle: it assigns three, then sends them home, over and over.
  useEffect(() => {
    if (!idle || n === 0) return;
    let step = 0;
    const id = window.setInterval(() => {
      const a = list.current;
      const filling = Math.floor(step / 3) % 2 === 0;
      step++;
      if (filling && a.length < Math.min(n, 4)) {
        const free = people.map((_, i) => i).filter((i) => !a.includes(i));
        toggle(free[(step * 2) % free.length], true);
      } else if (a.length > 1) {
        toggle(a[0], true);
      } else {
        const free = people.map((_, i) => i).filter((i) => !a.includes(i));
        if (free.length) toggle(free[step % free.length], true);
      }
    }, 1500);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle, n]);

  const local = (e: ReactPointerEvent) => {
    const r = root.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const onDown = (i: number) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = local(e);
    const b = bodies.current[i];
    drag.current = { i, ox: p.x - b.x, oy: p.y - b.y, moved: 0, sx: p.x, sy: p.y, trail: [{ t: e.timeStamp, x: p.x, y: p.y }] };
    b.vx = b.vy = 0;
    b.fly = false;
    setHeld(i);
    kick();
  };
  const onMove = (i: number) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.i !== i) return;
    const p = local(e);
    const b = bodies.current[i];
    const prev = d.trail[d.trail.length - 1];
    const dt = Math.max(1, e.timeStamp - prev.t) / 1000;
    b.vx = (p.x - prev.x) / dt;
    b.x = p.x - d.ox;
    b.y = p.y - d.oy;
    d.moved = Math.max(d.moved, Math.hypot(p.x - d.sx, p.y - d.sy));
    d.trail.push({ t: e.timeStamp, x: p.x, y: p.y });
    if (d.trail.length > 8) d.trail.shift();
  };
  const onUp = (i: number) => (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.i !== i) return;
    drag.current = null;
    setHeld(-1);
    if (d.moved < 6) {
      toggle(i);
      return;
    }
    // the throw: speed over the last ~90ms, and where it would carry the face
    const end = d.trail[d.trail.length - 1];
    const from = d.trail.find((s) => e.timeStamp - s.t < 90) ?? end;
    const dt = Math.max(16, end.t - from.t) / 1000;
    const stale = e.timeStamp - end.t > 80;
    const vx = stale ? 0 : (end.x - from.x) / dt;
    const vy = stale ? 0 : (end.y - from.y) / dt;
    const b = bodies.current[i];
    send(i, b.y + vy * 0.2 < (STACK_Y + DOCK_Y) / 2, vx, vy);
  };
  const onClick = (i: number) => (e: ReactMouseEvent) => {
    if (e.detail === 0) toggle(i); // keyboard and assistive tech; the pointer is handled above
  };
  const onKey = (i: number) => (e: ReactKeyboardEvent) => {
    const on = list.current.includes(i);
    if ((e.key === "ArrowUp" && !on) || (e.key === "ArrowDown" && on)) {
      e.preventDefault();
      toggle(i);
    }
  };

  const names = assigned.map((i) => people[i]?.name.split(" ")[0] ?? "");
  const who =
    names.length === 0
      ? "Nobody yet"
      : names.length === 1
        ? names[0]
        : names.length <= 3
          ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`
          : `${names[0]}, ${names[1]} and ${names.length - 2} more`;

  return (
    <div ref={root} className="ap-root" data-shape={shape} data-empty={assigned.length === 0 || undefined}>
      <style>{css}</style>
      <p className="ap-task">{task}</p>
      <p className="ap-who" aria-live="polite">
        <span key={who} className="ap-who-in">
          {who}
        </span>
      </p>
      <span className="ap-slot" aria-hidden />
      {people.map((_, i) => (
        <span key={i} className="ap-home" style={{ left: W / 2 + (i - (n - 1) / 2) * dockStep, top: DOCK_Y }} aria-hidden />
      ))}
      {people.map((p, i) => {
        const j = assigned.indexOf(i);
        return (
          <button
            key={i}
            ref={(el) => {
              faces.current[i] = el;
            }}
            type="button"
            className="ap-face"
            aria-pressed={j >= 0}
            aria-label={`${p.name}, ${j >= 0 ? "assigned" : "not assigned"}`}
            data-held={held === i || undefined}
            style={{ transform: first[i] ?? paint(target(i)), zIndex: held === i ? 60 : j >= 0 ? 10 + j : 1, "--ap-c": p.color, "--ap-i": p.ink ?? "#fff" } as CSSProperties}
            onPointerDown={onDown(i)}
            onPointerMove={onMove(i)}
            onPointerUp={onUp(i)}
            onPointerCancel={onUp(i)}
            onClick={onClick(i)}
            onKeyDown={onKey(i)}
          >
            <span className="ap-disc">{initials(p.name)}</span>
          </button>
        );
      })}
    </div>
  );
}

const css = `
.ap-root {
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
.ap-task {
  margin: 0;
  padding-top: 4px;
  font-size: 27px;
  font-weight: 500;
  line-height: 32px;
  letter-spacing: -0.02em;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ap-who {
  margin: 4px 0 0;
  height: 20px;
  overflow: hidden;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  text-align: center;
  color: #737270;
}
.ap-who-in { display: inline-block; animation: ap-rise 420ms cubic-bezier(.3, 1.4, .5, 1); }
@keyframes ap-rise { from { transform: translateY(14px); opacity: 0; } }

/* where the stack lives: a dashed ring while nobody is assigned */
.ap-slot {
  position: absolute;
  left: ${W / 2 - 34}px;
  top: ${STACK_Y - 34}px;
  width: 68px;
  height: 68px;
  border-radius: 50%;
  border: 1.5px dashed rgba(0, 0, 0, 0.22);
  opacity: 0;
  transform: scale(.6);
  transition: opacity 160ms, transform 300ms cubic-bezier(.3, 1.2, .5, 1);
}
.ap-root[data-shape="squircle"] .ap-slot { border-radius: 34%; }
.ap-root[data-empty] .ap-slot { opacity: 1; transform: none; transition: opacity 240ms 140ms, transform 520ms cubic-bezier(.3, 1.5, .5, 1) 140ms; }
/* each person's place in the row, seen only while they are away */
.ap-home {
  position: absolute;
  width: 6px;
  height: 6px;
  margin: -3px 0 0 -3px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.14);
}

.ap-face {
  position: absolute;
  left: -30px;
  top: -30px;
  width: 60px;
  height: 60px;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  font: inherit;
  cursor: grab;
  touch-action: none;
  outline: 0;
  will-change: transform;
}
.ap-face[data-held] { cursor: grabbing; }
.ap-disc {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
  border: 3px solid #fff;
  border-radius: 50%;
  background: var(--ap-c);
  color: var(--ap-i);
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.01em;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
  transition: box-shadow 220ms;
}
.ap-root[data-shape="squircle"] .ap-face, .ap-root[data-shape="squircle"] .ap-disc { border-radius: 34%; }
.ap-face:hover .ap-disc { box-shadow: 0 2px 3px rgba(0, 0, 0, 0.14), 0 8px 14px -6px rgba(0, 0, 0, 0.28); }
.ap-face[data-held] .ap-disc { box-shadow: 0 3px 4px rgba(0, 0, 0, 0.12), 0 18px 26px -10px rgba(0, 0, 0, 0.42); }
.ap-face:focus-visible .ap-disc { box-shadow: 0 0 0 2.5px #17181a, 0 1px 2px rgba(0, 0, 0, 0.14); }

@media (prefers-reduced-motion: reduce) {
  .ap-who-in { animation: none; }
  .ap-slot, .ap-disc { transition: none; }
}
`;
