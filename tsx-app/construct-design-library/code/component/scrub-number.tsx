"use client";
// Construct Design · scrub-number. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=scrub-number

/**
 * SCRUB NUMBER
 *
 * Number fields the way design tools do them. Press on a field's label and
 * drag sideways to scrub the value, one unit per pixel; hold Shift for ×10,
 * Alt for ×0.1. The pointer is locked while you scrub, so a drag never runs
 * out of room: a small ↔ cursor travels inside the panel and wraps around its
 * edges, and a ruler slides under the number at the speed you're going.
 * Every unit ticks, higher as the value climbs; hit a limit and the number
 * bumps against it. Click a number to type, and arithmetic works: 24*2, 90-15.
 * The shape on the left shows every change live.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <ScrubNumber fields={[{ key: "r", label: "Radius", icon: "radius", min: 0, max: 48, value: 16 }]} />
 *
 * Props
 *   title     the panel's heading                                   "Rectangle"
 *   fields    { key, label, icon?, min, max, value, unit? }[]       size, radius, rotation, opacity
 *   tone      the shape and the focus rings                        "#3d7bff"
 *   wrap      lock the pointer while scrubbing (the cursor wraps)  true
 *   sound     a tick per unit, a bump at the limits                 true
 *   onChange  called with { key: value } after every change
 *
 * Keyboard: Tab to a number, ↑/↓ change it by 1 (Shift: 10), type a value or
 * a sum and press Enter; Esc puts the old value back. Touch: drag on a label.
 * Reduced motion: the ruler and the bump at the limits are off.
 */

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

type Field = { key: string; label: string; icon?: "size" | "radius" | "rotate" | "opacity"; min: number; max: number; value: number; unit?: string };
type Props = {
  title?: string;
  fields?: Field[];
  tone?: string;
  wrap?: boolean;
  sound?: boolean;
  onChange?: (values: Record<string, number>) => void;
};

const DEFAULT_FIELDS: Field[] = [
  { key: "w", label: "Size", icon: "size", min: 16, max: 96, value: 72 },
  { key: "r", label: "Radius", icon: "radius", min: 0, max: 48, value: 18 },
  { key: "a", label: "Rotation", icon: "rotate", min: -180, max: 180, value: 12, unit: "°" },
  { key: "o", label: "Opacity", icon: "opacity", min: 0, max: 100, value: 100, unit: "%" },
];

/* ── Sound ─────────────────────────────────────────────────────────────
   A tiny synthesized voice, no files. Silent until someone has interacted
   with the page, and while <html data-cd-mute="1"> is set. */
type Voice = { f: number; to?: number; ms?: number; gain?: number; wave?: OscillatorType };
let audio: AudioContext | null = null;
function voice(v: Voice) {
  if (typeof window === "undefined" || document.documentElement.dataset.cdMute === "1") return;
  const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
  if (ua && !ua.hasBeenActive) return;
  try {
    if (!audio) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      audio = new AC();
    }
    const ac = audio;
    if (ac.state === "suspended") void ac.resume();
    const t = ac.currentTime + 0.004;
    const d = Math.min(60, v.ms ?? 30) / 1000;
    const env = ac.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(Math.min(0.06, v.gain ?? 0.03), t + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0001, t + d);
    env.connect(ac.destination);
    const o = ac.createOscillator();
    o.type = v.wave ?? "sine";
    o.frequency.setValueAtTime(v.f, t);
    if (v.to) o.frequency.exponentialRampToValueAtTime(v.to, t + d);
    o.connect(env);
    o.start(t);
    o.stop(t + d + 0.02);
  } catch {
    /* sound is a nicety; never let it break the control */
  }
}

/* Arithmetic for typed values: numbers, + − × ÷, brackets. No eval. */
function calc(src: string): number | null {
  const s = src.replace(/[°%]|px/gi, "").replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/,/g, ".");
  const toks = s.match(/\d*\.?\d+|[-+*/()]/g);
  if (!toks || toks.join("") !== s.replace(/\s+/g, "")) return null;
  let i = 0;
  const peek = () => toks[i];
  const expr = (): number => {
    let v = term();
    while (peek() === "+" || peek() === "-") v = toks[i++] === "+" ? v + term() : v - term();
    return v;
  };
  const term = (): number => {
    let v = unary();
    while (peek() === "*" || peek() === "/") v = toks[i++] === "*" ? v * unary() : v / unary();
    return v;
  };
  const unary = (): number => {
    if (peek() === "-") {
      i++;
      return -unary();
    }
    if (peek() === "+") {
      i++;
      return unary();
    }
    if (peek() === "(") {
      i++;
      const v = expr();
      if (toks[i++] !== ")") throw new Error("bracket");
      return v;
    }
    const n = parseFloat(toks[i++] ?? "");
    if (Number.isNaN(n)) throw new Error("number");
    return n;
  };
  try {
    const v = expr();
    return i === toks.length && Number.isFinite(v) ? v : null;
  } catch {
    return null;
  }
}

function Icon({ name }: { name: Field["icon"] }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "size")
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
        <path d="M2.5 2.5h3M2.5 2.5v3M11.5 11.5h-3M11.5 11.5v-3M2.8 2.8l8.4 8.4" {...p} />
      </svg>
    );
  if (name === "radius")
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
        <path d="M2.5 11.5V7a4.5 4.5 0 0 1 4.5-4.5h4.5" {...p} />
      </svg>
    );
  if (name === "rotate")
    return (
      <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
        <path d="M11.4 7.6A4.5 4.5 0 1 1 9.8 3.4" {...p} />
        <path d="M9.6 1.4v2.4h2.4" {...p} />
      </svg>
    );
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
      <circle cx="7" cy="7" r="4.8" {...p} />
      <path d="M7 2.2a4.8 4.8 0 0 1 0 9.6Z" fill="currentColor" />
    </svg>
  );
}

export default function ScrubNumber({ title = "Rectangle", fields = DEFAULT_FIELDS, tone = "#3d7bff", wrap = true, sound = true, onChange }: Props) {
  const [vals, setVals] = useState<Record<string, number>>(() => Object.fromEntries(fields.map((f) => [f.key, f.value])));
  const [drafts, setDrafts] = useState<Record<string, string | null>>({});
  const [scrub, setScrub] = useState<{ key: string; mult: number } | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const rows = useRef(new Map<string, HTMLDivElement>());
  const drag = useRef({ key: "", start: 0, acc: 0, moved: 0, x: 0, y: 0, locked: false, last: 0, tickAt: 0, edge: false });
  const reduced = useRef(false);
  const live = useRef({ vals, onChange });
  live.current = { vals, onChange };

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    const lockChange = () => {
      const was = drag.current.locked;
      drag.current.locked = document.pointerLockElement != null && panel.current?.contains(document.pointerLockElement) === true;
      // Esc (or the browser) took the lock away mid-drag: finish the scrub.
      if (was && !drag.current.locked && drag.current.key) endRef.current();
    };
    document.addEventListener("pointerlockchange", lockChange);
    return () => {
      mq.removeEventListener("change", on);
      document.removeEventListener("pointerlockchange", lockChange);
    };
  }, []);

  const field = (key: string) => fields.find((f) => f.key === key)!;

  const set = (key: string, raw: number, fromScrub = false) => {
    const f = field(key);
    const v = Math.round(Math.min(f.max, Math.max(f.min, raw)));
    const prev = live.current.vals[key];
    const hitEdge = raw < f.min || raw > f.max;
    if (v !== prev) {
      const next = { ...live.current.vals, [key]: v };
      live.current.vals = next;
      setVals(next);
      live.current.onChange?.(next);
      const now = performance.now();
      if (sound && now - drag.current.tickAt > 28) {
        drag.current.tickAt = now;
        const n = (v - f.min) / (f.max - f.min || 1);
        voice({ f: 520 + n * 1300, ms: 9, gain: 0.016, wave: "triangle" });
      }
    }
    // Ran into a limit: one dull bump and the number nudges against it.
    if (fromScrub && hitEdge && !drag.current.edge) {
      drag.current.edge = true;
      if (sound) voice({ f: 140, to: 90, ms: 45, gain: 0.04, wave: "triangle" });
      const el = rows.current.get(key)?.querySelector("input");
      if (el && !reduced.current) {
        const dir = raw > f.max ? 1 : -1;
        el.animate([{ transform: "none" }, { transform: `translateX(${dir * 3}px)` }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.3,1.6,.5,1)" });
      }
    } else if (!hitEdge) drag.current.edge = false;
  };

  const begin = (key: string, e: ReactPointerEvent<HTMLSpanElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const pr = panel.current?.getBoundingClientRect();
    const rr = rows.current.get(key)?.getBoundingClientRect();
    const d = drag.current;
    d.key = key;
    d.start = live.current.vals[key];
    d.acc = 0;
    d.moved = 0;
    d.edge = false;
    d.x = pr ? e.clientX - pr.left : 0;
    d.y = pr && rr ? rr.top + rr.height / 2 - pr.top : 0;
    d.last = e.clientX;
    const el = e.currentTarget;
    const id = e.pointerId;
    // Locked, every event comes to the handle anyway; without a lock (touch,
    // or a browser that says no) pointer capture keeps the drag ours.
    const capture = () => {
      try {
        el.setPointerCapture(id);
      } catch {
        /* the pointer is already gone */
      }
    };
    if (wrap && e.pointerType === "mouse" && typeof el.requestPointerLock === "function") {
      try {
        const r = el.requestPointerLock() as unknown;
        if (r && typeof (r as Promise<void>).catch === "function") (r as Promise<void>).catch(capture);
      } catch {
        capture();
      }
    } else capture();
    setScrub({ key, mult: 1 });
  };

  const moveScrub = (e: ReactPointerEvent<HTMLSpanElement>) => {
    const d = drag.current;
    if (!d.key) return;
    // Locked, the pointer doesn't move, only movementX reports; otherwise use the position.
    const dx = d.locked ? e.movementX : e.clientX - d.last;
    d.last = e.clientX;
    if (!dx) return;
    const mult = e.shiftKey ? 10 : e.altKey ? 0.1 : 1;
    d.acc += dx * mult;
    d.moved += Math.abs(dx);
    set(d.key, d.start + d.acc, true);
    // Keep the accumulator honest at the limits so turning back responds at once.
    const f = field(d.key);
    if (d.start + d.acc > f.max) d.acc = f.max - d.start;
    if (d.start + d.acc < f.min) d.acc = f.min - d.start;
    const W = panel.current?.clientWidth ?? 1;
    d.x = (((d.x + dx) % W) + W) % W;
    if (d.locked) setCursor({ x: d.x, y: d.y });
    setScrub((s) => (s && s.mult === mult ? s : { key: d.key, mult }));
  };

  const end = () => {
    const d = drag.current;
    if (!d.key) return;
    const key = d.key;
    const clicked = d.moved < 3;
    d.key = "";
    if (document.pointerLockElement) document.exitPointerLock();
    setScrub(null);
    setCursor(null);
    // A press without a drag means "let me type": focus the number.
    if (clicked) {
      const input = rows.current.get(key)?.querySelector("input");
      input?.focus();
      input?.select();
    }
  };

  const endRef = useRef(end);
  endRef.current = end;

  const commitDraft = (key: string) => {
    const text = drafts[key];
    if (text == null) return;
    const v = calc(text);
    setDrafts((s) => ({ ...s, [key]: null }));
    if (v === null) {
      const el = rows.current.get(key)?.querySelector("input");
      if (el && !reduced.current)
        el.animate([{ transform: "none" }, { transform: "translateX(-3px)" }, { transform: "translateX(3px)" }, { transform: "none" }], { duration: 260 });
      if (sound) voice({ f: 160, ms: 40, gain: 0.035, wave: "triangle" });
      return;
    }
    set(key, v);
  };

  const v = (k: string, d: number) => vals[k] ?? d;
  const size = v("w", 72);
  const shape: CSSProperties = {
    width: size,
    height: size,
    borderRadius: Math.min(v("r", 18), size / 2),
    transform: `rotate(${v("a", 12)}deg)`,
    opacity: v("o", 100) / 100,
  };

  return (
    <>
      <style>{css}</style>
      <div ref={panel} className="sn" data-scrub={!!scrub} data-locked={!!cursor} style={{ "--sn-tone": tone } as CSSProperties}>
        <div className="sn-head">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
            <rect x="2" y="2" width="10" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          <span>{title}</span>
        </div>
        <div className="sn-body">
          <div className="sn-stage" aria-hidden>
            <div className="sn-shape" style={shape} />
          </div>
          <div className="sn-fields">
            {fields.map((f) => {
              const active = scrub?.key === f.key;
              const draft = drafts[f.key];
              const value = vals[f.key];
              return (
                <div
                  key={f.key}
                  ref={(el) => {
                    if (el) rows.current.set(f.key, el);
                    else rows.current.delete(f.key);
                  }}
                  className="sn-field"
                  data-active={active}
                  style={{ "--sn-v": value } as CSSProperties}
                >
                  <span
                    className="sn-handle"
                    title={`Drag to change ${f.label.toLowerCase()}`}
                    onPointerDown={(e) => begin(f.key, e)}
                    onPointerMove={moveScrub}
                    onPointerUp={end}
                    onPointerCancel={end}
                  >
                    {f.icon ? <Icon name={f.icon} /> : <b>{f.label.slice(0, 1)}</b>}
                  </span>
                  <input
                    className="sn-input"
                    aria-label={f.label}
                    inputMode="decimal"
                    spellCheck={false}
                    autoComplete="off"
                    value={draft ?? `${value}${f.unit ?? ""}`}
                    onFocus={(e) => e.currentTarget.select()}
                    onChange={(e) => setDrafts((s) => ({ ...s, [f.key]: e.target.value }))}
                    onBlur={() => commitDraft(f.key)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        commitDraft(f.key);
                        e.currentTarget.blur();
                      } else if (e.key === "Escape") {
                        setDrafts((s) => ({ ...s, [f.key]: null }));
                        e.currentTarget.blur();
                      } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                        e.preventDefault();
                        setDrafts((s) => ({ ...s, [f.key]: null }));
                        set(f.key, value + (e.key === "ArrowUp" ? 1 : -1) * (e.shiftKey ? 10 : 1));
                        requestAnimationFrame(() => (e.target as HTMLInputElement).select());
                      }
                    }}
                  />
                  <span className="sn-mult" data-on={active && scrub!.mult !== 1} aria-hidden>
                    ×{active && scrub!.mult === 0.1 ? "0.1" : "10"}
                  </span>
                  <span className="sn-tape" aria-hidden />
                </div>
              );
            })}
          </div>
        </div>
        {cursor && (
          <svg className="sn-cursor" width="22" height="14" viewBox="0 0 22 14" style={{ transform: `translate(${cursor.x - 11}px, ${cursor.y - 7}px)` }} aria-hidden>
            <path d="M6 2 1.5 7 6 12V9h10v3l4.5-5L16 2v3H6Z" fill="#fff" stroke="#000" strokeWidth="1.1" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </>
  );
}

const css = `
.sn {
  position: relative;
  width: min(372px, 100%);
  padding: 12px 12px 14px;
  border-radius: 16px;
  background: #1d1d1f;
  box-shadow: 0 0 0 1px rgba(255,255,255,.06), inset 0 1px 0 rgba(255,255,255,.04), 0 20px 44px -18px rgba(0,0,0,.6);
  font-family: inherit;
  color: #ededed;
  overflow: hidden;
  -webkit-tap-highlight-color: transparent;
}
.sn[data-locked="true"], .sn[data-locked="true"] * { cursor: none !important; }
.sn-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 4px 12px;
  font-size: 13px;
  font-weight: 600;
  color: #f2f2f2;
}
.sn-head svg { color: #8e8e93; }
.sn-body { display: grid; grid-template-columns: 148px 1fr; gap: 12px; align-items: stretch; }
.sn-stage {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 160px;
  border-radius: 12px;
  background-color: #141415;
  background-image: radial-gradient(rgba(255,255,255,.09) 1px, transparent 1.2px);
  background-size: 12px 12px;
  background-position: 6px 6px;
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.05);
  overflow: hidden;
}
.sn-shape {
  background: var(--sn-tone);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.25), 0 10px 24px -10px color-mix(in srgb, var(--sn-tone) 70%, transparent);
  transition: width 90ms linear, height 90ms linear, border-radius 90ms linear, transform 90ms linear, opacity 90ms linear;
}
.sn-fields { display: flex; flex-direction: column; justify-content: space-between; gap: 8px; }
.sn-field {
  position: relative;
  display: flex;
  align-items: center;
  height: 34px;
  border-radius: 8px;
  background: #2a2a2d;
  box-shadow: inset 0 0 0 1px transparent;
  overflow: hidden;
  transition: box-shadow 140ms ease, background-color 140ms ease;
}
.sn-field:hover { box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
.sn-field:focus-within { box-shadow: inset 0 0 0 1.5px var(--sn-tone); background: #232325; }
.sn-field[data-active="true"] { box-shadow: inset 0 0 0 1px rgba(255,255,255,.16); background: #303034; }
.sn-handle {
  display: grid;
  place-items: center;
  flex: none;
  width: 32px;
  height: 100%;
  color: #8e8e93;
  cursor: ew-resize;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  transition: color 140ms ease;
}
.sn-handle b { font-size: 12px; font-weight: 600; }
.sn-field:hover .sn-handle, .sn-field[data-active="true"] .sn-handle { color: #f2f2f2; }
.sn-input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0 8px 0 0;
  border: 0;
  outline: none;
  background: none;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  color: inherit;
}
.sn-input::selection { background: color-mix(in srgb, var(--sn-tone) 55%, transparent); }
.sn-mult {
  position: absolute;
  right: 8px;
  padding: 1px 5px;
  border-radius: 5px;
  background: var(--sn-tone);
  color: #fff;
  font-size: 10.5px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  opacity: 0;
  transform: scale(.7);
  transition: opacity 120ms ease, transform 220ms cubic-bezier(.3,1.6,.5,1);
}
.sn-mult[data-on="true"] { opacity: 1; transform: none; }
/* The ruler under the number: it slides with the value, so you see the speed. */
.sn-tape {
  position: absolute;
  left: 32px;
  right: 0;
  bottom: 0;
  height: 6px;
  background-image:
    linear-gradient(90deg, rgba(255,255,255,.55) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.22) 1px, transparent 1px);
  background-size: 40px 6px, 4px 3px;
  background-repeat: repeat-x;
  background-position: calc(var(--sn-v) * -4px) 100%, calc(var(--sn-v) * -4px) 100%;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent);
  opacity: 0;
  transform: translateY(3px);
  transition: opacity 160ms ease, transform 200ms ease;
  pointer-events: none;
}
.sn-field[data-active="true"] .sn-tape { opacity: 1; transform: none; }
.sn-cursor {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  pointer-events: none;
  filter: drop-shadow(0 1px 1px rgba(0,0,0,.5));
}

@media (prefers-reduced-motion: reduce) {
  .sn-tape { display: none; }
  .sn-shape, .sn-mult { transition: none; }
}
`;
