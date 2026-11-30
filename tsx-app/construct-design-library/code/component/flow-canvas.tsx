"use client";
// Construct Design · flow-canvas. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=flow-canvas

/**
 * FLOW CANVAS
 *
 * A workflow on a dotted canvas that runs itself: Trigger, Validate,
 * If / else, then one of two actions (it takes the other branch on the
 * next run). A token of light travels each connector and fills it with the
 * accent behind it, the node it reaches lights up with a ring, and when a
 * step is done a green tick springs into its corner. At the end the status
 * spins "Saving…" and ticks back to "Saved just now", then the run starts
 * over. Click a node to select it: it takes the accent outline and the
 * inspector strip under the canvas shows it (what it does and what comes
 * next).
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <FlowCanvas />
 *   <FlowCanvas name="Invoice approval" accent="#2bb673" speed={1.5} onSelect={(i) => open(i)} />
 *
 * Props
 *   name      the workflow's name, top left                    "Employee onboarding"
 *   accent    the token, the lit connectors, the selection     "#f2994a"
 *   speed     how fast it runs, 1 = normal (0.5 – 2)           1
 *   autoplay  runs by itself and the selection follows it       true
 *   sound     a soft tick when you select a node                 true
 *   onSelect  called with the index of the node you select
 *
 * Keyboard: every node is a button (Tab, Enter or Space selects it);
 * ← and → move the selection along the flow.
 * Self-play: the run loops; a click pins your selection for six seconds.
 * It pauses off screen and in a hidden tab.
 * Reduced motion: one finished frame (Validate running, the first connector
 * lit); selecting still works.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = {
  name?: string;
  accent?: string;
  speed?: number;
  autoplay?: boolean;
  sound?: boolean;
  onSelect?: (index: number) => void;
};

/* ------------------------------------------------------------------ sound
   A tiny tick, made in the browser. Silent when `sound` is false, under
   <html data-cd-mute="1">, and until the visitor has touched the page. */
function useTick(on: boolean) {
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
      const t = a.currentTime;
      const amp = a.createGain();
      amp.gain.setValueAtTime(0.0001, t);
      amp.gain.exponentialRampToValueAtTime(0.04, t + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
      amp.connect(a.destination);
      const o = a.createOscillator();
      o.frequency.setValueAtTime(1320, t);
      o.frequency.exponentialRampToValueAtTime(1180, t + 0.045);
      o.connect(amp);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* sound is a nicety */
    }
  }, [on]);
}

/* ------------------------------------------------------------ the flow
   Nodes (HTML) and connectors (one SVG) share one coordinate system. */
type Kind = "trigger" | "check" | "branch" | "action";
type Node = { x: number; y: number; w: number; kind: Kind; title: string; sub: string; chips?: string[]; next: string };
const NODES: Node[] = [
  { x: 14, y: 14, w: 112, kind: "trigger", title: "Trigger", sub: "New hire in HRIS", next: "Validate" },
  { x: 14, y: 92, w: 112, kind: "check", title: "Validate", sub: "Check employee data", chips: ["name", "email", "role"], next: "If / else" },
  { x: 150, y: 103, w: 92, kind: "branch", title: "If / else", sub: "Employment type", next: "Create accounts" },
  { x: 268, y: 40, w: 114, kind: "action", title: "Create accounts", sub: "Full-time · 6 apps", next: "Order laptop" },
  { x: 268, y: 162, w: 114, kind: "action", title: "Send contract", sub: "Contractor · e-sign", next: "Add to payroll" },
];
const EDGES = [
  "M70 62 V92",
  "M126 125 H150",
  "M242 125 H250 Q255 125 255 120 V69 Q255 64 260 64 H268",
  "M242 125 H250 Q255 125 255 130 V181 Q255 186 260 186 H268",
];
type Step = { k: "node"; n: number; d: number } | { k: "edge"; e: number; d: number } | { k: "save"; d: number } | { k: "rest"; d: number };
const runOf = (b: number): Step[] => [
  { k: "node", n: 0, d: 650 },
  { k: "edge", e: 0, d: 420 },
  { k: "node", n: 1, d: 950 },
  { k: "edge", e: 1, d: 420 },
  { k: "node", n: 2, d: 700 },
  { k: "edge", e: b ? 3 : 2, d: 780 },
  { k: "node", n: b ? 4 : 3, d: 950 },
  { k: "save", d: 950 },
  { k: "rest", d: 1500 },
];
const r2 = (n: number) => Math.round(n * 100) / 100;

function Glyph({ kind }: { kind: Kind }) {
  if (kind === "trigger") return <svg viewBox="0 0 16 16" aria-hidden><path d="M9.2 2.5L4.6 9h3.3l-1 4.5L11.4 7H8.1z" fill="#fff" /></svg>;
  if (kind === "check") return <svg viewBox="0 0 16 16" aria-hidden><path d="M4.6 8.3l2.2 2.2 4.6-4.8" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>;
  if (kind === "branch") return <svg viewBox="0 0 16 16" aria-hidden><path d="M4 8h3.5M7.5 8c1.5 0 1.6-3 3.4-3H12M7.5 8c1.5 0 1.6 3 3.4 3H12" fill="none" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" /></svg>;
  return <svg viewBox="0 0 16 16" aria-hidden><path d="M6 4.6v6.8L11.4 8z" fill="#fff" /></svg>;
}

export default function FlowCanvas({
  name = "Employee onboarding",
  accent = "#f2994a",
  speed = 1,
  autoplay = true,
  sound = true,
  onSelect,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const fills = useRef<(SVGPathElement | null)[]>([]);
  const guides = useRef<(SVGPathElement | null)[]>([]);
  const token = useRef<SVGGElement>(null);
  const lit = useRef<SVGGElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const tick = useTick(sound);
  const [active, setActive] = useState(1);
  const [done, setDone] = useState(1);
  const [selected, setSelected] = useState(1);
  const [saving, setSaving] = useState(false);
  const live = useRef({ speed, autoplay, pinnedUntil: 0 });
  live.current.speed = speed;
  live.current.autoplay = autoplay;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let seen = true, raf = 0, prev = 0;
    let branch = 0, steps = runOf(branch), si = 2, st = 0, mask = 1;
    const lens = guides.current.map((p) => { try { return p?.getTotalLength() ?? 1; } catch { return 1; } });
    const setFill = (e: number, p: number) => { const f = fills.current[e]; if (f) f.style.strokeDashoffset = String(r2(1 - p)); };
    const showToken = (on: boolean) => { if (token.current) token.current.style.opacity = on ? "1" : "0"; };
    const place = (e: number, p: number) => {
      const g = guides.current[e], tk = token.current;
      if (!g || !tk) return;
      try { const pt = g.getPointAtLength(lens[e] * p); tk.setAttribute("transform", `translate(${r2(pt.x)} ${r2(pt.y)})`); } catch { /* not laid out */ }
    };
    const finish = () => { const from = steps[si - 1]; if (from && from.k === "node") { mask |= 1 << from.n; setDone(mask); } };
    const enter = (s: Step) => {
      if (s.k === "node") {
        setActive(s.n);
        showToken(false);
        if (performance.now() > live.current.pinnedUntil) setSelected(s.n);
      } else if (s.k === "edge") { finish(); setActive(-1); showToken(true); }
      else if (s.k === "save") { finish(); setActive(-1); setSaving(true); }
      else setSaving(false);
    };
    const restart = () => {
      branch = 1 - branch; steps = runOf(branch); si = 0; st = 0; mask = 0;
      setDone(0);
      if (lit.current) lit.current.style.opacity = "1";
      for (let e = 0; e < 4; e++) setFill(e, 0);
      enter(steps[0]);
    };
    const step = (dt: number) => {
      const s = steps[si];
      st += dt * Math.min(2, Math.max(0.3, live.current.speed));
      const p = Math.min(1, st / s.d);
      if (s.k === "edge") {
        const q = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // ease in-out
        setFill(s.e, q);
        place(s.e, q);
      }
      if (s.k === "rest" && lit.current) lit.current.style.opacity = p > 0.62 ? "0" : "1";
      if (st >= s.d) {
        if (s.k === "edge") showToken(false);
        st = 0; si++;
        if (si >= steps.length) restart();
        else enter(steps[si]);
      }
    };
    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(50, now - (prev || now));
      prev = now;
      if (live.current.autoplay) step(dt);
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
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", kick);
      reduced.removeEventListener?.("change", kick);
    };
  }, []);

  const pick = (i: number) => {
    live.current.pinnedUntil = performance.now() + 6000;
    setSelected(i);
    onSelect?.(i);
    tick();
  };
  const order = [0, 1, 2, 3, 4];
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const j = order[(order.indexOf(i) + (e.key === "ArrowRight" ? 1 : order.length - 1)) % order.length];
    btns.current[j]?.focus();
    pick(j);
  };
  const sel = NODES[selected] ?? NODES[1];

  return (
    <div ref={root} className="tfc-root" style={{ "--acc": accent } as CSSProperties}>
      <style>{css}</style>
      <div className="tfc-head">
        <b>{name}</b>
        <span className={`tfc-saved${saving ? " tfc-busy" : ""}`} aria-live="polite">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M12.6 6.4A4.8 4.8 0 0 0 3.7 5.6M3.4 9.6a4.8 4.8 0 0 0 8.9.8M3.6 3.2v2.6h2.6M12.4 12.8v-2.6H9.8" /></svg>
          <span>{saving ? "Saving…" : "Saved just now"}</span>
        </span>
      </div>
      <div className="tfc-plane">
        <svg className="tfc-wires" viewBox="0 0 396 210" aria-hidden>
          {EDGES.map((d, i) => <path key={i} ref={(p) => { guides.current[i] = p; }} d={d} className="tfc-wire" />)}
          <g ref={lit} className="tfc-lit">
            {EDGES.map((d, i) => <path key={i} ref={(p) => { fills.current[i] = p; }} d={d} pathLength={1} className="tfc-fill" style={{ strokeDashoffset: i === 0 ? 0 : 1 }} />)}
          </g>
          {([[255, 95, "full-time"], [255, 155, "contractor"]] as const).map(([x, y, t]) => (
            <g key={t} transform={`translate(${x} ${y})`}>
              <rect x={-t.length * 2.2 - 4} y={-6} width={t.length * 4.4 + 8} height={12} rx={6} className="tfc-lab" />
              <text textAnchor="middle" y={2.4}>{t}</text>
            </g>
          ))}
          <g ref={token} className="tfc-token" style={{ opacity: 0 }} transform="translate(70 62)">
            <circle r="8" className="tfc-halo" />
            <circle r="3.4" />
          </g>
        </svg>
        {NODES.map((n, i) => (
          <button
            key={i}
            ref={(b) => { btns.current[i] = b; }}
            type="button"
            className={`tfc-node tfc-k-${n.kind}${active === i ? " tfc-act" : ""}${done & (1 << i) ? " tfc-done" : ""}${selected === i ? " tfc-sel" : ""}`}
            style={{ left: n.x, top: n.y, width: n.w }}
            aria-pressed={selected === i}
            aria-label={`${n.title}: ${n.sub}`}
            onClick={() => pick(i)}
            onKeyDown={(e) => onKey(e, i)}
          >
            <span className="tfc-nh">
              <span className="tfc-gl"><Glyph kind={n.kind} /></span>
              <b>{n.title}</b>
              <span className="tfc-st" aria-hidden><svg viewBox="0 0 16 16"><path d="M4.5 8.4l2.3 2.2 4.7-4.9" /></svg></span>
            </span>
            <span className="tfc-ns">{n.sub}</span>
            {n.chips && <span className="tfc-chips">{n.chips.map((c) => <i key={c}>{c}</i>)}</span>}
          </button>
        ))}
      </div>
      <div className="tfc-insp" aria-live="polite">
        <span key={selected} className="tfc-in">
          <span className={`tfc-gl tfc-k-${sel.kind}`}><Glyph kind={sel.kind} /></span>
          <b>{sel.title}</b>
          <span className="tfc-dim">{sel.sub}</span>
          <span className="tfc-next">Next <b>{sel.next}</b></span>
        </span>
      </div>
    </div>
  );
}

const css = `
.tfc-root { --acc: #f2994a; position: relative; width: 396px; height: 276px; flex: none; border-radius: 14px; overflow: hidden; font-family: inherit; color: #18161a; text-align: left;
  background-color: #f6f5f4; background-image: radial-gradient(circle at 1px 1px, rgba(0,0,0,.09) 1px, transparent 1.2px); background-size: 14px 14px;
  box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 2px rgba(0,0,0,.04), 0 18px 40px -24px rgba(0,0,0,.28); -webkit-font-smoothing: antialiased; }
.tfc-root *, .tfc-root *::before, .tfc-root *::after { box-sizing: border-box; }
.tfc-root[data-off="1"] * { animation-play-state: paused !important; }
.tfc-head { position: absolute; left: 0; right: 0; top: 0; height: 34px; display: flex; align-items: center; justify-content: space-between; padding: 0 12px 0 14px;
  background: rgba(255,255,255,.86); box-shadow: 0 1px 0 rgba(0,0,0,.06); font-size: 11.5px; white-space: nowrap; }
.tfc-head b { font-weight: 600; letter-spacing: -.01em; }
.tfc-saved { display: inline-flex; align-items: center; gap: 5px; font-size: 10.5px; color: #1f9256; transition: color .25s; }
.tfc-saved svg { width: 11px; fill: none; stroke: currentColor; stroke-width: 1.5; stroke-linecap: round; stroke-linejoin: round; }
.tfc-busy { color: #8d8a90; }
.tfc-busy svg { animation: tfc-spin .8s linear infinite; }
@keyframes tfc-spin { to { transform: rotate(360deg); } }

.tfc-plane { position: absolute; left: 0; top: 34px; width: 396px; height: 210px; }
.tfc-wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 2; }
.tfc-wire { fill: none; stroke: #d3cfcf; stroke-width: 1.3; }
.tfc-fill { fill: none; stroke: var(--acc); stroke-width: 1.8; stroke-linecap: round; stroke-dasharray: 1 1; }
.tfc-lit { transition: opacity .45s ease; }
.tfc-lab { fill: #f6f5f4; stroke: rgba(0,0,0,.08); stroke-width: .8; }
.tfc-wires text { font: 500 6.4px system-ui, sans-serif; fill: #8d8a90; }
.tfc-token { transition: opacity .18s; }
.tfc-token circle { fill: var(--acc); }
.tfc-token .tfc-halo { opacity: .28; }

.tfc-node { position: absolute; z-index: 1; display: flex; flex-direction: column; align-items: stretch; gap: 4px; padding: 8px 9px 9px; border: 0; border-radius: 9px; background: #fff;
  font: inherit; color: inherit; text-align: left; cursor: pointer; box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 1px 3px rgba(0,0,0,.05);
  transition: box-shadow .3s ease, transform .3s cubic-bezier(.3,1.4,.5,1), background .3s; }
.tfc-node:hover { transform: translateY(-1px); }
.tfc-node:active { transform: scale(.97); }
.tfc-node:focus-visible { outline: 2px solid #18161a; outline-offset: 3px; }
.tfc-nh { display: flex; align-items: center; gap: 6px; font-size: 11px; }
.tfc-nh b { font-weight: 600; letter-spacing: -.01em; white-space: nowrap; }
.tfc-gl { flex: none; width: 16px; height: 16px; border-radius: 5px; display: grid; place-items: center; background: #18161a; }
.tfc-gl svg { width: 82%; height: 82%; }
.tfc-k-check .tfc-gl, .tfc-gl.tfc-k-check { background: #f29a3e; border-radius: 50%; }
.tfc-k-branch .tfc-gl, .tfc-gl.tfc-k-branch { background: #6e6ae8; }
.tfc-k-action .tfc-gl, .tfc-gl.tfc-k-action { background: #3f7cf0; }
.tfc-ns { font-size: 9.5px; color: #77737a; white-space: nowrap; }
.tfc-chips { display: flex; gap: 3px; }
.tfc-chips i { font-style: normal; font-size: 8.5px; color: #77737a; background: #f2f1f0; border-radius: 4px; padding: 2px 5px; }
.tfc-st { margin-left: auto; width: 13px; height: 13px; border-radius: 50%; display: grid; place-items: center; background: #1f9256; transform: scale(0); transition: transform .38s cubic-bezier(.3,1.6,.5,1); }
.tfc-st svg { width: 80%; fill: none; stroke: #fff; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.tfc-done .tfc-st { transform: scale(1); }
.tfc-sel { box-shadow: 0 0 0 1.5px color-mix(in srgb, var(--acc) 70%, #fff), 0 4px 14px -6px color-mix(in srgb, var(--acc) 50%, transparent); background: color-mix(in srgb, var(--acc) 5%, #fff); }
.tfc-act { box-shadow: 0 0 0 2px var(--acc), 0 0 0 6px color-mix(in srgb, var(--acc) 18%, transparent), 0 8px 22px -8px color-mix(in srgb, var(--acc) 70%, transparent); }
.tfc-act .tfc-gl { animation: tfc-beat 1s ease-in-out infinite; }
@keyframes tfc-beat { 50% { transform: scale(1.12); } }

.tfc-insp { position: absolute; left: 8px; right: 8px; bottom: 8px; height: 26px; border-radius: 8px; background: #fff; box-shadow: 0 0 0 1px rgba(0,0,0,.07), 0 4px 12px -8px rgba(0,0,0,.25);
  display: flex; align-items: center; padding: 0 9px; font-size: 10.5px; white-space: nowrap; overflow: hidden; }
.tfc-in { display: flex; align-items: center; gap: 6px; width: 100%; animation: tfc-in .32s cubic-bezier(.3,1.3,.5,1); }
@keyframes tfc-in { from { opacity: 0; transform: translateY(5px); } }
.tfc-in .tfc-gl { width: 14px; height: 14px; }
.tfc-in > b { font-weight: 600; }
.tfc-dim { color: #8d8a90; }
.tfc-next { margin-left: auto; color: #8d8a90; }
.tfc-next b { color: #18161a; font-weight: 500; }
@media (prefers-reduced-motion: reduce) {
  .tfc-act .tfc-gl, .tfc-busy svg, .tfc-in { animation: none !important; }
  .tfc-node, .tfc-st { transition: none; }
}
`;
