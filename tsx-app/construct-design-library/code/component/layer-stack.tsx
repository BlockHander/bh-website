"use client";
// Construct Design · layer-stack. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=layer-stack

/**
 * LAYER STACK
 *
 * Three labelled plates in isometric, stacked tight on a dark ground, like the layers of a product
 * (Interface, Logic, Data). Each plate has a small mono tag and a simple drawing on its face: a screen of
 * blocks, a wire graph, a grid of dots. Beside the stack a numbered list names the layers, with a thin
 * accent bar beside the current one, its count ("48 rules") and a one-line caption.
 *
 * Point at the stack and the plates open apart on a spring; the one you point at lifts and lights in the
 * accent, and its caption opens in the list. Drag up to pull them further apart; let go and they settle.
 * Left alone it walks the layers one by one, then closes for a breath and opens again. 416 by 280px.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <LayerStack accent="#ffb23f" onSelect={(i) => console.log(i)} />
 *   <LayerStack layers={[{ name: "Edge", caption: "Requests land here.", meta: "9 regions" }, ...]} tilt="low" />
 *
 * Props
 *   layers    the plates, top first, each                                   Interface, Logic, Data
 *             { name, caption, meta }; up to four
 *   accent    the colour of the lit plate, the bar and the numbers          "#ffb23f"
 *   spread    how far the plates open, a multiplier (at least 0.3)          1
 *   tilt      the view: "iso" or the flatter "low"                          "iso"
 *   autoplay  walks the layers by itself while nobody touches it            true
 *   sound     a soft tick when a new layer                                  true
 *             lights (only after a first click)
 *   onSelect  called with the index of the layer someone picks              none
 *
 * Keys: the list items are buttons; Up and Down (or Left and Right) move to the next layer and wrap.
 * Reduced motion: no autoplay and no spring, the plates jump to their place.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent, PointerEvent as ReactPointerEvent } from "react";

export type Layer = { name: string; caption: string; meta: string };
export type LayerStackProps = {
  layers?: Layer[];
  accent?: string;
  spread?: number;
  tilt?: "iso" | "low";
  autoplay?: boolean;
  sound?: boolean;
  onSelect?: (index: number) => void;
};

const LAYERS: Layer[] = [
  { name: "Interface", caption: "What people touch: screens, forms, widgets.", meta: "12 views" },
  { name: "Logic", caption: "Rules and models that decide what is next.", meta: "48 rules" },
  { name: "Data", caption: "Every record, event and file in one place.", meta: "2.1 M rows" },
];

/* spring constants, tuned by hand: a quick open, a soft settle */
const STIFF = 170;
const DAMP = 17;
const REST = 0.22; // how far apart the plates sit when nobody is looking
const OPEN = 1;

const Face = ({ i }: { i: number }) => {
  if (i % 3 === 0)
    return (
      <svg viewBox="0 0 100 100" className="lys-art" aria-hidden="true">
        <rect x="10" y="12" width="80" height="8" rx="4" />
        <rect x="10" y="28" width="38" height="34" rx="5" />
        <rect x="52" y="28" width="38" height="34" rx="5" className="lys-hot" />
        <rect x="10" y="70" width="52" height="5" rx="2.5" />
        <rect x="10" y="80" width="34" height="5" rx="2.5" />
        <rect x="66" y="74" width="24" height="11" rx="5.5" className="lys-hot" />
      </svg>
    );
  if (i % 3 === 1)
    return (
      <svg viewBox="0 0 100 100" className="lys-art" aria-hidden="true">
        <path d="M18 22 L48 40 L82 24 M48 40 L52 72 L84 78 M18 60 L52 72 M52 72 L28 88" className="lys-wire" />
        <path d="M18 22 L48 40 L52 72 L84 78" className="lys-wire lys-hotline" />
        {[
          [18, 22],
          [48, 40],
          [82, 24],
          [52, 72],
          [84, 78],
          [18, 60],
          [28, 88],
        ].map(([x, y], j) => (
          <circle key={j} cx={x} cy={y} r={j === 4 ? 6 : 4.2} className={j === 4 ? "lys-hot" : undefined} />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 100 100" className="lys-art" aria-hidden="true">
      {Array.from({ length: 36 }, (_, j) => (
        <circle key={j} cx={16 + (j % 6) * 13.6} cy={16 + Math.floor(j / 6) * 13.6} r={j === 14 || j === 21 ? 4.4 : 3} className={j === 14 || j === 21 ? "lys-hot" : undefined} />
      ))}
    </svg>
  );
};

export default function LayerStack({ layers = LAYERS, accent = "#ffb23f", spread = 1, tilt = "iso", autoplay = true, sound = true, onSelect }: LayerStackProps) {
  const list = layers.slice(0, 4);
  const n = list.length;
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const S = useRef({ x: OPEN, v: 0, target: OPEN, raf: 0, last: 0, hover: false, drag: null as null | { y: number; from: number }, heldAt: -1e9, visible: true, sound, onSelect });
  S.current.sound = sound;
  S.current.onSelect = onSelect;

  const tick = useCallback((f: number) => {
    if (!S.current.sound || document.documentElement.dataset.cdMute === "1") return;
    try {
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctx) return;
      const ctx = audio.current ?? (audio.current = new Ctx());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g).connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  }, []);
  useEffect(() => () => void audio.current?.close(), []);

  /* the spread is a spring written into --lys-s; the loop runs only until it rests */
  const kick = useCallback(() => {
    const s = S.current;
    const el = rootRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.x = s.target;
      el.style.setProperty("--lys-s", s.x.toFixed(4));
      return;
    }
    if (s.raf) return;
    s.last = 0;
    const step = (now: number) => {
      const dt = Math.min(0.05, s.last ? (now - s.last) / 1000 : 1 / 60);
      s.last = now;
      if (!s.drag) {
        s.v += (STIFF * (s.target - s.x) - DAMP * s.v) * dt;
        s.x += s.v * dt;
      }
      el.style.setProperty("--lys-s", s.x.toFixed(4));
      const still = !s.drag && Math.abs(s.target - s.x) < 0.001 && Math.abs(s.v) < 0.001;
      if (still) {
        s.x = s.target;
        el.style.setProperty("--lys-s", s.x.toFixed(4));
      }
      s.raf = still || document.hidden ? 0 : requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }, []);
  const aim = useCallback(
    (t: number) => {
      S.current.target = t;
      kick();
    },
    [kick],
  );
  useEffect(() => () => cancelAnimationFrame(S.current.raf), []);

  /* autoplay: open, walk the layers, close for a breath, again */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (S.current.visible = e.isIntersecting));
    io.observe(el);
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    let beat = 0;
    const id = window.setInterval(() => {
      const s = S.current;
      if (!s.visible || document.hidden || s.hover || s.drag || performance.now() - s.heldAt < 6000) return;
      beat = (beat + 1) % (n + 1);
      if (beat === n) aim(REST);
      else {
        aim(OPEN);
        setActive(beat);
      }
    }, 1500);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [autoplay, n, aim]);

  const pick = (i: number, sound = true) => {
    const k = ((i % n) + n) % n;
    S.current.heldAt = performance.now();
    setActive((a) => {
      if (a !== k && sound) tick(1000 + k * 220);
      return k;
    });
    S.current.onSelect?.(k);
    aim(OPEN);
  };
  const onKey = (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      pick(active + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      pick(active - 1);
    }
  };

  /* drag: pull up to spread further, release to settle */
  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = S.current;
    s.drag = { y: e.clientY, from: s.x };
    s.v = 0;
    s.heldAt = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
    kick();
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = S.current;
    if (!s.drag) return;
    s.x = Math.max(0, Math.min(2.2, s.drag.from + (s.drag.y - e.clientY) / 70));
  };
  const up = () => {
    const s = S.current;
    if (!s.drag) return;
    s.drag = null;
    s.heldAt = performance.now();
    aim(s.hover ? OPEN : REST);
  };

  const style = { "--lys-a": accent, "--lys-k": Math.max(0.3, spread), "--lys-s": OPEN } as CSSProperties;
  return (
    <div
      ref={rootRef}
      className={`lys-root lys-t-${tilt}`}
      style={style}
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        S.current.hover = true;
        aim(OPEN);
      }}
      onPointerLeave={() => {
        S.current.hover = false;
        S.current.heldAt = performance.now();
        if (!S.current.drag) aim(REST);
      }}
    >
      <style>{CSS}</style>
      <div className="lys-stack" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} aria-hidden="true">
        <div className="lys-iso">
          {list
            .map((l, i) => (
              <div
                key={l.name}
                className={`lys-plate${active === i ? " lys-on" : ""}`}
                style={{ "--z": n - 1 - i } as CSSProperties}
                onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
              >
                <div className="lys-top">
                  <span className="lys-tag">{`0${i + 1} ${l.name.toUpperCase()}`}</span>
                  <Face i={i} />
                </div>
                <div className="lys-edge-a" />
                <div className="lys-edge-b" />
              </div>
            ))
            .reverse()}
        </div>
        <span className="lys-hint">Drag up</span>
      </div>

      <ol className="lys-list" onKeyDown={onKey}>
        <span className="lys-bar" style={{ transform: `translateY(${active * 100}%)`, height: `${100 / n}%` }} aria-hidden="true" />
        {list.map((l, i) => (
          <li key={l.name} style={{ height: `${100 / n}%` }}>
            <button type="button" aria-pressed={active === i} className={active === i ? "lys-cur" : undefined} onClick={() => pick(i)} onPointerEnter={(e) => e.pointerType === "mouse" && pick(i, false)}>
              <span className="lys-n">
                0{i + 1}
                <em>{l.meta}</em>
              </span>
              <b>{l.name}</b>
              <span className="lys-cap">{l.caption}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

const CSS = `
.lys-root{--lys-ink:#eeeae2;--lys-mut:#7f7c76;position:relative;display:grid;grid-template-columns:1fr 168px;gap:10px;align-items:center;width:min(100%,416px);height:280px;margin:0 auto;
  color:var(--lys-ink);font-family:inherit;font-size:14px;line-height:1.3;-webkit-font-smoothing:antialiased;user-select:none}
.lys-root,.lys-root *,.lys-root *::before,.lys-root *::after{box-sizing:border-box}
.lys-root :where(button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;text-align:left;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.lys-root :where(ol,li){margin:0;padding:0;list-style:none}
.lys-root svg{display:block;max-width:none}
.lys-root :where(button):focus-visible{outline:2px solid var(--lys-a);outline-offset:2px;border-radius:6px}
.lys-stack{position:relative;height:100%;cursor:grab;touch-action:none}
.lys-stack:active{cursor:grabbing}
.lys-iso{position:absolute;left:50%;top:52%;width:132px;height:132px;margin:-66px 0 0 -66px;transform-style:preserve-3d;transform:rotateX(58deg) rotateZ(-45deg)}
.lys-t-low .lys-iso{transform:rotateX(68deg) rotateZ(-38deg);top:56%}
.lys-plate{position:absolute;inset:0;transform-style:preserve-3d;
  transform:translateZ(calc((var(--z) - 1) * (10px + 46px * var(--lys-s) * var(--lys-k))))}
.lys-plate.lys-on .lys-top{transform:translateZ(calc(14px * var(--lys-s)))}
.lys-plate.lys-on .lys-edge-a{transform:translateZ(calc(14px * var(--lys-s))) rotateX(-90deg)}
.lys-plate.lys-on .lys-edge-b{transform:translateZ(calc(14px * var(--lys-s))) rotateY(90deg)}
.lys-top{position:absolute;inset:0;border-radius:12px;padding:10px;background:#23252b;box-shadow:inset 0 0 0 1px rgba(238,234,226,.14);transition:transform .45s cubic-bezier(.3,1.4,.5,1),background-color .3s,box-shadow .3s}
.lys-on .lys-top{background:color-mix(in srgb,var(--lys-a) 14%,#23252b);box-shadow:inset 0 0 0 1.5px var(--lys-a)}
.lys-edge-a,.lys-edge-b{position:absolute;background:#15161a;transition:transform .45s cubic-bezier(.3,1.4,.5,1)}
.lys-edge-a{left:10px;right:0;top:100%;height:7px;transform-origin:top;transform:rotateX(-90deg)}
.lys-edge-b{top:10px;bottom:0;left:100%;width:7px;transform-origin:left;transform:rotateY(90deg);background:#0d0e11}
.lys-on .lys-edge-a{background:color-mix(in srgb,var(--lys-a) 45%,#15161a)}
.lys-on .lys-edge-b{background:color-mix(in srgb,var(--lys-a) 30%,#0d0e11)}
.lys-tag{display:block;font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:7px;letter-spacing:.1em;color:var(--lys-mut);margin-bottom:4px;transition:color .3s}
.lys-on .lys-tag{color:var(--lys-a)}
.lys-art{width:100%;height:auto;fill:rgba(238,234,226,.16);stroke:none}
.lys-art .lys-wire{fill:none;stroke:rgba(238,234,226,.28);stroke-width:2}
.lys-art .lys-hotline{stroke:rgba(238,234,226,.5);stroke-width:3}
.lys-art circle{fill:#2e3037;stroke:rgba(238,234,226,.45);stroke-width:1.6}
.lys-art .lys-hot{fill:rgba(238,234,226,.42)}
.lys-on .lys-art .lys-hot{fill:var(--lys-a);stroke:var(--lys-a)}
.lys-on .lys-art .lys-hotline{stroke:var(--lys-a)}
.lys-hint{position:absolute;left:4px;bottom:2px;font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:var(--lys-mut);display:flex;align-items:center;gap:6px}
.lys-hint::before{content:"";width:7px;height:7px;border:solid currentColor;border-width:1.5px 0 0 1.5px;transform:translateY(2px) rotate(45deg)}
.lys-list{position:relative;height:228px;border-left:1px solid rgba(238,234,226,.12)}
.lys-bar{position:absolute;left:-1px;top:0;width:2px;background:var(--lys-a);transition:transform .5s cubic-bezier(.3,1.3,.5,1)}
.lys-list li{display:block}
.lys-list button{display:flex;flex-direction:column;justify-content:center;gap:3px;width:100%;height:100%;padding:0 0 0 14px;color:var(--lys-mut);transition:color .3s}
.lys-n{display:flex;justify-content:space-between;font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace;font-size:9.5px;letter-spacing:.08em}
.lys-n em{font-style:normal;opacity:0;transition:opacity .3s}
.lys-list b{font-size:17px;font-weight:600;letter-spacing:-.03em;line-height:1.1}
.lys-cap{font-size:11.5px;line-height:1.35;color:#a8a49c;max-height:0;opacity:0;overflow:hidden;transition:opacity .3s}
.lys-cur{color:var(--lys-ink)!important}
.lys-cur .lys-n{color:var(--lys-a)}
.lys-cur .lys-n em{opacity:1}
.lys-cur .lys-cap{max-height:4.2em;opacity:1}
@media (prefers-reduced-motion:reduce){.lys-root *{transition:none!important}}
`;
