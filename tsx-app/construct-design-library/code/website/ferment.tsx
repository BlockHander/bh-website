"use client";
// Construct Design · ferment. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=ferment

/**
 * FERMENT · website hero
 *
 * The first screen of a natural-wine shop that drops three bottles every
 * Friday. A giant "nothing added." is painted on a sunlit wall in the wine's
 * own colour, and a real bottle stands on the table in front of it. The bottle
 * is a lens: the letters behind it show through the wine, magnified and
 * tinted, and they bend as the bottle leans toward your pointer.
 *
 * The ground has depth, in three planes that slide apart under the pointer:
 * far, the wall (lit from the upper right, with the shadows of a vine moving
 * slowly across the letters); in the middle, the table and the bottle, which
 * throws a long shadow across the table with the wine's own colour glowing
 * inside it (the light that went through the glass) and a faint reflection;
 * near the lens, the vine itself, soft and out of focus.
 *
 * Pick another wine from this week's list and the bottle is swapped (the old
 * one sinks, the new one springs up), the wall, the table, the shadows and the
 * glow change to that wine's colours and the glass gives a small clink.
 *
 * One file, React only. The typeface comes from Google Fonts (loaded in the CSS).
 *
 *   <Ferment />
 *   <Ferment start={1} cta="Get Friday's box" />
 *
 * Props
 *   bottles    the three cut-out bottles (transparent), in list order
 *              ["/design/websites/ferment/bottle.webp", ".../petnat.webp", ".../red.webp"]
 *   vine       the vine shoot (transparent cut-out): it hangs soft near the
 *              lens and its outline is the shadow on the wall
 *              "/design/websites/ferment/vine.webp"
 *   start      which wine is shown first (0, 1 or 2)       0
 *   brand      the wordmark                                 "ferment"
 *   cta        the main button                              "Shop this week's drop"
 *   onCta      called when the button is pressed
 *   onPick     called with the wine's index when one is picked
 *   sound      a tiny synthesized clink when a wine is picked   true
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query (recomposed for a 390px column).
 * Keyboard: the wines are tabs (arrows move between them).
 * Paused off screen. Reduced motion: the bottle stands upright, swaps without
 * moving, the vine and its shadows hold still, the stock does not tick.
 */

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type Props = {
  bottles?: string[];
  vine?: string;
  start?: number;
  brand?: string;
  cta?: string;
  onCta?: () => void;
  onPick?: (index: number) => void;
  sound?: boolean;
};

type Wine = {
  name: string;
  kind: string;
  grower: string;
  price: number;
  left: number;
  of: number;
  ground: string; // the wall colour this wine owns
  table: string; // the table under it (the same colour, in full sun)
  shade: string; // the vine's shadow on that wall
  glow: string; // the light that went through the wine, on the table
  core: string; // the brightest line of that light
  tint: string; // the colour the letters take seen through this wine
  ratio: number; // the bottle picture's width / height
  wine: [number, number]; // where the liquid is, top → bottom, as % of the picture's height
  label: [number, number, number, number]; // the paper label: left, top, right, bottom (%)
  fizz?: boolean; // bubbles rise in it
};

// This Friday's three wines (believable growers, regions and stock).
const WINES: Wine[] = [
  {
    name: "Pell de Préssec 2024",
    kind: "Orange",
    grower: "Mariona Puig · Roussillon · Macabeu, 14 days on skins · 11.5%",
    price: 24,
    left: 41,
    of: 120,
    ground: "#f19e9a",
    table: "#f7b3a8",
    shade: "#b24a58",
    glow: "#ff8a1c",
    core: "#ffdc8f",
    tint: "#7a2a06",
    ratio: 436 / 1524,
    wine: [23.5, 97.5],
    label: [13, 57.5, 89, 80.5],
  },
  {
    name: "Bombolles 2025",
    kind: "Pét-nat",
    grower: "Jordi Esteve · Penedès · Xarel·lo, bottled on its lees · 10.5%",
    price: 21,
    left: 18,
    of: 60,
    ground: "#b9d77e",
    table: "#cbe596",
    shade: "#5c8a2c",
    glow: "#b9b21a",
    core: "#f6f3a0",
    tint: "#2b3a06",
    ratio: 458 / 1524,
    wine: [19.5, 95.5],
    label: [14, 63.3, 86, 86],
    fizz: true,
  },
  {
    name: "Tavkveri 2024",
    kind: "Chilled red",
    grower: "Nino Kapanadze · Kakheti · Tavkveri from qvevri, serve cold · 11%",
    price: 27,
    left: 63,
    of: 90,
    ground: "#9fd0e6",
    table: "#b6def0",
    shade: "#3d7da6",
    glow: "#e21d4f",
    core: "#ffa3b4",
    tint: "#4a0612",
    ratio: 402 / 1524,
    wine: [23, 92.5],
    label: [16, 44.8, 84, 64.3],
  },
];

/* Sound: a short glass clink, synthesized (no audio files). Silent when `sound`
   is false, when the page sets <html data-cd-mute="1">, and until the visitor
   has interacted. The AudioContext is made on the first clink, not before.
   To make it silent for good, delete this hook and its call. */
function useClink(on: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(() => () => void ctx.current?.close().catch(() => {}), []);
  return useCallback(
    (pitch = 1) => {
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
        // Two inharmonic partials, like a rim of thin glass, gone in 55 ms.
        for (const [f, g] of [
          [2350 * pitch, 0.045],
          [3820 * pitch, 0.022],
        ] as const) {
          const o = a.createOscillator();
          const amp = a.createGain();
          o.type = "sine";
          o.frequency.setValueAtTime(f, t);
          amp.gain.setValueAtTime(0.0001, t);
          amp.gain.exponentialRampToValueAtTime(g, t + 0.002);
          amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
          o.connect(amp).connect(a.destination);
          o.start(t);
          o.stop(t + 0.06);
        }
      } catch {
        /* no audio, no problem */
      }
    },
    [on],
  );
}

export default function Ferment({
  bottles = ["/design/websites/ferment/bottle.webp", "/design/websites/ferment/petnat.webp", "/design/websites/ferment/red.webp"],
  vine = "/design/websites/ferment/vine.webp",
  start = 0,
  brand = "ferment",
  cta = "Shop this week's drop",
  onCta,
  onPick,
  sound = true,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const glass = useRef<(HTMLDivElement | null)[]>([]);
  const table = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const first = Math.max(0, Math.min(WINES.length - 1, Math.round(start)));
  const [on, setOn] = useState(first);
  const [left, setLeft] = useState(() => WINES.map((w) => w.left));
  const clink = useClink(sound);

  useEffect(() => setOn(first), [first]);

  // Where each bottle box sits inside the hero (untransformed), so the lens can line its letters up.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const place = () => {
      el.style.setProperty("--fe-rw", `${el.clientWidth}px`);
      el.style.setProperty("--fe-rh", `${el.clientHeight}px`);
      const horizon = table.current ? table.current.offsetTop : el.clientHeight * 0.62;
      glass.current.forEach((g) => {
        if (!g) return;
        let x = 0;
        let y = 0;
        let n: HTMLElement | null = g;
        while (n && n !== el) {
          x += n.offsetLeft;
          y += n.offsetTop;
          n = n.offsetParent as HTMLElement | null;
        }
        g.style.setProperty("--fe-bx", `${x}px`);
        g.style.setProperty("--fe-by", `${y}px`);
        g.style.setProperty("--fe-bw", `${g.offsetWidth}px`);
        g.style.setProperty("--fe-bh", `${g.offsetHeight}px`);
        // The shadow lies on the table: never longer than the table is deep (a short, wide hero has little table).
        const depth = y + g.offsetHeight * 0.992 - horizon;
        g.style.setProperty("--fe-k", Math.max(0.1, Math.min(0.36, (depth * 0.92) / Math.max(1, g.offsetHeight))).toFixed(3));
      });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // The lean: toward the pointer from the base (eased); a slow sway on its own when idle.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let pointer = false;
    let idle = 0;
    let raf = 0;
    let visible = true;
    let last = performance.now();
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2.2));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      pointer = true;
    };
    const leave = () => {
      pointer = false;
    };
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      idle += dt;
      const gx = pointer ? tx : Math.sin(idle * 0.55) * 0.55 + Math.sin(idle * 1.3) * 0.1;
      const gy = pointer ? ty : Math.cos(idle * 0.4) * 0.2;
      x += (gx - x) * (pointer ? 0.08 : 0.05);
      y += (gy - y) * 0.06;
      el.style.setProperty("--fe-px", x.toFixed(4));
      el.style.setProperty("--fe-py", y.toFixed(4));
      if (visible) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !document.hidden;
      cancelAnimationFrame(raf);
      el.classList.toggle("fe-paused", !visible);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  // The drop is selling: a bottle of the wine on show goes every few seconds (the demo restocks).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const tick = () => {
      setLeft((l) => l.map((n, i) => (i !== on ? n : n <= WINES[i].left - 12 ? WINES[i].left : n - 1)));
      id = window.setTimeout(tick, 2600 + Math.random() * 3400);
    };
    id = window.setTimeout(tick, 2200);
    return () => clearTimeout(id);
  }, [on]);

  const pick = (i: number) => {
    if (i === on) return;
    setOn(i);
    clink(1 + (i - 1) * 0.06);
    onPick?.(i);
  };
  const keys = (e: KeyboardEvent<HTMLDivElement>) => {
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (on + d + WINES.length) % WINES.length;
    pick(n);
    tabs.current[n]?.focus();
  };

  const w = WINES[on];
  const words = (
    <>
      <span className="fe-w1">nothing</span>
      <span className="fe-w2">added.</span>
    </>
  );

  return (
    <div
      ref={root}
      className="fe-root"
      style={{ "--fe-ground": w.ground, "--fe-table": w.table, "--fe-shade": w.shade, "--fe-vine": `url("${vine}")` } as CSSProperties}
    >
      <style>{css}</style>
      {/* Far plane: the wall and its light. The headline is painted on it. */}
      <div className="fe-wall" aria-hidden />

      <header className="fe-nav">
        <a className="fe-brand" href="#" aria-label={brand}>
          {brand}
        </a>
        <nav className="fe-links" aria-label="Main">
          <a href="#">Shop</a>
          <a href="#">Growers</a>
          <a href="#">Friday box</a>
          <a href="#">Bars that pour us</a>
        </nav>
        <a className="fe-bag" href="#">
          Bag <span>0</span>
        </a>
      </header>

      <h1 className="fe-title">
        {words}
        <span className="fe-sr"> Natural wine from small growers, three new bottles every Friday.</span>
      </h1>

      {/* The vine's shadow on the wall (its own outline, soft), swaying. */}
      <div className="fe-shade" aria-hidden>
        <span className="fe-sh fe-sh-0">
          <i />
        </span>
        <span className="fe-sh fe-sh-1">
          <i />
        </span>
        <span className="fe-sh fe-sh-2">
          <i />
        </span>
      </div>
      {/* Middle plane: the table the bottle stands on. */}
      <div ref={table} className="fe-table" aria-hidden />

      <div className="fe-stage" aria-hidden>
        <div className="fe-lean">
          {WINES.map((b, i) => (
            <div
              key={b.name}
              ref={(n) => {
                glass.current[i] = n;
              }}
              className={`fe-bottle${i === on ? " fe-on" : ""}${i < on ? " fe-gone-l" : ""}`}
              style={
                {
                  "--fe-ratio": b.ratio,
                  "--fe-mask": `url("${bottles[i] ?? bottles[0]}")`,
                  "--fe-tint": b.tint,
                  "--fe-glow": b.glow,
                  "--fe-core": b.core,
                  "--fe-wt": `${b.wine[0]}%`,
                  "--fe-wb": `${b.wine[1]}%`,
                  "--fe-l0": `${b.label[0]}%`,
                  "--fe-l1": `${b.label[1]}%`,
                  "--fe-l2": `${b.label[2]}%`,
                  "--fe-l3": `${b.label[3]}%`,
                } as CSSProperties
              }
            >
              {/* On the table: the bottle's long shadow with the wine's light inside it, the contact shadow, the reflection. */}
              <span className="fe-bloom">
                <span className="fe-cast-glow" />
              </span>
              <span className="fe-cast">
                <span className="fe-cast-dark" />
                <span className="fe-cast-glow" />
              </span>
              <span className="fe-contact" />
              <img className="fe-refl" src={bottles[i] ?? bottles[0]} alt="" draggable={false} />
              <img className="fe-img" src={bottles[i] ?? bottles[0]} alt="" draggable={false} />
              {/* The lens: the same headline, seen through the wine, magnified and bent. */}
              <span className="fe-lens">
                <span className="fe-lens-in">
                  <span className="fe-title fe-title-copy">{words}</span>
                </span>
                {b.fizz && (
                  <span className="fe-fizz">
                    {[8, 22, 35, 47, 61, 74, 86, 30, 68].map((x, k) => (
                      <i key={k} style={{ "--x": `${x}%`, "--d": `${2.2 + (k % 4) * 0.7}s`, "--k": `${-k * 0.53}s` } as CSSProperties} />
                    ))}
                  </span>
                )}
              </span>
              <span className="fe-glint" />
            </div>
          ))}
        </div>
      </div>

      {/* Near plane: the vine itself, out of focus, close to the lens. */}
      <div className="fe-near" aria-hidden>
        <img src={vine} alt="" draggable={false} />
      </div>
      <div className="fe-grain" aria-hidden />

      <div className="fe-copy">
        <p className="fe-sub">
          Natural wine from 38 small growers in France, Catalonia and Georgia.
          <span className="fe-more"> Farmed by hand, fermented wild, bottled unfiltered.</span>
        </p>
        <button type="button" className="fe-btn" onClick={onCta}>
          {cta}
          <svg viewBox="0 0 16 16" aria-hidden>
            <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      <section className="fe-drop" aria-label="This week's drop">
        <p className="fe-drop-top">
          <span>Drop 47 · Fri 21 Nov</span>
          <span>3 wines</span>
        </p>
        <div className="fe-list" role="tablist" aria-label="This week's wines" aria-orientation="vertical" onKeyDown={keys}>
          {WINES.map((b, i) => (
            <button
              key={b.name}
              ref={(n) => {
                tabs.current[i] = n;
              }}
              type="button"
              role="tab"
              aria-selected={i === on}
              tabIndex={i === on ? 0 : -1}
              className={`fe-row${i === on ? " fe-row-on" : ""}`}
              onClick={() => pick(i)}
            >
              <span className="fe-num">0{i + 1}</span>
              <span className="fe-name">{b.name}</span>
              <span className="fe-price">€{b.price}</span>
              <span className="fe-more-row">
                <span className="fe-more-in">
                  <span className="fe-grower">
                    <b>{b.kind}</b> · {b.grower}
                  </span>
                  <span className="fe-stock" aria-live={i === on ? "polite" : undefined}>
                    <span>
                      <strong>{left[i]}</strong> of {b.of} left
                    </span>
                    <span className="fe-bar" aria-hidden>
                      <span style={{ transform: `scaleX(${(left[i] / b.of).toFixed(3)})` }} />
                    </span>
                  </span>
                </span>
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap');

.fe-root {
  --fe-px: 0; --fe-py: 0; --fe-ground: #f19e9a; --fe-table: #f7b3a8; --fe-shade: #b24a58; --fe-ink: #2a070d;
  --fe-hz: 39cqi; /* where the wall meets the table */
  --fe-k: .36; /* how long the bottle's shadow is on the table (its height × this; fitted to the table in the layout effect) */
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background-color: var(--fe-ground);
  transition: background-color .8s cubic-bezier(.3,.7,.2,1);
  color: var(--fe-ink);
  font-family: "Syne", ui-sans-serif, system-ui, "Segoe UI", sans-serif;
  -webkit-font-smoothing: antialiased;
}
.fe-root p { margin: 0; }

/* FAR: the wall. Sun from the upper right, falling off to the left; a little light bounces up from the table. */
.fe-wall {
  position: absolute; z-index: 0; left: -3%; right: -3%; top: -2%; height: calc(var(--fe-hz) + 2% + 10px); pointer-events: none;
  background:
    linear-gradient(0deg, rgba(255,255,255,.2), rgba(255,255,255,0) 11%),
    radial-gradient(64% 86% at 80% 12%, rgba(255,255,255,.4), rgba(255,255,255,0) 70%),
    linear-gradient(262deg, rgba(42,7,13,0) 42%, rgba(42,7,13,.22) 100%);
  transform: translate3d(calc(var(--fe-px) * -8px), calc(var(--fe-py) * -5px), 0);
}
/* The vine's shadow: three soft copies of its own outline, each swaying at its own pace. */
.fe-shade {
  position: absolute; z-index: 1; left: 0; right: 0; top: 0; height: var(--fe-hz); pointer-events: none; overflow: hidden;
  mix-blend-mode: multiply; opacity: .5;
  transform: translate3d(calc(var(--fe-px) * -8px), calc(var(--fe-py) * -5px), 0) scaleX(-1);
  -webkit-mask-image: linear-gradient(180deg, #000 62%, transparent 100%); mask-image: linear-gradient(180deg, #000 62%, transparent 100%);
}
.fe-sh { position: absolute; display: block; aspect-ratio: 3 / 2; transform-origin: 0 40%; will-change: transform; animation: fe-sway 9s ease-in-out infinite alternate; }
.fe-sh i {
  position: absolute; inset: 0; background-color: var(--fe-shade); transition: background-color .8s cubic-bezier(.3,.7,.2,1);
  -webkit-mask: var(--fe-vine) 50% 50% / contain no-repeat; mask: var(--fe-vine) 50% 50% / contain no-repeat;
}
.fe-sh-0 { left: -8cqi; top: -9cqi; width: 56cqi; filter: blur(.55cqi); rotate: 12deg; }
.fe-sh-1 { left: 16cqi; top: -16cqi; width: 72cqi; filter: blur(1.4cqi); rotate: 29deg; opacity: .65; animation-duration: 12s; animation-delay: -4s; }
.fe-sh-2 { left: -15cqi; top: 12cqi; width: 44cqi; filter: blur(.4cqi); rotate: -8deg; opacity: .8; animation-duration: 7.5s; animation-delay: -2s; }
@keyframes fe-sway { from { transform: rotate(-1.3deg) translate(0, -.25cqi); } to { transform: rotate(1.5deg) translate(.3cqi, .3cqi); } }

/* MIDDLE: the table. Brighter than the wall (it faces the sun), darker toward the lens, a line of shade where it meets the wall. */
.fe-table {
  position: absolute; z-index: 1; left: 0; right: 0; top: var(--fe-hz); bottom: 0; pointer-events: none;
  background-color: var(--fe-table); transition: background-color .8s cubic-bezier(.3,.7,.2,1);
  background-image:
    linear-gradient(180deg, rgba(42,7,13,.26) 0, rgba(42,7,13,.07) 2.4%, rgba(42,7,13,0) 9%),
    radial-gradient(60% 130% at 70% 0%, rgba(255,255,255,.36), rgba(255,255,255,0) 70%),
    linear-gradient(180deg, rgba(42,7,13,0) 34%, rgba(42,7,13,.2) 100%),
    linear-gradient(264deg, rgba(42,7,13,0) 55%, rgba(42,7,13,.14) 100%);
}

/* NEAR: the vine, close to the lens and out of focus. It moves the most. */
.fe-near {
  position: absolute; z-index: 3; left: -9.5cqi; top: calc(var(--fe-hz) - 10.5cqi); width: 30cqi; pointer-events: none;
  transform: translate3d(calc(var(--fe-px) * 26px), calc(var(--fe-py) * 12px), 0);
}
.fe-near img {
  display: block; width: 100%; height: auto; user-select: none;
  filter: blur(.5cqi) saturate(.78) brightness(.9);
  transform-origin: 0 40%; animation: fe-sway 9s ease-in-out infinite alternate;
}
.fe-grain {
  position: absolute; inset: 0; z-index: 3; pointer-events: none; opacity: .2; mix-blend-mode: multiply;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.fe-nav { position: absolute; z-index: 5; inset: 26px 44px auto; display: flex; align-items: center; gap: 30px; }
.fe-brand { font-weight: 800; font-size: 25px; letter-spacing: -.04em; color: inherit; text-decoration: none; line-height: 1; }
.fe-links { display: flex; gap: 28px; margin: 0 auto; font-size: 14px; font-weight: 600; }
.fe-links a, .fe-bag { color: inherit; text-decoration: none; }
.fe-links a { opacity: .72; transition: opacity .2s; }
.fe-links a:hover { opacity: 1; }
.fe-bag { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; }
.fe-bag span { display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--fe-ink); color: var(--fe-ground); font-size: 12px; font-variant-numeric: tabular-nums; transition: color .8s; }
.fe-root a:focus-visible { outline: 2px solid var(--fe-ink); outline-offset: 4px; border-radius: 4px; }

/* The giant headline: one word per line, the bottle stands across both. */
.fe-title {
  position: absolute; z-index: 1; inset: 0; margin: 0; pointer-events: none;
  font-weight: 800; font-size: 16.8cqi; line-height: .8; letter-spacing: -.06em;
  transform: translate3d(calc(var(--fe-px) * -8px), calc(var(--fe-py) * -5px), 0);
}
.fe-title > span { position: absolute; display: block; white-space: nowrap; animation: fe-in 1.2s cubic-bezier(.2,.8,.2,1) both; }
.fe-w1 { left: 2.8cqi; top: 6.8cqi; }
.fe-w2 { right: 2.8cqi; top: calc(6.8cqi + .93em); animation-delay: .1s !important; }
.fe-title > .fe-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; animation: none; }
@keyframes fe-in { from { opacity: 0; transform: translateY(40px); } }

/* The bottles. One stands; the others wait below, out of sight. */
.fe-stage { position: absolute; z-index: 2; inset: 0; pointer-events: none; }
.fe-lean {
  position: absolute; left: 50%; bottom: 4.5%; height: 85%; width: 0; margin-left: -1cqi;
  transform-origin: 50% 99%;
  transform: translateX(calc(var(--fe-px) * 12px)) rotate(calc(var(--fe-px) * 4deg));
}
.fe-bottle {
  position: absolute; bottom: 0; left: 0; height: 100%; aspect-ratio: var(--fe-ratio);
  transform: translate(-50%, 0);
  opacity: 0; visibility: hidden;
  translate: 0 14%; rotate: 0deg;
  transition: translate .38s cubic-bezier(.5,0,.8,.3), opacity .3s .05s, visibility 0s .4s, rotate .38s;
}
.fe-bottle.fe-gone-l { rotate: -6deg; }
.fe-bottle:not(.fe-gone-l):not(.fe-on) { rotate: 6deg; }
.fe-bottle.fe-on {
  opacity: 1; visibility: visible; translate: 0 0; rotate: 0deg;
  transition: translate .8s .22s cubic-bezier(.25,1.45,.45,1), opacity .25s .22s, visibility 0s, rotate .8s .22s cubic-bezier(.25,1.45,.45,1);
  animation: fe-rise 1.3s .15s cubic-bezier(.2,.9,.25,1) both;
}
@keyframes fe-rise { from { opacity: 0; translate: 0 50px; } }
.fe-img { position: relative; display: block; width: 100%; height: 100%; object-fit: contain; object-position: 50% 100%; user-select: none; filter: drop-shadow(0 2px 1px rgba(42,7,13,.25)); }

/* The lens: a copy of the headline inside the bottle's own outline, only where the wine is (not the label, not the cap). */
.fe-lens, .fe-glint {
  position: absolute; inset: 0; pointer-events: none;
  -webkit-mask: var(--fe-mask) 50% 100% / 100% 100% no-repeat; mask: var(--fe-mask) 50% 100% / 100% 100% no-repeat;
}
.fe-lens {
  overflow: hidden; mix-blend-mode: multiply;
  clip-path: polygon(evenodd,
    0 var(--fe-wt), 100% var(--fe-wt), 100% var(--fe-wb), 0 var(--fe-wb), 0 var(--fe-wt),
    var(--fe-l0) var(--fe-l1), var(--fe-l2) var(--fe-l1), var(--fe-l2) var(--fe-l3), var(--fe-l0) var(--fe-l3), var(--fe-l0) var(--fe-l1));
}
.fe-lens-in {
  position: absolute; left: calc(var(--fe-bx) * -1); top: calc(var(--fe-by) * -1);
  width: var(--fe-rw); height: var(--fe-rh);
  transform-origin: calc(var(--fe-bx) + var(--fe-bw) / 2) calc(var(--fe-by) + var(--fe-bh) * .62);
  transform: translateX(calc(var(--fe-px) * -3.2cqi)) scale(1.2, 1.12) rotate(calc(var(--fe-px) * -7deg));
  filter: blur(.7px);
}
.fe-title-copy { color: var(--fe-tint); opacity: .72; }
.fe-title-copy > span { animation: none; }
.fe-glint {
  mix-blend-mode: screen; opacity: .8;
  background: linear-gradient(100deg, transparent 0 34%, rgba(255,247,235,0) 38%, rgba(255,247,235,.7) 44%, rgba(255,247,235,0) 50%, transparent 100%) no-repeat;
  background-size: 260% 100%;
  background-position: calc(50% - var(--fe-px) * 34%) 0;
}
.fe-fizz { position: absolute; inset: 0; }
.fe-fizz i {
  position: absolute; left: var(--x); bottom: 4%; width: 5px; height: 5px; border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(255,255,240,.85); background: rgba(255,255,240,.25);
  animation: fe-fizz var(--d) var(--k) linear infinite;
}
@keyframes fe-fizz { from { transform: translate(0, 0) scale(.6); opacity: 0; } 12% { opacity: 1; } to { transform: translate(6px, -64cqh) scale(1.2); opacity: 0; } }

/* On the table. The sun is up and to the right, so the bottle's shadow runs back and to the left:
   its own outline, laid flat. Where the wine is, the shadow is not dark: it glows in the wine's colour. */
.fe-cast, .fe-bloom {
  position: absolute; inset: 0; pointer-events: none; transform-origin: 50% 99.2%;
  transform: skewX(calc(42deg + var(--fe-px) * 5deg)) scaleY(var(--fe-k));
}
.fe-cast { filter: blur(.22cqi); }
.fe-bloom { filter: blur(1.6cqi); opacity: .55; }
.fe-cast-dark, .fe-cast-glow {
  position: absolute; inset: 0;
  -webkit-mask: var(--fe-mask) 50% 100% / 100% 100% no-repeat; mask: var(--fe-mask) 50% 100% / 100% 100% no-repeat;
}
.fe-cast-dark { background: var(--fe-ink); opacity: .3; }
.fe-cast-glow {
  background:
    linear-gradient(90deg, rgba(42,7,13,.3) 0, rgba(42,7,13,0) 22%, rgba(42,7,13,0) 80%, rgba(42,7,13,.26) 100%),
    linear-gradient(90deg, transparent 36%, var(--fe-core) 50%, transparent 62%) calc(50% + var(--fe-px) * 26%) 0 / 220% 100% no-repeat,
    var(--fe-glow);
  opacity: .92;
  clip-path: polygon(evenodd,
    0 var(--fe-wt), 100% var(--fe-wt), 100% var(--fe-wb), 0 var(--fe-wb), 0 var(--fe-wt),
    var(--fe-l0) var(--fe-l1), var(--fe-l2) var(--fe-l1), var(--fe-l2) var(--fe-l3), var(--fe-l0) var(--fe-l3), var(--fe-l0) var(--fe-l1));
}
.fe-contact {
  position: absolute; left: 50%; bottom: 0; pointer-events: none; border-radius: 50%;
  width: 150%; height: 2.6%;
  background: radial-gradient(closest-side, rgba(42,7,13,.62), rgba(42,7,13,.2) 55%, transparent);
  transform: translate(calc(-54% + var(--fe-px) * 1.2cqi), 50%);
}
.fe-refl {
  position: absolute; left: 0; top: 99.2%; width: 100%; height: 100%; pointer-events: none; user-select: none;
  transform: scaleY(-1); opacity: .3; filter: blur(.08cqi);
  -webkit-mask-image: linear-gradient(0deg, #000 0, rgba(0,0,0,.5) 4%, transparent 10%); mask-image: linear-gradient(0deg, #000 0, rgba(0,0,0,.5) 4%, transparent 10%);
}

.fe-copy { position: absolute; z-index: 4; left: 44px; bottom: 44px; width: 320px; animation: fe-in 1.1s .35s cubic-bezier(.2,.8,.2,1) both; }
.fe-sub { font-size: 16px; line-height: 1.5; font-weight: 500; }
.fe-btn {
  margin-top: 24px; display: inline-flex; align-items: center; gap: 12px; height: 52px; padding: 0 24px; border: 0; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 15px; font-weight: 700; letter-spacing: -.01em; color: var(--fe-ground); background: var(--fe-ink);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), color .8s;
}
.fe-btn:hover { transform: translateY(-2px); }
.fe-btn:active { transform: scale(.97); }
.fe-btn:focus-visible { outline: 2px solid var(--fe-ink); outline-offset: 4px; }
.fe-btn svg { width: 16px; height: 16px; transition: transform .25s; }
.fe-btn:hover svg { transform: translateX(3px); }

/* This week's drop, in the page's own type: a short list, the open row is the wine on show. */
.fe-drop { position: absolute; z-index: 4; right: 44px; bottom: 40px; width: 420px; animation: fe-in 1.1s .5s cubic-bezier(.2,.8,.2,1) both; }
.fe-drop-top { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; padding-bottom: 10px; border-bottom: 1.5px solid var(--fe-ink); }
.fe-list { display: flex; flex-direction: column; }
.fe-row {
  display: grid; grid-template-columns: 30px 1fr auto; align-items: baseline; column-gap: 10px;
  padding: 12px 0 11px; border: 0; border-bottom: 1px solid rgba(42,7,13,.2); background: none; color: inherit;
  font: inherit; text-align: left; cursor: pointer; opacity: .55; transition: opacity .25s;
}
.fe-row:hover, .fe-row-on { opacity: 1; }
.fe-row:focus-visible { outline: 2px solid var(--fe-ink); outline-offset: 2px; border-radius: 2px; }
.fe-num { font-size: 12px; font-weight: 700; font-variant-numeric: tabular-nums; }
.fe-name { font-size: 19px; font-weight: 700; letter-spacing: -.035em; transition: font-size .45s cubic-bezier(.3,1.3,.5,1); }
.fe-row-on .fe-name { font-size: 27px; }
.fe-price { font-size: 19px; font-weight: 600; letter-spacing: -.03em; text-align: right; font-variant-numeric: tabular-nums; transition: font-size .45s cubic-bezier(.3,1.3,.5,1); }
.fe-row-on .fe-price { font-size: 27px; }
.fe-more-row { grid-column: 2 / -1; display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.3,1,.4,1); }
.fe-row-on .fe-more-row { grid-template-rows: 1fr; }
.fe-more-in { overflow: hidden; display: flex; flex-direction: column; gap: 8px; }
.fe-grower { padding-top: 6px; font-size: 13px; line-height: 1.4; font-weight: 500; }
.fe-grower b { font-weight: 700; }
.fe-stock { display: grid; grid-template-columns: auto 1fr; align-items: center; column-gap: 12px; font-size: 13px; font-weight: 500; font-variant-numeric: tabular-nums; }
.fe-stock strong { font-weight: 700; }
.fe-bar { grid-column: 2; grid-row: 1; height: 3px; background: rgba(42,7,13,.16); overflow: hidden; }
.fe-bar span { display: block; height: 100%; background: var(--fe-ink); transform-origin: left; transition: transform .6s cubic-bezier(.3,1.3,.5,1); }

.fe-paused .fe-sh, .fe-paused .fe-near img, .fe-paused .fe-fizz i { animation-play-state: paused; }

@container (max-width: 1100px) {
  .fe-links { display: none; }
  .fe-nav { justify-content: space-between; }
  .fe-copy { width: 270px; }
  .fe-drop { width: 360px; }
}
@container (max-width: 640px) {
  /* (a container cannot restyle itself from its own query, so the phone's horizon is set on the layers) */
  .fe-wall, .fe-shade, .fe-table, .fe-near, .fe-stage { --fe-hz: 102cqi; }
  .fe-near { left: -24cqi; top: calc(var(--fe-hz) - 4cqi); width: 60cqi; }
  .fe-table { background-image:
    linear-gradient(180deg, rgba(42,7,13,.26) 0, rgba(42,7,13,.07) 2%, rgba(42,7,13,0) 7%),
    radial-gradient(90% 70% at 70% 0%, rgba(255,255,255,.36), rgba(255,255,255,0) 70%),
    linear-gradient(180deg, rgba(42,7,13,0) 50%, rgba(42,7,13,.12) 100%); }
  .fe-nav { inset: 18px 20px auto; }
  .fe-brand { font-size: 23px; }
  .fe-title { font-size: 17cqi; }
  .fe-w1 { left: 12px; top: 74px; }
  .fe-w2 { right: 14px; top: calc(74px + .76em); }
  .fe-lean { height: 52%; bottom: 33.5%; left: 72%; margin-left: 0; }
  .fe-copy { left: 20px; right: auto; bottom: auto; top: calc(74px + 36cqi); width: 50%; }
  .fe-sub { font-size: 14px; line-height: 1.45; }
  .fe-more { display: none; }
  .fe-btn { margin-top: 16px; height: 44px; padding: 0 15px; font-size: 12.5px; gap: 8px; white-space: nowrap; }
  .fe-btn svg { display: none; }
  .fe-drop { left: 20px; right: 20px; bottom: 20px; width: auto; }
  .fe-row { grid-template-columns: 24px 1fr auto; padding: 10px 0 9px; }
  .fe-name, .fe-price { font-size: 16px; }
  .fe-row-on .fe-name, .fe-row-on .fe-price { font-size: 22px; }
  .fe-grower { font-size: 12px; }
}
@media (prefers-reduced-motion: reduce) {
  .fe-title > span, .fe-bottle, .fe-copy, .fe-drop { animation: none; }
  .fe-bottle, .fe-bottle.fe-on { transition: opacity .2s, visibility 0s; translate: 0 0; rotate: 0deg; }
  .fe-fizz { display: none; }
  .fe-sh, .fe-near img { animation: none; }
  .fe-bar span, .fe-more-row, .fe-name, .fe-price { transition: none; }
}
`;
