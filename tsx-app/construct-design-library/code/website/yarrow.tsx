"use client";
// Construct Design · yarrow. Its motion is tuned by hand: leave the physics. https://www.tobiadonadon.com/projects/construct/design?block=yarrow

/**
 * YARROW · website (a hero and four sections)
 *
 * A landing page for Yarrow, an operations consultancy for growing restaurant and hospitality groups, in
 * deep blue, white and one orange accent. It loads one Google Font, Archivo, used on its width axis (62 to
 * 125): the hero words stretch as wide as the horizon while the partner names stand at a normal width, and
 * the body stays in the same voice.
 *
 * The hero is the signature: a photograph of a lone tree on a dark hill under a deep blue sky, and three huge
 * words split around it ("Growth / Without" on the left, the third on the right of the trunk), the subject
 * standing in the gap. They slide in from the edges on load, drift with the pointer (or by themselves),
 * part like curtains as the page rises over them, and the right word rolls letter by letter through three
 * endings (Chaos, Burnout, Waste). A small counter with ticks steps the word by hand.
 *
 * Then: four values, each a word and a portrait that opens when you point at it; the partners one at a time,
 * name and role huge with the portrait held in parentheses on a hairline, rolling to the next on a click;
 * a client quote in giant brackets on the blue panel, with three figures that count up; and the hill again
 * with "Call before the next site" and the button. With tour on, the page scrolls itself from section to
 * section and back to the top inside its own frame, and stops when you scroll.
 *
 * One file, React only. Paste it anywhere in a React 18+ project. The photos are your own image URLs.
 *
 *   <Yarrow />
 *   <Yarrow flow tour={false} width={90} accent="#e8ff3a" onCta={() => book()} />
 *
 * Props
 *   brand     the name in the nav and the footer                     "Yarrow"
 *   words     the two fixed hero words, stacked left of the tree     ["Growth", "Without"]
 *   cycle     the word right of the trunk,                           ["Chaos", "Burnout", "Waste"]
 *             which rolls through these
 *   intro     the paragraph in the hero                              "Yarrow builds the back of house for ..."
 *   aside     the small line beside it                               "Operations for restaurants and hospitality ..."
 *   cta       the button label, in the hero and the close            "Book a walk-through"
 *   values    the four values, each { word, line, photo }            Composure, Candour, Thrift, Stamina
 *   people    the partners, each { name: [first, last],              three partners (Nell Adair, Hal Brennan,
 *             role: [line 1, line 2], photo, focus? }                Astrid Voss)
 *   quote     the client quote, a bold part and the rest             ["We opened our third site in March and ...",
 *                                                                    " That is the compliment. ..."]
 *   quoteBy   who said it                                            "Ruth Calder, owner, Saltgrass Kitchens"
 *   stats     the figures under the quote, each                      −18% waste, 11 days, 40 sites
 *             { to, pre?, post?, caption }
 *   closing   the closing headline, two lines                        ["Call before", "the next site"]
 *   email     the address in the footer                              "hello@yarrow.co"
 *   photo     the hero and closing photograph                        "/design/websites/yarrow/hill.webp"
 *   accent    the asterisks, the marks and the active numbers        "#ff5a1f"
 *   width     the width axis of the display type, 62 to 125          112
 *   panel     the ground of the quote panel                          "#10309f"
 *   autoplay  the hero word, the values and                          true
 *             the partners step by themselves
 *   tour      the page scrolls itself through                        true
 *             its sections inside its frame
 *   flow      the page flows in your document                        false
 *             instead of its own scroll box
 *   sound     a soft tick on clicks (only after a first click)       true
 *   onCta     called when "Contact us" or either button is pressed   none
 *
 * Keys: the arrow keys step the hero word on its counter, move between the values, and step the partners
 * (which also take Enter or Space). Reduced motion: no drift, parallax, tour or self-play; the words stand
 * in place and the page shows still.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";

type Value = { word: string; line: string; photo: string };
type Person = { name: [string, string]; role: [string, string]; photo: string; focus?: string };
type Stat = { to: number; pre?: string; post?: string; caption: string };
type Roll = { at: number; last: number };

const BASE = "/design/websites/yarrow/";

const VALUES: Value[] = [
  { word: "Composure", line: "A rush is a systems problem long before it is a people problem.", photo: BASE + "p1.webp" },
  { word: "Candour", line: "On day one we tell you which dish is quietly losing you money.", photo: BASE + "p2.webp" },
  { word: "Thrift", line: "Waste is weighed in kilos, every night, bin by bin.", photo: BASE + "p3.webp" },
  { word: "Stamina", line: "We stay through the first three Saturdays of every opening.", photo: BASE + "p4.webp" },
];

const PEOPLE: Person[] = [
  { name: ["Nell", "Adair"], role: ["Founding", "partner"], photo: BASE + "p1.webp", focus: "38% 24%" },
  { name: ["Hal", "Brennan"], role: ["Openings", "lead"], photo: BASE + "p2.webp", focus: "46% 26%" },
  { name: ["Astrid", "Voss"], role: ["Kitchen", "systems"], photo: BASE + "p4.webp", focus: "58% 33%" },
];

const QUOTE: [string, string] = [
  "We opened our third site in March and nobody on the floor noticed.",
  " That is the compliment. Yarrow rebuilt prep, ordering and the rota before we had signed the lease.",
];

const STATS: Stat[] = [
  { to: 18, pre: "−", post: "%", caption: "food waste in the first year" },
  { to: 11, post: "\u00a0days", caption: "from keys to a full first service" },
  { to: 40, caption: "sites now running on our systems" },
];

export type YarrowProps = {
  brand?: string;
  /** the two fixed hero words, stacked left of the tree */
  words?: [string, string];
  /** the word right of the trunk, which rolls through these */
  cycle?: string[];
  intro?: string;
  aside?: string;
  cta?: string;
  values?: Value[];
  people?: Person[];
  quote?: [string, string];
  quoteBy?: string;
  stats?: Stat[];
  closing?: [string, string];
  email?: string;
  photo?: string;
  /** the asterisks, the marks and the active numbers */
  accent?: string;
  /** width axis of the display type, 62 to 125 */
  width?: number;
  /** the ground of the quote panel */
  panel?: string;
  autoplay?: boolean;
  tour?: boolean;
  flow?: boolean;
  sound?: boolean;
  onCta?: () => void;
};

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const mod = (a: number, n: number) => ((a % n) + n) % n;

function Ast({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="currentColor">
        <rect x="10.2" y="0.5" width="3.6" height="23" rx="0.6" />
        <rect x="10.2" y="0.5" width="3.6" height="23" rx="0.6" transform="rotate(60 12 12)" />
        <rect x="10.2" y="0.5" width="3.6" height="23" rx="0.6" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

/* A word that rolls: every letter rises out of a clipped line, the old one leaves upwards, one letter after another. */
function RollWord({ items, roll, className, delay = 0 }: { items: string[]; roll: Roll; className?: string; delay?: number }) {
  const n = Math.max(1, items.length);
  const on = mod(roll.at, n);
  const out = roll.last < -1e6 ? -1 : mod(roll.last, n);
  return (
    <span className={"yrw-roll" + (className ? " " + className : "")}>
      {items.map((w, i) => (
        <span key={i} className={i === on ? "yrw-on" : i === out && n > 1 ? "yrw-out" : "yrw-wait"} aria-hidden={i !== on}>
          {Array.from(w).map((c, j) => (
            <i key={j} style={{ "--i": j, "--d": delay } as CSSProperties}>
              {c === " " ? " " : c}
            </i>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function Yarrow({
  brand = "Yarrow",
  words = ["Growth", "Without"],
  cycle = ["Chaos", "Burnout", "Waste"],
  intro = "Yarrow builds the back of house for restaurant groups that are growing: prep, ordering, rotas and openings, so site four runs like site one.",
  aside = "Operations for restaurants and hospitality groups, from two sites to forty.",
  cta = "Book a walk-through",
  values = VALUES,
  people = PEOPLE,
  quote = QUOTE,
  quoteBy = "Ruth Calder, owner, Saltgrass Kitchens",
  stats = STATS,
  closing = ["Call before", "the next site"],
  email = "hello@yarrow.co",
  photo = BASE + "hill.webp",
  accent = "#ff5a1f",
  width = 112,
  panel = "#10309f",
  autoplay = true,
  tour = true,
  flow = false,
  sound = true,
  onCta,
}: YarrowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const endRef = useRef<HTMLElement>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const [armed, setArmed] = useState(false);
  const [word, setWord] = useState<Roll>({ at: 0, last: -1e9 });
  const [val, setVal] = useState(0);
  const [who, setWho] = useState<Roll>({ at: 0, last: -1e9 });
  const live = useRef({ sound, autoplay });
  live.current = { sound, autoplay };
  const vis = useRef({ root: false, hero: true, end: false, values: false, name: false });
  const touched = useRef({ word: -1e9, values: -1e9, name: -1e9 });
  const hoverVals = useRef(false);

  const tick = useCallback((freq = 1400) => {
    if (!live.current.sound) return;
    try {
      if (document.documentElement.dataset.cdMute === "1") return;
      const ua = (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation;
      if (ua && !ua.hasBeenActive) return;
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = audioRef.current ?? (audioRef.current = new AC());
      if (ctx.state === "suspended") void ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t = ctx.currentTime;
      o.type = "triangle";
      o.frequency.setValueAtTime(freq, t);
      o.frequency.exponentialRampToValueAtTime(freq * 0.55, t + 0.045);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.06);
    } catch {
      /* sound is a nicety */
    }
  }, []);
  useEffect(() => () => void audioRef.current?.close(), []);

  /* ONE animation loop: the tour (it moves scrollTop) and the parallax (three CSS variables on the hero and the
     closing scene). Never React state per frame. */
  useEffect(() => {
    const root = rootRef.current;
    const sc = scrollRef.current;
    const hero = heroRef.current;
    const end = endRef.current;
    if (!root || !sc || !hero) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = 0;
    let alive = true;
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    let pAt = -1e9;
    const t0 = performance.now();
    let heroH = hero.offsetHeight || 1;
    let rootTop = 0;
    let heroHidden = false;
    let stops: number[] = [0];
    const offsetIn = (el: HTMLElement) => {
      let y = 0;
      let n: HTMLElement | null = el;
      while (n && n !== sc) {
        y += n.offsetTop;
        n = n.offsetParent as HTMLElement | null;
      }
      return y;
    };
    const measure = () => {
      heroH = hero.offsetHeight || 1;
      rootTop = root.getBoundingClientRect().top + window.scrollY;
      const max = Math.max(0, sc.scrollHeight - sc.clientHeight);
      const h = sc.clientHeight;
      const s: number[] = [0];
      for (const el of Array.from(root.querySelectorAll<HTMLElement>("[data-stop]"))) {
        const y = clamp(Math.round(offsetIn(el) - Number(el.dataset.stop || 0) * h), 0, max);
        if (y - s[s.length - 1] > h * 0.4) s.push(y);
      }
      stops = s;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sc);
    ro.observe(root);
    document.fonts?.ready.then(measure).catch(() => undefined);

    // tour state
    const tourOn = () => tour && !flow && !rm.matches;
    let phase: "rest" | "move" = "rest";
    let phaseAt = performance.now();
    let restFor = 6400;
    let from = 0;
    let to = 0;
    let dur = 1300;
    let holdUntil = 0;

    const frame = (t: number) => {
      raf = 0;
      const dt = Math.min(50, t - (last || t));
      last = t;
      if (tourOn() && t >= holdUntil) {
        if (phase === "move") {
          const k = clamp((t - phaseAt) / dur);
          sc.scrollTop = from + (to - from) * easeInOut(k);
          if (k >= 1) {
            phase = "rest";
            phaseAt = t;
            const i = stops.indexOf(to);
            restFor = i <= 0 ? 6400 : i === stops.length - 1 ? 3600 : 4400;
          }
        } else if (t - phaseAt >= restFor) {
          const cur = sc.scrollTop;
          const nx = stops.find((s) => s > cur + 8);
          from = cur;
          to = nx ?? 0;
          dur = nx === undefined ? 1700 : clamp(900 + Math.abs(to - from) * 0.45, 1100, 1600);
          phase = "move";
          phaseAt = t;
        }
      }
      // parallax: the pointer when it moved in the last 2.6 s, else a slow drift so the hero never stands still
      const y = flow ? window.scrollY - rootTop : sc.scrollTop;
      const s = clamp(y / heroH);
      const steer = t - pAt < 2600;
      const e = (t - t0) / 1000;
      const tx = steer ? px : Math.sin(e * 0.52) * 0.75;
      const ty = steer ? py : Math.cos(e * 0.37) * 0.5;
      const k = 1 - Math.exp(-dt / (steer ? 240 : 700));
      mx += (tx - mx) * k;
      my += (ty - my) * k;
      const hid = s > 0.985;
      if (hid !== heroHidden) {
        heroHidden = hid;
        hero.style.visibility = hid ? "hidden" : "";
      }
      vis.current.hero = !hid;
      if (!hid) {
        hero.style.setProperty("--mx", mx.toFixed(4));
        hero.style.setProperty("--my", my.toFixed(4));
        hero.style.setProperty("--sc", s.toFixed(4));
      }
      if (end && vis.current.end) {
        end.style.setProperty("--mx", mx.toFixed(4));
        end.style.setProperty("--my", my.toFixed(4));
      }
      if (alive && vis.current.root && !document.hidden && !rm.matches) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const start = () => {
      if (!raf && alive && vis.current.root && !document.hidden && !rm.matches) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };
    const onMove = (ev: PointerEvent) => {
      if (ev.pointerType !== "mouse") return;
      const r = root.getBoundingClientRect();
      if (!r.width || !r.height) return;
      px = clamp(((ev.clientX - r.left) / r.width) * 2 - 1, -1, 1);
      py = clamp(((ev.clientY - r.top) / r.height) * 2 - 1, -1, 1);
      pAt = performance.now();
    };
    const hold = () => {
      holdUntil = performance.now() + 8000;
      phase = "rest";
      phaseAt = holdUntil;
      restFor = 900;
    };
    const inputs = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    inputs.forEach((n) => root.addEventListener(n, hold, { passive: true }));
    root.addEventListener("pointermove", onMove, { passive: true });
    const onScroll = () => start();
    (flow ? window : sc).addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(([en]) => {
      vis.current.root = en.isIntersecting;
      start();
    });
    io.observe(root);
    const onVis = () => start();
    document.addEventListener("visibilitychange", onVis);
    rm.addEventListener?.("change", onVis);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      inputs.forEach((n) => root.removeEventListener(n, hold));
      root.removeEventListener("pointermove", onMove);
      (flow ? window : sc).removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVis);
      rm.removeEventListener?.("change", onVis);
    };
  }, [tour, flow]);

  /* reveals and which section is on screen, read against the box that scrolls */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const box = flow ? null : scrollRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rv = Array.from(root.querySelectorAll<HTMLElement>(".yrw-rv"));
    let io: IntersectionObserver | null = null;
    if (!reduced) {
      const b = box ? box.getBoundingClientRect() : { top: 0, bottom: window.innerHeight };
      for (const el of rv) {
        const r = el.getBoundingClientRect();
        if (r.top < b.bottom && r.bottom > b.top) el.classList.add("yrw-in");
      }
      setArmed(true);
      io = new IntersectionObserver(
        (list) => {
          for (const en of list)
            if (en.isIntersecting) {
              en.target.classList.add("yrw-in");
              io?.unobserve(en.target);
            }
        },
        { root: box, threshold: 0.15 },
      );
      rv.forEach((el) => io?.observe(el));
    }
    const map: [string, "values" | "name" | "end"][] = [
      [".yrw-values", "values"],
      [".yrw-name", "name"],
      [".yrw-end", "end"],
    ];
    const io2 = new IntersectionObserver(
      (list) => {
        for (const en of list) {
          const m = map.find(([sel]) => (en.target as HTMLElement).matches(sel));
          if (m) vis.current[m[1]] = en.isIntersecting;
        }
      },
      { root: box, threshold: 0.3 },
    );
    map.forEach(([sel]) => {
      const el = root.querySelector(sel);
      if (el) io2.observe(el);
    });
    return () => {
      io?.disconnect();
      io2.disconnect();
    };
  }, [flow]);

  /* the self-play: one 200 ms clock steps the hero word, the values and the partners, each only when seen */
  useEffect(() => {
    if (!autoplay || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let n = 0;
    const id = window.setInterval(() => {
      if (document.hidden || !vis.current.root) return;
      n++;
      const now = performance.now();
      const v = vis.current;
      const tt = touched.current;
      if (n % 11 === 0 && v.hero && now - tt.word > 6000) setWord((r) => ({ at: r.at + 1, last: r.at }));
      if (n % 11 === 5 && v.values && !hoverVals.current && now - tt.values > 6000) setVal((i) => i + 1);
      if (n % 13 === 0 && v.name && now - tt.name > 6000) setWho((r) => ({ at: r.at + 1, last: r.at }));
    }, 200);
    return () => window.clearInterval(id);
  }, [autoplay]);

  const stepWord = (d: number) => {
    touched.current.word = performance.now();
    setWord((r) => ({ at: r.at + d, last: r.at }));
    tick(1600);
  };
  const pickVal = (i: number, withSound: boolean) => {
    touched.current.values = performance.now();
    setVal((cur) => {
      const n = Math.max(1, values.length);
      return cur - mod(cur, n) + i;
    });
    if (withSound) tick(1250);
  };
  const stepWho = (d: number) => {
    touched.current.name = performance.now();
    setWho((r) => ({ at: r.at + d, last: r.at }));
    tick(1100);
  };
  const keys = (fn: (d: number) => void) => (e: ReactKeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      fn(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      fn(-1);
    }
  };

  const nW = Math.max(1, cycle.length);
  const wOn = mod(word.at, nW);
  const nV = Math.max(1, values.length);
  const vOn = mod(val, nV);
  const nP = Math.max(1, people.length);
  const pOn = mod(who.at, nP);
  const person = people[pOn];
  const stretch = clamp(width, 62, 125);

  return (
    <div
      ref={rootRef}
      className={`yrw-root${flow ? " yrw-flow" : ""}${armed ? " yrw-armed" : ""}`}
      style={{ "--acc": accent, "--panel": panel, "--yw": `${stretch}%`, "--ywn": stretch } as CSSProperties}
    >
      <style>{CSS}</style>
      <div ref={scrollRef} className="yrw-scroll" data-design-scroll="">
        {/* ------------------------------------------------------------ hero */}
        <section ref={heroRef} className="yrw-hero" aria-label={`${brand}: ${words[0]} ${words[1]} ${cycle[wOn] ?? ""}`}>
          <div className="yrw-photo">
            <img src={photo} alt="A lone tree on a dark hill under a deep blue sky, someone in orange running past" width={2000} height={1125} fetchPriority="high" decoding="async" draggable={false} />
          </div>
          <div className="yrw-shade" aria-hidden="true" />
          <header className="yrw-nav">
            <span className="yrw-brand">
              {brand.toUpperCase()}
              <Ast className="yrw-brand-a" />
            </span>
            <span className="yrw-nav-k">Restaurant operations</span>
            <button type="button" className="yrw-nav-c" onClick={() => onCta?.()}>
              Contact us
            </button>
            <button type="button" className="yrw-nav-m" aria-label="Menu">
              Menu
              <span aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </header>
          <h1 className="yrw-h">
            <span className="yrw-l yrw-l1">
              <span className="yrw-w">{words[0]}</span>
            </span>
            <span className="yrw-l yrw-l2">
              <span className="yrw-w">{words[1]}</span>
            </span>
            <span className="yrw-l yrw-r">
              <span className="yrw-w">
                <RollWord items={cycle} roll={word} />
              </span>
            </span>
          </h1>
          <p className="yrw-intro">{intro}</p>
          <p className="yrw-aside">{aside}</p>
          <button type="button" className="yrw-ticks" aria-label={`Next word, now ${cycle[wOn] ?? ""}`} onClick={() => stepWord(1)} onKeyDown={keys(stepWord)}>
            <span className="yrw-ticks-n">({String(wOn + 1).padStart(2, "0")})</span>
            <span className="yrw-ticks-b" aria-hidden="true">
              {cycle.map((_, i) => (
                <i key={i} className={i === wOn ? "yrw-on" : undefined}>
                  {i === wOn ? <b key={word.at} /> : null}
                </i>
              ))}
            </span>
            <span className="yrw-ticks-w">{words[0]} {words[1].toLowerCase()} {cycle[wOn]?.toLowerCase()}</span>
          </button>
          <button type="button" className="yrw-cta" onClick={() => onCta?.()}>
            <span>{cta}</span>
            <Arrow />
          </button>
        </section>

        <div className="yrw-sheet">
          {/* -------------------------------------------------------- values: four people, four words */}
          <section className="yrw-values" data-stop="0" aria-label="What we hold to">
            <div className="yrw-sec-top yrw-rv">
              <span className="yrw-lab">(02) What we hold to</span>
              <p className="yrw-state">
                <b>Four operators who have run kitchens, floors and openings.</b> We fix the dull parts of a restaurant group, so the good parts survive the next site.
              </p>
            </div>
            <ul className="yrw-vals yrw-rv" onPointerEnter={() => (hoverVals.current = true)} onPointerLeave={() => (hoverVals.current = false)}>
              {values.map((v, i) => (
                <li key={i}>
                  <button
                    type="button"
                    className={`yrw-val${i === vOn ? " yrw-act" : ""}`}
                    aria-pressed={i === vOn}
                    aria-label={`${v.word}: ${v.line}`}
                    onPointerEnter={(e) => e.pointerType === "mouse" && pickVal(i, false)}
                    onFocus={() => pickVal(i, false)}
                    onClick={() => pickVal(i, true)}
                    onKeyDown={keys((d) => {
                      const el = (document.activeElement?.closest("li")?.[d > 0 ? "nextElementSibling" : "previousElementSibling"] as HTMLElement | null)?.querySelector("button");
                      el?.focus();
                    })}
                  >
                    <span className="yrw-val-n">{String(i + 1).padStart(2, "0")}</span>
                    <span className="yrw-val-f">
                      <img src={v.photo} alt="" width={1000} height={1333} loading="lazy" decoding="async" draggable={false} />
                    </span>
                    <span className="yrw-val-t">
                      <b>{v.word}</b>
                      <small>{v.line}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* -------------------------------------------------------- the partners, one name at a time */}
          <section className="yrw-name" data-stop="0" aria-label="The partners">
            <div className="yrw-sec-top yrw-name-top yrw-rv">
              <span className="yrw-lab">(03) The partners</span>
              <span className="yrw-lab yrw-count" aria-live="polite">
                {String(pOn + 1).padStart(2, "0")} / {String(nP).padStart(2, "0")}
              </span>
            </div>
            <div
              className="yrw-stack yrw-rv"
              role="group"
              tabIndex={0}
              aria-roledescription="carousel"
              aria-label={`${person ? person.name.join(" ") + ", " + person.role.join(" ") : ""}. Arrow keys or click for the next partner.`}
              onClick={() => stepWho(1)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  stepWho(1);
                } else keys(stepWho)(e);
              }}
            >
              <RollWord items={people.map((p) => p.name[0])} roll={who} className="yrw-nl" />
              <RollWord items={people.map((p) => p.name[1])} roll={who} className="yrw-nl" delay={70} />
              <span className="yrw-prow">
                <span className="yrw-rule" />
                <button type="button" className="yrw-step" aria-label="Previous partner" onClick={(e) => (e.stopPropagation(), stepWho(-1))}>
                  <Arrow flip />
                </button>
                <Ast className="yrw-sm" />
                <span className="yrw-gap" />
                <Ast className="yrw-big" />
                <span className="yrw-par" key={"l" + who.at}>
                  (
                </span>
                <span className="yrw-pic">
                  {people.map((p, i) => (
                    <img key={i} className={i === pOn ? "yrw-on" : undefined} style={p.focus ? { objectPosition: p.focus } : undefined} src={p.photo} alt="" width={1000} height={1333} loading="lazy" decoding="async" draggable={false} />
                  ))}
                </span>
                <span className="yrw-par yrw-par-r" key={"r" + who.at}>
                  )
                </span>
                <span className="yrw-gap" />
                <Ast className="yrw-sm" />
                <button type="button" className="yrw-step" aria-label="Next partner" onClick={(e) => (e.stopPropagation(), stepWho(1))}>
                  <Arrow />
                </button>
                <span className="yrw-rule" />
              </span>
              <RollWord items={people.map((p) => p.role[0])} roll={who} className="yrw-nl" delay={140} />
              <RollWord items={people.map((p) => p.role[1])} roll={who} className="yrw-nl" delay={210} />
            </div>
          </section>

          {/* -------------------------------------------------------- a client, in giant brackets */}
          <section className="yrw-quote" data-stop="0" aria-label="What a client said">
            <span className="yrw-lab yrw-q-lab yrw-rv">(04) From the floor</span>
            <figure className="yrw-q yrw-rv">
              <span className="yrw-br yrw-br-l" aria-hidden="true">
                <Ast className="yrw-q-ast" />(
              </span>
              <blockquote>
                <p>
                  <b>&ldquo;{quote[0]}</b>
                  {quote[1]}&rdquo;
                </p>
                <figcaption>{quoteBy}</figcaption>
              </blockquote>
              <span className="yrw-br yrw-br-r" aria-hidden="true">
                )
              </span>
            </figure>
            <ul className="yrw-stats">
              {stats.map((s, i) => (
                <li key={i} className="yrw-stat yrw-rv" style={{ "--k": i } as CSSProperties}>
                  <span className="yrw-sr">
                    {(s.pre ?? "") + s.to + (s.post ?? "")} {s.caption}
                  </span>
                  <span className="yrw-fig" aria-hidden="true">
                    {s.pre}
                    <b style={{ "--to": s.to } as CSSProperties} />
                    {s.post}
                  </span>
                  <small aria-hidden="true">{s.caption}</small>
                </li>
              ))}
            </ul>
          </section>

          {/* -------------------------------------------------------- the scene again, and the one action */}
          <section ref={endRef} className="yrw-end" data-stop="0" aria-label="Book a walk-through">
            <div className="yrw-end-photo" aria-hidden="true">
              <img src={photo} alt="" width={2000} height={1125} loading="lazy" decoding="async" draggable={false} />
            </div>
            <div className="yrw-end-shade" aria-hidden="true" />
            <h2 className="yrw-end-h">
              <span className="yrw-e1 yrw-rv">{closing[0]}</span>
              <span className="yrw-e2 yrw-rv">{closing[1]}</span>
            </h2>
            <div className="yrw-end-c yrw-rv">
              <p>We walk your floor during a real service, then send a one-page plan within the week. No deck.</p>
              <button type="button" className="yrw-cta yrw-cta-end" onClick={() => onCta?.()}>
                <span>{cta}</span>
                <Arrow />
              </button>
            </div>
            <footer className="yrw-foot">
              <span className="yrw-brand">
                {brand.toUpperCase()}
                <Ast className="yrw-brand-a" />
              </span>
              <span>Leeds &middot; Lisbon</span>
              <span>{email}</span>
              <span>&copy; 2026 {brand} Operations Ltd.</span>
            </footer>
          </section>
        </div>
      </div>
    </div>
  );
}

const CSS = `
@import url("https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..700&display=swap");
@property --yrw-n{syntax:"<integer>";inherits:false;initial-value:0}
.yrw-root{container-type:inline-size;position:relative;isolation:isolate;overflow:hidden;width:100%;height:var(--design-h,100svh);
  --ink:#16150f;--ink2:#6f6a5f;--cream:#f4eee2;--rule:rgba(22,21,15,.14);--snow:#f6f1e7;--ease:cubic-bezier(.16,1,.3,1);--spring:cubic-bezier(.3,1.2,.4,1);
  font-family:"Archivo","Helvetica Neue",Arial,system-ui,sans-serif;font-size:16px;line-height:1.35;color:var(--ink);background:var(--cream);
  -webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;color-scheme:light}
.yrw-root *,.yrw-root *::before,.yrw-root *::after{box-sizing:border-box}
.yrw-root :where(button){font:inherit;letter-spacing:inherit;color:inherit;border:0;border-radius:0;background:none;margin:0;padding:0;cursor:pointer;-webkit-appearance:none;appearance:none;text-align:inherit}
.yrw-root :where(p,h1,h2,ul,li,figure,blockquote){margin:0;padding:0;list-style:none}
.yrw-root :where(h1,h2){font-size:inherit;font-weight:inherit}
.yrw-root :where(svg,img){display:block;max-width:none}
.yrw-root :where(button,[tabindex]):focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.yrw-scroll{position:absolute;inset:0;overflow-x:hidden;overflow-y:var(--design-scroll,auto);overscroll-behavior:var(--design-overscroll,contain);scrollbar-width:none}
.yrw-scroll::-webkit-scrollbar{display:none}
.yrw-root.yrw-flow{height:auto;overflow:visible}
.yrw-flow .yrw-scroll{position:static;overflow:visible}
.yrw-lab{font-size:max(11px,.78cqi);letter-spacing:.06em;text-transform:uppercase;font-weight:500}
.yrw-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}

/* ------------------------------------------------ the hero */
.yrw-hero{position:sticky;top:0;height:100%;min-height:560px;overflow:hidden;z-index:0;color:var(--snow);background:#0a1f6e;--mx:0;--my:0;--sc:0;
  /* wider type sets smaller, so each word keeps its width and stays clear of the canopy at every width */
  --hs:calc(6.6cqi * 112 / var(--ywn,112))}
.yrw-flow .yrw-hero{height:100svh}
.yrw-photo{position:absolute;inset:-5% -4%}
.yrw-photo img{width:100%;height:100%;object-fit:cover;object-position:0% 42%;will-change:transform;
  transform:translate3d(calc(var(--mx) * -1.1cqi),calc(var(--my) * -.7cqi + var(--sc) * 16cqi),0) scale(calc(1 + var(--sc) * .06))}
.yrw-shade{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(4,12,48,.42) 0%,rgba(4,12,48,0) 16%),linear-gradient(0deg,rgba(6,9,4,.55) 0%,rgba(6,9,4,0) 30%)}
.yrw-nav{position:absolute;left:1.6cqi;right:1.6cqi;top:1.5cqi;display:flex;align-items:center;font-size:max(11px,.76cqi);letter-spacing:.06em;text-transform:uppercase;font-weight:500;z-index:2}
.yrw-brand{display:inline-flex;align-items:flex-start;gap:.12em;font-size:max(15px,1.25cqi);font-weight:700;font-stretch:125%;letter-spacing:.01em;line-height:1}
.yrw-brand-a{width:.52em;height:.52em;color:var(--acc);margin-top:-.08em}
.yrw-nav-k{position:absolute;left:24.6cqi;opacity:.72}
.yrw-nav-c{position:absolute;left:77cqi;text-decoration:underline;text-underline-offset:.3em;text-decoration-thickness:1px}
.yrw-nav-m{margin-left:auto;display:inline-flex;align-items:center;gap:.7em}
.yrw-nav-m span{display:grid;gap:4px}
.yrw-nav-m i{display:block;width:18px;height:1.5px;background:currentColor;transition:transform .3s var(--ease)}
.yrw-nav-m:hover i:first-child{transform:translateX(-4px)}

.yrw-h{position:absolute;inset:0;font-size:var(--hs);font-weight:500;font-stretch:var(--yw);line-height:.9;letter-spacing:-.025em;text-transform:uppercase;pointer-events:none;z-index:1}
.yrw-l{position:absolute;display:block;white-space:nowrap;will-change:transform}
.yrw-w{display:block}
/* the photo decides: two words in the clear sky left of the canopy, the rolling one on the dark grass right of the trunk */
.yrw-l1{left:1.6cqi;top:23%;transform:translate3d(calc(var(--mx) * 1.5cqi - var(--sc) * 18cqi),calc(var(--my) * .8cqi - var(--sc) * 12cqi),0)}
.yrw-l2{left:6.2cqi;top:calc(23% + .9em);transform:translate3d(calc(var(--mx) * 2.4cqi - var(--sc) * 24cqi),calc(var(--my) * 1.1cqi - var(--sc) * 8cqi),0)}
.yrw-r{left:59cqi;top:66.5%;transform:translate3d(calc(var(--mx) * 2.2cqi + var(--sc) * 22cqi),calc(var(--my) * 1cqi - var(--sc) * 15cqi),0)}
.yrw-r .yrw-roll{justify-items:start}
.yrw-intro,.yrw-aside{position:absolute;font-size:max(12px,.88cqi);line-height:1.32;max-width:15.5cqi;min-width:150px;text-wrap:pretty;z-index:1;
  transform:translate3d(calc(var(--mx) * .7cqi),calc(var(--my) * .4cqi - var(--sc) * 6cqi),0)}
.yrw-intro{left:6.2cqi;top:calc(23% + var(--hs) * 1.8 + 1.7cqi);max-width:14.5cqi}
.yrw-aside{left:77cqi;top:calc(66.5% + var(--hs) * .9 + 1.3cqi);max-width:15cqi}

/* the roll: letters rise out of a clipped line, one after another */
.yrw-roll{display:inline-grid;justify-items:center;overflow:hidden;padding:.06em 0;margin:-.06em 0;vertical-align:top}
.yrw-roll>span{grid-area:1/1;white-space:nowrap}
.yrw-roll i{display:inline-block;font-style:normal;transition:transform .8s var(--ease),opacity .2s linear;transition-delay:calc(var(--i) * 30ms + var(--d) * 1ms + 260ms)}
/* the old word leaves quickly (ease-in), so the new one rises into an empty line */
.yrw-roll>.yrw-out i{transform:translateY(-130%);opacity:0;transition:transform .32s cubic-bezier(.6,0,.9,.3),opacity .22s linear .06s;transition-delay:calc(var(--i) * 18ms + var(--d) * .6ms)}
.yrw-roll>.yrw-wait i{transform:translateY(130%);transition:none}

.yrw-ticks{position:absolute;left:1.6cqi;bottom:5.4%;display:flex;align-items:center;gap:1.1cqi;font-size:max(11px,.76cqi);letter-spacing:.06em;text-transform:uppercase;font-weight:500;z-index:2}
.yrw-ticks-b{display:flex;gap:5px}
.yrw-ticks-b i{position:relative;display:block;width:2.4cqi;min-width:22px;height:2px;background:rgba(246,241,231,.3);overflow:hidden}
.yrw-ticks-b b{position:absolute;inset:0;background:var(--acc);transform-origin:0 50%;animation:yrw-fill 2.2s linear both}
.yrw-ticks-w{display:none}
.yrw-ticks:hover .yrw-ticks-w{opacity:1}
@keyframes yrw-fill{from{transform:scaleX(0)}}

.yrw-cta{position:absolute;right:4.4cqi;bottom:5%;display:inline-flex;align-items:center;gap:.5em;font-size:1.9cqi;font-weight:500;font-stretch:var(--yw);text-transform:uppercase;letter-spacing:-.01em;line-height:1;padding-bottom:.18em;z-index:2}
.yrw-cta::after{content:"";position:absolute;left:0;right:0;bottom:0;height:max(2px,.14cqi);background:currentColor;transform-origin:100% 50%;transition:transform .5s var(--ease)}
.yrw-cta svg{width:.8em;height:.8em;transition:transform .45s var(--ease)}
.yrw-cta:hover::after{transform:scaleX(.0001)}
.yrw-cta:hover svg{transform:translateX(.25em) rotate(-45deg)}
.yrw-cta:hover::after{animation:yrw-rule .9s var(--ease) .25s both}
@keyframes yrw-rule{from{transform:scaleX(0);transform-origin:0 50%}to{transform:scaleX(1);transform-origin:0 50%}}

/* entrance: from a frame that already looks set (the words further apart), they close in and settle */
@media (prefers-reduced-motion:no-preference){
  .yrw-photo{animation:yrw-push 2.8s var(--ease) both}
  .yrw-l1 .yrw-w{animation:yrw-inl 1.5s var(--ease) both}
  .yrw-l2 .yrw-w{animation:yrw-inl2 1.7s var(--ease) .08s both}
  .yrw-r .yrw-w{animation:yrw-inr 1.6s var(--ease) .04s both}
}
@keyframes yrw-push{from{transform:scale(1.14)}}
@keyframes yrw-inl{from{transform:translateX(-16cqi)}}
@keyframes yrw-inl2{from{transform:translateX(-24cqi)}}
@keyframes yrw-inr{from{transform:translateX(18cqi)}}

/* ------------------------------------------------ the sheet */
.yrw-sheet{position:relative;z-index:1;background:var(--cream);color:var(--ink)}
.yrw-rv{transition:opacity .8s ease,transform 1s var(--ease)}
.yrw-armed .yrw-rv:not(.yrw-in){opacity:0;transform:translateY(3cqi)}
.yrw-sec-top{display:grid;grid-template-columns:repeat(4,1fr);column-gap:1.6cqi;align-items:start}
.yrw-sec-top .yrw-lab{color:var(--ink2)}

.yrw-values{min-height:54cqi;padding:6cqi 1.6cqi 5cqi;display:flex;flex-direction:column}
.yrw-state{grid-column:2 / span 2;font-size:2.4cqi;line-height:1.14;letter-spacing:-.018em;color:var(--ink2);text-wrap:pretty}
.yrw-state b{font-weight:500;color:var(--ink)}
.yrw-vals{margin-top:auto;padding-top:5cqi;display:grid;grid-template-columns:repeat(4,1fr);column-gap:1.6cqi;--pw:23cqi;--ph:19cqi;--rest:.46}
.yrw-val{display:block;width:100%;text-align:left}
.yrw-val-n{display:block;font-size:max(11px,.78cqi);letter-spacing:.06em;font-weight:500;margin-bottom:.7cqi;transition:color .3s}
.yrw-act .yrw-val-n{color:var(--acc)}
.yrw-val-f{display:block;width:var(--pw);height:var(--ph);overflow:hidden;transform-origin:0 0;transform:scale(var(--rest));transition:transform .75s var(--spring);background:#ddd5c4}
.yrw-val-f img{width:100%;height:100%;object-fit:cover;object-position:50% 30%;transform:scale(1.18);transition:transform .9s var(--ease)}
.yrw-act .yrw-val-f{transform:none}
.yrw-act .yrw-val-f img{transform:none}
.yrw-val-t{display:block;margin-top:.8cqi;transform:translateY(calc(var(--ph) * (var(--rest) - 1)));transition:transform .75s var(--spring)}
.yrw-act .yrw-val-t{transform:none}
.yrw-val-t b{display:block;font-size:max(12px,.92cqi);font-weight:500;letter-spacing:.04em;text-transform:uppercase}
.yrw-val-t small{display:block;margin-top:.4cqi;max-width:19cqi;font-size:max(12px,.86cqi);line-height:1.3;color:var(--ink2);opacity:0;transform:translateY(.6cqi);transition:opacity .3s,transform .5s var(--ease)}
.yrw-act .yrw-val-t small{opacity:1;transform:none;transition-delay:.18s}

.yrw-name{position:relative;min-height:62.5cqi;padding:5cqi 0 6cqi;display:flex;flex-direction:column}
.yrw-name-top{padding:0 1.6cqi}
.yrw-count{grid-column:4;justify-self:end;font-variant-numeric:tabular-nums}
.yrw-stack{margin:auto 0 0;display:flex;flex-direction:column;align-items:center;font-size:7.4cqi;font-weight:500;font-stretch:100%;line-height:.86;letter-spacing:-.03em;text-transform:uppercase;cursor:pointer;outline-offset:-2px}
.yrw-nl{justify-items:center}
.yrw-prow{display:flex;align-items:center;width:100%;margin:.02em 0}
.yrw-rule{flex:1;height:max(1px,.08cqi);background:var(--ink)}
.yrw-step{display:grid;place-items:center;width:2.6cqi;height:2.6cqi;min-width:30px;min-height:30px;border-radius:50%;border:1px solid var(--ink);background:var(--cream);margin:0 1.2cqi;transition:background .25s,color .25s}
.yrw-step svg{width:42%;height:42%}
.yrw-step:hover{background:var(--ink);color:var(--cream)}
.yrw-sm{width:1.3cqi;height:1.3cqi}
.yrw-gap{width:4.6cqi}
.yrw-big{width:3.4cqi;height:3.4cqi;color:var(--acc);margin-right:.5cqi;align-self:flex-start;margin-top:.6cqi;transition:transform .9s var(--spring)}
.yrw-stack:hover .yrw-big{transform:rotate(60deg)}
.yrw-par{display:block;font-weight:300;line-height:1;transform-origin:50% 55%}
.yrw-pic{position:relative;display:block;width:9.6cqi;height:6.6cqi;margin:0 .5cqi;overflow:hidden;background:#ddd5c4}
.yrw-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 28%;opacity:0;transform:scale(1.15);transition:opacity .5s ease,transform 1s var(--ease)}
.yrw-pic img.yrw-on{opacity:1;transform:none}
@media (prefers-reduced-motion:no-preference){
  .yrw-par{animation:yrw-pinch .8s var(--spring) both}
  .yrw-par-r{animation-name:yrw-pinch-r}
}
@keyframes yrw-pinch{40%{transform:translateX(1.4cqi) scaleY(.9)}}
@keyframes yrw-pinch-r{40%{transform:translateX(-1.4cqi) scaleY(.9)}}

/* ------------------------------------------------ the quote, on the sky's own blue */
.yrw-quote{position:relative;min-height:62.5cqi;padding:5cqi 1.6cqi 4cqi;background:var(--panel);color:var(--snow);display:flex;flex-direction:column;overflow:hidden}
.yrw-q-lab{opacity:.7}
.yrw-q{margin:auto 0;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;column-gap:3cqi}
.yrw-br{position:relative;font-size:24cqi;font-weight:300;line-height:.8;transition:transform 1.2s var(--ease)}
.yrw-br-l{justify-self:end}
.yrw-br-r{justify-self:start}
.yrw-q:hover .yrw-br-l{transform:translateX(1.5cqi)}
.yrw-q:hover .yrw-br-r{transform:translateX(-1.5cqi)}
.yrw-armed .yrw-q:not(.yrw-in) .yrw-br-l{transform:translateX(8cqi)}
.yrw-armed .yrw-q:not(.yrw-in) .yrw-br-r{transform:translateX(-8cqi)}
.yrw-armed .yrw-q:not(.yrw-in){transform:none}
.yrw-q-ast{position:absolute;left:-4.4cqi;top:.6cqi;width:4.2cqi;height:4.2cqi;color:var(--acc)}
.yrw-q blockquote{width:33cqi;text-align:center}
.yrw-q p{font-size:1.5cqi;line-height:1.3;letter-spacing:-.005em;color:rgba(246,241,231,.62);text-wrap:balance}
.yrw-q p b{font-weight:500;color:var(--snow)}
.yrw-q figcaption{margin-top:1.6cqi;font-size:max(11px,.76cqi);letter-spacing:.06em;text-transform:uppercase;opacity:.7}
.yrw-stats{display:grid;grid-template-columns:repeat(3,1fr);column-gap:1.6cqi;border-top:1px solid rgba(246,241,231,.22);padding-top:1.4cqi}
.yrw-stat{position:relative;transition-delay:calc(var(--k) * 90ms)}
.yrw-fig{display:flex;align-items:baseline;font-size:4.4cqi;font-weight:500;font-stretch:var(--yw);letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
.yrw-fig b{font-weight:inherit;--yrw-n:var(--to);counter-reset:yn var(--yrw-n);transition:--yrw-n 1.6s cubic-bezier(.2,.8,.2,1) .2s}
.yrw-fig b::before{content:counter(yn)}
.yrw-armed .yrw-stat:not(.yrw-in) .yrw-fig b{--yrw-n:0}
.yrw-stat small{display:block;margin-top:.6cqi;font-size:max(12px,.86cqi);opacity:.72}

/* ------------------------------------------------ the closing scene */
.yrw-end{position:relative;height:62.5cqi;min-height:560px;overflow:hidden;color:var(--snow);background:#0b1430;--mx:0;--my:0}
.yrw-flow .yrw-end{height:100svh}
.yrw-end-photo{position:absolute;inset:-4%}
.yrw-end-photo img{width:100%;height:100%;object-fit:cover;object-position:0% 72%;transform-origin:0% 80%;
  transform:translate3d(calc(var(--mx) * -1cqi),calc(var(--my) * -.6cqi),0) scale(1.6);will-change:transform}
.yrw-end-shade{position:absolute;inset:0;background:linear-gradient(160deg,rgba(5,12,40,.45) 0%,rgba(5,12,40,0) 45%),linear-gradient(0deg,rgba(5,8,4,.7) 0%,rgba(5,8,4,0) 40%)}
.yrw-end-h{position:absolute;left:1.6cqi;top:11%;font-size:calc(6.6cqi * 112 / var(--ywn,112));font-weight:500;font-stretch:var(--yw);line-height:.9;letter-spacing:-.03em;text-transform:uppercase}
.yrw-end-h span{display:block;white-space:nowrap}
.yrw-e1{transform:translate3d(calc(var(--mx) * 1.4cqi),0,0)}
.yrw-e2{margin-left:6.2cqi;transform:translate3d(calc(var(--mx) * 2.4cqi),0,0)}
.yrw-armed .yrw-e1:not(.yrw-in){transform:translateX(-10cqi)}
.yrw-armed .yrw-e2:not(.yrw-in){transform:translateX(-16cqi)}
.yrw-end-h .yrw-rv{transition:opacity .8s ease,transform 1.4s var(--ease)}
.yrw-end-c{position:absolute;right:4.4cqi;bottom:15%;display:flex;flex-direction:column;align-items:flex-end;gap:2.4cqi;text-align:right}
.yrw-end-c p{max-width:16cqi;font-size:max(12px,.88cqi);line-height:1.32;opacity:.86}
.yrw-cta-end{position:relative;right:auto;bottom:auto;font-size:1.9cqi}
.yrw-foot{position:absolute;left:1.6cqi;right:1.6cqi;bottom:1.6cqi;display:grid;grid-template-columns:repeat(4,1fr);align-items:end;column-gap:1.6cqi;padding-top:1.2cqi;border-top:1px solid rgba(246,241,231,.22);font-size:max(11px,.76cqi);letter-spacing:.06em;text-transform:uppercase;font-weight:500}
.yrw-foot span:last-child{justify-self:end;opacity:.7}
.yrw-foot .yrw-brand{font-size:max(13px,1cqi)}

/* ------------------------------------------------ the phone: the split is recomposed, left, right, left */
@container (max-width:640px){
  .yrw-hero{min-height:0}
  .yrw-photo img{object-position:50% 46%}
  .yrw-nav{left:5cqi;right:5cqi;top:5cqi;font-size:3cqi}
  .yrw-brand{font-size:4.6cqi}
  .yrw-nav-k,.yrw-nav-c{display:none}
  .yrw-hero{--hs:calc(14.2cqi * 112 / var(--ywn,112))}
  .yrw-l{top:17%}
  .yrw-l1{left:5cqi}
  .yrw-l2{left:auto;right:5cqi;top:calc(17% + .9em)}
  .yrw-r{left:5cqi;top:calc(17% + 1.8em)}
  .yrw-intro{left:5cqi;top:auto;bottom:21%;max-width:60cqi;font-size:3.6cqi}
  .yrw-aside{display:none}
  .yrw-ticks{left:5cqi;bottom:13%;font-size:3cqi;gap:3cqi}
  .yrw-ticks-w{display:none}
  .yrw-ticks-b i{width:7cqi}
  .yrw-cta{right:5cqi;bottom:4%;font-size:4.6cqi}
  .yrw-lab{font-size:3cqi}
  .yrw-sec-top{grid-template-columns:1fr;row-gap:4cqi}
  .yrw-values{min-height:0;padding:16cqi 5cqi 14cqi}
  .yrw-state{grid-column:1;font-size:6.2cqi}
  .yrw-vals{margin-top:12cqi;grid-template-columns:1fr 1fr;column-gap:4cqi;row-gap:8cqi;--pw:43cqi;--ph:36cqi;--rest:1}
  .yrw-val-n{font-size:3cqi;margin-bottom:2cqi}
  .yrw-val-t{margin-top:2.4cqi}
  .yrw-val-t b{font-size:3.4cqi}
  .yrw-val-t small{font-size:3.2cqi;max-width:none;margin-top:1.4cqi}
  .yrw-name{min-height:0;padding:16cqi 0 16cqi}
  .yrw-name-top{padding:0 5cqi;grid-template-columns:1fr 1fr}
  .yrw-count{grid-column:2}
  .yrw-stack{margin-top:12cqi;font-size:14.5cqi}
  .yrw-step{width:8cqi;height:8cqi;margin:0 2cqi}
  .yrw-sm,.yrw-gap{display:none}
  .yrw-big{width:6cqi;height:6cqi}
  .yrw-pic{width:20cqi;height:14cqi}
  .yrw-quote{min-height:0;padding:16cqi 5cqi 12cqi}
  .yrw-q{margin:14cqi 0 16cqi;grid-template-columns:auto 1fr auto;column-gap:2cqi}
  .yrw-br{font-size:44cqi}
  .yrw-q-ast{left:-1cqi;top:-6cqi;width:7cqi;height:7cqi}
  .yrw-q blockquote{width:auto}
  .yrw-q p{font-size:4.2cqi}
  .yrw-q figcaption{font-size:2.8cqi;margin-top:4cqi}
  .yrw-stats{grid-template-columns:1fr;row-gap:6cqi;padding-top:5cqi}
  .yrw-fig{font-size:13cqi}
  .yrw-stat small{font-size:3.4cqi;margin-top:1.4cqi}
  .yrw-end{height:auto;min-height:0;aspect-ratio:390 / 760}
  .yrw-end-photo img{object-position:30% 70%;transform-origin:30% 80%}
  .yrw-end-h{left:5cqi;top:12%;font-size:calc(9.8cqi * 112 / var(--ywn,112))}
  .yrw-e2{margin-left:4cqi}
  .yrw-end-c{left:5cqi;right:5cqi;bottom:20%;align-items:flex-start;text-align:left;gap:5cqi}
  .yrw-end-c p{max-width:70cqi;font-size:3.6cqi}
  .yrw-cta-end{font-size:5.4cqi}
  .yrw-foot{left:5cqi;right:5cqi;bottom:5cqi;grid-template-columns:1fr 1fr;row-gap:3cqi;font-size:2.8cqi;padding-top:4cqi}
  .yrw-foot .yrw-brand{font-size:4cqi}
}

@media (prefers-reduced-motion:reduce){
  .yrw-hero,.yrw-end{--mx:0 !important;--my:0 !important;--sc:0 !important}
  .yrw-rv,.yrw-roll i,.yrw-val-f,.yrw-val-f img,.yrw-val-t,.yrw-val-t small,.yrw-pic img,.yrw-br,.yrw-big,.yrw-cta::after,.yrw-cta svg{transition:none !important}
  .yrw-fig b{transition:none}
  .yrw-ticks-b b,.yrw-par,.yrw-cta:hover::after{animation:none !important}
}
`;
