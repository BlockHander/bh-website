"use client";
// Construct Design · notes. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=notes

/**
 * NOTES · iPhone app screen (Productivity)
 *
 * A note that is not a page of text: it is a small board of chunky tiles you
 * throw around. "Studio move" is seven blocks, each its own object: the van's
 * times on a black tile, the days left on a highlighter-coloured one, a
 * checklist, the boxes packed, a voice memo, the floor plan, a line that must
 * not be missed. Tiles have a real edge and a contact shadow, like keycaps.
 *
 * Pick a tile up: it lifts, leans with the speed of your hand, and the others
 * part and close around it with springs. Let go and it keeps its momentum,
 * overshoots and lands with a thock. Flick it upward and it flies to the top
 * of the note (pinned). Tick the checklist: the tick draws, the line is struck
 * through, the count rolls; tick the last one and "All done" is stamped on it.
 * Pack or unpack a box, play the memo, Tidy the board, Undo a move.
 *
 * Left alone, Inês is in the note too: her cursor picks tiles up and moves
 * them, Marco packs another box, the countdown runs. It stops when you touch.
 *
 * One file, React only. System font.
 *
 *   <Notes />
 *   <Notes accent="#9fd8ff" />
 *
 * Props
 *   accent  the highlighter: the countdown tile, marks, ticks        "#e4ff3a"
 *   sound   pick-up tick, slot ticks, the thock, the pencil, stamp   true
 *
 * Root is the 393×852 screen with its own status bar and home indicator.
 * Keyboard: Tab to a tile, Space picks it up, arrows move it through the
 * board, Space drops it (Escape too). Everything inside a tile is a button.
 * Reduced motion: tiles change places without springs; nothing plays itself.
 */

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type MouseEvent as RMouseEvent, type PointerEvent as RPointerEvent, type ReactNode } from "react";

type Props = {
  accent?: string;
  sound?: boolean;
};

// Layout effects warn during server rendering on older Reacts; this one is only needed in the browser.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const COLW = 175.5, GAP = 10, U = 103, ROWS = 5;
const SPAN: Record<string, [number, number]> = { van: [2, 1], days: [1, 1], todo: [1, 2], memo: [1, 1], plan: [1, 1], boxes: [1, 1], line: [2, 1] };
const LABEL: Record<string, string> = { van: "The van", days: "Days left", todo: "Before Saturday", memo: "Voice memo", plan: "Floor plan", boxes: "Boxes packed", line: "Fragile" };
const FIRST = ["van", "days", "todo", "memo", "plan", "boxes", "line"];
const BY_KIND = ["days", "todo", "boxes", "van", "memo", "plan", "line"];
// What Inês does while you watch: move a tile to a place in the note.
const INES: [string, number][] = [["plan", 3], ["boxes", 1], ["line", 0], ["days", 2], ["van", 0], ["memo", 4], ["todo", 2], ["line", 6]];
const TODO = ["Book the van", "Label the boxes", "Keys to Marco", "Cancel the Wi-Fi"];
const WAVE = [5, 9, 14, 8, 17, 22, 12, 7, 15, 20, 11, 6, 13, 18, 9, 5, 12, 16, 8, 4, 10, 14, 7, 5];

type Box = { x: number; y: number; w: number; h: number };
// Two columns; a tile goes into the shorter one, a wide tile under both.
function pack(order: string[]) {
  const pos: Record<string, Box> = {};
  let a = 0, b = 0;
  for (const id of order) {
    const [w, h] = SPAN[id];
    const right = w === 1 && b < a;
    const row = w === 2 ? Math.max(a, b) : right ? b : a;
    pos[id] = { x: right ? COLW + GAP : 0, y: row * (U + GAP), w: w === 2 ? COLW * 2 + GAP : COLW, h: h * U + (h - 1) * GAP };
    if (w === 2) a = b = row + h;
    else if (right) b += h;
    else a += h;
  }
  return { pos, rows: Math.max(a, b) };
}
const moved = (order: string[], id: string, to: number) => {
  const rest = order.filter((x) => x !== id);
  rest.splice(Math.max(0, Math.min(rest.length, to)), 0, id);
  return rest;
};

export default function Notes({ accent = "#e4ff3a", sound = true }: Props) {
  const [order, setOrder] = useState<string[]>(FIRST);
  const [held, setHeld] = useState<string | null>(null); // under your finger, or picked up with Space
  const [base, setBase] = useState<{ id: string; x: number; y: number } | null>(null); // where the flying tile's slot is frozen
  const [calm, setCalm] = useState<string | null>(null); // just landed: no transition for a moment
  const [landed, setLanded] = useState<string | null>(null);
  const [remote, setRemote] = useState<string | null>(null);
  const [cursor, setCursor] = useState<string | null>(null);
  const [checks, setChecks] = useState<boolean[]>([true, true, false, false]);
  const [stamped, setStamped] = useState(false);
  const [boxes, setBoxes] = useState(23);
  const [playing, setPlaying] = useState<number | null>(null); // seconds into the memo
  const [left, setLeft] = useState(4 * 86400 + 23 * 3600 + 18 * 60 + 52); // to Sat 22 Nov, 9:00
  const [past, setPast] = useState<string[][]>([]);
  const [stagger, setStagger] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const offs = useRef<Record<string, HTMLDivElement | null>>({});
  const g = useRef<{ id: string; sx: number; sy: number; x0: number; y0: number; x: number; y: number; vx: number; vy: number; t: number; k: number; on: boolean; from: string[] } | null>(null);
  const live = useRef(order);
  const skipClick = useRef(false);
  const raf = useRef(0);
  const hot = useRef(0);
  const timers = useRef<number[]>([]);
  const play = useSound(sound);
  live.current = order;

  const layout = useMemo(() => pack(order), [order]);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  useEffect(() => () => { timers.current.forEach((t) => window.clearTimeout(t)); cancelAnimationFrame(raf.current); }, []);
  const touch = () => (hot.current = Date.now());

  // A tile that has just landed gives its offset back in the same frame its slot catches up.
  useIsoLayoutEffect(() => {
    if (!base && calm && offs.current[calm]) offs.current[calm]!.style.transform = "";
  }, [base, calm]);

  /* ---- pick up, carry, throw ---- */
  const down = (e: RPointerEvent<HTMLDivElement>, id: string) => {
    touch();
    if (base || (e.pointerType === "mouse" && e.button !== 0)) return;
    const k = (root.current?.getBoundingClientRect().width ?? 393) / 393 || 1;
    const p = layout.pos[id];
    g.current = { id, sx: e.clientX, sy: e.clientY, x0: p.x, y0: p.y, x: p.x, y: p.y, vx: 0, vy: 0, t: e.timeStamp, k, on: false, from: order };
    skipClick.current = false;
  };
  const move = (e: RPointerEvent<HTMLDivElement>) => {
    const s = g.current;
    if (!s) return;
    const dx = (e.clientX - s.sx) / s.k, dy = (e.clientY - s.sy) / s.k;
    if (!s.on) {
      if (Math.hypot(dx, dy) < 6) return;
      s.on = true;
      skipClick.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
      setHeld(s.id);
      setRemote(null); setCursor(null);
      setBase({ id: s.id, x: s.x0, y: s.y0 });
      play({ f: 1900, d: 0.02, g: 0.035, noise: true });
    }
    const dt = Math.max(1, e.timeStamp - s.t);
    const x = s.x0 + dx, y = s.y0 + dy;
    s.vx = s.vx * 0.55 + ((x - s.x) / dt) * 0.45;
    s.vy = s.vy * 0.55 + ((y - s.y) / dt) * 0.45;
    s.x = x; s.y = y; s.t = e.timeStamp;
    const el = offs.current[s.id];
    if (el) el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) rotate(${Math.max(-9, Math.min(9, s.vx * 9)).toFixed(2)}deg)`;
    // Which place in the note is the tile over? The others make room.
    const me = pack(live.current).pos[s.id];
    const cx = x + me.w / 2, cy = y + me.h / 2;
    let best = live.current, bd = Infinity;
    for (let i = 0; i < FIRST.length; i++) {
      const o = moved(live.current, s.id, i);
      const l = pack(o);
      if (l.rows > ROWS) continue;
      const q = l.pos[s.id];
      const dist = Math.hypot(q.x + q.w / 2 - cx, q.y + q.h / 2 - cy);
      if (dist < bd - 0.5) { bd = dist; best = o; }
    }
    if (best.join() !== live.current.join()) {
      live.current = best;
      setOrder(best);
      play({ f: 2600, d: 0.012, g: 0.022, noise: true });
    }
  };
  const up = (e: RPointerEvent<HTMLDivElement>) => {
    const s = g.current;
    g.current = null;
    if (!s || !s.on) return;
    const still = e.timeStamp - s.t > 80;
    let vx = still ? 0 : s.vx * 1000, vy = still ? 0 : s.vy * 1000;
    let final = live.current;
    const pinned = vy < -1050 && Math.abs(vy) > Math.abs(vx) * 1.2;
    if (pinned) {
      for (const i of [0, 1, 2]) {
        const o = moved(live.current, s.id, i);
        if (pack(o).rows <= ROWS) { final = o; break; }
      }
      live.current = final;
      setOrder(final);
    }
    if (final.join() !== s.from.join()) setPast((h) => [...h.slice(-7), s.from]);
    setHeld(null);
    fly(s.id, s.x - s.x0, s.y - s.y0, vx, vy, { x: s.x0, y: s.y0 }, final, pinned);
  };

  // The thrown tile: a spring from where you let go, with the speed you gave it, to its slot.
  const fly = (id: string, ox: number, oy: number, vx: number, vy: number, from: { x: number; y: number }, final: string[], pinned: boolean) => {
    const target = pack(final).pos[id];
    const tx = target.x - from.x, ty = target.y - from.y;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const speed = Math.hypot(vx, vy);
    let x = ox, y = oy, r = Math.max(-9, Math.min(9, (vx / 1000) * 9)), hit = false, last = performance.now();
    vx = Math.max(-2600, Math.min(2600, vx)); vy = Math.max(-2600, Math.min(2600, vy));
    const land = () => {
      setBase(null); setCalm(id); setLanded(id);
      later(() => setCalm((c) => (c === id ? null : c)), 140);
      later(() => setLanded((c) => (c === id ? null : c)), 420);
    };
    const thock = () => play([{ f: pinned ? 150 : 190, to: 80, d: 0.06, g: Math.min(0.06, 0.035 + speed / 60000) }, { f: 1100, d: 0.02, g: 0.03, noise: true }]);
    if (reduce) { thock(); land(); return; }
    cancelAnimationFrame(raf.current);
    const step = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      vx += (-(x - tx) * 250 - vx * 21) * dt; vy += (-(y - ty) * 250 - vy * 21) * dt;
      x += vx * dt; y += vy * dt; r += (-r * 14) * dt;
      const el = offs.current[id];
      if (el) el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${r.toFixed(2)}deg)`;
      const d = Math.hypot(x - tx, y - ty);
      if (!hit && d < 9) { hit = true; thock(); }
      if (d < 0.5 && Math.hypot(vx, vy) < 12) {
        if (el) el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
        land();
        return;
      }
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  };

  const keys = (e: RKeyboardEvent<HTMLDivElement>, id: string) => {
    if (e.target !== e.currentTarget) return;
    touch();
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (held === id) { setHeld(null); play([{ f: 190, to: 80, d: 0.06, g: 0.045 }, { f: 1100, d: 0.02, g: 0.03, noise: true }]); }
      else { setHeld(id); setPast((h) => [...h.slice(-7), order]); play({ f: 1900, d: 0.02, g: 0.035, noise: true }); }
    } else if (e.key === "Escape" && held === id) setHeld(null);
    else if (held === id && e.key.startsWith("Arrow")) {
      e.preventDefault();
      const dir = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1;
      for (let i = order.indexOf(id) + dir; i >= 0 && i < order.length; i += dir) {
        const o = moved(order, id, i);
        if (pack(o).rows <= ROWS) { setOrder(o); play({ f: 2600, d: 0.012, g: 0.022, noise: true }); break; }
      }
    }
  };

  /* ---- what the tiles do ---- */
  const tick = (i: number, e?: RMouseEvent) => {
    if (skipClick.current) { e?.preventDefault(); return; }
    touch();
    if (stamped) return;
    const next = checks.map((c, j) => (j === i ? !c : c));
    setChecks(next);
    play(next[i] ? [{ f: 3100, d: 0.025, g: 0.03, noise: true }, { f: 1400, to: 2100, d: 0.04, g: 0.03, at: 0.03 }] : { f: 900, to: 600, d: 0.03, g: 0.03 });
    if (next.every(Boolean)) {
      later(() => { setStamped(true); play([{ f: 140, to: 70, d: 0.06, g: 0.06 }, { f: 700, d: 0.03, g: 0.04, noise: true }]); }, 520);
      // The demo resets itself so the next visitor can tick it again.
      later(() => { setStamped(false); setChecks([true, true, false, false]); }, 3200);
    }
  };
  const boxBy = (n: number) => {
    if (skipClick.current) return;
    touch();
    setBoxes((b) => Math.max(0, Math.min(30, b + n)));
    play({ f: n > 0 ? 1500 : 1100, d: 0.02, g: 0.035, type: "triangle" });
  };
  const toggleMemo = () => {
    if (skipClick.current) return;
    touch();
    setPlaying((p) => (p === null ? 0 : null));
    play({ f: playing === null ? 700 : 500, to: playing === null ? 1000 : 350, d: 0.04, g: 0.04 });
  };
  const tidy = () => {
    touch();
    if (base) return;
    const to = order.join() === FIRST.join() ? BY_KIND : FIRST;
    setPast((h) => [...h.slice(-7), order]);
    setStagger(true);
    setOrder(to);
    play([0, 1, 2, 3].map((i) => ({ f: 1700 + i * 300, d: 0.016, g: 0.028, noise: true, at: i * 0.045 })));
    later(() => setStagger(false), 900);
  };
  const undo = () => {
    touch();
    if (base || !past.length) return;
    setOrder(past[past.length - 1]);
    setPast((h) => h.slice(0, -1));
    play({ f: 620, to: 420, d: 0.05, g: 0.04 });
  };

  /* ---- the clock, the memo, and the others in the note ---- */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let n = 0;
    const id = window.setInterval(() => {
      setLeft((v) => Math.max(0, v - 1));
      setPlaying((p) => (p === null ? null : p >= 13 ? null : p + 1));
      if (reduce || (hot.current && Date.now() - hot.current < 6000) || g.current) return;
      n++;
      const beat = n % 7, step = INES[Math.floor(n / 7) % INES.length];
      if (beat === 1) setCursor(step[0]);
      if (beat === 2) setRemote(step[0]);
      if (beat === 3) setOrder((o) => { const to = moved(o, step[0], step[1]); return pack(to).rows <= ROWS ? to : o; });
      if (beat === 4) setRemote(null);
      if (beat === 5) setCursor(null);
      if (n % 14 === 6) setBoxes((b) => (b >= 27 ? 23 : b + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const dd = Math.floor(left / 86400), hh = Math.floor((left % 86400) / 3600), mi = Math.floor((left % 3600) / 60), ss = left % 60;
  const doneN = checks.filter(Boolean).length;
  const cur = cursor ? layout.pos[cursor] : null;

  const faces: Record<string, ReactNode> = {
    van: (
      <>
        <div className="nt-van-times">
          <p><b>09:00</b><span>Via Ventura 14</span></p>
          <div className="nt-van-road" aria-hidden>
            <i className="nt-van-van">
              <svg viewBox="0 0 30 18"><path d="M1 3.5C1 2.1 2.1 1 3.5 1H17v12H1ZM17 5h6l5 4.5V13H17Z" /><circle cx="7" cy="14" r="3" /><circle cx="22.5" cy="14" r="3" /></svg>
            </i>
          </div>
          <p className="nt-van-to"><b>11:30</b><span>Via Malaga 6</span></p>
        </div>
        <p className="nt-van-foot">Marco drives <i /> keys back to him by <b>18:00</b></p>
      </>
    ),
    days: (
      <>
        <p className="nt-days-n"><Roll value={dd} /></p>
        <div className="nt-days-t">
          <p>days</p>
          <p className="nt-mono"><Roll value={hh} pad={2} />:<Roll value={mi} pad={2} />:<Roll value={ss} pad={2} /></p>
          <p className="nt-days-s">to Sat 22 Nov</p>
        </div>
      </>
    ),
    todo: (
      <>
        <p className="nt-h">Before Saturday <span className="nt-count"><Roll value={doneN} />/4</span></p>
        <ul className="nt-list">
          {TODO.map((t, i) => (
            <li key={t}>
              <button type="button" role="checkbox" aria-checked={checks[i]} onClick={(e) => tick(i, e)}>
                <svg viewBox="0 0 22 22" aria-hidden><circle cx="11" cy="11" r="9.5" /><path d="m6.5 11.3 3 3 6-6.6" pathLength={1} /></svg>
                <span>{t}</span>
              </button>
            </li>
          ))}
        </ul>
        <span className="nt-stamp" data-on={stamped} aria-hidden>All done</span>
      </>
    ),
    memo: (
      <>
        <div className="nt-memo-top">
          <button type="button" className="nt-play" aria-label={playing === null ? "Play Inês's voice memo" : "Stop the memo"} onClick={toggleMemo}>
            <svg viewBox="0 0 20 20" aria-hidden>{playing === null ? <path d="M6.5 3.8v12.4l10-6.2Z" /> : <path d="M5 4h3.6v12H5ZM11.4 4H15v12h-3.6Z" />}</svg>
          </button>
          <p><b>Inês</b><span className="nt-mono">0:{String(playing ?? 14).padStart(2, "0")}</span></p>
        </div>
        <div className="nt-wave" data-playing={playing !== null} aria-hidden>
          {WAVE.map((h, i) => (
            <i key={i} data-past={playing !== null && i / WAVE.length <= (playing + 1) / 14} style={{ height: h, animationDelay: `${-i * 0.11}s` }} />
          ))}
        </div>
      </>
    ),
    plan: (
      <>
        <svg className="nt-plan" viewBox="0 0 150 70" aria-hidden>
          <path className="nt-plan-wall" d="M4 4h142v62H92M72 66H4Z" />
          <path className="nt-plan-door" d="M72 66a20 20 0 0 1 20-20v20" />
          <path className="nt-plan-thin" d="M30 4v-0M60 4h34M146 22v26" />
          <rect className="nt-plan-mine" x="12" y="12" width="40" height="18" rx="3" />
          <rect className="nt-plan-desk" x="100" y="12" width="36" height="18" rx="3" />
          <rect className="nt-plan-desk" x="12" y="42" width="24" height="16" rx="3" />
          <circle className="nt-plan-desk" cx="130" cy="54" r="6" />
        </svg>
        <p className="nt-plan-t"><b>Via Malaga 6</b><span>42 m² · desk by the window</span></p>
      </>
    ),
    boxes: (
      <>
        <div className="nt-box-top">
          <p className="nt-box-n"><Roll value={boxes} /><span>/30</span></p>
          <div className="nt-step">
            <button type="button" aria-label="One box fewer" onClick={() => boxBy(-1)}><svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 8h9" /></svg></button>
            <button type="button" aria-label="One more box" onClick={() => boxBy(1)}><svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 8h9M8 3.5v9" /></svg></button>
          </div>
        </div>
        <div className="nt-grid" aria-hidden>
          {Array.from({ length: 30 }, (_, i) => <i key={i} data-on={i < boxes} />)}
        </div>
        <p className="nt-box-l">boxes packed</p>
      </>
    ),
    line: (
      <>
        <p className="nt-line">Fragile: <mark>the monitors ride in Marco’s car</mark>, not in the van.</p>
        <p className="nt-line-by">Marco · 08:12</p>
      </>
    ),
  };

  return (
    <div ref={root} className="nt-root" style={{ "--nt-accent": accent } as CSSProperties}>
      <style>{css}</style>
      <StatusBar />

      <header className="nt-head">
        <div className="nt-toprow">
          <button type="button" className="nt-glass nt-back" aria-label="All notes" onClick={() => play({ f: 1500, d: 0.015, g: 0.025, noise: true })}>
            <svg viewBox="0 0 24 24" aria-hidden><path d="M14.5 5.5 8 12l6.5 6.5" /></svg>
          </button>
          <div className="nt-people" aria-label="Shared with Inês and Marco">
            <span data-here={cursor !== null || remote !== null}>I</span>
            <span>M</span>
          </div>
        </div>
        <h1 className="nt-title">Studio move</h1>
      </header>

      <div className="nt-board" data-stagger={stagger}>
        {FIRST.map((id) => {
          const mine = base?.id === id;
          const p = mine && base ? { ...layout.pos[id], x: base.x, y: base.y } : layout.pos[id];
          const lifted = held === id || mine;
          return (
            <div
              key={id}
              className="nt-slot"
              data-still={mine || calm === id}
              style={{ width: p.w, height: p.h, transform: `translate3d(${p.x}px, ${p.y}px, 0)`, zIndex: lifted ? 30 : remote === id ? 20 : landed === id ? 10 : 1, "--nt-i": order.indexOf(id) } as CSSProperties}
            >
              <div className="nt-off" ref={(el) => { offs.current[id] = el; }}>
                <div
                  className="nt-tile"
                  data-kind={id}
                  data-held={lifted}
                  data-remote={remote === id}
                  data-landed={landed === id}
                  tabIndex={0}
                  role="group"
                  aria-label={`${LABEL[id]} block, place ${order.indexOf(id) + 1} of 7. Space to pick up, arrows to move.`}
                  onPointerDown={(e) => down(e, id)}
                  onPointerMove={move}
                  onPointerUp={up}
                  onPointerCancel={up}
                  onKeyDown={(e) => keys(e, id)}
                  onBlur={() => held === id && !g.current && setHeld(null)}
                >
                  {faces[id]}
                </div>
              </div>
            </div>
          );
        })}
        <div className="nt-cursor" data-on={cur !== null} style={cur ? { transform: `translate3d(${(cur.x + cur.w * 0.62).toFixed(1)}px, ${(cur.y + cur.h * 0.5).toFixed(1)}px, 0)` } : undefined} aria-hidden>
          <svg viewBox="0 0 18 20"><path d="M2 1.5 15.5 11l-6.3 1.2L6 18.5Z" /></svg>
          <span>Inês</span>
        </div>
      </div>

      <nav className="nt-bar nt-glass" aria-label="Note tools">
        <p className="nt-bar-t" aria-live="polite">
          <i data-on={cursor !== null || remote !== null} />
          {remote ? "Inês is moving a block" : held ? "Drop it where it belongs" : "Flick a block up to pin it"}
        </p>
        <button type="button" className="nt-tool" aria-label="Undo the last move" disabled={!past.length} onClick={undo}>
          <svg viewBox="0 0 24 24" aria-hidden><path d="M8.5 6 4.5 10l4 4M5 10h9.5a5 5 0 0 1 0 10H11" /></svg>
        </button>
        <button type="button" className="nt-tool nt-tidy" onClick={tidy}>
          <svg viewBox="0 0 24 24" aria-hidden><rect x="4" y="4" width="7" height="7" rx="2" /><rect x="13" y="4" width="7" height="16" rx="2" /><rect x="4" y="13" width="7" height="7" rx="2" /></svg>
          Tidy
        </button>
      </nav>

      <div className="nt-home" aria-hidden />
    </div>
  );
}

// A number whose digits roll like a counter.
function Roll({ value, pad = 1 }: { value: number; pad?: number }) {
  const s = String(Math.max(0, Math.round(value))).padStart(pad, "0");
  return (
    <span className="nt-roll" role="img" aria-label={s}>
      {s.split("").map((ch, i) => (
        <span key={s.length - i} className="nt-roll-d" aria-hidden>
          <span style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
            {"0123456789".split("").map((n) => (
              <i key={n}>{n}</i>
            ))}
          </span>
        </span>
      ))}
    </span>
  );
}

type Tone = { f: number; to?: number; d?: number; g?: number; type?: OscillatorType; noise?: boolean; at?: number };
// Tiny synthesized sounds. Silent until the first gesture and when the gallery is muted.
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close(), []);
  return useCallback(
    (t: Tone | Tone[], gesture = true) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      if (!ctx.current || ctx.current.state === "closed") {
        if (!gesture) return;
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        ctx.current = new AC();
      }
      const ac = ctx.current;
      if (ac.state === "suspended") {
        if (!gesture) return;
        void ac.resume();
      }
      for (const s of Array.isArray(t) ? t : [t]) {
        const t0 = ac.currentTime + (s.at ?? 0);
        const d = Math.min(0.06, s.d ?? 0.04);
        const gn = ac.createGain();
        gn.gain.setValueAtTime(0.0001, t0);
        gn.gain.exponentialRampToValueAtTime(Math.min(0.06, s.g ?? 0.04), t0 + 0.004);
        gn.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        gn.connect(ac.destination);
        if (s.noise) {
          const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * d), ac.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ac.createBufferSource();
          src.buffer = buf;
          const bp = ac.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = s.f;
          bp.Q.value = 1.2;
          src.connect(bp).connect(gn);
          src.start(t0);
          src.stop(t0 + d);
        } else {
          const o = ac.createOscillator();
          o.type = s.type ?? "sine";
          o.frequency.setValueAtTime(s.f, t0);
          if (s.to) o.frequency.exponentialRampToValueAtTime(s.to, t0 + d);
          o.connect(gn);
          o.start(t0);
          o.stop(t0 + d + 0.01);
        }
      }
    },
    [enabled]
  );
}

function StatusBar() {
  return (
    <div className="nt-status" aria-hidden>
      <span className="nt-clock">9:41</span>
      <span className="nt-sys">
        <svg viewBox="0 0 19 12" width="19" height="12">
          <rect x="0" y="7.5" width="3.2" height="4.5" rx="1" />
          <rect x="5.1" y="5.2" width="3.2" height="6.8" rx="1" />
          <rect x="10.2" y="2.7" width="3.2" height="9.3" rx="1" />
          <rect x="15.3" y="0" width="3.2" height="12" rx="1" />
        </svg>
        <svg viewBox="0 0 17 12" width="17" height="12">
          <path d="M8.5 2.3c2.4 0 4.6.9 6.3 2.5l1.2-1.2C14 1.6 11.4.5 8.5.5S3 1.6 1 3.6l1.2 1.2C3.9 3.2 6.1 2.3 8.5 2.3Z" />
          <path d="M8.5 5.9c1.4 0 2.7.5 3.7 1.4l1.2-1.2C12.1 4.8 10.4 4.1 8.5 4.1s-3.6.7-4.9 2l1.2 1.2c1-.9 2.3-1.4 3.7-1.4Z" />
          <path d="M8.5 9.4c.5 0 1 .2 1.3.5L8.5 11.3 7.2 9.9c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg viewBox="0 0 28 13" width="28" height="13">
          <rect x=".5" y=".5" width="24" height="12" rx="3.8" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="17" height="9" rx="2.4" />
          <path d="M26 4.5v4c.8-.3 1.4-1.1 1.4-2s-.6-1.7-1.4-2Z" fillOpacity=".45" />
        </svg>
      </span>
    </div>
  );
}

const css = `
.nt-root {
  --nt-ink: #17181a;
  --nt-ink2: #737477;
  --nt-ink3: #a6a7ab;
  --nt-board: #e7e8eb;
  --nt-spring: cubic-bezier(.3,1.36,.5,1);
  position: relative; overflow: hidden; width: 393px; height: 852px; color: var(--nt-ink);
  background: var(--nt-board);
  background-image: radial-gradient(120% 60% at 30% 0%, #f4f5f7, rgba(244,245,247,0) 70%), radial-gradient(rgba(23,24,26,.11) 1px, transparent 1.4px);
  background-size: auto, 18px 18px; background-position: 0 0, 7px 9px;
  font-family: -apple-system, "SF Pro Text", "SF Pro Display", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased; -webkit-user-select: none; user-select: none;
}
:where(.nt-root) button { font: inherit; color: inherit; background: none; border: 0; padding: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.nt-root button:focus-visible, .nt-tile:focus-visible { outline: 2px solid #2f6bff; outline-offset: 3px; }
.nt-root p, .nt-root h1, .nt-root ul { margin: 0; padding: 0; list-style: none; }
.nt-mono { font-family: ui-monospace, "SF Mono", Menlo, monospace; font-variant-numeric: tabular-nums; }

.nt-status { position: absolute; inset: 0 0 auto; height: 54px; z-index: 9; display: flex; align-items: center; justify-content: space-between; padding: 6px 30px 0 52px; pointer-events: none; }
.nt-clock { font-weight: 600; font-size: 17px; letter-spacing: -.01em; }
.nt-sys { display: flex; gap: 6px; align-items: center; }
.nt-sys svg { fill: currentColor; display: block; }

.nt-roll { display: inline-flex; font-variant-numeric: tabular-nums; }
.nt-roll-d { display: inline-block; height: 1em; line-height: 1; overflow: hidden; }
.nt-roll-d > span { display: flex; flex-direction: column; transition: transform .6s var(--nt-spring); }
.nt-roll-d i { display: block; height: 1em; font-style: normal; }

.nt-glass { background: rgba(255,255,255,.62); -webkit-backdrop-filter: blur(22px) saturate(1.8); backdrop-filter: blur(22px) saturate(1.8);
  box-shadow: inset 0 1px 0 #fff, inset 0 0 0 .5px rgba(255,255,255,.8), 0 10px 24px -12px rgba(23,24,26,.35), 0 0 0 .5px rgba(23,24,26,.06); }

.nt-head { position: absolute; left: 16px; right: 16px; top: 56px; z-index: 3; }
.nt-toprow { display: flex; align-items: center; justify-content: space-between; height: 44px; }
.nt-back { width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; transition: transform .3s var(--nt-spring); }
.nt-back:active { transform: scale(.9); }
.nt-back svg { width: 22px; height: 22px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; margin-left: -2px; }
.nt-people { display: flex; }
.nt-people span { width: 34px; height: 34px; border-radius: 50%; background: var(--nt-ink); color: #fff; display: grid; place-items: center; font-size: 14px; font-weight: 650; box-shadow: 0 0 0 2.5px var(--nt-board); transition: box-shadow .3s, transform .4s var(--nt-spring); }
.nt-people span + span { margin-left: -8px; background: #fff; color: var(--nt-ink); }
.nt-people span[data-here="true"] { box-shadow: 0 0 0 2.5px var(--nt-board), 0 0 0 5px var(--nt-accent); transform: translateY(-2px); }
.nt-title { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 34px; line-height: 1.05; font-weight: 700; letter-spacing: -.035em; margin: 4px 0 0 2px !important; }

/* ---- the board ---- */
.nt-board { position: absolute; left: 16px; top: 152px; width: 361px; height: 555px; z-index: 2; }
.nt-slot { position: absolute; left: 0; top: 0; transition: transform .58s var(--nt-spring); will-change: transform; }
.nt-slot[data-still="true"] { transition: none; }
.nt-board[data-stagger="true"] .nt-slot { transition-delay: calc(var(--nt-i) * 45ms); }
.nt-off { position: absolute; inset: 0; will-change: transform; }
.nt-tile {
  --nt-face: #fff; --nt-edge: #c9cbd1; --nt-rise: 5px;
  position: absolute; left: 0; right: 0; top: 0; bottom: var(--nt-rise); border-radius: 24px; background: var(--nt-face); padding: 14px 15px; overflow: visible;
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.75), 0 var(--nt-rise) 0 var(--nt-edge), 0 calc(var(--nt-rise) + 1px) 1px rgba(23,24,26,.18), 0 16px 18px -12px rgba(23,24,26,.32);
  transition: transform .42s var(--nt-spring), box-shadow .3s ease; touch-action: none; cursor: grab;
}
.nt-tile[data-held="true"], .nt-tile[data-remote="true"] { transform: translateY(-7px) scale(1.045); cursor: grabbing;
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.75), 0 var(--nt-rise) 0 var(--nt-edge), 0 calc(var(--nt-rise) + 1px) 1px rgba(23,24,26,.14), 0 44px 36px -18px rgba(23,24,26,.42); }
.nt-tile[data-remote="true"] { outline: 2.5px solid var(--nt-ink); outline-offset: 3px; }
.nt-tile[data-landed="true"] { animation: nt-land .42s var(--nt-spring); }
@keyframes nt-land { 0% { transform: translateY(4px) scale(1.03, .955); } 100% { transform: none; } }
.nt-tile[data-kind="van"], .nt-tile[data-kind="boxes"] { --nt-face: #17181a; --nt-edge: #000; color: #fff; box-shadow: inset 0 1.5px 0 rgba(255,255,255,.16), 0 var(--nt-rise) 0 var(--nt-edge), 0 16px 18px -10px rgba(23,24,26,.5); }
.nt-tile[data-kind="days"] { --nt-face: var(--nt-accent); --nt-edge: color-mix(in srgb, var(--nt-accent) 68%, #17181a); }

.nt-h { font-size: 15px; font-weight: 650; letter-spacing: -.015em; display: flex; justify-content: space-between; align-items: baseline; }
.nt-count { font-size: 13px; font-weight: 600; color: var(--nt-ink2); font-variant-numeric: tabular-nums; display: inline-flex; }

/* the van */
.nt-van-times { display: flex; align-items: flex-start; gap: 12px; }
.nt-van-times p { display: flex; flex-direction: column; }
.nt-van-times b { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 38px; line-height: 1; font-weight: 700; letter-spacing: -.045em; font-variant-numeric: tabular-nums; }
.nt-van-times span { font-size: 13px; font-weight: 500; color: rgba(255,255,255,.62); margin-top: 3px; white-space: nowrap; }
.nt-van-to { text-align: right; }
.nt-van-road { flex: 1; height: 38px; position: relative; background: radial-gradient(circle, rgba(255,255,255,.5) 1.3px, transparent 1.6px) 0 50% / 9px 9px repeat-x; }
.nt-van-van { position: absolute; left: 0; top: 50%; width: 30px; height: 18px; margin-top: -12px; animation: nt-drive 5.2s cubic-bezier(.5,0,.5,1) infinite; }
.nt-van-van svg { display: block; fill: var(--nt-accent); stroke: #17181a; stroke-width: 1.4; }
@keyframes nt-drive { 0%, 8% { transform: translateX(-4px); } 78%, 100% { transform: translateX(calc(100% + 34px)); } }
.nt-van-road { overflow: hidden; }
.nt-van-foot { position: absolute; left: 15px; right: 15px; bottom: 11px; font-size: 13px; font-weight: 500; color: rgba(255,255,255,.62); display: flex; align-items: center; gap: 6px; white-space: nowrap; }
.nt-van-foot i { width: 3px; height: 3px; border-radius: 50%; background: currentColor; }
.nt-van-foot b { color: var(--nt-accent); font-weight: 650; font-variant-numeric: tabular-nums; }

/* the days */
.nt-tile[data-kind="days"] { display: flex; align-items: flex-end; gap: 7px; padding: 8px 12px 11px 13px; color: #17181a; }
.nt-days-n { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 88px; line-height: .86; font-weight: 700; letter-spacing: -.06em; }
.nt-days-t { padding-bottom: 2px; min-width: 0; }
.nt-days-t p:first-child { font-size: 19px; font-weight: 700; letter-spacing: -.03em; line-height: 1; }
.nt-days-t .nt-mono { font-size: 12.5px; font-weight: 600; margin-top: 5px !important; display: flex; align-items: center; line-height: 1; letter-spacing: -.02em; }
.nt-days-s { font-size: 11.5px; font-weight: 600; opacity: .62; margin-top: 2px !important; white-space: nowrap; }

/* the checklist */
.nt-list { margin-top: 8px !important; }
.nt-list button { width: 100%; height: 38px; display: flex; align-items: center; gap: 9px; text-align: left; font-size: 14.5px; font-weight: 500; letter-spacing: -.012em; }
.nt-list svg { flex: none; width: 22px; height: 22px; overflow: visible; }
.nt-list circle { fill: none; stroke: #c4c6cb; stroke-width: 1.7; transition: fill .25s, stroke .25s, transform .35s var(--nt-spring); transform-origin: 11px 11px; }
.nt-list path { fill: none; stroke: #17181a; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; stroke-dashoffset: 1; transition: stroke-dashoffset .3s ease .08s; }
.nt-list button[aria-checked="true"] circle { fill: var(--nt-accent); stroke: #17181a; }
.nt-list button[aria-checked="true"] path { stroke-dashoffset: 0; }
.nt-list button:active circle { transform: scale(.82); }
.nt-list span { position: relative; white-space: nowrap; transition: color .3s; }
.nt-list span::after { content: ""; position: absolute; left: -2px; right: -2px; top: 52%; height: 1.6px; border-radius: 1px; background: currentColor; transform: scaleX(0); transform-origin: 0 50%; transition: transform .34s cubic-bezier(.6,0,.2,1) .1s; }
.nt-list button[aria-checked="true"] span { color: var(--nt-ink3); }
.nt-list button[aria-checked="true"] span::after { transform: scaleX(1); }
.nt-stamp { position: absolute; left: 50%; top: 56%; padding: 7px 14px 8px; border-radius: 10px; background: var(--nt-accent); color: #17181a; font-size: 23px; font-weight: 800; letter-spacing: -.03em; white-space: nowrap; box-shadow: 0 0 0 2.5px #17181a, 0 12px 16px -8px rgba(23,24,26,.5);
  transform: translate(-50%, -50%) rotate(-9deg) scale(2.4); opacity: 0; pointer-events: none; transition: transform .2s ease-in, opacity .2s ease; }
.nt-stamp[data-on="true"] { transform: translate(-50%, -50%) rotate(-9deg) scale(1); opacity: 1; transition: transform .34s var(--nt-spring), opacity .1s ease; }

/* the memo */
.nt-memo-top { display: flex; align-items: center; gap: 10px; }
.nt-play { width: 38px; height: 38px; border-radius: 50%; background: #17181a; display: grid; place-items: center; transition: transform .3s var(--nt-spring); }
.nt-play:active { transform: scale(.88); }
.nt-play svg { width: 17px; height: 17px; fill: #fff; }
.nt-memo-top p { display: flex; flex-direction: column; font-size: 15px; line-height: 1.15; letter-spacing: -.015em; }
.nt-memo-top b { font-weight: 650; }
.nt-memo-top span { font-size: 12.5px; color: var(--nt-ink2); font-weight: 500; }
.nt-wave { position: absolute; left: 15px; right: 15px; bottom: 13px; height: 24px; display: flex; align-items: center; justify-content: space-between; }
.nt-wave i { width: 3px; border-radius: 2px; background: #cfd0d5; transition: background .25s; }
.nt-wave i[data-past="true"] { background: #17181a; }
.nt-wave[data-playing="true"] i { animation: nt-wave .7s ease-in-out infinite; }
@keyframes nt-wave { 50% { transform: scaleY(.55); } }

/* the plan */
.nt-tile[data-kind="plan"] { padding: 10px 13px 10px; background-image: radial-gradient(rgba(23,24,26,.14) .8px, transparent 1.1px); background-size: 9px 9px; }
.nt-plan { display: block; width: 100%; height: 47px; overflow: visible; }
.nt-plan-wall { fill: #fff; stroke: #17181a; stroke-width: 3; stroke-linejoin: round; stroke-linecap: round; }
.nt-plan-door { fill: none; stroke: #17181a; stroke-width: 1.2; stroke-dasharray: 2 2.5; }
.nt-plan-thin { fill: none; stroke: #fff; stroke-width: 1.4; }
.nt-plan-desk { fill: #e7e8eb; stroke: #17181a; stroke-width: 1.2; }
.nt-plan-mine { fill: var(--nt-accent); stroke: #17181a; stroke-width: 1.2; }
.nt-plan-t { margin-top: 6px !important; display: flex; flex-direction: column; font-size: 13.5px; line-height: 1.2; letter-spacing: -.012em; }
.nt-plan-t b { font-weight: 650; }
.nt-plan-t span { font-size: 11.5px; font-weight: 500; color: var(--nt-ink2); white-space: nowrap; }

/* the boxes */
.nt-tile[data-kind="boxes"] { padding: 11px 12px 10px 14px; }
.nt-box-top { display: flex; align-items: flex-start; justify-content: space-between; }
.nt-box-n { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 38px; line-height: 1; font-weight: 700; letter-spacing: -.045em; display: flex; align-items: baseline; }
.nt-box-n > span:last-child { font-size: 15px; font-weight: 600; letter-spacing: -.01em; color: rgba(255,255,255,.5); margin-left: 2px; }
.nt-step { display: flex; gap: 5px; }
.nt-step button { width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,.13); display: grid; place-items: center; transition: transform .25s var(--nt-spring), background .2s; position: relative; }
.nt-step button::after { content: ""; position: absolute; inset: -6px -2px; }
.nt-step button:active { transform: scale(.86); background: rgba(255,255,255,.26); }
.nt-step svg { width: 15px; height: 15px; fill: none; stroke: #fff; stroke-width: 2; stroke-linecap: round; }
.nt-grid { display: grid; grid-template-columns: repeat(15, 1fr); gap: 2.5px; margin-top: 7px; }
.nt-grid i { aspect-ratio: 1; border-radius: 2.5px; background: rgba(255,255,255,.14); transition: background .25s, transform .4s var(--nt-spring); transform: scale(.8); }
.nt-grid i[data-on="true"] { background: var(--nt-accent); transform: none; }
.nt-box-l { font-size: 12px; font-weight: 500; color: rgba(255,255,255,.6); margin-top: 6px !important; }

/* the line */
.nt-tile[data-kind="line"] { padding: 13px 16px; }
.nt-line { font-family: -apple-system, "SF Pro Display", system-ui, sans-serif; font-size: 20px; line-height: 1.24; font-weight: 600; letter-spacing: -.025em; text-wrap: balance; }
.nt-line mark { color: inherit; background: linear-gradient(transparent 12%, var(--nt-accent) 12%, var(--nt-accent) 92%, transparent 92%); padding: 0 3px; margin: 0 -3px; border-radius: 3px; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
.nt-line-by { position: absolute; left: 16px; bottom: 11px; font-size: 12.5px; font-weight: 500; color: var(--nt-ink2); font-variant-numeric: tabular-nums; }

/* someone else in the note */
.nt-cursor { position: absolute; left: 0; top: 0; z-index: 40; pointer-events: none; opacity: 0; transition: transform .58s var(--nt-spring), opacity .3s ease; display: flex; align-items: flex-start; }
.nt-cursor[data-on="true"] { opacity: 1; }
.nt-cursor svg { width: 18px; height: 20px; fill: #17181a; stroke: #fff; stroke-width: 1.6; stroke-linejoin: round; filter: drop-shadow(0 3px 3px rgba(23,24,26,.3)); }
.nt-cursor span { margin: 14px 0 0 -2px; padding: 3px 9px 4px; border-radius: 10px 12px 12px 12px; background: #17181a; color: #fff; font-size: 12.5px; font-weight: 650; box-shadow: 0 6px 10px -4px rgba(23,24,26,.5); }

/* ---- the floating bar ---- */
.nt-bar { position: absolute; left: 16px; right: 16px; bottom: 40px; height: 60px; border-radius: 30px; z-index: 5; display: flex; align-items: center; gap: 8px; padding: 0 8px 0 18px; }
.nt-bar-t { flex: 1; min-width: 0; font-size: 13.5px; font-weight: 550; letter-spacing: -.012em; color: #45464a; display: flex; align-items: center; gap: 8px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nt-bar-t i { flex: none; width: 8px; height: 8px; border-radius: 50%; background: #c4c6cb; transition: background .3s, box-shadow .3s; }
.nt-bar-t i[data-on="true"] { background: #17181a; box-shadow: 0 0 0 3px var(--nt-accent); }
.nt-tool { height: 44px; min-width: 44px; border-radius: 22px; display: inline-flex; align-items: center; justify-content: center; gap: 7px; font-size: 15px; font-weight: 650; letter-spacing: -.015em; transition: transform .3s var(--nt-spring), opacity .25s, background .2s; }
.nt-tool svg { width: 21px; height: 21px; fill: none; stroke: currentColor; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
.nt-tool:active { transform: scale(.92); }
.nt-tool:disabled { opacity: .3; cursor: default; }
.nt-tidy { padding: 0 17px 0 13px; background: #17181a; color: #fff; }

.nt-home { position: absolute; left: 50%; bottom: 8px; width: 134px; height: 5px; margin-left: -67px; border-radius: 3px; background: var(--nt-ink); z-index: 9; }

@media (prefers-reduced-motion: reduce) {
  .nt-slot, .nt-tile, .nt-roll-d > span, .nt-cursor, .nt-stamp, .nt-list path, .nt-list span::after, .nt-grid i { transition: none !important; }
  .nt-van-van, .nt-wave i, .nt-tile[data-landed="true"] { animation: none !important; }
}
`;
