"use client";
// Construct Design · pith. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=pith

/**
 * PITH · website hero
 *
 * The shop hero of a skincare brand that sells one serum in three formulas.
 * The bottle floats in the middle, lit like a shoot, and splits the headline
 * in two ("Smoother [bottle] by morning."). Its real ingredients hang around
 * it as cut-outs on three planes: small and soft far away, sharp beside the
 * bottle, huge and out of focus against the lens. Everything drifts, and the
 * planes move apart under the pointer.
 *
 * Pick another formula and the whole scene changes: the colour sweeps out
 * from the bottle, the serum changes colour with a glint on the glass, the
 * ingredients fly off and the new ones rack into focus, and the headline, the
 * label and the reviews follow. Subscribe or one-time really switches the
 * price; Add to bag sends a drop up to the bag and counts it.
 *
 * One file, React only. Bricolage Grotesque from Google Fonts (in the CSS).
 * The label on the bottle is set in code, so it is always sharp and editable.
 *
 *   <Pith />
 *   <Pith formula="yuzu" plan="once" price={38} saving={15} />
 *
 * Props
 *   brand        the wordmark (nav and bottle label)        "Pith"
 *   formula      which formula shows first                  "rosehip" | "yuzu" | "matcha"
 *   plan         which way to buy is selected first         "subscribe" | "once"
 *   price        the one-time price, in euros               40
 *   saving       percent off when subscribed                20
 *   autoplay     tour the formulas until someone touches it true
 *   imageRosehip / imageYuzu / imageMatcha   the three cut-out sheets (see FORMULAS for where each piece sits)
 *   sound        tiny synthesized sounds (after a gesture; honours the gallery mute)   true
 *   onAdd        called with (formula, plan, price) when Add to bag is pressed
 *
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Responsive by container query: on a phone the headline stacks above
 * the bottle and the buy bar becomes a sheet at the bottom. Paused off screen.
 * Keyboard: the formula and plan pickers are radio groups (arrow keys).
 * Reduced motion: nothing drifts or tours; a formula change is a plain swap.
 * The Add button resets itself after 1.8 s so the next visitor can try it
 * (remove the timer in add() if you don't want that).
 */

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";

type FormulaId = "rosehip" | "yuzu" | "matcha";
type Plan = "subscribe" | "once";
type Box = [number, number, number, number]; // x, y, width, height in the sheet's pixels

type Props = {
  brand?: string;
  formula?: FormulaId;
  plan?: Plan;
  price?: number;
  saving?: number;
  autoplay?: boolean;
  imageRosehip?: string;
  imageYuzu?: string;
  imageMatcha?: string;
  sound?: boolean;
  onAdd?: (formula: FormulaId, plan: Plan, price: number) => void;
};

// Each formula: its words, its colours, and where the bottle, its blank label and its six ingredients sit in its sheet.
// `cast` says which ingredient hangs in each of the ten places around the bottle (see the .pt-s0 … .pt-s9 rules).
const FORMULAS = [
  {
    id: "rosehip" as FormulaId,
    name: "Rosehip A",
    no: "01",
    kind: "Retinal 0.05%",
    when: "Night serum",
    head: ["Smoother", "by morning."],
    sub: "A 0.05% retinal night serum in cold-pressed rosehip oil. Fine lines soften in four weeks, without the peeling.",
    facts: ["0.05% encapsulated retinal", "Rosehip and pomegranate seed oil", "30 ml, about eight weeks of nights"],
    rating: "4.8",
    reviews: "2,140",
    tone: { a: "#ffdcdc", b: "#ffa3b0", c: "#f2637f", ink: "#470a1c", glow: "#ff2f55", dot: "#ef4a5f" },
    sheet: [1536, 994],
    bottle: [0, 0, 349, 994] as Box,
    label: [0.086, 0.547, 0.828, 0.296],
    pieces: [[361, 0, 229, 255], [602, 0, 428, 470], [1042, 0, 258, 237], [361, 482, 372, 341], [745, 482, 302, 231], [1059, 482, 118, 200]] as Box[],
    cast: [1, 3, 2, 4, 0, 5, 4, 0, 3, 1],
  },
  {
    id: "yuzu" as FormulaId,
    name: "Yuzu C",
    no: "02",
    kind: "Vitamin C 15%",
    when: "Day serum",
    head: ["Brighter", "by breakfast."],
    sub: "15% vitamin C with yuzu peel and ferulic acid. Dark spots fade and dull skin wakes up, with no sting.",
    facts: ["15% L-ascorbic acid", "Yuzu peel and ferulic acid", "30 ml, about eight weeks of mornings"],
    rating: "4.9",
    reviews: "3,412",
    tone: { a: "#fff6bd", b: "#ffe066", c: "#fbbb12", ink: "#3d2c00", glow: "#ffae00", dot: "#f6b90c" },
    sheet: [1536, 996],
    bottle: [0, 0, 357, 996] as Box,
    label: [0.067, 0.545, 0.865, 0.293],
    pieces: [[369, 0, 331, 318], [712, 0, 369, 322], [1093, 0, 272, 270], [369, 334, 330, 260], [711, 334, 397, 311], [1120, 334, 108, 207]] as Box[],
    cast: [1, 4, 2, 3, 0, 5, 2, 0, 0, 4],
  },
  {
    id: "matcha" as FormulaId,
    name: "Matcha B3",
    no: "03",
    kind: "Niacinamide 10%",
    when: "Day and night",
    head: ["Calmer", "by tonight."],
    sub: "10% niacinamide with matcha, cucumber and aloe. Redness settles and pores look smaller within two weeks.",
    facts: ["10% niacinamide", "Matcha, cucumber and aloe", "30 ml, about eight weeks, twice a day"],
    rating: "4.7",
    reviews: "1,286",
    tone: { a: "#eaf7cf", b: "#bfe392", c: "#84c257", ink: "#12340f", glow: "#58c41f", dot: "#7dbb4c" },
    sheet: [1536, 993],
    bottle: [0, 0, 342, 993] as Box,
    label: [0.088, 0.533, 0.825, 0.313],
    pieces: [[354, 0, 387, 223], [753, 0, 479, 281], [1244, 0, 287, 286], [354, 298, 479, 213], [845, 298, 424, 240], [1281, 298, 123, 217]] as Box[],
    cast: [1, 4, 2, 3, 0, 5, 0, 2, 0, 1],
  },
];

// Show one cut-out of a sheet in a box: the sheet is the background, scaled and shifted so only that piece shows.
const place = ([W, H]: number[], [x, y, w, h]: Box) => ({
  size: `${(W / w) * 100}% ${(H / h) * 100}%`,
  pos: `${W === w ? 0 : (x / (W - w)) * 100}% ${H === h ? 0 : (y / (H - h)) * 100}%`,
});
const crop = (url: string, sheet: number[], box: Box): CSSProperties => {
  const { size, pos } = place(sheet, box);
  return { backgroundImage: `url("${url}")`, backgroundSize: size, backgroundPosition: pos };
};
// The same piece as a mask (for the glint that runs over the glass only).
const mask = (url: string, sheet: number[], box: Box): CSSProperties => {
  const { size, pos } = place(sheet, box);
  return { WebkitMaskImage: `url("${url}")`, maskImage: `url("${url}")`, WebkitMaskSize: size, maskSize: size, WebkitMaskPosition: pos, maskPosition: pos };
};

const euro = (n: number) => (Number.isInteger(n) ? `€${n}` : `€${n.toFixed(2)}`);

export default function Pith({
  brand = "Pith",
  formula = "rosehip",
  plan: firstPlan = "subscribe",
  price = 40,
  saving = 20,
  autoplay = true,
  imageRosehip = "/design/websites/pith/rosehip.webp",
  imageYuzu = "/design/websites/pith/yuzu.webp",
  imageMatcha = "/design/websites/pith/matcha.webp",
  sound = true,
  onAdd,
}: Props) {
  const start = Math.max(0, FORMULAS.findIndex((f) => f.id === formula));
  const root = useRef<HTMLDivElement>(null);
  const addBtn = useRef<HTMLButtonElement>(null);
  const bagRef = useRef<HTMLAnchorElement>(null);
  const [cur, setCur] = useState(start);
  const [prev, setPrev] = useState(start);
  const [plan, setPlan] = useState<Plan>(firstPlan);
  const [bag, setBag] = useState(0);
  const [added, setAdded] = useState(false);
  const [fly, setFly] = useState<{ n: number; x: number; y: number; dx: number; dy: number } | null>(null);
  const touched = useRef(false);
  const timer = useRef(0);
  const ac = useRef<AudioContext | null>(null);
  const soundRef = useRef(sound);
  soundRef.current = sound;
  const curRef = useRef(cur);
  curRef.current = cur;

  const sheets = [imageRosehip, imageYuzu, imageMatcha];
  const f = FORMULAS[cur];
  const now = plan === "subscribe" ? Math.round(price * (100 - saving)) / 100 : price;

  // Three small sounds: glass (a formula), a click (the plan), a drop (added to the bag).
  const blip = (kind: "glass" | "click" | "drop") => {
    const a = ac.current;
    if (!a || !soundRef.current || document.documentElement.dataset.cdMute === "1") return;
    const at = a.currentTime;
    const note = (f0: number, f1: number, peak: number, len: number, delay = 0, type: OscillatorType = "sine") => {
      const g = a.createGain();
      g.gain.setValueAtTime(0.0001, at + delay);
      g.gain.exponentialRampToValueAtTime(peak, at + delay + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, at + delay + len);
      g.connect(a.destination);
      const o = a.createOscillator();
      o.type = type;
      o.frequency.setValueAtTime(f0, at + delay);
      o.frequency.exponentialRampToValueAtTime(f1, at + delay + len);
      o.connect(g);
      o.start(at + delay);
      o.stop(at + delay + len + 0.01);
    };
    if (kind === "glass") {
      note(2090, 2040, 0.04, 0.06);
      note(3140, 3100, 0.018, 0.045);
    } else if (kind === "click") note(520, 380, 0.045, 0.028, 0, "triangle");
    else {
      note(380, 760, 0.05, 0.06);
      note(1140, 1140, 0.035, 0.05, 0.08);
    }
  };
  const unlock = () => {
    if (!soundRef.current || typeof window === "undefined") return;
    if (!ac.current) {
      const C = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (C) ac.current = new C();
    }
    if (ac.current && ac.current.state === "suspended") void ac.current.resume();
  };

  const show = (n: number, byHand: boolean) => {
    const next = (n + FORMULAS.length) % FORMULAS.length;
    if (byHand) {
      touched.current = true;
      unlock();
    }
    if (next === curRef.current) return;
    setPrev(curRef.current);
    setCur(next);
    if (byHand) blip("glass");
  };

  // The pointer moves the planes apart (eased); left alone, the formulas take turns.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (still) return;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let raf = 0;
    let visible = true;
    let tour = 0;
    const frame = () => {
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      el.style.setProperty("--pt-mx", mx.toFixed(4));
      el.style.setProperty("--pt-my", my.toFixed(4));
      if (visible) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 2 - 1;
      ty = ((e.clientY - r.top) / r.height) * 2 - 1;
    };
    const leave = () => {
      tx = 0;
      ty = 0;
    };
    const run = () => {
      cancelAnimationFrame(raf);
      window.clearInterval(tour);
      el.dataset.live = visible && !document.hidden ? "1" : "0";
      if (!visible || document.hidden) return;
      raf = requestAnimationFrame(frame);
      if (autoplay) tour = window.setInterval(() => !touched.current && show(curRef.current + 1, false), 5200);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      run();
    });
    io.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(tour);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", run);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoplay]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // If the props change later (a control panel, a parent), follow them.
  useEffect(() => {
    show(start, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);
  useEffect(() => setPlan(firstPlan), [firstPlan]);

  const choosePlan = (p: Plan) => {
    touched.current = true;
    unlock();
    if (p === plan) return;
    setPlan(p);
    blip("click");
  };

  // Add to bag: a drop of the serum leaves the button and lands in the bag. The button resets after 1.8 s.
  const add = () => {
    touched.current = true;
    unlock();
    if (added) return;
    const el = root.current;
    const from = addBtn.current?.getBoundingClientRect();
    const to = bagRef.current?.getBoundingClientRect();
    if (el && from && to) {
      const r = el.getBoundingClientRect();
      const x = from.left + from.width / 2 - r.left;
      const y = from.top + from.height / 2 - r.top;
      setFly({ n: (fly?.n ?? 0) + 1, x, y, dx: to.left + to.width - 16 - r.left - x, dy: to.top + to.height / 2 - r.top - y });
    }
    setAdded(true);
    blip("drop");
    onAdd?.(f.id, plan, now);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), 1800);
    window.setTimeout(() => setBag((b) => b + 1), 620);
  };

  const arrows = (e: KeyboardEvent, go: (d: number) => void) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    go(d);
    const group = e.currentTarget;
    requestAnimationFrame(() => group.querySelector<HTMLElement>('[aria-checked="true"]')?.focus());
  };

  const tone = (t: (typeof FORMULAS)[number]["tone"]) => ({ "--pt-a": t.a, "--pt-b": t.b, "--pt-c": t.c, "--pt-glow": t.glow }) as CSSProperties;

  return (
    <div ref={root} className="pt-root" data-live="1" style={{ "--pt-ink": f.tone.ink, "--pt-dot": f.tone.dot, "--pt-glow": f.tone.glow } as CSSProperties} onPointerDown={unlock}>
      <style>{css}</style>
      <div className="pt-stage">
        {/* Far plane: the lit backdrop. The new colour sweeps out from the bottle over the old one. */}
        <div className="pt-ground" style={tone(FORMULAS[prev].tone)} aria-hidden />
        <div key={`g${cur}`} className={cur === prev ? "pt-ground" : "pt-ground pt-sweep"} style={tone(f.tone)} aria-hidden />
        <div className="pt-beam" aria-hidden />
        <div className="pt-floor" aria-hidden />
        <div className="pt-cast" aria-hidden />

        {/* The ingredients, ten places on three planes. All three formulas are mounted; only the chosen one is in. */}
        {FORMULAS.map((x, n) =>
          x.cast.map((piece, s) => (
            <div key={`${x.id}${s}`} className={`pt-piece pt-s${s}${n === cur ? " pt-in" : ""}`} aria-hidden>
              <div className="pt-move">
                <div className="pt-cut" style={{ ...crop(sheets[n], x.sheet, x.pieces[piece]), aspectRatio: `${x.pieces[piece][2]} / ${x.pieces[piece][3]}` }} />
              </div>
            </div>
          )),
        )}

        <i className="pt-sh pt-s2" aria-hidden />
        <i className="pt-sh pt-s3" aria-hidden />

        {/* The bottle. Three sheets, cross-faded; the label is real text. */}
        <div className="pt-hero">
          <div className="pt-shadow" aria-hidden />
          <div className="pt-bottle">
            {FORMULAS.map((x, n) => (
              <div key={x.id} className={n === cur ? "pt-glass pt-in" : "pt-glass"} style={crop(sheets[n], x.sheet, x.bottle)} aria-hidden={n !== cur}>
                <i className="pt-glint" style={mask(sheets[n], x.sheet, x.bottle)} aria-hidden />
                <div className="pt-label" style={{ left: `${x.label[0] * 100}%`, top: `${x.label[1] * 100}%`, width: `${x.label[2] * 100}%`, height: `${x.label[3] * 100}%` }}>
                  <b>{brand}</b>
                  <span>{x.name}</span>
                  <i />
                  <em>{x.kind}</em>
                  <em>{x.when} · 30 ml</em>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-grain" aria-hidden />

        <header className="pt-nav">
          <a className="pt-brand" href="#" aria-label={brand}>
            {brand}
          </a>
          <nav className="pt-links" aria-label="Main">
            <a href="#">Serums</a>
            <a href="#">Routine</a>
            <a href="#">Ingredients</a>
            <a href="#">Reviews</a>
          </nav>
          <a ref={bagRef} className="pt-bag" href="#" aria-label={`Bag, ${bag} ${bag === 1 ? "item" : "items"}`}>
            Bag
            <span key={bag} className={bag ? "pt-count pt-pop" : "pt-count"}>
              {bag}
            </span>
          </a>
        </header>

        {/* The headline, split by the bottle. */}
        <h1 className="pt-h" key={`h${cur}`} aria-label={`${f.head[0]} ${f.head[1]}`}>
          <span className="pt-hl" aria-hidden>
            {f.head[0]}
          </span>
          <span className="pt-hr" aria-hidden>
            {f.head[1]}
          </span>
        </h1>
        <div className="pt-left" key={`l${cur}`}>
          <p className="pt-eyebrow">
            Serum {f.no} <span>of 03</span>
          </p>
          <p className="pt-sub">{f.sub}</p>
        </div>
        <div className="pt-right" key={`r${cur}`}>
          <ul className="pt-facts">
            {f.facts.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="pt-stars">
            <svg viewBox="0 0 76 14" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} transform={`translate(${i * 15.5} 0)`} d="M7 .8l1.9 4 4.3.5-3.2 3 .9 4.3L7 10.4l-3.9 2.2.9-4.3-3.2-3 4.3-.5z" />
              ))}
            </svg>
            <b>{f.rating}</b> from {f.reviews} reviews
          </p>
        </div>

        {/* The buy bar. */}
        <div className="pt-dock">
          <div className="pt-pick" role="radiogroup" aria-label="Formula" onKeyDown={(e) => arrows(e, (d) => show(curRef.current + d, true))}>
            <i className="pt-thumb" style={{ transform: `translateX(${cur * 100}%)` }} aria-hidden />
            {FORMULAS.map((x, n) => (
              <button key={x.id} type="button" role="radio" aria-checked={n === cur} tabIndex={n === cur ? 0 : -1} className="pt-opt" onClick={() => show(n, true)}>
                <i style={{ background: x.tone.dot }} aria-hidden />
                {x.name}
              </button>
            ))}
          </div>
          <div className="pt-plan" role="radiogroup" aria-label="How to buy" onKeyDown={(e) => arrows(e, () => choosePlan(plan === "subscribe" ? "once" : "subscribe"))}>
            <i className="pt-thumb" style={{ transform: `translateX(${plan === "subscribe" ? 0 : 100}%)` }} aria-hidden />
            <button type="button" role="radio" aria-checked={plan === "subscribe"} tabIndex={plan === "subscribe" ? 0 : -1} className="pt-opt" onClick={() => choosePlan("subscribe")}>
              Subscribe <em>−{saving}%</em>
            </button>
            <button type="button" role="radio" aria-checked={plan === "once"} tabIndex={plan === "once" ? 0 : -1} className="pt-opt" onClick={() => choosePlan("once")}>
              One time
            </button>
          </div>
          <p className="pt-price" aria-live="polite">
            <b key={now}>{euro(now)}</b>
            <span key={plan}>{plan === "subscribe" ? <>every 8 weeks · <s>{euro(price)}</s></> : "one bottle · no plan"}</span>
          </p>
          <button ref={addBtn} type="button" className={added ? "pt-add pt-added" : "pt-add"} onClick={add}>
            <span>Add to bag</span>
            <span aria-hidden={!added}>
              <svg viewBox="0 0 14 14" aria-hidden>
                <path d="M2.5 7.4l3 3 6-6.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              In your bag
            </span>
          </button>
        </div>
        <p className="pt-small">Free delivery in the EU over €40 · skip, swap formula or cancel in two taps</p>

        {fly && (
          <i key={`f${fly.n}`} className="pt-fly" style={{ left: fly.x, top: fly.y, "--pt-dx": `${fly.dx}px`, "--pt-dy": `${fly.dy}px` } as CSSProperties} aria-hidden>
            <i />
          </i>
        )}
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,300..800&display=swap');

.pt-root {
  --pt-mx: 0; --pt-my: 0; --pt-ink: #470a1c; --pt-dot: #ef4a5f; --pt-glow: #ff2f55;
  container-type: inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: #ffa3b0; color: var(--pt-ink);
  font-family: "Bricolage Grotesque", ui-sans-serif, system-ui, "Segoe UI", Roboto, sans-serif;
  font-variation-settings: "opsz" 14;
  -webkit-font-smoothing: antialiased; touch-action: pan-y;
  transition: color .6s;
}
/* The layout numbers live on the stage so the container queries can change them: where the bottle hangs and how tall it is. */
.pt-stage { position: absolute; inset: 0; --pt-by: 13.5%; --pt-bh: 66%; --pt-gap: 12.6cqi; }
.pt-stage p, .pt-stage h1, .pt-stage ul { margin: 0; padding: 0; }

/* Far plane: a backdrop lit from the top left, falling off to the bottom right. */
.pt-ground {
  position: absolute; inset: -4%;
  background:
    radial-gradient(52cqi 44cqi at 50% 50%, rgba(255,255,255,.5), transparent 68%),
    radial-gradient(80cqi 62cqi at 24% 10%, var(--pt-a), transparent 72%),
    linear-gradient(158deg, var(--pt-b) 22%, var(--pt-c) 96%);
  transform: translate(calc(var(--pt-mx) * -10px), calc(var(--pt-my) * -6px));
}
.pt-sweep { animation: pt-sweep 1.05s cubic-bezier(.6,0,.2,1) both; }
@keyframes pt-sweep { from { clip-path: circle(0% at 50% 48%); } to { clip-path: circle(80% at 50% 48%); } }
.pt-beam {
  position: absolute; left: -6%; top: -34%; width: 62%; height: 160%; pointer-events: none;
  background: linear-gradient(90deg, transparent 8%, rgba(255,255,255,.3) 34%, rgba(255,255,255,.34) 44%, rgba(255,255,255,.07) 60%, rgba(255,255,255,.16) 66%, transparent 86%);
  transform: rotate(27deg) translateX(calc(var(--pt-mx) * -18px)); filter: blur(18px);
}
.pt-floor {
  position: absolute; left: -6%; right: -6%; bottom: -2%; height: 27%; pointer-events: none; mix-blend-mode: multiply; color: var(--pt-ink);
  background: linear-gradient(180deg, transparent, currentColor 180%);
  -webkit-mask: linear-gradient(180deg, transparent, #000 34%); mask: linear-gradient(180deg, transparent, #000 34%);
  opacity: .42; transition: color .6s;
}
/* The light the serum throws on the floor. */
.pt-cast {
  position: absolute; left: 50%; top: calc(var(--pt-by) + var(--pt-bh) + 1.5%); width: 46cqi; height: 16%; pointer-events: none;
  transform: translate(calc(-50% + var(--pt-mx) * 10px), -30%); mix-blend-mode: soft-light;
  background: radial-gradient(50% 50% at 50% 50%, var(--pt-glow), transparent 70%);
  opacity: .7; transition: background .6s;
}

/* Ten places for ingredients. --x/--y centre, --w width, --r tilt, --d how far it moves under the pointer,
   --f how soft (depth of field), --ox/--oy where it flies off to, --t its drift. */
.pt-piece {
  position: absolute; left: var(--x); top: var(--y); width: var(--w); z-index: var(--z, 1); pointer-events: none;
  transform: translate(calc(-50% + var(--pt-mx) * var(--d)), calc(-50% + var(--pt-my) * var(--d) * .6));
}
.pt-move {
  opacity: 0; visibility: hidden; filter: blur(16px);
  transform: translate(var(--ox), var(--oy)) scale(.5) rotate(calc(var(--r) + 50deg));
  transition: transform .55s cubic-bezier(.6,0,.9,.4), opacity .35s .12s, filter .4s, visibility 0s .55s;
}
.pt-in > .pt-move {
  opacity: var(--o, 1); visibility: visible; filter: blur(var(--f, 0px));
  transform: rotate(var(--r));
  transition: transform 1s cubic-bezier(.2,1.25,.35,1) var(--wait, 0s), opacity .45s var(--wait, 0s), filter .9s var(--wait, 0s), visibility 0s;
}
.pt-cut { width: 100%; background-repeat: no-repeat; animation: pt-drift var(--t, 7s) ease-in-out var(--lag, 0s) infinite alternate; }
.pt-root[data-live="0"] .pt-cut, .pt-root[data-live="0"] .pt-bottle, .pt-root[data-live="0"] .pt-shadow { animation-play-state: paused; }
@keyframes pt-drift { from { transform: translateY(-5%) rotate(-3deg); } to { transform: translateY(6%) rotate(3.5deg); } }
.pt-s0 { --x: 10.5%; --y: 22.5%; --w: 14cqi; --r: -8deg; --d: 22px; --ox: -24cqi; --oy: -14cqi; --t: 7.4s; --wait: .08s; }
.pt-s1 { --x: 89%; --y: 19.5%; --w: 13.5cqi; --r: 12deg; --d: 26px; --ox: 24cqi; --oy: -16cqi; --t: 8.2s; --lag: -3s; --wait: .14s; }
.pt-s2 { --x: 9.5%; --y: 67%; --w: 10.5cqi; --r: 14deg; --d: 30px; --ox: -26cqi; --oy: 12cqi; --t: 6.6s; --lag: -2s; --wait: .2s; --z: 3; }
.pt-s3 { --x: 90.5%; --y: 64%; --w: 11.5cqi; --r: -6deg; --d: 32px; --ox: 26cqi; --oy: 12cqi; --t: 7.8s; --lag: -5s; --wait: .26s; --z: 3; }
.pt-s4 { --x: 33%; --y: 13.5%; --w: 6.2cqi; --r: 18deg; --d: 12px; --f: 1.5px; --ox: -8cqi; --oy: -22cqi; --t: 9s; --lag: -1s; --wait: .18s; }
.pt-s5 { --x: 61.5%; --y: 73.5%; --w: 2.5cqi; --r: 8deg; --d: 38px; --ox: 6cqi; --oy: 22cqi; --t: 5.6s; --lag: -4s; --wait: .32s; --z: 3; }
/* far: small, soft, pale */
.pt-s6 { --x: 27%; --y: 71%; --w: 4.6cqi; --r: -24deg; --d: -8px; --f: 5px; --o: .8; --ox: -12cqi; --oy: 16cqi; --t: 10s; --lag: -6s; --wait: .1s; --z: 0; }
.pt-s7 { --x: 69%; --y: 14%; --w: 4.4cqi; --r: 30deg; --d: -10px; --f: 6px; --o: .8; --ox: 12cqi; --oy: -18cqi; --t: 11s; --lag: -2s; --wait: .16s; --z: 0; }
/* near: against the lens */
.pt-s8 { --x: 1%; --y: 100%; --w: 27cqi; --r: 28deg; --d: 74px; --f: 13px; --ox: -30cqi; --oy: 26cqi; --t: 8.6s; --lag: -3s; --wait: .22s; --z: 5; }
.pt-s9 { --x: 103.5%; --y: 43%; --w: 21cqi; --r: -150deg; --d: 64px; --f: 11px; --ox: 30cqi; --oy: -24cqi; --t: 9.4s; --lag: -7s; --wait: .3s; --z: 5; }

/* Soft shadows on the floor under the pieces that hang lowest. */
.pt-sh {
  position: absolute; left: var(--x); top: 84.5%; width: calc(var(--w) * .8); height: 1.5cqi; border-radius: 50%; pointer-events: none; color: var(--pt-ink);
  background: radial-gradient(50% 50% at 50% 50%, currentColor, transparent 70%); opacity: .2; filter: blur(5px);
  transform: translateX(calc(-50% + var(--pt-mx) * var(--d) * .5)); transition: color .6s;
}

/* The bottle. */
.pt-hero {
  position: absolute; left: 50%; top: var(--pt-by); height: var(--pt-bh); aspect-ratio: 349 / 994; z-index: 2;
  transform: translate(calc(-50% + var(--pt-mx) * 9px), calc(var(--pt-my) * 6px));
}
.pt-bottle { position: absolute; inset: 0; transform: rotate(calc(var(--pt-mx) * 2.4deg)); animation: pt-hover 6.4s ease-in-out infinite alternate; }
@keyframes pt-hover { from { translate: 0 -1.4%; } to { translate: 0 1.4%; } }
.pt-shadow {
  position: absolute; left: -45%; right: -45%; top: 101.5%; height: 9%; border-radius: 50%; color: var(--pt-ink);
  background: radial-gradient(50% 50% at 50% 50%, currentColor, transparent 70%); opacity: .34; filter: blur(6px);
  animation: pt-shade 6.4s ease-in-out infinite alternate; transition: color .6s;
}
@keyframes pt-shade { from { transform: scale(.86); opacity: .26; } to { transform: scale(1); opacity: .4; } }
.pt-glass {
  position: absolute; inset: 0; background-repeat: no-repeat; opacity: 0; visibility: hidden;
  filter: drop-shadow(0 2.2cqi 2.4cqi rgba(40,10,10,.2));
  transition: opacity .5s, visibility 0s .5s;
}
.pt-glass.pt-in { opacity: 1; visibility: visible; transition: opacity .5s, visibility 0s; animation: pt-land .9s cubic-bezier(.25,1.4,.4,1) both; }
@keyframes pt-land { 0% { transform: translateY(0) rotate(0); } 28% { transform: translateY(-3.4%) rotate(-3.2deg) scale(1.03); } 100% { transform: none; } }
.pt-glint {
  position: absolute; inset: 0; pointer-events: none; -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat; mix-blend-mode: screen;
  background: linear-gradient(105deg, transparent 38%, rgba(255,255,255,.85) 50%, transparent 62%) -160% 0 / 260% 100% no-repeat;
}
.pt-in > .pt-glint { animation: pt-glint 1.15s .12s cubic-bezier(.4,0,.2,1) both; }
@keyframes pt-glint { to { background-position: 260% 0; } }
.pt-label {
  position: absolute; container-type: size; display: flex; flex-direction: column; align-items: flex-start; justify-content: flex-start;
  padding: 9% 9% 0; box-sizing: border-box; color: #1f1b1a; mix-blend-mode: multiply; line-height: 1;
}
.pt-label b { font-size: 21cqw; font-weight: 700; font-stretch: 84%; letter-spacing: -.045em; }
.pt-label span { margin-top: 5cqw; font-size: 10.4cqw; font-weight: 500; letter-spacing: -.01em; }
.pt-label i { display: block; width: 100%; height: 1px; margin: 26cqw 0 6cqw; background: currentColor; opacity: .5; }
.pt-label em { font-style: normal; font-size: 6.6cqw; font-weight: 500; letter-spacing: .02em; line-height: 1.45; opacity: .8; }

.pt-grain {
  position: absolute; inset: 0; z-index: 6; pointer-events: none; opacity: .22; mix-blend-mode: multiply;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.6'/%3E%3C/svg%3E");
}

.pt-nav { position: absolute; inset: 24px 44px auto; z-index: 8; display: flex; align-items: center; justify-content: space-between; }
.pt-brand { color: inherit; text-decoration: none; font-size: 30px; font-weight: 700; font-stretch: 84%; letter-spacing: -.05em; line-height: 1; font-variation-settings: "opsz" 40; }
.pt-links { position: absolute; left: 50%; transform: translateX(-50%); display: flex; gap: 30px; font-size: 14.5px; font-weight: 500; }
.pt-links a, .pt-bag { color: inherit; text-decoration: none; }
.pt-links a { opacity: .78; transition: opacity .2s; }
.pt-links a:hover { opacity: 1; }
.pt-bag { display: inline-flex; align-items: center; gap: 8px; font-size: 14.5px; font-weight: 600; }
.pt-count {
  display: grid; place-items: center; min-width: 24px; height: 24px; padding: 0 7px; box-sizing: border-box; border-radius: 999px;
  background: var(--pt-ink); color: #fff; font-size: 12px; font-weight: 600; font-variant-numeric: tabular-nums; transition: background .6s;
}
.pt-pop { animation: pt-pop .5s cubic-bezier(.3,1.7,.5,1); }
@keyframes pt-pop { 0% { transform: scale(.5); } 100% { transform: none; } }
.pt-root a:focus-visible, .pt-root button:focus-visible { outline: 2px solid var(--pt-ink); outline-offset: 3px; border-radius: 999px; }

/* The headline, one sentence either side of the bottle. */
.pt-h { position: absolute; inset: 0; z-index: 4; pointer-events: none; font-weight: 600; font-stretch: 94%; font-size: clamp(44px, 5.5cqi, 88px); line-height: 1; letter-spacing: -.028em; font-variation-settings: "opsz" 60; }
.pt-hl, .pt-hr { position: absolute; top: 29.5%; white-space: nowrap; animation: pt-rise .8s cubic-bezier(.2,.9,.3,1) both; }
.pt-hl { right: calc(50% + var(--pt-gap)); }
.pt-hr { left: calc(50% + var(--pt-gap)); animation-delay: .08s; }
@keyframes pt-rise { from { opacity: 0; transform: translateY(.35em); filter: blur(8px); } }
.pt-left, .pt-right { position: absolute; top: calc(29.5% + 7.6cqi); z-index: 4; width: min(24cqi, 330px); animation: pt-rise .8s .16s cubic-bezier(.2,.9,.3,1) both; }
.pt-left { right: calc(50% + var(--pt-gap)); text-align: right; }
.pt-right { left: calc(50% + var(--pt-gap)); }
.pt-eyebrow { font-size: 12.5px; font-weight: 600; letter-spacing: .09em; text-transform: uppercase; }
.pt-eyebrow span { opacity: .55; }
.pt-stage .pt-sub { margin-top: 12px; font-size: 16px; line-height: 1.45; font-weight: 450; text-wrap: pretty; }
.pt-facts { list-style: none; font-size: 15px; font-weight: 500; line-height: 1.3; }
.pt-facts li { padding: 9px 0; border-top: 1px solid color-mix(in srgb, var(--pt-ink) 24%, transparent); }
.pt-facts li:last-child { border-bottom: 1px solid color-mix(in srgb, var(--pt-ink) 24%, transparent); }
.pt-stage .pt-stars { margin-top: 14px; display: flex; align-items: center; gap: 7px; font-size: 13.5px; font-weight: 500; }
.pt-stars svg { width: 76px; height: 14px; fill: currentColor; flex: none; }
.pt-stars b { font-weight: 700; }

/* The buy bar. */
.pt-dock {
  position: absolute; left: 0; right: 0; bottom: 52px; z-index: 8; width: max-content; max-width: calc(100cqi - 24px); margin: 0 auto;
  display: flex; align-items: center; gap: 8px; padding: 8px; border-radius: 999px; white-space: nowrap;
  background: rgba(255,255,255,.9); color: #1d1a19;
  box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 0 0 1px rgba(0,0,0,.05), 0 18px 50px -14px color-mix(in srgb, var(--pt-ink) 55%, transparent), 0 3px 10px -4px rgba(0,0,0,.18);
  -webkit-backdrop-filter: blur(14px) saturate(1.4); backdrop-filter: blur(14px) saturate(1.4);
}
.pt-pick, .pt-plan { position: relative; flex: none; display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; height: 48px; padding: 4px; box-sizing: border-box; border-radius: 999px; background: #f0eeee; }
.pt-thumb {
  position: absolute; left: 4px; top: 4px; bottom: 4px; border-radius: 999px; background: #fff;
  box-shadow: 0 1px 2px rgba(0,0,0,.12), 0 4px 12px -3px rgba(0,0,0,.16);
  transition: transform .55s cubic-bezier(.3,1.35,.45,1);
}
.pt-pick .pt-thumb { width: calc((100% - 8px) / 3); }
.pt-plan .pt-thumb { width: calc((100% - 8px) / 2); }
.pt-opt {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 100%; padding: 0 16px; border: 0; background: none; border-radius: 999px; cursor: pointer;
  font: inherit; font-size: 14px; font-weight: 550; letter-spacing: -.005em; color: #6f6866; transition: color .25s;
}
.pt-opt[aria-checked="true"] { color: #1d1a19; }
.pt-opt i { width: 11px; height: 11px; border-radius: 50%; box-shadow: 0 0 0 1px rgba(0,0,0,.08) inset; transition: transform .4s cubic-bezier(.3,1.5,.5,1); }
.pt-opt[aria-checked="true"] i { transform: scale(1.25); }
.pt-opt em { font-style: normal; font-size: 11.5px; font-weight: 700; padding: 2px 6px 3px; border-radius: 999px; background: var(--pt-dot); color: #fff; transition: background .6s; }
.pt-opt:active { transform: scale(.96); }
.pt-price { display: flex; flex-direction: column; justify-content: center; min-width: 148px; padding: 0 10px 0 14px; line-height: 1.1; overflow: hidden; }
.pt-price b { font-size: 22px; font-weight: 700; letter-spacing: -.03em; font-variant-numeric: tabular-nums; animation: pt-roll .45s cubic-bezier(.3,1.3,.5,1) both; }
.pt-price span { margin-top: 3px; font-size: 12px; font-weight: 500; color: #6f6866; animation: pt-roll .45s .04s cubic-bezier(.3,1.3,.5,1) both; }
@keyframes pt-roll { from { opacity: 0; transform: translateY(70%); } }
.pt-add {
  position: relative; height: 48px; min-width: 150px; padding: 0 24px; border: 0; border-radius: 999px; cursor: pointer; overflow: hidden;
  font: inherit; font-size: 15px; font-weight: 650; letter-spacing: -.01em; color: #fff; background: var(--pt-ink);
  transition: transform .25s cubic-bezier(.3,1.4,.5,1), background .6s;
}
.pt-add:hover { transform: scale(1.03); }
.pt-add:active { transform: scale(.96); }
.pt-add span { display: flex; align-items: center; justify-content: center; gap: 7px; transition: transform .45s cubic-bezier(.3,1.3,.5,1), opacity .25s; }
.pt-add span + span { position: absolute; inset: 0; transform: translateY(100%); opacity: 0; }
.pt-add svg { width: 14px; height: 14px; }
.pt-added span { transform: translateY(-100%); opacity: 0; }
.pt-added span + span { transform: none; opacity: 1; }
.pt-stage .pt-small { position: absolute; left: 0; right: 0; bottom: 22px; z-index: 8; text-align: center; font-size: 12.5px; font-weight: 500; opacity: .72; }

/* The drop that flies to the bag: across steadily, up fast then slowing, so it travels on an arc. */
.pt-fly { position: absolute; z-index: 9; width: 0; height: 0; pointer-events: none; animation: pt-fx .62s cubic-bezier(.4,0,.6,1) both; }
.pt-fly i { position: absolute; left: -8px; top: -8px; width: 16px; height: 16px; border-radius: 60% 60% 60% 0; rotate: 135deg; background: var(--pt-dot); box-shadow: 0 0 0 2px #fff, 0 6px 14px rgba(0,0,0,.2); animation: pt-fy .62s cubic-bezier(.1,.7,.3,1) both; }
@keyframes pt-fx { to { transform: translateX(var(--pt-dx)); } }
@keyframes pt-fy { 0% { translate: 0 0; scale: .4; } 20% { scale: 1.1; } 85% { opacity: 1; } 100% { translate: 0 var(--pt-dy); scale: .5; opacity: 0; } }

@container (max-width: 1180px) {
  .pt-stage { --pt-gap: 11.5cqi; --pt-bh: 60%; --pt-by: 15%; }
  .pt-links { display: none; }
  .pt-left, .pt-right { width: 26cqi; }
  .pt-stage .pt-sub { font-size: 14.5px; }
  .pt-facts { font-size: 13.5px; }
  .pt-opt { padding: 0 12px; font-size: 13px; }
  .pt-price { min-width: 128px; }
  .pt-add { min-width: 130px; padding: 0 18px; }
}
@container (max-width: 900px) {
  .pt-stage { --pt-bh: 50%; --pt-by: 13%; --pt-gap: 13cqi; }
  .pt-hl, .pt-hr { top: 24%; }
  .pt-sh { display: none; }
  .pt-left, .pt-right { display: none; }
  .pt-h { font-size: 6.4cqi; }
  .pt-dock { flex-wrap: wrap; justify-content: center; border-radius: 28px; width: min(92cqi, 560px); box-sizing: border-box; }
  .pt-pick { flex: 1 1 100%; }
  .pt-plan { flex: 1 1 100%; }
  .pt-price { flex: 1; }
}

/* Phone: the sentence stacks above the bottle, the buy bar is a sheet. */
@container (max-width: 640px) {
  .pt-stage { --pt-by: 22.5%; --pt-bh: 42%; }
  .pt-nav { inset: 18px 20px auto; }
  .pt-brand { font-size: 26px; }
  .pt-h { font-size: 11.6cqi; }
  .pt-hl, .pt-hr { left: 0; right: 0; text-align: center; top: 68px; }
  .pt-hr { top: calc(68px + 11.4cqi); }
  .pt-dock { bottom: 16px; width: calc(100cqi - 24px); max-width: none; gap: 6px; padding: 8px; border-radius: 30px; }
  .pt-pick, .pt-plan { height: 44px; }
  .pt-opt { padding: 0 6px; font-size: 13px; gap: 6px; }
  .pt-price { padding-left: 12px; }
  .pt-add { height: 50px; min-width: 150px; }
  .pt-stage .pt-small, .pt-facts, .pt-left { display: none; }
  .pt-right { display: block; left: 0; right: 0; top: auto; bottom: 200px; width: auto; }
  .pt-stage .pt-stars { margin: 0; justify-content: center; font-size: 13px; }
  .pt-s0 { --x: 9%; --y: 30%; --w: 27cqi; }
  .pt-s1 { --x: 91%; --y: 33%; --w: 25cqi; }
  .pt-s2 { --x: 13%; --y: 58%; --w: 20cqi; }
  .pt-s3 { --x: 88%; --y: 57%; --w: 21cqi; }
  .pt-s4 { --x: 26%; --y: 44%; --w: 11cqi; --f: 2.5px; }
  .pt-s5 { --x: 70%; --y: 46%; --w: 5cqi; }
  .pt-s6 { --x: 76%; --y: 24%; --w: 9cqi; }
  .pt-s7 { --x: 30%; --y: 66%; --w: 8cqi; }
  .pt-s8 { --x: -4%; --y: 72%; --w: 44cqi; --f: 9px; }
  .pt-s9 { --x: 104%; --y: 16%; --w: 40cqi; --f: 9px; }
  .pt-cast { width: 80cqi; }
}
@media (prefers-reduced-motion: reduce) {
  .pt-cut, .pt-bottle, .pt-shadow, .pt-sweep, .pt-glass.pt-in, .pt-in > .pt-glint, .pt-hl, .pt-hr, .pt-left, .pt-right, .pt-price b, .pt-price span, .pt-pop { animation: none; }
  .pt-move, .pt-in > .pt-move, .pt-thumb, .pt-add span { transition: none; }
  .pt-fly { display: none; }
}
`;
