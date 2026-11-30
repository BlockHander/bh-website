"use client";
// Construct Design · gassa. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=gassa

/**
 * GASSA · website hero
 *
 * The shop of an Italian soda, and the first screen IS the campaign: a board
 * of flush poster tiles in flat, loud colour. The brand, the can, the flavour
 * turned ninety degrees, rows of slanted bars, photographs cropped hard, the
 * numbers, the price, the headline, and the three tiles that sell it (pick a
 * flavour, pick a crate, add to bag).
 * The board works like a split-flap display. After a still first five seconds,
 * on its own rhythm one tile folds over to its next face and, every few beats,
 * two tiles lift off the board and trade places. Pick a flavour and every tile flaps over to that
 * flavour's five colours in a wave that starts at the picker: the can, the
 * two-colour photographs and the type all follow. Move the pointer across a
 * tile of bars and you push them: they slide and coast like beads on a wire.
 * A tile under the pointer lifts off the board and throws a hard shadow.
 *
 * One photograph of a blank white can is every flavour: the colour is
 * multiplied onto it and cut to the can's own shape. The citrus and the glass
 * are grey photographs printed in two inks, so they repaint too.
 *
 * One file, React only. Anton and Barlow Condensed come from Google Fonts
 * (loaded in the CSS).
 *
 *   <Gassa />
 *   <Gassa flavour={1} onAdd={(line) => cart.add(line)} />
 *
 * Props
 *   can       a blank white can, cut out (alpha, about 1:2)   "/design/websites/gassa/can.webp"
 *   friends   campaign photograph, portrait                    "/design/websites/gassa/friends.webp"
 *   dive      campaign photograph, portrait                    "/design/websites/gassa/dive.webp"
 *   citrus    grey photograph, square (printed in two inks)    "/design/websites/gassa/citrus.webp"
 *   glass     grey photograph, square (printed in two inks)    "/design/websites/gassa/glass.webp"
 *   brand     the wordmark                                     "Gassa"
 *   cta       the words on the buying tile                     "Add to bag"
 *   flavour   which flavour the board opens in (0–4)           0
 *   onAdd     called with { flavour, cans, price }
 *   sound     a small clack per flap, a note for the bag       true
 *
 * Keyboard: flavours and crates are radio buttons, the buying tile is a
 * button. Sound starts only after a first click or key press and is silent
 * while the gallery is muted (html[data-cd-mute="1"]).
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Under 640px wide the board is recomposed in two columns. Paused off
 * screen. Reduced motion: tiles change face at once, nothing moves by itself.
 * The "In the bag" face clears itself after 1.9 s so the next visitor can try it.
 */

import { Fragment, useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

type Line = { flavour: string; cans: number; price: number };
type Props = {
  can?: string;
  friends?: string;
  dive?: string;
  citrus?: string;
  glass?: string;
  brand?: string;
  cta?: string;
  flavour?: number;
  onAdd?: (line: Line) => void;
  sound?: boolean;
};

// A flavour is five flat colours: a = its own colour (the can), b = the deep one, c = a light second,
// d = the hot one, e = white. ax and dx are what is printed on a and on d. w = how wide the name sets in
// Anton capitals, in ems (so it can be sized to fill its tile exactly).
type Flavour = { name: string; w: number; note: string; a: string; ax: string; b: string; c: string; d: string; dx: string; e: string };
const FLAVOURS: Flavour[] = [
  { name: "Limone", w: 2.77, note: "Siracusa lemon and sea salt. Sharp, dry, very cold.", a: "#ffd21f", ax: "#16245e", b: "#16245e", c: "#7cc8ee", d: "#e8341f", dx: "#ffffff", e: "#ffffff" },
  { name: "Arancia", w: 3.13, note: "Blood orange off the slopes of Etna. Bittersweet.", a: "#e8341f", ax: "#ffffff", b: "#3b0f24", c: "#ffb3c8", d: "#ffd21f", dx: "#3b0f24", e: "#ffffff" },
  { name: "Pompelmo", w: 4.22, note: "Pink grapefruit and a little rosemary. Dry finish.", a: "#ff8fb4", ax: "#0e4636", b: "#0e4636", c: "#ffd84a", d: "#e8341f", dx: "#ffffff", e: "#ffffff" },
  { name: "Lime", w: 1.78, note: "Lime, crushed mint, a pinch of salt. Loud and green.", a: "#14a35a", ax: "#ffffff", b: "#0d2748", c: "#ff9fc0", d: "#ffd21f", dx: "#0d2748", e: "#ffffff" },
  { name: "Bergamotto", w: 4.85, note: "Calabrian bergamot. Floral, and a little bitter.", a: "#6fc6f2", ax: "#1a1f6b", b: "#1a1f6b", c: "#d6f25a", d: "#f0452a", dx: "#ffffff", e: "#ffffff" },
];
const PACKS = [
  { cans: 6, price: 16 },
  { cans: 12, price: 28 },
  { cans: 24, price: 49 },
];

// The board. d = where a tile sits on the 8 × 3 desktop board [column, row, columns wide, rows tall];
// m = the same on the phone's 2 × 12 board (null = not on the phone); faces = how many faces it flaps through.
type Kind = "brand" | "bars" | "can" | "name" | "head" | "photo" | "stat" | "pick" | "price" | "repeat" | "add";
type Tile = { id: string; kind: Kind; d: [number, number, number, number]; m: [number, number, number, number] | null; faces: number };
const TILES: Tile[] = [
  { id: "brand", kind: "brand", d: [0, 0, 1, 1], m: [1, 0, 1, 1], faces: 2 },
  { id: "bars1", kind: "bars", d: [1, 0, 1, 1], m: null, faces: 3 },
  { id: "can", kind: "can", d: [2, 0, 2, 2], m: [0, 0, 1, 4], faces: 1 },
  { id: "name", kind: "name", d: [4, 0, 1, 2], m: null, faces: 1 },
  { id: "head", kind: "head", d: [5, 0, 2, 1], m: [0, 4, 2, 3], faces: 1 },
  { id: "photo1", kind: "photo", d: [7, 0, 1, 1], m: [1, 1, 1, 3], faces: 2 },
  { id: "photo2", kind: "photo", d: [0, 1, 1, 1], m: null, faces: 2 },
  { id: "stat", kind: "stat", d: [1, 1, 1, 1], m: null, faces: 3 },
  { id: "pick", kind: "pick", d: [5, 1, 2, 1], m: [0, 8, 2, 2], faces: 1 },
  { id: "bars2", kind: "bars", d: [7, 1, 1, 1], m: [0, 7, 1, 1], faces: 3 },
  { id: "bars3", kind: "bars", d: [0, 2, 1, 1], m: null, faces: 3 },
  { id: "photo3", kind: "photo", d: [1, 2, 1, 1], m: null, faces: 2 },
  { id: "price", kind: "price", d: [2, 2, 1, 1], m: [1, 7, 1, 1], faces: 2 },
  { id: "repeat", kind: "repeat", d: [3, 2, 1, 1], m: null, faces: 5 },
  { id: "review", kind: "stat", d: [4, 2, 1, 1], m: null, faces: 2 },
  { id: "add", kind: "add", d: [5, 2, 2, 1], m: [0, 10, 2, 2], faces: 1 },
  { id: "ship", kind: "stat", d: [7, 2, 1, 1], m: null, faces: 2 },
];
// The board's rhythm, in order: which tile flaps on each beat, and which two single tiles trade places.
const SWAPS = [
  ["photo3", "ship"],
  ["bars1", "stat"],
  ["bars3", "review"],
  ["photo2", "repeat"],
  ["stat", "ship"],
  ["bars1", "photo3"],
];
const FLIP_WIDE = ["bars1", "stat", "photo1", "repeat", "bars2", "photo2", "ship", "bars3", "brand", "photo3", "review", "price"];
const FLIP_NARROW = ["photo1", "bars2", "price"];
const STRIPED = ["bars1", "bars2", "bars3", "can"];
// The big number, its unit, and the line above it.
const STATS: Record<string, [string, string, string][]> = {
  stat: [
    ["4", "g", "of sugar a can"],
    ["22", "%", "pressed fruit"],
    ["0", "", "syrups, dyes or sweeteners"],
  ],
  review: [
    ["4.8", "", "from 2,140 reviews"],
    ["31", "k", "crates sent since 2024"],
  ],
  ship: [
    ["48", "h", "from the press to your door"],
    ["€0", "", "shipping on 12 and 24"],
  ],
};
const PHOTO_AT = ["50% 22%", "44% 26%", "50% 50%", "22% 30%"]; // where each photograph is cropped
const PHOTO_CAP = ["Estate, sempre", "Jump first", "Pressed, not poured", "Ice. Nothing else."];

type AudioWin = Window & { webkitAudioContext?: typeof AudioContext };
type Vars = CSSProperties & Record<`--${string}`, string | number>;
const pad2 = (n: number) => String(n).padStart(2, "0");
const money = (n: number) => (Number.isInteger(n) ? `€${n}` : `€${n.toFixed(2)}`);
// How wide a number sets in Anton, in ems, so it can be sized to fill its tile.
const wide = (s: string) => [...s].reduce((n, ch) => n + (ch === "1" ? 0.331 : ch === "." ? 0.229 : ch === "%" ? 1.057 : ch === "€" ? 0.525 : 0.494), 0);

/**
 * One split-flap tile. When `sig` changes it waits `delay` ms, then the top half of the old face
 * falls and the bottom half of the new one lands on it.
 */
function Flap({ sig, delay, still, onFlip, children }: { sig: string; delay: number; still: boolean; onFlip: () => void; children: ReactNode }) {
  const [st, setSt] = useState<{ sig: string; cur: ReactNode; prev: ReactNode; n: number }>({ sig, cur: children, prev: null, n: 0 });
  const latest = useRef(children);
  useEffect(() => {
    latest.current = children;
  });
  useEffect(() => {
    if (sig === st.sig) return;
    const t = window.setTimeout(() => {
      setSt((s) => ({ sig, cur: latest.current, prev: still ? null : s.cur, n: s.n + 1 }));
      onFlip();
    }, delay);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sig]);
  useEffect(() => {
    if (!st.n) return;
    const t = window.setTimeout(() => setSt((s) => ({ ...s, prev: null })), 640);
    return () => window.clearTimeout(t);
  }, [st.n]);
  return (
    <div className={st.prev ? "gs-flap is-flipping" : "gs-flap"}>
      <div className="gs-l">{st.cur}</div>
      {st.prev ? (
        <Fragment key={st.n}>
          <div className="gs-l gs-ob" aria-hidden>
            {st.prev}
          </div>
          <div className="gs-l gs-ot" aria-hidden>
            {st.prev}
          </div>
          <div className="gs-l gs-nb" aria-hidden>
            {st.cur}
          </div>
        </Fragment>
      ) : null}
    </div>
  );
}

export default function Gassa({
  can = "/design/websites/gassa/can.webp",
  friends = "/design/websites/gassa/friends.webp",
  dive = "/design/websites/gassa/dive.webp",
  citrus = "/design/websites/gassa/citrus.webp",
  glass = "/design/websites/gassa/glass.webp",
  brand = "Gassa",
  cta = "Add to bag",
  flavour = 0,
  onAdd,
  sound = true,
}: Props) {
  const start = Math.max(0, Math.min(FLAVOURS.length - 1, Math.round(flavour)));
  const root = useRef<HTMLDivElement>(null);
  const tileEls = useRef<Record<string, HTMLDivElement | null>>({});
  const ptr = useRef({ x: 0, y: 0, lastX: 0, has: false });
  const push = useRef<Record<string, { o: number; v: number; drift: number }>>({ bars1: { o: 0, v: 0, drift: 7 }, bars2: { o: 0, v: 0, drift: -5 }, bars3: { o: 0, v: 0, drift: 4 }, can: { o: 0, v: 0, drift: -3 } });
  const audio = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  const lastClack = useRef(0);
  const loud = useRef(0);
  const busy = useRef(0);
  const beatN = useRef(0);
  const turn = useRef(0);
  const narrowRef = useRef(false);
  const visible = useRef(true);
  const resetT = useRef(0);
  const upT = useRef(0);
  const [fl, setFl] = useState(start);
  const [pack, setPack] = useState(1);
  const [bag, setBag] = useState(0);
  const [added, setAdded] = useState(false);
  const [still, setStill] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [wave, setWave] = useState(false); // the next change of face runs across the board from the picker
  const [faces, setFaces] = useState<Record<string, number>>(() => Object.fromEntries(TILES.map((t) => [t.id, 0])));
  const [photos, setPhotos] = useState<Record<string, number>>({ photo1: 0, photo2: 2, photo3: 1 });
  const [pos, setPos] = useState<Record<string, [number, number]>>(() => Object.fromEntries(TILES.map((t) => [t.id, [t.d[0], t.d[1]]])));
  const [up, setUp] = useState<string[]>([]);

  // Three small sounds: a flap clacking over, a chip being picked, the crate landing in the bag.
  const play = useCallback(
    (kind: "flap" | "pick" | "add") => {
      if (!sound || !armed.current || document.documentElement.dataset.cdMute === "1") return;
      const now = performance.now();
      if (kind === "flap" && now - lastClack.current < 34) return;
      lastClack.current = now;
      try {
        if (!audio.current) {
          const AC = window.AudioContext || (window as AudioWin).webkitAudioContext;
          if (!AC) return;
          audio.current = new AC();
        }
        const ctx = audio.current;
        if (ctx.state === "suspended") void ctx.resume();
        const t = ctx.currentTime;
        const note = (type: OscillatorType, f0: number, f1: number, peak: number, len: number, at = 0) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = type;
          o.frequency.setValueAtTime(f0, t + at);
          o.frequency.exponentialRampToValueAtTime(f1, t + at + len);
          g.gain.setValueAtTime(0.0001, t + at);
          g.gain.exponentialRampToValueAtTime(peak, t + at + 0.003);
          g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
          o.connect(g).connect(ctx.destination);
          o.start(t + at);
          o.stop(t + at + len + 0.01);
        };
        if (kind === "flap") {
          // A card slapping its stop: a pinch of filtered noise over a short low knock.
          const peak = now < loud.current ? 0.05 : 0.022;
          const len = 0.03;
          const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * len), ctx.sampleRate);
          const ch = buf.getChannelData(0);
          for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length);
          const src = ctx.createBufferSource();
          const bp = ctx.createBiquadFilter();
          const g = ctx.createGain();
          src.buffer = buf;
          bp.type = "bandpass";
          bp.frequency.value = 1700 + Math.random() * 900;
          bp.Q.value = 0.9;
          g.gain.value = peak;
          src.connect(bp).connect(g).connect(ctx.destination);
          src.start(t);
          note("triangle", 210, 120, peak * 0.7, 0.035);
        } else if (kind === "pick") note("square", 520, 390, 0.022, 0.04);
        else {
          note("sine", 587, 580, 0.05, 0.055);
          note("sine", 880, 872, 0.045, 0.06, 0.075);
        }
      } catch {
        /* no audio */
      }
    },
    [sound],
  );
  /* a new button word flaps the buying tile over at once, without its clack (nobody pressed anything) */
  const hush = useRef(0);
  const shownCta = useRef(cta);
  useEffect(() => {
    if (shownCta.current === cta) return;
    shownCta.current = cta;
    hush.current = performance.now() + 700;
  }, [cta]);
  const clack = useCallback(() => {
    if (performance.now() > hush.current) play("flap");
  }, [play]);

  // One loop: the planes ease apart under the pointer, and the bars coast after a push.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setStill(calm);
    let raf = 0;
    let last = performance.now();
    let px = 0;
    let py = 0;
    let wrote = "";
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      px += (ptr.current.x - px) * 0.08;
      py += (ptr.current.y - py) * 0.08;
      const s = `${px.toFixed(3)}|${py.toFixed(3)}`;
      if (s !== wrote) {
        wrote = s;
        el.style.setProperty("--gs-px", px.toFixed(3));
        el.style.setProperty("--gs-py", py.toFixed(3));
      }
      for (const id of STRIPED) {
        const b = push.current[id];
        b.v *= Math.exp(-2.2 * dt);
        b.o += (b.v + (calm ? 0 : b.drift)) * dt;
        tileEls.current[id]?.style.setProperty("--gs-o", b.o.toFixed(1));
      }
      raf = visible.current && !document.hidden ? requestAnimationFrame(frame) : 0;
    };
    const wake = () => {
      if (!raf && visible.current) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };
    const ro = new ResizeObserver(() => {
      const n = el.clientWidth <= 640;
      narrowRef.current = n;
      setNarrow(n);
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) wake();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", wake);
    wake();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", wake);
    };
  }, []);

  // The board's own rhythm: every beat one tile flaps to its next face; every fourth, two tiles trade places.
  useEffect(() => {
    if (still) return;
    const born = performance.now();
    const beat = () => {
      const now = performance.now();
      // It holds still for its first five seconds, and for a moment after anyone touches it.
      if (!visible.current || document.hidden || now - born < 5200 || now - busy.current < 2600) return;
      const n = ++beatN.current;
      if (!narrowRef.current && n % 4 === 0) {
        const [x, y] = SWAPS[(n / 4 - 1) % SWAPS.length];
        setUp([x, y]);
        setPos((p) => ({ ...p, [x]: p[y], [y]: p[x] }));
        window.clearTimeout(upT.current);
        upT.current = window.setTimeout(() => {
          setUp([]);
          clack();
        }, 900);
        return;
      }
      const pool = narrowRef.current ? FLIP_NARROW : FLIP_WIDE;
      const id = pool[turn.current++ % pool.length];
      setWave(false);
      if (id.startsWith("photo")) {
        // It takes the one photograph that is not on the board.
        setPhotos((ph) => {
          const usedNow = Object.values(ph);
          const free = [0, 1, 2, 3].find((i) => !usedNow.includes(i)) ?? 0;
          return { ...ph, [id]: free };
        });
      } else {
        const count = TILES.find((t) => t.id === id)?.faces ?? 1;
        setFaces((f) => ({ ...f, [id]: (f[id] + 1) % count }));
      }
    };
    const iv = window.setInterval(beat, 1500);
    return () => window.clearInterval(iv);
  }, [still, clack]);

  useEffect(
    () => () => {
      window.clearTimeout(resetT.current);
      window.clearTimeout(upT.current);
      void audio.current?.close();
    },
    [],
  );

  const touch = () => {
    armed.current = true;
    busy.current = performance.now();
  };
  const repaint = useCallback((n: number) => {
    busy.current = performance.now();
    loud.current = performance.now() + 1600;
    setWave(true);
    setFl(n);
  }, []);
  // The gallery's control (or a parent) can change the flavour from outside.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    repaint(start);
  }, [start, repaint]);

  const pickFlavour = (n: number) => {
    touch();
    if (n === fl) return;
    play("pick");
    repaint(n);
  };
  const pickPack = (n: number) => {
    touch();
    if (n === pack) return;
    play("pick");
    loud.current = performance.now() + 500;
    setWave(false);
    setPack(n);
  };
  const add = () => {
    touch();
    loud.current = performance.now() + 400;
    setWave(false);
    setBag((b) => b + 1);
    setAdded(true);
    play("add");
    onAdd?.({ flavour: FLAVOURS[fl].name, cans: PACKS[pack].cans, price: PACKS[pack].price });
    // Demo only: clear the "In the bag" face so the next visitor can try it.
    window.clearTimeout(resetT.current);
    resetT.current = window.setTimeout(() => setAdded(false), 1900);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const p = ptr.current;
    if (e.pointerType === "mouse") {
      p.x = (e.clientX - r.left) / r.width - 0.5;
      p.y = (e.clientY - r.top) / r.height - 0.5;
    }
    // Push the bars: hard on the tile under the pointer, a little everywhere else.
    if (p.has) {
      const dx = Math.max(-60, Math.min(60, e.clientX - p.lastX));
      const over = (e.target as HTMLElement).closest<HTMLElement>("[data-st]")?.dataset.st;
      for (const id of STRIPED) {
        const b = push.current[id];
        b.v = Math.max(-900, Math.min(900, b.v + dx * (id === over ? 11 : 1.1)));
      }
    }
    p.lastX = e.clientX;
    p.has = true;
  };

  const F = FLAVOURS[fl];
  const P = PACKS[pack];
  const BRAND = brand.toUpperCase();
  const paint = (f: Flavour): Vars => ({ "--a": f.a, "--ax": f.ax, "--b": f.b, "--c": f.c, "--d": f.d, "--dx": f.dx, "--e": f.e });
  const pics = [friends, dive, citrus, glass];

  // What a tile shows: one face, drawn in the flavour's five colours.
  const face = (t: Tile, v: number): ReactNode => {
    let inner: ReactNode = null;
    if (t.kind === "brand")
      inner =
        v === 0 ? (
          <div className="gs-in gs-brand">
            <p className="gs-tiny">
              Gassosa
              <br />
              italiana
            </p>
            <div className="gs-word gs-anton" style={{ "--n": BRAND.length } as Vars}>
              {BRAND}
            </div>
            <p className="gs-tiny gs-two">
              <span>
                Catania
                <br />
                est. 2024
              </span>
              <i className="gs-mark" />
            </p>
          </div>
        ) : (
          <div className="gs-in gs-brand gs-brand-b">
            <div className="gs-word gs-anton">
              {BRAND.slice(0, Math.ceil(BRAND.length / 2))}-
              <br />
              {BRAND.slice(Math.ceil(BRAND.length / 2))}
            </div>
            <p className="gs-tiny">Soda, alla siciliana</p>
          </div>
        );
    else if (t.kind === "bars")
      inner = (
        <div className={`gs-in gs-rows gs-rows-${v}`}>
          {(v === 0 ? [1, -0.7, 1.3] : v === 1 ? [0.8] : [1, -1, 0.6, -0.6, 1.2]).map((k, i) => (
            <i key={i} style={{ "--k": k } as Vars} />
          ))}
        </div>
      );
    else if (t.kind === "can")
      inner = (
        <div className="gs-in gs-canface">
          <div className="gs-rows gs-rows-0 gs-canbars">
            <i style={{ "--k": 1 } as Vars} />
            <i style={{ "--k": -0.8 } as Vars} />
            <i style={{ "--k": 1.2 } as Vars} />
          </div>
          <p className="gs-no gs-anton">
            <small>N°</small>
            {pad2(fl + 1)}
          </p>
          <div className="gs-can">
            <div className="gs-can-in">
              <img src={can} alt={`A can of ${brand} ${F.name}`} draggable={false} />
              <i className="gs-tint" />
              <span className="gs-can-word gs-anton">{BRAND}</span>
              <span className="gs-can-fl">{F.name} · 33 cl</span>
            </div>
          </div>
          <p className="gs-spec gs-tiny">
            33 cl
            <br />4 g sugar
            <br />
            22% fruit
          </p>
        </div>
      );
    else if (t.kind === "name")
      inner = (
        <div className="gs-in gs-name">
          <p className="gs-tiny">
            Flavour
            <br />
            N° {pad2(fl + 1)} / {pad2(FLAVOURS.length)}
          </p>
          <div className="gs-vert gs-anton" style={{ "--w": F.w } as Vars}>
            {F.name}
          </div>
        </div>
      );
    else if (t.kind === "head")
      inner = (
        <div className="gs-in gs-head">
          <h1 className="gs-h1 gs-anton" data-fit>
            Italian soda,
            <br />
            turned up.
          </h1>
          <p className="gs-sub">
            Pressed Sicilian citrus, hard bubbles, 4 g of sugar.<span> Twelve cold cans at your door from €28.</span>
          </p>
          <p className="gs-go gs-tiny">
            <span>Pick yours</span>
            <svg viewBox="0 0 32 44" aria-hidden>
              <path d="M16 2v36M4 26l12 12 12-12" fill="none" stroke="currentColor" strokeWidth="5" />
            </svg>
            <i className="gs-mark" />
          </p>
        </div>
      );
    else if (t.kind === "photo") {
      const n = v;
      inner = (
        <div className={`gs-in gs-photo gs-photo-${t.id.slice(-1)}`}>
          <div className={n > 1 ? "gs-pic gs-duo" : "gs-pic"}>
            <img src={pics[n]} alt="" draggable={false} style={{ objectPosition: PHOTO_AT[n] }} />
            {n > 1 ? (
              <>
                <i className="gs-ink-a" />
                <i className="gs-ink-b" />
              </>
            ) : null}
          </div>
          <span className="gs-cap gs-tiny">{PHOTO_CAP[n]}</span>
          <span className="gs-side gs-anton">{BRAND}</span>
        </div>
      );
    } else if (t.kind === "stat") {
      const [num, unit, label] = STATS[t.id][v];
      inner = (
        <div className="gs-in gs-stat">
          <p className="gs-tiny">{label}</p>
          {t.id === "review" && v === 0 ? (
            <span className="gs-rate" aria-hidden>
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
          ) : null}
          <div className="gs-num gs-anton" style={{ "--em": wide(num) + 0.46 * wide(unit.toUpperCase()) } as Vars} data-fit>
            {num}
            {unit ? <small>{unit}</small> : null}
          </div>
        </div>
      );
    } else if (t.kind === "price") {
      const each = money(Math.round((P.price / P.cans) * 100) / 100);
      const num = v === 0 ? money(P.price) : each;
      inner = (
        <div className="gs-in gs-stat gs-pricef">
          <p className="gs-tiny">{v === 0 ? `A crate of ${P.cans}` : `A can, in a crate of ${P.cans}`}</p>
          <div className="gs-num gs-anton" style={{ "--em": wide(num) } as Vars} data-fit>
            {num}
          </div>
          <p className="gs-tiny gs-foot">{v === 0 ? `${each} a can` : `${money(P.price)} the crate`}</p>
        </div>
      );
    } else if (t.kind === "repeat")
      inner = (
        <div className="gs-in gs-repeat gs-anton" style={{ "--w": F.w } as Vars}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={i === v ? "is-solid" : ""}>
              {F.name}
            </span>
          ))}
        </div>
      );
    else if (t.kind === "add")
      inner = added ? (
        <div className="gs-in gs-addf gs-addf-done">
          <p className="gs-tiny">
            {P.cans} × {F.name} · {money(P.price)}
          </p>
          <div className="gs-addw gs-anton" style={{ "--n": 10 } as Vars}>
            In the bag
          </div>
          <div className="gs-addrow">
            <span className="gs-tiny">Pressed Monday, at your door Thursday</span>
            <svg viewBox="0 0 32 32" aria-hidden>
              <path d="M5 17l8 8L27 8" fill="none" stroke="currentColor" strokeWidth="5" />
            </svg>
          </div>
        </div>
      ) : (
        <div className="gs-in gs-addf">
          <p className="gs-tiny">
            {P.cans} × {F.name} · 33 cl
          </p>
          <div className="gs-addw gs-anton" style={{ "--n": Math.max(8, cta.length) } as Vars} data-fit>
            {cta}
          </div>
          <div className="gs-addrow">
            <b className="gs-anton">{money(P.price)}</b>
            <svg viewBox="0 0 44 32" aria-hidden>
              <path d="M2 16h36M26 4l12 12-12 12" fill="none" stroke="currentColor" strokeWidth="5" />
            </svg>
          </div>
        </div>
      );
    return (
      <div className={`gs-f gs-t-${t.id}`} style={paint(F)}>
        {inner}
      </div>
    );
  };

  // How long a tile waits before it flaps: the wave runs outwards from the picker.
  const from = TILES.find((t) => t.id === "pick");
  const centre = (t: Tile): [number, number] => {
    if (narrow) return t.m ? [t.m[0] * 3 + t.m[2] * 1.5, t.m[1] + t.m[3] / 2] : [0, 0];
    const [c, r] = pos[t.id];
    return [c + t.d[2] / 2, (r + t.d[3] / 2) * 1.5];
  };
  const wait = (t: Tile) => {
    if (!wave || !from) return t.id === "add" ? 0 : 60;
    const [x0, y0] = centre(from);
    const [x, y] = centre(t);
    return Math.round(Math.hypot(x - x0, y - y0) * 78);
  };

  return (
    <div
      ref={root}
      className="gs-root"
      style={{ ...paint(F), "--gs-can": `url("${can}")` } as Vars}
      onPointerMove={onMove}
      onPointerLeave={() => {
        ptr.current.x = 0;
        ptr.current.y = 0;
        ptr.current.has = false;
      }}
      onKeyDown={() => (armed.current = true)}
    >
      <style>{css}</style>

      <header className="gs-nav">
        <a className="gs-logo gs-anton" href="#">
          {BRAND}
          <i className="gs-mark" aria-hidden />
        </a>
        <nav className="gs-links" aria-label="Main">
          <a href="#" aria-current="page">
            Shop
          </a>
          <a href="#">Flavours</a>
          <a href="#">The groves</a>
          <a href="#">Stockists</a>
        </nav>
        <p className="gs-ship">Free shipping on 12 and 24 · pressed Monday, at your door Thursday</p>
        <a className="gs-bag" href="#" aria-label={`Bag, ${bag} ${bag === 1 ? "crate" : "crates"}`}>
          Bag
          <span key={bag} className={bag ? "gs-count gs-anton gs-has" : "gs-count gs-anton"}>
            {bag}
          </span>
        </a>
      </header>

      <div className="gs-board">
        {TILES.map((t, i) => {
          const [c, r] = pos[t.id];
          const v = t.kind === "photo" ? photos[t.id] : faces[t.id];
          const slot: Vars = { "--c": c, "--r": r, "--w": t.d[2], "--h": t.d[3], "--i": i };
          if (t.m) Object.assign(slot, { "--mc": t.m[0], "--mr": t.m[1], "--mw": t.m[2], "--mh": t.m[3] });
          const cls = ["gs-tile", `gs-is-${t.kind}`, t.m ? "" : "gs-nom", up.includes(t.id) ? "gs-up" : ""].filter(Boolean).join(" ");
          const quiet = t.kind === "bars" || t.kind === "photo" || t.kind === "repeat" || t.kind === "name" || t.kind === "brand";
          return (
            <div key={t.id} ref={(n) => void (tileEls.current[t.id] = n)} className={cls} style={slot} data-st={STRIPED.includes(t.id) ? t.id : undefined} aria-hidden={quiet || undefined}>
              {t.kind === "pick" ? (
                <div className="gs-f gs-t-pick">
                  <div className="gs-in gs-pickf">
                    <p className="gs-tiny gs-pk-top">
                      <span>Pick a flavour</span>
                      <span>
                        N° {pad2(fl + 1)} / {pad2(FLAVOURS.length)}
                      </span>
                    </p>
                    <div className="gs-chips" role="radiogroup" aria-label="Flavour">
                      {FLAVOURS.map((f, n) => (
                        <button key={f.name} type="button" role="radio" aria-checked={fl === n} aria-label={f.name} className={fl === n ? "is-on" : ""} style={{ "--ca": f.a, "--cx": f.ax, "--cb": f.b } as Vars} onClick={() => pickFlavour(n)}>
                          <i aria-hidden />
                          <span className="gs-anton">{f.name.slice(0, 2)}</span>
                        </button>
                      ))}
                    </div>
                    <p className="gs-note" key={fl}>
                      <b className="gs-anton">{F.name}</b> {F.note}
                    </p>
                    <div className="gs-packrow">
                      <span className="gs-tiny">Crate of</span>
                      <div className="gs-packs" role="radiogroup" aria-label="Cans in a crate">
                        {PACKS.map((p, n) => (
                          <button key={p.cans} type="button" role="radio" aria-checked={pack === n} className={pack === n ? "gs-anton is-on" : "gs-anton"} onClick={() => pickPack(n)}>
                            {p.cans}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Flap sig={`${v}|${fl}|${t.kind === "price" ? `${pack}|${added}` : t.kind === "add" ? `${pack}|${added}|${cta}` : ""}`} delay={still ? 0 : wait(t)} still={still} onFlip={clack}>
                  {face(t, v)}
                </Flap>
              )}
              {t.kind === "add" ? <button type="button" className="gs-hit" onClick={add} aria-label={`${cta}: ${P.cans} cans of ${F.name}, ${money(P.price)}`} /> : null}
            </div>
          );
        })}
      </div>
      <p className="gs-live" aria-live="polite">
        {added ? `${P.cans} cans of ${F.name} are in your bag.` : ""}
      </p>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:wght@500;600;700&display=swap');

.gs-root {
  --gs-px: 0; --gs-py: 0; --gs-nav: 56px;
  container: gs / inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--b); color: var(--b);
  font-family: "Barlow Condensed", "Arial Narrow", "Helvetica Neue", sans-serif; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.gs-root *, .gs-root *::before, .gs-root *::after { box-sizing: border-box; }
.gs-tiny, .gs-sub, .gs-note, .gs-no, .gs-spec, .gs-ship, .gs-live, .gs-h1, .gs-go { margin: 0; }
.gs-anton { font-family: "Anton", "Arial Narrow", Impact, sans-serif; font-weight: 400; text-transform: uppercase; }
.gs-tiny { font-size: clamp(10px, 6.6cqw, 13.5px); font-weight: 700; text-transform: uppercase; letter-spacing: .09em; line-height: 1.18; }
.gs-live { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
.gs-root a:focus-visible, .gs-root button:focus-visible { outline: 3px solid var(--b); outline-offset: 2px; }

/* The brand's mark: three slanted bars. */
.gs-mark { display: inline-block; width: 1.05em; height: .68em; transform: skewX(-24deg); background: linear-gradient(90deg, currentColor 0 58%, transparent 58%) 0 0 / .35em 100%; }

/* ── nav ───────────────────────────────────────────────────────────────── */
.gs-nav { position: absolute; z-index: 20; inset: 0 0 auto 0; height: var(--gs-nav); display: flex; align-items: center; gap: 36px; padding-left: 22px; background: var(--e); color: var(--b); transition: color .5s; }
.gs-nav a { color: inherit; text-decoration: none; }
.gs-logo { display: inline-flex; align-items: center; gap: 10px; font-size: 28px; line-height: 1; letter-spacing: .01em; }
.gs-logo .gs-mark { color: var(--d); font-size: 24px; transition: color .5s; }
.gs-links { display: flex; gap: 26px; font-size: 16.5px; font-weight: 600; text-transform: uppercase; letter-spacing: .07em; }
.gs-links a { padding: 4px 0; box-shadow: inset 0 0 0 var(--b); transition: box-shadow .25s; }
.gs-links a:hover, .gs-links a[aria-current] { box-shadow: inset 0 -3px 0 var(--d); }
.gs-ship { margin-left: auto; font-size: 14.5px; font-weight: 600; text-transform: uppercase; letter-spacing: .07em; opacity: .62; white-space: nowrap; }
.gs-bag { align-self: stretch; display: inline-flex; align-items: center; gap: 12px; padding: 0 20px 0 24px; background: var(--b); color: var(--e) !important; font-size: 16.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .09em; transition: background .5s; }
.gs-count { display: grid; place-items: center; min-width: 28px; height: 28px; padding: 0 7px; background: var(--e); color: var(--b); font-size: 15px; letter-spacing: 0; transition: background .4s, color .4s; }
.gs-count.gs-has { background: var(--a); color: var(--ax); animation: gs-bump .5s cubic-bezier(.3,1.9,.5,1); }
@keyframes gs-bump { from { transform: scale(.3) rotate(-14deg); } }

/* ── the board ─────────────────────────────────────────────────────────── */
.gs-board { position: absolute; inset: var(--gs-nav) 0 0 0; }
.gs-tile {
  position: absolute; z-index: 1; perspective: 900px;
  left: calc(var(--c) * 12.5%); top: calc(var(--r) * 33.3334%);
  width: calc(var(--w) * 12.5% + .7px); height: calc(var(--h) * 33.3334% + .7px);
  transition: left .82s cubic-bezier(.7,0,.2,1), top .82s cubic-bezier(.7,0,.2,1), transform .4s cubic-bezier(.3,1.5,.5,1), box-shadow .4s, z-index 0s .4s;
}
.gs-tile:hover { z-index: 5; transform: scale(1.035) rotate(-.6deg); box-shadow: 1.1cqi 1.3cqi 0 rgba(6,8,26,.34); transition-delay: 0s; }
.gs-tile.gs-is-pick:hover, .gs-tile.gs-is-head:hover { transform: none; box-shadow: none; z-index: 2; }
.gs-tile.gs-is-can { z-index: 3; box-shadow: .62cqi .75cqi 0 rgba(6,8,26,.42); }
.gs-tile.gs-up { z-index: 8; transform: scale(1.09) rotate(-3deg); box-shadow: 1.6cqi 2cqi 0 rgba(6,8,26,.36); transition-delay: 0s; }
.gs-tile.gs-up + .gs-tile.gs-up, .gs-tile.gs-up ~ .gs-tile.gs-up { transform: scale(1.05) rotate(2.5deg); z-index: 7; }
.gs-hit { position: absolute; inset: 0; z-index: 6; border: 0; padding: 0; background: none; cursor: pointer; }
.gs-is-add:active { transform: scale(.985) !important; transition-duration: .07s; }

/* A split flap: the old top half falls, the new bottom half lands. */
.gs-flap { position: absolute; inset: 0; perspective: 900px; animation: gs-in .6s cubic-bezier(.2,.9,.3,1.15) both; animation-delay: calc(var(--i) * 42ms + 80ms); transform-origin: 50% 0; }
@keyframes gs-in { from { transform: rotateX(-88deg); filter: brightness(.5); } }
.gs-l { position: absolute; inset: 0; overflow: hidden; }
.gs-ob { z-index: 1; clip-path: inset(50% 0 0 0); }
.gs-ot { z-index: 2; clip-path: inset(0 0 50% 0); animation: gs-fall .25s cubic-bezier(.5,0,.9,.5) forwards; backface-visibility: hidden; }
.gs-nb { z-index: 3; clip-path: inset(50% 0 0 0); animation: gs-land .33s .23s cubic-bezier(.2,.8,.3,1) both; backface-visibility: hidden; }
@keyframes gs-fall { to { transform: rotateX(-90deg); filter: brightness(.5); } }
@keyframes gs-land { from { transform: rotateX(90deg); filter: brightness(1.3); } 62% { transform: rotateX(-9deg); filter: none; } to { transform: none; } }
.gs-flap.is-flipping::after { content: ""; position: absolute; z-index: 4; left: 0; right: 0; top: calc(50% - 1px); height: 2px; background: rgba(6,8,26,.4); }

/* ── faces ─────────────────────────────────────────────────────────────── */
.gs-f { position: absolute; inset: 0; overflow: hidden; container: gsf / size; background: var(--bg, var(--e)); color: var(--fg, var(--b)); }
.gs-in { position: absolute; inset: 0; }
.gs-t-brand { --bg: var(--a); --fg: var(--ax); }
.gs-t-bars1 { --bg: var(--c); --f1: var(--b); --f2: var(--e); }
.gs-t-bars2 { --bg: var(--b); --f1: var(--a); --f2: var(--d); }
.gs-t-bars3 { --bg: var(--d); --f1: var(--dx); --f2: var(--a); }
.gs-t-can { --bg: var(--b); --fg: var(--e); --f1: var(--a); --f2: var(--e); }
.gs-t-name { --bg: var(--d); --fg: var(--dx); }
.gs-t-head { --bg: var(--a); --fg: var(--ax); }
.gs-t-photo1 { --bg: var(--e); --fg: var(--b); }
.gs-t-photo2 { --bg: var(--b); --fg: var(--a); }
.gs-t-photo3 { --bg: var(--b); --fg: var(--e); }
.gs-t-stat { --bg: var(--e); --fg: var(--b); }
.gs-t-review { --bg: var(--c); --fg: var(--b); }
.gs-t-ship { --bg: var(--c); --fg: var(--b); }
.gs-t-price { --bg: var(--a); --fg: var(--ax); }
.gs-t-repeat { --bg: var(--e); --fg: var(--b); }
.gs-t-add { --bg: var(--d); --fg: var(--dx); }
.gs-t-pick { --bg: var(--e); --fg: var(--b); transition: color .5s; }

/* brand */
.gs-brand { display: flex; flex-direction: column; justify-content: space-between; padding: 8cqmin; }
.gs-word { font-size: min(calc(158cqw / var(--n, 5)), 52cqh); line-height: .92; letter-spacing: .005em; }
.gs-two { display: flex; justify-content: space-between; align-items: flex-end; }
.gs-two .gs-mark { font-size: 14cqw; }
.gs-brand-b { justify-content: flex-end; gap: 5cqh; }
.gs-brand-b .gs-word { font-size: min(49cqw, 34cqh); line-height: .9; }

/* bars: rows of slanted bars; --gs-o is how far the pointer has pushed this tile's rows */
.gs-rows { inset: 9cqh -45cqw; display: flex; flex-direction: column; gap: 6cqh; transform: skewX(-24deg); }
.gs-rows i { flex: 1; background: linear-gradient(90deg, var(--f1) 0 56%, transparent 56%) 0 0 / 20cqw 100% repeat-x; background-position-x: calc(var(--gs-o, 0) * var(--k, 1) * 1px); }
.gs-rows-0 i:nth-child(2) { background-image: linear-gradient(90deg, var(--f2) 0 56%, transparent 56%); }
.gs-rows-1 { inset: -4cqh -45cqw; }
.gs-rows-1 i { background-image: linear-gradient(90deg, var(--f1) 0 25%, transparent 25% 50%, var(--f2) 50% 75%, transparent 75%); background-size: 62cqw 100%; }
.gs-rows-2 { gap: 3.4cqh; inset: 6cqh -45cqw; }
.gs-rows-2 i { background-size: 14cqw 100%; }
.gs-rows-2 i:nth-child(even) { background-image: linear-gradient(90deg, var(--f2) 0 56%, transparent 56%); }

/* the can */
.gs-canbars { inset: 14cqh -45cqw; gap: 7cqh; }
.gs-canbars i { background-size: 30cqw 100%; }
.gs-no { position: absolute; left: 6cqw; top: 4.5cqw; font-size: 17cqw; line-height: 1; }
.gs-no small { font-size: .42em; vertical-align: .95em; margin-right: .1em; }
.gs-spec { position: absolute; right: 6cqw; bottom: 5.5cqw; text-align: right; font-size: clamp(9px, 3.7cqw, 14px); }
.gs-can { position: absolute; left: 50%; top: 51%; height: 86cqh; aspect-ratio: 779 / 1527; transform: translate(calc(-50% + var(--gs-px) * 3cqw), calc(-50% + var(--gs-py) * 2cqw)) rotate(calc(5deg + var(--gs-px) * 5deg)); filter: drop-shadow(3.2cqw 3.4cqw 0 rgba(4,6,22,.42)); }
.gs-can-in { position: absolute; inset: 0; isolation: isolate; }
.gs-can-in img { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.gs-tint {
  position: absolute; inset: 0; background: var(--a); mix-blend-mode: multiply;
  -webkit-mask: var(--gs-can) center / 100% 100% no-repeat, linear-gradient(to bottom, transparent 5.6%, #000 7.4%, #000 95.6%, transparent 96.8%); -webkit-mask-composite: source-in;
  mask: var(--gs-can) center / 100% 100% no-repeat, linear-gradient(to bottom, transparent 5.6%, #000 7.4%, #000 95.6%, transparent 96.8%); mask-composite: intersect;
}
.gs-can-word { position: absolute; left: 50%; top: 52%; writing-mode: vertical-rl; transform: translate(-50%, -50%) rotate(180deg); font-size: 15.5cqh; line-height: 1; letter-spacing: .01em; color: var(--ax); opacity: .94; white-space: nowrap; }
.gs-can-fl { position: absolute; left: 0; right: 0; bottom: 8.5%; text-align: center; font-size: clamp(7px, 2.5cqh, 15px); font-weight: 700; text-transform: uppercase; letter-spacing: .12em; color: var(--ax); opacity: .9; white-space: nowrap; }

/* the flavour, turned */
.gs-name .gs-tiny { position: absolute; left: 8cqw; top: 8cqw; }
.gs-vert { position: absolute; left: 0; bottom: 4cqw; width: 100cqw; height: calc(100cqh - 30cqw); writing-mode: vertical-rl; transform: rotate(180deg); font-size: min(104cqw, calc((100cqh - 40cqw) / var(--w))); line-height: 100cqw; white-space: nowrap; }

/* headline */
.gs-head { display: flex; flex-direction: column; padding: 5.4cqmin 5.5cqw 5cqmin; }
.gs-h1 { font-size: min(16.4cqw, 27cqh); line-height: 1.03; letter-spacing: .004em; white-space: nowrap; }
.gs-sub { margin-top: 3.6cqh; font-size: clamp(13.5px, 4.9cqw, 19px); font-weight: 600; line-height: 1.2; max-width: 30em; text-wrap: balance; }
.gs-go { margin-top: auto; display: flex; align-items: center; gap: 2.4cqw; }
.gs-go svg { height: 1.7em; width: auto; animation: gs-nod 1.8s cubic-bezier(.5,0,.3,1) infinite; }
.gs-go .gs-mark { margin-left: auto; font-size: 9cqw; color: var(--d); }
@keyframes gs-nod { 0%, 60%, 100% { transform: none; } 30% { transform: translateY(.4em); } }

/* photographs */
.gs-pic { position: absolute; overflow: hidden; isolation: isolate; }
.gs-pic img { position: absolute; inset: -6%; width: 112%; height: 112%; object-fit: cover; display: block; transform: translate(calc(var(--gs-px) * -3%), calc(var(--gs-py) * -3%)); }
.gs-duo img { filter: grayscale(1) contrast(1.25) brightness(1.08); }
.gs-ink-a, .gs-ink-b { position: absolute; inset: 0; }
.gs-ink-a { background: var(--a); mix-blend-mode: multiply; }
.gs-ink-b { background: var(--b); mix-blend-mode: lighten; }
.gs-cap { position: absolute; }
.gs-side { position: absolute; font-size: 9cqw; line-height: 1; }
.gs-photo-1 .gs-pic { inset: 0 0 15cqh 15cqw; }
.gs-photo-1 .gs-cap { left: 15cqw; bottom: 5cqh; }
.gs-photo-1 .gs-side { left: 3.4cqw; bottom: 15cqh; writing-mode: vertical-rl; transform: rotate(180deg); color: var(--d); }
.gs-photo-2 .gs-pic { inset: 0; }
.gs-photo-2 .gs-cap { left: 0; bottom: 8cqh; padding: 2.4cqw 3.4cqw 2.4cqw 7cqw; background: var(--a); color: var(--ax); }
.gs-photo-2 .gs-side { display: none; }
.gs-photo-3 .gs-pic { inset: 13cqh 14cqw 0 0; }
.gs-photo-3 .gs-cap { left: 7cqw; top: 4.2cqh; }
.gs-photo-3 .gs-side { right: 2.6cqw; top: 13cqh; writing-mode: vertical-rl; color: var(--a); }

/* numbers */
.gs-stat { display: flex; flex-direction: column; padding: 8cqmin; }
.gs-stat .gs-tiny { max-width: 11em; }
.gs-num { margin-top: auto; font-size: min(calc((100cqw - 16cqmin - 3px) / var(--em)), 56cqh); line-height: .86; letter-spacing: -.005em; white-space: nowrap; }
.gs-num small { font-size: .44em; margin-left: .05em; }
.gs-foot { margin-top: 3.5cqh; opacity: .8; }
.gs-rate { display: flex; gap: 2cqw; margin-top: 4cqh; transform: skewX(-24deg); transform-origin: 0 100%; }
.gs-rate i { width: 7cqw; height: 9cqh; background: var(--fg); }
.gs-rate i:last-child { background: linear-gradient(90deg, var(--fg) 80%, transparent 80%); box-shadow: inset 0 0 0 max(1px, .7cqw) var(--fg); }
.gs-t-stat .gs-stat::after { content: ""; position: absolute; right: 8cqmin; top: 8cqmin; width: 13cqw; height: 9cqw; transform: skewX(-24deg); background: linear-gradient(90deg, var(--d) 0 58%, transparent 58%) 0 0 / 4.4cqw 100%; }
.gs-t-stat .gs-tiny { max-width: 7.5em; }

/* the flavour, five times */
.gs-repeat { display: flex; flex-direction: column; justify-content: center; padding: 0 7cqw; font-size: min(calc(86cqw / var(--w)), 16.4cqh); line-height: 1.1; white-space: nowrap; }
.gs-repeat span { color: transparent; -webkit-text-stroke: max(1px, .75cqw) var(--fg); }
.gs-repeat span.is-solid { color: var(--fg); -webkit-text-stroke: 0; }

/* the buying tile */
.gs-addf { display: flex; flex-direction: column; justify-content: space-between; padding: 6cqmin 5.5cqw; }
.gs-addw { font-size: min(calc(186cqw / var(--n)), 40cqh); line-height: .95; white-space: nowrap; }
.gs-addrow { display: flex; align-items: center; justify-content: space-between; gap: 4cqw; }
.gs-addrow b { font-size: min(11cqw, 22cqh); line-height: 1; font-weight: 400; }
.gs-addrow svg { height: min(10.5cqw, 20cqh); width: auto; transition: transform .4s cubic-bezier(.3,1.6,.5,1); }
.gs-is-add:hover .gs-addrow svg { transform: translateX(3cqw); }
.gs-addf-done { background: var(--b); color: var(--e); }
.gs-addf-done .gs-tiny { color: var(--a); }
.gs-addf-done .gs-addrow svg { stroke-linecap: square; }

/* the picker (this tile does not flap: you are holding it) */
.gs-pickf { display: flex; flex-direction: column; padding: 6cqmin 5.5cqw; }
.gs-pk-top { display: flex; justify-content: space-between; }
.gs-chips { display: flex; gap: 2.2cqw; height: 35cqh; margin-top: 6.5cqh; }
.gs-chips button { position: relative; flex: 1; min-width: 0; border: 0; padding: 0; overflow: hidden; background: var(--ca); color: var(--cx); cursor: pointer; transition: transform .38s cubic-bezier(.3,1.7,.5,1), box-shadow .3s; }
.gs-chips button i { position: absolute; inset: 12% -40% 46% -40%; transform: skewX(-24deg); background: linear-gradient(90deg, var(--cb) 0 56%, transparent 56%) 0 0 / 5cqw 100%; opacity: .92; }
.gs-chips button span { position: absolute; left: 1.8cqw; bottom: 1.2cqw; font-size: 6.4cqw; line-height: 1; }
.gs-chips button:hover { transform: translateY(-1.4cqh); }
.gs-chips button.is-on { transform: translate(-1cqw, -3cqh); box-shadow: 1.2cqw 3.2cqh 0 var(--b); }
.gs-chips button:active { transform: scale(.94); transition-duration: .07s; }
.gs-note { margin-top: 5cqh; font-size: clamp(13px, 4.5cqw, 17.5px); font-weight: 600; line-height: 1.2; text-wrap: balance; animation: gs-note .4s cubic-bezier(.2,.8,.2,1); }
.gs-note b { font-weight: 400; font-size: 1.12em; margin-right: .3em; letter-spacing: .01em; }
@keyframes gs-note { from { opacity: 0; transform: translateY(6px); } }
.gs-packrow { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 3cqw; }
.gs-packs { display: flex; gap: 1.6cqw; }
.gs-packs button { width: 13cqw; height: 13.5cqh; border: 0; padding: 0; background: none; color: inherit; box-shadow: inset 0 0 0 2px currentColor; font-size: 5.6cqw; line-height: 1; cursor: pointer; transition: background .2s, color .2s, transform .3s cubic-bezier(.3,1.7,.5,1); }
.gs-packs button:hover { transform: translateY(-.8cqh); }
.gs-packs button.is-on { background: var(--b); color: var(--e); box-shadow: none; }

/* short tiles (the phone's strips) */
@container gsf (max-height: 110px) {
  .gs-brand { justify-content: center; align-items: center; padding: 0; }
  .gs-brand .gs-tiny { display: none; }
  .gs-word { font-size: min(calc(150cqw / var(--n, 5)), 62cqh); }
  .gs-rows { inset: 14cqh -45cqw; gap: 10cqh; }
  .gs-stat { flex-direction: row; align-items: center; gap: 5cqw; padding: 0 6cqw; }
  .gs-stat .gs-num { order: -1; margin: 0; font-size: 62cqh; }
  .gs-stat .gs-foot { display: none; }
}

/* ── phone: the same board, recomposed in two columns ──────────────────── */
@container gs (max-width: 1180px) {
  .gs-ship { display: none; }
  .gs-bag { margin-left: auto; }
}
@container gs (max-width: 900px) {
  .gs-links { display: none; }
}
@container gs (max-width: 640px) {
  .gs-root { --gs-nav: 48px; }
  .gs-nav { padding-left: 16px; }
  .gs-logo { font-size: 24px; }
  .gs-logo .gs-mark { font-size: 20px; }
  .gs-bag { padding: 0 14px 0 18px; font-size: 15px; }
  .gs-tile { left: calc(var(--mc) * 50%); top: calc(var(--mr) * 8.33334%); width: calc(var(--mw) * 50% + .7px); height: calc(var(--mh) * 8.33334% + .7px); }
  .gs-tile.gs-nom { display: none; }
  .gs-tile:hover { transform: none; box-shadow: none; }
  .gs-head { padding: 4cqh 5.5cqw; }
  .gs-go { display: none; }
  .gs-sub { margin-top: auto; }
  .gs-h1 { font-size: min(15.8cqw, 29cqh); }
  .gs-sub { font-size: 15.5px; }
  .gs-pickf { padding: 8cqh 5cqw 7cqh; }
  .gs-pk-top, .gs-packrow .gs-tiny { display: none; }
  .gs-chips { height: 32cqh; margin-top: 4cqh; gap: 2cqw; }
  .gs-chips button span { font-size: 5.4cqw; left: 0; right: 0; bottom: auto; top: 50%; transform: translateY(-50%); text-align: center; }
  .gs-chips button i { display: none; }
  .gs-chips button.is-on { transform: translate(-.6cqw, -4cqh); box-shadow: .9cqw 4.4cqh 0 var(--b); }
  .gs-note { margin-top: 0; position: absolute; left: 5cqw; right: 43cqw; bottom: 9cqh; font-size: 14px; line-height: 1.15; }
  .gs-packrow { justify-content: flex-end; }
  .gs-packs button { width: 11cqw; height: 29cqh; font-size: 5cqw; }
  .gs-addf { padding: 9cqh 5.5cqw; }
  .gs-addw { font-size: min(calc(150cqw / var(--n)), 42cqh); }
  .gs-addrow b { font-size: 22cqh; }
  .gs-no { font-size: 22cqw; }
  .gs-spec { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .gs-flap, .gs-note, .gs-count.gs-has, .gs-go svg { animation: none; }
  .gs-tile, .gs-chips button, .gs-packs button, .gs-addrow svg { transition: none; }
  .gs-pic img { transform: none; }
  .gs-can { transform: translate(-50%, -50%) rotate(5deg); }
}
`;
