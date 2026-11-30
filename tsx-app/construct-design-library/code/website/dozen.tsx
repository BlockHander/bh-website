"use client";
// Construct Design · dozen. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=dozen

/**
 * DOZEN · website hero
 *
 * The first screen of a six-week accelerator for solo founders, set like a
 * poster wall: flat blocks of colour on black, one heavy condensed face, and
 * founders photographed in black and white, cut out and pasted onto colour.
 * The headline is modular. Eight blocks (five words, a note, a run of
 * chevrons, a tally of twelve) are laid in three courses like bricks, and
 * they rearrange to say the programme's three acts:
 *   SHIP IT IN TWO WEEKS.  /  SELL TO YOUR FIRST HUNDRED.  /  PITCH IT TO FORTY FUNDS.
 * On each change the blocks slide to their new places and overshoot a little,
 * crossing over one another with a hard shadow; the words roll in from below;
 * the tally recounts; every founder's tile shows what they did in that act.
 * One word is always cut out of a photograph of demo day.
 * The three stat tiles under the headline are the acts: press one. Left
 * alone it walks through them. The pointer shoves the blocks (they lean away
 * and spring back) and pushes the chevrons along. The founders on the bottom
 * row stand taller than their tiles and rise when you point at them.
 *
 * One file, React only. Big Shoulders Display and JetBrains Mono come from
 * Google Fonts (loaded in the CSS).
 *
 *   <Dozen />
 *   <Dozen act={1} onCta={() => router.push("/apply")} />
 *
 * Props
 *   founder1…founder4   black-and-white cut-outs, waist up (alpha, 2:3)   "/design/websites/dozen/founder-1.webp" …
 *   stage               the demo-day photograph the cut-out word shows   "/design/websites/dozen/stage.webp"
 *   brand               the wordmark                                      "Dozen"
 *   cta                 the word on the action tile                       "Apply"
 *   act                 which act it opens on (0 ship, 1 sell, 2 pitch)   0
 *   onCta               called when the action tile is pressed
 *   sound               a knock as the blocks land, a tick per act        true
 *
 * Keyboard: the three acts are buttons (aria-pressed), the action tile is a
 * button. Sound starts only after a first click or key press and is silent
 * while the gallery is muted (html[data-cd-mute="1"]).
 * Fills its container's width; height is var(--design-h, 100svh), never under
 * 640px. Under 640px wide it is recomposed as a two-column board. Paused off
 * screen. Reduced motion: the blocks change place at once and nothing moves
 * by itself. The "sent" state of the action tile clears itself after 1.9 s
 * so the next visitor can try it.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";

type Props = {
  founder1?: string;
  founder2?: string;
  founder3?: string;
  founder4?: string;
  stage?: string;
  brand?: string;
  cta?: string;
  act?: number;
  onCta?: () => void;
  sound?: boolean;
};

// The eight blocks of the headline. A–E carry a word; X1 is the note, X2 the chevrons, X3 the tally.
type Id = "A" | "B" | "C" | "D" | "E" | "X1" | "X2" | "X3";
const BLOCKS: Id[] = ["A", "B", "C", "D", "E", "X1", "X2", "X3"];
// How wide each word sets in Big Shoulders Display 900, in ems (measured once, so the courses can be laid without reading the DOM).
const EM: Record<string, number> = { SHIP: 1.66, IT: 0.649, IN: 0.773, TWO: 1.706, "WEEKS.": 2.837, SELL: 1.686, TO: 0.906, YOUR: 1.896, FIRST: 2.006, "HUNDRED.": 3.64, PITCH: 2.085, FORTY: 2.259, "FUNDS.": 2.655 };
// An act: its three courses (a block with its word, or a filler with its share of what is left), and what the rest of the page says.
type Course = [Id, string | number][];
type Act = { name: string; weeks: string; note: string; rows: [Course, Course, Course]; num: string; em: number; unit: string; cap: string; tally: number; tallyCap: string };
const ACTS: Act[] = [
  {
    name: "Ship",
    weeks: "Weeks 1–2",
    note: "One feature, one page, live in public by day 14. No decks, no stealth mode.",
    rows: [
      [["A", "SHIP"], ["B", "IT"], ["X1", 1]],
      [["X2", 1], ["C", "IN"], ["D", "TWO"]],
      [["E", "WEEKS."], ["X3", 1]],
    ],
    num: "11",
    em: 0.548,
    unit: "days",
    cap: "Median time from first call to a live product",
    tally: 12,
    tallyCap: "of 12 shipped by day 14",
  },
  {
    name: "Sell",
    weeks: "Weeks 3–5",
    note: "Cold emails, real invoices, a price on day one. We sit in on the calls.",
    rows: [
      [["A", "SELL"], ["C", "TO"], ["X2", 1]],
      [["B", "YOUR"], ["D", "FIRST"], ["X3", 1]],
      [["X1", 1], ["E", "HUNDRED."]],
    ],
    num: "8.4K",
    em: 1.758,
    unit: "€ / month",
    cap: "Median revenue on the last day of week five",
    tally: 9,
    tallyCap: "of 12 passed 100 customers",
  },
  {
    name: "Pitch",
    weeks: "Week 6",
    note: "Demo day in Lisbon, streamed. Forty funds in the room, four minutes each.",
    rows: [
      [["D", "PITCH"], ["B", "IT"], ["X3", 1]],
      [["C", "TO"], ["A", "FORTY"], ["X1", 1]],
      [["E", "FUNDS."], ["X2", 1]],
    ],
    num: "14M",
    em: 1.53,
    unit: "€ raised",
    cap: "By 96 alumni since 2022. 71 are still trading",
    tally: 7,
    tallyCap: "of 12 closed a round in 60 days",
  },
];
// Cohort 08, and what each of them did in each act.
const FOUNDERS = [
  { name: "Inês Carvalho", co: "Mesa · bookings", did: ["Live in 9 days", "131 customers", "Raised €750k"] },
  { name: "Tomás Reyes", co: "Second Act · jobs", did: ["Live in 13 days", "97 customers", "Profitable, no round"] },
  { name: "Adaeze Okafor", co: "Fieldnote · site reports", did: ["Live in 8 days", "212 customers", "Raised €900k"] },
  { name: "Karim Haddad", co: "Loop · shop returns", did: ["Live in 12 days", "104 customers", "Raised €1.1M"] },
];
const PAD = 0.105; // side padding of a word block, in ems
const HOLD = 4600; // how long it stays on an act when left alone

type Box = { x: number; y: number; w: number; h: number; word: string | null; row: number; order: number };
type AudioWin = Window & { webkitAudioContext?: typeof AudioContext };
type Vars = CSSProperties & Record<`--${string}`, string | number>;

/** Lay the three courses of an act into a zone W × H: words at their natural width, fillers share the rest. */
function compose(act: number, W: number, H: number, g: number): { f: number; boxes: Record<Id, Box> } {
  const rowH = (H - 2 * g) / 3;
  const minFill = Math.min(rowH * 0.9, W * 0.11);
  // One type size for all three acts: as tall as a course allows, and no wider than the fullest course.
  let f = rowH * 0.93;
  for (const a of ACTS)
    for (const row of a.rows) {
      let em = 0;
      let fills = 0;
      for (const [, v] of row) {
        if (typeof v === "string") em += EM[v] + 2 * PAD;
        else fills++;
      }
      f = Math.min(f, (W - (row.length - 1) * g - fills * minFill) / em);
    }
  const boxes = {} as Record<Id, Box>;
  let order = 0;
  ACTS[act].rows.forEach((row, r) => {
    let fixed = (row.length - 1) * g;
    let share = 0;
    for (const [, v] of row) {
      if (typeof v === "string") fixed += (EM[v] + 2 * PAD) * f;
      else share += v;
    }
    let x = 0;
    for (const [id, v] of row) {
      const w = typeof v === "string" ? (EM[v] + 2 * PAD) * f : ((W - fixed) * v) / share;
      boxes[id] = { x, y: r * (rowH + g), w, h: rowH, word: typeof v === "string" ? v : null, row: r, order: order++ };
      x += w + g;
    }
  });
  return { f, boxes };
}

export default function Dozen({
  founder1 = "/design/websites/dozen/founder-1.webp",
  founder2 = "/design/websites/dozen/founder-2.webp",
  founder3 = "/design/websites/dozen/founder-3.webp",
  founder4 = "/design/websites/dozen/founder-4.webp",
  stage = "/design/websites/dozen/stage.webp",
  brand = "Dozen",
  cta = "Apply",
  act: actProp = 0,
  onCta,
  sound = true,
}: Props) {
  const start = Math.max(0, Math.min(ACTS.length - 1, Math.round(actProp)));
  const root = useRef<HTMLDivElement>(null);
  const zone = useRef<HTMLHeadingElement>(null);
  const inner = useRef<Record<string, HTMLDivElement | null>>({});
  const boxesRef = useRef<Record<Id, Box> | null>(null);
  const ptr = useRef({ x: -9999, y: -9999, on: false, lastX: 0, push: 0 });
  const audio = useRef<AudioContext | null>(null);
  const armed = useRef(false);
  const timers = useRef<number[]>([]);
  const holdT = useRef(0);
  const sentT = useRef(0);
  const actRef = useRef(start);
  const [act, setAct] = useState(start);
  const [size, setSize] = useState({ w: 980, h: 540, g: 6 });
  const [live, setLive] = useState(false); // the blocks only animate once they have been measured
  const [still, setStill] = useState(false);
  const [seen, setSeen] = useState(true);
  const [held, setHeld] = useState(false); // someone picked an act: stop walking for a while
  const [moving, setMoving] = useState(false);
  const [sent, setSent] = useState(false);

  const play = useCallback(
    (kind: "land" | "tick" | "send", at = 0) => {
      if (!sound || !armed.current || document.documentElement.dataset.cdMute === "1") return;
      try {
        if (!audio.current) {
          const AC = window.AudioContext || (window as AudioWin).webkitAudioContext;
          if (!AC) return;
          audio.current = new AC();
        }
        const ctx = audio.current;
        if (ctx.state === "suspended") void ctx.resume();
        const t = ctx.currentTime + at;
        const note = (type: OscillatorType, f0: number, f1: number, peak: number, len: number, d = 0) => {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = type;
          o.frequency.setValueAtTime(f0, t + d);
          o.frequency.exponentialRampToValueAtTime(f1, t + d + len);
          g.gain.setValueAtTime(0.0001, t + d);
          g.gain.exponentialRampToValueAtTime(peak, t + d + 0.004);
          g.gain.exponentialRampToValueAtTime(0.0001, t + d + len);
          o.connect(g).connect(ctx.destination);
          o.start(t + d);
          o.stop(t + d + len + 0.01);
        };
        if (kind === "land") {
          // A block of wood set down: a low knock under a short click.
          note("sine", 168 + Math.random() * 30, 84, 0.055, 0.06);
          note("triangle", 1250, 700, 0.016, 0.014);
        } else if (kind === "tick") note("square", 880, 660, 0.018, 0.03);
        else {
          note("sine", 523, 520, 0.045, 0.06);
          note("sine", 784, 780, 0.045, 0.06, 0.08);
          note("sine", 1046, 1040, 0.035, 0.06, 0.16);
        }
      } catch {
        /* no audio */
      }
    },
    [sound],
  );

  // Measure the headline's zone; pause off screen.
  useEffect(() => {
    const el = root.current;
    const z = zone.current;
    if (!el || !z) return;
    setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const fit = () => setSize({ w: z.clientWidth, h: z.clientHeight, g: el.clientWidth <= 640 ? 4 : 6 });
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(z);
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting));
    io.observe(el);
    const t = window.setTimeout(() => setLive(true), 80);
    return () => {
      ro.disconnect();
      io.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  const { f, boxes } = compose(act, size.w, size.h, size.g);
  useEffect(() => {
    boxesRef.current = boxes;
  });

  const go = useCallback(
    (n: number) => {
      if (actRef.current === n) return;
      actRef.current = n;
      setAct(n);
      setMoving(true);
      timers.current.forEach((t) => window.clearTimeout(t));
      timers.current = [window.setTimeout(() => setMoving(false), 1050)];
      // The blocks land one after another.
      play("land", 0.34);
      play("land", 0.45);
      play("land", 0.6);
    },
    [play],
  );

  // Left alone, it walks through the acts.
  useEffect(() => {
    if (still || held || !seen || !live) return;
    const t = window.setTimeout(() => go((act + 1) % ACTS.length), HOLD);
    return () => window.clearTimeout(t);
  }, [act, still, held, seen, live, go]);

  // The gallery's control (or a parent) can set the act from outside.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    go(start);
  }, [start, go]);

  // The pointer shoves the blocks: each leans away from it and springs back. It also pushes the chevrons along.
  useEffect(() => {
    if (!seen) return;
    const z = zone.current;
    if (!z) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s: Record<string, { x: number; y: number; r: number }> = {};
    for (const id of BLOCKS) s[id] = { x: 0, y: 0, r: 0 };
    let raf = 0;
    let last = performance.now();
    let chev = 0;
    let vel = calm ? 0 : 26;
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000) || 0.016;
      last = now;
      const p = ptr.current;
      const bx = boxesRef.current;
      if (bx)
        for (const id of BLOCKS) {
          const b = bx[id];
          const el = inner.current[id];
          if (!b || !el) continue;
          let tx = 0;
          let ty = 0;
          let tr = 0;
          if (p.on && !calm) {
            const dx = b.x + b.w / 2 - p.x;
            const dy = b.y + b.h / 2 - p.y;
            const reach = b.h * 1.5 + b.w * 0.25;
            const d = Math.hypot(dx, dy) || 1;
            const k = Math.max(0, 1 - d / reach);
            tx = (dx / d) * k * 14;
            ty = (dy / d) * k * 10;
            tr = (dx / reach) * k * 2.2;
          }
          const q = s[id];
          q.x += (tx - q.x) * 0.14;
          q.y += (ty - q.y) * 0.14;
          q.r += (tr - q.r) * 0.14;
          el.style.transform = Math.abs(q.x) + Math.abs(q.y) + Math.abs(q.r) < 0.02 ? "" : `translate3d(${q.x.toFixed(2)}px, ${q.y.toFixed(2)}px, 0) rotate(${q.r.toFixed(2)}deg)`;
        }
      // The chevrons run on, and take a shove from the pointer.
      vel += p.push;
      p.push = 0;
      vel += ((calm ? 0 : 26) - vel) * Math.min(1, dt * 1.6);
      chev += vel * dt;
      inner.current.X2?.style.setProperty("--dz-o", chev.toFixed(1));
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [seen]);

  useEffect(
    () => () => {
      timers.current.forEach((t) => window.clearTimeout(t));
      window.clearTimeout(holdT.current);
      window.clearTimeout(sentT.current);
      void audio.current?.close();
    },
    [],
  );

  const pick = (n: number) => {
    armed.current = true;
    play("tick");
    setHeld(true);
    window.clearTimeout(holdT.current);
    holdT.current = window.setTimeout(() => setHeld(false), 14000);
    go(n);
  };
  const send = () => {
    armed.current = true;
    play("send");
    setSent(true);
    onCta?.();
    // Demo only: clear the "sent" state so the next visitor can try it.
    window.clearTimeout(sentT.current);
    sentT.current = window.setTimeout(() => setSent(false), 1900);
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const z = zone.current;
    if (!z || e.pointerType !== "mouse") return;
    const r = z.getBoundingClientRect();
    const k = r.width ? z.clientWidth / r.width : 1; // the gallery may show it scaled
    const p = ptr.current;
    p.x = (e.clientX - r.left) * k;
    p.y = (e.clientY - r.top) * k;
    const inside = p.x > -40 && p.y > -40 && p.x < z.clientWidth + 40 && p.y < z.clientHeight + 40;
    if (inside && p.on) p.push += Math.max(-40, Math.min(40, e.clientX - p.lastX)) * 2.4;
    p.on = inside;
    p.lastX = e.clientX;
    const el = root.current;
    if (el) {
      const rr = el.getBoundingClientRect();
      el.style.setProperty("--dz-px", ((e.clientX - rr.left) / rr.width - 0.5).toFixed(3));
      el.style.setProperty("--dz-py", ((e.clientY - rr.top) / rr.height - 0.5).toFixed(3));
    }
  };

  const A = ACTS[act];
  const BRAND = brand.toUpperCase();
  const faces = [founder1, founder4, founder3, founder2];
  const said = "Ship it in two weeks. Sell to your first hundred. Pitch it to forty funds.";

  return (
    <div
      ref={root}
      className={["dz-root", live ? "dz-live" : "", moving ? "dz-moving" : "", sent ? "dz-sent" : ""].filter(Boolean).join(" ")}
      style={{ "--dz-stage": `url("${stage}")` } as Vars}
      onPointerMove={onMove}
      onPointerLeave={() => (ptr.current.on = false)}
      onKeyDown={() => (armed.current = true)}
    >
      <style>{css}</style>
      <div className="dz-stage">
        <header className="dz-nav">
          <a className="dz-logo" href="#">
            <span className="dz-dots" aria-hidden>
              {Array.from({ length: 12 }, (_, i) => (
                <i key={i} />
              ))}
            </span>
            {BRAND}
          </a>
          <nav className="dz-links" aria-label="Main">
            <a href="#">Programme</a>
            <a href="#">Cohort 08</a>
            <a href="#">Mentors</a>
            <a href="#">Terms</a>
          </nav>
          <p className="dz-close">
            <i aria-hidden /> Cohort 09 · applications close 14 December
          </p>
          <a className="dz-navcta" href="#">
            {cta}
          </a>
        </header>

        {/* The modular headline: eight blocks in three courses. */}
        <h1 ref={zone} className="dz-head" aria-label={said} style={{ "--dz-f": `${f.toFixed(2)}px` } as Vars}>
          {BLOCKS.map((id) => {
            const b = boxes[id];
            return (
              <div
                key={id}
                className={`dz-b dz-b-${id}${b.word ? " is-word" : ""}`}
                aria-hidden
                style={{ left: `${b.x.toFixed(1)}px`, top: `${b.y.toFixed(1)}px`, width: `${b.w.toFixed(1)}px`, height: `${b.h.toFixed(1)}px`, zIndex: 10 - b.order + (id.length > 1 ? 0 : 10), "--o": b.order } as Vars}
              >
                <div className="dz-bi" ref={(n) => void (inner.current[id] = n)}>
                  {b.word ? (
                    <span key={b.word} className="dz-w">
                      {b.word}
                    </span>
                  ) : null}
                  {id === "X1" ? (
                    <div className="dz-note" key={act}>
                      <span className="dz-idx">
                        {`0${act + 1}`}
                        <small>/03</small>
                      </span>
                      <span className="dz-say">
                        <span className="dz-wk">{A.weeks}</span>
                        <span className="dz-line">{A.note}</span>
                      </span>
                    </div>
                  ) : null}
                  {id === "X2" ? (
                    <span className="dz-chev">
                      <i />
                      <i />
                    </span>
                  ) : null}
                  {id === "X3" ? (
                    <div className="dz-tally">
                      <span className="dz-bars">
                        {Array.from({ length: 12 }, (_, i) => (
                          <i key={i} className={i < A.tally ? "is-in" : ""} style={{ "--i": i } as Vars} />
                        ))}
                      </span>
                      <span className="dz-tcap">
                        <b>{String(A.tally).padStart(2, "0")}</b> {A.tallyCap}
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            );
          })}
        </h1>

        {/* The cohort wall. */}
        <section className="dz-wall" aria-label="Founders of cohort 08">
          {FOUNDERS.map((p, i) => (
            <article key={p.name} className={`dz-who dz-who-${i}`}>
              <img src={faces[i]} alt="" draggable={false} />
              <span className="dz-did" key={act}>
                {p.did[act]}
              </span>
              <p className="dz-id">
                <b>{p.name}</b>
                <span>{p.co}</span>
              </p>
            </article>
          ))}
        </section>

        <section className="dz-intro">
          <p className="dz-kick">For solo founders · Lisbon + remote</p>
          <p className="dz-lede">
            <span>Twelve solo founders.</span> <span>Six weeks.</span> <span>One stage.</span>
          </p>
          <p className="dz-body">
            {brand} puts €30k into your company for 3% and sits beside you while you ship, sell and pitch. Lisbon and remote. No lectures.
          </p>
        </section>

        {/* The three acts: stats, and the switch for the headline. */}
        <div className="dz-acts" role="group" aria-label="The programme in three acts">
          {ACTS.map((a, n) => (
            <button key={a.name} type="button" className={n === act ? "dz-act is-on" : "dz-act"} aria-pressed={n === act} onClick={() => pick(n)}>
              <span className="dz-act-top">
                <b>
                  0{n + 1} {a.name}
                </b>
                <span>{a.weeks}</span>
              </span>
              <span className="dz-num" style={{ "--em": a.em } as Vars}>
                {a.num}
              </span>
              <span className="dz-unit">{a.unit}</span>
              <span className="dz-cap">{a.cap}</span>
              {n === act && !held && !still && live ? <i className="dz-prog" key={`${act}${seen}`} /> : null}
            </button>
          ))}
        </div>

        <button type="button" className="dz-apply" onClick={send}>
          <span className="dz-ap-top">
            <span>Cohort 09 · starts 12 January</span>
            <span>12 seats</span>
          </span>
          <span className="dz-ap-word">
            <span>{cta}</span>
            <svg viewBox="0 0 64 44" aria-hidden>
              <path d="M2 22h54M38 4l18 18-18 18" fill="none" stroke="currentColor" strokeWidth="8" />
            </svg>
          </span>
          <span className="dz-ap-bot" aria-live="polite">
            {sent ? "Started. We reply within 48 hours." : "Ten minutes, no deck. Closes 14 December."}
          </span>
        </button>
      </div>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@600;800;900&family=JetBrains+Mono:wght@500;700&display=swap');

.dz-root {
  --dz-k: #0b0b0e; --dz-k2: #17171c; --dz-w: #ffffff; --dz-g: #19b85c; --dz-p: #ff9ccf; --dz-c: #2a3cff;
  --dz-px: 0; --dz-py: 0; --dz-gap: 6px;
  container: dz / inline-size;
  position: relative; isolation: isolate; overflow: hidden;
  width: 100%; height: var(--design-h, 100svh); min-height: 640px;
  background: var(--dz-k); color: var(--dz-w);
  font-family: "JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace; font-weight: 500;
  -webkit-font-smoothing: antialiased; user-select: none; -webkit-user-select: none;
}
.dz-root *, .dz-root *::before, .dz-root *::after { box-sizing: border-box; }
.dz-root a:focus-visible, .dz-root button:focus-visible { outline: 3px solid var(--dz-w); outline-offset: 3px; }
.dz-logo, .dz-w, .dz-idx, .dz-num, .dz-lede, .dz-id b, .dz-ap-word, .dz-act-top b, .dz-navcta, .dz-tcap b { font-family: "Big Shoulders Display", "Arial Narrow", Impact, sans-serif; font-weight: 900; text-transform: uppercase; }

.dz-stage {
  position: absolute; inset: 0; display: grid; gap: var(--dz-gap); padding: 0 var(--dz-gap) var(--dz-gap);
  grid-template-columns: minmax(0, 372fr) minmax(0, 602fr) minmax(0, 442fr); grid-template-rows: 56px minmax(0, 540fr) minmax(0, 286fr);
  grid-template-areas: "nav nav nav" "head head wall" "intro acts apply";
}

/* ── nav ───────────────────────────────────────────────────────────────── */
.dz-nav { grid-area: nav; display: flex; align-items: center; gap: 34px; padding: 0 0 0 14px; }
.dz-nav a { color: inherit; text-decoration: none; }
.dz-logo { display: inline-flex; align-items: center; gap: 11px; font-size: 29px; line-height: 1; letter-spacing: .02em; }
.dz-dots { display: grid; grid-template-columns: repeat(4, 5px); gap: 2.5px; }
.dz-dots i { width: 5px; height: 5px; background: var(--dz-g); }
.dz-links { display: flex; gap: 26px; font-size: 12.5px; text-transform: uppercase; letter-spacing: .08em; }
.dz-links a { opacity: .66; transition: opacity .2s; }
.dz-links a:hover { opacity: 1; }
.dz-close { margin: 0 0 0 auto; display: flex; align-items: center; gap: 9px; font-size: 12.5px; text-transform: uppercase; letter-spacing: .08em; white-space: nowrap; }
.dz-close i { width: 8px; height: 8px; background: var(--dz-g); animation: dz-blink 1.6s steps(2, jump-none) infinite; }
@keyframes dz-blink { 50% { opacity: .2; } }
.dz-navcta { align-self: center; display: grid; place-items: center; height: 36px; padding: 0 20px; background: var(--dz-w); color: var(--dz-k) !important; font-size: 20px; letter-spacing: .04em; transition: background .2s, transform .3s cubic-bezier(.3,1.6,.5,1); }
.dz-navcta:hover { background: var(--dz-g); transform: translateY(-2px); }

/* ── the headline ──────────────────────────────────────────────────────── */
.dz-head { grid-area: head; position: relative; margin: 0; min-width: 0; min-height: 0; font-size: var(--dz-f); font-weight: 900; }
.dz-b { position: absolute; }
.dz-live .dz-b {
  transition: left .78s cubic-bezier(.3,1.32,.42,1), top .78s cubic-bezier(.3,1.32,.42,1), width .78s cubic-bezier(.3,1.32,.42,1), height .5s;
  transition-delay: calc(var(--o) * 46ms);
}
.dz-bi { position: absolute; inset: 0; overflow: hidden; background: var(--bg, transparent); color: var(--fg, var(--dz-w)); will-change: transform; transition: box-shadow .3s; }
.dz-moving .dz-bi { box-shadow: 10px 12px 0 rgba(0,0,0,.42); }
.dz-b-A { --bg: var(--dz-g); --fg: var(--dz-k); }
.dz-b-B { --bg: var(--dz-p); --fg: var(--dz-k); }
.dz-b-C { --bg: var(--dz-w); --fg: var(--dz-k); }
.dz-b-D { --bg: var(--dz-c); --fg: var(--dz-w); }
.dz-b-X2 { --bg: var(--dz-k2); }
.dz-b-X3 { --bg: var(--dz-p); --fg: var(--dz-k); }
.dz-w {
  position: absolute; left: .105em; top: 50%; line-height: 1; white-space: nowrap; letter-spacing: 0;
  transform: translateY(-51%); animation: dz-roll .7s cubic-bezier(.3,1.3,.42,1) both; animation-delay: calc(var(--o) * 46ms + 150ms);
}
@keyframes dz-roll { from { transform: translateY(75%); } }
/* One word is cut out of the demo-day photograph. */
.dz-b-E .dz-w {
  color: transparent; background: var(--dz-stage) calc(50% + var(--dz-px) * 5%) calc(57% + var(--dz-py) * 5%) / 215% auto no-repeat;
  -webkit-background-clip: text; background-clip: text; filter: contrast(.6) brightness(1.62);
}

/* the note */
.dz-note { position: absolute; inset: 0; display: flex; align-items: center; gap: .12em; padding: 0 0 0 .13em; animation: dz-up .6s .25s cubic-bezier(.2,.8,.2,1) both; }
.dz-say { display: flex; flex-direction: column; min-width: 0; }
@keyframes dz-up { from { opacity: 0; transform: translateY(14px); } }
.dz-idx { flex: none; font-size: .8em; line-height: .8; color: transparent; -webkit-text-stroke: 2px var(--dz-w); letter-spacing: .01em; }
.dz-idx small { font-size: .26em; -webkit-text-stroke: 0; color: var(--dz-w); letter-spacing: .04em; margin-left: .2em; }
.dz-wk { font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: .1em; color: var(--dz-g); }
.dz-line { margin-top: 8px; max-width: 24em; font-size: 13px; font-weight: 500; line-height: 1.45; letter-spacing: 0; text-transform: none; color: rgba(255,255,255,.82); text-wrap: pretty; }

/* the chevrons: two rows of slanted bars that meet in a point */
.dz-chev { position: absolute; inset: 0; display: grid; grid-template-rows: 1fr 1fr; }
.dz-chev i { margin: 0 -60%; background: linear-gradient(90deg, var(--dz-g) 0 46%, transparent 46%) 0 0 / .62em 100% repeat-x; background-position-x: calc(var(--dz-o, 0) * 1px); transform: skewX(38deg); }
.dz-chev i + i { transform: skewX(-38deg); }

/* the tally of twelve */
.dz-tally { position: absolute; inset: 0; display: flex; flex-direction: column; justify-content: space-between; padding: .12em .12em .1em; }
.dz-bars { flex: 1; display: grid; grid-template-columns: repeat(12, 1fr); gap: max(2px, .035em); min-height: 0; }
.dz-bars i { box-shadow: inset 0 0 0 max(1.5px, .013em) var(--dz-k); transform-origin: 50% 100%; transition: background-color .01s linear calc(var(--i) * 34ms + 380ms); }
.dz-bars i.is-in { background: var(--dz-k); }
.dz-tcap { margin-top: .08em; font-size: 11.5px; font-weight: 700; line-height: 1.2; letter-spacing: .06em; text-transform: uppercase; text-wrap: balance; }
.dz-tcap b { font-size: 1.5em; letter-spacing: .02em; margin-right: .15em; }

/* ── the cohort wall ───────────────────────────────────────────────────── */
.dz-wall { grid-area: wall; display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: var(--dz-gap); min-height: 0; }
.dz-who { position: relative; min-height: 0; background: var(--bg); color: var(--dz-k); }
.dz-who-0 { --bg: var(--dz-g); }
.dz-who-1 { --bg: var(--dz-w); }
.dz-who-2 { --bg: var(--dz-p); z-index: 2; }
.dz-who-3 { --bg: var(--dz-c); z-index: 2; }
.dz-who img { position: absolute; right: -6%; bottom: 0; height: 104%; width: auto; max-width: none; display: block; transform-origin: 50% 100%; transition: transform .5s cubic-bezier(.3,1.5,.45,1); pointer-events: none; clip-path: inset(-40% 0 0 0); }
.dz-who-0 img, .dz-who-1 img { height: 99%; clip-path: inset(0); }
.dz-who-2 img, .dz-who-3 img { height: 113%; right: -24%; }
.dz-who:hover img { transform: scale(1.06); }
.dz-did { position: absolute; left: 10px; top: 10px; z-index: 2; padding: 5px 8px 4px; background: var(--dz-k); color: var(--dz-w); font-size: 11px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; white-space: nowrap; animation: dz-chip .5s cubic-bezier(.3,1.4,.45,1) both; animation-delay: calc(var(--n, 0) * 70ms + 300ms); }
.dz-who-1 .dz-did { --n: 1; } .dz-who-2 .dz-did { --n: 2; } .dz-who-3 .dz-did { --n: 3; }
@keyframes dz-chip { from { clip-path: inset(0 100% 0 0); transform: translateX(-8px); } to { clip-path: inset(0); } }
.dz-id { position: absolute; left: 0; bottom: 0; z-index: 2; margin: 0; padding: 7px 10px 7px; background: var(--dz-k); color: var(--dz-w); display: grid; gap: 2px; max-width: 100%; }
.dz-id b { font-size: 21px; line-height: 1; letter-spacing: .02em; font-weight: 800; white-space: nowrap; }
.dz-id span { font-size: 10.5px; letter-spacing: .02em; opacity: .8; white-space: nowrap; }
.dz-who-0 .dz-id, .dz-who-1 .dz-id { max-width: 66%; }

/* ── the bottom band ───────────────────────────────────────────────────── */
.dz-intro { grid-area: intro; display: flex; flex-direction: column; padding: 14px 20px 12px 14px; min-height: 0; }
.dz-kick { margin: 0 0 12px; font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--dz-g); white-space: nowrap; }
.dz-lede { margin: 0; font-size: clamp(26px, 2.7cqi, 44px); line-height: .96; letter-spacing: .005em; font-weight: 800; }
.dz-lede span { display: block; white-space: nowrap; }
.dz-body { margin: auto 0 0; font-size: 13px; line-height: 1.5; color: rgba(255,255,255,.8); text-wrap: pretty; }

.dz-acts { grid-area: acts; display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--dz-gap); min-height: 0; }
.dz-act {
  position: relative; container-type: size; display: flex; flex-direction: column; align-items: flex-start; min-width: 0; min-height: 0; padding: 14px 14px 13px; border: 0; cursor: pointer; text-align: left; overflow: hidden;
  background: none; color: var(--dz-w); box-shadow: inset 0 0 0 2px rgba(255,255,255,.26); font: inherit;
  transition: background .25s, color .25s, box-shadow .25s, transform .45s cubic-bezier(.3,1.6,.45,1);
}
.dz-act:hover { box-shadow: inset 0 0 0 2px var(--dz-w); }
.dz-act.is-on { background: var(--dz-w); color: var(--dz-k); box-shadow: 0 8px 0 var(--dz-g); transform: translateY(-8px); }
.dz-act:active { transform: translateY(-2px) scale(.985); transition-duration: .07s; }
.dz-act-top { display: flex; justify-content: space-between; align-items: baseline; width: 100%; gap: 8px; font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.dz-act-top b { font-size: 24px; line-height: 1; letter-spacing: .03em; }
.dz-act-top span { opacity: .7; }
.dz-num { margin-top: auto; font-size: min(calc((100cqw - 26px) / var(--em)), 52cqh); line-height: .84; letter-spacing: 0; }
.dz-unit { margin-top: 6px; font-size: 11.5px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; }
.dz-cap { margin-top: 5px; font-size: 11.5px; line-height: 1.35; opacity: .72; min-height: 2.7em; text-wrap: pretty; }
.dz-prog { position: absolute; left: 0; top: 0; height: 5px; width: 100%; background: var(--dz-g); transform-origin: 0 50%; animation: dz-prog ${HOLD}ms linear both; }
@keyframes dz-prog { from { transform: scaleX(0); } }

.dz-apply {
  grid-area: apply; position: relative; display: flex; flex-direction: column; justify-content: space-between; min-width: 0; min-height: 0; padding: 14px 16px 13px; border: 0; cursor: pointer; text-align: left; overflow: hidden;
  background: var(--dz-g); color: var(--dz-k); font: inherit; container-type: size;
  transition: background .25s, transform .4s cubic-bezier(.3,1.6,.45,1), box-shadow .3s;
}
.dz-apply:hover { transform: translate(-4px, -5px); box-shadow: 8px 10px 0 var(--dz-w); }
.dz-apply:active { transform: scale(.985); transition-duration: .07s; box-shadow: none; }
.dz-ap-top { display: flex; justify-content: space-between; gap: 10px; font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; white-space: nowrap; }
.dz-ap-word { display: flex; align-items: center; justify-content: space-between; gap: 4cqw; font-size: min(31cqw, 62cqh); line-height: .8; letter-spacing: .005em; }
.dz-ap-word svg { height: .56em; width: auto; flex: none; transition: transform .45s cubic-bezier(.3,1.6,.45,1); }
.dz-apply:hover .dz-ap-word svg { transform: translateX(-2cqw); }
.dz-sent .dz-ap-word svg { animation: dz-fly .9s cubic-bezier(.5,0,.2,1); }
@keyframes dz-fly { 45% { transform: translateX(60cqw); opacity: 1; } 46% { transform: translateX(-120cqw); opacity: 0; } 47% { opacity: 1; } to { transform: none; } }
.dz-ap-bot { font-size: 12.5px; font-weight: 700; letter-spacing: .02em; }

/* ── narrower ──────────────────────────────────────────────────────────── */
@container dz (max-width: 1180px) {
  .dz-links { display: none; }
  .dz-kick { font-size: 10.5px; letter-spacing: .04em; }
  .dz-line { font-size: 12px; }
  .dz-id span { display: none; }
  .dz-cap { display: none; }
}
/* Phone: a two-column board. Headline, the line, the acts, two founders, the action. */
@container dz (max-width: 640px) {
  .dz-root { --dz-gap: 4px; }
  .dz-stage { grid-template-columns: 1fr 1fr; grid-template-rows: 48px minmax(0, 300fr) auto minmax(0, 112fr) minmax(0, 168fr) minmax(0, 120fr); grid-template-areas: "nav nav" "head head" "intro intro" "acts acts" "wall wall" "apply apply"; }
  .dz-nav { padding-left: 10px; gap: 12px; }
  .dz-logo { font-size: 26px; }
  .dz-close { display: none; }
  .dz-navcta { margin-left: auto; height: 32px; padding: 0 16px; font-size: 18px; }
  .dz-note { flex-direction: column; align-items: flex-start; justify-content: center; padding-left: .12em; gap: 0; }
  .dz-idx { font-size: .62em; -webkit-text-stroke-width: 1.5px; }
  .dz-wk { font-size: 10px; margin-top: 5px; letter-spacing: .06em; white-space: nowrap; }
  .dz-line { display: none; }
  .dz-tcap { font-size: 0; }
  .dz-tcap b { font-size: 15px; }
  .dz-intro { padding: 8px 10px 8px; gap: 6px; }
  .dz-kick { display: none; }
  .dz-lede { font-size: 27px; }
  .dz-lede span { display: inline; }
  .dz-body { font-size: 12px; line-height: 1.42; }
  .dz-act { padding: 9px 9px 8px; }
  .dz-act-top span { display: none; }
  .dz-act-top b { font-size: 19px; }
  .dz-num { font-size: min(calc((100cqw - 18px) / var(--em)), 40cqh); }
  .dz-unit { font-size: 9.5px; letter-spacing: .06em; margin-top: 4px; }
  .dz-act.is-on { transform: translateY(-5px); box-shadow: 0 5px 0 var(--dz-g); }
  .dz-wall { grid-template-rows: 1fr; }
  .dz-who-0, .dz-who-1 { display: none; }
  .dz-who-2 img, .dz-who-3 img { height: 108%; right: -12%; }
  .dz-did { left: 6px; top: 6px; font-size: 9.5px; padding: 4px 6px 3px; }
  .dz-id b { font-size: 19px; }
  .dz-apply { padding: 10px 12px 10px; }
  .dz-ap-word { font-size: min(27cqw, 58cqh); }
  .dz-ap-bot { font-size: 11.5px; }
  .dz-apply:hover { transform: none; box-shadow: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dz-live .dz-b, .dz-who img, .dz-act, .dz-apply, .dz-ap-word svg, .dz-bars i { transition: none; }
  .dz-w, .dz-note, .dz-did, .dz-close i, .dz-sent .dz-ap-word svg { animation: none; }
  .dz-moving .dz-bi { box-shadow: none; }
}
`;
