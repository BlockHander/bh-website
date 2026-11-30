"use client";
// Construct Design · blur-tiles. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=blur-tiles

/**
 * BLUR TILES
 *
 * A board of four readings you arrange yourself. Each tile is a wash of soft
 * colour that fades to white at its foot, with a figure set in small black
 * dots and a gauge of its own: a tick scale, a ring with a bead of light, a
 * ring of beads, a meter. Drag a tile onto another and they trade places,
 * the others gliding out of the way; let go and it settles. A press without a
 * drag takes a new reading: the dots of the figure switch one by one.
 *
 *   <BlurTiles />
 *   <BlurTiles marker="#ff3d2e" radius={16} onOrder={(ids) => save(ids)} />
 *
 * Props
 *   marker    the colour of the gauges' markers                   "#e6dc00"
 *   radius    the tiles' corner radius, in px                     22
 *   pace      how often it moves by itself; 0 = never             1
 *   sound     a soft tick when two tiles trade places             true
 *   onOrder   called with the tile names in their new order
 *
 * Four real buttons. Keyboard: Tab to a tile; the arrow keys move it to the
 * place beside, above or below; Enter or Space takes a reading.
 * Reduced motion: tiles and dots change place without gliding, the colours
 * hold still, nothing moves by itself.
 * DEMO: left alone, a figure takes a reading every few seconds and now and
 * then two tiles trade places. Pass pace={0} to turn that off.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as RKeyboardEvent, type PointerEvent as RPointerEvent } from "react";

type Props = {
  marker?: string;
  radius?: number;
  pace?: number;
  sound?: boolean;
  onOrder?: (names: string[]) => void;
};

const r2 = (n: number) => Math.round(n * 100) / 100;
/* five rows of four dots a digit */
const DIGIT = [
  "11111001100110011111",
  "00100110001000100111",
  "11110001111110001111",
  "11110001011100011111",
  "10011001111100010001",
  "11111000111100011111",
  "11111000111110011111",
  "11110001001001000100",
  "11111001111110011111",
  "11111001111100011111",
].map((s) => s.split("").map(Number));

type Gauge = "scale" | "ring" | "beads" | "meter";
const READ: { a: string; b: string; unit?: string; vals: number[]; gauge: Gauge; tone: string }[] = [
  { a: "Air", b: "outside", unit: "°", vals: [18, 19, 17, 21], gauge: "scale", tone: "air" },
  { a: "Rest", b: "last night", unit: "%", vals: [82, 84, 79, 88], gauge: "ring", tone: "sleep" },
  { a: "Focus", b: "this hour", vals: [46, 52, 38, 57], gauge: "beads", tone: "focus" },
  { a: "Energy", b: "today", vals: [71, 64, 76, 69], gauge: "meter", tone: "voice" },
];
const TW = 152;
const TH = 132;
const GAP = 10;
const SLOT: [number, number][] = [
  [0, 0],
  [TW + GAP, 0],
  [0, TH + GAP],
  [TW + GAP, TH + GAP],
];
const BEADS = Array.from({ length: 40 }, (_, i) => {
  const a = (i / 40) * Math.PI * 2 - Math.PI / 2;
  return { x: r2(50 + Math.cos(a) * 44), y: r2(50 + Math.sin(a) * 44) };
});
const METER = Array.from({ length: 27 }, (_, i) => r2(7 + 12 * Math.exp(-((i - 13) * (i - 13)) / 34) + ((i * 7) % 4)));

function Dots({ value, unit }: { value: number; unit?: string }) {
  const s = String(Math.max(0, Math.min(99, Math.round(value)))).padStart(2, "0");
  return (
    <span className="blt-dots" aria-hidden>
      {[0, 1].map((d) => (
        <span key={d} className="blt-digit">
          {DIGIT[Number(s[d])].map((on, i) => (
            <i key={i} className={on ? "blt-d blt-d-on" : "blt-d"} style={{ transitionDelay: `${(i % 4) * 22 + Math.floor(i / 4) * 16 + d * 40}ms` }} />
          ))}
        </span>
      ))}
      {unit ? <b className="blt-unit">{unit}</b> : null}
    </span>
  );
}

export default function BlurTiles({ marker = "#e6dc00", radius = 22, pace = 1, sound = true, onOrder }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const [order, setOrder] = useState([0, 1, 2, 3]); // order[slot] = tile
  const [vi, setVi] = useState([0, 0, 0, 0]);
  const [lift, setLift] = useState<{ tile: number; x: number; y: number } | null>(null);
  const [calm, setCalm] = useState(false);
  const [live, setLive] = useState(true);
  const orderRef = useRef(order);
  const press = useRef<{ tile: number; x: number; y: number; dragging: boolean } | null>(null);
  const quiet = useRef(0);
  const beat = useRef(0);
  const audio = useRef<AudioContext | null>(null);

  const tick = useCallback(
    (f: number) => {
      if (!sound || document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      try {
        const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        const a = (audio.current ??= new AC());
        if (a.state === "suspended") void a.resume();
        const t = a.currentTime;
        const g = a.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.03, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
        g.connect(a.destination);
        const o = a.createOscillator();
        o.frequency.setValueAtTime(f, t);
        o.connect(g);
        o.start(t);
        o.stop(t + 0.05);
      } catch {
        /* sound is a nicety */
      }
    },
    [sound],
  );

  const trade = useCallback(
    (a: number, b: number, tell = true) => {
      const n = orderRef.current.slice();
      [n[a], n[b]] = [n[b], n[a]];
      orderRef.current = n;
      setOrder(n);
      if (tell) onOrder?.(n.map((t) => READ[t].a));
    },
    [onOrder],
  );
  const read = useCallback((tile: number) => setVi((v) => v.map((x, i) => (i === tile ? x + 1 : x))), []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting));
    io.observe(el);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setCalm(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => {
      io.disconnect();
      mq.removeEventListener("change", on);
      void audio.current?.close().catch(() => {});
    };
  }, []);

  /* DEMO: readings tick, and every fourth beat two tiles trade places. Remove this effect in a real product. */
  useEffect(() => {
    if (calm || !live || !(pace > 0)) return;
    const pairs = [
      [0, 1],
      [1, 3],
      [2, 3],
      [0, 2],
    ];
    const id = window.setInterval(() => {
      if (performance.now() < quiet.current || press.current || document.hidden) return;
      const n = beat.current++;
      if (n % 4 === 3) {
        const p = pairs[Math.floor(n / 4) % 4];
        trade(p[0], p[1], false);
      } else read(orderRef.current[n % 4]);
    }, 1700 / Math.max(0.4, pace));
    return () => window.clearInterval(id);
  }, [calm, live, pace, read, trade]);

  const scale = () => (root.current ? root.current.getBoundingClientRect().width / (TW * 2 + GAP) || 1 : 1);
  const down = (tile: number) => (e: RPointerEvent<HTMLButtonElement>) => {
    if (e.button > 0) return;
    quiet.current = performance.now() + 6000;
    press.current = { tile, x: e.clientX, y: e.clientY, dragging: false };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* fine without it */
    }
  };
  const move = (e: RPointerEvent<HTMLButtonElement>) => {
    const p = press.current;
    if (!p) return;
    const k = scale();
    const dx = (e.clientX - p.x) / k;
    const dy = (e.clientY - p.y) / k;
    if (!p.dragging) {
      if (Math.hypot(dx, dy) < 6) return;
      p.dragging = true;
    }
    // where its middle is now, and whose place that is
    const from = orderRef.current.indexOf(p.tile);
    const cx = SLOT[from][0] + TW / 2 + dx;
    const cy = SLOT[from][1] + TH / 2 + dy;
    let to = from;
    let best = Infinity;
    SLOT.forEach(([sx, sy], s) => {
      const dist = Math.hypot(sx + TW / 2 - cx, sy + TH / 2 - cy);
      if (dist < best) {
        best = dist;
        to = s;
      }
    });
    if (to !== from) {
      // the tile under it glides to the place it left; the origin moves too, so the finger keeps its grip
      p.x += (SLOT[to][0] - SLOT[from][0]) * k;
      p.y += (SLOT[to][1] - SLOT[from][1]) * k;
      trade(from, to);
      tick(420);
      setLift({ tile: p.tile, x: (e.clientX - p.x) / k, y: (e.clientY - p.y) / k });
    } else setLift({ tile: p.tile, x: dx, y: dy });
  };
  const up = (tile: number) => () => {
    const p = press.current;
    if (!p) return;
    press.current = null;
    quiet.current = performance.now() + 6000;
    if (p.dragging) return setLift(null);
    read(tile);
    tick(660);
  };
  const key = (tile: number) => (e: RKeyboardEvent<HTMLButtonElement>) => {
    quiet.current = performance.now() + 6000;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      read(tile);
      return;
    }
    const from = orderRef.current.indexOf(tile);
    const to = e.key === "ArrowRight" && from % 2 === 0 ? from + 1 : e.key === "ArrowLeft" && from % 2 === 1 ? from - 1 : e.key === "ArrowDown" && from < 2 ? from + 2 : e.key === "ArrowUp" && from > 1 ? from - 2 : -1;
    if (to < 0) return;
    e.preventDefault();
    trade(from, to);
    tick(420);
  };

  return (
    <div ref={root} className={`blt${calm ? " blt-calm" : ""}${live ? "" : " blt-off"}`} style={{ "--blt-mark": marker, "--blt-r": `${radius}px` } as CSSProperties} role="group" aria-label="Readings. Drag a tile, or use the arrow keys, to reorder.">
      <style>{css}</style>
      {READ.map((t, tile) => {
        const slot = order.indexOf(tile);
        const upNow = lift?.tile === tile;
        const v = t.vals[vi[tile] % t.vals.length];
        const k = (v - Math.min(...t.vals)) / (Math.max(...t.vals) - Math.min(...t.vals));
        return (
          <button
            key={tile}
            type="button"
            className={`blt-tile blt-${t.tone}${upNow ? " blt-up" : ""}`}
            style={{ transform: `translate3d(${r2(SLOT[slot][0] + (upNow ? lift.x : 0))}px,${r2(SLOT[slot][1] + (upNow ? lift.y : 0))}px,0)` }}
            aria-label={`${t.a} ${t.b}: ${v}${t.unit ?? ""}. Place ${slot + 1} of 4.`}
            onPointerDown={down(tile)}
            onPointerMove={move}
            onPointerUp={up(tile)}
            onPointerCancel={up(tile)}
            onKeyDown={key(tile)}
          >
            <span className="blt-face">
              <span className="blt-wash" aria-hidden>
                <i />
                <i />
                <i />
              </span>
              <span className="blt-veil" aria-hidden />
              <span className="blt-lab">
                <b>{t.a}</b>
                <em>{t.b}</em>
              </span>
              <span className="blt-fig">
                {t.gauge === "ring" ? (
                  <span className="blt-ring" aria-hidden>
                    <i style={{ transform: `rotate(${r2(-60 + k * 200)}deg)` }} />
                  </span>
                ) : null}
                {t.gauge === "beads" ? (
                  <svg className="blt-beads" viewBox="0 0 100 100" aria-hidden>
                    {BEADS.map((b, i) => (
                      <circle key={i} cx={b.x} cy={b.y} r={1.3} className={Math.abs(i - Math.round(3 + k * 9)) < 3 ? "blt-bead-on" : undefined} />
                    ))}
                  </svg>
                ) : null}
                <Dots value={v} unit={t.unit} />
              </span>
              {t.gauge === "scale" ? (
                <span className="blt-scale" aria-hidden>
                  <span style={{ transform: `translate3d(${r2(-k * 24)}px,0,0)` }}>
                    {Array.from({ length: 37 }, (_, i) => (
                      <i key={i} className={i % 5 === 0 ? "blt-s5" : undefined} />
                    ))}
                  </span>
                  <b />
                </span>
              ) : null}
              {t.gauge === "meter" ? (
                <span className="blt-meter" aria-hidden>
                  {METER.map((h, i) => (
                    <i key={i} style={{ height: h }} />
                  ))}
                  <b style={{ transform: `translate3d(${r2(14 + k * 96)}px,0,0)` }} />
                </span>
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

const css = `
.blt { --blt-mark: #e6dc00; --blt-r: 22px; --blt-spring: cubic-bezier(.3, 1.35, .45, 1); position: relative; box-sizing: border-box; width: 314px; height: 274px; font-size: 16px; line-height: 1.2; color: #0b0b0c; user-select: none; -webkit-user-select: none; }
.blt *, .blt *::before, .blt *::after { box-sizing: border-box; }
.blt :is(b, i, em) { font-style: normal; }
.blt-off *, .blt-off *::before, .blt-off *::after { animation-play-state: paused !important; }
.blt-tile { position: absolute; left: 0; top: 0; width: 152px; height: 132px; margin: 0; padding: 0; border: 0; border-radius: var(--blt-r); background: none; font: inherit; letter-spacing: inherit; appearance: none; -webkit-appearance: none; color: inherit; text-align: left; cursor: grab; touch-action: none; -webkit-tap-highlight-color: transparent; transition: transform 520ms var(--blt-spring); }
.blt-tile:focus-visible { outline: 2.5px solid #1747ff; outline-offset: 3px; }
.blt-face { position: absolute; inset: 0; display: block; border-radius: var(--blt-r); overflow: hidden; isolation: isolate; background: #fbfbfb;
  box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 1px 2px rgba(0,0,0,.06), 0 18px 24px -20px rgba(30,40,80,.5); transition: transform 300ms var(--blt-spring), box-shadow 300ms; }
.blt-tile:active .blt-face { transform: scale(.975); }
.blt-up { z-index: 5; transition: none; cursor: grabbing; }
.blt-up .blt-face { transform: scale(1.06) rotate(-1.5deg) !important; box-shadow: inset 0 1px 0 rgba(255,255,255,.9), 0 2px 4px rgba(0,0,0,.08), 0 30px 38px -18px rgba(20,30,70,.55); }
.blt-wash { position: absolute; inset: 0; z-index: -2; filter: blur(18px); transform: translateZ(0); }
.blt-wash i { position: absolute; border-radius: 50%; animation: blt-drift 13s ease-in-out infinite alternate; }
.blt-wash i:nth-child(2) { animation-duration: 17s; animation-direction: alternate-reverse; }
.blt-wash i:nth-child(3) { animation-duration: 21s; }
.blt-veil { position: absolute; inset: 0; z-index: -1; background: linear-gradient(0deg, rgba(255,255,255,.96) 0%, rgba(255,255,255,.7) 22%, rgba(255,255,255,.16) 52%, rgba(255,255,255,0) 72%); }
.blt-air .blt-wash { background: #b9c8ef; }
.blt-air .blt-wash i:nth-child(1) { left: -26px; top: -30px; width: 110px; height: 90px; background: #3fbf97; }
.blt-air .blt-wash i:nth-child(2) { left: 38px; top: -12px; width: 100px; height: 84px; background: #7d9df6; }
.blt-air .blt-wash i:nth-child(3) { left: 96px; top: 6px; width: 84px; height: 90px; background: #f8ab82; }
.blt-sleep .blt-wash { background: #3b6fe0; }
.blt-sleep .blt-wash i:nth-child(1) { left: -26px; top: -44px; width: 204px; height: 90px; background: #0a2378; }
.blt-sleep .blt-wash i:nth-child(2) { left: 60px; top: 14px; width: 110px; height: 76px; background: #2c5bd2; }
.blt-sleep .blt-wash i:nth-child(3) { left: -18px; top: 40px; width: 100px; height: 66px; background: #9fc0f7; }
.blt-focus .blt-wash { background: #e9ebef; }
.blt-focus .blt-wash i:nth-child(1) { left: 78px; top: -34px; width: 100px; height: 78px; background: #6a6f7c; }
.blt-focus .blt-wash i:nth-child(2) { left: -26px; top: -18px; width: 94px; height: 70px; background: #cfd6e4; }
.blt-focus .blt-wash i:nth-child(3) { left: 86px; top: 36px; width: 76px; height: 60px; background: #b8c2d4; }
.blt-voice .blt-wash { background: #c3d0e6; }
.blt-voice .blt-wash i:nth-child(1) { left: -26px; top: 30px; width: 94px; height: 52px; background: #3b78f2; }
.blt-voice .blt-wash i:nth-child(2) { left: 34px; top: 36px; width: 86px; height: 46px; background: #59c98a; }
.blt-voice .blt-wash i:nth-child(3) { left: 88px; top: 36px; width: 86px; height: 48px; background: #f2dc4a; }
.blt-lab { position: absolute; left: 13px; top: 11px; display: block; font-size: 13px; line-height: 14px; font-weight: 700; letter-spacing: -.02em; }
.blt-lab b, .blt-lab em { display: block; font-weight: 700; font-style: normal; }
.blt-lab em { color: rgba(11,11,12,.42); }
.blt-sleep .blt-lab { color: #fff; }
.blt-sleep .blt-lab em { color: rgba(255,255,255,.6); }
.blt-fig { position: absolute; left: 0; right: 0; top: 42px; height: 50px; display: grid; place-items: center; }
.blt-sleep .blt-fig, .blt-focus .blt-fig { top: 52px; }
.blt-dots { position: relative; display: flex; gap: 4.5px; }
.blt-digit { display: grid; grid-template-columns: repeat(4, 4px); grid-auto-rows: 4px; gap: 1.4px; }
.blt-d { display: block; border-radius: 50%; background: #0b0b0c; opacity: 0; transform: scale(.3); transition: opacity 150ms linear, transform 260ms var(--blt-spring); }
.blt-d-on { opacity: 1; transform: none; }
.blt-unit { position: absolute; left: 100%; top: -6px; margin-left: 3px; font-size: 12px; font-weight: 600; line-height: 12px; }
.blt-ring { position: absolute; left: 50%; top: 50%; width: 70px; height: 70px; margin: -35px; border-radius: 50%; border: 1px solid rgba(255,255,255,.62); box-shadow: inset 0 0 16px rgba(255,255,255,.14); }
.blt-ring i { position: absolute; inset: -1px; display: block; transition: transform 900ms var(--blt-spring); }
.blt-ring i::after { content: ""; position: absolute; left: 50%; top: -4px; width: 8px; height: 8px; margin-left: -4px; border-radius: 50%; background: var(--blt-mark); box-shadow: 0 0 10px 2px color-mix(in srgb, var(--blt-mark) 75%, transparent), inset 0 0 0 1px rgba(255,255,255,.5); }
.blt-beads { display: block; max-width: none; position: absolute; left: 50%; top: 50%; width: 74px; height: 74px; margin: -37px; overflow: visible; }
.blt-beads circle { fill: rgba(11,11,12,.26); transition: fill 300ms; }
.blt-beads .blt-bead-on { fill: var(--blt-mark); stroke: var(--blt-mark); stroke-width: 1.2px; }
.blt-scale { position: absolute; left: 12px; right: 12px; top: 96px; height: 18px; overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent); mask-image: linear-gradient(90deg, transparent, #000 22%, #000 78%, transparent); }
.blt-scale > span { position: absolute; left: -6px; top: 0; height: 100%; display: flex; align-items: center; gap: 3.5px; transition: transform 800ms var(--blt-spring); }
.blt-scale i { display: block; flex: none; width: 1px; height: 8px; background: rgba(11,11,12,.3); }
.blt-scale .blt-s5 { height: 14px; background: rgba(11,11,12,.42); }
.blt-scale b { position: absolute; left: 50%; top: 0; width: 2.5px; height: 18px; margin-left: -1.25px; border-radius: 2px; background: var(--blt-mark); box-shadow: 0 0 8px color-mix(in srgb, var(--blt-mark) 80%, transparent); }
.blt-meter { position: absolute; left: 12px; right: 12px; top: 90px; height: 28px; display: flex; align-items: center; justify-content: space-between; }
.blt-meter i { display: block; flex: none; width: 1px; background: rgba(11,11,12,.34); }
.blt-meter b { position: absolute; left: 0; top: -3px; width: 7px; height: 34px; margin-left: -3.5px; border-left: 2.5px solid var(--blt-mark); border-right: 2.5px solid var(--blt-mark); filter: drop-shadow(0 0 5px color-mix(in srgb, var(--blt-mark) 80%, transparent)); transition: transform 800ms var(--blt-spring); }
@keyframes blt-drift { 0% { transform: translate3d(0,0,0) scale(1); } 100% { transform: translate3d(14px,10px,0) scale(1.14); } }
.blt-calm *, .blt-calm *::before, .blt-calm *::after { animation: none !important; }
.blt-calm .blt-tile, .blt-calm .blt-d { transition: none; }
@media (prefers-reduced-motion: reduce) { .blt *, .blt *::before, .blt *::after { animation: none !important; } .blt-tile, .blt-d { transition: none; } }
`;
