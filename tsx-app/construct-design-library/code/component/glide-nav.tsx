"use client";
// Construct Design · glide-nav. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=glide-nav

/**
 * GLIDE NAV
 *
 * A small translucent pill nav for the bottom of a photograph. It sits on a 4:3 scene painted in CSS (a
 * pale sky, a band of sea, a sandy bluff with grain), as frosted glass with mono uppercase labels. The
 * active item wears a solid accent pill, and the page it points at is written large in the sky above with
 * a counter ("02 / 05"); the title rolls up to the next name when the pill moves.
 *
 * The active pill glides on a spring, its leading edge first and its trailing edge catching up, so it
 * stretches as it travels. The item under the pointer previews with a faint ghost pill. Left alone it demos
 * itself: the ghost previews the next item, then the pill follows it. The label colour on the pill is
 * picked for contrast with the accent. Up to 520px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <GlideNav items={["Home", "Boards", "Camp", "Book", "Find us"]} onChange={(i, label) => go(label)} />
 *   <GlideNav ground="paper" size="s" showTitle={false} autoplay={false} />
 *
 * Props
 *   items         the nav labels                                        ["Home", "Boards", "Camp", "Book", "Find us"]
 *   defaultIndex  which item starts active                              0
 *   accent        the active pill's colour                              "#8fcbbd"
 *   ground        the scene behind it: "coast", "dusk" or "paper"       "coast"
 *   size          "s", "m" or "l"                                       "m"
 *   showTitle     the big page name and counter in the sky              true
 *   autoplay      moves to the next item by                             true
 *                 itself while nobody touches it
 *   interval      ms between autoplay steps (at least 1200)             2200
 *   sound         a soft tick on each pick (only after a first click)   true
 *   onChange      called with the index and                             none
 *                 label of the new active item
 *
 * Keys: one tab stop; Left and Right (or Up and Down) move the pill and wrap, Home and End jump to the ends.
 * Reduced motion: no autoplay, the pill and the title jump instead of gliding.
 */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent } from "react";

export type GlideNavProps = {
  items?: string[];
  defaultIndex?: number;
  accent?: string;
  ground?: "coast" | "dusk" | "paper";
  size?: "s" | "m" | "l";
  showTitle?: boolean;
  autoplay?: boolean;
  interval?: number;
  sound?: boolean;
  onChange?: (index: number, label: string) => void;
};

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

/** Readable ink for a pill of this colour: dark on light accents, white on deep ones. */
function inkOn(hex: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return "#10201f";
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.3 ? "#10201f" : "#ffffff";
}

export default function GlideNav({
  items = ["Home", "Boards", "Camp", "Book", "Find us"],
  defaultIndex = 0,
  accent = "#8fcbbd",
  ground = "coast",
  size = "m",
  showTitle = true,
  autoplay = true,
  interval = 2200,
  sound = true,
  onChange,
}: GlideNavProps) {
  const n = Math.max(1, items.length);
  const [active, setActive] = useState(() => Math.min(n - 1, Math.max(0, defaultIndex)));
  const [turn, setTurn] = useState(0);
  const activeRef = useRef(active);
  activeRef.current = active;
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const touched = useRef(-1e9);
  const inside = useRef(false);
  const audio = useRef<AudioContext | null>(null);
  const live = useRef({ sound, onChange, items });
  live.current = { sound, onChange, items };

  const tick = (f: number) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audio.current ?? (audio.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* silent */
    }
  };
  useEffect(() => () => void audio.current?.close(), []);

  /* the two edges of a pill are registered lengths on the track; CSS springs them */
  const place = (i: number, key: "a" | "h") => {
    const tr = trackRef.current;
    const b = btns.current[i];
    if (!tr || !b) return;
    const l = b.offsetLeft;
    if (key === "a") {
      const prev = parseFloat(tr.style.getPropertyValue("--gln-al") || "0");
      tr.dataset.dir = l >= prev ? "r" : "l";
    }
    tr.style.setProperty(`--gln-${key}l`, `${l}px`);
    tr.style.setProperty(`--gln-${key}r`, `${l + b.offsetWidth}px`);
  };
  const snap = (fn: () => void) => {
    const tr = trackRef.current;
    if (!tr) return fn();
    tr.classList.add("gln-snap");
    fn();
    void tr.offsetWidth;
    tr.classList.remove("gln-snap");
  };
  const ghost = (i: number) => {
    const tr = trackRef.current;
    if (!tr) return;
    if (i < 0) return tr.classList.remove("gln-hov");
    if (!tr.classList.contains("gln-hov")) snap(() => place(i, "h"));
    else place(i, "h");
    tr.classList.add("gln-hov");
    tr.classList.toggle("gln-hov-on", i === activeRef.current);
  };

  useIso(() => {
    if (turn === 0) snap(() => place(active, "a"));
    else place(active, "a");
    trackRef.current?.classList.toggle("gln-hov-on", false);
  }, [active, turn]);
  useEffect(() => {
    const tr = trackRef.current;
    if (!tr) return;
    const again = () => snap(() => place(active, "a"));
    const ro = new ResizeObserver(again);
    ro.observe(tr);
    document.fonts?.ready.then(again).catch(() => {});
    return () => ro.disconnect();
  }, [active, size]);

  const select = (i: number, user: boolean) => {
    const k = ((i % n) + n) % n;
    if (user) {
      touched.current = performance.now();
      tick(1250 + k * 110);
    }
    setActive(k);
    setTurn((t) => t + 1);
    live.current.onChange?.(k, live.current.items[k] ?? "");
  };

  /* left alone it demos itself: a ghost previews the next item, then the pill follows it */
  useEffect(() => {
    const root = rootRef.current;
    if (!autoplay || !root || n < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    let t1 = 0;
    let t2 = 0;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(root);
    const id = window.setInterval(
      () => {
        if (!visible || document.hidden || inside.current || performance.now() - touched.current < 6000) return;
        const next = (activeRef.current + 1) % n;
        ghost(next);
        window.clearTimeout(t1);
        window.clearTimeout(t2);
        t1 = window.setTimeout(() => {
          setActive(next);
          setTurn((t) => t + 1);
          live.current.onChange?.(next, live.current.items[next] ?? "");
          t2 = window.setTimeout(() => !inside.current && ghost(-1), 380);
        }, 520);
      },
      Math.max(1200, interval),
    );
    return () => {
      io.disconnect();
      window.clearInterval(id);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [autoplay, interval, n]);

  const onKey = (e: RKeyboardEvent) => {
    let i = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") i = active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") i = active - 1;
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    if (i === -1 && e.key !== "ArrowLeft" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const k = ((i % n) + n) % n;
    select(k, true);
    btns.current[k]?.focus();
  };

  const prev = (active - 1 + n) % n;
  const style = { "--gln-acc": accent, "--gln-ink": inkOn(accent) } as CSSProperties;

  return (
    <div ref={rootRef} className={`gln-root gln-${ground} gln-${size}`} style={style}>
      <style>{CSS}</style>
      <div className="gln-scene" aria-hidden="true">
        <span className="gln-sea" />
        <span className="gln-land" />
        <span className="gln-grain" />
      </div>
      {showTitle && (
        <div className="gln-title" aria-hidden="true">
          <span className="gln-no">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          <span className="gln-stack">
            {items.map((it, i) => (
              <span key={i} className={i === active ? "gln-on" : i === prev && turn > 0 ? "gln-out" : "gln-wait"}>
                {it}
              </span>
            ))}
          </span>
        </div>
      )}
      <nav className="gln-nav" aria-label="Sections">
        <div
          ref={trackRef}
          className="gln-track"
          onKeyDown={onKey}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") inside.current = true;
          }}
          onPointerLeave={() => {
            inside.current = false;
            ghost(-1);
          }}
        >
          <span className="gln-pill gln-g" aria-hidden="true">
            <span>
              <i />
            </span>
          </span>
          <span className="gln-pill gln-a" aria-hidden="true">
            <span>
              <i />
            </span>
          </span>
          {items.map((it, i) => (
            <button
              key={i}
              ref={(el) => {
                btns.current[i] = el;
              }}
              type="button"
              className={i === active ? "gln-cur" : undefined}
              aria-current={i === active ? "page" : undefined}
              tabIndex={i === active ? 0 : -1}
              onPointerEnter={(e) => e.pointerType === "mouse" && ghost(i)}
              onClick={() => select(i, true)}
            >
              <span className="gln-t">{it}</span>
              <span className="gln-ta" aria-hidden="true">
                {it}
              </span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

const SPRING = "linear(0,0.061,0.202,0.372,0.54,0.689,0.809,0.899,0.963,1.003,1.026,1.036,1.038,1.035,1.029,1.023,1.016,1.011,1.006,1.003,1.001,1)";
const NOISE =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .1 0 0 0 0 .1 0 0 0 .8 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")";

const CSS = `
@property --gln-al{syntax:"<length>";inherits:true;initial-value:0px}
@property --gln-ar{syntax:"<length>";inherits:true;initial-value:0px}
@property --gln-hl{syntax:"<length>";inherits:true;initial-value:0px}
@property --gln-hr{syntax:"<length>";inherits:true;initial-value:0px}
.gln-root{--spring:${SPRING};--s:1;position:relative;isolation:isolate;overflow:hidden;width:min(calc(100% - 24px),520px);aspect-ratio:4/3;max-height:calc(100% - 24px);
  border-radius:22px;font-family:inherit;font-size:16px;line-height:1.2;color:#14262a;-webkit-font-smoothing:antialiased;container-type:inline-size;box-sizing:border-box}
.gln-root *,.gln-root ::before,.gln-root ::after{box-sizing:border-box}
.gln-s{--s:.86}.gln-l{--s:1.16}

/* the ground: a photograph's light in CSS, a sky, a band of sea, a sandy bluff */
.gln-scene,.gln-scene>span{position:absolute;inset:0;pointer-events:none}
.gln-scene{background:linear-gradient(180deg,#c7d1d3 0%,#dcdcd3 34%,#e9e0cf 55%)}
.gln-sea{top:55% !important;bottom:18% !important;background:linear-gradient(180deg,#6d8a93 0%,#86a0a3 60%,#a6b6b1 100%);box-shadow:0 -1px 0 rgba(255,255,255,.35)}
.gln-land{top:auto !important;height:36%;background:radial-gradient(58% 70% at 6% 108%,rgba(104,116,66,.96) 0 46%,rgba(104,116,66,0) 74%),radial-gradient(64% 64% at 98% 112%,rgba(118,128,78,.95) 0 44%,rgba(118,128,78,0) 72%),
  linear-gradient(178deg,rgba(214,190,146,0) 0 20%,#d7bd90 42%,#c19f6c 100%)}
.gln-grain{opacity:.16;mix-blend-mode:multiply;background-image:${NOISE}}
.gln-scene::after{content:"";position:absolute;inset:0;background:radial-gradient(60% 50% at 78% 8%,rgba(255,250,236,.75),rgba(255,250,236,0) 70%)}
.gln-dusk .gln-scene{background:linear-gradient(180deg,#1e2c46 0%,#4a4a62 30%,#b9786a 52%,#e3a777 56%)}
.gln-dusk .gln-sea{background:linear-gradient(180deg,#3b4a63 0%,#2d3a50 100%);box-shadow:0 -1px 0 rgba(255,210,170,.5)}
.gln-dusk .gln-land{background:radial-gradient(58% 70% at 6% 108%,rgba(30,34,26,.96) 0 46%,rgba(30,34,26,0) 74%),radial-gradient(64% 64% at 98% 112%,rgba(36,38,28,.95) 0 44%,rgba(36,38,28,0) 72%),linear-gradient(178deg,rgba(90,70,54,0) 0 20%,#5a4636 42%,#2e241d 100%)}
.gln-dusk .gln-scene::after{background:radial-gradient(40% 30% at 50% 54%,rgba(255,196,140,.55),rgba(255,196,140,0) 70%)}
.gln-dusk{color:#fff4e8}
.gln-paper .gln-scene{background:#f1ece3}
.gln-paper .gln-sea,.gln-paper .gln-land{display:none}
.gln-paper .gln-scene::after{background:radial-gradient(70% 60% at 50% 0%,rgba(255,255,255,.7),rgba(255,255,255,0))}

/* the page the nav is pointing at, written large in the sky */
.gln-title{position:absolute;left:0;right:0;top:15%;display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}
.gln-no{font-family:ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;font-size:11px;letter-spacing:.08em;opacity:.7;font-variant-numeric:tabular-nums}
.gln-stack{display:inline-grid;overflow:hidden;padding:.04em .2em .14em;font-weight:700;font-size:clamp(30px,11cqi,58px);letter-spacing:-.045em;line-height:1}
.gln-stack>span{grid-area:1/1;white-space:nowrap;transition:transform .7s var(--spring),opacity .35s ease}
.gln-stack>.gln-out{transform:translateY(-105%);opacity:0}
.gln-stack>.gln-wait{transform:translateY(105%);opacity:0;transition:none}

/* the nav */
.gln-nav{position:absolute;left:50%;bottom:7%;translate:-50% 0;max-width:calc(100% - 20px)}
.gln-track{--gln-al:0px;--gln-ar:0px;--gln-hl:0px;--gln-hr:0px;position:relative;display:flex;padding:calc(3px*var(--s));border-radius:99px;isolation:isolate;
  transition:--gln-al .5s var(--spring),--gln-ar .5s var(--spring),--gln-hl .3s var(--spring),--gln-hr .3s var(--spring)}
.gln-track[data-dir=r]{transition:--gln-al .66s var(--spring),--gln-ar .4s var(--spring),--gln-hl .3s var(--spring),--gln-hr .3s var(--spring)}
.gln-track[data-dir=l]{transition:--gln-al .4s var(--spring),--gln-ar .66s var(--spring),--gln-hl .3s var(--spring),--gln-hr .3s var(--spring)}
.gln-track.gln-snap{transition:none}
.gln-track::before{content:"";position:absolute;inset:0;z-index:-2;border-radius:inherit;background:rgba(28,40,38,.38);box-shadow:inset 0 0 0 1px rgba(255,255,255,.22),0 10px 24px -14px rgba(10,20,20,.6);
  -webkit-backdrop-filter:blur(10px) saturate(1.2);backdrop-filter:blur(10px) saturate(1.2)}
.gln-paper .gln-track::before{background:rgba(20,38,42,.07);box-shadow:inset 0 0 0 1px rgba(20,38,42,.08)}
/* any width from two translated layers: a right-anchored rounded clip around a left-anchored rounded fill */
.gln-pill{position:absolute;top:calc(3px*var(--s));bottom:calc(3px*var(--s));left:0;z-index:-1;pointer-events:none}
.gln-pill>span{position:absolute;top:0;bottom:0;left:0;width:1000px;border-radius:99px;overflow:hidden}
.gln-pill i{position:absolute;top:0;bottom:0;left:0;width:1000px;border-radius:99px}
.gln-a>span{transform:translateX(calc(var(--gln-ar) - 1000px))}
.gln-a i{background:var(--gln-acc);transform:translateX(calc(var(--gln-al) - var(--gln-ar) + 1000px))}
.gln-g>span{transform:translateX(calc(var(--gln-hr) - 1000px))}
.gln-g i{background:#fff;transform:translateX(calc(var(--gln-hl) - var(--gln-hr) + 1000px))}
.gln-paper .gln-g i{background:#14262a}
.gln-g{opacity:0;transition:opacity .22s ease}
.gln-hov .gln-g{opacity:.22}
.gln-paper .gln-hov .gln-g{opacity:.08}
.gln-hov-on .gln-g{opacity:0}
.gln-track button{position:relative;display:grid;height:calc(30px*var(--s));padding:0 calc(12px*var(--s));margin:0;border:0;border-radius:99px;background:none;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent;
  font-family:ui-monospace,"SFMono-Regular",Menlo,Consolas,monospace;font-size:calc(10px*var(--s));font-weight:500;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;line-height:1}
.gln-track button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.gln-paper .gln-track button:focus-visible{outline-color:#14262a}
.gln-track button>span{grid-area:1/1;align-self:center;transition:opacity .28s ease}
.gln-t{color:#fff}
.gln-paper .gln-t{color:#14262a}
.gln-ta{color:var(--gln-ink);opacity:0}
.gln-cur .gln-t{opacity:0}
.gln-cur .gln-ta{opacity:1}
@container (max-width:380px){.gln-track button{padding:0 calc(9px*var(--s));letter-spacing:.04em}}
@media (prefers-reduced-motion:reduce){.gln-root *,.gln-track{transition:none !important}}
`;
