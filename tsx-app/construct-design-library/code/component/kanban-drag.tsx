"use client";
// Construct Design · kanban-drag. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=kanban-drag

/**
 * KANBAN DRAG
 *
 * A board with nothing around it: three lanes on the page and a handful of
 * cards big enough to grab. Pick one up and it comes off the board, a little
 * bigger with a deep shadow, and leans into the direction you carry it, the
 * faster the further, like a card in your hand. The lane under it opens a
 * gap where it would land, the other cards spring aside, and the counts in
 * the headers tick as it crosses. Let go and it drops into the gap, presses
 * in for a beat and lies flat. A card that lands in Done draws its check.
 *
 * Left alone, the board works itself: a card lifts, arcs over to the next
 * lane and lands, one after another, and stops the moment you arrive.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <KanbanDrag accent="#ff4d8d" onMove={(id, column, index) => save(id, column, index)} />
 *
 * Props
 *   accent    the gap, the lifted card's ring and the "Doing" dot   "#ff4d8d"
 *   tilt      how far a moving card leans, in degrees               6
 *   autoplay  moves cards by itself while nobody is on it           true
 *   onMove    called with the card's id, its new column and index
 *   sound     a lift when a card comes up, a tick each time the gap moves, a soft
 *             knock when it lands (never from autoplay; silent under
 *             <html data-cd-mute="1">)                              true
 *
 * The cards are fixed data at the top (CARDS); the columns are COLUMNS.
 *
 * Keyboard: Tab to a card, Space or Enter picks it up, ←/→ move it between
 * columns, ↑/↓ move it within one, Space or Enter puts it down, Escape puts
 * it back where it was. Every move is announced. Touch: press and drag.
 * Reduced motion: no autoplay, tilt or springs; cards move straight to their place.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent, type PointerEvent as ReactPointerEvent, type RefObject } from "react";

type Props = {
  accent?: string;
  tilt?: number;
  autoplay?: boolean;
  onMove?: (id: string, column: number, index: number) => void;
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


type Tag = "Web" | "Design" | "Copy" | "iOS";
type Card = { id: string; title: string; tag: Tag; who: string };

const COLUMNS = ["To do", "Doing", "Done"];
const CARDS: Card[] = [
  { id: "pricing", title: "Pricing", tag: "Web", who: "AK" },
  { id: "icon", title: "App icon", tag: "Design", who: "MS" },
  { id: "login", title: "Login bug", tag: "iOS", who: "AK" },
  { id: "email", title: "Changelog", tag: "Copy", who: "TD" },
  { id: "onboarding", title: "Onboarding", tag: "Design", who: "MS" },
];
const START: string[][] = [["pricing", "icon"], ["login", "email"], ["onboarding"]];
const TAGS: Record<Tag, string> = { Web: "#2f80ff", Design: "#ff4d8d", Copy: "#12a37a", iOS: "#f59e0b" };
const PEOPLE: Record<string, string> = { AK: "#2f80ff", MS: "#ff8a3d", TD: "#18181b" };

// The board's geometry, in px.
const BW = 396;
const PAD = 0;
const CGAP = 8;
const CW = (BW - PAD * 2 - CGAP * 2) / 3;
const HEAD = 38;
const CH = 58; // a card's height
const PITCH = 66;
const BH = 250;
const INSET = 6;
const colX = (c: number) => PAD + c * (CW + CGAP);
// More than four in a column: they overlap a little, like a stack.
const pitchFor = (n: number) => (n > 4 ? (BH - PAD * 2 - HEAD - CH - 6) / (n - 1) : PITCH);
const slot = (c: number, i: number, n: number) => ({ x: colX(c) + INSET, y: PAD + HEAD + i * pitchFor(n) });

type Drag = {
  id: string;
  pid: number;
  from: [number, number];
  dx: number; // where in the card it was grabbed
  dy: number;
  x: number; // the card's top-left, in board px
  y: number;
  started: boolean;
  sx: number;
  sy: number;
};

export default function KanbanDrag({ accent = "#ff4d8d", tilt = 6, autoplay = true, onMove, sound = true }: Props) {
  const blip = useBlip(sound);
  const [cols, setCols] = useState<string[][]>(START);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [lean, setLean] = useState(0);
  const [over, setOver] = useState<[number, number] | null>(null); // where it would land
  const [held, setHeld] = useState<{ id: string; from: [number, number] } | null>(null); // keyboard
  const [landing, setLanding] = useState<string | null>(null);
  const [said, setSaid] = useState("");
  const board = useRef<HTMLDivElement>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastMove = useRef<{ x: number; t: number }>({ x: 0, t: 0 });
  const leanRaf = useRef(0);
  const velocity = useRef(0); // sideways speed of the hand, px per ms
  const leanNow = useRef(0);
  const reduced = useRef(false);
  const idle = useIdle(board, autoplay);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      cancelAnimationFrame(leanRaf.current);
    };
  }, []);

  useEffect(() => {
    if (!landing) return;
    const t = window.setTimeout(() => setLanding(null), 480);
    return () => clearTimeout(t);
  }, [landing]);

  const where = (id: string, list = cols): [number, number] => {
    for (let c = 0; c < list.length; c++) {
      const i = list[c].indexOf(id);
      if (i >= 0) return [c, i];
    }
    return [0, 0];
  };
  const title = (id: string) => CARDS.find((k) => k.id === id)?.title ?? id;
  const move = (list: string[][], id: string, c: number, i: number) => {
    const next = list.map((col) => col.filter((x) => x !== id));
    next[c].splice(Math.min(i, next[c].length), 0, id);
    return next;
  };

  /* ------------------------------------------------------------- pointer */
  const local = (e: { clientX: number; clientY: number }) => {
    const r = board.current!.getBoundingClientRect();
    const k = r.width / BW; // in case the board is scaled
    return { x: (e.clientX - r.left) / k, y: (e.clientY - r.top) / k };
  };

  const target = (x: number, y: number, id: string): [number, number] => {
    const cx = x + (CW - INSET * 2) / 2;
    let c = 0;
    let best = Infinity;
    for (let k = 0; k < 3; k++) {
      const d = Math.abs(cx - (colX(k) + CW / 2));
      if (d < best) {
        best = d;
        c = k;
      }
    }
    const rest = cols[c].filter((x2) => x2 !== id);
    const p = pitchFor(rest.length + 1);
    const i = Math.max(0, Math.min(rest.length, Math.round((y - PAD - HEAD) / p)));
    return [c, i];
  };

  const onDown = (e: ReactPointerEvent<HTMLButtonElement>, id: string) => {
    if (e.button !== 0 || held) return;
    const [c, i] = where(id);
    const s = slot(c, i, cols[c].length);
    const p = local(e);
    setDrag({ id, pid: e.pointerId, from: [c, i], dx: p.x - s.x, dy: p.y - s.y, x: s.x, y: s.y, started: false, sx: e.clientX, sy: e.clientY });
  };

  const onMoveP = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag;
    if (!d || d.pid !== e.pointerId) return;
    if (!d.started) {
      if (Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 4) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      lastMove.current = { x: e.clientX, t: e.timeStamp };
      blip({ f: 700, to: 1050, d: 0.035, g: 0.03 });
      startLean();
    }
    const p = local(e);
    const x = Math.max(-20, Math.min(BW - CW + 20, p.x - d.dx));
    const y = Math.max(-10, Math.min(BH - CH + 10, p.y - d.dy));
    // the lean follows the sideways speed
    const dt = Math.max(1, e.timeStamp - lastMove.current.t);
    velocity.current = (e.clientX - lastMove.current.x) / dt;
    lastMove.current = { x: e.clientX, t: e.timeStamp };
    setDrag({ ...d, x, y, started: true });
    const t = target(x, y, d.id);
    if (!over || over[0] !== t[0] || over[1] !== t[1]) {
      if (over) blip({ f: 2600, d: 0.014, g: 0.022, noise: true });
      setOver(t);
    }
  };

  // The lean: a spring toward the speed, so it eases in and settles back to flat.
  const startLean = () => {
    cancelAnimationFrame(leanRaf.current);
    if (reduced.current) return;
    let v = 0;
    let last = performance.now();
    const tick = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      const want = Math.max(-1, Math.min(1, velocity.current * 0.9)) * tilt;
      velocity.current *= Math.exp(-dt * 9); // a still hand stops leaning
      v += (-220 * (leanNow.current - want) - 2 * 0.6 * Math.sqrt(220) * v) * dt;
      leanNow.current += v * dt;
      setLean(Math.round(leanNow.current * 10) / 10);
      leanRaf.current = requestAnimationFrame(tick);
    };
    leanRaf.current = requestAnimationFrame(tick);
  };
  const stopLean = () => {
    cancelAnimationFrame(leanRaf.current);
    leanNow.current = 0;
    velocity.current = 0;
    setLean(0);
  };

  const onUp = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const d = drag;
    if (!d || d.pid !== e.pointerId) return;
    stopLean();
    setDrag(null);
    setOver(null);
    if (!d.started) return;
    blip({ f: 300, to: 170, d: 0.045, g: 0.04 });
    const [c, i] = target(d.x, d.y, d.id);
    setLanding(d.id);
    setCols((list) => move(list, d.id, c, i));
    if (c !== d.from[0] || i !== d.from[1]) {
      onMove?.(d.id, c, i);
      setSaid(`${title(d.id)} moved to ${COLUMNS[c]}, position ${i + 1}.`);
    }
  };

  /* ------------------------------------------------------------ keyboard */
  const onKey = (e: ReactKeyboardEvent<HTMLButtonElement>, id: string) => {
    const [c, i] = where(id);
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (e.repeat) return;
      if (held?.id === id) {
        blip({ f: 300, to: 170, d: 0.045, g: 0.04 });
        setHeld(null);
        setLanding(id);
        onMove?.(id, c, i);
        setSaid(`${title(id)} dropped in ${COLUMNS[c]}, position ${i + 1} of ${cols[c].length}.`);
      } else if (!held) {
        blip({ f: 700, to: 1050, d: 0.035, g: 0.03 });
        setHeld({ id, from: [c, i] });
        setSaid(`${title(id)} picked up from ${COLUMNS[c]}. Arrow keys move it, Space drops it, Escape cancels.`);
      }
      return;
    }
    if (e.key === "Escape" && held?.id === id) {
      e.preventDefault();
      setCols((list) => move(list, id, held.from[0], held.from[1]));
      setHeld(null);
      setSaid(`${title(id)} put back in ${COLUMNS[held.from[0]]}.`);
      return;
    }
    if (held?.id !== id) return;
    let nc = c;
    let ni = i;
    if (e.key === "ArrowLeft") nc = Math.max(0, c - 1);
    else if (e.key === "ArrowRight") nc = Math.min(2, c + 1);
    else if (e.key === "ArrowUp") ni = Math.max(0, i - 1);
    else if (e.key === "ArrowDown") ni = Math.min(cols[c].length - 1, i + 1);
    else return;
    e.preventDefault();
    if (nc !== c) ni = Math.min(i, cols[nc].length);
    if (nc === c && ni === i) return;
    blip({ f: 2600, d: 0.014, g: 0.022, noise: true });
    setCols((list) => move(list, id, nc, ni));
    setSaid(`${COLUMNS[nc]}, position ${ni + 1}.`);
    requestAnimationFrame(() => buttons.current[id]?.focus());
  };

  /* ------------------------------------------------------------ autoplay
     The board works itself while nobody is on it: the top card of the
     fullest lane lifts, arcs over to the next lane and lands. It is the same
     drag a hand makes (same lift, lean, gap and landing), with no sound and
     no onMove. Remove this effect and useIdle if you don't want it. */
  useEffect(() => {
    if (!idle) return;
    let raf = 0;
    let c = 0;
    for (let k = 1; k < 3; k++) if (cols[k].length > cols[c].length) c = k;
    const id = cols[c][0];
    const nc = (c + 1) % 3;
    const a = slot(c, 0, cols[c].length);
    const b = slot(nc, 0, cols[nc].length + 1);
    const base: Drag = { id, pid: -1, from: [c, 0], dx: 0, dy: 0, x: a.x, y: a.y, started: true, sx: 0, sy: 0 };
    const LIFT = 260;
    const FLY = 880;
    const wait = window.setTimeout(() => {
      const t0 = performance.now();
      let px = a.x;
      let pt = t0;
      setDrag(base);
      setOver([c, 0]);
      startLean();
      const tick = (now: number) => {
        const t = Math.max(0, Math.min(1, (now - t0 - LIFT) / FLY));
        const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        const x = a.x + (b.x - a.x) * e;
        const y = a.y + (b.y - a.y) * e - Math.sin(Math.PI * e) * 30;
        velocity.current = (x - px) / Math.max(1, now - pt);
        px = x;
        pt = now;
        setDrag({ ...base, x, y });
        setOver(e < 0.5 ? [c, 0] : [nc, 0]);
        if (t < 1) raf = requestAnimationFrame(tick);
        else {
          stopLean();
          setDrag(null);
          setOver(null);
          setLanding(id);
          setCols((list) => move(list, id, nc, 0));
        }
      };
      raf = requestAnimationFrame(tick);
    }, 1200);
    return () => {
      clearTimeout(wait);
      cancelAnimationFrame(raf);
      // someone arrived mid-flight: the card goes back where it was
      setDrag((d) => {
        if (d?.pid !== -1) return d;
        stopLean();
        setOver(null);
        return null;
      });
    };
  }, [idle, cols]); // eslint-disable-line react-hooks/exhaustive-deps

  /* ------------------------------------------------------- the layout */
  // While dragging, the columns show the board as it would be if you let go
  // now: the card taken out, a gap where it would land.
  const view = drag?.started && over ? move(cols, drag.id, over[0], over[1]) : cols;
  const counts = view.map((c) => c.length);
  const lifted = drag?.started ? drag.id : held?.id ?? null;
  const gap = drag?.started && over ? slot(over[0], over[1], view[over[0]].length) : null;

  return (
    <>
      <style>{css}</style>
      <div ref={board} className="kbd" style={{ "--kbd-accent": accent } as CSSProperties} data-dragging={!!drag?.started}>
        {COLUMNS.map((name, c) => (
          <div key={name} className="kbd-col" style={{ left: colX(c) }} data-over={over?.[0] === c && !!drag?.started}>
            <div className="kbd-colhead">
              <i data-c={c} aria-hidden />
              <span>{name}</span>
              <b key={counts[c]} aria-label={`${counts[c]} cards`}>
                {counts[c]}
              </b>
            </div>
          </div>
        ))}

        {gap && <div className="kbd-gap" style={{ transform: `translate(${gap.x}px, ${gap.y}px)` }} aria-hidden />}

        <ul className="kbd-cards" aria-label="Board">
          {CARDS.map((k) => {
            const [c, i] = where(k.id, view);
            const s = slot(c, i, view[c].length);
            const isDrag = drag?.started && drag.id === k.id;
            const x = isDrag ? drag.x : s.x;
            const y = isDrag ? drag.y : s.y;
            const done = c === 2;
            const isHeld = held?.id === k.id;
            return (
              <li
                key={k.id}
                className="kbd-card"
                data-drag={!!isDrag}
                data-held={isHeld}
                data-lifted={lifted === k.id}
                data-landing={landing === k.id}
                data-done={done}
                style={
                  {
                    "--x": `${x}px`,
                    "--y": `${y}px`,
                    "--r": `${isDrag ? lean : 0}deg`,
                    zIndex: lifted === k.id || landing === k.id ? 40 : 10 + i,
                  } as CSSProperties
                }
              >
                <button
                  ref={(el) => {
                    buttons.current[k.id] = el;
                  }}
                  type="button"
                  className="kbd-face"
                  aria-pressed={isHeld}
                  aria-label={`${k.title}, ${k.tag}, in ${COLUMNS[c]}, ${i + 1} of ${view[c].length}. Space to ${isHeld ? "drop" : "pick up"}.`}
                  onPointerDown={(e) => onDown(e, k.id)}
                  onPointerMove={onMoveP}
                  onPointerUp={onUp}
                  onPointerCancel={onUp}
                  onKeyDown={(e) => onKey(e, k.id)}
                  onBlur={() => {
                    if (held?.id === k.id) {
                      setHeld(null);
                    }
                  }}
                >
                  <span className="kbd-title">
                    <svg className="kbd-check" width="12" height="12" viewBox="0 0 24 24" aria-hidden>
                      <circle cx="12" cy="12" r="11" />
                      <path d="M7 12.5l3.2 3.2L17 9" />
                    </svg>
                    <span>{k.title}</span>
                  </span>
                  <span className="kbd-meta">
                    <span className="kbd-tag" style={{ "--t": TAGS[k.tag] } as CSSProperties}>
                      {k.tag}
                    </span>
                    <span className="kbd-who" style={{ "--p": PEOPLE[k.who] } as CSSProperties} aria-hidden>
                      {k.who}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <span className="kbd-sr" role="status" aria-live="assertive">
          {said}
        </span>
      </div>
    </>
  );
}

const css = `
.kbd {
  --kbd-accent: #ff4d8d;
  --kbd-spring: cubic-bezier(.3, 1.45, .5, 1);
  position: relative;
  box-sizing: border-box;
  width: ${BW}px;
  height: ${BH}px;
  color: #17181a;
  font-family: inherit;
  user-select: none;
  -webkit-user-select: none;
  -webkit-tap-highlight-color: transparent;
}
.kbd *, .kbd *::before, .kbd *::after { box-sizing: border-box; }
.kbd[data-dragging="true"] { cursor: grabbing; }

/* a lane is only a trough in the page, no board around the three */
.kbd-col {
  position: absolute; top: 0; bottom: 0; width: ${CW}px;
  border-radius: 20px;
  background: rgb(0 0 0 / .035);
  transition: background-color 220ms ease, box-shadow 220ms ease, transform 420ms var(--kbd-spring);
}
.kbd-col[data-over="true"] {
  background: color-mix(in srgb, var(--kbd-accent) 7%, rgb(0 0 0 / .03));
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--kbd-accent) 22%, transparent);
  transform: scale(1.015);
}
.kbd-colhead {
  display: flex; align-items: center; gap: 7px;
  height: ${HEAD}px; padding: 2px 12px 0 13px;
  font-size: 12.5px; font-weight: 500; letter-spacing: -0.005em; color: #5d5d5a;
}
.kbd-colhead i { width: 6px; height: 6px; border-radius: 99px; flex: none; background: #a3a3a0; }
.kbd-colhead i[data-c="1"] { background: var(--kbd-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--kbd-accent) 18%, transparent); }
.kbd-colhead i[data-c="2"] { background: #12a37a; }
.kbd-colhead b {
  margin-left: auto;
  display: block;
  font-size: 12px; font-weight: 500; font-variant-numeric: tabular-nums;
  color: #a3a3a0;
  animation: kbd-count 420ms var(--kbd-spring);
}
@keyframes kbd-count { from { transform: translateY(-9px) scale(.6); opacity: 0; } }

/* the gap where the card would land */
.kbd-gap {
  position: absolute; left: 0; top: 0; z-index: 5;
  width: ${CW - INSET * 2}px; height: ${CH}px;
  border-radius: 14px;
  background: color-mix(in srgb, var(--kbd-accent) 10%, transparent);
  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--kbd-accent) 45%, transparent);
  transition: transform 340ms var(--kbd-spring);
  animation: kbd-gap 260ms var(--kbd-spring);
}
@keyframes kbd-gap { from { opacity: 0; scale: .9; } }

.kbd-cards { list-style: none; margin: 0; padding: 0; }
.kbd-card {
  position: absolute; left: 0; top: 0;
  width: ${CW - INSET * 2}px; height: ${CH}px;
  transform: translate(var(--x), var(--y)) rotate(var(--r));
  transition: transform 520ms var(--kbd-spring);
}
/* in the hand: no transition (it follows the pointer), only the lean */
.kbd-card[data-drag="true"] { transition: none; }
.kbd-face {
  position: relative;
  display: flex; flex-direction: column; justify-content: space-between;
  width: 100%; height: 100%;
  padding: 10px 10px 9px 12px;
  border: 0; border-radius: 14px;
  background: #fff;
  color: inherit; font: inherit; text-align: left;
  cursor: grab;
  touch-action: none;
  box-shadow:
    0 0 0 1px rgb(0 0 0 / .05),
    0 1px 1px rgb(0 0 0 / .04),
    0 3px 6px -3px rgb(0 0 0 / .1);
  transition: transform 300ms var(--kbd-spring), box-shadow 260ms ease;
}
.kbd-face:active { cursor: grabbing; }
.kbd-face:focus-visible { outline: 2px solid var(--kbd-accent); outline-offset: 2px; }
.kbd-card[data-lifted="true"] .kbd-face {
  transform: scale(1.07);
  box-shadow:
    0 0 0 1.5px color-mix(in srgb, var(--kbd-accent) 70%, transparent),
    0 2px 4px rgb(0 0 0 / .06),
    0 20px 30px -12px rgb(0 0 0 / .3),
    0 34px 50px -22px rgb(0 0 0 / .25);
}
/* landing: it presses into the board for a beat */
.kbd-card[data-landing="true"] .kbd-face { animation: kbd-land 460ms var(--kbd-spring); }
@keyframes kbd-land { 0% { transform: scale(1.07); } 40% { transform: scale(.94, .9); } 100% { transform: scale(1); } }

.kbd-title { display: flex; align-items: center; gap: 6px; min-width: 0; font-size: 13.5px; line-height: 1.2; font-weight: 500; letter-spacing: -0.012em; }
.kbd-title > span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color 240ms ease; }
.kbd-check { display: block; flex: none; width: 0; margin-right: -6px; overflow: visible; transition: width 340ms var(--kbd-spring), margin 340ms var(--kbd-spring); }
.kbd-check circle { fill: #12a37a; transform-origin: 12px 12px; transform: scale(0); transition: transform 380ms cubic-bezier(.3, 1.8, .5, 1) 120ms; }
.kbd-check path { fill: none; stroke: #fff; stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 16; stroke-dashoffset: 16; transition: stroke-dashoffset 280ms ease 300ms; }
.kbd-card[data-done="true"] .kbd-check { width: 13px; margin-right: 0; }
.kbd-card[data-done="true"] .kbd-check circle { transform: scale(1); }
.kbd-card[data-done="true"] .kbd-check path { stroke-dashoffset: 0; }
.kbd-card[data-done="true"] .kbd-title > span { color: #8a8a86; }

.kbd-meta { display: flex; align-items: center; justify-content: space-between; }
/* the tag is a dot of its colour and a quiet word, not a pastel chip */
.kbd-tag {
  display: inline-flex; align-items: center; gap: 5px;
  color: #8a8a86;
  font-size: 11.5px; font-weight: 400; letter-spacing: 0;
}
.kbd-tag::before { content: ""; width: 6px; height: 6px; border-radius: 2px; background: var(--t); }
.kbd-who {
  display: grid; place-items: center;
  width: 20px; height: 20px; border-radius: 99px;
  background: var(--p); color: #fff;
  font-size: 8px; font-weight: 600; letter-spacing: .02em;
}

.kbd-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .kbd-card, .kbd-gap, .kbd-face, .kbd-col, .kbd-check, .kbd-check circle, .kbd-check path { transition: none; }
  .kbd-colhead b, .kbd-gap, .kbd-card[data-landing="true"] .kbd-face { animation: none; }
  .kbd-card[data-lifted="true"] .kbd-face, .kbd-col[data-over="true"] { transform: none; }
}
`;

/**
 * Idle means: on screen, nobody pointing at it, no keyboard focus inside,
 * and motion is welcome. Comes back 2.5s after someone leaves.
 */
function useIdle(ref: RefObject<HTMLDivElement | null>, enabled: boolean) {
  const [idle, setIdle] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = false;
    let over = false;
    let focused = false;
    let t = 0;
    const update = () => setIdle(seen && !over && !focused && !mq.matches);
    const later = () => {
      clearTimeout(t);
      t = window.setTimeout(update, 2500);
    };
    const io = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([e]) => { seen = e.isIntersecting; update(); });
    if (io) io.observe(el);
    else seen = true;
    const enter = () => { over = true; clearTimeout(t); update(); };
    const exit = () => { over = false; later(); };
    const fin = () => { focused = true; clearTimeout(t); update(); };
    const fout = (e: FocusEvent) => { focused = el.contains(e.relatedTarget as Node | null); later(); };
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", exit);
    el.addEventListener("focusin", fin);
    el.addEventListener("focusout", fout);
    update();
    return () => {
      io?.disconnect();
      clearTimeout(t);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", exit);
      el.removeEventListener("focusin", fin);
      el.removeEventListener("focusout", fout);
      setIdle(false);
    };
  }, [ref, enabled]);
  return idle;
}
