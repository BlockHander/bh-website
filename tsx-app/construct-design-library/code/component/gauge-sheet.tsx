"use client";
// Construct Design · gauge-sheet. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=gauge-sheet

/**
 * GAUGE SHEET
 *
 * Tonight's sunset as one object: a band of the dusk sky itself across the
 * top (painted, under film grain: a glow along the horizon that slowly
 * deepens from gold to coral and indigo, as the evening does), and under it
 * the readings: the time of the sunset, a half sun whose rays draw one after
 * another, a countdown that really counts down, and four readings, each
 * beside a tiny gauge of stacked ticks, cool at the bottom, warm at the top.
 *
 * Every few seconds a wave runs up the gauges: each tick dips and lights
 * again, one after the one under it, and the rays draw again. Tap it (or
 * press Enter) for the wave now.
 *
 * One file, React only. No pictures: the sky is drawn.
 *
 *   <GaugeSheet time="8:21" suffix="pm" readings={[{ label: "Sky tonight", value: "Vivid", level: 0.9 }, …]} />
 *
 * Props
 *   title      the small label                                            "Tonight's sunset"
 *   time       the big time                                               "8:21"
 *   suffix     the small word after it                                    "pm"
 *   minutes    where the countdown starts, in minutes                     42
 *   readings   up to four { label, value, level (0 to 1) }                sky, air, cloud base, humidity
 *   ticks      how many ticks a gauge has                                 9
 *   replay     run the wave by itself every few seconds                   true
 *   sound      a soft rising tick with the wave after a tap (silent
 *              under <html data-cd-mute="1"> and before the first gesture) true
 *
 * Keyboard: Tab to the sheet, Enter or Space runs the wave.
 * Reduced motion: the sky is painted once, everything is filled and drawn;
 * no wave.
 * DEMO: `replay` is for the gallery. Pass replay={false} in a product.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type Reading = { label: string; value: string; level: number };
type Props = {
  title?: string;
  time?: string;
  suffix?: string;
  minutes?: number;
  readings?: Reading[];
  ticks?: number;
  replay?: boolean;
  sound?: boolean;
};

const READINGS: Reading[] = [
  { label: "Sky tonight", value: "Vivid", level: 0.9 },
  { label: "Air", value: "24°", level: 0.66 },
  { label: "Cloud base", value: "High", level: 0.78 },
  { label: "Humidity", value: "41%", level: 0.42 },
];

/* a tick's colour by its height in the gauge: pale blue at the bottom, yellow, then orange */
const STOPS: [number, number[]][] = [
  [0, [169, 194, 234]],
  [0.22, [241, 223, 174]],
  [0.55, [248, 191, 102]],
  [1, [240, 101, 46]],
];
function tickColour(t: number) {
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1][0]) i++;
  const [a, ca] = STOPS[i];
  const [b, cb] = STOPS[i + 1];
  const f = Math.min(1, Math.max(0, (t - a) / (b - a)));
  return `rgb(${ca.map((v, k) => Math.round(v + (cb[k] - v) * f)).join(" ")})`;
}

/* the band of sky: a glow along the horizon, read as a ramp by distance; `deep` takes it from gold to indigo */
type RGB = readonly [number, number, number];
const GOLD: RGB[] = [[250, 146, 44], [250, 204, 150], [178, 188, 228], [150, 166, 222]];
const DEEP: RGB[] = [[238, 92, 74], [206, 132, 170], [104, 106, 188], [62, 66, 142]];
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: RGB, b: RGB, t: number): RGB => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
function paintBand(ctx: CanvasRenderingContext2D, img: ImageData, deep: number, t: number) {
  const W = img.width;
  const H = img.height;
  const px = img.data;
  const [core, mid, rim, bg] = [0, 1, 2, 3].map((i) => mix(GOLD[i], DEEP[i], deep));
  const cx = 0.5 + 0.1 * Math.sin(t * 0.31);
  let o = 0;
  for (let y = 0; y < H; y++) {
    const dy = (1.14 - (y + 0.5) / H) * 0.9;
    for (let x = 0; x < W; x++) {
      const dx = ((x + 0.5) / W - cx) * 0.56;
      const k = Math.hypot(dx, dy) * (1 + 0.05 * Math.sin(x * 0.21 + t * 0.4));
      let c: RGB = k < 0.3 ? mix(core, mid, smooth(0.08, 0.3, k)) : k < 0.66 ? mix(mid, rim, smooth(0.3, 0.66, k)) : mix(rim, bg, smooth(0.66, 1, k));
      const hot = (1 - smooth(0.1, 0.24, k)) * 0.2;
      if (hot > 0) c = mix(c, [255, 232, 190], hot);
      px[o++] = c[0];
      px[o++] = c[1];
      px[o++] = c[2];
      px[o++] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}
function paintGrain(c: HTMLCanvasElement) {
  const ctx = c.getContext("2d");
  if (!ctx) return;
  const img = ctx.createImageData(c.width, c.height);
  let s = 20261124;
  for (let i = 0; i < img.data.length; i += 4) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const n = 128 + ((s >>> 24) - 128) * 0.5;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = n;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

export default function GaugeSheet({ title = "Tonight’s sunset", time = "8:21", suffix = "pm", minutes = 42, readings = READINGS, ticks = 9, replay = true, sound = true }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const grain = useRef<HTMLCanvasElement>(null);
  const [wave, setWave] = useState(0); // 0: nothing has run yet, the finished still
  const [left, setLeft] = useState(Math.round(minutes * 60) + 18);
  const [live, setLive] = useState(true);
  const [calm, setCalm] = useState(false);
  const touched = useRef(-1e9);
  const audio = useRef<AudioContext | null>(null);
  const n = Math.min(14, Math.max(4, Math.round(ticks)));
  const list = readings.slice(0, 4);

  useEffect(() => setLeft(Math.round(minutes * 60) + 18), [minutes]);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCalm(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    if (grain.current) paintGrain(grain.current);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", sync);
      void audio.current?.close().catch(() => {});
    };
  }, []);

  // the band of sky: it deepens and comes back, sixteen seconds a round
  useEffect(() => {
    const c = sky.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx) return;
    const img = ctx.createImageData(c.width, c.height);
    if (calm || !live || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paintBand(ctx, img, 0.3, 0);
      return;
    }
    let raf = 0;
    let frame = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (frame++ % 3) return;
      const t = (now - t0) / 1000;
      paintBand(ctx, img, 0.3 - 0.3 * Math.cos((t / 16) * Math.PI * 2) + 0.2 * (1 - Math.cos((t / 16) * Math.PI * 2)), t);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [calm, live]);

  useEffect(() => {
    if (calm || !live) return;
    const el = grain.current;
    if (!el) return;
    let k = 0;
    const id = window.setInterval(() => {
      k = (k * 37 + 11) % 97;
      el.style.transform = `translate3d(${-(k % 8) * 3}px, ${-((k * 7) % 6) * 3}px, 0)`;
    }, 120);
    return () => window.clearInterval(id);
  }, [calm, live]);

  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 59 * 60 + 59)), 1000);
    return () => window.clearInterval(t);
  }, [live]);

  const rise = useCallback(() => {
    if (!sound || document.documentElement.dataset.cdMute === "1") return;
    const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
    if (ua && !ua.hasBeenActive) return;
    try {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const a = (audio.current ??= new AC());
      if (a.state === "suspended") void a.resume();
      for (let i = 0; i < 5; i++) {
        const t = a.currentTime + 0.1 + i * 0.07;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.022, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(900 + i * 140, t);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.03);
      }
    } catch {
      /* sound is a nicety */
    }
  }, [sound]);

  /** A wave up the gauges, and the rays again. */
  const run = useCallback(
    (byHand: boolean) => {
      if (calm) return;
      if (byHand) {
        touched.current = performance.now();
        rise();
      }
      setWave((w) => w + 1);
    },
    [calm, rise],
  );

  // the demo: the wave comes by itself (switched on, the first wave runs at once, quietly)
  const shownReplay = useRef(replay);
  useEffect(() => {
    if (shownReplay.current === replay) return;
    shownReplay.current = replay;
    if (replay) run(false);
  }, [replay, run]);
  useEffect(() => {
    if (!replay || calm || !live) return;
    const t = window.setInterval(() => {
      if (performance.now() - touched.current > 2500) run(false);
    }, 3600);
    return () => window.clearInterval(t);
  }, [replay, calm, live, run]);

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div
      ref={root}
      className="ggs-sheet"
      data-wave={wave === 0 ? "0" : wave % 2 ? "a" : "b"}
      role="button"
      tabIndex={0}
      aria-label={`${title}: ${time} ${suffix}. Run the gauges again`}
      onClick={() => run(true)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          run(true);
        }
      }}
    >
      <style>{css}</style>
      <span className="ggs-sky" aria-hidden>
        <canvas ref={sky} width={115} height={30} className="ggs-paint" />
        <canvas ref={grain} width={376} height={118} className="ggs-grain" />
      </span>
      <span className="ggs-body">
        <span className="ggs-row">
          <span className="ggs-label">{title}</span>
          <span className="ggs-label ggs-count" aria-hidden>
            Golden hour in {mm}:{ss}
          </span>
        </span>
        <span className="ggs-row ggs-timerow">
          <span className="ggs-time">
            {time}
            <i>{suffix}</i>
          </span>
          <svg className="ggs-sun" viewBox="0 0 72 40" width="72" height="40" aria-hidden>
            <path d="M22 34a14 14 0 0 1 28 0" />
            <path d="M4 34h64" />
            {[-75, -50, -25, 0, 25, 50, 75].map((r, i) => (
              <path key={r} className="ggs-ray" d="M36 14.5V5" transform={`rotate(${r} 36 34)`} style={{ "--ggs-d": `${i * 70}ms` } as CSSProperties} />
            ))}
          </svg>
        </span>
        <span className="ggs-grid">
          {list.map((r, k) => {
            const level = Math.round(Math.min(1, Math.max(0, r.level)) * n);
            return (
              <span key={r.label} className="ggs-read">
                <span>
                  <span className="ggs-label">{r.label}</span>
                  <span className="ggs-val">{r.value}</span>
                </span>
                <span className="ggs-gauge" aria-hidden>
                  {Array.from({ length: n }, (_, i) => {
                    const from = n - 1 - i; // drawn top to bottom, counted from the bottom
                    return <i key={i} data-lit={from < level} style={{ "--ggs-c": tickColour(n > 1 ? from / (n - 1) : 0), "--ggs-d": `${k * 150 + from * 55}ms` } as CSSProperties} />;
                  })}
                </span>
              </span>
            );
          })}
        </span>
      </span>
    </div>
  );
}

const css = `
.ggs-sheet {
  display: block; width: 344px; max-width: 100%; box-sizing: border-box; border-radius: 26px; overflow: hidden; background: #fbfaf8; color: #1b1a19;
  font-family: inherit; font-size: 14px; line-height: 1.15; cursor: pointer; user-select: none; -webkit-user-select: none; -webkit-font-smoothing: antialiased; -webkit-tap-highlight-color: transparent;
  box-shadow: 0 0 0 1px rgba(27,26,25,.06), 0 1px 2px rgba(27,26,25,.05), 0 22px 44px -26px rgba(96,60,120,.42);
  transition: transform .2s cubic-bezier(.2,.8,.2,1);
}
.ggs-sheet:active { transform: scale(.985); }
.ggs-sheet:focus-visible { outline: 2px solid #1b1a19; outline-offset: 4px; }
.ggs-sheet *, .ggs-sheet *::before, .ggs-sheet *::after { box-sizing: border-box; }
.ggs-sheet svg, .ggs-sheet canvas { display: block; max-width: none; }
.ggs-sheet span { display: block; }
/* the band of sky; the gradient is only the first paint, before the canvas has drawn */
.ggs-sky { position: relative; height: 88px; overflow: hidden; background: linear-gradient(180deg, #8e9bd6 0%, #c9b7cf 46%, #f6b98a 78%, #f7903a 100%); }
.ggs-paint { position: absolute; inset: 0; width: 100%; height: 100%; }
.ggs-grain { position: absolute; left: -16px; top: -15px; width: 376px; height: 118px; mix-blend-mode: overlay; opacity: .4; pointer-events: none; }
.ggs-body { padding: 15px 22px 20px; }
.ggs-row { display: flex !important; justify-content: space-between; align-items: center; }
.ggs-label { font-family: ui-monospace, "SF Mono", Menlo, monospace; line-height: 1.165; font-size: 10px; letter-spacing: .09em; text-transform: uppercase; color: rgba(27,26,25,.6); white-space: nowrap; }
.ggs-count { font-variant-numeric: tabular-nums; color: rgba(27,26,25,.45); }
.ggs-timerow { margin-top: 10px; align-items: flex-end; }
.ggs-time { font-size: 54px; line-height: .9; font-weight: 500; letter-spacing: -.05em; font-variant-numeric: tabular-nums; }
.ggs-time i { font-style: normal; font-size: 19px; font-weight: 300; letter-spacing: -.01em; color: rgba(27,26,25,.38); margin-left: 6px; }
.ggs-sun { fill: none; stroke: #1b1a19; stroke-width: 1.5; stroke-linecap: round; margin-bottom: 3px; overflow: visible; }
.ggs-ray { stroke-dasharray: 10; stroke-dashoffset: 0; }
.ggs-grid { display: grid !important; grid-template-columns: 1fr 1fr; gap: 14px 26px; margin-top: 16px; padding-top: 14px; border-top: 1px solid rgba(27,26,25,.1); }
.ggs-read { display: flex !important; justify-content: space-between; align-items: flex-end; }
.ggs-val { font-size: 20px; line-height: 1; letter-spacing: -.025em; margin-top: 7px; font-variant-numeric: tabular-nums; }
.ggs-gauge { display: grid !important; gap: 2px; }
.ggs-gauge i { display: block; width: 11px; height: 2.5px; border-radius: 1px; background: rgba(27,26,25,.13); transform: scaleX(.55); }
.ggs-gauge i[data-lit="true"] { background: var(--ggs-c); transform: none; }
/* the wave: two names for one animation, so changing the name runs it again */
.ggs-sheet[data-wave="a"] .ggs-gauge i[data-lit="true"] { animation: ggs-wave-a .95s cubic-bezier(.3,1.3,.5,1) var(--ggs-d) both; }
.ggs-sheet[data-wave="b"] .ggs-gauge i[data-lit="true"] { animation: ggs-wave-b .95s cubic-bezier(.3,1.3,.5,1) var(--ggs-d) both; }
.ggs-sheet[data-wave="a"] .ggs-ray { animation: ggs-ray-a .5s cubic-bezier(.2,.8,.2,1) var(--ggs-d) both; }
.ggs-sheet[data-wave="b"] .ggs-ray { animation: ggs-ray-b .5s cubic-bezier(.2,.8,.2,1) var(--ggs-d) both; }
@keyframes ggs-wave-a { 0% { background: var(--ggs-c); transform: none; } 36% { background: rgba(27,26,25,.13); transform: scaleX(.55); } 100% { background: var(--ggs-c); transform: none; } }
@keyframes ggs-wave-b { 0% { background: var(--ggs-c); transform: none; } 36% { background: rgba(27,26,25,.13); transform: scaleX(.55); } 100% { background: var(--ggs-c); transform: none; } }
@keyframes ggs-ray-a { from { stroke-dashoffset: 10; } to { stroke-dashoffset: 0; } }
@keyframes ggs-ray-b { from { stroke-dashoffset: 10; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .ggs-sheet { transition: none; }
  .ggs-sheet .ggs-gauge i, .ggs-sheet .ggs-ray { animation: none !important; }
}
`;
