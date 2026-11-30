"use client";
// Construct Design · add-to-cart. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=add-to-cart

/**
 * ADD TO CART
 *
 * A product, not a product card: one studio photograph of a bottle standing
 * on the page, its name, four colours and a button. Pick a colour and the
 * new coat rises up the bottle like a dip. Press Add to bag and the bottle
 * itself is picked up and thrown: it lifts, arcs over to the bag in the
 * corner, tumbling and shrinking, and drops in from above. The bag takes the
 * weight (a squash and a spring), its count rolls up, and a fresh bottle
 * lands on the page with a little squash of its own. Press fast and several
 * are in the air at once; each one counts when it lands.
 *
 * The photograph is ONE neutral shot (a white bottle, cut out). The colours
 * are laid on in CSS: a flat layer of the exact swatch colour, masked to the
 * bottle's outline, with the photograph multiplied over it for the shading
 * and screened once more for the highlight. So a swatch's hex is the colour
 * you see, and a new colour costs no new picture. If you have a photograph
 * per colour instead, give each colour its own `image` and nothing is tinted.
 *
 * Left alone it plays by itself: it picks the next colour and drops one in the bag.
 * It stops the moment a pointer or the keyboard arrives.
 *
 * One file, React only. Paste it anywhere in a React 18+ project.
 *
 *   <AddToCart name="Trail Bottle" price={38} onAdd={(colour) => cart.add(sku, colour)} />
 *
 * Props
 *   name      product name                                  "Trail Bottle"
 *   detail    one line under it                             "750 ml · cold for 24 hours"
 *   price     price                                         38
 *   currency  prefix for money                              "€"
 *   image     the neutral cut-out photograph (transparent   "/design/components/add-to-cart/bottle.webp"
 *             background, a white or pale product)
 *   tintTop   how far down the photograph the colour starts,  0.207
 *             0 to 1: above it (the cap) nothing is tinted
 *   colours   { name, hex, image? }[]                       Glacier, Moss, Sun, Graphite
 *   brand     the shop name in the corner                   "Field & Co."
 *   count     items already in the bag                      0
 *   sound     a pop on press and a soft thud on landing     true
 *   onAdd     called with the colour name when it's added
 *
 * Keyboard: ←/→ between colours, Enter or Space on Add to bag. Reduced
 * motion: nothing flies or dips; the colour changes and the count goes up.
 *
 * It has no surface of its own. On a page that isn't #f1f1f1, set
 * --atc-ground on .atc to the page colour (and --atc-ink / --atc-mute for a dark one).
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent as ReactKeyboardEvent } from "react";

type Colour = { name: string; hex: string; image?: string };

type Props = {
  name?: string;
  detail?: string;
  price?: number;
  currency?: string;
  image?: string;
  tintTop?: number;
  colours?: Colour[];
  brand?: string;
  count?: number;
  sound?: boolean;
  onAdd?: (colour: string) => void;
};

const DEFAULT_COLOURS: Colour[] = [
  { name: "Glacier", hex: "#8fb6d6" },
  { name: "Moss", hex: "#647f4f" },
  { name: "Sun", hex: "#f2c53d" },
  { name: "Graphite", hex: "#33363b" },
];

type Flight = { id: number; colour: Colour };

export default function AddToCart({
  name = "Trail Bottle",
  detail = "750 ml · cold for 24 hours",
  price = 38,
  currency = "€",
  image = "/design/components/add-to-cart/bottle.webp",
  tintTop = 0.207,
  colours = DEFAULT_COLOURS,
  brand = "Field & Co.",
  count: initialCount = 0,
  sound = true,
  onAdd,
}: Props) {
  const reduced = useReducedMotion();
  const sing = useSound(sound);
  const quiet = useRef(false); // true while the idle loop plays: it makes no sound
  const play = useCallback(
    (...a: Parameters<typeof sing>) => {
      if (!quiet.current) sing(...a);
    },
    [sing],
  );
  // which colour, the one before it (the dip rises over it), and how many dips so far
  const [pick, setPick] = useState({ now: 0, was: 0, n: 0 });
  const [count, setCount] = useState(initialCount);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [added, setAdded] = useState(false);
  const [gulp, setGulp] = useState(0);
  const [spawn, setSpawn] = useState(0);
  const [announce, setAnnounce] = useState("");
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLSpanElement>(null);
  const bag = useRef<HTMLButtonElement>(null);
  const nextId = useRef(1);
  const addedTimer = useRef(0);
  useEffect(() => () => clearTimeout(addedTimer.current), []);
  useEffect(() => setCount(initialCount), [initialCount]);

  const colour = colours[pick.now] ?? colours[0] ?? DEFAULT_COLOURS[0];
  const before = colours[pick.was] ?? colour;

  const land = useCallback(
    (id: number) => {
      setFlights((f) => f.filter((x) => x.id !== id));
      setCount((c) => c + 1);
      setGulp((g) => g + 1);
      play(170, { to: 85, dur: 0.06, type: "sine", gain: 0.06 });
      play(2400, { dur: 0.015, type: "triangle", gain: 0.01, delay: 0.01 });
    },
    [play],
  );

  const add = () => {
    onAdd?.(colour.name);
    play(520, { to: 820, dur: 0.04, type: "triangle", gain: 0.04 });
    setAnnounce(`${name}, ${colour.name}, added to bag`);
    setAdded(true);
    clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => setAdded(false), 1400);
    if (reduced) {
      setCount((c) => c + 1);
      return;
    }
    setFlights((f) => [...f, { id: nextId.current++, colour }]);
    setSpawn((s) => s + 1); // the one on the page has left: a fresh one drops in
  };

  // Each flyer flies itself. It starts exactly on the bottle on the page (same
  // size, same place, measured in the block's own pixels so it works inside a
  // scaled container): a beat of lift, then a thrown arc whose top is above
  // the bag, so it falls in rather than sliding across.
  const launch = (el: HTMLSpanElement | null, f: Flight) => {
    if (!el || el.dataset.flying || !root.current || !hero.current || !bag.current) return;
    el.dataset.flying = "1";
    const c = root.current.getBoundingClientRect();
    const k = root.current.offsetWidth ? c.width / root.current.offsetWidth : 1;
    const p = hero.current.getBoundingClientRect();
    const b = bag.current.getBoundingClientRect();
    const x0 = (p.left + p.width / 2 - c.left) / k;
    const y0 = (p.top + p.height / 2 - c.top) / k;
    const x1 = (b.left + b.width / 2 - c.left) / k;
    const y1 = (b.top + b.height / 2 - c.top) / k + 3;
    const lift = 14;
    const cx = x0 + (x1 - x0) * 0.46;
    const cy = Math.min(y0, y1) - 58;
    const end = 24 / (p.height / k); // it arrives about the size of the bag
    const at = (x: number, y: number, r: number, sx: number, sy = sx) =>
      `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, -50%) rotate(${r.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
    const frames: Keyframe[] = [
      { transform: at(x0, y0, 0, 1), opacity: 1, offset: 0, easing: "cubic-bezier(.3, 1.5, .5, 1)" },
      { transform: at(x0, y0 - lift, -5, 1.04), opacity: 1, offset: 0.16 },
    ];
    const N = 22;
    for (let i = 1; i <= N; i++) {
      const u = i / N;
      const t = u * u * (1.35 - 0.35 * u); // slow off the hand, fastest as it falls in
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) * (1 - t) * (y0 - lift) + 2 * (1 - t) * t * cy + t * t * y1;
      const s = 1.04 + (end - 1.04) * Math.pow(t, 0.62); // it shrinks early, so the top of the arc stays inside the block
      const squash = u > 0.94 ? 0.72 : 1; // flattened as it hits the bottom of the bag
      frames.push({ transform: at(x, y, -5 + t * 74, s, s * squash), opacity: i === N ? 0 : 1, offset: 0.16 + 0.84 * u });
    }
    const anim = el.animate(frames, { duration: 820, easing: "linear", fill: "forwards" });
    anim.onfinish = () => land(f.id);
    anim.oncancel = () => land(f.id);
  };

  const pickColour = (j: number) => {
    if (j === pick.now) return;
    setPick((p) => ({ now: j, was: p.now, n: p.n + 1 }));
    play(900 + j * 140, { dur: 0.025, type: "sine", gain: 0.03 });
  };
  const onSwatchKey = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    let j = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (pick.now + 1) % colours.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (pick.now - 1 + colours.length) % colours.length;
    if (j < 0) return;
    e.preventDefault();
    pickColour(j);
    (e.currentTarget.querySelectorAll("button")[j] as HTMLButtonElement | undefined)?.focus();
  };

  // Nobody touching it: pick the next colour, then drop one in the bag.
  useIdle(
    root,
    (t) => {
      const k = t % 3;
      if (k === 0) pickColour((pick.now + 1) % colours.length);
      else if (k === 1) add();
    },
    1250,
    quiet,
  );

  return (
    <>
      <style>{css}</style>
      <div ref={root} className="atc" style={{ "--atc-c": colour.hex } as CSSProperties}>
        {/* the product, standing on the page */}
        <div className="atc-stage" aria-hidden>
          <span key={`f${spawn}`} className="atc-floor" data-spawn={spawn > 0} />
          <span ref={hero} className="atc-hero">
            <span key={spawn} className="atc-drop" data-spawn={spawn > 0}>
              <span key={pick.n} className="atc-nudge" data-nudge={pick.n > 0}>
                <Bottle image={image} colour={colour} before={before} dip={pick.n} tintTop={tintTop} />
              </span>
            </span>
          </span>
        </div>

        <div className="atc-side">
          <div className="atc-top">
            <span className="atc-brand">{brand}</span>
            <button ref={bag} type="button" className="atc-bag" aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}>
              <span key={gulp} className="atc-bag-ico" data-gulp={gulp > 0}>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden>
                  <path d="M4.4 7.4h13.2l-1 10a1.8 1.8 0 0 1-1.8 1.6H7.2a1.8 1.8 0 0 1-1.8-1.6Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                  <path d="M8 9.6V6.2a3 3 0 0 1 6 0v3.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <span className="atc-badge" data-show={count > 0} data-bump={gulp === 0 ? "none" : gulp % 2 ? "a" : "b"}>
                <Roll value={String(Math.min(count, 99))} />
              </span>
            </button>
          </div>

          <div className="atc-info">
            <div className="atc-name">{name}</div>
            <div className="atc-detail">{detail}</div>
            <div className="atc-price">
              {currency}
              {price}
            </div>
          </div>

          <div className="atc-pick">
            <div className="atc-cname" aria-hidden>
              <span>Colour</span>
              <b key={colour.name}>{colour.name}</b>
            </div>
            <div className="atc-swatches" role="radiogroup" aria-label="Colour" onKeyDown={onSwatchKey}>
              {colours.map((c, j) => (
                <button
                  key={c.name}
                  type="button"
                  role="radio"
                  aria-checked={j === pick.now}
                  aria-label={c.name}
                  tabIndex={j === pick.now ? 0 : -1}
                  className="atc-sw"
                  style={{ "--atc-sw": c.hex } as CSSProperties}
                  onClick={() => pickColour(j)}
                />
              ))}
            </div>
          </div>

          <button type="button" className="atc-add" data-added={added} onClick={add}>
            <span className="atc-add-a">Add to bag</span>
            <span className="atc-add-b" aria-hidden>
              <svg width="12" height="12" viewBox="0 0 12 12">
                <path d="M2.4 6.3 4.9 8.6 9.6 3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Added
            </span>
          </button>
        </div>

        {flights.map((f) => (
          <span key={f.id} ref={(el) => launch(el, f)} className="atc-flyer" aria-hidden>
            <Bottle image={image} colour={f.colour} tintTop={tintTop} />
          </span>
        ))}
        <span className="atc-sr" aria-live="polite">
          {announce}
        </span>
      </div>
    </>
  );
}

/* The product. One neutral photograph, coloured in three layers: the exact
   swatch colour (masked to the bottle's outline), the photograph multiplied
   over it (the shading, the black cap), a little more falloff on the far
   side, and the photograph once more, screened, with everything but its
   brightest band crushed to black (the highlight). When the colour changes, the new coat rises over the old one.
   A colour with its own `image` is shown as it is. */
function Bottle({ image, colour, before, dip = 0, tintTop }: { image: string; colour: Colour; before?: Colour; dip?: number; tintTop: number }) {
  if (colour.image) {
    return (
      <span className="atc-b">
        <img className="atc-b-plain" src={colour.image} alt="" draggable={false} />
      </span>
    );
  }
  // the colour goes on the body only: the outline of the photograph, minus everything above `tintTop`
  const cut = `linear-gradient(to bottom, transparent ${(tintTop * 100).toFixed(1)}%, #000 ${(tintTop * 100 + 0.4).toFixed(1)}%)`;
  const mask = { WebkitMaskImage: `url("${image}"), ${cut}`, maskImage: `url("${image}"), ${cut}` } as CSSProperties;
  return (
    <span className="atc-b">
      <span className="atc-b-tone" style={{ ...mask, backgroundColor: (before ?? colour).hex }} />
      <span className="atc-b-tone" data-dip={dip > 0} style={{ ...mask, backgroundColor: colour.hex }} />
      <img className="atc-b-photo" src={image} alt="" draggable={false} />
      <span className="atc-b-fall" style={{ WebkitMaskImage: `url("${image}")`, maskImage: `url("${image}")` }} />
      <img className="atc-b-gloss" src={image} alt="" draggable={false} />
    </span>
  );
}

/* A count that rolls: one 0–9 strip per digit. */
function Roll({ value }: { value: string }) {
  const chars = value.split("");
  return (
    <span className="atc-roll">
      {chars.map((ch, i) => {
        const k = chars.length - i;
        return (
          <span key={k} className="atc-roll-col">
            <span className="atc-roll-strip" style={{ transform: `translateY(${-Number(ch) * 10}%)` }}>
              {DIGITS.map((d) => (
                <span key={d}>{d}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

/* ------------------------------------------------------------------ hooks */

function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const u = () => setR(mq.matches);
    u();
    mq.addEventListener("change", u);
    return () => mq.removeEventListener("change", u);
  }, []);
  return r;
}

type Tone = { to?: number; dur?: number; type?: OscillatorType; gain?: number; delay?: number };

/* A tiny synthesized tone. Silent before the page has had a user gesture,
   when the gallery's mute is on, or with sound={false}. The AudioContext is
   made on the first sound, never at load. */
function useSound(enabled: boolean) {
  const ctx = useRef<AudioContext | null>(null);
  useEffect(
    () => () => {
      ctx.current?.close().catch(() => undefined);
      ctx.current = null;
    },
    [],
  );
  return useCallback(
    (freq: number, o: Tone = {}) => {
      if (!enabled || typeof window === "undefined") return;
      if (document.documentElement.dataset.cdMute === "1") return;
      const act = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (act && !act.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      try {
        const c = ctx.current ?? (ctx.current = new AC());
        if (c.state === "suspended") void c.resume();
        const t = c.currentTime + (o.delay ?? 0);
        const dur = Math.min(0.06, o.dur ?? 0.04);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(Math.min(0.06, o.gain ?? 0.04), t + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        const osc = c.createOscillator();
        osc.type = o.type ?? "sine";
        osc.frequency.setValueAtTime(freq, t);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch {
        /* no sound is fine */
      }
    },
    [enabled],
  );
}
/* ------------------------------------------------------------------- idle
   When nobody is touching the block it plays itself: `tick(n)` runs every
   `every` ms. It stops the moment a pointer or the keyboard arrives, starts
   again `rest` ms after they leave, pauses off screen and never runs under
   reduced motion. `quiet` is true while it plays, so the demo makes no sound.
   Delete the hook and its call to make the block wait for a hand. */
function useIdle(
  ref: { current: HTMLElement | null },
  tick: (n: number) => void,
  every = 1800,
  quiet?: { current: boolean },
  rest = 2600,
) {
  const fn = useRef(tick);
  useEffect(() => {
    fn.current = tick;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    let timer = 0;
    let wait = 0;
    let seen = false;
    let held = false;
    const stop = () => {
      clearInterval(timer);
      timer = 0;
    };
    const start = () => {
      stop();
      if (seen && !held)
        timer = window.setInterval(() => {
          if (quiet) quiet.current = true;
          fn.current(n++);
        }, every);
    };
    const take = () => {
      held = true;
      if (quiet) quiet.current = false;
      clearTimeout(wait);
      stop();
    };
    const leave = () => {
      clearTimeout(wait);
      wait = window.setTimeout(() => {
        held = false;
        start();
      }, rest);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      if (seen) start();
      else stop();
    });
    io.observe(el);
    el.addEventListener("pointerenter", take);
    el.addEventListener("pointerdown", take);
    el.addEventListener("focusin", take);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusout", leave);
    return () => {
      io.disconnect();
      stop();
      clearTimeout(wait);
      el.removeEventListener("pointerenter", take);
      el.removeEventListener("pointerdown", take);
      el.removeEventListener("focusin", take);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusout", leave);
    };
  }, [ref, every, rest, quiet]);
}

/* -------------------------------------------------------------------- css */

const css = `
.atc {
  --atc-ink: #17181a;
  --atc-mute: #737270;
  --atc-ground: #f1f1f1;      /* the page behind it: the gap in the rings round a swatch and the badge */
  --atc-h: 276px;              /* the bottle's height; its width follows the photograph (233 : 820) */
  position: relative;
  width: 388px;
  max-width: 100%;
  height: 292px;
  box-sizing: border-box;
  color: var(--atc-ink);
  font-family: inherit;
  font-size: 13px;
  -webkit-tap-highlight-color: transparent;
}
.atc *, .atc *::before, .atc *::after { box-sizing: border-box; }

/* ---- the product ---- */
.atc-stage { position: absolute; left: 0; top: 0; bottom: 0; width: 156px; }
.atc-hero {
  position: absolute; left: 36px; bottom: 10px;
  height: var(--atc-h); aspect-ratio: 233 / 820;
}
.atc-drop, .atc-nudge { position: absolute; inset: 0; transform-origin: 50% 100%; }
/* a fresh bottle lands after the last one is thrown */
.atc-drop[data-spawn="true"] { animation: atc-drop 620ms cubic-bezier(.3, 0, .6, 1) 300ms both; }
@keyframes atc-drop {
  0% { transform: translateY(-34px) scale(.985, 1.02); opacity: 0; animation-timing-function: cubic-bezier(.5, 0, .9, .6); }
  18% { opacity: 1; }
  52% { transform: translateY(0) scale(1.05, .955); opacity: 1; animation-timing-function: cubic-bezier(.3, 1.6, .5, 1); }
  100% { transform: none; opacity: 1; }
}
/* a new colour: it rocks once on its base */
.atc-nudge[data-nudge="true"] { animation: atc-nudge 560ms cubic-bezier(.3, 1.4, .5, 1); }
@keyframes atc-nudge { 0% { transform: none; } 28% { transform: rotate(-2.4deg) scale(1.012); } 62% { transform: rotate(1.1deg); } 100% { transform: none; } }
.atc-stage:hover .atc-nudge { transform: rotate(-1.4deg); transition: transform 500ms cubic-bezier(.3, 1.5, .5, 1); }
.atc-nudge { transition: transform 500ms cubic-bezier(.3, 1.5, .5, 1); }

.atc-b { position: absolute; inset: 0; display: block; isolation: isolate; }
.atc-b-tone {
  position: absolute; inset: 0;
  -webkit-mask-size: 100% 100%; mask-size: 100% 100%;
  -webkit-mask-repeat: no-repeat; mask-repeat: no-repeat;
  -webkit-mask-composite: source-in; mask-composite: intersect;
}
/* the new coat rises from the base */
.atc-b-tone[data-dip="true"] { animation: atc-dip 760ms cubic-bezier(.55, 0, .2, 1) both; }
@keyframes atc-dip { from { clip-path: inset(100% 0 0 0); } to { clip-path: inset(0 0 0 0); } }
.atc-b img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; pointer-events: none; user-select: none; }
.atc-b-photo { mix-blend-mode: multiply; filter: brightness(1.09) contrast(1.16); }
.atc-b-gloss { mix-blend-mode: screen; filter: grayscale(1) brightness(.533) contrast(9.7); opacity: .62; }
/* the key light falls off across the body: a shade deeper on the far side, as in the studio */
.atc-b-fall {
  position: absolute; inset: 0; mix-blend-mode: multiply;
  background: linear-gradient(96deg, rgb(0 0 0 / .1) 0%, rgb(0 0 0 / 0) 16%, rgb(0 0 0 / 0) 44%, rgb(0 0 0 / .2) 84%, rgb(0 0 0 / .1) 100%);
  -webkit-mask-size: 100% 100%; mask-size: 100% 100%;
}

/* the light comes from the left: a tight contact shadow under the base,
   and a wide soft one that falls away to the right */
.atc-floor {
  position: absolute; left: 14px; bottom: 0; width: 150px; height: 22px;
  background:
    radial-gradient(40px 5px at 61px 12px, rgb(0 0 0 / .42), rgb(0 0 0 / 0)),
    radial-gradient(62px 9px at 74px 12px, rgb(0 0 0 / .2), rgb(0 0 0 / 0));
}
.atc-floor[data-spawn="true"] { animation: atc-shade 620ms ease-out 300ms both; }
@keyframes atc-shade { 0% { opacity: 0; transform: scale(.7); } 52% { opacity: 1; transform: scale(1.06); } 100% { opacity: 1; transform: none; } }

/* ---- the words ---- */
.atc-side {
  position: absolute; left: 172px; right: 0; top: 0; bottom: 0;
  display: flex; flex-direction: column;
}
.atc-top { display: flex; align-items: center; justify-content: space-between; height: 40px; }
.atc-brand { font-size: 13px; font-weight: 500; letter-spacing: -.01em; color: var(--atc-mute); }
.atc-bag {
  all: unset; position: relative; cursor: pointer; box-sizing: border-box;
  width: 40px; height: 40px; border-radius: 50%;
  display: grid; place-items: center; color: var(--atc-ink);
  background: #fff;
  box-shadow: 0 0 0 1px rgb(0 0 0 / .06), 0 1px 2px rgb(0 0 0 / .06);
  transition: transform .2s cubic-bezier(.3, 1.6, .5, 1);
}
.atc-bag:active { transform: scale(.94); }
.atc-bag:focus-visible { outline: 2px solid var(--atc-ink); outline-offset: 2px; }
.atc-bag-ico { display: grid; transform-origin: 50% 92%; }
/* the bag takes the weight: down and wide, up and thin, settle */
.atc-bag-ico[data-gulp="true"] { animation: atc-gulp .56s cubic-bezier(.3, 1.4, .5, 1); }
@keyframes atc-gulp {
  0% { transform: none; }
  20% { transform: translateY(3px) scale(1.24, .72); }
  52% { transform: translateY(-2px) scale(.92, 1.12); }
  100% { transform: none; }
}
.atc-badge {
  position: absolute; top: -3px; right: -3px;
  min-width: 18px; height: 18px; padding: 0 5px;
  border-radius: 9px; background: var(--atc-ink); color: #fff;
  display: grid; place-items: center;
  font-size: 11px; font-weight: 600; font-variant-numeric: tabular-nums;
  box-shadow: 0 0 0 2px var(--atc-ground);
  transform: scale(0);
  transition: transform .4s cubic-bezier(.3, 1.8, .5, 1);
}
.atc-badge[data-show="true"] { transform: scale(1); }
.atc-badge[data-show="true"][data-bump="a"] { animation: atc-bump-a .45s cubic-bezier(.3, 1.6, .5, 1); }
.atc-badge[data-show="true"][data-bump="b"] { animation: atc-bump-b .45s cubic-bezier(.3, 1.6, .5, 1); }
@keyframes atc-bump-b { 0% { transform: scale(1); } 30% { transform: scale(1.38); } 100% { transform: scale(1); } }
@keyframes atc-bump-a { 0% { transform: scale(1); } 30% { transform: scale(1.38); } 100% { transform: scale(1); } }

.atc-info { margin-top: 26px; }
.atc-name { font-size: 30px; font-weight: 500; line-height: 32px; letter-spacing: -.035em; white-space: nowrap; }
.atc-detail { margin-top: 5px; color: var(--atc-mute); font-size: 13px; line-height: 18px; }
.atc-price { margin-top: 10px; font-size: 17px; font-weight: 500; line-height: 22px; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }

.atc-pick { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 10px; }
.atc-cname { display: flex; flex-direction: column; font-size: 12px; line-height: 16px; color: var(--atc-mute); min-width: 0; }
.atc-cname b { font-size: 13px; font-weight: 500; color: var(--atc-ink); animation: atc-word 380ms cubic-bezier(.3, 1.4, .5, 1) both; }
@keyframes atc-word { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
.atc-swatches { display: flex; align-items: center; gap: 9px; padding-right: 3px; }
.atc-sw {
  all: unset; cursor: pointer; width: 22px; height: 22px; border-radius: 50%;
  background: var(--atc-sw);
  box-shadow: inset 0 0 0 1px rgb(0 0 0 / .1), 0 0 0 0 var(--atc-ground), 0 0 0 0 var(--atc-ink);
  transition: box-shadow .32s cubic-bezier(.3, 1.5, .5, 1), transform .2s cubic-bezier(.3, 1.5, .5, 1);
}
.atc-sw:hover { transform: scale(1.08); }
.atc-sw:active { transform: scale(.88); }
.atc-sw[aria-checked="true"] { box-shadow: inset 0 0 0 1px rgb(0 0 0 / .1), 0 0 0 2.5px var(--atc-ground), 0 0 0 4px var(--atc-ink); }
.atc-sw:focus-visible { outline: 2px solid var(--atc-ink); outline-offset: 5px; }

.atc-add {
  all: unset; cursor: pointer; position: relative; box-sizing: border-box;
  display: grid; place-items: center;
  height: 46px; margin-top: 16px; padding: 0 16px; border-radius: 23px;
  background: var(--atc-ink); color: #fff; font-size: 14px; font-weight: 500; letter-spacing: -.005em;
  box-shadow: inset 0 1px 0 rgb(255 255 255 / .14), 0 1px 2px rgb(0 0 0 / .2), 0 10px 18px -12px rgb(0 0 0 / .5);
  overflow: hidden;
  transition: transform .22s cubic-bezier(.3, 1.6, .5, 1), background-color .3s;
}
.atc-add:hover { background: #2a2b2e; }
.atc-add:active { transform: scale(.96); }
.atc-add:focus-visible { outline: 2px solid var(--atc-ink); outline-offset: 2px; }
.atc-add-a, .atc-add-b { grid-area: 1 / 1; display: inline-flex; align-items: center; gap: 6px; transition: transform .38s cubic-bezier(.3, 1.4, .5, 1), opacity .2s; }
.atc-add-b { transform: translateY(120%); opacity: 0; }
.atc-add[data-added="true"] .atc-add-a { transform: translateY(-120%); opacity: 0; }
.atc-add[data-added="true"] .atc-add-b { transform: none; opacity: 1; }

/* the one in the air: the same bottle, the same size, laid over the one on the page */
.atc-flyer {
  position: absolute; left: 0; top: 0;
  height: var(--atc-h); aspect-ratio: 233 / 820;
  pointer-events: none; z-index: 5;
  filter: drop-shadow(0 10px 10px rgb(0 0 0 / .16));
  will-change: transform;
}

.atc-roll { display: inline-flex; height: 12px; line-height: 12px; overflow: hidden; }
.atc-roll-col { display: inline-block; height: 12px; overflow: hidden; }
.atc-roll-strip { display: flex; flex-direction: column; transition: transform .45s cubic-bezier(.3, 1.4, .5, 1); }
.atc-roll-strip > span { display: block; height: 12px; text-align: center; }
.atc-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }

@media (prefers-reduced-motion: reduce) {
  .atc *, .atc *::before, .atc *::after { transition-duration: .01ms !important; animation: none !important; }
}
`;
