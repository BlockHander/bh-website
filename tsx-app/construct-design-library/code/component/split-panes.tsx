"use client";
// Construct Design · split-panes. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=split-panes

/**
 * SPLIT PANES
 *
 * An editor window you can rearrange. Drag either divider to trade space
 * between the files, the code and the preview; each pane stops at its
 * minimum, and a small readout shows the width while you drag. Pull the
 * sidebar narrow enough and it snaps shut; pull it back out and it snaps
 * open. Double-click a divider to put it back where it was.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <SplitPanes accent="#ffb224" onResize={(s) => save(s)} />
 *
 * Props
 *   accent      the colour of a divider in use           "#ffb224"
 *   sidebar     starting sidebar width, px               112
 *   preview     starting preview width, px               128
 *   onResize    called with { sidebar, preview } after each change
 *               (sidebar is 0 while it is collapsed)
 *   sound       a click when you grab a divider, a soft knock when the sidebar
 *               snaps shut or open (silent under <html data-cd-mute="1">)  true
 *
 * Keyboard: the dividers are focusable separators. ← → resize by 8px
 * (Shift: 32px), Home and End go to the limits, Enter folds the sidebar,
 * and the title bar's sidebar button does the same. Reduced motion: the
 * snaps happen without the slide.
 */

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  accent?: string;
  sidebar?: number;
  preview?: number;
  onResize?: (sizes: { sidebar: number; preview: number }) => void;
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


const WIDTH = 404; // the window
const SIDE_MIN = 90;
const SIDE_MAX = 180;
const SNAP = 60; // narrower than this while dragging: the sidebar folds
const EDIT_MIN = 120;
const PREV_MIN = 92;

type Tok = [string, string]; // [class, text]
const k = (t: string): Tok => ["k", t];
const f = (t: string): Tok => ["f", t];
const s = (t: string): Tok => ["s", t];
const p = (t: string): Tok => ["p", t];
const v = (t: string): Tok => ["v", t];
const t = (t: string): Tok => ["t", t];

const CODE: Tok[][] = [
  [k("import"), p(" { "), v("useState"), p(" } "), k("from"), s(' "react"'), p(";")],
  [],
  [k("export function "), f("Player"), p("({ "), v("track"), p(" }) {")],
  [p("  "), k("const"), p(" ["), v("on"), p(", "), v("setOn"), p("] = "), f("useState"), p("("), k("false"), p(");")],
  [p("  "), k("return"), p(" (")],
  [p("    <"), t("button"), p(" "), v("onClick"), p("={() => "), f("setOn"), p("(!"), v("on"), p(")}>")],
  [p("      {"), v("on"), p(" ? "), s('"Pause"'), p(" : "), s('"Play"'), p("} {"), v("track"), p("."), v("title"), p("}")],
  [p("    </"), t("button"), p(">")],
  [p("  );")],
  [p("}")],
];

const FILES: { name: string; kind: "dir" | "tsx" | "ts" | "css" | "json" | "md"; depth: number; active?: boolean }[] = [
  { name: "src", kind: "dir", depth: 0 },
  { name: "App.tsx", kind: "tsx", depth: 1 },
  { name: "Player.tsx", kind: "tsx", depth: 1, active: true },
  { name: "Queue.tsx", kind: "tsx", depth: 1 },
  { name: "wave.ts", kind: "ts", depth: 1 },
  { name: "theme.css", kind: "css", depth: 1 },
  { name: "package.json", kind: "json", depth: 0 },
  { name: "README.md", kind: "md", depth: 0 },
];

const KIND_COLOUR: Record<string, string> = { tsx: "#4cc2ff", ts: "#3d8bfd", css: "#ff6b9a", json: "#ffb224", md: "#9ba1aa" };

export default function SplitPanes({ accent = "#ffb224", sidebar = 112, preview = 128, onResize, sound = true }: Props) {
  const blip = useBlip(sound);
  const ids = useId();
  const [side, setSide] = useState(sidebar);
  const [prev, setPrev] = useState(preview);
  const [folded, setFolded] = useState(false);
  const [drag, setDrag] = useState<"a" | "b" | null>(null);
  const [anim, setAnim] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const start = useRef({ x: 0, side: 0, prev: 0, scale: 1 });
  const animTimer = useRef(0);
  const reduced = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const on = () => (reduced.current = mq.matches);
    mq.addEventListener("change", on);
    return () => {
      mq.removeEventListener("change", on);
      clearTimeout(animTimer.current);
    };
  }, []);

  /* a new accent is shown at once: the code/preview divider lights up as if held, with its readout, then lets go */
  const [lit, setLit] = useState(false);
  const shownAccent = useRef(accent);
  useEffect(() => {
    if (shownAccent.current === accent) return;
    shownAccent.current = accent;
    if (reduced.current) return;
    setLit(true);
    const t = window.setTimeout(() => setLit(false), 1300);
    return () => clearTimeout(t);
  }, [accent]);

  const shownSide = folded ? 0 : side;
  // Each pane's limit depends on the others: the editor never goes below its minimum.
  const sideMax = Math.min(SIDE_MAX, WIDTH - 2 - prev - EDIT_MIN);
  const prevMax = WIDTH - 2 - shownSide - EDIT_MIN;

  // Snaps and resets slide; dragging follows the hand with no lag.
  const slide = useCallback(() => {
    if (reduced.current) return;
    setAnim(true);
    clearTimeout(animTimer.current);
    animTimer.current = window.setTimeout(() => setAnim(false), 320);
  }, []);

  const report = useRef(onResize);
  report.current = onResize;
  useEffect(() => {
    report.current?.({ sidebar: shownSide, preview: prev });
  }, [shownSide, prev]);

  const setSideTo = useCallback(
    (w: number, fromDrag: boolean) => {
      const max = Math.min(SIDE_MAX, WIDTH - 2 - prev - EDIT_MIN);
      if (w < (fromDrag ? SNAP : SIDE_MIN)) {
        if (!folded) {
          slide();
          blip({ f: 260, to: 150, d: 0.045, g: 0.04 });
        }
        setFolded(true);
        return;
      }
      if (folded) {
        slide();
        blip({ f: 180, to: 300, d: 0.045, g: 0.036 });
      }
      setFolded(false);
      setSide(Math.round(Math.max(SIDE_MIN, Math.min(max, w))));
    },
    [folded, prev, slide, blip],
  );

  const setPrevTo = useCallback(
    (w: number) => setPrev(Math.round(Math.max(PREV_MIN, Math.min(WIDTH - 2 - shownSide - EDIT_MIN, w)))),
    [shownSide],
  );

  const down = (which: "a" | "b") => (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
    const el = root.current!;
    const scale = el.getBoundingClientRect().width / (el.offsetWidth || 1); // the gallery may draw it smaller
    start.current = { x: e.clientX, side: shownSide, prev, scale };
    blip({ f: 2200, to: 1500, d: 0.02, g: 0.026, type: "triangle" });
    setDrag(which);
  };
  const move = (which: "a" | "b") => (e: PointerEvent<HTMLDivElement>) => {
    if (drag !== which) return;
    const dx = (e.clientX - start.current.x) / start.current.scale;
    if (which === "a") setSideTo(start.current.side + dx, true);
    else setPrevTo(start.current.prev - dx);
  };
  const up = () => setDrag(null);

  const key = (which: "a" | "b") => (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 32 : 8;
    const dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (which === "a") {
      if (dir) setSideTo((folded ? 0 : side) + dir * step, false);
      else if (e.key === "Home") setSideTo(0, false);
      else if (e.key === "End") setSideTo(sideMax, false);
      else if (e.key === "Enter") toggle();
      else return;
    } else {
      if (dir) setPrevTo(prev - dir * step);
      else if (e.key === "Home") setPrevTo(prevMax);
      else if (e.key === "End") setPrevTo(PREV_MIN);
      else return;
    }
    e.preventDefault();
  };

  const toggle = () => {
    slide();
    blip(folded ? { f: 180, to: 300, d: 0.045, g: 0.036 } : { f: 260, to: 150, d: 0.045, g: 0.04 });
    if (folded) setSide((w) => Math.max(SIDE_MIN, Math.min(sideMax, w)));
    setFolded((x) => !x);
  };

  const reset = (which: "a" | "b") => () => {
    slide();
    if (which === "a") {
      setFolded(false);
      setSide(sidebar);
    } else setPrev(preview);
  };

  return (
    <>
      <style>{css}</style>
      <div
        ref={root}
        className="spn"
        data-anim={anim}
        data-drag={drag ?? "none"}
        style={{ "--side": `${shownSide}px`, "--prev": `${prev}px`, "--accent": accent } as CSSProperties}
      >
        <div className="spn-bar">
          <span className="spn-lights" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <button
            type="button"
            className="spn-toggle"
            aria-label={folded ? "Show sidebar" : "Hide sidebar"}
            aria-expanded={!folded}
            aria-controls={`${ids}side`}
            onClick={toggle}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
              <rect x="3.5" y="5" width="17" height="14" rx="3" />
              <path d="M9.5 5v14" />
              <path d="M5.8 9h1.6M5.8 12h1.6" strokeLinecap="round" data-fill={!folded} />
            </svg>
          </button>
          <span className="spn-title">
            Player.tsx <span>— tide</span>
          </span>
        </div>

        <div className="spn-body">
          <aside className="spn-side" id={`${ids}side`} aria-label="Files" aria-hidden={folded}>
            <div className="spn-side-in">
              <p className="spn-head">Tide</p>
              <ul className="spn-files">
                {FILES.map((file) => (
                  <li key={file.name} data-active={!!file.active} style={{ paddingLeft: 10 + file.depth * 12 }}>
                    <FileGlyph kind={file.kind} />
                    <span>{file.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <Divider
            label="Resize sidebar"
            controls={`${ids}side`}
            now={shownSide}
            max={sideMax}
            text={folded ? "Sidebar collapsed" : `Sidebar ${shownSide} pixels`}
            readout={folded ? "Hidden" : `${shownSide}`}
            active={drag === "a"}
            onPointerDown={down("a")}
            onPointerMove={move("a")}
            onPointerUp={up}
            onKeyDown={key("a")}
            onDoubleClick={reset("a")}
          />

          <section className="spn-edit" aria-label="Editor">
            <ol className="spn-code" aria-hidden>
              {CODE.map((line, i) => (
                <li key={i} data-cur={i === 6}>
                  <span className="spn-ln">{i + 1}</span>
                  <code>
                    {line.map(([c, text], j) => (
                      <span key={j} className={`spn-${c}`}>
                        {text}
                      </span>
                    ))}
                    {i === 6 ? <span className="spn-caret" /> : null}
                  </code>
                </li>
              ))}
            </ol>
          </section>

          <Divider
            label="Resize preview"
            controls={`${ids}prev`}
            now={prev}
            max={prevMax}
            min={PREV_MIN}
            text={`Preview ${prev} pixels`}
            readout={`${prev}`}
            active={drag === "b" || (lit && drag === null)}
            onPointerDown={down("b")}
            onPointerMove={move("b")}
            onPointerUp={up}
            onKeyDown={key("b")}
            onDoubleClick={reset("b")}
          />

          <section className="spn-prev" id={`${ids}prev`} aria-label="Preview">
            <div className="spn-url" aria-hidden>
              <i /> localhost:5173
            </div>
            <div className="spn-stage">
              <div className="spn-card" aria-hidden>
                <div className="spn-art" />
                <div className="spn-meta">
                  <b>Night Drive</b>
                  <span>Kilo</span>
                </div>
                <span className="spn-play">
                  <svg width="9" height="10" viewBox="0 0 9 10">
                    <path d="M1 1.2v7.6a.6.6 0 0 0 .9.5l6.3-3.8a.6.6 0 0 0 0-1L1.9.7a.6.6 0 0 0-.9.5z" fill="currentColor" />
                  </svg>
                  Play
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

function Divider(props: {
  label: string;
  controls: string;
  now: number;
  max: number;
  min?: number;
  text: string;
  readout: string;
  active: boolean;
  onPointerDown: (e: PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: PointerEvent<HTMLDivElement>) => void;
  onPointerUp: () => void;
  onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => void;
  onDoubleClick: () => void;
}) {
  return (
    <div
      className="spn-div"
      role="separator"
      tabIndex={0}
      aria-orientation="vertical"
      aria-label={props.label}
      aria-controls={props.controls}
      aria-valuenow={props.now}
      aria-valuemin={props.min ?? 0}
      aria-valuemax={props.max}
      aria-valuetext={props.text}
      data-active={props.active}
      onPointerDown={props.onPointerDown}
      onPointerMove={props.onPointerMove}
      onPointerUp={props.onPointerUp}
      onPointerCancel={props.onPointerUp}
      onLostPointerCapture={props.onPointerUp}
      onKeyDown={props.onKeyDown}
      onDoubleClick={props.onDoubleClick}
    >
      <span className="spn-read" aria-hidden>
        {props.readout}
      </span>
    </div>
  );
}

function FileGlyph({ kind }: { kind: string }) {
  if (kind === "dir")
    return (
      <svg className="spn-glyph" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
        <path d="M3 4.5l3 3 3-3" fill="none" stroke="#7b7f88" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  const c = KIND_COLOUR[kind] ?? "#9ba1aa";
  return (
    <svg className="spn-glyph" width="12" height="12" viewBox="0 0 12 12" aria-hidden>
      <path d="M2.5 1.5h4.6L9.5 4v6.5H2.5z" fill={c} opacity=".18" />
      <path d="M2.5 1.5h4.6L9.5 4v6.5H2.5z" fill="none" stroke={c} strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M4.3 6.2h3.4M4.3 8.2h2.2" stroke={c} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

const css = `
.spn {
  --bg: #16171a;
  --bar: #1d1e22;
  --line: rgba(255,255,255,.075);
  --ink: #d6d8dd;
  --mute: #737882;
  position: relative;
  width: ${WIDTH}px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg);
  color: var(--ink);
  font-family: inherit;
  font-size: 12px;
  line-height: 1.2;
  box-shadow:
    0 0 0 1px rgba(0,0,0,.55),
    inset 0 0 0 1px rgba(255,255,255,.06),
    0 2px 4px rgba(0,0,0,.08),
    0 28px 56px -24px rgba(0,0,0,.6);
  user-select: none;
  -webkit-user-select: none;
}
.spn[data-drag="a"], .spn[data-drag="b"] { cursor: col-resize; }

.spn-bar {
  position: relative;
  display: flex; align-items: center; gap: 10px;
  height: 36px; padding: 0 10px 0 13px;
  background: var(--bar);
  box-shadow: inset 0 -1px 0 var(--line);
}
.spn-lights { display: flex; gap: 7px; }
.spn-lights i { width: 11px; height: 11px; border-radius: 50%; background: #ff5f57; box-shadow: inset 0 0 0 .5px rgba(0,0,0,.25); }
.spn-lights i:nth-child(2) { background: #febc2e; }
.spn-lights i:nth-child(3) { background: #28c840; }
.spn-toggle {
  display: grid; place-items: center;
  width: 26px; height: 22px; margin-left: 4px;
  padding: 0; border: 0; border-radius: 6px;
  background: transparent; color: var(--mute);
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease, transform 180ms cubic-bezier(.3,1.4,.5,1);
}
.spn-toggle:hover { background: rgba(255,255,255,.07); color: var(--ink); }
.spn-toggle:active { transform: scale(.92); }
.spn-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
.spn-toggle svg { display: block; }
.spn-toggle [data-fill="false"] { opacity: 0; }
.spn-title {
  position: absolute; left: 50%; transform: translateX(-50%);
  font-size: 12px; font-weight: 600; white-space: nowrap; color: #e9eaee;
}
.spn-title span { color: var(--mute); font-weight: 500; }

.spn-body {
  display: grid;
  grid-template-columns: var(--side) 1px minmax(0, 1fr) 1px var(--prev);
  height: 236px;
}
.spn[data-anim="true"] .spn-body { transition: grid-template-columns 300ms cubic-bezier(.3,1.15,.5,1); }

/* Sidebar: the content keeps its width and gets cut off as it folds,
   so the names slide away instead of squashing. */
.spn-side { min-width: 0; overflow: hidden; background: #1a1b1f; }
.spn-side-in { min-width: ${SIDE_MIN}px; padding: 10px 0; }
.spn-head {
  margin: 0 0 6px; padding: 0 12px;
  font-size: 10px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--mute);
}
.spn-files { list-style: none; margin: 0; padding: 0 6px; }
.spn-files li {
  display: flex; align-items: center; gap: 6px;
  height: 22px; padding-right: 6px;
  border-radius: 5px;
  color: #b4b8c0; white-space: nowrap;
}
.spn-files li > span { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
.spn-files li[data-active="true"] { background: rgba(255,255,255,.07); color: #fff; }
.spn-files li:first-child { color: var(--ink); font-weight: 600; }
.spn-glyph { display: block; flex: none; }

/* Dividers: a 1px hairline with a 13px grip around it. */
.spn-div {
  position: relative; z-index: 2;
  background: var(--line);
  cursor: col-resize;
  touch-action: none;
  outline: none;
  transition: background 120ms ease;
}
.spn-div::before { content: ""; position: absolute; top: 0; bottom: 0; left: -6px; right: -6px; }
.spn-div::after {
  content: ""; position: absolute; top: 0; bottom: 0; left: -1px; right: -1px;
  background: var(--accent);
  opacity: 0; transform: scaleY(.4);
  transition: opacity 120ms ease, transform 220ms cubic-bezier(.3,1.3,.5,1);
}
.spn-div:hover::after, .spn-div:focus-visible::after, .spn-div[data-active="true"]::after { opacity: 1; transform: none; }
.spn-div:first-of-type::before { left: 0; right: -8px; }
.spn-read {
  position: absolute; z-index: 1; top: 10px; left: 50%;
  padding: 3px 6px;
  border-radius: 5px;
  background: var(--accent); color: #111;
  font: 600 10px/1 ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  pointer-events: none;
  opacity: 0;
  transform: translate(-50%, -4px) scale(.9);
  transition: opacity 100ms ease, transform 160ms ease;
}
.spn-div[data-active="true"] .spn-read, .spn-div:focus-visible .spn-read {
  opacity: 1; transform: translate(-50%, 0) scale(1);
  transition: opacity 140ms ease, transform 260ms cubic-bezier(.3,1.5,.5,1);
}
.spn-div:first-of-type .spn-read { left: 7px; transform: translate(0, -4px) scale(.9); transform-origin: left center; }
.spn-div:first-of-type[data-active="true"] .spn-read, .spn-div:first-of-type:focus-visible .spn-read { transform: none; }

/* Editor */
.spn-edit { position: relative; min-width: 0; overflow: hidden; padding-top: 10px; }
.spn-edit::after {
  content: ""; position: absolute; top: 0; right: 0; bottom: 0; width: 18px;
  background: linear-gradient(to right, transparent, var(--bg));
  pointer-events: none;
}
.spn-code {
  list-style: none; margin: 0; padding: 0;
  font: 10.5px/18px ui-monospace, "SF Mono", Menlo, monospace;
  color: #c3c7cf;
}
.spn-code li { display: flex; white-space: pre; }
.spn-code li[data-cur="true"] { background: rgba(255,255,255,.04); }
.spn-ln { flex: none; width: 26px; padding-right: 10px; text-align: right; color: #4c5059; font-variant-numeric: tabular-nums; }
.spn-code li[data-cur="true"] .spn-ln { color: #a3a8b2; }
.spn-code code { font: inherit; }
.spn-k { color: #ff7b72; }
.spn-f { color: #5ccfe6; }
.spn-s { color: #b5e07f; }
.spn-v { color: #e6e8ec; }
.spn-t { color: #ffb86b; }
.spn-p { color: #8b9099; }
.spn-caret {
  display: inline-block; width: 1.5px; height: 13px; margin-left: 1px;
  vertical-align: -2px;
  background: var(--accent);
  animation: spn-blink 1.1s steps(1) infinite;
}
@keyframes spn-blink { 50% { opacity: 0; } }

/* Preview: a light page, so it reads as the thing the code makes. */
.spn-prev {
  min-width: 0; overflow: hidden;
  display: flex; flex-direction: column;
  background: #f4f4f1;
  color: #16171a;
  container-type: inline-size;
}
.spn-url {
  flex: none;
  display: flex; align-items: center; gap: 5px;
  height: 26px; padding: 0 9px;
  font: 500 9.5px/1 ui-monospace, "SF Mono", Menlo, monospace;
  color: #7b7f88; white-space: nowrap;
  border-bottom: 1px solid #e3e3df;
  background: #fbfbf9;
}
.spn-url i { flex: none; width: 6px; height: 6px; border-radius: 50%; background: #28c840; }
.spn-stage { flex: 1; display: grid; place-items: center; padding: 10px; }
.spn-card {
  width: 100%; max-width: 108px;
  padding: 8px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(0,0,0,.05), 0 8px 18px -10px rgba(0,0,0,.3);
}
.spn-art {
  aspect-ratio: 1;
  border-radius: 7px;
  background:
    radial-gradient(circle at 70% 30%, #ffe45c 0 16%, transparent 17%),
    linear-gradient(160deg, #00b3a4, #0a5c63 70%, #08343a);
}
.spn-meta { display: grid; gap: 2px; margin: 7px 2px 8px; min-width: 0; }
.spn-meta b, .spn-meta span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.spn-meta b { font-size: 11.5px; font-weight: 600; letter-spacing: -0.01em; }
.spn-meta span { font-size: 10.5px; color: #80848c; }
.spn-play {
  display: flex; align-items: center; justify-content: center; gap: 5px;
  height: 24px; border-radius: 999px;
  background: #16171a; color: #fff;
  font-size: 11px; font-weight: 600;
}
.spn-play svg { display: block; }
/* Wide preview: the card lays out in a row. */
@container (min-width: 150px) {
  .spn-card { max-width: 210px; display: grid; grid-template-columns: 48px minmax(0, 1fr); column-gap: 9px; align-items: center; }
  .spn-meta { margin: 0; }
  .spn-play { grid-column: 1 / -1; margin-top: 8px; }
}

@media (prefers-reduced-motion: reduce) {
  .spn[data-anim="true"] .spn-body { transition: none; }
  .spn-caret { animation: none; }
  .spn-div::after, .spn-read { transition: opacity 120ms ease; transform: none; }
}
`;
