"use client";
// Construct Design · untangle. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=untangle

/**
 * UNTANGLE
 *
 * A before and after for a messy process, on a white card. In "A mess" the lines from each source (Email,
 * Chat, Phone...) wander across the card in grey, stray nodes scatter, and red crosses mark where work was
 * dropped; the header says "6 hand-offs · 2 dropped" in red. In "Clean" every line settles into a few
 * straight, named lanes (Answered, Fixed, Escalated) in the accent, the nodes queue along them, the crosses
 * spin away and each lane ends in a green tick.
 *
 * Every line and node morphs between the two, each line a little behind the one above. Press anywhere on
 * the card, or the "A mess / Clean" switch under it, to flip. Point at a line and it darkens and names its
 * source. Left alone it rests on each state and flips by itself. Up to 400px wide.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <Untangle label="Ticket paths" onChange={(clean) => console.log(clean)} />
 *   <Untangle lines={9} lanes={4} accent="#0f9d7a" clean={false} />
 *
 * Props
 *   label      the small header, top left                              "Ticket paths"
 *   messNote   the header note in the mess (its                        "6 hand-offs · 2 dropped"
 *              counts follow lines and the drops)
 *   cleanNote  the header note when clean                              "3 lanes · 0 dropped"
 *              (its lane count follows lanes)
 *   sources    a name per line, shown on hover                         ["Email", "Chat", "Phone", "Forms", "Social",
 *                                                                      "Reviews", "Sales", "Ops", "Billing"]
 *   laneNames  a name per lane                                         ["Answered", "Fixed", "Escalated", "Archived"]
 *   lines      how many lines, 3 to 9                                  6
 *   lanes      how many lanes, 2 to 4                                  3
 *   accent     the clean lines, nodes, lanes and the switch            "#2f5bff"
 *   speed      a multiplier on the morph and the autoplay rests        1
 *   clean      set it to control the state                             not set (starts clean)
 *              from outside (autoplay stops)
 *   autoplay   flips between the states by                             true
 *              itself while nobody touches it
 *   sound      a soft tick on each flip (only after a first click)     true
 *   onChange   called with true when it turns                          none
 *              clean, false for the mess
 *
 * Keys: the card is a switch; Enter or Space flips it, Right makes it clean, Left makes it a mess.
 * Reduced motion: no autoplay, it jumps between the states without morphing.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";

export type UntangleProps = {
  label?: string;
  messNote?: string;
  cleanNote?: string;
  sources?: string[];
  laneNames?: string[];
  lines?: number;
  lanes?: number;
  accent?: string;
  speed?: number;
  clean?: boolean;
  autoplay?: boolean;
  sound?: boolean;
  onChange?: (clean: boolean) => void;
};

const W = 400;
const H = 210;
const K = 7; // points per line
const X0 = 22;
const X1 = 356;
const SOURCES = ["Email", "Chat", "Phone", "Forms", "Social", "Reviews", "Sales", "Ops", "Billing"];
const LANE_NAMES = ["Answered", "Fixed", "Escalated", "Archived"];

const seeded = (seed: number) => {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pathOf = (p: number[][]) => {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], e = p[Math.min(p.length - 1, i + 2)];
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`;
  }
  return d;
};

type Line = { mess: number[][]; tidy: number[][]; lane: number; drop: number[] | null; y0: number; ks: number[] };
function build(n: number, lanes: number): { lines: Line[]; laneY: number[] } {
  const laneY = Array.from({ length: lanes }, (_, j) => 30 + ((H - 60) * (j + 0.5)) / lanes);
  const lines: Line[] = [];
  for (let i = 0; i < n; i++) {
    const r = seeded(4099 + i * 131 + n * 7);
    const y0 = 16 + ((H - 32) * (i + 0.5)) / n;
    const lane = Math.min(lanes - 1, Math.floor((i * lanes) / n));
    const xs = Array.from({ length: K }, (_, k) => X0 + ((X1 - X0) * k) / (K - 1));
    let mess = xs.map((x, k) => (k === 0 ? [x, y0] : [x + (k < K - 1 ? (r() - 0.5) * 64 : 0), 12 + r() * (H - 24)]));
    // every third line is dropped part-way: its last points fold onto the place it was dropped
    let drop: number[] | null = null;
    if (i % 3 === 1) {
      const at = 3 + (i % 2);
      drop = mess[at];
      mess = mess.map((p, k) => (k > at ? [drop![0] + (k - at) * 0.01, drop![1]] : p));
    }
    const ly = laneY[lane];
    const tidy = xs.map((x, k) => {
      const t = clamp(k / 2.2);
      const s = t * t * (3 - 2 * t);
      return [x, y0 + (ly - y0) * s];
    });
    // the two nodes sit at different points on each line, so in the mess they scatter and in the lanes they queue
    const k1 = 1 + (i % 3);
    lines.push({ mess, tidy, lane, drop, y0, ks: [k1, Math.min(K - 2, k1 + 2 + (i % 2))] });
  }
  return { lines, laneY };
}

export default function Untangle({
  label = "Ticket paths",
  messNote = "6 hand-offs · 2 dropped",
  cleanNote = "3 lanes · 0 dropped",
  sources = SOURCES,
  laneNames = LANE_NAMES,
  lines = 6,
  lanes = 3,
  accent = "#2f5bff",
  speed = 1,
  clean: cleanProp,
  autoplay = true,
  sound = true,
  onChange,
}: UntangleProps) {
  const n = Math.round(clamp(lines, 3, 9));
  const L = Math.round(clamp(lanes, 2, 4));
  const geo = useMemo(() => build(n, L), [n, L]);
  const drops = geo.lines.filter((l) => l.drop).length;
  const [clean, setClean] = useState(cleanProp ?? true);
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const hitRefs = useRef<(SVGPathElement | null)[]>([]);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const audio = useRef<AudioContext | null>(null);
  const live = useRef({ t: clean ? 1 : 0, raf: 0, visible: true, heldAt: -1e9, speed, sound, onChange, geo });
  live.current.speed = speed;
  live.current.sound = sound;
  live.current.onChange = onChange;
  live.current.geo = geo;

  useEffect(() => {
    if (cleanProp !== undefined) setClean(cleanProp);
  }, [cleanProp]);

  const tick = useCallback((f: number) => {
    if (!live.current.sound || document.documentElement.dataset.cdMute === "1") return;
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

  /* draw every line and node at a morph amount t (0 mess, 1 clean); each line runs a little behind the one above */
  const draw = useCallback((t: number) => {
    const { lines: ls } = live.current.geo;
    const stag = 0.07;
    ls.forEach((l, i) => {
      const u = ease(clamp((t * (1 + stag * (ls.length - 1)) - stag * i) / 1));
      const pts = l.mess.map((p, k) => [p[0] + (l.tidy[k][0] - p[0]) * u, p[1] + (l.tidy[k][1] - p[1]) * u]);
      const d = pathOf(pts);
      pathRefs.current[i]?.setAttribute("d", d);
      hitRefs.current[i]?.setAttribute("d", d);
      l.ks.forEach((k, j) => {
        const c = nodeRefs.current[i * 2 + j];
        if (c) c.setAttribute("transform", `translate(${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)})`);
      });
    });
  }, []);

  /* one loop, only while morphing */
  useEffect(() => {
    const target = clean ? 1 : 0;
    const L0 = live.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      L0.t = target;
      draw(target);
      return;
    }
    cancelAnimationFrame(L0.raf);
    let last = 0;
    const step = (now: number) => {
      const dt = last ? Math.min(50, now - last) : 16;
      last = now;
      const dir = Math.sign(target - L0.t);
      L0.t = clamp(L0.t + (dir * dt) / (1100 / Math.max(0.25, L0.speed)), Math.min(target, L0.t), Math.max(target, L0.t));
      draw(L0.t);
      L0.raf = L0.t !== target ? requestAnimationFrame(step) : 0;
    };
    L0.raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(L0.raf);
  }, [clean, draw]);
  useEffect(() => draw(live.current.t), [geo, draw]);
  // the first paint already has its lines: the same shapes the loop would draw at this moment
  const first = useMemo(() => {
    const t0 = live.current.t >= 0.5;
    return geo.lines.map((l) => {
      const pts = t0 ? l.tidy : l.mess;
      return { d: pathOf(pts), n: l.ks.map((k) => `translate(${pts[k][0].toFixed(1)} ${pts[k][1].toFixed(1)})`) };
    });
  }, [geo]);

  /* autoplay: rest on each state, flip; pause 6 s after any input, and off screen */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => (live.current.visible = e.isIntersecting));
    io.observe(el);
    if (!autoplay || cleanProp !== undefined || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    const id = window.setTimeout(
      function go() {
        const Lv = live.current;
        if (Lv.visible && !document.hidden && performance.now() - Lv.heldAt > 6000) setClean((c) => !c);
        else timer = window.setTimeout(go, 400);
      },
      (clean ? 3200 : 2400) / Math.max(0.5, speed),
    );
    let timer = id;
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [clean, autoplay, cleanProp, speed]);

  useEffect(() => {
    live.current.onChange?.(clean);
  }, [clean]);

  const flip = (to?: boolean) => {
    live.current.heldAt = performance.now();
    setClean((c) => {
      const next = to ?? !c;
      if (next !== c) tick(next ? 1500 : 900);
      return next;
    });
  };

  const style = { "--unt-a": accent } as CSSProperties;
  return (
    <div ref={rootRef} className={`unt-root${clean ? " unt-clean" : ""}`} style={style}>
      <style>{CSS}</style>
      <div className="unt-head">
        <span>{label.toUpperCase()}</span>
        <span className="unt-note" aria-live="polite">
          <b className="unt-n-mess">{messNote.replace(/^\d+ hand-offs/, `${n} hand-offs`).replace(/\d+ dropped/, `${drops} dropped`).toUpperCase()}</b>
          <b className="unt-n-clean">{cleanNote.replace(/^\d+ lanes/, `${L} lanes`).toUpperCase()}</b>
        </span>
      </div>

      <div
        className="unt-stage"
        role="switch"
        aria-checked={clean}
        aria-label={clean ? "Clean: press to show the mess" : "A mess: press to untangle"}
        tabIndex={0}
        onClick={() => flip()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flip();
          } else if (e.key === "ArrowRight") flip(true);
          else if (e.key === "ArrowLeft") flip(false);
        }}
      >
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
          {geo.laneY.map((y, j) => (
            <g key={`l${j}`} className="unt-lane" style={{ "--j": j } as CSSProperties}>
              <path d={`M ${X0 + 60} ${y} H ${X1}`} />
              <text x={X1 - 2} y={y - 8}>
                {(laneNames[j] ?? `Lane ${j + 1}`).toUpperCase()}
              </text>
            </g>
          ))}
          {geo.lines.map((l, i) => (
            <g key={i} className="unt-line" style={{ "--i": i } as CSSProperties}>
              <path ref={(el) => void (pathRefs.current[i] = el)} className="unt-wire" d={first[i]?.d} />
              <path ref={(el) => void (hitRefs.current[i] = el)} className="unt-hit" d={first[i]?.d} />
              {[0, 1].map((j) => (
                <circle key={j} ref={(el) => void (nodeRefs.current[i * 2 + j] = el)} className="unt-node" r="3.2" transform={first[i]?.n[j]} />
              ))}
              <g className="unt-src" transform={`translate(${X0} ${l.y0.toFixed(1)})`}>
                <circle r="7.5" />
                <text x="11" y="-9">
                  {(sources[i] ?? `Source ${i + 1}`).toUpperCase()}
                </text>
              </g>
            </g>
          ))}
          {geo.lines.map((l, i) =>
            l.drop ? (
              <g key={`x${i}`} transform={`translate(${l.drop[0].toFixed(1)} ${l.drop[1].toFixed(1)})`}>
                <g className="unt-x" style={{ "--i": i } as CSSProperties}>
                  <circle r="8" />
                  <path d="M-3 -3 3 3M3 -3 -3 3" />
                </g>
              </g>
            ) : null,
          )}
          {geo.laneY.map((y, j) => (
            <g key={`t${j}`} transform={`translate(${X1 + 18} ${y})`}>
              <g className="unt-tick" style={{ "--j": j } as CSSProperties}>
                <circle r="10" />
                <path d="M-4 0.4 -1.2 3.2 4.2 -2.6" />
              </g>
            </g>
          ))}
        </svg>
      </div>

      <div className="unt-foot">
        <div className="unt-switch" role="radiogroup" aria-label="View">
          <span className="unt-thumb" aria-hidden="true" />
          <button type="button" role="radio" aria-checked={!clean} onClick={() => flip(false)}>
            A mess
          </button>
          <button type="button" role="radio" aria-checked={clean} onClick={() => flip(true)}>
            Clean
          </button>
        </div>
        <span className="unt-hint">Press anywhere</span>
      </div>
    </div>
  );
}

const CSS = `
.unt-root{--unt-ink:#151513;--unt-mut:#8a877f;--unt-red:#e5484d;--unt-ok:#1fb46a;position:relative;width:min(100%,400px);margin:0 auto;color:var(--unt-ink);
  font-family:inherit;font-size:14px;line-height:1.3;-webkit-font-smoothing:antialiased;user-select:none}
.unt-root,.unt-root *,.unt-root *::before,.unt-root *::after{box-sizing:border-box}
.unt-root :where(button){font:inherit;color:inherit;background:none;border:0;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;-webkit-tap-highlight-color:transparent}
.unt-root svg{display:block;max-width:none}
.unt-root :where(button,[tabindex]):focus-visible{outline:2px solid var(--unt-a);outline-offset:3px}
.unt-head,.unt-hint,.unt-root text{font-family:ui-monospace,"SF Mono",Menlo,Consolas,monospace}
.unt-head{display:flex;justify-content:space-between;font-size:10px;letter-spacing:.08em;color:var(--unt-mut);margin-bottom:10px}
.unt-note{display:grid;text-align:right}
.unt-note b{grid-area:1/1;font-weight:500;transition:opacity .3s,transform .45s cubic-bezier(.2,.8,.2,1)}
.unt-n-mess{color:var(--unt-red)}
.unt-n-clean{color:var(--unt-ink);opacity:0;transform:translateY(6px)}
.unt-clean .unt-n-mess{opacity:0;transform:translateY(-6px)}
.unt-clean .unt-n-clean{opacity:1;transform:none}
.unt-stage{position:relative;border-radius:18px;background:#fff;box-shadow:0 1px 0 rgba(21,21,19,.05),0 12px 28px -18px rgba(21,21,19,.35),inset 0 0 0 1px rgba(21,21,19,.06);cursor:pointer;padding:6px 0;overflow:hidden;
  transition:transform .25s cubic-bezier(.3,1.4,.5,1)}
.unt-stage:active{transform:scale(.985)}
.unt-stage svg{width:100%;height:auto;overflow:visible}
.unt-wire{fill:none;stroke:#b9b5ab;stroke-width:1.4;transition:stroke .5s,stroke-width .2s}
.unt-clean .unt-wire{stroke:var(--unt-a);transition-delay:calc(var(--i)*60ms + .25s)}
.unt-hit{fill:none;stroke:transparent;stroke-width:12;pointer-events:stroke}
.unt-node{fill:#fff;stroke:#77736a;stroke-width:1.3;transition:fill .4s,stroke .4s}
.unt-clean .unt-node{fill:var(--unt-a);stroke:#fff}
.unt-line:hover .unt-wire{stroke:var(--unt-ink);stroke-width:2.4}
.unt-line:hover .unt-src circle{fill:var(--unt-a)}
.unt-src circle{fill:var(--unt-ink);transition:fill .2s}
.unt-src text{font-size:7.5px;letter-spacing:.06em;fill:var(--unt-ink);opacity:0;paint-order:stroke;stroke:#fff;stroke-width:3px}
.unt-line:hover .unt-src text{opacity:1}
.unt-lane path{stroke:var(--unt-a);stroke-width:8;stroke-linecap:round;opacity:0;transition:opacity .4s}
.unt-clean .unt-lane path{opacity:.09;transition-delay:.5s}
.unt-lane text{font-size:7.5px;letter-spacing:.08em;fill:var(--unt-a);text-anchor:end;opacity:0;transition:opacity .35s}
.unt-clean .unt-lane text{opacity:1;transition-delay:calc(.7s + var(--j)*90ms)}
.unt-x,.unt-tick{transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .25s}
.unt-x circle{fill:#fff;stroke:var(--unt-red);stroke-width:1.4}
.unt-x path{stroke:var(--unt-red);stroke-width:1.8;stroke-linecap:round}
.unt-clean .unt-x{transform:scale(0) rotate(90deg);opacity:0}
.unt-tick{transform:scale(0);opacity:0}
.unt-tick circle{fill:var(--unt-ok)}
.unt-tick path{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.unt-clean .unt-tick{transform:none;opacity:1;transition-delay:calc(.75s + var(--j)*120ms)}
.unt-root:not(.unt-clean) .unt-x{transition-delay:calc(.35s + var(--i)*50ms)}
.unt-foot{display:flex;justify-content:space-between;align-items:center;margin-top:14px}
.unt-switch{position:relative;display:grid;grid-template-columns:1fr 1fr;height:34px;padding:3px;border-radius:99px;background:rgba(21,21,19,.07);font-size:12.5px;font-weight:600;letter-spacing:-.01em}
.unt-switch button{position:relative;z-index:1;padding:0 16px;border-radius:99px;color:var(--unt-mut);transition:color .3s}
.unt-switch button[aria-checked="true"]{color:#fff}
.unt-thumb{position:absolute;left:3px;top:3px;bottom:3px;width:calc(50% - 3px);border-radius:99px;background:var(--unt-red);transition:transform .5s cubic-bezier(.3,1.3,.5,1),background-color .3s}
.unt-clean .unt-thumb{transform:translateX(100%);background:var(--unt-a)}
.unt-hint{font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--unt-mut)}
@media (prefers-reduced-motion:reduce){.unt-root *{transition:none!important}}
`;
