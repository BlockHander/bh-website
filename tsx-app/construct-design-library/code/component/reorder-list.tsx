"use client";
// Construct Design · reorder-list. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=reorder-list

/**
 * REORDER LIST
 *
 * A priority list you sort by hand. Grab a row by its handle: it lifts off
 * the page, the others slide out of its way as you move, and when you let go
 * it settles into its slot with a little give. A flick carries it a row
 * further. The rank numbers stay put; the one you're aiming at lights up.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ReorderList items={tasks} onReorder={(next) => save(next)} />
 *
 * Props
 *   items      the rows: { id, title, tag, colour }        five tasks for the week
 *   title      the list's heading                          "This week"
 *   tone       the lift outline and the lit rank           "#17181a"
 *   onReorder  called with the items in their new order, after each drop
 *   sound      a lift when you grab a row, a tick per slot it passes, a soft knock
 *              when it lands (silent under <html data-cd-mute="1">)    true
 *
 * Keyboard: Tab to a handle, Space or Enter picks the row up, ↑/↓ move it,
 * Space or Enter drops it, Escape puts it back where it was. Every step is
 * announced. Touch: only the handle drags, so the list still scrolls.
 * Reduced motion: rows move without sliding or lifting.
 */

import { useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
} from "react";

type Item = { id: string; title: string; tag: string; colour: string };

type Props = {
  items?: Item[];
  title?: string;
  tone?: string;
  onReorder?: (items: Item[]) => void;
  autoplay?: boolean;
  sound?: boolean;
};

/* ------------------------------------------------------------------ sound
   A tiny synthesized click, made in the browser (no audio files, nothing to
   load). Silent when `sound` is false, when the page sets
   <html data-cd-mute="1">, and until the visitor has interacted with the
   page. The AudioContext is created on the first sound, not before.
   To make the block silent for good, delete this hook and its calls. */
type Blip = {
  f: number; //          start frequency, Hz (for noise: the band's centre)
  to?: number; //        glide to this frequency over the sound
  d?: number; //         length in seconds (≤ 0.06)
  g?: number; //         peak gain (capped at 0.06)
  type?: OscillatorType; // "sine" | "triangle" | "square" | "sawtooth"
  noise?: boolean; //    a filtered noise burst instead of a tone (clicks, taps)
  at?: number; //        start this many seconds from now
};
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
        const d = Math.min(b.d ?? 0.035, 0.06);
        const amp = a.createGain();
        amp.gain.setValueAtTime(0.0001, t);
        amp.gain.exponentialRampToValueAtTime(Math.min(b.g ?? 0.035, 0.06), t + 0.003);
        amp.gain.exponentialRampToValueAtTime(0.0001, t + d);
        amp.connect(a.destination);
        let src: AudioScheduledSourceNode;
        if (b.noise) {
          const buf = a.createBuffer(1, Math.ceil(a.sampleRate * d), a.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
          const n = a.createBufferSource();
          n.buffer = buf;
          const bp = a.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = b.f;
          bp.Q.value = 1.4;
          n.connect(bp).connect(amp);
          src = n;
        } else {
          const o = a.createOscillator();
          o.type = b.type ?? "sine";
          o.frequency.setValueAtTime(b.f, t);
          if (b.to) o.frequency.exponentialRampToValueAtTime(b.to, t + d);
          o.connect(amp);
          src = o;
        }
        src.start(t);
        src.stop(t + d + 0.01);
      } catch {
        /* sound is a nicety; never let it break the block */
      }
    },
    [on],
  );
}


const TASKS: Item[] = [
  { id: "pricing", title: "Ship the pricing page", tag: "Design", colour: "#0a84ff" },
  { id: "marta", title: "Reply to Marta’s notes", tag: "Inbox", colour: "#f5a524" },
  { id: "video", title: "Record the launch video", tag: "Video", colour: "#e5484d" },
  { id: "studio", title: "Book the studio", tag: "Admin", colour: "#2f9e5f" },
];

/* ------------------------------------------------------------------- idle
   True while the block is on screen, nobody is pointing at it, nothing in
   it has focus and motion is welcome. The self-playing demo runs on it
   (silently). Delete the hook and its effect to switch the demo off. */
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

export default function ReorderList({ items = TASKS, title = "This week", tone = "#17181a", onReorder, autoplay = true, sound = true }: Props) {
  const loud = useBlip(sound);
  const hush = useRef(false); // true while the idle demo plays: it makes no sound
  const blip = useCallback<typeof loud>((b) => void (hush.current || loud(b)), [loud]);
  const [order, setOrder] = useState<Item[]>(items);
  const [lifted, setLifted] = useState<string | null>(null);
  const [aim, setAim] = useState<number | null>(null); // the slot the lifted row is over
  const [said, setSaid] = useState("");
  const rows = useRef(new Map<string, HTMLLIElement>());
  const handles = useRef(new Map<string, HTMLButtonElement>());
  const snapshot = useRef<Map<string, number> | null>(null);
  const drag = useRef<{ id: string; pointer: number; from: number; y0: number; slot: number; samples: [number, number][] } | null>(null);
  const kbd = useRef<{ id: string; from: number; original: Item[] } | null>(null);
  const reduced = useRef(false);
  const listId = useId();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  /* FLIP: note where every row is now, change the order, then play each row
     from where it was to where it lands. */
  const remember = () => {
    const m = new Map<string, number>();
    rows.current.forEach((el, id) => m.set(id, el.getBoundingClientRect().top));
    snapshot.current = m;
  };

  useLayoutEffect(() => {
    const before = snapshot.current;
    if (!before) return;
    snapshot.current = null;
    // No transitions while measuring, or we'd measure where rows were headed from.
    rows.current.forEach((el) => {
      el.style.transition = "none";
      el.style.removeProperty("--dy");
    });
    rows.current.forEach((el, id) => {
      const was = before.get(id);
      if (was === undefined) return;
      const delta = was - el.getBoundingClientRect().top;
      if (Math.abs(delta) < 0.5 || reduced.current) {
        el.style.transition = "";
        return;
      }
      const isLanding = el.dataset.landing === "true";
      const big = isLanding || el.getAttribute("data-lifted") === "true";
      el.style.transform = `translateY(${delta}px)${isLanding ? " scale(1.02) rotate(-.6deg)" : big ? " scale(1.02)" : ""}`;
      void el.offsetHeight; // commit the starting point before animating away from it
      el.style.transition = isLanding
        ? "transform 420ms cubic-bezier(.3, 1.35, .5, 1), box-shadow 300ms ease"
        : "transform 260ms cubic-bezier(.2, .8, .3, 1)";
      el.style.transform = "";
      const done = () => {
        el.style.transition = "";
        el.removeEventListener("transitionend", done);
      };
      el.addEventListener("transitionend", done);
    });
    // Focus can be lost when a row moves in the DOM; give it back to its handle.
    const k = kbd.current;
    if (k && document.activeElement !== handles.current.get(k.id)) handles.current.get(k.id)?.focus({ preventScroll: true });
  }, [order]);

  const commit = (next: Item[], landing: string | null) => {
    remember();
    rows.current.forEach((el, id) => (el.dataset.landing = String(id === landing)));
    setOrder(next);
  };

  const move = (list: Item[], from: number, to: number) => {
    const next = list.slice();
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    return next;
  };

  const n = order.length;
  const clampSlot = (i: number) => Math.max(0, Math.min(n - 1, i));

  // THE DEMO: left alone, a row lifts, the rank it is going to lights up,
  // and it lands there while the others slide out of its way. Silent.
  const box = useRef<HTMLDivElement>(null);
  const idle = useIdle(box, autoplay);
  hush.current = idle;
  const live = useRef({ order, commit });
  live.current = { order, commit };
  useEffect(() => {
    if (!idle) return;
    const hops: [number, number][] = [[3, 0], [1, 2], [0, 3], [2, 0], [3, 1]];
    let k = 0;
    let t = 0;
    let t2 = 0;
    const step = () => {
      const list = live.current.order;
      const [a, b] = hops[k++ % hops.length];
      const from = Math.min(a, list.length - 1);
      const to = Math.min(b, list.length - 1);
      const id = list[from].id;
      setLifted(id);
      setAim(to);
      t2 = window.setTimeout(() => {
        setLifted(null);
        setAim(null);
        live.current.commit(move(live.current.order, from, to), id);
      }, 520);
      t = window.setTimeout(step, 2400);
    };
    t = window.setTimeout(step, 1000);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
      setLifted(null);
      setAim(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idle]);

  /* ------------------------------------------------------- pointer */

  const onDown = (e: ReactPointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== 0 || kbd.current) return;
    const from = order.findIndex((x) => x.id === id);
    const el = rows.current.get(id);
    const next = rows.current.get(order[Math.min(n - 1, from + 1)].id);
    const prev = rows.current.get(order[Math.max(0, from - 1)].id);
    if (!el) return;
    // One slot = a row plus the gap under it.
    const slot = n > 1 ? Math.abs((next ?? el).offsetTop - (prev ?? el).offsetTop) / (from > 0 && from < n - 1 ? 2 : 1) : el.offsetHeight;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id, pointer: e.pointerId, from, y0: e.clientY, slot, samples: [[e.timeStamp, 0]] };
    el.style.transition = "";
    el.style.setProperty("--dy", "0px");
    setLifted(id);
    setAim(from);
    blip({ f: 700, to: 1050, d: 0.035, g: 0.03 });
  };

  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    let dy = e.clientY - d.y0;
    const lo = -d.from * d.slot;
    const hi = (n - 1 - d.from) * d.slot;
    // Past the first or last slot it resists.
    if (dy < lo) dy = lo - rubber(lo - dy, 22);
    else if (dy > hi) dy = hi + rubber(dy - hi, 22);
    d.samples.push([e.timeStamp, dy]);
    if (d.samples.length > 6) d.samples.shift();
    rows.current.get(d.id)?.style.setProperty("--dy", `${dy.toFixed(2)}px`);
    const over = clampSlot(Math.round(d.from + dy / d.slot));
    if (over !== aim) {
      blip({ f: 2600, d: 0.014, g: 0.022, noise: true });
      setAim(over);
    }
  };

  const onUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.pointer !== e.pointerId) return;
    drag.current = null;
    const last = d.samples[d.samples.length - 1][1];
    const v = velocity(d.samples); // px per ms
    // A flick carries it on, one row at most: aim where it would be 70ms from now.
    const settled = d.from + last / d.slot;
    const thrown = Math.abs(v) > 0.6 ? Math.max(-1, Math.min(1, (v * 70) / d.slot)) : 0;
    const to = clampSlot(Math.round(settled + thrown));
    const item = order[d.from];
    setLifted(null);
    setAim(null);
    blip({ f: 300, to: 170, d: 0.045, g: 0.04 });
    if (to === d.from) {
      // Back to its own slot: just let it fall into place.
      const el = rows.current.get(d.id);
      if (el && !reduced.current) {
        el.style.transition = "transform 380ms cubic-bezier(.3, 1.35, .5, 1), box-shadow 300ms ease";
        const clear = () => {
          el.style.transition = "";
          el.removeEventListener("transitionend", clear);
        };
        el.addEventListener("transitionend", clear);
      }
      el?.style.setProperty("--dy", "0px");
      return;
    }
    const next = move(order, d.from, to);
    commit(next, d.id);
    setSaid(`${item.title}, moved to position ${to + 1} of ${n}.`);
    onReorder?.(next);
  };

  /* ------------------------------------------------------ keyboard */

  const onKey = (e: ReactKeyboardEvent<HTMLButtonElement>, id: string) => {
    const i = order.findIndex((x) => x.id === id);
    const item = order[i];
    const k = kbd.current;
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!k) {
        kbd.current = { id, from: i, original: order };
        blip({ f: 700, to: 1050, d: 0.035, g: 0.03 });
        setLifted(id);
        setAim(i);
        setSaid(`Picked up ${item.title}, position ${i + 1} of ${n}. Use the arrow keys to move it, Space to drop, Escape to cancel.`);
      } else {
        kbd.current = null;
        blip({ f: 300, to: 170, d: 0.045, g: 0.04 });
        setLifted(null);
        setAim(null);
        setSaid(`Dropped ${item.title} at position ${i + 1} of ${n}.`);
        if (k.from !== i) onReorder?.(order);
      }
      return;
    }
    if (!k) return;
    if (e.key === "ArrowUp" || e.key === "ArrowDown") {
      e.preventDefault();
      const to = clampSlot(i + (e.key === "ArrowUp" ? -1 : 1));
      if (to === i) {
        setSaid(`${item.title} is already ${to === 0 ? "first" : "last"}.`);
        return;
      }
      commit(move(order, i, to), null);
      blip({ f: 2600, d: 0.014, g: 0.022, noise: true });
      setAim(to);
      setSaid(`${item.title}, position ${to + 1} of ${n}.`);
    } else if (e.key === "Escape") {
      e.preventDefault();
      kbd.current = null;
      commit(k.original, null);
      setLifted(null);
      setAim(null);
      setSaid(`Cancelled. ${item.title} is back at position ${k.from + 1} of ${n}.`);
    }
  };

  const onBlur = (id: string) => {
    const k = kbd.current;
    // Moving a row can blur its handle for a moment; only a real leave drops it.
    requestAnimationFrame(() => {
      if (!kbd.current || kbd.current !== k || k.id !== id) return;
      if (document.activeElement === handles.current.get(id)) return;
      kbd.current = null;
      setLifted(null);
      setAim(null);
      const i = order.findIndex((x) => x.id === id);
      if (k.from !== i) onReorder?.(order);
    });
  };

  // Rows between the lifted row's own slot and the slot it's over make room.
  const from = lifted && drag.current ? drag.current.from : null;
  const shiftFor = (i: number) => {
    if (from === null || aim === null || i === from) return 0;
    if (from < aim && i > from && i <= aim) return -1;
    if (aim < from && i >= aim && i < from) return 1;
    return 0;
  };

  return (
    <>
      <style>{css}</style>
      <div className="rol" ref={box} style={{ "--tone": tone } as CSSProperties}>
        <div className="rol-head rol-sr">
          <strong id={listId}>{title}</strong>
          <span>{n} tasks</span>
        </div>
        <div className="rol-body">
          <ol className="rol-ranks" aria-hidden>
            {order.map((_, i) => (
              <li key={i} data-aim={aim === i}>
                {i + 1}
              </li>
            ))}
          </ol>
          <ul className="rol-list" aria-labelledby={listId}>
            {order.map((it, i) => (
              <li
                key={it.id}
                ref={(el) => {
                  if (el) rows.current.set(it.id, el);
                  else rows.current.delete(it.id);
                }}
                className="rol-row"
                data-lifted={lifted === it.id}
                data-kbd={lifted === it.id && !drag.current}
                style={{ "--c": it.colour, "--s": shiftFor(i) } as CSSProperties}
              >
                <span className="rol-dot" aria-hidden />
                <span className="rol-title">{it.title}</span>
                <span className="rol-tag">{it.tag}</span>
                <button
                  ref={(el) => {
                    if (el) handles.current.set(it.id, el);
                    else handles.current.delete(it.id);
                  }}
                  type="button"
                  className="rol-handle"
                  aria-label={`Reorder ${it.title}, position ${i + 1} of ${n}`}
                  aria-pressed={lifted === it.id}
                  aria-describedby={`${listId}-help`}
                  onPointerDown={(e) => onDown(e, it.id)}
                  onPointerMove={onMove}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onKeyDown={(e) => onKey(e, it.id)}
                  onBlur={() => onBlur(it.id)}
                >
                  <svg width="12" height="18" viewBox="0 0 12 18" aria-hidden>
                    {[3, 9, 15].map((y) => (
                      <g key={y}>
                        <circle cx="3" cy={y} r="1.6" />
                        <circle cx="9" cy={y} r="1.6" />
                      </g>
                    ))}
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <span id={`${listId}-help`} className="rol-sr">
          Press Space to pick up, arrow keys to move, Space to drop.
        </span>
        <span className="rol-sr" aria-live="assertive">
          {said}
        </span>
      </div>
    </>
  );
}

/* ------------------------------------------------------------ helpers */

function rubber(d: number, c: number) {
  return c * (1 - 1 / (d / c + 1));
}

function velocity(s: [number, number][]) {
  if (s.length < 2) return 0;
  const [t0, y0] = s[0];
  const [t1, y1] = s[s.length - 1];
  const dt = t1 - t0;
  return dt > 0 && dt < 160 ? (y1 - y0) / dt : 0;
}

const css = `
.rol {
  width: 336px;
  max-width: 100%;
  box-sizing: border-box;
  padding: 0;
  color: #17181a;
  font-family: inherit;
}
.rol-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 10px 10px 10px 12px;
}
.rol-head strong { font-size: 15px; font-weight: 600; letter-spacing: -0.015em; }
.rol-head span {
  font: 500 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .06em;
  text-transform: uppercase;
  color: rgb(23 24 26 / .45);
}
.rol-body { display: grid; grid-template-columns: 22px minmax(0, 1fr); }
.rol-ranks, .rol-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.rol-ranks li {
  height: 50px;
  display: grid;
  place-items: center;
  font: 500 11px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  color: rgb(23 24 26 / .32);
  transition: color 160ms ease, transform 260ms cubic-bezier(.3, 1.4, .5, 1);
}
.rol-ranks li[data-aim="true"] { color: var(--tone); transform: scale(1.25); font-weight: 600; }

.rol-row {
  --s: 0;
  --dy: 0px;
  position: relative;
  height: 50px;
  box-sizing: border-box;
  display: grid;
  /* minmax(0, …): a long title ellipsizes instead of pushing the row out of the card */
  grid-template-columns: 8px minmax(0, 1fr) auto 32px;
  align-items: center;
  gap: 10px;
  padding: 0 4px 0 12px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 0 0 1px rgb(23 24 26 / .07), 0 1px 1px rgb(23 24 26 / .04);
  transform: translateY(calc(var(--s) * 48px));
  transition: transform 240ms cubic-bezier(.2, .8, .3, 1), box-shadow 240ms ease;
  z-index: 1;
}
.rol-row[data-lifted="true"] {
  z-index: 3;
  transform: translateY(var(--dy)) scale(1.02);
  transition: box-shadow 200ms ease;
  box-shadow:
    0 0 0 1.5px var(--tone),
    0 2px 4px rgb(23 24 26 / .08),
    0 18px 32px -14px rgb(23 24 26 / .42);
}
.rol-row[data-lifted="true"]:not([data-kbd="true"]) { transform: translateY(var(--dy)) scale(1.02) rotate(-.6deg); }
.rol-row[data-kbd="true"] { transition: transform 240ms cubic-bezier(.2, .8, .3, 1), box-shadow 200ms ease; }
.rol-row[data-landing="true"] { z-index: 2; }
.rol-dot { width: 8px; height: 8px; border-radius: 3px; background: var(--c); }
.rol-title {
  font-size: 15px;
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.rol-tag {
  font: 500 10px/1 ui-monospace, "SF Mono", Menlo, monospace;
  letter-spacing: .04em;
  text-transform: uppercase;
  color: rgb(23 24 26 / .42);
}
.rol-handle {
  width: 32px;
  height: 36px;
  display: grid;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: rgb(23 24 26 / .32);
  cursor: grab;
  touch-action: none;
  transition: color 150ms ease, background-color 150ms ease;
}
.rol-handle svg { fill: currentColor; }
.rol-handle:hover, .rol-row[data-lifted="true"] .rol-handle {
  color: var(--tone);
  background: color-mix(in srgb, var(--tone) 9%, transparent);
}
.rol-row[data-lifted="true"] .rol-handle { cursor: grabbing; }
.rol-handle:focus-visible { outline: 2px solid var(--tone); outline-offset: -2px; }
.rol-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .rol-row, .rol-row[data-kbd="true"], .rol-ranks li { transition: none; }
  .rol-row[data-lifted="true"] { transform: translateY(var(--dy)); }
}
`;
